create or replace function public.admin_add_inventory_batch_with_product_prices_v1(
  p_product_id uuid,
  p_expiry_date date,
  p_quantity numeric,
  p_purchase_price numeric,
  p_purchase_currency text,
  p_purchase_fx_rate numeric,
  p_sale_price numeric,
  p_sale_currency text,
  p_received_date date default current_date
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_purchase_currency text := upper(coalesce(nullif(btrim(p_purchase_currency), ''), 'SYP'));
  v_sale_currency text := upper(coalesce(nullif(btrim(p_sale_currency), ''), 'SYP'));
  v_fx numeric := coalesce(p_purchase_fx_rate, 1);
  v_purchase_syp numeric;
  v_batch_id uuid;
begin
  if not public.is_admin() then
    raise exception 'غير مصرح';
  end if;

  if p_product_id is null or p_expiry_date is null then
    raise exception 'المنتج وتاريخ الصلاحية مطلوبان';
  end if;
  if p_quantity is null or p_quantity <= 0 then
    raise exception 'كمية الدفعة يجب أن تكون أكبر من صفر';
  end if;
  if p_purchase_price is null or p_purchase_price < 0
     or p_sale_price is null or p_sale_price < 0 then
    raise exception 'أسعار الشراء والمبيع يجب ألا تكون سالبة';
  end if;
  if v_purchase_currency not in ('SYP', 'USD')
     or v_sale_currency not in ('SYP', 'USD') then
    raise exception 'عملة غير مدعومة';
  end if;
  if v_fx <= 0 or (v_purchase_currency = 'SYP' and v_fx <> 1) then
    raise exception 'سعر الصرف غير صالح';
  end if;

  perform 1
  from public.products
  where id = p_product_id
  for update;

  if not found then
    raise exception 'المنتج غير موجود';
  end if;

  v_purchase_syp := case
    when v_purchase_currency = 'USD' then round(p_purchase_price * v_fx, 4)
    else round(p_purchase_price, 4)
  end;

  update public.products
  set purchase_price = v_purchase_syp,
      sale_price = round(p_sale_price, 4),
      sale_currency = v_sale_currency
  where id = p_product_id;

  insert into public.batches (
    product_id, expiry_date, quantity, purchase_price,
    purchase_currency, purchase_fx_rate, original_purchase_price,
    purchase_cost_usd, received_date
  )
  values (
    p_product_id, p_expiry_date, p_quantity, v_purchase_syp,
    v_purchase_currency, v_fx, p_purchase_price,
    case when v_purchase_currency = 'USD' then p_purchase_price else null end,
    coalesce(p_received_date, current_date)
  )
  returning id into v_batch_id;

  return v_batch_id;
end;
$function$;

revoke all on function public.admin_add_inventory_batch_with_product_prices_v1(uuid,date,numeric,numeric,text,numeric,numeric,text,date) from public, anon;
grant execute on function public.admin_add_inventory_batch_with_product_prices_v1(uuid,date,numeric,numeric,text,numeric,numeric,text,date) to authenticated;
