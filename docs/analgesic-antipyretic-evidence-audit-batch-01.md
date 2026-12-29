# Analgesic and Antipyretic Research Evidence Audit — Batch 01

**Scope:** QA research candidates only. This is not a prescribing protocol and none of these records is enabled in the calculator.

**Status at 2026-12-29:** Three research candidates have been added to the normalized QA database: pediatric paracetamol from 1 month, term-neonate paracetamol, and pediatric ibuprofen over 3 months and over 5 kg. All remain `RESEARCH_CANDIDATE`, calculator-disabled, with unreviewed sources and provisional ingredient/indication identities.

## 1. Paracetamol oral — mild pain and fever, 1 month to under 18 years

- Dose range: 10–15 mg/kg/dose orally as needed.
- Maximum frequency: 4 doses per 24 hours.
- Daily maximum: 60 mg/kg/day and no more than 4 g/day.
- Age: 1 month inclusive to 18 years exclusive in the pediatric candidate.
- NHS advises professional review if treatment is needed for more than 3 days.
- Check every concurrent product for paracetamol/acetaminophen to prevent duplicate exposure.
- Review carefully in hepatic impairment, malnutrition, dehydration or conditions associated with reduced glutathione.

Primary source:
- Kinderformularium — Paracetamol: https://kinderformularium.nl/geneesmiddel/21/paracetamol/
- Exact section: Doseringen — mild-to-moderate pain; fever — oral — 1 month to 18 years.

Secondary duration/safety reference:
- NHS — Paracetamol for children: https://www.nhs.uk/medicines/paracetamol-for-children/
- Exact section: How to give paracetamol; maximum duration and dosing frequency.

## 2. Paracetamol oral — term neonate only

- Dose range: 10–15 mg/kg/dose orally as needed.
- Maximum frequency: 3 doses per 24 hours.
- Daily maximum: 45 mg/kg/day.
- Age: birth inclusive to under 1 month.
- Premature neonates are explicitly outside this candidate and require a separate gestational/postmenstrual-age regimen.
- Some liquid formulations contain excipients (including propylene glycol or benzyl alcohol) that may be unsuitable for neonates. Do not convert a dose to mL until the exact product, concentration and excipients have been verified.
- Neonatal use requires clinician assessment and oversight.

Source:
- Kinderformularium — Paracetamol: https://kinderformularium.nl/geneesmiddel/21/paracetamol/
- Exact section: Doseringen — mild-to-moderate pain; fever — oral — term neonate; formulation/excipient notes.

Important distinction:
- This candidate uses the mild-pain/fever neonatal regimen. It does not represent premature-neonate dosing or the separate high-acuity IV regimen.
- The RCH acute-pain guideline describes a distinct severe-pain pathway for older children, including a temporarily higher daily maximum under clinical supervision. That higher regimen is not imported into this routine mild-pain/fever candidate and must never be merged into it.

## 3. Ibuprofen oral — children over 3 months and over 5 kg

- Candidate dose range: 5–10 mg/kg/dose orally every 6–8 hours as needed; the RCH acute-pain table lists 10 mg/kg/dose.
- Candidate maximum frequency: 3 doses per day, with the daily cap enforced independently.
- Daily maximum: 30 mg/kg/day.
- Single-dose cap: 400 mg; absolute daily cap: 2.4 g/day.
- Age lower boundary is strictly greater than 3 months; weight lower boundary is strictly greater than 5 kg.
- Give with food and ensure adequate hydration.
- Reassess if treatment is needed beyond 48 hours.
- Review/avoid in dehydration, renal impairment, active GI ulcer/bleeding, anticoagulant use, NSAID hypersensitivity and chickenpox.
- Evidence is limited in infants under 6 months; require clinician assessment in this age group.

Sources:
- Royal Children's Hospital Melbourne — Acute pain management: https://www.rch.org.au/clinicalguide/guideline_index/Analgesia_and_sedation/
  - Exact section: Systemic analgesia — Ibuprofen.
- IWK Health — Pediatric Drug Dosing Guidelines: Ibuprofen: https://www.dir.iwk.nshealth.ca/Home/DDGDetails/1a660526-aa83-e911-80f2-005056b200d2?PatientPopulation=Ped
  - Exact section: Analgesic/Antipyretic — infants over 3 months and greater than 5 kg; limited data under 6 months; ensure adequate hydration.
- RCH Kids Info — Pain-relief medicine for children: https://www.rch.org.au/kidsinfo/fact_sheets/Pain_relief_for_children/
  - Exact section: home care and advice to seek review if pain relief is needed for more than 48 hours.

## Data and approval controls

- These candidates are for symptomatic relief only; they do not treat the underlying cause of fever or pain.
- Paracetamol oral pediatric and term-neonate rules are separate records with separate age limits and daily maxima.
- The neonatal rule is term-only and blocks premature-neonate use.
- Ibuprofen uses both an age and a strict weight threshold; the database stores inclusive/exclusive flags for each.
- All source records remain `UNREVIEWED`; none is marked current.
- All rules remain `RESEARCH_CANDIDATE` and `calculator_enabled=false`.
- No dose has been added to the legacy calculator rule set.
- No Syrian commercial formulation has been verified or inserted into `clinical_formulations`.
- Do not calculate mL from a product until its exact Syrian label concentration and excipient composition are verified.
