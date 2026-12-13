-- Supplier directory: auditable name edits and non-destructive delete protection.
-- This migration does not update or delete existing supplier, purchase, payment, batch, or return rows.

CREATE TABLE IF NOT EXISTS public.supplier_name_change_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  supplier_id uuid NULL REFERENCES public.suppliers(id) ON DELETE SET NULL,
  old_name text NOT NULL,
  new_name text NOT NULL,
  changed_by uuid NULL REFERENCES auth.users(id) ON DELETE SET NULL,
  changed_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS supplier_name_change_log_supplier_changed_idx
  ON public.supplier_name_change_log (supplier_id, changed_at DESC);

ALTER TABLE public.supplier_name_change_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.supplier_name_change_log FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.admin_update_supplier(
  p_id uuid,
  p_name text,
  p_phone text DEFAULT NULL,
  p_address text DEFAULT NULL,
  p_notes text DEFAULT NULL
)
RETURNS public.suppliers
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  v public.suppliers;
  v_old_name text;
  v_new_name text := nullif(trim(coalesce(p_name, '')), '');
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Admin authorization required';
  END IF;
  IF v_new_name IS NULL THEN
    RAISE EXCEPTION 'Supplier name is required';
  END IF;

  SELECT s.name INTO v_old_name
  FROM public.suppliers s
  WHERE s.id = p_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Supplier not found';
  END IF;

  UPDATE public.suppliers
  SET name = v_new_name,
      phone = nullif(trim(coalesce(p_phone, '')), ''),
      address = nullif(trim(coalesce(p_address, '')), ''),
      notes = nullif(trim(coalesce(p_notes, '')), '')
  WHERE id = p_id
  RETURNING * INTO v;

  IF v_old_name IS DISTINCT FROM v_new_name THEN
    INSERT INTO public.supplier_name_change_log
      (supplier_id, old_name, new_name, changed_by)
    VALUES
      (p_id, v_old_name, v_new_name, auth.uid());
  END IF;

  RETURN v;
END;
$$;

CREATE OR REPLACE FUNCTION public.admin_list_supplier_name_changes_v1()
RETURNS TABLE (
  id uuid,
  supplier_id uuid,
  old_name text,
  new_name text,
  changed_by uuid,
  changed_at timestamptz
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, auth
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Admin authorization required';
  END IF;

  RETURN QUERY
  SELECT l.id, l.supplier_id, l.old_name, l.new_name, l.changed_by, l.changed_at
  FROM public.supplier_name_change_log l
  ORDER BY l.changed_at DESC, l.id DESC;
END;
$$;

CREATE OR REPLACE FUNCTION public.admin_delete_supplier(p_id uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  v_supplier_name text;
  v_purchases bigint := 0;
  v_batches bigint := 0;
  v_payments bigint := 0;
  v_advances bigint := 0;
  v_refunds bigint := 0;
  v_reasons text[] := ARRAY[]::text[];
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Admin authorization required';
  END IF;

  SELECT s.name INTO v_supplier_name
  FROM public.suppliers s
  WHERE s.id = p_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN false;
  END IF;

  SELECT count(*) INTO v_purchases FROM public.purchases WHERE supplier_id = p_id;
  SELECT count(*) INTO v_batches FROM public.batches WHERE supplier_id = p_id;
  SELECT count(*) INTO v_payments FROM public.supplier_payments WHERE supplier_id = p_id;
  SELECT count(*) INTO v_advances FROM public.supplier_advance_lots WHERE supplier_id = p_id;
  SELECT count(*) INTO v_refunds FROM public.supplier_refund_receipts WHERE supplier_id = p_id;

  IF v_purchases > 0 THEN v_reasons := array_append(v_reasons, v_purchases || ' فاتورة شراء'); END IF;
  IF v_batches > 0 THEN v_reasons := array_append(v_reasons, v_batches || ' دفعة مخزون'); END IF;
  IF v_payments > 0 THEN v_reasons := array_append(v_reasons, v_payments || ' حركة دفع'); END IF;
  IF v_advances > 0 THEN v_reasons := array_append(v_reasons, v_advances || ' رصيد/دفعة مسبقة'); END IF;
  IF v_refunds > 0 THEN v_reasons := array_append(v_reasons, v_refunds || ' إيصال استرداد'); END IF;

  IF cardinality(v_reasons) > 0 THEN
    RAISE EXCEPTION 'لا يمكن حذف المورد «%» لوجود سجلات مرتبطة: % . احتفظ بالمورد حتى لا يتأثر السجل المالي والمخزني.',
      v_supplier_name, array_to_string(v_reasons, '، ')
      USING ERRCODE = 'P0001';
  END IF;

  DELETE FROM public.suppliers WHERE id = p_id;
  RETURN FOUND;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_update_supplier(uuid,text,text,text,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_update_supplier(uuid,text,text,text,text) TO authenticated, service_role;

REVOKE ALL ON FUNCTION public.admin_list_supplier_name_changes_v1() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_list_supplier_name_changes_v1() TO authenticated, service_role;

REVOKE ALL ON FUNCTION public.admin_delete_supplier(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_delete_supplier(uuid) TO authenticated, service_role;
