# Pharmacy Abdulhadi 6.4.31 — Antibiotic families expansion

## Expanded individual medicine monographs
Added bilingual, active-ingredient-focused monographs and subgroup links for:
- Fluoroquinolones: ciprofloxacin, levofloxacin, moxifloxacin and ofloxacin.
- Aminoglycosides: amikacin (alongside gentamicin).
- Glycopeptides: teicoplanin (alongside vancomycin).
- Rifamycins: rifampin and rifaximin, with their distinct systemic/TB versus intestinal roles.
- Monobactams: aztreonam.
- Polymyxins: colistin/colistimethate sodium.
- Lipopeptides: daptomycin.
- Phosphonic acid derivatives: fosfomycin.
- Amphenicols: chloramphenicol.

## Pharmacology class reference expansion
Added full bilingual class records for rifamycins, monobactams, polymyxins, lipopeptides, phosphonic acid derivatives and amphenicols. Completed the previously unlinked fluoroquinolone class by connecting it to individual profiles. Existing class definitions were preserved and the duplicate fluoroquinolone class record introduced during editing was removed.

## Safety and clinical boundaries
- No class-wide dosing was added to the dose calculator.
- No pediatric dosing rules or calculator logic were changed.
- Special warnings are explicit: fluoroquinolone tendon/neuropathy/CNS risks; aminoglycoside renal and auditory toxicity; colistin unit-conversion hazards; daptomycin is not for pneumonia; rifampin must not be used alone for active TB; chloramphenicol systemic use is highly restricted.
- Distinct dosage forms remain separate (e.g. oral vs IV fosfomycin, oral vs IV/inhaled colistimethate, systemic vs topical chloramphenicol).
- Use remains subject to local Syrian product availability, local resistance patterns and current national/hospital guidance.

## Source framework
- WHO AWaRe 2025 classification: https://www.who.int/publications/i/item/B09489
- MSF Medical Guidelines — Rational use of antibacterials: https://medicalguidelines.msf.org/en/node/2433
- Merck Manual Professional — Fluoroquinolones: https://www.merckmanuals.com/professional/infectious-diseases/bacteria-and-antibacterial-medications/fluoroquinolones
- Official product labeling references are linked in each individual monograph via DailyMed search or product label.

## Verification
- Static repository review confirms each currently listed antibiotic medicine ID is linked to exactly one antibiotic subgroup.
- Regression tests were expanded to cover the added families and ensure every antibiotic class card has linked medicine profiles and unique identifiers.
- Automated Node tests and Vite production build have not yet been executed in this environment.
- No Vercel deployment was performed. Changes remain on the preview branch only.
