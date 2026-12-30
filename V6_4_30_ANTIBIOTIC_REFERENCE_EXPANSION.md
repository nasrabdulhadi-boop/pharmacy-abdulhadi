# Pharmacy Abdulhadi 6.4.30 — Antibiotic reference expansion

## Included
- Added individual, bilingual reference monographs for meropenem and imipenem/cilastatin under carbapenems.
- Added a gentamicin monograph under aminoglycosides, including renal, auditory and vestibular safety monitoring.
- Added a vancomycin monograph under glycopeptides, distinguishing IV systemic therapy from oral use and highlighting infusion and renal precautions.
- Connected all four new profiles to their pharmacological subgroup navigation.
- Added regression coverage for carbapenem, aminoglycoside and glycopeptide navigation.
- Kept dosing notes descriptive and indication-specific; no class-level regimen was promoted into the dose calculator.

## Clinical source basis
- DailyMed meropenem prescribing information: https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=12714f80-d6e5-4453-b66c-62f57c16ddfc
- DailyMed imipenem/cilastatin prescribing information: https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6ab0ca9e-9a79-4cab-9f09-470eda06952e
- DailyMed gentamicin injection labeling: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1c5514c2-40ef-4817-8f43-edb3ea3c34b5
- DailyMed vancomycin injection labeling: https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=99e523d8-9bde-43cb-8434-497015e5dcbd

## Safety boundary
- No pediatric dosing rules, dose-calculator logic, Supabase tables/data, production settings or production deployment were changed.
- Pediatric notes preserve label age boundaries and direct neonatal dosing to dedicated references; they are not calculator rules.
- These are reference monographs, not prescribing instructions; verify local Syrian product labeling and current institutional guidance.

## Verification status
- Changes are committed to the preview branch only.
- Automated tests and Vite build have not yet been executed in this environment.
- No Vercel deployment was attempted as requested.
