-- Exact integer month bounds for clinical age bands.
-- Applied only to isolated QA project vpjxdsprfcpqclnhbeoh.
alter table public.clinical_dose_rules
  add column age_min_months integer,
  add column age_max_months integer;

alter table public.clinical_dose_rules
  add constraint clinical_dose_rules_age_min_months_check
    check (age_min_months is null or age_min_months >= 0),
  add constraint clinical_dose_rules_age_max_months_check
    check (age_max_months is null or age_max_months >= 0),
  add constraint clinical_dose_rules_age_month_order
    check (age_min_months is null or age_max_months is null or age_min_months <= age_max_months),
  add constraint clinical_dose_rules_age_unit_exclusive
    check (age_min_days is null or age_min_months is null);

