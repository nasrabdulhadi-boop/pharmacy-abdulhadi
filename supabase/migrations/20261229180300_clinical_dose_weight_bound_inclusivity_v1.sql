-- Preserve inclusive/exclusive boundaries for patient weight eligibility.
-- Applied only to isolated QA project vpjxdsprfcpqclnhbeoh.
alter table public.clinical_dose_rules
  add column weight_min_inclusive boolean not null default true,
  add column weight_max_inclusive boolean not null default true;

alter table public.clinical_dose_rules
  add constraint clinical_dose_rules_weight_min_inclusive_requires_bound
    check (weight_min_kg is not null or weight_min_inclusive),
  add constraint clinical_dose_rules_weight_max_inclusive_requires_bound
    check (weight_max_kg is not null or weight_max_inclusive);
