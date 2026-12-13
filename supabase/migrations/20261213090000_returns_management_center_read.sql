-- Returns management center: richer read-only lookup for linked invoices and parties.
-- This migration adds one read RPC only; it does not rewrite existing return, invoice,
-- supplier, customer, payment, or stock records.

create or replace function public.admin_return_center_list()
returns table(
  id uuid,
  return_type text,
  product_id uuid,
  product_name text,
  barcode text,
  batch_id uuid,
  batch_number text,
  expiry_date date,
  quantity numeric,
  amount numeric,
  currency text,
  fx_rate numeric,
  amount_syp numeric,
  reason text,
  created_at timestamptz,
  sale_id uuid,
  sale_invoice_no text,
  purchase_id uuid,
  purchase_invoice_no text,
  supplier_id uuid,
  supplier_name text,
  customer_id uuid,
  customer_name text,
  debtor_id uuid,
  debtor_name text,
  payment_method text
)
language sql
stable
security definer
set search_path to ''
as $function$
  select
    r.id,
    r.return_type,
    r.product_id,
    pr.name,
    pr.barcode,
    r.batch_id,
    b.batch_number,
    b.expiry_date,
    r.quantity,
    r.amount,
    case when r.return_type='customer' then coalesce(s.currency,r.currency) else coalesce(r.currency,p.currency) end,
    case when r.return_type='customer' then coalesce(s.fx_rate,r.fx_rate) else coalesce(r.fx_rate,p.fx_rate) end,
    coalesce(r.amount_syp,
      case when r.return_type='supplier' and coalesce(r.currency,p.currency)='USD'
        then round(r.amount*coalesce(r.fx_rate,p.fx_rate),2)
        when r.return_type='customer' and coalesce(s.currency,r.currency)='USD'
        then round(r.amount*coalesce(s.fx_rate,r.fx_rate),2)
        else r.amount end),
    r.reason,
    r.created_at,
    r.sale_id,
    sin.invoice_no::text,
    r.purchase_id,
    p.invoice_number,
    p.supplier_id,
    sup.name,
    s.customer_id,
    cust.name,
    s.debtor_id,
    d.name,
    s.payment_method
  from public.returns r
  left join public.products pr on pr.id=r.product_id
  left join public.batches b on b.id=r.batch_id
  left join public.sales s on s.id=r.sale_id
  left join public.sale_invoice_numbers sin on sin.sale_id=s.id
  left join public.customers cust on cust.id=s.customer_id
  left join public.debtors d on d.id=s.debtor_id
  left join public.purchases p on p.id=r.purchase_id
  left join public.suppliers sup on sup.id=p.supplier_id
  where public.is_admin()
  order by r.created_at desc, r.id desc
  limit 2000;
$function$;

revoke all on function public.admin_return_center_list() from public, anon;
grant execute on function public.admin_return_center_list() to authenticated, service_role;
