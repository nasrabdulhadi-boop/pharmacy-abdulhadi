-- Read-only lookup for every still-returnable sale line for a scanned product.
-- This avoids the 5,000-row general sale-item list limit without changing sales or returns.
create or replace function public.admin_return_sale_items_by_product(p_product_id uuid)
returns table(
  id uuid,
  sale_id uuid,
  product_id uuid,
  product_name text,
  quantity numeric,
  unit_price numeric,
  unit_cost numeric,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path to ''
as $function$
begin
  if not public.is_admin() then
    raise exception 'Admin authorization required';
  end if;
  if p_product_id is null then
    raise exception 'Product is required';
  end if;
  return query
  select
    si.id,
    si.sale_id,
    si.product_id,
    pr.name,
    greatest(si.quantity-coalesce(rr.returned_qty,0),0),
    si.unit_price,
    si.unit_cost,
    si.created_at
  from public.sale_items si
  join public.products pr on pr.id=si.product_id
  left join (
    select r.sale_item_id,sum(r.quantity) as returned_qty
    from public.returns r
    where r.return_type='customer'
    group by r.sale_item_id
  ) rr on rr.sale_item_id=si.id
  where si.product_id=p_product_id
    and greatest(si.quantity-coalesce(rr.returned_qty,0),0)>0
  order by si.created_at desc,si.id;
end;
$function$;

revoke all on function public.admin_return_sale_items_by_product(uuid) from public, anon;
grant execute on function public.admin_return_sale_items_by_product(uuid) to authenticated, service_role;
