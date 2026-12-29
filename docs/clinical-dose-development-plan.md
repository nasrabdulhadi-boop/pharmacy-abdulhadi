# Clinical Center Development Plan and Stage Tracker

**Scope:** QA preview only. Never merge to `main`, change Production environment variables, or apply Production migrations as part of this plan.

## Stage gates

| Stage | Work | Exit criteria | Status |
|---|---|---|---|
| 1 | Isolated QA environment and safety baseline | Preview branch uses the isolated QA Supabase project; PR is unmerged; no Production migration or environment change | COMPLETE — QA URL verified; admin-session parity still needs browser verification |
| 2 | Existing code and schema audit | Document current rules, guide, database tables, source coverage and security gaps | COMPLETE — see data model document |
| 3 | Normalized clinical data model | Approved schema and constraints; source and approval lifecycle; RLS policy agreed and applied in QA | IN PROGRESS — normalized model documented; candidate-table RLS remediation applied and verified in QA |
| 4 | Antibiotic evidence batch | Research candidates per indication/age/route; exact citations; no activation without review | NOT STARTED |
| 5 | Other therapeutic classes | Same evidence and approval standard across the agreed class sequence | NOT STARTED |
| 6 | Syrian formulation catalogue | Verified local product forms/strengths linked to ingredient identities | NOT STARTED |
| 7 | Calculator and guide integration | Deterministic calculations, component-aware combinations, source display and safe fallback | NOT STARTED |
| 8 | Full QA and regression | Unit, integration, RLS, admin UI, all clinical tabs and existing system regression pass | NOT STARTED |
| 9 | Final handoff | Evidence-backed report, preview link, unresolved items and release recommendation | NOT STARTED |

## Stage 1 — completed checks

- The PR branch is `feature/pediatric-dose-finalization-preview-20261228`.
- PR #107 remains open and draft; it has not been merged.
- The Vercel Preview environment variable `VITE_SUPABASE_URL` is branch-specific and points to `https://vpjxdsprfcpqclnhbeoh.supabase.co`.
- The matching Supabase project is `pharmacy-clinical-qa-isolated`, ref `vpjxdsprfcpqclnhbeoh`. The separate project `eewjjzgwoaxhojnjvzgq` is not used by this branch-specific Preview URL.
- No Production database migration was run and no Production environment variable was changed.
- Admin-session parity has not yet been confirmed in an authenticated browser session.

## Stage 2 — completed findings

- QA product table contains 18,242 rows; 14,854 have a non-empty active ingredient; these contain 2,563 distinct raw ingredient strings.
- The ingredient master has 150 provisional candidates; zero are approved and zero are calculator-enabled.
- The calculator currently has 31 hard-coded rules for 6 drug IDs, with pediatric and adult populations.
- Clinical database objects currently consist of the candidate master table and a read-only ingredient catalogue view; there is no normalized relational dose-rule schema yet.
- The catalogue view has `security_invoker = true`.

## Stage 3 — normalized model and QA security

- The normalized model is documented in [clinical-dose-data-model-v1.md](./clinical-dose-data-model-v1.md).
- On the isolated QA project only, migration `secure_clinical_ingredient_master_read_only` was applied.
- Verified post-change state: RLS enabled; one SELECT policy for `authenticated`; authenticated table privilege is SELECT only; no direct anon grant; row count remains 150.
- The previous RLS-disabled finding for `clinical_ingredient_master` no longer appears in the current security issues output.
- Other project-wide security warnings remain, including SECURITY DEFINER function exposure and leaked-password protection. They were not changed because they are outside this table-specific remediation and may affect existing application behavior.
- The 150 candidates remain provisional, unapproved and calculator-disabled. No dose data was approved or activated.

## Remaining Stage 3 work

- Translate the normalized model into a migration-ready schema with RLS enabled on every new public table.
- Define constraints for dose-rule approval, source provenance, component-specific fixed combinations, and population/route boundaries.
- Keep clinical authoring behind a dedicated audited server-side path; do not restore client write grants.
- Verify that the existing ingredient search view remains readable under the new RLS policy from an authenticated client context.
- Do not claim authenticated admin UI parity until an authenticated browser session has been tested.

## Non-negotiable release controls

1. Research candidates never feed the dose engine.
2. Every active rule has an indication, population, route, dose basis, frequency, maximums, duration or explicit duration limitation, safety conditions, and exact source section.
3. Neonatal dosing is isolated from older pediatric dosing.
4. Fixed combinations preserve per-component strength and exposure caps.
5. The Syrian market is used to verify commercial formulation and pack strength, not to invent clinical regimens.
6. Existing sales, stock, purchase, debtor, cashbox and reporting data are outside the clinical schema migration scope.
7. No Production migration or merge without explicit owner approval.
