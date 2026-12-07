import test from 'node:test';
import assert from 'node:assert/strict';
import {calculatePharmacyValuation} from '../src/pharmacyValuationMath.js';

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
    supplierBalances:[{currency:'SYP',net_balance:100},{currency:'USD',net_balance:-2}]
  });
  assert.equal(result.totals.supplierPayablesSyp,100);
  assert.equal(result.totals.supplierAdvancesSyp,200);
  assert.equal(result.totals.netFinancialValueSyp,850);
});

test('flags unpriced stock instead of inventing a sale value',()=>{
  const result=calculatePharmacyValuation({
    batches:[{id:'a',product_id:'p',quantity:3,purchase_price:80,expiry_date:'2027-01-01'}],
    products:[{id:'p',name:'Unpriced',sale_price:0,sale_currency:'SYP'}]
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
    supplierBalances:[{currency:'SYP',net_balance:100,refund_due:25}]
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
    debtorTransactions:[{debit:50,credit:150,currency:'SYP',amount_syp:100}]
  });
  assert.equal(result.totals.receivablesSyp,-100);
  assert.equal(result.totals.customerCreditsSyp,100);
  assert.equal(result.totals.netFinancialValueSyp,0);
});
