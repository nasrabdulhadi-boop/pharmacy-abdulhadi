-- POS original purchase price currency fix (read-only to business data).
-- Recreate the search RPC with two additional output fields sourced from the latest sellable batch.
-- No product, batch, sale, purchase, stock, or price rows are updated.
drop function if exists public.admin_search_pos_products_cost_v1(text, integer);

create function public.admin_search_pos_products_cost_v1(
  p_query text,
  p_limit integer default 30
)
returns table(
  id uuid,
  name text,
  barcode text,
  active_ingredient text,
  strength text,
  dosage_form text,
  unit text,
  sale_price numeric,
  purchase_price numeric,
  parts_per_unit numeric,
  stock numeric,
  expiry_date date,
  sale_currency text,
  current_fx_rate numeric,
  sale_price_syp numeric,
  purchase_cost_usd numeric,
  purchase_cost_needs_correction boolean,
  purchase_currency text,
  purchase_original_price numeric
)
language sql
stable
security definer
set search_path to ''
as $function$
  select
    p.id,p.name,p.barcode,p.active_ingredient,p.strength,p.dosage_form,p.unit,
    p.sale_price,p.purchase_price,p.parts_per_unit,
    coalesce(sum(case when b.quantity>0 and (b.expiry_date is null or b.expiry_date>=current_date) then b.quantity else 0 end),0) as stock,
    min(case when b.quantity>0 and (b.expiry_date is null or b.expiry_date>=current_date) then b.expiry_date end) as expiry_date,
    p.sale_currency,fx.usd_to_syp,
    case when p.sale_currency='USD' then p.sale_price*fx.usd_to_syp else p.sale_price end as sale_price_syp,
    cost.purchase_cost_usd,
    (coalesce(cost.purchase_currency,'SYP')='USD' and coalesce(cost.purchase_cost_usd,0)<=0) as purchase_cost_needs_correction,
    coalesce(cost.purchase_currency,'SYP') as purchase_currency,
    coalesce(cost.original_purchase_price,cost.purchase_price) as purchase_original_price
  from public.products p
  cross join public.pharmacy_currency_settings fx
  left join public.batches b on b.product_id=p.id
  left join lateral (
    select bx.purchase_currency,bx.original_purchase_price,bx.purchase_price,bx.purchase_cost_usd
    from public.batches bx
    where bx.product_id=p.id
      and bx.quantity>0
      and (bx.expiry_date is null or bx.expiry_date>=current_date)
      and (bx.batch_number is null or bx.batch_number not ilike '%bonus%')
    order by bx.created_at desc nulls last,bx.id desc
    limit 1
  ) cost on true
  where public.is_admin()
    and (
      coalesce(p.barcode,'') ilike coalesce(p_query,'')||'%'
      or exists(select 1 from public.product_barcodes pb where pb.product_id=p.id and pb.barcode=trim(coalesce(p_query,'')))
      or coalesce(p.name,'') ilike '%'||coalesce(p_query,'')||'%'
      or coalesce(p.active_ingredient,'') ilike '%'||coalesce(p_query,'')||'%'
    )
  group by p.id,fx.usd_to_syp,cost.purchase_currency,cost.original_purchase_price,cost.purchase_price,cost.purchase_cost_usd
  order by
    case when p.barcode=p_query then 0
         when lower(coalesce(p.name,''))=lower(coalesce(p_query,'')) then 1
         when lower(coalesce(p.name,'')) like lower(coalesce(p_query,''))||'%' then 2
         when coalesce(p.active_ingredient,'') ilike '%'||coalesce(p_query,'')||'%' then 3
         else 4 end,
    min(case when b.quantity>0 and (b.expiry_date is null or b.expiry_date>=current_date) then b.expiry_date end) nulls last,
    p.name
  limit greatest(1,least(coalesce(p_limit,30),100));
$function$;

revoke all on function public.admin_search_pos_products_cost_v1(text,integer) from public, anon;
grant execute on function public.admin_search_pos_products_cost_v1(text,integer) to authenticated, service_role;