-- Keep age bounds in a single explicit unit per dose rule.
-- Applied only to isolated QA project vpjxdsprfcpqclnhbeoh.
alter table public.clinical_dose_rules
  drop constraint clinical_dose_rules_age_unit_exclusive;

alter table public.clinical_dose_rules
  add constraint clinical_dose_rules_age_unit_exclusive
    check (
      (age_min_days is null and age_max_days is null)
      or
      (age_min_months is null and age_max_months is null)
    ),
  add constraint clinical_dose_rules_age_days_order
    check (age_min_days is null or age_max_days is null or age_min_days <= age_max_days);
