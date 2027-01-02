-- QA-only normalized clinical data schema v1.
-- No clinical records are seeded or approved by this migration.

create table public.clinical_ingredients (
  id uuid primary key default gen_random_uuid(),
  inn_name text not null,
  preferred_name_ar text,
  preferred_name_en text,
  identity_status text not null default 'PROVISIONAL'
    check (identity_status in ('PROVISIONAL','VERIFIED','REJECTED')),
  entity_type text not null default 'SINGLE_INGREDIENT'
    check (entity_type in ('SINGLE_INGREDIENT','FIXED_COMBINATION','BIOLOGIC','ELECTROLYTE','FLUID','OTHER')),
  atc_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id),
  constraint clinical_ingredients_inn_not_blank check (length(btrim(inn_name)) > 0)
);
create unique index clinical_ingredients_inn_lower_uq on public.clinical_ingredients (lower(inn_name));

create table public.clinical_indications (
  id uuid primary key default gen_random_uuid(),
  indication_code text not null unique,
  name_en text not null,
  name_ar text,
  clinical_scope text,
  terminology_system text,
  terminology_code text,
  status text not null default 'PROVISIONAL'
    check (status in ('PROVISIONAL','VERIFIED','RETIRED')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint clinical_indications_code_not_blank check (length(btrim(indication_code)) > 0),
  constraint clinical_indications_name_not_blank check (length(btrim(name_en)) > 0)
);

create table public.clinical_ingredient_synonyms (
  id uuid primary key default gen_random_uuid(),
  ingredient_id uuid not null references public.clinical_ingredients(id) on delete cascade,
  synonym text not null,
  language_code text not null default 'und',
  synonym_type text not null default 'OTHER'
    check (synonym_type in ('INN_VARIANT','TRANSLITERATION','LOCAL_NAME','ABBREVIATION','BRAND_ALIAS','OTHER')),
  verification_status text not null default 'UNVERIFIED'
    check (verification_status in ('UNVERIFIED','VERIFIED','REJECTED')),
  created_at timestamptz not null default now(),
  constraint clinical_ingredient_synonyms_not_blank check (length(btrim(synonym)) > 0)
);
create unique index clinical_ingredient_synonyms_identity_uq
  on public.clinical_ingredient_synonyms (ingredient_id, lower(synonym), language_code);

create table public.clinical_ingredient_components (
  id uuid primary key default gen_random_uuid(),
  combination_ingredient_id uuid not null references public.clinical_ingredients(id) on delete cascade,
  component_ingredient_id uuid not null references public.clinical_ingredients(id),
  component_order smallint not null check (component_order > 0),
  component_strength_value numeric(14,6),
  component_strength_unit text,
  ratio_description text,
  created_at timestamptz not null default now(),
  constraint clinical_ingredient_components_not_self check (combination_ingredient_id <> component_ingredient_id),
  constraint clinical_ingredient_components_strength_pair check (
    (component_strength_value is null and component_strength_unit is null)
    or (component_strength_value > 0 and length(btrim(component_strength_unit)) > 0)
  ),
  unique (combination_ingredient_id, component_ingredient_id),
  unique (combination_ingredient_id, component_order)
);

create table public.clinical_dose_rules (
  id uuid primary key default gen_random_uuid(),
  ingredient_id uuid not null references public.clinical_ingredients(id),
  indication_id uuid not null references public.clinical_indications(id),
  rule_code text not null unique,
  population text not null
    check (population in ('NEONATE','INFANT','CHILD','ADOLESCENT','ADULT','GERIATRIC','ALL_AGES')),
  route text not null
    check (route in ('ORAL','IV','IM','SC','TOPICAL','RECTAL','INHALED','OPHTHALMIC','OTIC','OTHER')),
  dosage_form_scope text,
  age_min_days integer check (age_min_days is null or age_min_days >= 0),
  age_max_days integer check (age_max_days is null or age_max_days >= 0),
  weight_min_kg numeric(8,3) check (weight_min_kg is null or weight_min_kg > 0),
  weight_max_kg numeric(8,3) check (weight_max_kg is null or weight_max_kg > 0),
  dosing_basis text not null
    check (dosing_basis in ('MG_KG_DOSE','MG_KG_DAY','MG_M2_DOSE','MG_M2_DAY','FIXED_DOSE','PERCENTAGE','OTHER')),
  dose_min numeric(14,6),
  dose_max numeric(14,6),
  dose_unit text not null,
  doses_per_day numeric(8,3),
  interval_hours numeric(8,3),
  max_single_dose numeric(14,6),
  max_mg_kg_day numeric(14,6),
  max_absolute_daily_dose numeric(14,6),
  max_daily_dose_unit text,
  duration_min numeric(8,3),
  duration_max numeric(8,3),
  duration_unit text,
  renal_adjustment_required boolean not null default false,
  hepatic_review_required boolean not null default false,
  safety_review_required boolean not null default true,
  approval_status text not null default 'RESEARCH_CANDIDATE'
    check (approval_status in ('RESEARCH_CANDIDATE','IDENTITY_VERIFIED','CLINICAL_REVIEW','APPROVED','REJECTED','RETIRED')),
  calculator_enabled boolean not null default false,
  verified_current_source_count integer not null default 0 check (verified_current_source_count >= 0),
  version integer not null default 1 check (version > 0),
  review_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id),
  constraint clinical_dose_rules_age_order check (age_min_days is null or age_max_days is null or age_min_days <= age_max_days),
  constraint clinical_dose_rules_weight_order check (weight_min_kg is null or weight_max_kg is null or weight_min_kg <= weight_max_kg),
  constraint clinical_dose_rules_dose_order check (dose_min is null or dose_max is null or dose_min <= dose_max),
  constraint clinical_dose_rules_duration_order check (duration_min is null or duration_max is null or duration_min <= duration_max),
  constraint clinical_dose_rules_positive_values check (
    (dose_min is null or dose_min >= 0) and (dose_max is null or dose_max >= 0)
    and (doses_per_day is null or doses_per_day > 0)
    and (interval_hours is null or interval_hours > 0)
    and (max_single_dose is null or max_single_dose > 0)
    and (max_mg_kg_day is null or max_mg_kg_day > 0)
    and (max_absolute_daily_dose is null or max_absolute_daily_dose > 0)
    and (duration_min is null or duration_min > 0)
    and (duration_max is null or duration_max > 0)
  ),
  constraint clinical_dose_rules_publish_gate check (
    not calculator_enabled
    or (approval_status = 'APPROVED' and verified_current_source_count > 0 and reviewed_at is not null)
  )
);
create index clinical_dose_rules_ingredient_indication_idx
  on public.clinical_dose_rules (ingredient_id, indication_id, population, route);

create table public.clinical_dose_rule_phases (
  id uuid primary key default gen_random_uuid(),
  dose_rule_id uuid not null references public.clinical_dose_rules(id) on delete cascade,
  phase_order smallint not null check (phase_order > 0),
  phase_code text not null,
  phase_label text,
  dosing_basis text not null
    check (dosing_basis in ('MG_KG_DOSE','MG_KG_DAY','MG_M2_DOSE','MG_M2_DAY','FIXED_DOSE','PERCENTAGE','OTHER')),
  dose_min numeric(14,6),
  dose_max numeric(14,6),
  dose_unit text not null,
  doses_per_day numeric(8,3),
  interval_hours numeric(8,3),
  duration_min numeric(8,3),
  duration_max numeric(8,3),
  duration_unit text,
  max_single_dose numeric(14,6),
  max_daily_dose numeric(14,6),
  max_daily_dose_unit text,
  created_at timestamptz not null default now(),
  constraint clinical_dose_rule_phases_dose_order check (dose_min is null or dose_max is null or dose_min <= dose_max),
  constraint clinical_dose_rule_phases_duration_order check (duration_min is null or duration_max is null or duration_min <= duration_max),
  unique (dose_rule_id, phase_order),
  unique (dose_rule_id, phase_code)
);

create table public.clinical_dose_rule_sources (
  id uuid primary key default gen_random_uuid(),
  dose_rule_id uuid not null references public.clinical_dose_rules(id) on delete cascade,
  publisher text not null,
  title text not null,
  source_url text not null,
  exact_section text not null,
  source_type text not null default 'GUIDELINE'
    check (source_type in ('GUIDELINE','FORMULARY','REGULATORY_LABEL','PRIMARY_STUDY','SYSTEMATIC_REVIEW','TEXTBOOK','OTHER')),
  jurisdiction text,
  publication_date date,
  updated_date date,
  accessed_at timestamptz not null default now(),
  version_label text,
  review_status text not null default 'UNREVIEWED'
    check (review_status in ('UNREVIEWED','CURRENT','SUPERSEDED','RETRACTED')),
  reviewed_at timestamptz,
  reviewer_notes text,
  created_at timestamptz not null default now(),
  constraint clinical_dose_rule_sources_current_review check (review_status <> 'CURRENT' or reviewed_at is not null),
  constraint clinical_dose_rule_sources_nonblank check (
    length(btrim(publisher)) > 0 and length(btrim(title)) > 0
    and length(btrim(source_url)) > 0 and length(btrim(exact_section)) > 0
  )
);
create index clinical_dose_rule_sources_rule_idx on public.clinical_dose_rule_sources (dose_rule_id, review_status);

create or replace function public.clinical_refresh_rule_source_count()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_old_rule_id uuid;
  v_new_rule_id uuid;
begin
  if tg_op in ('UPDATE','DELETE') then v_old_rule_id := old.dose_rule_id; end if;
  if tg_op in ('INSERT','UPDATE') then v_new_rule_id := new.dose_rule_id; end if;

  if v_old_rule_id is not null then
    update public.clinical_dose_rules r
       set verified_current_source_count = (
         select count(*)::integer from public.clinical_dose_rule_sources s
          where s.dose_rule_id = v_old_rule_id
            and s.review_status = 'CURRENT' and s.reviewed_at is not null
       )
     where r.id = v_old_rule_id;
  end if;

  if v_new_rule_id is not null and v_new_rule_id is distinct from v_old_rule_id then
    update public.clinical_dose_rules r
       set verified_current_source_count = (
         select count(*)::integer from public.clinical_dose_rule_sources s
          where s.dose_rule_id = v_new_rule_id
            and s.review_status = 'CURRENT' and s.reviewed_at is not null
       )
     where r.id = v_new_rule_id;
  end if;
  return null;
end;
$$;

create trigger clinical_dose_rule_sources_refresh_count
after insert or update or delete on public.clinical_dose_rule_sources
for each row execute function public.clinical_refresh_rule_source_count();

create table public.clinical_formulations (
  id uuid primary key default gen_random_uuid(),
  ingredient_id uuid not null references public.clinical_ingredients(id),
  market_country_code char(2) not null,
  product_name text,
  manufacturer text,
  dosage_form text not null,
  route text not null
    check (route in ('ORAL','IV','IM','SC','TOPICAL','RECTAL','INHALED','OPHTHALMIC','OTIC','OTHER')),
  concentration_value numeric(14,6) not null check (concentration_value > 0),
  concentration_unit text not null,
  denominator_value numeric(14,6) not null check (denominator_value > 0),
  denominator_unit text not null,
  pack_description text,
  product_reference text,
  verification_status text not null default 'UNVERIFIED'
    check (verification_status in ('UNVERIFIED','LABEL_VERIFIED','REGULATORY_VERIFIED','REJECTED')),
  provenance_url text,
  verified_at timestamptz,
  verified_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint clinical_formulations_verification_gate check (
    verification_status not in ('LABEL_VERIFIED','REGULATORY_VERIFIED') or verified_at is not null
  )
);
create index clinical_formulations_ingredient_market_idx
  on public.clinical_formulations (ingredient_id, market_country_code, verification_status);

create table public.clinical_rule_safety_conditions (
  id uuid primary key default gen_random_uuid(),
  dose_rule_id uuid not null references public.clinical_dose_rules(id) on delete cascade,
  condition_type text not null
    check (condition_type in ('CONTRAINDICATION','CAUTION','ALLERGY','DUPLICATE_INGREDIENT','RENAL','HEPATIC','INTERACTION','MONITORING','OTHER')),
  severity text not null check (severity in ('INFO','WARNING','HIGH','CRITICAL')),
  engine_behavior text not null check (engine_behavior in ('BLOCK','WARN','REQUIRE_REVIEW','INFO_ONLY')),
  condition_code text,
  description_en text not null,
  description_ar text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint clinical_rule_safety_conditions_description check (length(btrim(description_en)) > 0)
);

alter table public.clinical_ingredients enable row level security;
alter table public.clinical_indications enable row level security;
alter table public.clinical_ingredient_synonyms enable row level security;
alter table public.clinical_ingredient_components enable row level security;
alter table public.clinical_dose_rules enable row level security;
alter table public.clinical_dose_rule_phases enable row level security;
alter table public.clinical_dose_rule_sources enable row level security;
alter table public.clinical_formulations enable row level security;
alter table public.clinical_rule_safety_conditions enable row level security;

revoke all privileges on table public.clinical_ingredients, public.clinical_indications,
  public.clinical_ingredient_synonyms, public.clinical_ingredient_components,
  public.clinical_dose_rules, public.clinical_dose_rule_phases,
  public.clinical_dose_rule_sources, public.clinical_formulations,
  public.clinical_rule_safety_conditions from anon, authenticated, public;

grant select on table public.clinical_ingredients, public.clinical_indications,
  public.clinical_ingredient_synonyms, public.clinical_ingredient_components,
  public.clinical_dose_rules, public.clinical_dose_rule_phases,
  public.clinical_dose_rule_sources, public.clinical_formulations,
  public.clinical_rule_safety_conditions to authenticated;

grant all privileges on table public.clinical_ingredients, public.clinical_indications,
  public.clinical_ingredient_synonyms, public.clinical_ingredient_components,
  public.clinical_dose_rules, public.clinical_dose_rule_phases,
  public.clinical_dose_rule_sources, public.clinical_formulations,
  public.clinical_rule_safety_conditions to service_role;

create policy clinical_ingredients_authenticated_read on public.clinical_ingredients for select to authenticated using (true);
create policy clinical_indications_authenticated_read on public.clinical_indications for select to authenticated using (true);
create policy clinical_ingredient_synonyms_authenticated_read on public.clinical_ingredient_synonyms for select to authenticated using (true);
create policy clinical_ingredient_components_authenticated_read on public.clinical_ingredient_components for select to authenticated using (true);
create policy clinical_dose_rules_authenticated_read on public.clinical_dose_rules for select to authenticated using (true);
create policy clinical_dose_rule_phases_authenticated_read on public.clinical_dose_rule_phases for select to authenticated using (true);
create policy clinical_dose_rule_sources_authenticated_read on public.clinical_dose_rule_sources for select to authenticated using (true);
create policy clinical_formulations_authenticated_read on public.clinical_formulations for select to authenticated using (true);
create policy clinical_rule_safety_conditions_authenticated_read on public.clinical_rule_safety_conditions for select to authenticated using (true);

revoke all on function public.clinical_refresh_rule_source_count() from public, anon, authenticated;
grant execute on function public.clinical_refresh_rule_source_count() to service_role;
