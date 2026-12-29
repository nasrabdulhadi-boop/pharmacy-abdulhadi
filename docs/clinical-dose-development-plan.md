# Clinical Center Development Plan and Stage Tracker

**Scope:** QA preview only. Never merge to `main`, change Production environment variables, or apply Production migrations as part of this plan.

## Stage gates

| Stage | Work | Exit criteria | Status |
|---|---|---|---|
| 1 | Isolated QA environment and safety baseline | Preview branch uses the isolated QA Supabase project; PR is unmerged; no Production migration or environment change | COMPLETE — QA URL verified; admin-session parity still needs browser verification |
| 2 | Existing code and schema audit | Document current rules, guide, database tables, source coverage and security gaps | COMPLETE — see data model document |
| 3 | Normalized clinical data model | Approved schema and constraints; source and approval lifecycle; RLS policy agreed | IN PROGRESS — design documented; database security approval is a gate |
| 4 | Antibiotic evidence batch | Research candidates per indication/age/route; exact citations; no activation without review | NOT STARTED |
| 5 | Other therapeutic classes | Same evidence and approval standard across the agreed class sequence | NOT STARTED |
| 6 | Syrian formulation catalogue | Verified local product forms/strengths linked to ingredient identities | NOT STARTED |
| 7 | Calculator and guide integration | Deterministic calculations, component-aware combinations, source display and safe fallback | NOT STARTED |
| 8 | Full QA and regression | Unit, integration, RLS, admin UI, all clinical tabs and existing system regression pass | NOT STARTED |
| 9 | Final handoff | Evidence-backed report, preview link, unresolved items and release recommendation | NOT STARTED |

## Stage 1 — completed checks

- The PR branch is `feature/pediatric-dose-finalization-preview-20261228`.
- PR #107 remains open and draft; it has not been merged.
- The latest branch deployment was READY for commit `68583f83cac0f2832a8aa459121d1b2454cf1705`.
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

### Security gate requiring owner decision

The QA table `public.clinical_ingredient_master` has RLS disabled. Direct checks found no anon SELECT/INSERT privileges, but the `authenticated` role currently has SELECT, INSERT, UPDATE and DELETE privileges. Supabase Security Advisor reports this as an ERROR.

Recommended policy: authenticated clients may read the provisional catalogue; no client role may write to it. Do not execute remediation until the owner approves this policy. The proposed SQL and policy rationale must be presented before execution.

## Stage 3 — design artifact

See [clinical-dose-data-model-v1.md](./clinical-dose-data-model-v1.md) for the normalized entities, source provenance, approval lifecycle, safety constraints, RLS requirements and rollout order.

## Non-negotiable release controls

1. Research candidates never feed the dose engine.
2. Every active rule has an indication, population, route, dose basis, frequency, maximums, duration or explicit duration limitation, safety conditions, and exact source section.
3. Neonatal dosing is isolated from older pediatric dosing.
4. Fixed combinations preserve per-component strength and exposure caps.
5. The Syrian market is used to verify commercial formulation and pack strength, not to invent clinical regimens.
6. Existing sales, stock, purchase, debtor, cashbox and reporting data are outside the clinical schema migration scope.
7. No Production migration or merge without explicit owner approval.
