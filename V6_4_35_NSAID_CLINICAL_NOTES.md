# V6.4.35 – NSAID Clinical Notes

## Scope
Adds a dedicated bilingual pharmacist-facing clinical-notes section to each of the 22 NSAID profiles, including ibuprofen.

## Coverage
- 22 active-ingredient profiles have Arabic and English clinical notes.
- Notes cover medicine-specific counselling, key risk distinctions, route/formulation cautions, interaction prompts and stop/seek-review symptoms.
- Explicit high-risk distinctions include:
  - Ketorolac: short-term acute pain only; total duration no more than 5 days under US labeling, including route transition.
  - Aspirin: separate antiplatelet use from analgesic/anti-inflammatory use; avoid in children/adolescents with viral illness because of Reye syndrome risk.
  - Nimesulide: hepatotoxicity and local regulatory restrictions must be checked.
  - Parecoxib: injectable prodrug; not an oral substitute for other coxibs.
  - Etoricoxib/celecoxib: COX-2 cardiovascular and blood-pressure cautions.
  - Ibuprofen/naproxen/diclofenac/indomethacin/meloxicam: distinct counselling notes rather than generic class text.

## Safety boundaries
- No dosing rules, dose calculator logic, database tables, Supabase data or production environment were changed.
- Notes are counselling/safety prompts, not standalone prescribing instructions.
- Local product labeling and current Syrian regulatory status must be checked where availability or restrictions vary.

## Validation
- Added automated assertions for bilingual note coverage across all 22 NSAID profiles and key high-risk notes.
- Automated tests and production build have not yet been executed in this environment; passing status is not claimed.
- Changes are confined to branch `feature/pediatric-dose-finalization-preview-20261228`; no production deployment was performed.
