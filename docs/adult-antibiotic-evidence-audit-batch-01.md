# Adult Antibiotic Research Evidence Audit — Batch 01

**Scope:** Four cefuroxime axetil tablet-label candidates for adolescents/adults aged 13 years and older, plus one adult azithromycin tablet-label candidate. These are label-derived research records, not Syrian empiric prescribing recommendations. All remain unreviewed and calculator-disabled.

## 1. Cefuroxime axetil — tablet regimens, age 13 years and older

Primary source:
- U.S. National Library of Medicine, DailyMed — Cefuroxime Axetil Tablets, label updated January 16, 2026:
  https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=48d96608-d3da-b512-e063-6294a90a07d5
- Exact sections: 1.1, 1.3, 1.5, 1.6; 2.2 Dosage Table 1; 2.5 Dosage in Patients with Impaired Renal Function; 4 Contraindications; 5.1–5.2 Warnings.

| Indication | Label dose | Duration |
|---|---:|---:|
| Mild-to-moderate pharyngitis/tonsillitis due to susceptible bacteria | 250 mg every 12 hours | 10 days |
| Mild-to-moderate acute bacterial maxillary sinusitis | 250 mg every 12 hours | 10 days |
| Uncomplicated skin/skin-structure infection | 250 or 500 mg every 12 hours | 10 days |
| Uncomplicated urinary tract infection | 250 mg every 12 hours | 7–10 days |

Important limits and cautions:
- The label covers susceptible bacterial infections; use culture and susceptibility when available and follow local antimicrobial guidance.
- These regimens do not establish that cefuroxime is first-line in Syria or in every listed syndrome.
- The sinusitis label notes that efficacy against beta-lactamase-producing *H. influenzae* or *M. catarrhalis* was not established in its clinical studies.
- Contraindicated in known serious hypersensitivity to cefuroxime or other beta-lactams. Clarify the nature and severity of prior penicillin/cephalosporin reactions.
- Renal adjustment is essential. For adults: CrCl ≥30 mL/min, no adjustment; CrCl 10 to <30, standard individual dose every 24 hours; CrCl <10 without hemodialysis, standard individual dose every 48 hours; hemodialysis, give one additional standard dose at the end of each dialysis. The standard q12h candidate is therefore not safe for automatic use when CrCl is <30; renal review is a hard gate.
- Acid-reducing drugs may lower bioavailability; probenecid increases exposure and is not recommended.
- Consider *C. difficile*-associated diarrhea if clinically significant diarrhea occurs during or after treatment.
- These candidates are tablet-only. Cefuroxime axetil tablets and oral suspension are not bioequivalent and must not be substituted mg-for-mg. Do not apply tablet candidates to suspension or injectable cefuroxime.

## 2. Azithromycin — adult acute bacterial sinusitis

Primary source:
- FDA, ZITHROMAX Prescribing Information, revised July 2026:
  https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/050710s054lbl.pdf
- Exact sections: 1.1 Indications in Adult Patients; 1.3 Limitations of Use; 1.4 Usage; 2.1 Recommended Dosage for Adult Patients; 4.1–4.2 Contraindications; 5.2–5.7 Warnings; 7.2 Warfarin.

Label regimen:
- 500 mg orally once daily for 3 days for adult acute bacterial sinusitis due to susceptible *H. influenzae*, *M. catarrhalis* or *S. pneumoniae*.

This is not a recommendation for routine empiric use in Syria. Local macrolide resistance and local antimicrobial guidance may make this regimen inappropriate. Use only where susceptibility and local guidance support it.

High-priority safety gates:
- Contraindicated in macrolide/ketolide hypersensitivity and prior azithromycin-associated cholestatic jaundice/hepatic dysfunction.
- QT prolongation/torsades risk: assess known QT prolongation, torsades history, congenital long-QT, bradyarrhythmia, uncompensated heart failure, hypokalemia/hypomagnesemia and concurrent QT-prolonging medicines (including class IA/III antiarrhythmics).
- Review hepatic injury, myasthenia gravis and warfarin (monitor PT/INR).
- Evaluate persistent or significant diarrhea for *C. difficile*.

## Database status and safeguards

- Five research candidates were inserted into isolated QA only: four cefuroxime axetil tablet regimens and one adult azithromycin tablet regimen.
- Each candidate has an explicit indication, age lower boundary, route, formulation scope, interval, dose cap and duration.
- Sources are stored as `UNREVIEWED`; ingredient and indication identities remain provisional.
- All five rules remain `RESEARCH_CANDIDATE`, `calculator_enabled=false`, and blocked by the publication gate.
- No Syrian formulation record was created or verified.
- No antibiotic candidate has been added to the legacy executable calculator rule set.
- Australian, U.S. and European label/guideline doses must not be treated as Syrian national protocols without local susceptibility and regulatory review.
