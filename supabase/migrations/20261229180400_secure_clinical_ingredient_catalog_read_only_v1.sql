-- Restrict the ingredient search view to authenticated read-only access.
-- The view remains security_invoker=true; base-table RLS still applies.
-- Applied only to isolated QA project vpjxdsprfcpqclnhbeoh.
revoke all privileges on table public.clinical_ingredient_catalog from anon, authenticated, public;
grant select on table public.clinical_ingredient_catalog to authenticated;
