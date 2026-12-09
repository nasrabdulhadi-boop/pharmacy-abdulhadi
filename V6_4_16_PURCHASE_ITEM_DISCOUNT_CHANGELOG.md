# V6.4.16 — Per-item purchase discount and original cost separation

## Scope
- Keeps each purchase line's entered purchase price unchanged as the original price.
- Stores the per-item percentage discount independently on the purchase line.
- Calculates the paid inventory cost from the net price after the item discount and any invoice-wide discount.
- Preserves the existing bonus-unit zero-cost allocation.
- Keeps supplier invoice totals, payments, supplier advances, and currency snapshots based on the actual discounted payable amount.

## Currency handling
- SYP invoices: `purchase_items.purchase_price` remains the original SYP unit price; `purchase_price_syp` and batch cost represent the net inventory cost.
- USD invoices: `purchase_items.purchase_price` remains the original USD unit price; `purchase_price_syp` and batch cost store the net SYP cost using the invoice's frozen exchange rate.
- Product purchase-price reference remains the original gross price (SYP equivalent for USD invoices); POS and inventory valuation continue to use batch/purchase-item net cost.

## Data safety
- Additive columns only: `purchase_items.line_discount_percent` and `purchase_items.line_discount_amount`.
- No historical purchase, batch, product, payment, stock movement, supplier balance, or cashbox row is updated by the migration.
- Only the new purchase-creation path writes the new line discount metadata.
- Existing invoice-wide discounts and supplier-advance idempotency are retained.

## Verification status
- Static source checks passed for the UI payload, SYP core, USD core, and purchase-detail response.
- Added a unit test asserting gross purchase price remains distinct from discounted net inventory cost.
- A live Supabase QA execution and Vercel browser test have not yet been run; this change is staged on an isolated branch and is not deployed to production.
