# Croup corticosteroid evidence audit — batch 01

Date accessed: 2026-12-29

## Scope

Five research-only candidates were added for pediatric croup:
- Dexamethasone oral, mild/moderate croup when steroid treatment is indicated: 0.15 mg/kg once, maximum 12 mg.
- Prednisolone oral, mild/moderate croup as an alternative to dexamethasone: 1 mg/kg once, maximum 50 mg.
- Dexamethasone 0.6 mg/kg, maximum 12 mg for severe croup, represented separately by oral, IM and IV routes.

The mild/moderate single-dose ceilings are sourced to the NSW Agency for Clinical Innovation ECAT protocol. The RCH guideline supports the dose selection and the clinical distinction that barking cough alone without stridor does not require corticosteroids. Prednisolone and dexamethasone are alternatives, not additive therapy.

The severe-croup RCH source specifies 0.6 mg/kg (maximum 12 mg) by PO/IM/IV. It places severe and life-threatening cases in a high-acuity pathway, with senior clinician review and nebulised adrenaline. It does not specify repeat interval or treatment-course duration for this regimen; these fields are deliberately left unspecified rather than inferred.

## Sources

1. Royal Children's Hospital Melbourne, Croup (Laryngotracheobronchitis), Medication section (mild, moderate, severe and life-threatening): https://www.rch.org.au/clinicalguide/guideline_index/Croup_Laryngotracheobronchitis/
2. NSW Agency for Clinical Innovation, Croup-like illness — Paediatric ECAT protocol, Specific treatment (mild–moderate single-dose corticosteroids and maximum doses): https://aci.health.nsw.gov.au/ecat/paediatric/croup-like-illness

## Safety and scope limits

- These are Australian emergency/paediatric guideline candidates, not Syrian national protocols. Local specialist review and local clinical pathways remain necessary.
- Croup is generally seen between 6 months and 6 years; children under 6 months warrant paediatric consultation. No hard age range was invented in the candidate records.
- Mild croup with barking cough alone and no stridor does not require steroids.
- Prednisolone is recorded as an alternative to dexamethasone, never as an additional corticosteroid.
- Severe/life-threatening candidates are emergency-only, not outpatient/self-treatment regimens; senior clinician review, high-acuity care and airway escalation are required.
- The source does not provide repeat interval/course duration for the severe dose; these remain null and explicitly source-unspecified.
- All five candidates remain PROVISIONAL_REVIEW_REQUIRED and calculatorEnabled=false. They are not imported into the executable legacy dose rules.
- No Syrian product concentration or formulation is inferred. No formulation record is created from these clinical dose sources.


## Isolated QA seeding and verification

The five candidates were seeded into the normalized clinical tables in isolated QA only. The QA snapshot after seeding is 10 provisional ingredients, 20 provisional indications, 37 research-candidate rules, 43 unreviewed source records and 162 safety conditions. The croup batch contributes 2 provisional ingredient identities, 2 provisional indication identities, 5 rules, 7 unreviewed source records and 24 safety conditions. All five croup rules remain RESEARCH_CANDIDATE, calculator_enabled=false, with both identity gates false and zero verified-current-source count. A transaction-based publish-gate check rejected attempts to enable all five rules. All five clinical tables retain RLS enabled, authenticated SELECT-only grants, no anon SELECT and no authenticated write grants. The products table remains at 18,242 rows. No formulation, sales, stock, purchase, debtor or cashbox data was changed.

The source/tests are committed to the feature branch. The intermediate preview build for commit f5a1556 failed on a missing comma between array entries; this was corrected in commit 81cd957. A final build could not be run because Vercel returned HTTP 402 with the daily deployment API limit exceeded (retry after 24 hours). Therefore the corrected branch's automated test result remains unverified; do not describe the croup code as build-passing until a fresh preview build completes.


## Final CI verification

The CI workflow now explicitly includes `tests/clinicalDoseResearchCandidates.test.mjs`. Its first run surfaced missing explicit duration-not-specified markers in existing antihistamine and neonatal paracetamol research candidates; those metadata-only omissions were corrected. The latest PR workflow run #327 (head commit f24893da36003d2b96d8155189c71d4d54e9ab63) completed successfully with 103 tests passed and 0 failed. Vite transformed 1,755 modules and built successfully in 2.75 seconds. This is GitHub Actions CI build verification, not a new Vercel Preview deployment. Vercel's daily deployment API limit had returned HTTP 402. CI also reports one critical-severity npm dependency audit finding and a non-blocking large-chunk warning; neither was silently ignored or auto-fixed in this clinical data batch.
