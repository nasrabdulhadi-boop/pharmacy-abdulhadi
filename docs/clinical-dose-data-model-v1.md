# Clinical Dose Database — Data Model v1

## Scope and environment

This design applies only to the QA preview branch `feature/pediatric-dose-finalization-preview-20261228`.
The branch-specific Vercel Preview variable `VITE_SUPABASE_URL` was verified to point to the isolated Supabase project `pharmacy-clinical-qa-isolated` (`vpjxdsprfcpqclnhbeoh`). No Production environment variable was changed and no Production database migration was run.

Do not apply this design to the production Supabase project.

## Current baseline observed

- QA product catalogue: 18,242 product rows.
- 14,854 products have a non-empty active-ingredient text field.
- These contain 2,563 distinct raw ingredient strings; they are search hints, not verified INN identities.
- `clinical_ingredient_master`: 150 candidate terms, all provisional, unapproved and calculator-disabled.
- `clinical_ingredient_catalog`: a read-only search view over product ingredient strings and the candidate list.
- Current calculator rules are hard-coded in JavaScript: 31 rules across 6 supported drug IDs and pediatric/adult populations.
- The current calculator engine reads `CLINICAL_DOSE_RULES`; no normalized relational dose-rule schema currently exists.
- The drug guide and dose rules are separate JS datasets.

## Target entities

### 1. clinical_ingredients
One canonical row per verified active ingredient or fixed combination identity.

Suggested fields:
- `ingredient_id` (stable text key or UUID primary key)
- `inn_name`, `preferred_name_ar`, `preferred_name_en`
- `identity_status`: provisional / verified / rejected
- `entity_type`: single_ingredient / fixed_combination / biologic / electrolyte / fluid / other
- `atc_code` (nullable)
- `created_at`, `updated_at`, `reviewed_at`, `reviewed_by`

### 2. clinical_ingredient_synonyms
Search aliases and spelling variants, kept separate from INN identity.

Fields: `id`, `ingredient_id`, `synonym`, `language`, `synonym_type`, `source_id`, `verification_status`.

Brand names must not become canonical ingredient identities.

### 3. clinical_ingredient_components
For fixed combinations, one row per component with `ingredient_id`, `component_ingredient_id`, `component_order`, and `ratio_or_strength`. This prevents combination products from being treated as one simple mg/kg substance.

### 4. clinical_indications
Controlled indication identifiers with Arabic and English display labels, clinical scope, and optional ICD/standard terminology codes.

### 5. clinical_dose_rules
One row per indication-specific regimen and patient population. Required concepts:
- ingredient + indication + population
- route and dosage form scope
- age minimum/maximum and weight minimum/maximum
- dosing basis: mg/kg/dose, mg/kg/day, fixed dose, or other explicitly defined basis
- dose minimum/maximum and unit
- doses per day, interval, maximum interval, maximum single dose
- maximum mg/kg/day and absolute maximum daily dose
- duration minimum/maximum and duration unit
- renal/hepatic adjustment reference and required review flags
- formulation constraints, combination-component exposure constraints
- approval status, calculator-enabled flag, version and review metadata

A rule must not be calculator-enabled unless it is approved and has at least one current, attributable source. Database constraints should enforce this invariant.

### 6. clinical_dose_rule_phases
Normalized loading/maintenance/taper phases with phase order, duration, dose basis, dose range, frequency, interval and phase-specific maximums. Avoid encoding phase logic in opaque free text.

### 7. clinical_dose_rule_sources
One or more sources per rule:
- publisher, title, URL, exact section/page/table
- source type and jurisdiction
- publication/update date, access date, version
- source-specific notes and review status

The source belongs to the rule, not just the drug profile.

### 8. clinical_formulations
Verified formulations separate from clinical dose rules:
- ingredient or component mapping
- country/market (Syria where locally confirmed)
- dosage form, route, concentration numerator and denominator
- unit/pack information and product link
- verification status and label/source provenance

A product's commercial name is optional and must not be required for a rule to work.

### 9. clinical_rule_safety_conditions
Structured contraindications, cautions, allergies, duplicate-ingredient checks, renal/hepatic flags, monitoring and interaction requirements. Each condition should have a severity and an explicit engine behavior (block, warn, require-review).

## Approval lifecycle

`RESEARCH_CANDIDATE → IDENTITY_VERIFIED → CLINICAL_REVIEW → APPROVED`

Only `APPROVED` rules may set `calculator_enabled = true`. Candidate terms and research findings stay searchable but cannot generate a dose.

Every approved rule must have:
1. exact indication and population;
2. route and dosage basis;
3. dose range, frequency, interval and maximums;
4. duration or explicit reason duration is not specified;
5. neonatal handling separated from older infants/children;
6. renal/hepatic and major contraindication handling;
7. a traceable source section and review date;
8. tests for lower/upper boundaries and conversion.

## Security requirements

- All tables in the exposed `public` schema must have RLS enabled.
- Clinical reference data is read-only to ordinary authenticated clients.
- No INSERT/UPDATE/DELETE policy should exist for routine client roles.
- Clinical authoring/review mutations should be restricted to a dedicated trusted administrative path (server-side, audited) and not exposed through broad table grants.
- Views over protected tables must use `security_invoker = true`.
- Never expose service-role credentials in the client.

### Existing QA blocker — approval required

The current QA table `public.clinical_ingredient_master` has RLS disabled. Direct privilege checks show:
- anon: no SELECT or INSERT privilege;
- authenticated: SELECT, INSERT, UPDATE and DELETE privileges are present;
- the table currently contains 150 candidate rows.

The current migration revokes grants from `anon` and `public`, then grants SELECT to `authenticated`, but it does not explicitly revoke pre-existing authenticated write grants. The Supabase security advisor flags this table as an ERROR.

Do not run an automatic RLS remediation. Before any database write, the owner must approve the intended policy. Recommended least-privilege target: authenticated users may SELECT the candidate catalogue; no client role may write to it. Clinical data authoring should use a separate audited admin path.

## Migration and rollout sequence

1. Confirm QA project identity and branch-specific Preview connection.
2. Agree and apply least-privilege RLS remediation to the existing candidate table.
3. Create normalized tables with RLS and constraints in QA only.
4. Backfill ingredient identities as provisional records; do not auto-approve.
5. Import research dose rules with source sections and approval status.
6. Build a compatibility adapter from the new tables to the existing calculator engine.
7. Test parity against existing supported rules before switching the engine.
8. Add local Syrian product formulations after pack-label verification.
9. Run regression, security, and UI tests.
10. Keep Production untouched until a separate reviewed release approval.

## Acceptance criteria

- No production project or production database changes.
- No candidate rule can produce a calculated dose.
- Every active rule has source provenance and a review state.
- Combination products preserve each component's concentration and maximum exposure.
- Neonatal, pediatric, and adult populations are not silently conflated.
- Calculator outputs are deterministic and covered by tests.
- Public-schema clinical tables are RLS protected.
- The app can search candidate ingredients without granting write access to the master catalogue.
