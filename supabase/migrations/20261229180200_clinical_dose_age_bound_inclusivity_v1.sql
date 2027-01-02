-- Preserve exact inclusive/exclusive age thresholds for clinical dose rules.
-- Applied only to isolated QA project vpjxdsprfcpqclnhbeoh.
alter table public.clinical_dose_rules
  add column age_min_inclusive boolean not null default true,
  add column age_max_inclusive boolean not null default true;

alter table public.clinical_dose_rules
  add constraint clinical_dose_rules_age_min_inclusive_requires_bound
    check (age_min_months is not null or age_min_days is not null or age_min_inclusive),
  add constraint clinical_dose_rules_age_max_inclusive_requires_bound
    check (age_max_months is not null or age_max_days is not null or age_max_inclusive);
