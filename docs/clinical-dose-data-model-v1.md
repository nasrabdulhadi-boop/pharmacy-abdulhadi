# Clinical Dose Database — Data Model v1

## Scope and environment

This design applies only to the QA preview branch `feature/pediatric-dose-finalization-preview-20261228`.
The branch-specific Vercel Preview variable `VITE_SUPABASE_URL` was verified to point to the isolated Supabase project `pharmacy-clinical-qa-isolated` (`vpjxdsprfcpqclnhbeoh`). No Production environment variable was changed and no Production database migration was run.

Do not apply this design to the production Supabase project.

## Existing baseline before normalized schema

- QA product catalogue: 18,242 product rows.
- 14,854 products have a non-empty active-ingredient text field.
- These contain 2,563 distinct raw ingredient strings; they are search hints, not verified INN identities.
- `clinical_ingredient_master`: 150 candidate terms, all provisional, unapproved and calculator-disabled.
- `clinical_ingredient_catalog`: a read-only search view over product ingredient strings and the candidate list.
- Current calculator rules are hard-coded in JavaScript: 31 rules across 6 supported drug IDs and pediatric/adult populations.
- The current calculator engine reads `CLINICAL_DOSE_RULES`; the normalized relational schema is an independent QA data layer and is not yet connected to the engine.
- The drug guide and dose rules remain separate JS datasets.

## Implemented normalized tables

The following nine tables were created in QA by migration `20261229151923_clinical_dose_normalized_schema_v1.sql`:

1. **clinical_ingredients** — canonical INN identity, Arabic/English preferred labels, identity status, entity type and ATC code. Brand names are not canonical identities.
2. **clinical_indications** — stable indication code, bilingual labels, clinical scope and optional terminology codes.
3. **clinical_ingredient_synonyms** — language-aware aliases and spelling variants linked to a canonical ingredient, with verification status.
4. **clinical_ingredient_components** — fixed-combination component mapping, component order and optional component strength/ratio.
5. **clinical_dose_rules** — one indication-, population- and route-specific regimen, including day-based or exact month-based age bounds with explicit inclusive/exclusive boundary flags (the two units cannot be mixed in one rule), weight bounds with explicit inclusive/exclusive flags, dosing basis, dose range, frequency/interval, maximums, duration, review flags and approval state.
6. **clinical_dose_rule_phases** — ordered loading/maintenance/taper phases with their own dose, interval, duration and maximums.
7. **clinical_dose_rule_sources** — source publisher/title/URL/exact section, source type, jurisdiction, dates, version and review state.
8. **clinical_formulations** — market-specific formulation, route, concentration numerator/denominator, optional product metadata and label/regulatory verification provenance.
9. **clinical_rule_safety_conditions** — contraindications, cautions, allergies, duplicate-ingredient checks, organ-function flags, interactions and monitoring with explicit engine behavior.

All nine tables were empty immediately after the schema migrations. A subsequent controlled QA-only seed added provisional research data to the ingredient, indication, dose-rule, source, phase and safety-condition tables. No product rows or existing operational data were copied into them.

## Exact age-boundary representation

QA migration `clinical_dose_age_month_bounds_v1` added `age_min_months` and `age_max_months` to `clinical_dose_rules`. Migration `clinical_dose_age_bounds_consistency_v1` added non-negative and ordered-range checks and prevents mixing day and month bounds within a single rule. Migration `clinical_dose_age_bound_inclusivity_v1` added `age_min_inclusive` and `age_max_inclusive`; an exclusive boundary cannot exist without its corresponding age value. This avoids approximating calendar-month thresholds such as 3, 6 or 12 months as fixed day counts and preserves distinctions such as `over 3 months` versus `3 months and over`. Existing day fields remain available for source regimens explicitly expressed in days.

## QA research seed snapshot

The normalized QA layer has been populated with 8 provisional ingredient identities, 18 provisional indications, 32 research-candidate dose rules, 36 unreviewed source records, 2 azithromycin phases and 138 safety/exclusion conditions. All 32 rules remain disabled, unapproved and without verified current sources; ingredient and indication identities remain provisional. These records are for research and review only and cannot be consumed as approved calculator regimens. The evidence summaries and exact source sections are documented in `docs/clinical-antibiotic-evidence-audit-batch-01.md` and `docs/analgesic-antipyretic-evidence-audit-batch-01.md` (five candidates: pediatric and adult paracetamol/ibuprofen, including a separate term-neonate paracetamol regimen) and `docs/antihistamine-evidence-audit-batch-01.md` (six tablet-only cetirizine/loratadine candidates), plus `docs/adult-antibiotic-evidence-audit-batch-01.md` (four adult cefuroxime tablet regimens and one adult azithromycin sinusitis label regimen). A database smoke test attempted to enable an unapproved rule and was rejected by the publish constraint; enabled rule count remained zero.

## Approval, identity and source gates

Rule lifecycle:
`RESEARCH_CANDIDATE → IDENTITY_VERIFIED → CLINICAL_REVIEW → APPROVED`

A dose rule defaults to `RESEARCH_CANDIDATE` and `calculator_enabled = false`. Database constraints prevent enabling it unless:
- approval status is `APPROVED`;
- the rule has a review timestamp;
- at least one current reviewed source exists;
- its canonical ingredient identity is verified;
- its indication identity is verified.

Triggers maintain the current-reviewed-source count and synchronize ingredient/indication verification flags when their parent records change. Transaction-based QA smoke tests confirmed:
- enabling without a current reviewed source is rejected;
- enabling with an unverified ingredient or indication is rejected;
- the source trigger updates the source count;
- once ingredient and indication identities are verified and a current reviewed source is attached, the rule can be enabled in the test transaction;
- all test transactions were rolled back and left no records.

This database gate is necessary but not sufficient for clinical approval: human clinical review and evidence verification remain mandatory.

## Security model

- RLS is enabled on all nine new public tables.
- Each new table has a SELECT policy for `authenticated`.
- `authenticated` has SELECT only; there are no direct anon grants.
- The service role is the intended trusted server-side write path. Its secret must never be shipped to the browser.
- The existing `clinical_ingredient_master` candidate table also has RLS enabled and authenticated SELECT-only access after migration `20261229151756_secure_clinical_ingredient_master_read_only.sql`.
- Its 150 candidate rows remain unchanged, provisional, unapproved and calculator-disabled.
- The existing `clinical_ingredient_catalog` view remains `security_invoker=true`; its grants were tightened in QA so `authenticated` has SELECT only and `anon` has no grants.
- This does not certify every existing public table or existing RPC. The latest QA security advisor scan reported no findings against the clinical objects; unrelated project-wide warnings remain and are tracked outside this scoped schema change.

## Migration files

- `supabase/migrations/20261229151756_secure_clinical_ingredient_master_read_only.sql`
- `supabase/migrations/20261229151923_clinical_dose_normalized_schema_v1.sql`
- `supabase/migrations/20261229152139_clinical_dose_publish_identity_gate_v1.sql`
- `supabase/migrations/20261229180000_clinical_dose_age_month_bounds_v1.sql`
- `supabase/migrations/20261229180100_clinical_dose_age_bounds_consistency_v1.sql`
- `supabase/migrations/20261229180200_clinical_dose_age_bound_inclusivity_v1.sql`
- `supabase/migrations/20261229180300_clinical_dose_weight_bound_inclusivity_v1.sql`
- `supabase/migrations/20261229180400_secure_clinical_ingredient_catalog_read_only_v1.sql`

All eight migrations listed above were applied only to the isolated QA Supabase project. The research seed was added through a controlled QA-only data operation. Production was not changed.

## Remaining rollout sequence

1. Populate canonical ingredient identities as provisional records; do not auto-approve.
2. Research indication-specific regimens and attach exact source sections and review states.
3. Build a compatibility adapter from the new tables to the existing calculator engine.
4. Test parity against existing supported rules before switching the engine.
5. Add Syrian commercial formulations only after package/label verification.
6. Run regression, security, and UI tests.
7. Keep Production untouched until a separate reviewed release approval.

## Acceptance criteria

- No production project or production database changes.
- No candidate rule can produce a calculated dose.
- Every active rule has source provenance and a review state.
- Combination products preserve each component's concentration and maximum exposure.
- Neonatal, pediatric, and adult populations are not silently conflated.
- Calculator outputs are deterministic and covered by tests.
- Public-schema clinical tables are RLS protected.
- The app can search candidate ingredients without granting write access to the master catalogue.
