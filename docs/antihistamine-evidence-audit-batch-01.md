# Antihistamine Research Evidence Audit — Batch 01

**Scope:** QA research candidates for allergic rhinitis and urticaria only. These are not emergency allergy/anaphylaxis regimens and none is enabled in the calculator.

**Status at 2026-12-29:** Six dose bands have been seeded in isolated QA: three cetirizine bands and three loratadine bands. All remain `RESEARCH_CANDIDATE`, calculator-disabled, with unreviewed sources and provisional identities.

## 1. Cetirizine — scored 10 mg tablet only

Source: electronic Medicines Compendium, *Cetirizine hydrochloride 10 mg film-coated tablets — SmPC*:
https://www.medicines.org.uk/emc/medicine/24890/spc

The referenced tablet contains 10 mg cetirizine and has a score line allowing equal half-tablets. The tablet formulation is not recommended below 6 years because it does not permit the required dose adjustment; a pediatric liquid requires its own separate, verified concentration and regimen.

| Population | Age boundary | Dose | Maximum |
|---|---|---|---|
| Children | 6 years through 12 years inclusive | 5 mg (half tablet) twice daily | 10 mg/day |
| Adolescents | Strictly over 12 years to under 18 years | 10 mg once daily | 10 mg/day |
| Adults | 18 years and over | 10 mg once daily with normal renal function | 10 mg/day |

Key safety conditions from the SmPC:
- Renal impairment: dosing interval/dose must be adjusted according to renal function. Adult table: eGFR 30–<60 → 5 mg once daily; eGFR 15–<30 → 5 mg every 2 days; eGFR <15 with dialysis → contraindicated. Pediatric renal impairment requires individualized adjustment by renal clearance, age and weight. The standard dose candidates are therefore blocked for renal review, not auto-adjusted.
- Contraindicated in end-stage renal disease and hypersensitivity to cetirizine, hydroxyzine or piperazine derivatives.
- Use caution with seizure predisposition and urinary-retention risk.
- Antihistamines inhibit skin allergy testing; the SmPC requires a 3-day washout before testing.
- May cause somnolence; caution with alcohol/CNS depressants and driving if drowsy.
- Tablet contains lactose; assess relevant hereditary intolerance.
- Pregnancy and breastfeeding require individual risk assessment.

Exact source sections: 4.1 indications; 4.2 posology and renal adjustment; 4.3 contraindications; 4.4 warnings; 4.6 pregnancy/lactation; 4.7 driving; 6.1 excipients.

## 2. Loratadine — scored 10 mg tablet only

Source: Dutch Medicines Evaluation Board-approved package leaflet, *Loratadine SAM 10 mg tablets* (leaflet last approved May 2026):
https://db.cbg-meb.nl/bijsluiters/h131556.pdf

The referenced product is a 10 mg scored tablet. The half-tablet gives 5 mg. These candidates do not describe a syrup or other liquid formulation.

| Population | Age and weight boundary | Dose | Maximum |
|---|---|---|---|
| Children | 2–12 years inclusive and weight strictly below 30 kg | 5 mg (half tablet) once daily | 5 mg/day |
| Children | 2–12 years inclusive and weight strictly above 30 kg | 10 mg once daily | 10 mg/day |
| Older children/adults | Strictly over 12 years | 10 mg once daily | 10 mg/day |

Boundary handling:
- The leaflet uses “less than 30 kg” for 5 mg and “more than 30 kg” for 10 mg. Exactly 30 kg is not assigned by these two bands. The QA model intentionally leaves that exact value without an automatic dose; confirm the local product leaflet or obtain clinician review rather than guessing.
- To avoid overlapping the 2–12-year weight-banded table with the “12 years and over” adult table, the normalized candidate uses the weight-banded pediatric rules through age 12 inclusive and the 10 mg rule only strictly over 12 years.
- The 10 mg tablet is not suitable below age 2.
- Severe hepatic impairment: the referenced leaflet recommends 10 mg every other day; standard once-daily candidates require review in this setting.
- The leaflet advises avoiding use during pregnancy and breastfeeding, stopping at least 2 days before skin allergy testing, and consulting a clinician if symptoms persist beyond 14 days.

Exact source sections: leaflet section 1 indications; section 2 precautions, pregnancy/breastfeeding and skin testing; section 3 dosage, severe hepatic impairment and duration of use.

## Clinical scope and non-applicability

- These are label-derived tablet regimens, not proof of Syrian registration or Syrian product availability.
- Do not apply tablet doses to syrup or oral solution without a separate verified formulation record.
- Neither cetirizine nor loratadine is a substitute for emergency management of anaphylaxis or acute severe allergic reactions.
- Cetirizine's renal adjustment bands are not encoded as active dosing rules; the standard candidates require renal review.
- Loratadine's exact 30 kg boundary is deliberately unresolved in the model pending product-specific verification.
- All six rules and their sources remain unreviewed and calculator-disabled.
