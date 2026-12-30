# Pharmacy Abdulhadi V6.4.33 — Antibiotic catalog expansion

## Scope
- Continued work only on `feature/pediatric-dose-finalization-preview-20261228`; no production deployment or database changes.
- Expanded the antibiotic monograph catalog from 63 to 73 entries (12 base profiles + 61 supplemental profiles).
- Added Syrian-market-referenced active-ingredient profiles: cefadroxil, cephradine, cefprozil, cefpirome, gatifloxacin, sparfloxacin, cefoperazone/sulbactam, ceftriaxone/sulbactam, lincomycin and spiramycin.
- Added component-level ingredient arrays for the two cephalosporin/beta-lactamase-inhibitor combinations. Their dose notes explicitly prohibit automated regimen assumptions when the product ratio is not verified.
- Extended cephalosporin, fluoroquinolone, lincosamide and macrolide subgroup navigation.
- Corrected English class labels for fluoroquinolones and lincosamides.
- Updated stale regression expectations for norfloxacin, rifabutin and polymyxin B.
- Added assertions for new profile metadata, combination ingredients, route/formulation cautions and independent active-ingredient navigation.
- Changed generic source labels to accurately reflect that records may cite either drug-label references or Syrian manufacturer product catalogs.

## Static audit
- 21 antibiotic subgroups.
- 19 antibiotic class cards.
- 73 antibiotic monographs.
- 73/73 profiles mapped exactly once.
- No duplicate profile IDs, duplicate subgroup mappings, missing mappings or orphan mappings found by static source inspection.

## Validation limits
- Automated Node tests and Vite production build have not been executed in this session; the branch currently has no GitHub Actions run attached to the latest commit.
- Syrian manufacturer catalog presence is evidence of catalog listing, not proof of current registration, stock availability, or all market concentrations.
- No pediatric or adult dose rules were added or modified. Combination products with unverified component ratios must not be used for automated dose calculation.
- This work remains preview-branch-only. No production deployment, Supabase migration, or production-data mutation was performed.
