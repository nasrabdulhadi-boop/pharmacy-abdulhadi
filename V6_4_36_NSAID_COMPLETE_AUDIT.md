# V6.4.36 – Complete NSAID Reference Audit

## Scope
Completed a structural, data-coverage, UI and regression audit of the NSAID reference expansion and the adjacent clinical drug guide navigation.

## Findings corrected
- Added the previously missing dedicated mefenamic-acid clinical note; removed a duplicate object key.
- Verified all 16 supplemental NSAID profiles and all 22 NSAID profiles including ibuprofen have bilingual clinical notes.
- Added bilingual interaction prompts for all 22 NSAIDs.
- Fixed anti-inflammatory subgroup resolution so direct subgroup selection and both main class cards return their medicines.
- Added an NSAID filter to the clinical drug guide in the supported UI locales; the clinical-notes section renders only when a profile has notes, and empty interaction sections are hidden.
- Fixed malformed separators in the expanded clinical class and medicine arrays, plus a literal escaped newline in the drug-guide JSX.
- Updated stale regression expectations to reflect the expanded medicine catalogue and added coverage checks for the NSAID notes and interactions.
- Clarified ketorolac pediatric labeling and EU-specific nimesulide restrictions without generalizing jurisdiction-specific rules to Syria.

## Coverage
- NSAID profiles: 22.
- Dedicated clinical-note profiles: 22/22, Arabic and English.
- NSAID interaction profiles: 22/22, Arabic and English.
- NSAID class navigation: 22 medicines uniquely reachable across nonselective and COX-2-selective cards.
- Antibiotic monographs: 73, with bilingual agent-specific dose notes and source records.
- Total clinical medicine profiles: 102.

## Validation
- GitHub Actions full regression suite: passed (run #522).
- Vite production asset build: passed (run #522).
- Dependency installation: passed.
- No production deployment, Supabase mutation, dose-rule modification or production-data change was performed.
- All changes remain on `feature/pediatric-dose-finalization-preview-20261228`.

## Clinical boundaries
These notes are pharmacist-facing safety prompts, not prescriptions or dosing rules. Local product labeling and current Syrian authorization must be checked where restrictions differ by jurisdiction. No pediatric or adult dose-calculator rules were changed.
