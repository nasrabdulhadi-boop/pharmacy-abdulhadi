-- Supplier invoice return history: read-only audit trail for each purchase invoice.
-- Does not modify purchase, payment, stock, or return records.

CREATE OR REPLACE FUNCTION public.admin_supplier_invoice_return_history_v1(p_purchase_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  v_currency text;
  v_total numeric;
  v_return_total numeric := 0;
  v_returns jsonb := '[]'::jsonb;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Admin authorization required';
  END IF;

  SELECT COALESCE(NULLIF(p.currency, ''), 'SYP'), COALESCE(p.total, 0)
    INTO v_currency, v_total
  FROM public.purchases p
  WHERE p.id = p_purchase_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Purchase invoice not found';
  END IF;

  SELECT COALESCE(SUM(r.amount), 0)
    INTO v_return_total
  FROM public.returns r
  WHERE r.return_type = 'supplier'
    AND r.purchase_id = p_purchase_id
    AND COALESCE(r.currency, v_currency) = v_currency;

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'id', r.id,
        'return_code', 'RT-' || upper(substr(replace(r.id::text, '-', ''), 1, 8)),
        'product_id', r.product_id,
        'product_name', COALESCE(pr.name, 'صنف غير متاح'),
        'barcode', pr.barcode,
        'batch_id', r.batch_id,
        'batch_number', b.batch_number,
        'quantity', r.quantity,
        'amount', r.amount,
        'amount_syp', r.amount_syp,
        'currency', COALESCE(r.currency, v_currency),
        'fx_rate', r.fx_rate,
        'reason', r.reason,
        'created_at', r.created_at
      )
      ORDER BY r.created_at ASC, r.id ASC
    ),
    '[]'::jsonb
  )
    INTO v_returns
  FROM public.returns r
  LEFT JOIN public.products pr ON pr.id = r.product_id
  LEFT JOIN public.batches b ON b.id = r.batch_id
  WHERE r.return_type = 'supplier'
    AND r.purchase_id = p_purchase_id
    AND COALESCE(r.currency, v_currency) = v_currency;

  RETURN jsonb_build_object(
    'purchase_id', p_purchase_id,
    'currency', v_currency,
    'total_before_returns', v_total,
    'return_total', v_return_total,
    'total_after_returns', GREATEST(v_total - v_return_total, 0),
    'return_count', jsonb_array_length(v_returns),
    'returns', v_returns
  );
END;
$$;

REVOKE ALL ON FUNCTION public.admin_supplier_invoice_return_history_v1(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_supplier_invoice_return_history_v1(uuid) TO authenticated, service_role;
