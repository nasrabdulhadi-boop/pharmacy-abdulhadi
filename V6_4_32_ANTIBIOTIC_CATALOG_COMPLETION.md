# Pharmacy Abdulhadi 6.4.32 — Antibiotic catalog completion pass

## Catalog scope
- 19 antibiotic class cards are now represented in the clinical class reference.
- 20 antibiotic subgroups (including glycylcyclines as a tetracycline-derived subgroup) contain linked medicines.
- 63 individual antibiotic monographs are currently reachable: 12 existing base monographs plus 51 supplemental monographs.
- All 63 medicine identifiers map to exactly one antibiotic subgroup; no duplicate or orphaned mappings were found in the repository-level static audit.

## Additional monographs in this pass
- Penicillins: cloxacillin, nafcillin.
- Cephalosporins/cephamycins: cefdinir, ceftaroline fosamil, cefoxitin, cefotetan.
- Carbapenems: ertapenem.
- Aminoglycosides: tobramycin, streptomycin.
- Macrolides: roxithromycin.
- Fluoroquinolones: norfloxacin.
- Nitroimidazoles: tinidazole.
- Oxazolidinones: tedizolid.
- Rifamycins: rifabutin.
- Polymyxins: polymyxin B.

## Clinical safety and design
- Monographs are organized by active ingredient and distinct pharmacological subgroup, not by brand.
- Dosage forms and routes remain distinct: oral, IV/IM, inhaled, ophthalmic and topical products are not treated as interchangeable.
- No class-wide dose was added to the calculator. Pediatric regimens are not inferred from adult regimens.
- High-risk/reserve agents retain prominent cautions: fluoroquinolone tendon/neuropathy/CNS effects; aminoglycoside renal/auditory toxicity; polymyxin dose-unit conversions; daptomycin is not for pneumonia; rifamycins require interaction review and rifampin is never monotherapy for active TB; chloramphenicol systemic use is highly restricted.
- Local Syrian product availability, label, susceptibility and national guidance must be checked before clinical use.

## Source framework
- WHO AWaRe 2025 classification: https://www.who.int/publications/i/item/B09489
- MSF Medical Guidelines — Rational use of antibacterials: https://medicalguidelines.msf.org/en/node/2433
- Merck Manual Professional — Fluoroquinolones: https://www.merckmanuals.com/professional/infectious-diseases/bacteria-and-antibacterial-medications/fluoroquinolones
- Official product labeling is linked from individual monographs through DailyMed or relevant product information sources.

## Verification and release boundary
- Static repository audit: 19 class cards, 63 antibiotic monographs, 63/63 mapped once, no duplicate class IDs, no duplicate profile IDs, no empty antibiotic class cards.
- Regression tests updated to cover all new subgroup links.
- Node test suite and Vite production build have not been executed; do not mark this release build-verified.
- No production deployment or Supabase/production database change was performed. Changes remain on the preview branch.
