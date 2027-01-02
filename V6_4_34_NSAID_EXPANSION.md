# Pharmacy Abdulhadi V6.4.34 — NSAID expansion

## Antibiotic catalog closeout
- The antibiotic expansion phase is closed for this iteration at 73 monographs across 21 subgroups and 19 class cards.
- This is a structural/catalog closeout, not a declaration of complete clinical validation of every antibiotic or Syrian-market product.
- No antibiotic dosing rules were changed.

## NSAID expansion
- Added a dedicated `clinicalNSAIDSupplement.js` module with 16 individual monographs:
  ketoprofen, ketorolac, aspirin, piroxicam, tenoxicam, lornoxicam, mefenamic acid,
  etodolac, sulindac, nabumetone, nimesulide, flurbiprofen, etoricoxib, parecoxib,
  dexketoprofen and aceclofenac.
- Organized non-selective NSAIDs by chemical families: propionic acids, acetic acids,
  oxicams, fenamates, salicylates and other traditional NSAIDs.
- Expanded the COX-2 selective subgroup to celecoxib, etoricoxib and injectable parecoxib.
- Updated the main class-card summaries and navigation mapping.
- Kept topical/systemic and oral/injectable formulation cautions explicit.
- Added special cautions for ketorolac short-duration use, aspirin antiplatelet versus analgesic dosing,
  nimesulide regulatory/hepatic restrictions, and parecoxib as a hospital injectable prodrug.
- No new dosing calculator rules were added; all added profiles use indication/formulation-specific dose notes.

## Static audit
- 16 new NSAID monographs.
- 22 NSAID profiles reachable through the two main NSAID class cards, including existing ibuprofen and celecoxib profiles.
- 19 non-selective NSAID class members and 3 COX-2 subgroup members.
- Subgroup coverage and test assertions updated; static source inspection should be repeated after any subsequent catalog changes.

## Validation limits
- Automated Node tests and Vite build have not been executed in this session.
- The previous Vercel build-rate-limit restriction remains unresolved; no successful deployment is claimed.
- Market presence and regulatory status must be checked against current Syrian registration and actual product packaging before product-specific dispensing or dose configuration.
- No production deployment, Supabase migration, or production-data mutation was performed.
