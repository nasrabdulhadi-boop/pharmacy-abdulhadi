const num = value => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const round2 = value => Math.round((value + Number.EPSILON) * 100) / 100;

export function calculatePharmacyValuation({
  batches = [],
  products = [],
  purchaseItems = [],
  fxRate = 1,
  cashBalance = 0,
  debtorTransactions = [],
  debtorBalances = [],
  supplierBalances = [],
  today = new Date().toISOString().slice(0, 10),
}) {
  const fx = num(fxRate);
  if (!(fx > 0)) throw new Error('سعر صرف الدولار غير صالح');

  const productMap = new Map(products.map(row => [row.id, row]));
  const itemMap = new Map(purchaseItems.map(row => [row.id, row]));
  const groupedItems = new Map();

  for (const batch of batches) {
    if (!batch.purchase_item_id) continue;
    const list = groupedItems.get(batch.purchase_item_id) || [];
    list.push(batch);
    groupedItems.set(batch.purchase_item_id, list);
  }

  const rows = [];
  const diagnostics = {
    batchCount: batches.length,
    positiveBatchCount: 0,
    expiredBatchCount: 0,
    missingProductCount: 0,
    missingPurchaseLinkCount: 0,
    zeroSalePriceCount: 0,
    invalidCostCount: 0,
    missingPurchaseItemCount: 0,
    negativeBatchCount: 0,
  };

  let stockCostSyp = 0;
  let totalStockCostSyp = 0;
  let expiredCostSyp = 0;
  let totalListedSaleValueSyp = 0;
  let saleValueSyp = 0;
  let unpricedStockCostSyp = 0;
  let totalUnits = 0;
  let expiredUnits = 0;
  let bonusUnitsOnHand = 0;
  let pricedUnits = 0;
  let stockOriginalUsd = 0;
  let stockOriginalSyp = 0;

  for (const batch of batches) {
    const rawQuantity = num(batch.quantity);
    if (rawQuantity < 0) { diagnostics.negativeBatchCount += 1; continue; }
    const quantity = rawQuantity;
    if (quantity <= 0) continue;
    diagnostics.positiveBatchCount += 1;
    totalUnits += quantity;

    const product = productMap.get(batch.product_id);
    if (!product) {
      diagnostics.missingProductCount += 1;
      continue;
    }

    let unitCostSyp = num(batch.purchase_price);
    let unitCostOriginal = num(batch.original_purchase_price ?? batch.purchase_price);
    let purchaseCurrency = batch.purchase_currency || 'SYP';
    const purchaseItem = batch.purchase_item_id ? itemMap.get(batch.purchase_item_id) : null;
    if (!batch.purchase_item_id) diagnostics.missingPurchaseLinkCount += 1;

    if (batch.purchase_item_id && !purchaseItem) {
      diagnostics.missingPurchaseItemCount += 1;
      if (!(unitCostSyp > 0)) diagnostics.invalidCostCount += 1;
    }

    if (purchaseItem) {
      const paidQty = Math.max(0, num(purchaseItem.quantity));
      const bonusQty = Math.max(0, num(purchaseItem.bonus_quantity));
      const receivedQty = paidQty + bonusQty;
      const lineCurrency = String(purchaseItem.purchase_currency || batch.purchase_currency || 'SYP').toUpperCase();
      const lineFx = num(purchaseItem.purchase_fx_rate || batch.purchase_fx_rate || (lineCurrency === 'USD' ? fx : 1));
      const lineStoredSyp = purchaseItem.purchase_price_syp != null
        ? num(purchaseItem.purchase_price_syp)
        : num(purchaseItem.purchase_price) * (lineCurrency === 'USD' ? lineFx : 1);
      // USD purchase_price_syp is the discounted net cost at the historical
      // invoice FX. Recover the net USD cost, then revalue it at today's FX.
      const lineUnitCostOriginal = lineCurrency === 'USD'
        ? (lineFx > 0 && purchaseItem.purchase_price_syp != null
          ? lineStoredSyp / lineFx
          : num(purchaseItem.purchase_price))
        : lineStoredSyp;
      const lineUnitCostSyp = lineCurrency === 'USD'
        ? lineUnitCostOriginal * fx
        : lineStoredSyp;

      // Allocate the net paid cost across paid + bonus units.
      if (receivedQty > 0 && Number.isFinite(lineUnitCostSyp) && lineUnitCostSyp >= 0) {
        unitCostSyp = (paidQty * lineUnitCostSyp) / receivedQty;
        purchaseCurrency = lineCurrency;
        unitCostOriginal = (paidQty * lineUnitCostOriginal) / receivedQty;
        if (String(batch.batch_number || '').toUpperCase().includes('BONUS')) bonusUnitsOnHand += quantity;
      } else {
        diagnostics.invalidCostCount += 1;
      }
    } else if (String(batch.purchase_currency || '').toUpperCase() === 'USD') {
      const historicalFx = num(batch.purchase_fx_rate);
      // batch.purchase_price is the stored net SYP cost after invoice discounts.
      // Convert that net cost back to USD before applying the current FX rate.
      if (historicalFx > 0 && batch.purchase_price != null) {
        unitCostOriginal = num(batch.purchase_price) / historicalFx;
        unitCostSyp = unitCostOriginal * fx;
      } else if (batch.original_purchase_price != null) {
        unitCostOriginal = num(batch.original_purchase_price);
        unitCostSyp = unitCostOriginal * fx;
      } else {
        diagnostics.invalidCostCount += 1;
      }
      purchaseCurrency = 'USD';
    }

    if (!Number.isFinite(unitCostSyp) || unitCostSyp < 0) {
      diagnostics.invalidCostCount += 1;
      unitCostSyp = 0;
    }

    const cost = quantity * unitCostSyp;
    totalStockCostSyp += cost;
    if (String(purchaseCurrency).toUpperCase() === 'USD') stockOriginalUsd += quantity * unitCostOriginal;
    else stockOriginalSyp += quantity * unitCostSyp;
    const isExpired = Boolean(batch.expiry_date && batch.expiry_date < today);
    if (isExpired) {
      diagnostics.expiredBatchCount += 1;
      expiredUnits += quantity;
      expiredCostSyp += cost;
    } else {
      stockCostSyp += cost;
    }

    const salePrice = num(product.sale_price);
    const saleCurrency = product.sale_currency || 'SYP';
    const saleUnitSyp = salePrice * (saleCurrency === 'USD' ? fx : 1);
    const hasSalePrice = salePrice > 0 && Number.isFinite(saleUnitSyp);

    if (hasSalePrice) totalListedSaleValueSyp += quantity * saleUnitSyp;
    if (!isExpired && hasSalePrice) {
      saleValueSyp += quantity * saleUnitSyp;
      pricedUnits += quantity;
    } else if (!isExpired && !hasSalePrice) {
      diagnostics.zeroSalePriceCount += 1;
      unpricedStockCostSyp += cost;
    }

    rows.push({
      batchId: batch.id,
      productId: product.id,
      productName: product.name || '—',
      barcode: product.barcode || '',
      expiryDate: batch.expiry_date || null,
      quantity,
      unitCostSyp,
      costSyp: cost,
      saleUnitSyp: hasSalePrice ? saleUnitSyp : null,
      saleValueSyp: !isExpired && hasSalePrice ? quantity * saleUnitSyp : null,
      expectedProfitSyp: !isExpired && hasSalePrice ? quantity * (saleUnitSyp - unitCostSyp) : null,
      expired: isExpired,
      saleCurrency,
      purchaseCurrency,
      unitCostOriginal,
      costOriginal: quantity * unitCostOriginal,
    });
  }

  let receivablesSyp = 0;
  const receivablesByCurrency = {};
  if (debtorBalances.length) {
    for (const row of debtorBalances) {
      const currency = String(row.currency || 'SYP').toUpperCase();
      const balance = num(row.balance_native);
      receivablesByCurrency[currency] = (receivablesByCurrency[currency] || 0) + balance;
      receivablesSyp += balance * (currency === 'USD' ? fx : 1);
    }
  } else {
    // Revalue the outstanding native-currency balance at the current FX rate.
    // Historical amount_syp belongs to the original transaction date and is not
    // the correct value for today's balance-sheet snapshot.
    for (const tx of debtorTransactions) {
      const balance = num(tx.debit) - num(tx.credit);
      const currency = String(tx.currency || 'SYP').toUpperCase();
      receivablesByCurrency[currency] = (receivablesByCurrency[currency] || 0) + balance;
      receivablesSyp += balance * (currency === 'USD' ? fx : 1);
    }
  }

  let supplierPayablesSyp = 0;
  let supplierAdvancesSyp = 0;
  let supplierRefundReceivablesSyp = 0;
  const supplierByCurrency = {};
  for (const row of supplierBalances) {
    const currency = row.currency || 'SYP';
    const net = num(row.net_balance ?? (num(row.balance) - num(row.advance_credit)));
    const nativeToSyp = currency === 'USD' ? fx : 1;
    supplierByCurrency[currency] = (supplierByCurrency[currency] || 0) + net;
    if (net > 0) supplierPayablesSyp += net * nativeToSyp;
    if (net < 0) supplierAdvancesSyp += Math.abs(net) * nativeToSyp;
    supplierRefundReceivablesSyp += Math.max(0, num(row.refund_due)) * nativeToSyp;
  }

  const inventoryAssetsSyp = stockCostSyp;
  const cashSyp = num(cashBalance);
  const customerCreditsSyp = Math.max(0, -receivablesSyp);
  const netFinancialValueSyp = inventoryAssetsSyp + cashSyp + Math.max(0, receivablesSyp) + supplierAdvancesSyp + supplierRefundReceivablesSyp - supplierPayablesSyp - customerCreditsSyp;
  const netLiquidationValueSyp = saleValueSyp + cashSyp + Math.max(0, receivablesSyp) + supplierAdvancesSyp + supplierRefundReceivablesSyp - supplierPayablesSyp - customerCreditsSyp;
  const grossExpectedProfitSyp = saleValueSyp - (stockCostSyp - unpricedStockCostSyp);
  const grossMarginPercent = saleValueSyp > 0 ? (grossExpectedProfitSyp / saleValueSyp) * 100 : null;

  return {
    fxRate: fx,
    totals: {
      stockCostSyp: round2(stockCostSyp),
      totalStockCostSyp: round2(totalStockCostSyp),
      stockUsdConvertedSyp: round2(stockOriginalUsd * fx),
      expiredCostSyp: round2(expiredCostSyp),
      saleValueSyp: round2(saleValueSyp),
      totalListedSaleValueSyp: round2(totalListedSaleValueSyp),
      grossExpectedProfitSyp: round2(grossExpectedProfitSyp),
      grossMarginPercent: grossMarginPercent == null ? null : round2(grossMarginPercent),
      cashSyp: round2(cashSyp),
      receivablesSyp: round2(receivablesSyp),
      customerCreditsSyp: round2(customerCreditsSyp),
      supplierPayablesSyp: round2(supplierPayablesSyp),
      supplierAdvancesSyp: round2(supplierAdvancesSyp),
      supplierRefundReceivablesSyp: round2(supplierRefundReceivablesSyp),
      stockOriginalUsd: round2(stockOriginalUsd),
      stockOriginalSyp: round2(stockOriginalSyp),
      netFinancialValueSyp: round2(netFinancialValueSyp),
      netLiquidationValueSyp: round2(netLiquidationValueSyp),
      totalUnits: round2(totalUnits),
      expiredUnits: round2(expiredUnits),
      pricedUnits: round2(pricedUnits),
      bonusUnitsOnHand: round2(bonusUnitsOnHand),
      unpricedStockCostSyp: round2(unpricedStockCostSyp),
    },
    receivablesByCurrency: Object.fromEntries(Object.entries(receivablesByCurrency).map(([k,v])=>[k,round2(v)])),
    supplierByCurrency: Object.fromEntries(Object.entries(supplierByCurrency).map(([k,v])=>[k,round2(v)])),
    supplierRows: supplierBalances.map(row => {
      const currency = String(row.currency || 'SYP').toUpperCase();
      const rate = currency === 'USD' ? fx : 1;
      const net = num(row.net_balance ?? (num(row.balance) - num(row.advance_credit)));
      return {
        ...row,
        currency,
        payable_syp: round2(Math.max(0, net) * rate),
        advance_syp: round2(Math.max(0, -net) * rate),
        refund_due_syp: round2(Math.max(0, num(row.refund_due)) * rate),
      };
    }),
    debtorBalances: debtorBalances.map(row => ({
      ...row,
      currency: String(row.currency || 'SYP').toUpperCase(),
      balance_syp: round2(num(row.balance_native) * (String(row.currency || 'SYP').toUpperCase() === 'USD' ? fx : 1)),
    })),
    rows,
    diagnostics,
  };
}
