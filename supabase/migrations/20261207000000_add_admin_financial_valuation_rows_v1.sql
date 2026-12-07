-- Read-only, manager-only source for complete financial valuation.
-- SECURITY DEFINER is tightly scoped: only authenticated users who pass is_admin()
-- may execute it. The function returns all batches, product data, and linked
-- purchase-item cost data in one ordered result so table RLS cannot silently
-- hide non-customer-visible products or purchase lines from the valuation.

create or replace function public.admin_get_financial_valuation_rows_v1()
returns table (
  batch_id uuid,
  product_id uuid,
  batch_number text,
  quantity numeric,
  batch_purchase_price numeric,
  batch_purchase_currency text,
  batch_purchase_fx_rate numeric,
  original_purchase_price numeric,
  purchase_item_id uuid,
  expiry_date date,
  product_name text,
  barcode text,
  sale_price numeric,
  sale_currency text,
  parts_per_unit numeric,
  paid_quantity numeric,
  bonus_quantity numeric,
  line_purchase_price numeric,
  line_purchase_price_syp numeric,
  line_purchase_currency text,
  line_purchase_fx_rate numeric
)
language plpgsql
stable
security definer
set search_path = ''
as $function$
begin
  if auth.uid() is null or not coalesce(public.is_admin(), false) then
    raise exception 'Admin authorization required';
  end if;

  return query
  select
    b.id,
    b.product_id,
    b.batch_number,
    b.quantity,
    b.purchase_price,
    b.purchase_currency,
    b.purchase_fx_rate,
    b.original_purchase_price,
    b.purchase_item_id,
    b.expiry_date,
    p.name,
    p.barcode,
    p.sale_price,
    p.sale_currency,
    p.parts_per_unit,
    pi.quantity,
    coalesce(pi.bonus_quantity, 0),
    pi.purchase_price,
    pi.purchase_price_syp,
    pi.purchase_currency,
    pi.purchase_fx_rate
  from public.batches b
  left join public.products p on p.id = b.product_id
  left join public.purchase_items pi on pi.id = b.purchase_item_id
  order by b.id;
end;
$function$;

revoke all on function public.admin_get_financial_valuation_rows_v1() from public;
revoke all on function public.admin_get_financial_valuation_rows_v1() from anon;
grant execute on function public.admin_get_financial_valuation_rows_v1() to authenticated;
