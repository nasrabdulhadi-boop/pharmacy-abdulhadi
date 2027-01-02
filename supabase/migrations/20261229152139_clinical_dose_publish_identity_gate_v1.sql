alter table public.clinical_dose_rules
  add column ingredient_identity_verified boolean not null default false,
  add column indication_identity_verified boolean not null default false;

alter table public.clinical_dose_rules
  drop constraint clinical_dose_rules_publish_gate;

alter table public.clinical_dose_rules
  add constraint clinical_dose_rules_publish_gate check (
    not calculator_enabled
    or (
      approval_status = 'APPROVED'
      and verified_current_source_count > 0
      and reviewed_at is not null
      and ingredient_identity_verified
      and indication_identity_verified
    )
  );

create or replace function public.clinical_sync_rule_identity_gates()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  select (i.identity_status = 'VERIFIED')
    into new.ingredient_identity_verified
    from public.clinical_ingredients i
   where i.id = new.ingredient_id;

  select (d.status = 'VERIFIED')
    into new.indication_identity_verified
    from public.clinical_indications d
   where d.id = new.indication_id;

  new.ingredient_identity_verified := coalesce(new.ingredient_identity_verified, false);
  new.indication_identity_verified := coalesce(new.indication_identity_verified, false);
  return new;
end;
$$;

create trigger clinical_dose_rules_sync_identity_gates
before insert or update on public.clinical_dose_rules
for each row execute function public.clinical_sync_rule_identity_gates();

create or replace function public.clinical_refresh_rules_for_identity_change()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if tg_table_name = 'clinical_ingredients' then
    update public.clinical_dose_rules
       set ingredient_identity_verified = (new.identity_status = 'VERIFIED')
     where ingredient_id = new.id;
  elsif tg_table_name = 'clinical_indications' then
    update public.clinical_dose_rules
       set indication_identity_verified = (new.status = 'VERIFIED')
     where indication_id = new.id;
  end if;
  return null;
end;
$$;

create trigger clinical_ingredients_refresh_rule_identity
after update of identity_status on public.clinical_ingredients
for each row
when (old.identity_status is distinct from new.identity_status)
execute function public.clinical_refresh_rules_for_identity_change();

create trigger clinical_indications_refresh_rule_identity
after update of status on public.clinical_indications
for each row
when (old.status is distinct from new.status)
execute function public.clinical_refresh_rules_for_identity_change();

revoke all on function public.clinical_sync_rule_identity_gates() from public, anon, authenticated;
revoke all on function public.clinical_refresh_rules_for_identity_change() from public, anon, authenticated;
grant execute on function public.clinical_sync_rule_identity_gates() to service_role;
grant execute on function public.clinical_refresh_rules_for_identity_change() to service_role;
