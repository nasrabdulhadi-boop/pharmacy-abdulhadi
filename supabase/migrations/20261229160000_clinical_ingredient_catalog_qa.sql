-- QA-only ingredient lookup view derived from the isolated product catalogue.
-- Product ingredient strings are search hints, not clinically adjudicated INN identities.
create or replace view public.clinical_ingredient_catalog
with (security_invoker = true)
as
select
  lower(regexp_replace(btrim(active_ingredient), '\s+', ' ', 'g')) as ingredient_key,
  min(btrim(active_ingredient)) as ingredient_display,
  count(*)::integer as product_count,
  'PRODUCT_CATALOG_UNVERIFIED'::text as identity_status,
  false as calculator_enabled
from public.products
where active_ingredient is not null
  and btrim(active_ingredient) <> ''
group by lower(regexp_replace(btrim(active_ingredient), '\s+', ' ', 'g'));

revoke all on public.clinical_ingredient_catalog from anon, public;
grant select on public.clinical_ingredient_catalog to authenticated, pharmacy_catalog_reader;
