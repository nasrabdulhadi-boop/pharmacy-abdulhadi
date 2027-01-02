# V6.4.37 – Antidepressant reference expansion and dependency security

Date: 2027-01-01

## Scope
- Added 10 active-ingredient monographs: amitriptyline, nortriptyline, imipramine, clomipramine, phenelzine, tranylcypromine, bupropion, mirtazapine, trazodone and vortioxetine.
- Completed TCA, MAOI and atypical antidepressant subgroup mappings; all 16 antidepressant profiles are reachable through their pharmacologic subgroup.
- Added bilingual agent-specific clinical notes and curated interaction warnings for all 16 antidepressants.
- Kept antidepressant entries reference-only. No numeric dosing rules, calculator eligibility, or pediatric dosing rules were added or changed.
- Updated the Vite lockfile from 7.3.7 to 7.3.8 to resolve the critical network-exposed development-server RCE advisory GHSA-p4f5-76q4-ffq7.

## Safety boundaries
- MAOI food/drug restrictions and washout periods remain product-specific; no generic switching schedule is encoded.
- TCA overdose/cardiac toxicity, bupropion seizure risk, trazodone priapism/QT risk, and antidepressant suicidality/mania monitoring are highlighted.
- DailyMed labels are reference sources, not proof of Syrian marketing authorization or local product availability.

## Validation
- Baseline branch: 192/192 tests passed and Vite build passed.
- After the Vite security update: 192/192 tests passed, Vite build passed, and npm audit reported 0 vulnerabilities.
- The new antidepressant expansion tests are included in this commit and must pass in CI before preview deployment.
- No Supabase project, production data, production environment variables, or dose-calculator rules were modified.
