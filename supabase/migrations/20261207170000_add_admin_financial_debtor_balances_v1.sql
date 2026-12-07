-- Read-only admin RPC for customer receivables and credit balances.
-- USD balances are revalued at the current pharmacy FX rate for a consistent financial snapshot.
create or replace function public.admin_get_financial_debtor_balances_v1(p_fx_rate numeric)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  v jsonb;
begin
  if auth.uid() is null or not coalesce(public.is_admin(), false) then
    raise exception 'Admin authorization required';
  end if;
  if p_fx_rate is null or p_fx_rate <= 0 then
    raise exception 'A valid USD exchange rate is required';
  end if;

  with balances as (
    select
      d.id as debtor_id,
      d.name as debtor_name,
      d.phone,
      coalesce(nullif(upper(dt.currency), ''), 'SYP') as currency,
      coalesce(sum(coalesce(dt.debit, 0)), 0) as debit_total,
      coalesce(sum(coalesce(dt.credit, 0)), 0) as credit_total,
      coalesce(sum(coalesce(dt.debit, 0) - coalesce(dt.credit, 0)), 0) as balance_native,
      count(dt.id)::integer as transaction_count,
      max(dt.created_at) as last_activity
    from public.debtors d
    left join public.debtor_transactions dt on dt.debtor_id = d.id
    group by d.id, d.name, d.phone, coalesce(nullif(upper(dt.currency), ''), 'SYP')
  )
  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'debtor_id', debtor_id,
        'debtor_name', debtor_name,
        'phone', phone,
        'currency', currency,
        'debit_total', debit_total,
        'credit_total', credit_total,
        'balance_native', balance_native,
        'balance_syp', balance_native * case when currency = 'USD' then p_fx_rate else 1 end,
        'transaction_count', transaction_count,
        'last_activity', last_activity
      )
      order by debtor_name, currency
    ) filter (where transaction_count > 0),
    '[]'::jsonb
  )
  into v
  from balances;

  return v;
end;
$function$;

revoke all on function public.admin_get_financial_debtor_balances_v1(numeric) from public;
revoke all on function public.admin_get_financial_debtor_balances_v1(numeric) from anon;
grant execute on function public.admin_get_financial_debtor_balances_v1(numeric) to authenticated;
