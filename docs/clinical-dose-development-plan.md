# Clinical Center Development Plan and Stage Tracker

**Scope:** QA preview only. Never merge to `main`, change Production environment variables, or apply Production migrations as part of this plan.

## Stage gates

| Stage | Work | Exit criteria | Status |
|---|---|---|---|
| 1 | Isolated QA environment and safety baseline | Preview branch uses the isolated QA Supabase project; PR is unmerged; no Production migration or environment change | COMPLETE — QA URL verified; admin-session parity still needs browser verification |
| 2 | Existing code and schema audit | Document current rules, guide, database tables, source coverage and security gaps | COMPLETE — see data model document |
| 3 | Normalized clinical data model | Schema, source provenance, identity/indication approval gate, fixed-combination structure and RLS implemented in QA | COMPLETE — 9 normalized tables created; RLS and publish-gate smoke tests verified; tables were empty at schema completion, before the controlled Stage 4 research seed |
| 4 | Antibiotic evidence batch | Research candidates per indication/age/route; exact citations; no activation without review | IN PROGRESS — 21 source-linked antibiotic candidates (16 pediatric research candidates + 5 adult/adolescent label candidates); 21 normalized rules seeded to QA as non-executable; exact source audits; latest shared code Preview passes 161/161 tests |
| 5 | Other therapeutic classes | Same evidence and approval standard across the agreed class sequence | IN PROGRESS — 11 analgesic/antipyretic and antihistamine candidates; 32 normalized rules total across all classes; latest QA Preview READY; 161 tests passed, 0 failed |
| 6 | Syrian formulation catalogue | Verified local product forms/strengths linked to ingredient identities | IN PROGRESS — two read-only catalogue audits; batch 02 mapped oral-liquid candidates for 7 INNs and documented missing denominators/malformed strings; 0 formulations seeded pending package evidence |
| 7 | Calculator and guide integration | Deterministic calculations, component-aware combinations, source display and safe fallback | NOT STARTED |
| 8 | Full QA and regression | Unit, integration, RLS, admin UI, all clinical tabs and existing system regression pass | NOT STARTED |
| 9 | Final handoff | Evidence-backed report, preview link, unresolved items and release recommendation | NOT STARTED |

## Stage 1 — completed checks

- The PR branch is `feature/pediatric-dose-finalization-preview-20261228`.
- PR #107 remains open and draft; it has not been merged.
- The Vercel Preview environment variable `VITE_SUPABASE_URL` is branch-specific and points to `https://vpjxdsprfcpqclnhbeoh.supabase.co`.
- The matching Supabase project is `pharmacy-clinical-qa-isolated`, ref `vpjxdsprfcpqclnhbeoh`. The separate project `eewjjzgwoaxhojnjvzgq` is not used by this branch-specific Preview URL.
- No Production database migration was run and no Production environment variable was changed.
- Admin-session parity has not yet been confirmed in an authenticated browser session.

## Stage 2 — completed findings

- QA product table contains 18,242 rows; 14,854 have a non-empty active ingredient; these contain 2,563 distinct raw ingredient strings.
- The ingredient master has 150 candidate terms, all provisional, unapproved and calculator-disabled.
- The calculator currently has 31 hard-coded rules for 6 drug IDs, with pediatric and adult populations.
- Before Stage 3, clinical database objects consisted of the candidate master table and a read-only ingredient catalogue view; there was no normalized relational dose-rule schema.
- The catalogue view has `security_invoker = true`.

## Stage 3 — completed in isolated QA

Three migrations were applied only to Supabase project `vpjxdsprfcpqclnhbeoh` and committed to the feature branch:

- `20261229151756_secure_clinical_ingredient_master_read_only.sql`
- `20261229151923_clinical_dose_normalized_schema_v1.sql`
- `20261229152139_clinical_dose_publish_identity_gate_v1.sql`
- `20261229180000_clinical_dose_age_month_bounds_v1.sql`
- `20261229180100_clinical_dose_age_bounds_consistency_v1.sql`
- `20261229180200_clinical_dose_age_bound_inclusivity_v1.sql`
- `20261229180300_clinical_dose_weight_bound_inclusivity_v1.sql`
- `20261229180400_secure_clinical_ingredient_catalog_read_only_v1.sql`

The normalized layer contains nine tables. `clinical_dose_rules` now also stores `age_min_months` and `age_max_months` alongside day-based bounds, with database checks enforcing non-negative values, ordered ranges and no mixing of day/month units in one rule:
`clinical_ingredients`, `clinical_indications`, `clinical_ingredient_synonyms`, `clinical_ingredient_components`, `clinical_dose_rules`, `clinical_dose_rule_phases`, `clinical_dose_rule_sources`, `clinical_formulations`, and `clinical_rule_safety_conditions`.

Verification performed:
- All nine new tables have RLS enabled and one authenticated SELECT policy each.
- No direct anon grants and no authenticated non-SELECT grants exist on the new tables.
- All nine tables are empty; no existing product, sales, stock, purchase, debtor or cashbox data was migrated or changed.
- Transaction-based QA smoke tests verified that a rule cannot be enabled without approval, a current reviewed source, a verified ingredient identity and a verified indication identity.
- The current-reviewed-source trigger updates the rule's source count. Identity-status changes synchronize the rule's identity gates. Test transactions were rolled back; no test records remain.
- The candidate master remains 150 rows, all provisional, unapproved and calculator-disabled. Its RLS is enabled and authenticated access is SELECT-only.
- Project-wide security warnings concerning pre-existing SECURITY DEFINER functions and leaked-password protection remain outside this scoped change.

## Stage 4 — antibiotic evidence batch in progress

QA migrations added exact month bounds and explicit inclusive/exclusive flags to `clinical_dose_rules`. The initial approximate day conversions were removed. The UTI and under-12-month pyelonephritis candidates use a strict lower boundary above 3 months; under-12-month pyelonephritis is strictly below 12 months; pertussis is birth to strictly under 6 months versus 6 months and over; cefuroxime label candidates use 3–144 months inclusive. Day and month units cannot be mixed in one rule, and exclusive flags require a bound.

The normalized QA data now contains 8 provisional ingredients, 18 provisional indications, 32 research-candidate rules, 36 unreviewed source records, 2 azithromycin phases and 138 safety/exclusion conditions. All 32 rules remain gated and calculator-disabled. Attempts to enable unapproved candidates from the latest adult antibiotic batch were rejected by the publish constraint; enabled rules remain zero. The latest code Preview for commit `01c06ccdb7aef6cdae07e49856c115db262b482f` is READY and reports 161 tests passed, 0 failed. No candidate was activated.


Added twenty-one antibiotic research candidates to `src/clinicalDoseResearchCandidates.js`:

- Cefalexin: mild/moderate cellulitis, impetigo when systemic therapy is indicated, mild cervical lymphadenitis, cystitis/lower UTI in a well child over 3 months, pyelonephritis with separate age bands (<12 months and ≥12 months), and oral step-down for uncomplicated osteomyelitis after clinical response.
- Amoxicillin: acute otitis media when antibiotics are indicated, mild outpatient pneumonia, and moderate inpatient pneumonia.
- Azithromycin: pertussis in infants under 6 months and children 6 months and over, with separate loading/maintenance phases for the latter.
- Cefuroxime axetil: pediatric oral-suspension label candidates for pharyngitis/tonsillitis, acute otitis media, acute bacterial maxillary sinusitis and impetigo; kept separate from tablet regimens. Added adult/adolescent tablet-label candidates for susceptible pharyngitis/tonsillitis, acute bacterial maxillary sinusitis, uncomplicated skin/skin-structure infection and uncomplicated UTI.
- Azithromycin: added an adult acute bacterial sinusitis label candidate (500 mg daily for 3 days) with strict macrolide resistance, QT, electrolyte, hepatic and interaction review gates.

Evidence audits: `docs/clinical-antibiotic-evidence-audit-batch-01.md` and `docs/adult-antibiotic-evidence-audit-batch-01.md`.

Evidence references:
- RCH Cellulitis and other bacterial skin infections: https://www.rch.org.au/clinicalguide/guideline_index/cellulitis_and_skin_infections/
- RCH Antimicrobial guidelines: https://www.rch.org.au/clinicalguide/guideline_index/antibiotics/
- RCH Urinary tract infection: https://www.rch.org.au/clinicalguide/guideline_index/Urinary_tract_infection/
- RCH Antimicrobial guidelines (pertussis): https://www.rch.org.au/clinicalguide/guideline_index/antibiotics/
- DailyMed cefuroxime axetil oral suspension label: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?audience=consumer&setid=135e2dfc-eb47-4d04-a903-a081d36c267e

Important scope limits:
- These are Australian RCH empirical recommendations, not Syrian national protocols. The source itself advises checking local antimicrobial susceptibility patterns.
- Each candidate records indication, population, route, dose basis, frequency, maximum dose, duration, exclusions and exact source section.
- Neonates and young infants without a source-specific validated regimen remain excluded or flagged for age-specific review.
- All twenty-one antibiotic candidates remain `PROVISIONAL_REVIEW_REQUIRED` and `calculatorEnabled: false` in JavaScript. Their normalized QA rows are `RESEARCH_CANDIDATE`, have `calculator_enabled=false`, and have unreviewed sources and provisional identities; none is imported into `CLINICAL_DOSE_RULES`.
- `tests/clinicalDoseResearchCandidates.test.mjs` covers all thirty-two research candidates, including exact age inclusivity, pediatric cefuroxime daily-dose and formulation constraints, adult cefuroxime tablet-only indications, renal interval gates, and azithromycin QT/resistance gates. Vercel Preview completed successfully on commit `01c06ccdb7aef6cdae07e49856c115db262b482f`; the build log reports 161 tests passed and 0 failed. The build has zero duplicate translation-key warnings. Non-blocking warnings remain for a large JavaScript chunk (>500 kB) and missing React list keys in the pre-existing `SupplierDebts` component; neither caused the build to fail. No separate GitHub Actions run was returned.

## Stage 5 — analgesic and antipyretic evidence batch in progress

Added five analgesic/antipyretic research candidates covering pediatric paracetamol from 1 month to under 18 years, term-neonate paracetamol (birth to under 1 month; max 45 mg/kg/day and no more than 3 doses/day), pediatric ibuprofen over 3 months and over 5 kg, and fixed-dose adult paracetamol and ibuprofen.

Added six antihistamine research candidates: three cetirizine scored-tablet age bands and three loratadine scored-tablet age/weight bands. Cetirizine renal adjustment is a hard review gate; end-stage renal disease is blocked. Loratadine leaves exactly 30 kg unassigned because the cited leaflet defines less than 30 kg and more than 30 kg; the candidate does not guess. Tablet rules are not applied to syrups. The neonatal paracetamol candidate excludes premature neonates and requires verification of liquid excipients before any mL conversion. Ibuprofen records explicit age and weight cutoffs plus dehydration, renal, GI bleeding, anticoagulant, NSAID allergy and chickenpox cautions.

Evidence audits: `docs/analgesic-antipyretic-evidence-audit-batch-01.md` and `docs/antihistamine-evidence-audit-batch-01.md`. All eleven rules are research-only and unreviewed. They have not been added to the legacy calculator rules. The latest shared Preview now includes the adult antibiotic batch and reports 161 tests passed, 0 failed.

A post-seed permissions audit also found the pre-existing `clinical_ingredient_catalog` view had broad write grants. The view is `security_invoker=true`; QA migration `20261229180400_secure_clinical_ingredient_catalog_read_only_v1.sql` revoked those grants and restored authenticated SELECT-only access. Verification found zero authenticated non-SELECT grants and zero anon grants on that view.

## Stage 6 — Syrian formulation catalogue preparation

A read-only QA catalogue review was documented in [clinical-formulation-audit-cefuroxime.md](./clinical-formulation-audit-cefuroxime.md). It identifies candidate tablet, dry-syrup/suspension and vial strengths, but deliberately marks all as unverified. One catalogue entry explicitly states cefuroxime 250 mg/5 mL; this still requires package/leaflet verification. A second read-only batch in [clinical-formulation-catalogue-audit-batch-02.md](./clinical-formulation-catalogue-audit-batch-02.md) mapped monocomponent catalogue leads for paracetamol, ibuprofen, cetirizine, loratadine, azithromycin, cefuroxime and cefalexin. Many catalogue strengths omit the denominator; ambiguous entries such as `200mg/30mg` were flagged, not normalized. No formulations were inserted into `clinical_formulations`, and no product records were modified. QA product count remained 18,242.

## Non-negotiable release controls

1. Research candidates never feed the dose engine.
2. Every active rule has an indication, population, route, dose basis, frequency, maximums, duration or explicit duration limitation, safety conditions, and exact source section.
3. Neonatal dosing is isolated from older pediatric dosing.
4. Fixed combinations preserve per-component strength and exposure caps.
5. The Syrian market is used to verify commercial formulation and pack strength, not to invent clinical regimens.
6. Existing sales, stock, purchase, debtor, cashbox and reporting data are outside the clinical schema migration scope.
7. No Production migration or merge without explicit owner approval.

## Stage 4/5 — adult antibiotic batch extension

Added four cefuroxime axetil tablet-label candidates for adults/adolescents aged 13 years and over (susceptible pharyngitis/tonsillitis, mild-to-moderate acute bacterial maxillary sinusitis, uncomplicated skin/skin-structure infection, uncomplicated UTI) and one adult azithromycin acute bacterial sinusitis label candidate. These are label regimens only, not Syrian empiric recommendations. Cefuroxime candidates hard-gate renal impairment because the label requires changing the dosing interval below CrCl 30 mL/min; tablet candidates cannot be used for suspensions or injectable cefuroxime. Azithromycin includes QT/arrhythmia, electrolyte, hepatic, warfarin and local macrolide resistance review conditions.

Evidence audit: `docs/adult-antibiotic-evidence-audit-batch-01.md`. All five new rules were seeded into isolated QA with five unreviewed source records and 30 safety conditions. Publish-gate smoke tests attempted to activate each of the five rules and all were rejected. Final QA snapshot: 8 provisional ingredients, 18 provisional indications, 32 candidate rules, 36 unreviewed sources, 138 safety conditions, 0 enabled rules. QA product count remains 18,242. Security audit found no clinical-table findings; authenticated non-SELECT grants and anon grants remain zero on clinical objects. Existing unrelated project-wide advisor findings remain outside this clinical batch.


## Stage 7 — pediatric croup corticosteroid evidence batch (QA only)

Added five source-linked, non-executable candidates for croup: mild/moderate oral dexamethasone (0.15 mg/kg once, max 12 mg) or oral prednisolone (1 mg/kg once, max 50 mg) as alternatives, plus severe-croup dexamethasone 0.6 mg/kg (max 12 mg) split by oral, IM and IV route. RCH states that barking cough alone without stridor does not require steroids, and that severe/life-threatening cases require high-acuity care, senior review and nebulised adrenaline. NSW ACI ECAT provides the mild/moderate single-dose ceilings. Severe-dose repeat interval and duration are not stated by RCH and remain explicitly null; no repeat schedule was inferred. Children under 6 months are flagged for paediatric team review. All five candidates remain calculator-disabled and research-only.

Evidence audit: docs/croup-corticosteroid-evidence-audit-batch-01.md. Sources: RCH Croup guideline (https://www.rch.org.au/clinicalguide/guideline_index/Croup_Laryngotracheobronchitis/) and NSW ACI ECAT croup-like illness (https://aci.health.nsw.gov.au/ecat/paediatric/croup-like-illness). This is not a Syrian national protocol. The normalized QA seed and verification are complete: 10 provisional ingredients, 20 provisional indications, 37 research-candidate rules, 43 unreviewed sources and 162 safety conditions. The five croup candidates have 7 unreviewed sources and 24 safety conditions; all remain disabled and identity-unverified. The publish-gate smoke test rejected attempts to enable all five. RLS remains enabled with authenticated SELECT-only access and no anon or authenticated write grants. Product count remains 18,242. No operational pharmacy data changed.


### Stage 7 build verification note

The first preview build for the croup batch failed due to a missing comma between candidate objects; this was corrected in commit 81cd957612a680823ce5a0225035635b4aefda34. A new Vercel build could not be triggered because Vercel returned HTTP 402: daily deployment API limit exceeded, retry after 24 hours. The corrected branch's test result is therefore pending and must not be reported as passing until a fresh Preview build completes.


### Final CI verification — 2026-12-29

- Updated `.github/workflows/verify-build.yml` to include `tests/clinicalDoseResearchCandidates.test.mjs`; this test file had previously been omitted from the explicit CI test list.
- The first expanded run exposed missing explicit source-unspecified duration markers in several older antihistamine and neonatal paracetamol candidates. These metadata gaps were corrected without changing dose amounts, frequencies, routes or indications.
- Latest PR workflow run #327 for head commit `f24893da36003d2b96d8155189c71d4d54e9ab63` completed successfully: 103 tests passed, 0 failed; Vite transformed 1,755 modules and built successfully in 2.75 seconds.
- Non-blocking warnings remain: one critical-severity npm dependency audit finding and large JavaScript chunks above 500 kB. These were not automatically remediated because dependency upgrades and code splitting are separate changes requiring their own compatibility review.
- This confirms GitHub Actions CI test/build success for the PR merge commit. It does not create a new Vercel Preview deployment; Vercel's deployment API previously returned HTTP 402 due to the daily deployment limit. No production deployment was requested or performed.
