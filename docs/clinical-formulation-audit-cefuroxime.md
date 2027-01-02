# Syrian Market Formulation Audit — Cefuroxime Family

**Environment:** isolated QA only.  
**Status:** catalogue-derived candidates; none is package-label verified or enabled for dose conversion.

## Source inspected

Read-only inspection of `public.products` in QA project `pharmacy-clinical-qa-isolated` found product rows whose `active_ingredient` or name identifies cefuroxime. This is an existing catalogue snapshot, not an authoritative Syrian regulatory register and not proof that every listed product is currently marketed.

## Catalogue observations

| Catalogue dosage form | Recorded strengths | Manufacturer examples | Verification status |
|---|---|---|---|
| Dry syrup / suspension | 125 mg, 250 mg; one row explicitly records 250 mg/5 mL | Diamond, Ibn Hayyan, Asia, Bahri, Saad, Shifa, Masoud, Medico | UNVERIFIED — confirm denominator and reconstitution label for each product |
| Tablets / coated tablets | 125 mg, 250 mg, 500 mg | Tamico, Delta, Diamond, Medico, Bahri, Saad, Shifa, Asia, Obari, Ibn Hayyan | UNVERIFIED — verify active moiety, tablet strength and label |
| Injection vials | 250 mg, 750 mg, 1500 mg | Delta, Ibn Hayyan, Asia, Alpha, Saad, Shifa | UNVERIFIED — verify vial salt/equivalence, route and reconstitution instructions |

One exact catalogue entry is recorded as **ZEDNAD-250 dry syrup**, Diamond, with active ingredient text `cefuroxime 250mg / 5ml`. This remains a catalogue statement, not a substitute for a readable carton/bottle label or regulatory record.

## Clinical/formulation safety constraints

- The DailyMed cefuroxime axetil label lists suspension strengths of 125 mg/5 mL and 250 mg/5 mL, but this US label does not prove that every Syrian brand has the same concentration.
- The same label explicitly states that cefuroxime axetil tablets and oral suspension are not bioequivalent and are not substitutable milligram-for-milligram.
- Do not infer the denominator for a catalogue item that only says 125 mg or 250 mg.
- Do not merge oral suspension, tablet and injectable vial formulations into one conversion rule.
- The injectable vial requires a separate parenteral reference, diluent compatibility, route and reconstitution review. No oral dose rule can be reused for it.
- Renal impairment is a hard review/block condition until an approved age- and formulation-specific adjustment reference exists.
- Keep the INN identity and salt/ester form explicit. The product label describes cefuroxime as cefuroxime axetil; identity mapping must be verified before linking these catalogue rows to the canonical ingredient.

## Required evidence before promotion

For every manufacturer/product candidate:
1. Clear front and back pack images or a verified local package insert.
2. Exact active ingredient name and salt/ester equivalence.
3. Concentration numerator and denominator after reconstitution (for liquids).
4. Final bottle volume and reconstitution instructions.
5. Dosage form, route, manufacturer and country/market.
6. Label revision or source date and reviewer.
7. For injectable forms, diluent, final concentration, stability and compatibility source.

Until these checks are complete, keep all records as `UNVERIFIED`; do not insert them into an enabled calculator formulation mapping.
