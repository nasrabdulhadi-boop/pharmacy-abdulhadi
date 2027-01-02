# V6.4.38 – Drug guide navigation repair and verified subgroup expansion

Date: 2027-01-01

## Root-cause repair
- The three therapeutic categories (antibiotics, NSAIDs and antidepressants) previously displayed subgroup counts from the taxonomy but filtered profiles against stale, abbreviated `terms` arrays. This caused valid subgroup cards to show zero or partial medicines.
- The index now resolves profile IDs from the canonical subgroup taxonomy, de-duplicates IDs, and only displays counts for existing individual profiles.
- Selecting a subgroup opens a dedicated nested page with its own heading, description, exact medicine count and a back-to-subgroups action. Medicines are no longer appended below the subgroup cards.
- The class-reference screen now displays its complete linked medicine list immediately below the safety notice, before mechanism and other explanatory sections, with the exact number of linked profiles.

## Coverage after expansion
- Antibiotics: 86 profiles across 21 subgroups. Every subgroup ID resolves to a profile; all 86 are unique and linked once.
- NSAIDs: 26 profiles across 7 subgroups. This includes 25 profiles categorized as anti-inflammatory plus ibuprofen, which remains categorized as an antipyretic in the main guide but is cross-listed correctly in the NSAID propionic-acid subgroup.
- Antidepressants: 22 profiles across 5 subgroups. All 22 resolve and are linked once.
- Total clinical drug profiles: 135.

## Newly added since 6.4.37
- Antibiotics: neomycin, dalbavancin, oritavancin, cefiderocol, ceftolozane/tazobactam, meropenem/vaborbactam, omadacycline, eravacycline, secnidazole, netilmicin, delafloxacin, rifapentine and sulfadiazine.
- NSAIDs: fenoprofen, oxaprozin, tolmetin and diflunisal.
- Antidepressants: citalopram, fluvoxamine, desvenlafaxine, milnacipran, doxepin and vilazodone.
- Added bilingual safety/clinical notes and interaction warnings for the new monographs where clinically relevant, with source links to current official labels or product information.

## Clinical and data-safety boundaries
- No pediatric or adult calculator rules, dose formulas, dose-rule mappings, or existing dose values were modified or enabled.
- Entries with indication-specific or formulation-specific regimens remain reference-only; no universal dose was invented.
- Rifapentine is explicitly marked as a TB combination-regimen drug and not for monotherapy in active TB.
- Milnacipran is identified as an SNRI pharmacologically, while its cited US label indication is fibromyalgia rather than depression; local authorization must be checked.
- Netilmicin uses manufacturer product information; local product labeling and renal/auditory monitoring are essential.
- No Supabase project, pharmacy operational data, production environment variables or production deployment was modified.

## Validation
- 203 automated tests passed; 0 failed.
- Vite production build passed.
- `npm audit`: 0 vulnerabilities.
- Group/profile reconciliation: antibiotics 86/86, NSAID subgroup entries 26/26, antidepressants 22/22; no missing IDs, duplicate subgroup assignments or unlinked profiles in the three target categories.
- Visual/admin-session smoke testing is still required after the preview deployment becomes READY.
