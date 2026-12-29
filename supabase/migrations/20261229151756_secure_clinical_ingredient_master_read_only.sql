begin;
revoke all privileges on table public.clinical_ingredient_master from anon, authenticated, public;
grant select on table public.clinical_ingredient_master to authenticated;
alter table public.clinical_ingredient_master enable row level security;
drop policy if exists "authenticated_read_clinical_ingredient_master" on public.clinical_ingredient_master;
create policy "authenticated_read_clinical_ingredient_master"
on public.clinical_ingredient_master
for select
to authenticated
using (true);
commit;
