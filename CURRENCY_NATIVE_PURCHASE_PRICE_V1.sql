-- Pharmacy Abdelhadi: preserve purchase prices in their original currency.
-- Additive, auditable migration. No invoice totals, payments, stock quantities,
-- batch accounting costs, supplier balances, or exchange-rate settings are changed.

BEGIN;
SET LOCAL lock_timeout='5s';
SET LOCAL statement_timeout='120s';

ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS purchase_price_currency text;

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

-- Determine the latest purchase line per product, independent of remaining stock.
-- Recover the net native price using the invoice's own discount factor, matching
-- the SYP accounting snapshot that the old purchase workflow wrote to products.
CREATE TEMP TABLE ab_latest_product_purchase_line ON COMMIT DROP AS
SELECT DISTINCT ON (pi.product_id)
  pi.product_id,pi.id AS purchase_item_id,pi.purchase_currency,
  pi.purchase_price AS original_price,pi.purchase_price_syp AS syp_snapshot,
  CASE WHEN COALESCE(pu.subtotal,0)>0
    THEN pi.purchase_price*(pu.total/pu.subtotal)
    ELSE pi.purchase_price END AS net_original_price,
  pu.created_at AS purchase_created_at,pi.created_at AS item_created_at
FROM public.purchase_items pi
JOIN public.purchases pu ON pu.id=pi.purchase_id
WHERE pi.product_id IS NOT NULL
ORDER BY pi.product_id,pu.created_at DESC NULLS LAST,
         pi.created_at DESC NULLS LAST,pi.id DESC;

-- A small set of legacy products has no linked purchase line but does have a
-- latest SYP batch whose accounting cost exactly equals the product master
-- price. This is sufficient currency evidence without changing the amount.
CREATE TEMP TABLE ab_latest_product_batch ON COMMIT DROP AS
SELECT DISTINCT ON (b.product_id)
  b.product_id,b.id AS batch_id,b.purchase_currency,
  b.purchase_price AS batch_cost_syp,b.purchase_fx_rate,
  b.original_purchase_price,b.purchase_item_id
FROM public.batches b
ORDER BY b.product_id,b.created_at DESC NULLS LAST,b.id DESC;

-- Audit every product, including products without invoice evidence. Unknown
-- historical currencies stay NULL rather than being guessed from price size.
INSERT INTO public.product_purchase_currency_recovery_audit
  (product_id,product_name,old_purchase_price,new_purchase_price,
   old_purchase_price_currency,new_purchase_price_currency,purchase_item_id,classification)
SELECT p.id,p.name,p.purchase_price,
  CASE WHEN l.purchase_currency='USD'
     AND l.original_price>0 AND l.syp_snapshot>0
     AND abs(p.purchase_price-l.syp_snapshot)<0.00001
    THEN l.net_original_price
    ELSE p.purchase_price END,
  p.purchase_price_currency,
  CASE
    WHEN l.purchase_currency='USD'
     AND l.original_price>0 AND l.syp_snapshot>0
     AND (abs(p.purchase_price-l.syp_snapshot)<0.00001
       OR abs(p.purchase_price-l.net_original_price)<0.00001
       OR abs(p.purchase_price-l.original_price)<0.00001)
      THEN 'USD'
    WHEN l.purchase_currency='USD' THEN NULL
    WHEN l.purchase_currency='SYP' THEN 'SYP'
    ELSE NULL
  END,
  l.purchase_item_id,
  CASE
    WHEN l.purchase_currency='USD'
     AND l.original_price>0 AND l.syp_snapshot>0
     AND abs(p.purchase_price-l.syp_snapshot)<0.00001
      THEN 'restored_from_latest_usd_invoice_net_price'
    WHEN l.purchase_currency='USD'
     AND l.original_price>0 AND l.syp_snapshot>0
     AND abs(p.purchase_price-l.net_original_price)<0.00001
      THEN 'already_native_usd_net_price_no_numeric_change'
    WHEN l.purchase_currency='USD'
     AND l.original_price>0 AND l.syp_snapshot>0
     AND abs(p.purchase_price-l.original_price)<0.00001
      THEN 'already_native_usd_gross_price_no_numeric_change'
    WHEN l.purchase_currency='USD'
      THEN 'ambiguous_usd_price_left_unchanged'
    WHEN l.purchase_currency='SYP'
      THEN 'latest_purchase_is_syp_no_numeric_change'
    ELSE 'no_linked_purchase_currency_evidence_left_unclassified'
  END
FROM public.products p
LEFT JOIN ab_latest_product_purchase_line l ON l.product_id=p.id
ON CONFLICT(product_id) DO NOTHING;

-- Restore only a converted value when it exactly matches the latest invoice's
-- saved SYP cost snapshot. The restored product master price is net USD.
UPDATE public.products p
SET purchase_price=l.net_original_price,
    purchase_price_currency='USD',
    updated_at=now()
FROM ab_latest_product_purchase_line l
WHERE l.product_id=p.id AND l.purchase_currency='USD'
  AND l.original_price>0 AND l.syp_snapshot>0
  AND abs(p.purchase_price-l.syp_snapshot)<0.00001;

-- Mark values already equal to a documented native amount as USD without
-- changing their numeric value.
UPDATE public.products p
SET purchase_price_currency='USD',updated_at=now()
FROM ab_latest_product_purchase_line l
WHERE l.product_id=p.id AND l.purchase_currency='USD'
  AND l.original_price>0 AND l.syp_snapshot>0
  AND (abs(p.purchase_price-l.net_original_price)<0.00001
    OR abs(p.purchase_price-l.original_price)<0.00001);

-- All other latest-USD product master amounts remain numerically untouched and
-- are marked unknown for manual review; no blanket division by FX is performed.
UPDATE public.products p
SET purchase_price_currency=NULL,updated_at=now()
FROM ab_latest_product_purchase_line l
WHERE l.product_id=p.id AND l.purchase_currency='USD'
  AND l.original_price>0 AND l.syp_snapshot>0
  AND abs(p.purchase_price-l.syp_snapshot)>=0.00001
  AND abs(p.purchase_price-l.net_original_price)>=0.00001
  AND abs(p.purchase_price-l.original_price)>=0.00001;

UPDATE public.products p
SET purchase_price_currency='SYP',updated_at=now()
FROM ab_latest_product_purchase_line l
WHERE l.product_id=p.id AND l.purchase_currency='SYP';

-- Recover currency metadata from a latest standalone SYP batch only when its
-- saved SYP accounting cost exactly matches the current product master price.
-- The numeric price, stock quantity, and all invoice/account balances stay put.
UPDATE public.products p
SET purchase_price_currency='SYP',updated_at=now()
FROM ab_latest_product_batch b
WHERE b.product_id=p.id
  AND b.purchase_currency='SYP'
  AND abs(p.purchase_price-b.batch_cost_syp)<0.00001
  AND NOT EXISTS (
    SELECT 1 FROM ab_latest_product_purchase_line l WHERE l.product_id=p.id
  );

UPDATE public.product_purchase_currency_recovery_audit a
SET new_purchase_price_currency='SYP',
    classification='latest_syp_batch_exact_match'
FROM ab_latest_product_batch b
JOIN public.products p ON p.id=b.product_id
WHERE a.product_id=p.id
  AND b.purchase_currency='SYP'
  AND abs(p.purchase_price-b.batch_cost_syp)<0.00001
  AND NOT EXISTS (
    SELECT 1 FROM ab_latest_product_purchase_line l WHERE l.product_id=p.id
  );

-- Existing products without invoice or matching batch proof intentionally remain unknown. New
-- products default to SYP unless their creator explicitly selects USD.
ALTER TABLE public.products
  ALTER COLUMN purchase_price_currency SET DEFAULT 'SYP';

-- Preserve the existing product-save contract and add an independent purchase
-- currency. Existing clients omitting the new property retain the saved currency.
CREATE OR REPLACE FUNCTION public.admin_save_pharmacy_product(
  p_product_id uuid DEFAULT NULL,
  p_payload jsonb DEFAULT '{}'::jsonb
) RETURNS public.products
LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v public.products;
  v_name text; v_barcode text; v_ai text; v_strength text; v_dosage text;
  v_manufacturer text; v_category text; v_unit text;
  v_reorder numeric; v_purchase numeric; v_sale numeric; v_parts numeric;
  v_visible boolean; v_sale_currency text; v_purchase_currency text;
  v_existing_purchase_currency text;
  v_existing_purchase_price numeric;
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'غير مصرح'; END IF;
  IF p_product_id IS NOT NULL THEN
    SELECT purchase_price_currency,purchase_price
      INTO v_existing_purchase_currency,v_existing_purchase_price
    FROM public.products WHERE id=p_product_id FOR UPDATE;
    IF NOT FOUND THEN RAISE EXCEPTION 'المنتج غير موجود'; END IF;
    IF v_existing_purchase_currency='USD'
       AND NOT (p_payload ? 'purchase_price_currency')
       AND p_payload ? 'purchase_price'
       AND NULLIF(p_payload->>'purchase_price','')::numeric IS DISTINCT FROM v_existing_purchase_price THEN
      RAISE EXCEPTION 'تحديث آمن مطلوب: أعد تحميل النظام قبل تعديل سعر شراء منتج بالدولار';
    END IF;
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
  IF v_purchase_currency NOT IN ('SYP','USD') THEN RAISE EXCEPTION 'عملة سعر الشراء غير صحيحة'; END IF;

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
$function$;
REVOKE ALL ON FUNCTION public.admin_save_pharmacy_product(uuid,jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_save_pharmacy_product(uuid,jsonb) TO authenticated;

-- New catalog/search RPCs append purchase_price_currency without changing the
-- existing return signatures used by older deployed clients.
CREATE OR REPLACE FUNCTION public.admin_product_catalog_currency_v2(
  p_query text DEFAULT NULL,p_manufacturer text DEFAULT NULL,p_dosage_form text DEFAULT NULL,
  p_category text DEFAULT NULL,p_customer_visible boolean DEFAULT NULL,
  p_limit integer DEFAULT 100,p_offset integer DEFAULT 0,
  p_sort text DEFAULT 'name',p_desc boolean DEFAULT false
) RETURNS SETOF jsonb
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path TO ''
AS $function$
  SELECT to_jsonb(c) || jsonb_build_object(
    'sale_currency',p.sale_currency,
    'purchase_price_currency',p.purchase_price_currency
  )
  FROM public.admin_product_catalog(
    p_query,p_manufacturer,p_dosage_form,p_category,p_customer_visible,
    p_limit,p_offset,p_sort,p_desc
  ) c
  JOIN public.products p ON p.id=c.id
  WHERE public.is_admin();
$function$;
REVOKE ALL ON FUNCTION public.admin_product_catalog_currency_v2(text,text,text,text,boolean,integer,integer,text,boolean) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_product_catalog_currency_v2(text,text,text,text,boolean,integer,integer,text,boolean) TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_search_purchase_products_currency_v2(
  p_query text DEFAULT NULL,p_limit integer DEFAULT 40
) RETURNS SETOF jsonb
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path TO ''
AS $function$
  SELECT to_jsonb(c) || jsonb_build_object(
    'sale_currency',p.sale_currency,
    'purchase_price_currency',p.purchase_price_currency
  )
  FROM public.admin_search_purchase_products(p_query,p_limit) c
  JOIN public.products p ON p.id=c.id
  WHERE public.is_admin();
$function$;
REVOKE ALL ON FUNCTION public.admin_search_purchase_products_currency_v2(text,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_search_purchase_products_currency_v2(text,integer) TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_search_pos_products_currency_v2(
  p_query text,p_limit integer DEFAULT 30
) RETURNS SETOF jsonb
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path TO ''
AS $function$
  SELECT to_jsonb(p) || jsonb_build_object(
    'stock',COALESCE(SUM(CASE WHEN b.quantity>0
      AND (b.expiry_date IS NULL OR b.expiry_date>=CURRENT_DATE)
      THEN b.quantity ELSE 0 END),0),
    'expiry_date',MIN(CASE WHEN b.quantity>0
      AND (b.expiry_date IS NULL OR b.expiry_date>=CURRENT_DATE)
      THEN b.expiry_date END),
    'current_fx_rate',fx.usd_to_syp,
    'sale_price_syp',CASE WHEN p.sale_currency='USD'
      THEN p.sale_price*fx.usd_to_syp ELSE p.sale_price END,
    'purchase_price_currency',p.purchase_price_currency
  )
  FROM public.products p
  CROSS JOIN public.pharmacy_currency_settings fx
  LEFT JOIN public.batches b ON b.product_id=p.id
  WHERE public.is_admin() AND (
    COALESCE(p.barcode,'') ILIKE p_query||'%'
    OR EXISTS (SELECT 1 FROM public.product_barcodes pb
      WHERE pb.product_id=p.id AND pb.barcode=trim(p_query))
    OR COALESCE(p.name,'') ILIKE '%'||p_query||'%'
    OR COALESCE(p.active_ingredient,'') ILIKE '%'||p_query||'%'
  )
  GROUP BY p.id,fx.usd_to_syp
  ORDER BY CASE WHEN p.barcode=p_query THEN 0
    WHEN lower(COALESCE(p.name,''))=lower(p_query) THEN 1
    WHEN lower(COALESCE(p.name,'')) LIKE lower(p_query)||'%' THEN 2
    WHEN COALESCE(p.active_ingredient,'') ILIKE '%'||p_query||'%' THEN 3 ELSE 4 END,
    MIN(CASE WHEN b.quantity>0 AND (b.expiry_date IS NULL OR b.expiry_date>=CURRENT_DATE)
      THEN b.expiry_date END) NULLS LAST,p.name
  LIMIT GREATEST(1,LEAST(COALESCE(p_limit,30),100));
$function$;
REVOKE ALL ON FUNCTION public.admin_search_pos_products_currency_v2(text,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_search_pos_products_currency_v2(text,integer) TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_product_batch_trace_currency_v2(p_product_id uuid)
RETURNS TABLE(
  id uuid,expiry_date date,quantity numeric,purchase_price numeric,
  received_date date,supplier_name text,invoice_number text,
  purchase_currency text,purchase_fx_rate numeric,original_purchase_price numeric
)
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path TO ''
AS $function$
  SELECT b.id,b.expiry_date,b.quantity,b.purchase_price,b.received_date,
    s.name,p.invoice_number,b.purchase_currency,b.purchase_fx_rate,
    CASE
      WHEN b.original_purchase_price IS NOT NULL THEN b.original_purchase_price
      WHEN b.purchase_currency='USD' AND pi.purchase_currency='USD' THEN pi.purchase_price
      ELSE NULL
    END
  FROM public.batches b
  LEFT JOIN public.suppliers s ON s.id=b.supplier_id
  LEFT JOIN public.purchases p ON p.id=b.purchase_id
  LEFT JOIN public.purchase_items pi ON pi.id=b.purchase_item_id
  WHERE public.is_admin() AND b.product_id=p_product_id
  ORDER BY b.expiry_date ASC NULLS LAST,b.received_date ASC NULLS LAST,b.id;
$function$;
REVOKE ALL ON FUNCTION public.admin_product_batch_trace_currency_v2(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_product_batch_trace_currency_v2(uuid) TO authenticated;

-- Native-currency update for product master prices. The old 3-argument RPC is
-- retained as a compatibility shim but no longer accepts a converted cost.
CREATE OR REPLACE FUNCTION public.admin_update_product_prices_currency(
  p_product_id uuid,p_purchase_price numeric,p_sale_price numeric,p_purchase_currency text
) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE v_currency text:=upper(COALESCE(p_purchase_currency,''));
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin authorization required'; END IF;
  IF v_currency NOT IN ('USD','SYP') THEN RAISE EXCEPTION 'عملة الشراء غير صحيحة'; END IF;
  IF p_purchase_price IS NULL OR p_purchase_price<0
    OR p_sale_price IS NULL OR p_sale_price<0 THEN
    RAISE EXCEPTION 'السعر غير صالح';
  END IF;
  UPDATE public.products
  SET purchase_price=p_purchase_price,purchase_price_currency=v_currency,
      sale_price=p_sale_price,updated_at=now()
  WHERE id=p_product_id;
  RETURN FOUND;
END;
$function$;
REVOKE ALL ON FUNCTION public.admin_update_product_prices_currency(uuid,numeric,numeric,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_update_product_prices_currency(uuid,numeric,numeric,text) TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_update_product_prices(
  p_product_id uuid,p_purchase_price numeric,p_sale_price numeric
) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO ''
AS $function$
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin authorization required'; END IF;
  -- Intentionally ignore the legacy purchase argument: old clients passed a
  -- converted SYP amount while retaining the USD symbol.
  UPDATE public.products SET sale_price=GREATEST(COALESCE(p_sale_price,0),0),
    updated_at=now() WHERE id=p_product_id;
  RETURN FOUND;
END;
$function$;
REVOKE ALL ON FUNCTION public.admin_update_product_prices(uuid,numeric,numeric) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_update_product_prices(uuid,numeric,numeric) TO authenticated;

-- Create or edit an inventory batch and update its product master in one transaction.
-- The entered purchase price is always native; only the batch accounting-cost
-- snapshot is converted, using the historical FX for an existing USD batch.
CREATE OR REPLACE FUNCTION public.admin_save_inventory_batch_currency(
  p_batch_id uuid,
  p_product_id uuid,
  p_expiry_date date,
  p_quantity numeric,
  p_purchase_price numeric,
  p_purchase_currency text,
  p_purchase_fx_rate numeric,
  p_sale_price numeric,
  p_received_date date
) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_batch public.batches%rowtype;
  v_product public.products%rowtype;
  v_currency text:=upper(COALESCE(p_purchase_currency,''));
  v_fx numeric;
  v_cost_syp numeric;
  v_old_qty numeric:=0;
  v_id uuid;
  v_is_latest boolean:=true;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_admin() THEN
    RAISE EXCEPTION 'Admin authorization required';
  END IF;
  IF v_currency NOT IN ('USD','SYP') THEN RAISE EXCEPTION 'عملة الشراء غير صحيحة'; END IF;
  IF p_quantity IS NULL OR p_quantity<0 OR (p_batch_id IS NULL AND p_quantity<=0) OR p_expiry_date IS NULL
     OR p_purchase_price IS NULL OR p_purchase_price<0
     OR p_sale_price IS NULL OR p_sale_price<0 THEN
    RAISE EXCEPTION 'بيانات الدفعة أو الأسعار غير صالحة';
  END IF;
  SELECT * INTO v_product FROM public.products WHERE id=p_product_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'المنتج غير موجود'; END IF;

  IF p_batch_id IS NOT NULL THEN
    SELECT * INTO v_batch FROM public.batches WHERE id=p_batch_id FOR UPDATE;
    IF NOT FOUND OR v_batch.product_id<>p_product_id THEN
      RAISE EXCEPTION 'الدفعة غير موجودة أو لا تتبع هذا المنتج';
    END IF;
    v_old_qty:=COALESCE(v_batch.quantity,0);
    SELECT NOT EXISTS(
      SELECT 1 FROM public.batches newer
      WHERE newer.product_id=p_product_id
        AND (newer.created_at,newer.id)>(v_batch.created_at,v_batch.id)
    ) INTO v_is_latest;
  END IF;

  IF v_currency='USD' THEN
    v_fx:=CASE
      WHEN p_batch_id IS NOT NULL AND v_batch.purchase_currency='USD'
        THEN COALESCE(NULLIF(v_batch.purchase_fx_rate,0),p_purchase_fx_rate)
      ELSE p_purchase_fx_rate
    END;
    IF v_fx IS NULL OR v_fx<=1 THEN RAISE EXCEPTION 'سعر صرف الدولار غير صالح'; END IF;
    v_cost_syp:=ROUND(p_purchase_price*v_fx,6);
  ELSE
    v_fx:=1;
    v_cost_syp:=p_purchase_price;
  END IF;

  IF p_batch_id IS NULL THEN
    INSERT INTO public.batches(
      product_id,expiry_date,quantity,purchase_price,purchase_currency,
      purchase_fx_rate,original_purchase_price,received_date
    ) VALUES (
      p_product_id,p_expiry_date,p_quantity,v_cost_syp,v_currency,
      v_fx,p_purchase_price,COALESCE(p_received_date,CURRENT_DATE)
    ) RETURNING id INTO v_id;
  ELSE
    UPDATE public.batches SET
      expiry_date=p_expiry_date,quantity=p_quantity,purchase_price=v_cost_syp,
      purchase_currency=v_currency,purchase_fx_rate=v_fx,
      original_purchase_price=p_purchase_price,
      received_date=COALESCE(p_received_date,received_date)
    WHERE id=p_batch_id
    RETURNING id INTO v_id;
    IF p_quantity<>v_old_qty THEN
      INSERT INTO public.stock_movements(product_id,batch_id,movement_type,quantity,note,created_by)
      VALUES(p_product_id,p_batch_id,'adjustment',p_quantity-v_old_qty,
        'تعديل كمية الدفعة',auth.uid());
    END IF;
  END IF;

  UPDATE public.products SET
    purchase_price=CASE WHEN v_is_latest THEN p_purchase_price ELSE purchase_price END,
    purchase_price_currency=CASE WHEN v_is_latest THEN v_currency ELSE purchase_price_currency END,
    sale_price=p_sale_price,updated_at=now()
  WHERE id=p_product_id;

  INSERT INTO public.audit_logs(user_id,action,entity_type,entity_id,details)
  VALUES(auth.uid(),CASE WHEN p_batch_id IS NULL THEN 'create_inventory_batch' ELSE 'adjust_stock' END,
    'batch',v_id,jsonb_build_object(
      'product_id',p_product_id,'purchase_price_original',p_purchase_price,
      'purchase_currency',v_currency,'purchase_fx_rate',v_fx,
      'purchase_price_syp',v_cost_syp,'old_quantity',v_old_qty,
      'new_quantity',p_quantity,'expiry_date',p_expiry_date,
      'sale_price',p_sale_price,'note','حفظ دفعة بعملة الشراء الأصلية'
    ));
  RETURN v_id;
END;
$function$;
REVOKE ALL ON FUNCTION public.admin_save_inventory_batch_currency(uuid,uuid,date,numeric,numeric,text,numeric,numeric,date) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_save_inventory_batch_currency(uuid,uuid,date,numeric,numeric,text,numeric,numeric,date) TO authenticated;

-- Batch edits take the entered native price, preserve the batch's historical FX,
-- and update the product master only when this is its latest batch.
CREATE OR REPLACE FUNCTION public.admin_update_batch_details_currency(
  p_batch_id uuid,p_quantity numeric,p_expiry_date date,
  p_purchase_price numeric,p_purchase_currency text,p_sale_price numeric
) RETURNS numeric
LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  b public.batches%rowtype;
  v_old numeric;v_new numeric;v_product_name text;
  v_currency text;v_fx numeric;v_purchase_syp numeric;
  v_is_latest boolean;v_current_fx numeric;
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin authorization required'; END IF;
  IF p_quantity IS NULL OR p_quantity<0 THEN RAISE EXCEPTION 'الكمية يجب أن تكون صفراً أو أكبر'; END IF;
  IF p_expiry_date IS NULL THEN RAISE EXCEPTION 'تاريخ الصلاحية مطلوب'; END IF;
  IF p_purchase_price IS NOT NULL AND p_purchase_price<0 THEN RAISE EXCEPTION 'سعر النت لا يمكن أن يكون سالباً'; END IF;
  IF p_sale_price IS NOT NULL AND p_sale_price<0 THEN RAISE EXCEPTION 'سعر المبيع لا يمكن أن يكون سالباً'; END IF;
  SELECT * INTO b FROM public.batches WHERE id=p_batch_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'الدفعة غير موجودة'; END IF;
  v_old:=COALESCE(b.quantity,0);v_new:=p_quantity;
  v_currency:=upper(COALESCE(NULLIF(p_purchase_currency,''),b.purchase_currency,'SYP'));
  IF v_currency NOT IN ('USD','SYP') THEN RAISE EXCEPTION 'عملة الشراء غير صحيحة'; END IF;
  SELECT usd_to_syp INTO v_current_fx FROM public.pharmacy_currency_settings WHERE id=1;
  v_fx:=CASE WHEN v_currency='USD'
    THEN COALESCE(NULLIF(b.purchase_fx_rate,0),NULLIF(v_current_fx,0))
    ELSE 1 END;
  IF v_currency='USD' AND (v_fx IS NULL OR v_fx<=1) THEN
    RAISE EXCEPTION 'سعر الصرف التاريخي للدفعة غير صالح';
  END IF;
  v_purchase_syp:=CASE WHEN p_purchase_price IS NULL THEN b.purchase_price
    WHEN v_currency='USD' THEN ROUND(p_purchase_price*v_fx,6)
    ELSE p_purchase_price END;
  SELECT name INTO v_product_name FROM public.products WHERE id=b.product_id;
  UPDATE public.batches SET quantity=v_new,expiry_date=p_expiry_date,
    purchase_price=COALESCE(v_purchase_syp,purchase_price),
    purchase_currency=v_currency,
    purchase_fx_rate=v_fx,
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
  IF v_is_latest AND p_purchase_price IS NOT NULL THEN
    UPDATE public.products SET purchase_price=p_purchase_price,
      purchase_price_currency=v_currency,
      sale_price=COALESCE(p_sale_price,sale_price),updated_at=now()
    WHERE id=b.product_id;
  ELSIF p_sale_price IS NOT NULL THEN
    UPDATE public.products SET sale_price=p_sale_price,updated_at=now()
    WHERE id=b.product_id;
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
$function$;
REVOKE ALL ON FUNCTION public.admin_update_batch_details_currency(uuid,numeric,date,numeric,text,numeric) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_update_batch_details_currency(uuid,numeric,date,numeric,text,numeric) TO authenticated;

-- Compatibility wrapper for older clients: never accept a converted purchase
-- amount from the old UI. Quantity/expiry and sale price remain editable.
CREATE OR REPLACE FUNCTION public.admin_update_batch_details(
  p_batch_id uuid,p_quantity numeric,p_expiry_date date,
  p_purchase_price numeric DEFAULT NULL,p_sale_price numeric DEFAULT NULL
) RETURNS numeric
LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO ''
AS $function$
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin authorization required'; END IF;
  RETURN public.admin_update_batch_details_currency(
    p_batch_id,p_quantity,p_expiry_date,NULL,NULL,p_sale_price
  );
END;
$function$;
REVOKE ALL ON FUNCTION public.admin_update_batch_details(uuid,numeric,date,numeric,numeric) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_update_batch_details(uuid,numeric,date,numeric,numeric) TO authenticated;

-- Replace the purchase wrapper with the existing logic unchanged, then restore
-- product-master purchase prices from the original amount saved on each invoice
-- line. Batch purchase_price remains the accounting cost in SYP.
CREATE OR REPLACE FUNCTION public.admin_create_purchase_with_advance_v3(
  p_currency text,p_supplier_id uuid,p_new_supplier jsonb,p_invoice_number text,
  p_invoice_date date,p_notes text,p_items jsonb,p_payment_amount numeric,
  p_payment_method text,p_payment_notes text,p_discount_type text,
  p_discount_value numeric,p_request_id uuid,p_expected_advance numeric DEFAULT NULL
) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO ''
AS $function$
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

  UPDATE public.products pr
  SET purchase_price=ROUND(pi.purchase_price*CASE
        WHEN COALESCE(pu.subtotal,0)>0 THEN pu.total/pu.subtotal ELSE 1 END,6),
      purchase_price_currency=pi.purchase_currency,
      updated_at=now()
  FROM public.purchase_items pi
  JOIN public.purchases pu ON pu.id=pi.purchase_id
  WHERE pi.purchase_id=v_id AND pi.product_id=pr.id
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
$function$;

REVOKE ALL ON FUNCTION public.admin_create_purchase_with_advance_v3(text,uuid,jsonb,text,date,text,jsonb,numeric,text,text,text,numeric,uuid,numeric) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_create_purchase_with_advance_v3(text,uuid,jsonb,text,date,text,jsonb,numeric,text,text,text,numeric,uuid,numeric) TO authenticated;

COMMIT;

-- Verification queries:
-- SELECT purchase_price_currency,count(*) FROM public.products GROUP BY 1;
-- SELECT classification,count(*) FROM public.product_purchase_currency_recovery_audit GROUP BY 1;
-- SELECT count(*) FROM public.product_purchase_currency_recovery_audit
-- WHERE classification='ambiguous_usd_price_left_unchanged';
