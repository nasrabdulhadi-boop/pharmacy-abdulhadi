# V6.4.16 — Per-item purchase discount and original cost separation

## Scope
- Keeps each purchase line's entered gross purchase price unchanged.
- Supports a fixed discount amount or a percentage discount per item.
- Stores discount type, value, normalized percentage, and total discount amount separately.
- Calculates inventory batch and purchase-item cost from the net price after the item discount and any invoice-wide discount.
- Preserves the existing bonus-unit allocation, supplier invoice totals, payments, supplier advances, and currency snapshots.

## Currency handling
- SYP invoices: `purchase_items.purchase_price` remains the original SYP unit price; `purchase_price_syp` and batch cost represent the net inventory cost.
- USD invoices: `purchase_items.purchase_price` remains the original USD unit price; `purchase_price_syp` and batch cost store the net SYP cost using the invoice's frozen exchange rate.
- Product purchase-price reference remains the original gross price (SYP equivalent for USD invoices); POS and inventory valuation continue to use batch/purchase-item net cost.

## Data safety
- Additive columns only: `purchase_items.line_discount_type`, `line_discount_value`, `line_discount_percent`, and `line_discount_amount`.
- Migration has a preflight guard and aborts before DDL if the expected production purchase functions/schema are missing.
- No historical purchase, batch, product, payment, stock movement, supplier balance, or cashbox row is updated by the migration.
- Private purchase-core RPC execution is explicitly revoked from public, anon, and authenticated roles; the existing admin-only wrapper remains the entry point.

## Verification status
- Static source checks passed for the UI payload, SYP core, USD core, and purchase-detail response.
- Added a unit test for original purchase price versus discounted inventory cost.
- Vercel preview build is READY.
- Live Supabase execution and end-to-end purchase creation have not been run. The available QA project does not contain the production purchase RPCs, so the migration is deliberately guarded and was not applied there or to production.
