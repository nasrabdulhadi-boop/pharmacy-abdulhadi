# Pharmacy Abdulhadi 6.4.29 — Clinical reference navigation

## Included
- Added pharmacy brand mark to the clinical center header using the existing public logo asset.
- Connected medicines listed inside pharmacological class profiles to their individual drug monographs.
- Added class-to-medicine mapping for penicillins, cephalosporins, macrolides, tetracyclines (including glycylcyclines), sulfonamides/folate antagonists, nitroimidazoles, lincosamides, nitrofurans and oxazolidinones.
- Added navigation links for the existing paracetamol and NSAID monographs, with selective COX-2 inhibitors separated from non-selective NSAIDs.
- Added sourced class references for SSRIs, SNRIs, TCAs, MAOIs and atypical antidepressants; linked the existing SSRI/SNRI medicine profiles.
- Added regression tests for antibiotic profile coverage, duplicate mappings, antidepressant links and class-list rendering when generation notes are plain text.
- Corrected the tigecycline test classification: tigecycline is grouped under glycylcyclines, not conventional tetracyclines.

## Safety boundary
- No dosing rules, clinical dose calculations, database tables, Supabase data or production settings were changed.
- Group-level dosing notes remain reference-only and do not activate calculator rules.
- Empty classes remain explicitly unlinked until an individual, reviewed medicine profile exists.

## Verification
- Source changes and test coverage committed to the preview branch.
- A fresh Vercel deployment could not be started because the team exceeded the free daily deployment API limit; retry is available after the 24-hour reset.
- Therefore, this release is not marked build-verified.
