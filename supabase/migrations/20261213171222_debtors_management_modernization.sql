-- Safe debtor profile management and auditable balance write-off.
-- Existing sales, debtor transactions and cashbox movements are never rewritten.

CREATE OR REPLACE FUNCTION public.admin_list_debtors()
RETURNS TABLE(
  id uuid, name text, phone text, address text, notes text,
  created_at timestamptz, total_debt numeric, total_paid numeric,
  balance numeric, last_activity timestamptz
)
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path TO 'public','auth'
AS $$
  SELECT d.id,d.name,d.phone,d.address,d.notes,d.created_at,
    COALESCE(SUM(t.debit),0),
    COALESCE(SUM(t.credit) FILTER (WHERE t.transaction_type='payment'),0),
    COALESCE(SUM(t.debit-t.credit),0),
    MAX(t.created_at)
  FROM public.debtors d
  LEFT JOIN public.debtor_transactions t ON t.debtor_id=d.id
  WHERE public.is_admin() AND d.active IS TRUE
  GROUP BY d.id
  ORDER BY COALESCE(SUM(t.debit-t.credit),0) DESC,d.name;
$$;

CREATE OR REPLACE FUNCTION public.admin_search_debtors(p_query text DEFAULT NULL)
RETURNS TABLE(id uuid,name text,phone text,balance numeric)
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path TO 'public','auth'
AS $$
  SELECT d.id,d.name,d.phone,COALESCE(SUM(t.debit-t.credit),0)
  FROM public.debtors d
  LEFT JOIN public.debtor_transactions t ON t.debtor_id=d.id
  WHERE public.is_admin() AND d.active IS TRUE
    AND (NULLIF(trim(COALESCE(p_query,'')),'') IS NULL
      OR (d.name||' '||COALESCE(d.phone,'')) ILIKE '%'||trim(p_query)||'%')
  GROUP BY d.id ORDER BY d.name LIMIT 30;
$$;

CREATE OR REPLACE FUNCTION public.admin_debtor_ledger(p_debtor_id uuid)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path TO 'public','auth'
AS $$
DECLARE v jsonb;
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin authorization required'; END IF;
  SELECT jsonb_build_object(
    'debtor',to_jsonb(d),
    'balance',COALESCE((SELECT SUM(debit-credit) FROM public.debtor_transactions WHERE debtor_id=d.id),0),
    'transactions',COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
        'id',t.id,'type',t.transaction_type,'sale_id',t.sale_id,'amount',t.amount,
        'debit',t.debit,'credit',t.credit,'payment_method',t.payment_method,
        'notes',t.notes,'created_at',t.created_at,'currency',t.currency,
        'fx_rate',t.fx_rate,'amount_syp',t.amount_syp,'sale_total',s.total,
        'items',COALESCE((
          SELECT jsonb_agg(jsonb_build_object(
            'product_name',p.name,'quantity',si.quantity,
            'unit_price',si.unit_price,'unit_cost',si.unit_cost
          ) ORDER BY p.name)
          FROM public.sale_items si JOIN public.products p ON p.id=si.product_id
          WHERE si.sale_id=t.sale_id
        ),'[]'::jsonb)
      ) ORDER BY t.created_at DESC)
      FROM public.debtor_transactions t
      LEFT JOIN public.sales s ON s.id=t.sale_id
      WHERE t.debtor_id=d.id
    ),'[]'::jsonb)
  ) INTO v FROM public.debtors d WHERE d.id=p_debtor_id;
  IF v IS NULL THEN RAISE EXCEPTION 'Debtor not found'; END IF;
  RETURN v;
END;
$$;

CREATE OR REPLACE FUNCTION public.admin_update_debtor(
  p_debtor_id uuid,p_name text,p_phone text DEFAULT NULL,
  p_address text DEFAULT NULL,p_notes text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO 'public','auth'
AS $$
DECLARE v_old public.debtors%ROWTYPE; v_new public.debtors%ROWTYPE;
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin authorization required'; END IF;
  IF NULLIF(trim(COALESCE(p_name,'')),'') IS NULL THEN RAISE EXCEPTION 'اسم المتدين مطلوب'; END IF;
  SELECT * INTO v_old FROM public.debtors WHERE id=p_debtor_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ملف المتدين غير موجود'; END IF;
  IF v_old.active IS NOT TRUE THEN RAISE EXCEPTION 'لا يمكن تعديل ملف مؤرشف'; END IF;
  UPDATE public.debtors SET
    name=trim(p_name),
    phone=NULLIF(trim(COALESCE(p_phone,'')),''),
    address=NULLIF(trim(COALESCE(p_address,'')),''),
    notes=NULLIF(trim(COALESCE(p_notes,'')),''),
    updated_at=now()
  WHERE id=p_debtor_id
  RETURNING * INTO v_new;
  INSERT INTO public.audit_logs(user_id,action,entity_type,entity_id,details)
  VALUES(auth.uid(),'admin_update_debtor','debtor',p_debtor_id,
    jsonb_build_object(
      'old',jsonb_build_object('name',v_old.name,'phone',v_old.phone,'address',v_old.address,'notes',v_old.notes),
      'new',jsonb_build_object('name',v_new.name,'phone',v_new.phone,'address',v_new.address,'notes',v_new.notes)
    ));
  RETURN to_jsonb(v_new);
END;
$$;

CREATE OR REPLACE FUNCTION public.admin_writeoff_debtor_balance(
  p_debtor_id uuid,p_reason text
)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO 'public','auth'
AS $$
DECLARE v_name text; v_balance numeric; v_tx uuid;
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin authorization required'; END IF;
  IF NULLIF(trim(COALESCE(p_reason,'')),'') IS NULL THEN RAISE EXCEPTION 'سبب تصفير الدين مطلوب'; END IF;
  SELECT d.name,COALESCE((
    SELECT SUM(t.debit-t.credit) FROM public.debtor_transactions t WHERE t.debtor_id=d.id
  ),0)
  INTO v_name,v_balance
  FROM public.debtors d
  WHERE d.id=p_debtor_id AND d.active IS TRUE
  FOR UPDATE OF d;
  IF NOT FOUND THEN RAISE EXCEPTION 'ملف المتدين غير موجود أو مؤرشف'; END IF;
  IF EXISTS(SELECT 1 FROM public.debtor_transactions t WHERE t.debtor_id=p_debtor_id AND t.currency<>'SYP') THEN
    RAISE EXCEPTION 'هذا الحساب يحتوي على عملة غير الليرة؛ لا يمكن تصفيره عبر تسوية الليرة';
  END IF;
  IF v_balance<=0 THEN RAISE EXCEPTION 'لا يوجد دين موجب لتصفيره؛ الرصيد الحالي: %',v_balance; END IF;
  INSERT INTO public.debtor_transactions(
    debtor_id,transaction_type,amount,debit,credit,payment_method,notes,
    created_by,currency,fx_rate,amount_syp
  ) VALUES(
    p_debtor_id,'adjustment',v_balance,0,v_balance,'credit',
    'تصفير دين بموافقة الإدارة: '||trim(p_reason),
    auth.uid(),'SYP',1,v_balance
  ) RETURNING id INTO v_tx;
  INSERT INTO public.audit_logs(user_id,action,entity_type,entity_id,details)
  VALUES(auth.uid(),'admin_debtor_writeoff','debtor',p_debtor_id,
    jsonb_build_object('name',v_name,'transaction_id',v_tx,'written_off_amount',v_balance,
      'currency','SYP','reason',trim(p_reason),'previous_balance',v_balance,'new_balance',0));
  RETURN jsonb_build_object('transaction_id',v_tx,'written_off_amount',v_balance,
    'previous_balance',v_balance,'new_balance',0,'currency','SYP');
END;
$$;

CREATE OR REPLACE FUNCTION public.admin_delete_debtor_safe(p_debtor_id uuid)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO 'public','auth'
AS $$
DECLARE v_name text; v_balance numeric; v_has_history boolean;
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Admin authorization required'; END IF;
  SELECT d.name,COALESCE((
    SELECT SUM(t.debit-t.credit) FROM public.debtor_transactions t WHERE t.debtor_id=d.id
  ),0)
  INTO v_name,v_balance
  FROM public.debtors d WHERE d.id=p_debtor_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ملف المتدين غير موجود'; END IF;
  IF abs(v_balance)>0.004 THEN
    RAISE EXCEPTION 'لا يمكن حذف الملف؛ الرصيد الحالي غير صفري: % ل.س',v_balance;
  END IF;
  SELECT
    EXISTS(SELECT 1 FROM public.debtor_transactions t WHERE t.debtor_id=p_debtor_id)
    OR EXISTS(SELECT 1 FROM public.sales s WHERE s.debtor_id=p_debtor_id)
  INTO v_has_history;
  IF v_has_history THEN
    UPDATE public.debtors SET active=false,updated_at=now() WHERE id=p_debtor_id;
    INSERT INTO public.audit_logs(user_id,action,entity_type,entity_id,details)
    VALUES(auth.uid(),'admin_archive_debtor','debtor',p_debtor_id,
      jsonb_build_object('name',v_name,'balance',v_balance,'reason','Archived to preserve linked financial history'));
    RETURN jsonb_build_object('action','archived','debtor_id',p_debtor_id,'history_preserved',true);
  END IF;
  INSERT INTO public.audit_logs(user_id,action,entity_type,entity_id,details)
  VALUES(auth.uid(),'admin_delete_debtor','debtor',p_debtor_id,
    jsonb_build_object('name',v_name,'balance',v_balance,'reason','Deleted only because no linked financial history exists'));
  DELETE FROM public.debtors WHERE id=p_debtor_id;
  RETURN jsonb_build_object('action','deleted','debtor_id',p_debtor_id,'history_preserved',false);
END;
$$;

REVOKE ALL ON FUNCTION public.admin_list_debtors() FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.admin_search_debtors(text) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.admin_debtor_ledger(uuid) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.admin_update_debtor(uuid,text,text,text,text) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.admin_writeoff_debtor_balance(uuid,text) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.admin_delete_debtor_safe(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_list_debtors() TO authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.admin_search_debtors(text) TO authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.admin_debtor_ledger(uuid) TO authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.admin_update_debtor(uuid,text,text,text,text) TO authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.admin_writeoff_debtor_balance(uuid,text) TO authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.admin_delete_debtor_safe(uuid) TO authenticated,service_role;
