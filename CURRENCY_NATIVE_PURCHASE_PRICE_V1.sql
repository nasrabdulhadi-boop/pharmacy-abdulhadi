-- Pharmacy Abdelhadi: native purchase-currency boundary
-- Additive schema + auditable recovery. No sales, purchase invoices, batches,
-- stock quantities, supplier balances, or exchange-rate settings are rewritten.
BEGIN;
SET LOCAL lock_timeout='5s';
SET LOCAL statement_timeout='90s';

ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS purchase_price_currency text DEFAULT 'SYP';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid='public.products'::regclass
      AND conname='products_purchase_price_currency_check'
  ) THEN
    ALTER TABLE public.products
      ADD CONSTRAINT products_purchase_price_currency_check
      CHECK (purchase_price_currency IS NULL OR purchase_price_currency IN ('USD','SYP'));
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS public.product_purchase_currency_recovery_audit (
  product_id uuid PRIMARY KEY,
  product_name text,
  old_purchase_price numeric,
  new_purchase_price numeric,
  old_purchase_price_currency text,
  new_purchase_price_currency text,
  purchase_item_id uuid,
  classification text NOT NULL,
  recorded_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.product_purchase_currency_recovery_audit ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.product_purchase_currency_recovery_audit FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.product_purchase_currency_recovery_audit TO authenticated;
DROP POLICY IF EXISTS product_purchase_currency_recovery_audit_admin_read
  ON public.product_purchase_currency_recovery_audit;
CREATE POLICY product_purchase_currency_recovery_audit_admin_read
  ON public.product_purchase_currency_recovery_audit
  FOR SELECT TO authenticated USING (public.is_admin());

-- Identify the latest USD batch per product and its linked original invoice line.
CREATE TEMP TABLE ab_latest_usd_product_cost ON COMMIT DROP AS
SELECT DISTINCT ON (b.product_id)
  b.product_id, b.purchase_item_id, b.purchase_id,
  pi.purchase_price AS invoice_price_original,
  pi.purchase_price_syp AS invoice_price_syp,
  pi.purchase_currency AS invoice_currency
FROM public.batches b
JOIN public.purchase_items pi ON pi.id=b.purchase_item_id
WHERE b.purchase_currency='USD'
  AND pi.purchase_currency='USD'
  AND pi.purchase_price>0
  AND pi.purchase_price_syp>0
ORDER BY b.product_id, b.created_at DESC NULLS LAST, b.id DESC;

-- Save a row-level before/after record before touching any product price.
INSERT INTO public.product_purchase_currency_recovery_audit
  (product_id,product_name,old_purchase_price,new_purchase_price,
   old_purchase_price_currency,new_purchase_price_currency,purchase_item_id,classification)
SELECT
  p.id,p.name,p.purchase_price,
  CASE
    WHEN abs(p.purchase_price-u.invoice_price_syp)<0.00001 THEN u.invoice_price_original
    ELSE p.purchase_price
  END,
  p.purchase_price_currency,
  CASE
    WHEN abs(p.purchase_price-u.invoice_price_syp)<0.00001 THEN 'USD'
    WHEN abs(p.purchase_price-u.invoice_price_original)<0.00001 THEN 'USD'
    ELSE NULL
  END,
  u.purchase_item_id,
  CASE
    WHEN abs(p.purchase_price-u.invoice_price_syp)<0.00001 THEN 'restored_from_usd_invoice_syp_snapshot'
    WHEN abs(p.purchase_price-u.invoice_price_original)<0.00001 THEN 'already_original_usd'
    ELSE 'ambiguous_manual_or_legacy_value_no_numeric_change'
  END
FROM ab_latest_usd_product_cost u
JOIN public.products p ON p.id=u.product_id
ON CONFLICT(product_id) DO NOTHING;

-- Restore only rows whose stored product price exactly matches the SYP snapshot
-- captured on the linked USD invoice item. The original USD value is authoritative.
UPDATE public.products p
SET purchase_price=u.invoice_price_original,
    purchase_price_currency='USD',
    updated_at=now()
FROM ab_latest_usd_product_cost u
WHERE p.id=u.product_id
  AND abs(p.purchase_price-u.invoice_price_syp)<0.00001;

-- Products already holding the original invoice USD amount only need the currency tag.
UPDATE public.products p
SET purchase_price_currency='USD',
    updated_at=now()
FROM ab_latest_usd_product_cost u
WHERE p.id=u.product_id
  AND abs(p.purchase_price-u.invoice_price_original)<0.00001;

-- Two non-matching legacy values are intentionally marked unresolved, not guessed.
UPDATE public.products p
SET purchase_price_currency=NULL
FROM ab_latest_usd_product_cost u
WHERE p.id=u.product_id
  AND abs(p.purchase_price-u.invoice_price_syp)>=0.00001
  AND abs(p.purchase_price-u.invoice_price_original)>=0.00001;

-- Every product without USD purchase evidence remains explicitly SYP by default.
UPDATE public.products
SET purchase_price_currency='SYP'
WHERE purchase_price_currency IS NULL
  AND id NOT IN (SELECT product_id FROM ab_latest_usd_product_cost);

-- Save product prices in their native currency. Older clients that omit the new
-- property preserve the existing currency; newly created products default to SYP.
CREATE OR REPLACE FUNCTION public.admin_save_pharmacy_product(
  p_product_id uuid DEFAULT NULL,
  p_payload jsonb DEFAULT '{}'::jsonb
) RETURNS public.products
LANGUAGE plpgsql SECURITY DEFINER
SET search_path=public,auth
AS $$
DECLARE
  v public.products;
  v_name text; v_barcode text; v_ai text; v_strength text; v_dosage text;
  v_manufacturer text; v_category text; v_unit text;
  v_reorder numeric; v_purchase numeric; v_sale numeric; v_parts numeric;
  v_visible boolean; v_sale_currency text; v_purchase_currency text;
  v_existing_purchase_currency text;
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'غير مصرح'; END IF;
  IF p_product_id IS NOT NULL THEN
    SELECT purchase_price_currency INTO v_existing_purchase_currency
    FROM public.products WHERE id=p_product_id FOR UPDATE;
    IF NOT FOUND THEN RAISE EXCEPTION 'المنتج غير موجود'; END IF;
  END IF;
  v_name:=NULLIF(trim(COALESCE(p_payload->>'name','')),'');
  IF v_name IS NULL THEN RAISE EXCEPTION 'اسم المنتج مطلوب'; END IF;
  v_barcode:=NULLIF(trim(COALESCE(p_payload->>'barcode','')),'');
  v_ai:=NULLIF(trim(COALESCE(p_payload->>'active_ingredient','')),'');
  v_strength:=NULLIF(trim(COALESCE(p_payload->>'strength','')),'');
  v_dosage:=NULLIF(trim(COALESCE(p_payload->>'dosage_form','')),'');
  v_manufacturer:=NULLIF(trim(COALESCE(p_payload->>'manufacturer','')),'');
  v_category:=NULLIF(trim(COALESCE(p_payload->>'category','')),'');
  v_unit:=COALESCE(NULLIF(trim(COALESCE(p_payload->>'unit','')),''),'piece');
  v_reorder:=GREATEST(0,COALESCE(NULLIF(p_payload->>'reorder_level','')::numeric,1));
  v_purchase:=GREATEST(0,COALESCE(NULLIF(p_payload->>'purchase_price','')::numeric,0));
  v_sale:=GREATEST(0,COALESCE(NULLIF(p_payload->>'sale_price','')::numeric,0));
  v_parts:=GREATEST(1,COALESCE(NULLIF(p_payload->>'parts_per_unit','')::numeric,1));
  v_visible:=COALESCE((p_payload->>'customer_visible')::boolean,true);
  v_sale_currency:=upper(COALESCE(NULLIF(trim(p_payload->>'sale_currency'),''),'SYP'));
  v_purchase_currency:=upper(COALESCE(
    NULLIF(trim(p_payload->>'purchase_price_currency'),''),
    v_existing_purchase_currency,'SYP'
  ));
  IF v_sale_currency NOT IN ('SYP','USD') THEN RAISE EXCEPTION 'عملة سعر المبيع غير صحيحة'; END IF;
  IF v_purchase_currency NOT IN ('SYP','USD') THEN RAISE EXCEPTION 'حدد عملة سعر الشراء بشكل صحيح'; END IF;

  IF p_product_id IS NULL THEN
    INSERT INTO public.products(
      name,barcode,active_ingredient,strength,dosage_form,manufacturer,category,unit,
      reorder_level,purchase_price,purchase_price_currency,sale_price,parts_per_unit,
      customer_visible,active,sale_currency
    ) VALUES (
      v_name,v_barcode,v_ai,v_strength,v_dosage,v_manufacturer,v_category,v_unit,
      v_reorder,v_purchase,v_purchase_currency,v_sale,v_parts,v_visible,true,v_sale_currency
    ) RETURNING * INTO v;
  ELSE
    UPDATE public.products SET
      name=v_name,barcode=v_barcode,active_ingredient=v_ai,strength=v_strength,
      dosage_form=v_dosage,manufacturer=v_manufacturer,category=v_category,unit=v_unit,
      reorder_level=v_reorder,purchase_price=v_purchase,
      purchase_price_currency=v_purchase_currency,sale_price=v_sale,
      parts_per_unit=v_parts,customer_visible=v_visible,sale_currency=v_sale_currency,
      updated_at=now()
    WHERE id=p_product_id RETURNING * INTO v;
  END IF;
  RETURN v;
END;
$$;

CREATE OR REPLACE FUNCTION public.admin_product_catalog_currency_v2(
  p_query text DEFAULT NULL,p_manufacturer text DEFAULT NULL,p_dosage_form text DEFAULT NULL,
  p_category text DEFAULT NULL,p_customer_visible boolean DEFAULT NULL,
  p_limit integer DEFAULT 100,p_offset integer DEFAULT 0,
  p_sort text DEFAULT 'name',p_desc boolean DEFAULT false
)
RETURNS TABLE(
  id uuid,name text,barcode text,active_ingredient text,strength text,dosage_form text,
  manufacturer text,category text,unit text,reorder_level numeric,purchase_price numeric,
  sale_price numeric,parts_per_unit numeric,customer_visible boolean,active boolean,
  total_count bigint,sale_currency text,purchase_price_currency text
)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public,auth
AS $$
  SELECT c.id,c.name,c.barcode,c.active_ingredient,c.strength,c.dosage_form,
    c.manufacturer,c.category,c.unit,c.reorder_level,c.purchase_price,c.sale_price,
    c.parts_per_unit,c.customer_visible,c.active,c.total_count,
    p.sale_currency,p.purchase_price_currency
  FROM public.admin_product_catalog(
    p_query,p_manufacturer,p_dosage_form,p_category,p_customer_visible,
    p_limit,p_offset,p_sort,p_desc
  ) c
  JOIN public.products p ON p.id=c.id
  WHERE public.is_admin();
$$;
REVOKE ALL ON FUNCTION public.admin_product_catalog_currency_v2(text,text,text,text,boolean,integer,integer,text,boolean) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_product_catalog_currency_v2(text,text,text,text,boolean,integer,integer,text,boolean) TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_search_purchase_products_currency_v2(
  p_query text DEFAULT NULL,p_limit integer DEFAULT 40
)
RETURNS TABLE(
  id uuid,name text,barcode text,active_ingredient text,strength text,dosage_form text,
  manufacturer text,category text,unit text,purchase_price numeric,sale_price numeric,
  parts_per_unit numeric,reorder_level numeric,active boolean,customer_visible boolean,
  sale_currency text,purchase_price_currency text
)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public,auth
AS $$
  SELECT c.id,c.name,c.barcode,c.active_ingredient,c.strength,c.dosage_form,
    c.manufacturer,c.category,c.unit,c.purchase_price,c.sale_price,c.parts_per_unit,
    c.reorder_level,c.active,c.customer_visible,p.sale_currency,p.purchase_price_currency
  FROM public.admin_search_purchase_products(p_query,p_limit) c
  JOIN public.products p ON p.id=c.id
  WHERE public.is_admin();
$$;
REVOKE ALL ON FUNCTION public.admin_search_purchase_products_currency_v2(text,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_search_purchase_products_currency_v2(text,integer) TO authenticated;

-- Currency-aware product-price update for the inventory batch editor.
CREATE OR REPLACE FUNCTION public.admin_update_product_prices_currency(
  p_product_id uuid,p_purchase_price numeric,p_sale_price numeric,p_purchase_currency text
) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,auth
AS $$
DECLARE v_currency text:=upper(COALESCE(p_purchase_currency,''));
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin authorization required'; END IF;
  IF v_currency NOT IN ('USD','SYP') THEN RAISE EXCEPTION 'عملة الشراء غير صحيحة'; END IF;
  IF p_purchase_price IS NULL OR p_purchase_price<0 OR p_sale_price IS NULL OR p_sale_price<0 THEN
    RAISE EXCEPTION 'السعر غير صالح';
  END IF;
  UPDATE public.products
  SET purchase_price=p_purchase_price,purchase_price_currency=v_currency,
      sale_price=p_sale_price,updated_at=now()
  WHERE id=p_product_id;
  RETURN FOUND;
END;
$$;
REVOKE ALL ON FUNCTION public.admin_update_product_prices_currency(uuid,numeric,numeric,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_update_product_prices_currency(uuid,numeric,numeric,text) TO authenticated;

-- Compatibility guard: the old 3-argument RPC received an SYP-converted number.
-- It may update the sale price but must no longer overwrite the native purchase price.
CREATE OR REPLACE FUNCTION public.admin_update_product_prices(
  p_product_id uuid,p_purchase_price numeric,p_sale_price numeric
) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,auth
AS $$
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin authorization required'; END IF;
  UPDATE public.products SET sale_price=GREATEST(COALESCE(p_sale_price,0),0),updated_at=now()
  WHERE id=p_product_id;
  RETURN FOUND;
END;
$$;

-- Currency-aware batch trace; legacy trace remains available for older clients.
CREATE OR REPLACE FUNCTION public.admin_product_batch_trace_currency_v2(p_product_id uuid)
RETURNS TABLE(
  id uuid,expiry_date date,quantity numeric,purchase_price numeric,
  purchase_currency text,purchase_fx_rate numeric,original_purchase_price numeric,
  received_date date,supplier_name text,invoice_number text
)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public,auth
AS $$
  SELECT b.id,b.expiry_date,b.quantity,b.purchase_price,b.purchase_currency,
    b.purchase_fx_rate,b.original_purchase_price,b.received_date,s.name,p.invoice_number
  FROM public.batches b
  LEFT JOIN public.suppliers s ON s.id=b.supplier_id
  LEFT JOIN public.purchases p ON p.id=b.purchase_id
  WHERE public.is_admin() AND b.product_id=p_product_id
  ORDER BY b.expiry_date ASC NULLS LAST,b.received_date ASC NULLS LAST,b.id;
$$;
REVOKE ALL ON FUNCTION public.admin_product_batch_trace_currency_v2(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_product_batch_trace_currency_v2(uuid) TO authenticated;

-- Keep the existing batch-edit audit and stock-movement behavior, but interpret
-- the entered price in the batch's own currency and preserve its original amount.
CREATE OR REPLACE FUNCTION public.admin_update_batch_details(
  p_batch_id uuid,p_quantity numeric,p_expiry_date date,
  p_purchase_price numeric DEFAULT NULL,p_sale_price numeric DEFAULT NULL
) RETURNS numeric
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,auth
AS $$
DECLARE
  b public.batches%rowtype;
  v_old numeric;v_new numeric;v_product_name text;
  v_currency text;v_fx numeric;v_purchase_syp numeric;
  v_is_latest boolean;
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin authorization required'; END IF;
  IF p_quantity IS NULL OR p_quantity<0 THEN RAISE EXCEPTION 'الكمية يجب أن تكون صفراً أو أكبر'; END IF;
  IF p_expiry_date IS NULL THEN RAISE EXCEPTION 'تاريخ الصلاحية مطلوب'; END IF;
  IF p_purchase_price IS NOT NULL AND p_purchase_price<0 THEN RAISE EXCEPTION 'سعر النت لا يمكن أن يكون سالباً'; END IF;
  IF p_sale_price IS NOT NULL AND p_sale_price<0 THEN RAISE EXCEPTION 'سعر المبيع لا يمكن أن يكون سالباً'; END IF;
  SELECT * INTO b FROM public.batches WHERE id=p_batch_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'الدفعة غير موجودة'; END IF;
  v_old:=COALESCE(b.quantity,0);v_new:=p_quantity;
  v_currency:=COALESCE(b.purchase_currency,'SYP');
  v_fx:=CASE WHEN v_currency='USD' THEN COALESCE(NULLIF(b.purchase_fx_rate,0),1) ELSE 1 END;
  IF v_currency='USD' AND v_fx<=0 THEN RAISE EXCEPTION 'سعر الصرف التاريخي للدفعة غير صالح'; END IF;
  v_purchase_syp:=CASE WHEN p_purchase_price IS NULL THEN b.purchase_price
    WHEN v_currency='USD' THEN ROUND(p_purchase_price*v_fx,6)
    ELSE p_purchase_price END;
  SELECT name INTO v_product_name FROM public.products WHERE id=b.product_id;
  UPDATE public.batches SET quantity=v_new,expiry_date=p_expiry_date,
    purchase_price=COALESCE(v_purchase_syp,purchase_price),
    original_purchase_price=COALESCE(p_purchase_price,original_purchase_price)
  WHERE id=p_batch_id;
  IF v_new<>v_old THEN
    INSERT INTO public.stock_movements(product_id,batch_id,movement_type,quantity,note,created_by)
    VALUES(b.product_id,b.id,'adjustment',v_new-v_old,'تعديل كمية من بطاقة المادة',auth.uid());
  END IF;
  SELECT NOT EXISTS(
    SELECT 1 FROM public.batches newer
    WHERE newer.product_id=b.product_id
      AND (newer.created_at,newer.id)>(b.created_at,b.id)
  ) INTO v_is_latest;
  IF v_is_latest AND (p_purchase_price IS NOT NULL OR p_sale_price IS NOT NULL) THEN
    UPDATE public.products SET
      purchase_price=CASE WHEN p_purchase_price IS NOT NULL THEN p_purchase_price ELSE purchase_price END,
      purchase_price_currency=CASE WHEN p_purchase_price IS NOT NULL THEN v_currency ELSE purchase_price_currency END,
      sale_price=COALESCE(p_sale_price,sale_price),updated_at=now()
    WHERE id=b.product_id;
  ELSIF p_sale_price IS NOT NULL THEN
    UPDATE public.products SET sale_price=p_sale_price,updated_at=now() WHERE id=b.product_id;
  END IF;
  INSERT INTO public.audit_logs(user_id,action,entity_type,entity_id,details)
  VALUES(auth.uid(),'adjust_stock','batch',b.id,jsonb_build_object(
    'product_id',b.product_id,'product_name',COALESCE(v_product_name,'—'),
    'old_quantity',v_old,'new_quantity',v_new,'delta',v_new-v_old,
    'old_expiry_date',b.expiry_date,'new_expiry_date',p_expiry_date,
    'old_purchase_price',b.original_purchase_price,
    'new_purchase_price',COALESCE(p_purchase_price,b.original_purchase_price),
    'purchase_currency',v_currency,'purchase_fx_rate',v_fx,
    'new_purchase_price_syp',v_purchase_syp,'new_sale_price',p_sale_price,
    'note','تعديل من بطاقة المادة'
  ));
  RETURN v_new;
END;
$$;

-- After either USD or SYP invoice creation, the product master stores the invoice
-- line's original native-currency amount; batch accounting cost remains unchanged.
CREATE OR REPLACE FUNCTION public.admin_create_purchase_with_advance_v3(
  p_currency text,p_supplier_id uuid,p_new_supplier jsonb,p_invoice_number text,
  p_invoice_date date,p_notes text,p_items jsonb,p_payment_amount numeric,
  p_payment_method text,p_payment_notes text,p_discount_type text,
  p_discount_value numeric,p_request_id uuid,p_expected_advance numeric
) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,auth
AS $$
DECLARE
  v_base jsonb;v_payment jsonb;v_id uuid;v_supplier uuid;v_used numeric;
  v_rate numeric;v_result jsonb;v_payload jsonb;v_hash text;
  v_old public.supplier_purchase_requests;v_credit jsonb;r record;
BEGIN
  IF auth.uid() IS NULL OR NOT coalesce(public.is_admin(),false) THEN
    RAISE EXCEPTION 'Admin authorization required';
  END IF;
  IF p_currency IS NULL OR p_currency NOT IN ('USD','SYP') OR p_request_id IS NULL THEN
    RAISE EXCEPTION 'بيانات فاتورة غير مكتملة';
  END IF;
  IF p_payment_amount IS NULL OR p_payment_amount<0
    OR p_payment_amount::text IN ('NaN','Infinity','-Infinity')
    OR p_payment_amount<>round(p_payment_amount,2) THEN
    RAISE EXCEPTION 'المبلغ المدفوع غير صالح';
  END IF;
  IF p_payment_method IS NULL OR p_payment_method NOT IN ('cash','other') THEN
    RAISE EXCEPTION 'طريقة الدفع غير صالحة';
  END IF;
  v_payload:=jsonb_build_object(
    'currency',p_currency,'supplier_id',p_supplier_id,'new_supplier',p_new_supplier,
    'invoice_number',p_invoice_number,'invoice_date',p_invoice_date,'notes',p_notes,
    'items',p_items,'payment_amount',p_payment_amount,'payment_method',p_payment_method,
    'payment_notes',p_payment_notes,'discount_type',p_discount_type,
    'discount_value',p_discount_value,'expected_advance',p_expected_advance
  );
  v_hash:=md5(v_payload::text);
  PERFORM pg_advisory_xact_lock(hashtextextended('purchase-advance:'||p_request_id::text,0));
  SELECT * INTO v_old FROM public.supplier_purchase_requests WHERE request_id=p_request_id;
  IF FOUND THEN
    IF v_old.created_by IS DISTINCT FROM auth.uid() OR v_old.payload_hash<>v_hash THEN
      RAISE EXCEPTION 'معرّف حفظ الفاتورة مستخدم لطلب مختلف';
    END IF;
    IF v_old.purchase_id IS NULL THEN RAISE EXCEPTION 'الفاتورة الخاصة بهذا الطلب حُذفت؛ افتح فاتورة جديدة'; END IF;
    RETURN v_old.result||jsonb_build_object('duplicate',true);
  END IF;
  IF p_supplier_id IS NOT NULL THEN
    PERFORM 1 FROM public.suppliers WHERE id=p_supplier_id FOR UPDATE;
    IF NOT FOUND THEN RAISE EXCEPTION 'المورد غير موجود'; END IF;
    IF p_expected_advance IS NOT NULL AND p_expected_advance IS DISTINCT FROM
      (public.admin_supplier_advance_summary_v1(p_supplier_id,p_currency)->>'advance_credit')::numeric THEN
      RAISE EXCEPTION 'رصيد المورد تغيّر؛ حدّث بيانات الفاتورة قبل الحفظ';
    END IF;
  END IF;
  IF p_currency='USD' THEN
    v_base:=public._ab_create_purchase_usd_core_v1(
      p_supplier_id,p_new_supplier,p_invoice_number,p_invoice_date,p_notes,p_items,
      0,p_payment_method,NULL,p_discount_type,p_discount_value
    );
  ELSE
    v_base:=public._ab_create_purchase_syp_core_v1(
      p_supplier_id,p_new_supplier,p_invoice_number,p_invoice_date,p_notes,p_items,
      0,p_payment_method,NULL,p_discount_type,p_discount_value
    );
  END IF;
  v_id:=(v_base->>'id')::uuid;
  -- Restore the native invoice-line amount on the product master after the legacy
  -- core's SYP accounting-cost update. Historical batch costs remain untouched.
  UPDATE public.products p
  SET purchase_price=pi.purchase_price,
      purchase_price_currency=p_currency,
      updated_at=now()
  FROM public.purchase_items pi
  WHERE pi.purchase_id=v_id AND pi.product_id=p.id
    AND pi.purchase_currency=p_currency;
  SELECT supplier_id,fx_rate INTO v_supplier,v_rate FROM public.purchases WHERE id=v_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'تعذر تأكيد إنشاء الفاتورة'; END IF;
  v_used:=public.apply_supplier_advances_to_purchase_v1(v_id);
  IF p_payment_amount>0 THEN
    v_payment:=public.admin_record_supplier_payment_advance_v3(
      v_supplier,p_payment_amount,p_currency,p_currency,v_rate,v_id,v_id,
      p_payment_method,p_payment_notes
    );
  END IF;
  SELECT * INTO r FROM public.purchases WHERE id=v_id;
  v_credit:=public.admin_supplier_advance_summary_v1(v_supplier,p_currency);
  v_result:=v_base||jsonb_build_object(
    'paid_amount',r.paid_amount,'due_amount',r.due_amount,'payment',v_payment,
    'applied_advance',v_used,'advance_created',coalesce((v_payment->>'advance_amount')::numeric,0),
    'advance_balance',(v_credit->>'advance_credit')::numeric
  );
  INSERT INTO public.supplier_purchase_requests(request_id,purchase_id,payload_hash,result,created_by)
  VALUES(p_request_id,v_id,v_hash,v_result,auth.uid());
  INSERT INTO public.audit_logs(user_id,action,entity_type,entity_id,details)
  VALUES(auth.uid(),'purchase_with_supplier_advance','purchase',v_id,
    jsonb_build_object('supplier_id',v_supplier,'currency',p_currency,'applied_advance',v_used,
      'advance_created',coalesce((v_payment->>'advance_amount')::numeric,0),
      'actual_payment',p_payment_amount,'request_id',p_request_id));
  RETURN v_result;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_create_purchase_with_advance_v3(text,uuid,jsonb,text,date,text,jsonb,numeric,text,text,text,numeric,uuid,numeric) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_create_purchase_with_advance_v3(text,uuid,jsonb,text,date,text,jsonb,numeric,text,text,text,numeric,uuid,numeric) TO authenticated;

COMMIT;

-- Read-only verification after migration:
-- SELECT purchase_price_currency,count(*) FROM public.products GROUP BY 1;
-- SELECT classification,count(*) FROM public.product_purchase_currency_recovery_audit GROUP BY 1;
