import test from 'node:test';
import assert from 'node:assert/strict';
import {calculatePharmacyValuation} from '../src/pharmacyValuationMath.js';
import {getPosPurchaseCostDisplay} from '../src/posPurchasePrice.js';

test('allocates paid purchase cost across paid and bonus units',()=>{
  const result=calculatePharmacyValuation({
    fxRate:150,
    batches:[{id:'paid',product_id:'p1',batch_number:'REGULAR',quantity:4,purchase_price:120,purchase_item_id:'i1',expiry_date:'2027-12-31'},
      {id:'bonus',product_id:'p1',batch_number:'TEST-BONUS',quantity:2,purchase_price:0,purchase_item_id:'i1',expiry_date:'2027-12-31'}],
    products:[{id:'p1',name:'Medicine',sale_price:150,sale_currency:'SYP'}],
    purchaseItems:[{id:'i1',quantity:10,bonus_quantity:2,purchase_price_syp:120,purchase_currency:'SYP'}],
    today:'2026-12-06'
  });
  assert.equal(result.totals.stockCostSyp,600);
  assert.equal(result.totals.saleValueSyp,900);
  assert.equal(result.totals.grossExpectedProfitSyp,300);
  assert.equal(result.totals.bonusUnitsOnHand,2);
});

test('converts USD sale prices at current rate and excludes expired stock from sale value',()=>{
  const result=calculatePharmacyValuation({
    fxRate:150,
    batches:[{id:'a',product_id:'p',quantity:2,purchase_price:100,purchase_currency:'SYP',expiry_date:'2027-01-01'},
      {id:'b',product_id:'p',quantity:1,purchase_price:100,purchase_currency:'SYP',expiry_date:'2026-01-01'}],
    products:[{id:'p',name:'USD priced',sale_price:2,sale_currency:'USD'}],
    today:'2026-12-06'
  });
  assert.equal(result.totals.saleValueSyp,600);
  assert.equal(result.totals.stockCostSyp,200);
  assert.equal(result.totals.expiredCostSyp,100);
});

test('calculates net financial value with cash, receivables, supplier debt and supplier advance',()=>{
  const result=calculatePharmacyValuation({
    fxRate:100,
    batches:[{id:'a',product_id:'p',quantity:1,purchase_price:100,expiry_date:'2027-01-01'}],
    products:[{id:'p',name:'A',sale_price:150,sale_currency:'SYP'}],
    cashBalance:500,
    debtorTransactions:[{debit:200,credit:50,currency:'SYP',amount_syp:150}],
    supplierBalances:[{currency:'SYP',net_balance:100},{currency:'USD',net_balance:-2}],
    today:'2026-12-31'
  });
  assert.equal(result.totals.supplierPayablesSyp,100);
  assert.equal(result.totals.supplierAdvancesSyp,200);
  assert.equal(result.totals.netFinancialValueSyp,850);
});

test('flags unpriced stock instead of inventing a sale value',()=>{
  const result=calculatePharmacyValuation({
    batches:[{id:'a',product_id:'p',quantity:3,purchase_price:80,expiry_date:'2027-01-01'}],
    products:[{id:'p',name:'Unpriced',sale_price:0,sale_currency:'SYP'}],
    today:'2026-12-31'
  });
  assert.equal(result.totals.stockCostSyp,240);
  assert.equal(result.totals.saleValueSyp,0);
  assert.equal(result.totals.unpricedStockCostSyp,240);
  assert.equal(result.diagnostics.zeroSalePriceCount,1);
});


test('allocates original USD cost across paid and bonus units and keeps native currency totals',()=>{
  const result=calculatePharmacyValuation({
    fxRate:150,
    batches:[
      {id:'paid',product_id:'p1',batch_number:'REGULAR',quantity:4,purchase_price:300,purchase_currency:'USD',purchase_fx_rate:150,original_purchase_price:2,purchase_item_id:'i1',expiry_date:'2027-12-31'},
      {id:'bonus',product_id:'p1',batch_number:'TEST-BONUS',quantity:2,purchase_price:0,purchase_currency:'SYP',purchase_item_id:'i1',expiry_date:'2027-12-31'}
    ],
    products:[{id:'p1',name:'Medicine',sale_price:3,sale_currency:'USD'}],
    purchaseItems:[{id:'i1',quantity:10,bonus_quantity:2,purchase_price:2,purchase_price_syp:300,purchase_currency:'USD',purchase_fx_rate:150}],
    today:'2026-12-06'
  });
  assert.equal(result.totals.stockOriginalUsd,10);
  assert.equal(result.totals.stockCostSyp,1500);
  assert.equal(result.rows.find(row=>row.batchId==='bonus').unitCostSyp,250);
});

test('counts supplier refunds as a receivable and flags negative batches',()=>{
  const result=calculatePharmacyValuation({
    fxRate:100,
    batches:[
      {id:'a',product_id:'p',quantity:1,purchase_price:100,expiry_date:'2027-01-01'},
      {id:'negative',product_id:'p',quantity:-2,purchase_price:100,expiry_date:'2027-01-01'}
    ],
    products:[{id:'p',name:'A',sale_price:150,sale_currency:'SYP'}],
    supplierBalances:[{currency:'SYP',net_balance:100,refund_due:25}],
    today:'2026-12-31'
  });
  assert.equal(result.totals.supplierRefundReceivablesSyp,25);
  assert.equal(result.totals.netFinancialValueSyp,25);
  assert.equal(result.diagnostics.negativeBatchCount,1);
});


test('treats net customer credit balances as liabilities rather than assets',()=>{
  const result=calculatePharmacyValuation({
    fxRate:100,
    batches:[{id:'a',product_id:'p',quantity:1,purchase_price:100,expiry_date:'2027-01-01'}],
    products:[{id:'p',name:'A',sale_price:150,sale_currency:'SYP'}],
    debtorTransactions:[{debit:50,credit:150,currency:'SYP',amount_syp:100}],
    today:'2026-12-31'
  });
  assert.equal(result.totals.receivablesSyp,-100);
  assert.equal(result.totals.customerCreditsSyp,100);
  assert.equal(result.totals.netFinancialValueSyp,0);
});


test('revalues discounted USD net purchase cost using the current FX rate',()=>{
  const result=calculatePharmacyValuation({
    fxRate:200,
    batches:[
      {id:'paid',product_id:'p1',batch_number:'REGULAR',quantity:4,purchase_price:337.5,purchase_currency:'USD',purchase_fx_rate:150,purchase_item_id:'i1',expiry_date:'2027-12-31'},
      {id:'bonus',product_id:'p1',batch_number:'TEST-BONUS',quantity:2,purchase_price:0,purchase_currency:'USD',purchase_fx_rate:150,purchase_item_id:'i1',expiry_date:'2027-12-31'}
    ],
    products:[{id:'p1',name:'Discounted USD medicine',sale_price:4,sale_currency:'USD'}],
    purchaseItems:[{id:'i1',quantity:10,bonus_quantity:2,purchase_price:2,purchase_price_syp:270,purchase_currency:'USD',purchase_fx_rate:150}],
    today:'2026-12-07'
  });
  // Net USD unit cost after invoice discount is 270 / 150 = $1.80.
  // Six units remain across paid and bonus batches; current FX is 200.
  assert.equal(result.totals.stockOriginalUsd,9);
  assert.equal(result.totals.stockUsdConvertedSyp,1800);
  assert.equal(result.totals.stockCostSyp,1800);
  assert.equal(result.totals.totalStockCostSyp,1800);
});

test('reports total physical inventory capital including expired stock separately from sellable stock',()=>{
  const result=calculatePharmacyValuation({
    batches:[
      {id:'valid',product_id:'p1',quantity:2,purchase_price:100,expiry_date:'2027-12-31'},
      {id:'expired',product_id:'p1',quantity:3,purchase_price:80,expiry_date:'2026-01-01'}
    ],
    products:[{id:'p1',name:'Medicine',sale_price:150,sale_currency:'SYP'}],
    today:'2026-12-07'
  });
  assert.equal(result.totals.totalStockCostSyp,440);
  assert.equal(result.totals.stockCostSyp,200);
  assert.equal(result.totals.expiredCostSyp,240);
  assert.equal(result.totals.totalListedSaleValueSyp,750);
  assert.equal(result.totals.saleValueSyp,300);
});

test('flags unlinked stock batches for manual cost-source review',()=>{
  const result=calculatePharmacyValuation({
    batches:[{id:'legacy',product_id:'p1',quantity:2,purchase_price:50,expiry_date:'2027-12-31'}],
    products:[{id:'p1',name:'Legacy item',sale_price:80,sale_currency:'SYP'}],
    today:'2026-12-07'
  });
  assert.equal(result.totals.totalStockCostSyp,100);
  assert.equal(result.diagnostics.missingPurchaseLinkCount,1);
});


test('revalues outstanding USD customer receivables at the current exchange rate',()=>{
  const result=calculatePharmacyValuation({
    fxRate:200,
    debtorBalances:[{debtor_id:'d1',debtor_name:'Customer',currency:'USD',debit_total:10,credit_total:3,balance_native:7,balance_syp:1400,transaction_count:3}],
  });
  assert.equal(result.totals.receivablesSyp,1400);
  assert.equal(result.receivablesByCurrency.USD,7);
  assert.equal(result.debtorBalances[0].balance_syp,1400);
});

test('exposes supplier debt and advance balances separately by currency',()=>{
  const result=calculatePharmacyValuation({
    fxRate:200,
    supplierBalances:[
      {id:'s1',name:'Supplier A',currency:'USD',invoice_total:20,paid_total:12,balance:8,advance_credit:2,net_balance:6,refund_due:1},
      {id:'s2',name:'Supplier B',currency:'SYP',invoice_total:5000,paid_total:4000,balance:1000,advance_credit:0,net_balance:1000,refund_due:0}
    ]
  });
  assert.equal(result.totals.supplierPayablesSyp,2200);
  assert.equal(result.totals.supplierAdvancesSyp,0);
  assert.equal(result.totals.supplierRefundReceivablesSyp,200);
  assert.equal(result.supplierRows[0].payable_syp,1200);
  assert.equal(result.supplierRows[0].refund_due_syp,200);
});

test('inventory capital increases with received purchase stock and decreases with sold quantities',()=>{
  const common={
    products:[{id:'p1',name:'Medicine',sale_price:700,sale_currency:'SYP'}],
    purchaseItems:[{id:'pi1',quantity:10,bonus_quantity:0,purchase_price_syp:455,purchase_currency:'SYP'}],
    today:'2026-12-07'
  };
  const before=calculatePharmacyValuation({...common,batches:[{id:'b1',product_id:'p1',quantity:2,purchase_price:455,purchase_item_id:'pi1'}]});
  const afterPurchase=calculatePharmacyValuation({...common,batches:[{id:'b1',product_id:'p1',quantity:5,purchase_price:455,purchase_item_id:'pi1'}]});
  const afterSale=calculatePharmacyValuation({...common,batches:[{id:'b1',product_id:'p1',quantity:1,purchase_price:455,purchase_item_id:'pi1'}]});
  assert.equal(before.totals.totalStockCostSyp,910);
  assert.equal(afterPurchase.totals.totalStockCostSyp,2275);
  assert.equal(afterSale.totals.totalStockCostSyp,455);
});

test('keeps the original purchase price while valuing stock at discounted net cost',()=>{
  const result=calculatePharmacyValuation({
    fxRate:200,
    batches:[
      {id:'paid',product_id:'p1',batch_number:'REGULAR',quantity:4,purchase_price:337.5,purchase_currency:'USD',purchase_fx_rate:150,original_purchase_price:2,purchase_item_id:'i1',expiry_date:'2027-12-31'},
      {id:'bonus',product_id:'p1',batch_number:'REGULAR-BONUS',quantity:2,purchase_price:0,purchase_currency:'USD',purchase_fx_rate:150,original_purchase_price:0,purchase_item_id:'i1',expiry_date:'2027-12-31'}
    ],
    products:[{id:'p1',name:'Discounted medicine',sale_price:4,sale_currency:'USD',purchase_price:300}],
    // purchase_price is the original $2.00; purchase_price_syp is the net $1.80
    // cost after a 10% line discount, before any invoice-wide discount.
    purchaseItems:[{id:'i1',quantity:10,bonus_quantity:2,purchase_price:2,purchase_price_syp:270,purchase_currency:'USD',purchase_fx_rate:150}],
    today:'2026-12-09'
  });
  assert.equal(result.totals.stockOriginalUsd,9);
  assert.equal(result.totals.stockCostSyp,1800);
  assert.equal(result.totals.grossExpectedProfitSyp,3000);
});

test('fixed SYP item discount keeps gross purchase price and calculates net profit cost',()=>{
  const result=calculatePharmacyValuation({
    fxRate:140,
    batches:[{id:'b1',product_id:'p1',quantity:1,purchase_price:900,purchase_item_id:'i1',expiry_date:'2027-12-31'}],
    products:[{id:'p1',name:'Fixed discount medicine',sale_price:1200,sale_currency:'SYP',purchase_price:1000}],
    // Original price is 1,000 SYP; fixed line discount is 100 SYP; net cost is 900 SYP.
    purchaseItems:[{id:'i1',quantity:1,bonus_quantity:0,purchase_price:1000,purchase_price_syp:900,purchase_currency:'SYP',purchase_fx_rate:1,line_discount_type:'amount',line_discount_value:100,line_discount_percent:10,line_discount_amount:100}],
    today:'2026-12-09'
  });
  assert.equal(result.totals.stockCostSyp,900);
  assert.equal(result.totals.saleValueSyp,1200);
  assert.equal(result.totals.grossExpectedProfitSyp,300);
});


test('POS falls back to the batch SYP purchase price when original_purchase_price is absent',()=>{
  assert.deepEqual(getPosPurchaseCostDisplay({purchase_currency:'SYP',purchase_original_price:null,purchase_price:176}),{amount:176,currency:'SYP',available:true,needsCorrection:false});
});

test('POS prefers original USD purchase price and never converts it',()=>{
  assert.deepEqual(getPosPurchaseCostDisplay({purchase_currency:'USD',purchase_original_price:2.35,purchase_cost_usd:2.1,purchase_cost_needs_correction:false}),{amount:2.35,currency:'USD',available:true,needsCorrection:false});
});

test('POS correction warning is limited to USD items with no saved USD price',()=>{
  assert.deepEqual(getPosPurchaseCostDisplay({purchase_currency:'USD',purchase_original_price:null,purchase_cost_usd:null,purchase_cost_needs_correction:true}),{amount:0,currency:'USD',available:false,needsCorrection:true});
  assert.deepEqual(getPosPurchaseCostDisplay({purchase_currency:'SYP',purchase_original_price:null,purchase_price:0,purchase_cost_needs_correction:false}),{amount:0,currency:'SYP',available:true,needsCorrection:false});
});


test('values manually added USD and SYP inventory batches in capital without changing product sale price',()=>{
  const result=calculatePharmacyValuation({
    fxRate:140,
    batches:[
      {id:'usd-batch',product_id:'p1',quantity:3,purchase_price:280,purchase_currency:'USD',purchase_fx_rate:140,original_purchase_price:2,expiry_date:'2027-12-31'},
      {id:'syp-batch',product_id:'p1',quantity:2,purchase_price:300,purchase_currency:'SYP',purchase_fx_rate:1,original_purchase_price:300,expiry_date:'2027-12-31'}
    ],
    products:[{id:'p1',name:'Medicine',sale_price:1000,sale_currency:'SYP'}],
    today:'2026-12-14'
  });
  assert.equal(result.totals.stockOriginalUsd,6);
  assert.equal(result.totals.stockOriginalSyp,600);
  assert.equal(result.totals.totalStockCostSyp,1440);
  assert.equal(result.totals.saleValueSyp,5000);
  assert.equal(result.totals.grossExpectedProfitSyp,3560);
  assert.equal(result.diagnostics.missingPurchaseLinkCount,2);
});
