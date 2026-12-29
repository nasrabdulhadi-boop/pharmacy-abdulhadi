# Syrian Product Catalogue Formulation Audit — Batch 02

**Scope:** Read-only inspection of the isolated QA `public.products` catalogue. No product records were changed and no formulation was inserted into `clinical_formulations`.

**Critical interpretation rule:** The product catalogue's `strength` field often contains only a numerator (for example `120mg`) and omits the denominator (such as per 5 mL), final bottle volume, or reconstitution instructions. Such a string is not a clinically usable concentration. Every item below is a **catalogue lead only**, not a verified formulation.

## 1. Monocomponent oral-liquid catalogue leads

The counts below refer to product rows in the QA catalogue where `active_ingredient` exactly matched the named ingredient. They are not counts of verified formulations.

| Ingredient | Catalogue form | Raw strength text | Rows |
|---|---|---:|---:|
| Paracetamol | Syrup | 120 mg | 21 |
| Paracetamol | Syrup | 160 mg | 6 |
| Paracetamol | Syrup | 200 mg | 2 |
| Paracetamol | Syrup | 240 mg | 1 |
| Paracetamol | Suspension | 120 mg | 8 |
| Paracetamol | Suspension | 160 mg | 6 |
| Paracetamol | Suspension | 200 mg | 6 |
| Paracetamol | Suspension | 250 mg | 4 |
| Paracetamol | Oral drops | 100 mg | 17 |
| Paracetamol | Oral drops | 160 mg | 1 |
| Ibuprofen | Suspension | 100 mg | 20 |
| Ibuprofen | Suspension | 200 mg | 5 |
| Ibuprofen | Syrup | 100 mg | 4 |
| Ibuprofen | Oral drops | 40 mg | 5 |
| Cetirizine | Syrup | 5 mg | 6 |
| Cetirizine | Suspension | 5 mg | 1 |
| Loratadine | Syrup | 5 mg | 10 |
| Azithromycin | Dry syrup | 100 mg | 7 |
| Azithromycin | Dry syrup | 200 mg | 17 |
| Azithromycin | Suspension | 100 mg | 2 |
| Azithromycin | Suspension | 200 mg | 6 |

### Representative product names found (not pack-verified)

- Paracetamol: Proxy 120 (Asia), Hayamol 160 (Ibn Hayyan), BenUron 200 (Ibn Zahr), Razimol 100 drops (Ibn Zahr).
- Ibuprofen: Neofen 100 suspension (Ibn Hayyan), Asiaprofen 200 suspension (Asia), DiaFenMond 40 drops (Delta).
- Cetirizine: Cetirizine 5 syrup (Ibn Hayyan), Zetrizin 5 suspension (Fares).
- Loratadine: Lora 5 syrup (Ibn Hayyan).
- Azithromycin: Azithrocine 100 dry syrup (Alfa), Azithromycin 200 dry syrup (Ibn Hayyan), MacroMax 100 suspension (Barakat).

The product catalogue also contains many combination products that mention paracetamol or ibuprofen alongside other active ingredients. The exact-ingredient filter above deliberately excludes those combinations. Combination products require separate component-level identity and strength verification.

## 2. Cefuroxime and cefalexin catalogue leads from broader raw-string matching

Earlier read-only catalogue grouping by `active_ingredient ILIKE` found:
- Cefuroxime: dry-syrup rows with raw strengths 125 mg (15 rows) and 250 mg (16 rows); suspension 125 mg (3 rows) and 250 mg (1 row); coated tablets 125/250/500 mg; vials 250/750/1500 mg.
- Cefalexin: dry-syrup rows with raw strengths 125 mg (5 rows) and 250 mg (7 rows); suspension 250 mg (1 row); capsules 250/500 mg.

Because these are broad string matches, each raw ingredient string and product identity must be reconciled to the correct INN/salt before any formulation record is created. Injectable cefuroxime is a separate route and requires independent reconstitution, diluent compatibility, stability and administration review.

## 3. Data-quality flags observed

1. **Missing denominators:** Most raw strength values above do not specify `mg/5 mL`, `mg/mL`, or another denominator. Do not infer the denominator from a familiar brand or market convention.
2. **Pack volume is not concentration:** Catalogue values such as `120ml` or `160ml` may represent pack volume, not active concentration.
3. **Malformed/ambiguous strings:** Azithromycin examples include `200mg/15ml` and `200mg/30mg`. The latter is not a validly interpretable concentration without pack review; neither should be silently normalized.
4. **Dry powder:** Record the concentration after reconstitution only when the leaflet/pack explicitly states final volume and final concentration. Distinguish powder content from final suspension concentration.
5. **Combination medicines:** Do not create a monocomponent formulation from a product whose `active_ingredient` lists multiple substances.
6. **Dosage form normalization:** Values such as `syrup`, `susp`, `dry-syrup`, `dry-susp`, Arabic labels and shorthand must be reconciled to a controlled dosage-form vocabulary only after product verification.
7. **Strength vs pack size:** The product table has separate `strength` and other pack-related fields only in part; a catalogue strength field by itself does not establish a label concentration.

## 4. Verification evidence required for each formulation

Before creating a `clinical_formulations` row, obtain a clear photograph of the full front and composition panel or an official leaflet that confirms:
- exact INN and salt/form (e.g. cefuroxime axetil versus cefuroxime sodium);
- active amount and denominator (mg/5 mL, mg/mL, mg per tablet, mg per vial);
- final bottle volume after reconstitution and required water volume for dry powders;
- dosage form, route, manufacturer and market country;
- excipients relevant to neonates/children where applicable;
- label source, issue/revision date and provenance;
- for injectables: vial strength, diluent, reconstitution volume, compatibility, stability, route and infusion instructions.

The database verification status must remain `UNVERIFIED` until the evidence is reviewed. Do not calculate mL from the current raw catalogue strengths.

## 5. QA integrity

- This was a read-only query of `public.products`.
- QA product row count remained 18,242 at the time of the check.
- No product, barcode, stock, price or inventory row was updated.
- `clinical_formulations` remains empty; no commercial formulation was seeded.
- Production was not accessed or changed.
