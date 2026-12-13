const parse = value => {
  if (value === null || value === undefined || value === '') return null;
  const amount = Number(value);
  return Number.isFinite(amount) && amount >= 0 ? amount : null;
};

// Use the saved original purchase price in its own currency. Never apply FX here.
export function getPosPurchaseCostDisplay(product = {}) {
  const currency = String(product.purchase_currency || 'SYP').toUpperCase() === 'USD' ? 'USD' : 'SYP';
  const values = currency === 'USD'
    ? [product.purchase_original_price, product.purchase_cost_usd]
    : [product.purchase_original_price, product.purchase_price];
  const parsed = values.map(parse);
  const amount = parsed.find(value => value !== null && value > 0) ?? parsed.find(value => value !== null);
  const available = amount !== undefined && amount !== null;
  return {
    amount: available ? amount : 0,
    currency,
    available,
    needsCorrection: currency === 'USD' && !available && product.purchase_cost_needs_correction === true,
  };
}
