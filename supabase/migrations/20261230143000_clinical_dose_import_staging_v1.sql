-- Pharmacy Abdulhadi | Clinical dose source import staging v1
-- Isolated QA only. Source records are research candidates, never executable dose rules.
create table if not exists public.clinical_dose_import_batches (
  id uuid primary key default gen_random_uuid(),
  batch_code text not null unique,
  source_archive text not null,
  source_version text not null,
  source_sha256 text,
  import_status text not null default 'STAGED' check (import_status in ('STAGED','IMPORTED','RECONCILIATION_REQUIRED','REJECTED')),
  ingredient_count integer not null default 0 check (ingredient_count >= 0),
  alias_count integer not null default 0 check (alias_count >= 0),
  regimen_count integer not null default 0 check (regimen_count >= 0),
  source_count integer not null default 0 check (source_count >= 0),
  unresolved_identity_count integer not null default 0 check (unresolved_identity_count >= 0),
  notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.clinical_dose_import_ingredients (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.clinical_dose_import_batches(id) on delete restrict,
  source_ingredient_id text not null,
  inn_candidate text not null,
  display_name_en text,
  display_name_ar_candidate text,
  identity_status text not null,
  identity_confidence text,
  auto_identity_resolution text not null,
  clinical_identity_approval text not null,
  source_payload jsonb,
  unique(batch_id, source_ingredient_id)
);
create table if not exists public.clinical_dose_import_aliases (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.clinical_dose_import_batches(id) on delete restrict,
  source_alias_id integer not null,
  search_term_original text not null,
  search_key_en text,
  search_key_ar_primary text,
  search_key_ar_secondary text,
  ingredient_id_candidate text,
  term_provenance text,
  identity_status text,
  source_payload jsonb,
  unique(batch_id, source_alias_id)
);
create table if not exists public.clinical_dose_import_sources (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.clinical_dose_import_batches(id) on delete restrict,
  source_row_id integer not null,
  source_id text,
  organization text,
  document text,
  url text,
  jurisdiction text,
  review_status text,
  evidence_scope text,
  limitations text,
  source_payload jsonb,
  unique(batch_id, source_row_id)
);
create table if not exists public.clinical_dose_import_regimens (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.clinical_dose_import_batches(id) on delete restrict,
  source_regimen_id text not null,
  ingredient_id_candidate text,
  ingredient_name_as_source text,
  ingredient_search_key text,
  domain text,
  indication text,
  age_scope text,
  route text,
  dose_expression text,
  dose_unit text,
  dose_basis text,
  frequency text,
  interval_value text,
  interval_unit text,
  maximum_single text,
  maximum_daily text,
  duration text,
  source_id text,
  jurisdiction text,
  source_review_status text,
  clinical_approval_status text,
  calculation_enabled boolean not null default false check (calculation_enabled = false),
  regimen_selection_allowed boolean not null default false check (regimen_selection_allowed = false),
  identity_link_method text,
  source_payload jsonb,
  unique(batch_id, source_regimen_id)
);
create table if not exists public.clinical_dose_import_identity_queue (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.clinical_dose_import_batches(id) on delete restrict,
  source_regimen_id text not null,
  ingredient_name_as_source text,
  ingredient_search_key text,
  domain text,
  reason text,
  required_action text,
  calculation_enabled boolean not null default false check (calculation_enabled = false),
  source_payload jsonb,
  unique(batch_id, source_regimen_id)
);
create index if not exists clinical_dose_import_ingredients_inn_idx on public.clinical_dose_import_ingredients (batch_id, lower(inn_candidate));
create index if not exists clinical_dose_import_aliases_search_en_idx on public.clinical_dose_import_aliases (batch_id, lower(search_key_en));
create index if not exists clinical_dose_import_aliases_search_ar_idx on public.clinical_dose_import_aliases (batch_id, lower(search_key_ar_primary));
create index if not exists clinical_dose_import_regimens_ingredient_idx on public.clinical_dose_import_regimens (batch_id, ingredient_id_candidate);
create index if not exists clinical_dose_import_regimens_search_idx on public.clinical_dose_import_regimens (batch_id, lower(ingredient_search_key));
alter table public.clinical_dose_import_batches enable row level security;
alter table public.clinical_dose_import_ingredients enable row level security;
alter table public.clinical_dose_import_aliases enable row level security;
alter table public.clinical_dose_import_sources enable row level security;
alter table public.clinical_dose_import_regimens enable row level security;
alter table public.clinical_dose_import_identity_queue enable row level security;
revoke all on public.clinical_dose_import_batches, public.clinical_dose_import_ingredients, public.clinical_dose_import_aliases, public.clinical_dose_import_sources, public.clinical_dose_import_regimens, public.clinical_dose_import_identity_queue from anon, authenticated;
grant select on public.clinical_dose_import_batches, public.clinical_dose_import_ingredients, public.clinical_dose_import_aliases, public.clinical_dose_import_sources, public.clinical_dose_import_regimens, public.clinical_dose_import_identity_queue to authenticated;
create policy clinical_dose_import_batches_read on public.clinical_dose_import_batches for select to authenticated using (true);
create policy clinical_dose_import_ingredients_read on public.clinical_dose_import_ingredients for select to authenticated using (true);
create policy clinical_dose_import_aliases_read on public.clinical_dose_import_aliases for select to authenticated using (true);
create policy clinical_dose_import_sources_read on public.clinical_dose_import_sources for select to authenticated using (true);
create policy clinical_dose_import_regimens_read on public.clinical_dose_import_regimens for select to authenticated using (true);
create policy clinical_dose_import_identity_queue_read on public.clinical_dose_import_identity_queue for select to authenticated using (true);
comment on table public.clinical_dose_import_batches is 'Immutable import batches for source-only clinical dose datasets; not connected to the executable calculator.';
comment on table public.clinical_dose_import_regimens is 'Raw source regimen staging; calculation_enabled and regimen_selection_allowed are hard constrained false.';
