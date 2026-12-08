-- USD sale-price conversion is a POS-only presentation rule.
-- Product and inventory views retain the stored native amount and currency.
-- No product prices, purchases, batches, invoices, or historical records are updated.

create or replace function public.manager_staff_view(p_actor uuid,p_section text,p_search text)
returns jsonb
language plpgsql
stable
security definer
set search_path=''
as $function$
declare
  meta jsonb;
  result jsonb;
  q text:=left(coalesce(trim(p_search),''),100);
begin
  select raw_app_meta_data into meta
  from auth.users
  where id=p_actor
    and role='pharmacy_workspace_only'
    and raw_app_meta_data->>'workspace_issuer'='pharmacy_manager_v1'
    and (banned_until is null or banned_until<=now());

  if meta is null or not coalesce((meta->'sections') ? p_section,false) then
    raise exception 'Section denied' using errcode='42501';
  end if;

  if p_section='diagnostics' and meta->>'staff_kind'='support' then
    return jsonb_build_array(jsonb_build_object('الخدمة','اتصال قاعدة البيانات','الحالة','متصل'));
  end if;

  if meta->>'staff_kind'<>'employee' then
    raise exception 'Section denied';
  end if;

  if p_section in ('products','inventory') then
    -- Native stored sale price only; no USD-to-SYP conversion outside POS.
    select coalesce(jsonb_agg(to_jsonb(t) order by t."الصنف",t.id),'[]'::jsonb)
    into result
    from (
      select
        p.id,
        p.name as "الصنف",
        p.sale_price as "السعر",
        coalesce(p.sale_currency,'SYP') as "العملة",
        p.barcode as "الباركود",
        (select coalesce(sum(b.quantity),0)
         from public.batches b
         where b.product_id=p.id
           and b.quantity>0
           and (b.expiry_date is null or b.expiry_date>=current_date)) as "الرصيد المتاح"
      from public.products p
      where p.active
        and (q='' or strpos(lower(p.name),lower(q))>0 or p.barcode=q)
      order by p.name,p.id
      limit 75
    ) t;

  elsif p_section='pos' then
    -- The POS alone receives the current SYP equivalent, alongside the original USD price.
    select coalesce(jsonb_agg(to_jsonb(t) order by t."الصنف",t.id),'[]'::jsonb)
    into result
    from (
      select
        p.id,
        p.name as "الصنف",
        p.sale_price as "السعر",
        coalesce(p.sale_currency,'SYP') as "العملة",
        case
          when upper(coalesce(p.sale_currency,'SYP'))='USD'
          then p.sale_price*(select usd_to_syp from public.pharmacy_currency_settings where id=1)
          else p.sale_price
        end as "البيع بالليرة",
        p.barcode as "الباركود",
        (select coalesce(sum(b.quantity),0)
         from public.batches b
         where b.product_id=p.id
           and b.quantity>0
           and (b.expiry_date is null or b.expiry_date>=current_date)) as "الرصيد المتاح"
      from public.products p
      where p.active
        and (q='' or strpos(lower(p.name),lower(q))>0 or p.barcode=q)
      order by p.name,p.id
      limit 75
    ) t;

  elsif p_section='suppliers' then
    select jsonb_agg(to_jsonb(t)) into result
    from (
      select name as "المورد"
      from public.suppliers
      where strpos(lower(name),lower(q))>0
      order by name
      limit 75
    ) t;

  elsif p_section='purchases' then
    select jsonb_agg(to_jsonb(t)) into result
    from (
      select invoice_number as "فاتورة الشراء",invoice_date as "التاريخ"
      from public.purchases
      where strpos(coalesce(invoice_number::text,''),q)>0 or q=''
      order by created_at desc
      limit 75
    ) t;

  elsif p_section='debtors' then
    select jsonb_agg(to_jsonb(t)) into result
    from (
      select
        d.id,
        d.name as "الاسم",
        (select coalesce(sum(coalesce(x.debit,0)-coalesce(x.credit,0)),0)
         from public.debtor_transactions x
         where x.debtor_id=d.id and coalesce(x.currency,'SYP')='SYP') as "الرصيد بالليرة"
      from public.debtors d
      where d.active and strpos(lower(d.name),lower(q))>0
      order by d.name
      limit 75
    ) t;

  else
    raise exception 'Section unavailable';
  end if;

  return coalesce(result,'[]');
end
$function$;

revoke all on function public.manager_staff_view(uuid,text,text) from public,anon,authenticated;
grant execute on function public.manager_staff_view(uuid,text,text) to service_role;
