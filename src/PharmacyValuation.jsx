import React,{useCallback,useEffect,useMemo,useState} from 'react';
import {AlertTriangle,Download,RefreshCw,Search,Wallet,Package,TrendingUp,Receipt,ArrowDownRight,ArrowUpRight,Users,Building2,Calculator,Printer} from 'lucide-react';
import {calculatePharmacyValuation} from './pharmacyValuationMath.js';
import {uiText,getSystemDirection,getSystemLanguage} from './systemLocale.js';
import LocalizedTree from './LocalizedTree.jsx';
import './PHARMACY_VALUATION.css';

const PAGE_SIZE=500;
async function readAllValuationRows(client){
  const out=[];
  for(let offset=0;;offset+=PAGE_SIZE){
    const {data,error}=await client.rpc('admin_get_financial_valuation_rows_v1')
      .order('batch_id',{ascending:true}).range(offset,offset+PAGE_SIZE-1);
    if(error)throw error;
    const page=data||[];
    out.push(...page);
    if(page.length<PAGE_SIZE)break;
    if(offset>100000)throw new Error('توقف تحميل دفعات التقييم لحماية النظام');
  }
  return out;
}
const fmt=value=>new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(Number(value)||0);
const percent=value=>value==null?'—':fmt(value)+'%';
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const moneySyp=value=>fmt(value)+' '+uiText('ل.س');
const moneyNative=(value,currency)=>String(currency||'SYP').toUpperCase()==='USD'?'$'+fmt(value):moneySyp(value);
const asRows=value=>Array.isArray(value)?value:Array.isArray(value?.rows)?value.rows:[];
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function printTable(headers,rows){
  return '<table><thead><tr>'+headers.map(value=>'<th>'+escapeHtml(value)+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(row=>'<tr>'+row.map(value=>'<td>'+escapeHtml(value)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}


export default function PharmacyValuation({supabase}){
  const [data,setData]=useState(null),[busy,setBusy]=useState(true),[error,setError]=useState('');
  const [query,setQuery]=useState(''),[scope,setScope]=useState('all'),[updatedAt,setUpdatedAt]=useState(null);
  const [activeTab,setActiveTab]=useState('overview'),[page,setPage]=useState(0);

  const load=useCallback(async()=>{
    if(!supabase){setError('اتصال قاعدة البيانات غير متاح');setBusy(false);return}
    setBusy(true);setError('');
    try{
      const [sourceRows,currencyResult,cashResult,supplierResult]=await Promise.all([
        readAllValuationRows(supabase),
        supabase.rpc('admin_get_currency_settings'),
        supabase.rpc('admin_cashbox_summary_v2'),
        supabase.rpc('admin_currency_supplier_debt_list_v1')
      ]);
      if(currencyResult.error)throw currencyResult.error;
      if(cashResult.error)throw cashResult.error;
      if(supplierResult.error)throw supplierResult.error;
      const fx=Number(currencyResult.data?.usd_to_syp);
      if(!Number.isFinite(fx)||fx<=0)throw new Error('سعر صرف الدولار غير صالح؛ أوقفنا التقييم حتى لا تظهر قيمة مالية مضللة');
      const debtorResult=await supabase.rpc('admin_get_financial_debtor_balances_v1',{p_fx_rate:fx});
      if(debtorResult.error)throw debtorResult.error;
      const debtorBalances=asRows(debtorResult.data);
      const batches=sourceRows.map(row=>({
        id:row.batch_id,product_id:row.product_id,batch_number:row.batch_number,quantity:row.quantity,
        purchase_price:row.batch_purchase_price,purchase_currency:row.batch_purchase_currency,
        purchase_fx_rate:row.batch_purchase_fx_rate,original_purchase_price:row.original_purchase_price,
        purchase_item_id:row.purchase_item_id,expiry_date:row.expiry_date
      }));
      const products=[...new Map(sourceRows.filter(row=>row.product_id&&row.product_name!=null).map(row=>[row.product_id,{
        id:row.product_id,name:row.product_name,barcode:row.barcode,active:row.active,
        sale_price:row.sale_price,sale_currency:row.sale_currency,parts_per_unit:row.parts_per_unit
      }])).values()];
      const purchaseItems=[...new Map(sourceRows.filter(row=>row.purchase_item_id&&row.paid_quantity!=null).map(row=>[row.purchase_item_id,{
        id:row.purchase_item_id,quantity:row.paid_quantity,bonus_quantity:row.bonus_quantity,
        purchase_price:row.line_purchase_price,purchase_price_syp:row.line_purchase_price_syp,
        purchase_currency:row.line_purchase_currency,purchase_fx_rate:row.line_purchase_fx_rate
      }])).values()];
      const suppliers=asRows(supplierResult.data);
      const valuation=calculatePharmacyValuation({
        batches,products,purchaseItems,fxRate:fx,
        cashBalance:cashResult.data?.balance,
        debtorBalances,supplierBalances:suppliers,today:todayKey()
      });
      if(valuation.diagnostics.missingProductCount>0)throw new Error('تعذر ربط بعض دفعات المخزون ببيانات المنتجات؛ أوقفنا عرض التقييم حتى لا يكون رأس المال ناقصاً');
      if(valuation.diagnostics.missingPurchaseItemCount>0)throw new Error('توجد بنود شراء مرتبطة بالمخزون لم تُقرأ؛ أوقفنا التقييم حتى لا تُهمل تكلفة البونص');
      if(valuation.diagnostics.invalidCostCount>0)throw new Error('توجد دفعات بتكلفة شراء غير محسومة؛ أوقفنا اعتماد قيمة رأس المال حتى لا تظهر قيمة ناقصة');
      setData({...valuation,sourceCounts:{
        batches:sourceRows.length,positiveBatches:valuation.diagnostics.positiveBatchCount,
        products:products.length,purchaseItems:purchaseItems.length,
        debtorTransactions:debtorBalances.reduce((sum,row)=>sum+Number(row.transaction_count||0),0),
        debtors:debtorBalances.length,suppliers:suppliers.length
      },currencyUpdatedAt:currencyResult.data?.updated_at});
      setUpdatedAt(new Date());
    }catch(e){setError(e?.message||'تعذر حساب التقييم المالي');setData(null)}
    finally{setBusy(false)}
  },[supabase]);

  useEffect(()=>{load()},[load]);
  // The project's Realtime publication currently has no business tables. Refresh
  // on focus/visibility and poll only while the financial center is visible.
  useEffect(()=>{
    if(!supabase)return;
    const refreshIfVisible=()=>{if(document.visibilityState==='visible')load()};
    const interval=window.setInterval(refreshIfVisible,30000);
    window.addEventListener('focus',refreshIfVisible);
    document.addEventListener('visibilitychange',refreshIfVisible);
    return()=>{window.clearInterval(interval);window.removeEventListener('focus',refreshIfVisible);document.removeEventListener('visibilitychange',refreshIfVisible)};
  },[supabase,load]);

  const totals=data?.totals||{};
  const filteredRows=useMemo(()=>{
    if(!data)return[];
    const q=query.trim().toLowerCase();
    return data.rows.filter(row=>(scope==='expired'?row.expired:scope==='active'?!row.expired:true)&&(!q||row.productName.toLowerCase().includes(q)||row.barcode.toLowerCase().includes(q))).sort((a,b)=>(b.costSyp||0)-(a.costSyp||0));
  },[data,query,scope]);
  const pageCount=Math.max(1,Math.ceil(filteredRows.length/100));
  const visibleRows=useMemo(()=>filteredRows.slice(page*100,(page+1)*100),[filteredRows,page]);
  useEffect(()=>setPage(0),[query,scope]);

  const exportCsv=()=>{
    if(!data)return;
    const lines=[[uiText('اسم الدواء'),'الباركود',uiText('الكمية'),uiText('تكلفة الوحدة الفعلية'),uiText('قيمة التكلفة'),uiText('قيمة البيع'),uiText('الربح المتوقع'),uiText('الصلاحية')]];
    for(const row of data.rows)lines.push([row.productName,row.barcode,row.quantity,row.unitCostSyp,row.costSyp,row.saleValueSyp??'',row.expectedProfitSyp??'',row.expiryDate||'']);
    const csv='\\ufeff'+lines.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='pharmacy-abdulhadi-valuation-'+todayKey()+'.csv';a.click();URL.revokeObjectURL(url);
  };

  const supplierRows=data?.supplierRows||[];
  const debtorRows=data?.debtorBalances||[];
  const tabs=[
    {id:'overview',label:uiText('الملخص المالي'),icon:Calculator},
    {id:'debts',label:uiText('الديون والذمم'),icon:Users},
    {id:'inventory',label:uiText('المخزون ورأس المال'),icon:Package}
  ];
  const kpis=[
    {label:uiText('رأس مال المخزون الكامل بالتكلفة'),value:moneySyp(totals.totalStockCostSyp),icon:Package,kind:'primary'},
    {label:uiText('القيمة البيعية النظرية للمخزون'),value:moneySyp(totals.totalListedSaleValueSyp),icon:TrendingUp},
    {label:uiText('النقدية في الصندوق'),value:moneySyp(totals.cashSyp),icon:Wallet},
    {label:uiText('صافي المركز المالي التقديري'),value:moneySyp(totals.netFinancialValueSyp),icon:Receipt,kind:'primary'}
  ];
  const supplierPayables=supplierRows.filter(row=>Number(row.net_balance)>0);
  const supplierCredits=supplierRows.filter(row=>Number(row.net_balance)<0);
  const customerReceivables=debtorRows.filter(row=>Number(row.balance_native)>0);
  const customerCredits=debtorRows.filter(row=>Number(row.balance_native)<0);
  const printCurrentTab=()=>{
    if(!data)return;
    const title=activeTab==='overview'?uiText('الملخص المالي'):activeTab==='debts'?uiText('الديون والذمم'):uiText('المخزون ورأس المال');
    const brand=uiText('صيدلية عبدالهادي');
    const logo=window.location.origin+'/logo.png';
    const meta='<div class="meta">'+[
      uiText('تاريخ الطباعة')+': '+new Date().toLocaleString('en-GB'),
      uiText('سعر صرف الدولار المستخدم')+': 1 USD = '+fmt(data.fxRate)+' '+uiText('ل.س'),
      uiText('آخر تحديث')+': '+(updatedAt?.toLocaleString('en-GB')||'—')
    ].map(escapeHtml).join('　•　')+'</div>';
    let body='';
    if(activeTab==='overview'){
      const assetRows=[
        [uiText('المخزون الصالح للبيع — بالتكلفة'),moneySyp(totals.stockCostSyp)],
        [uiText('المخزون المنتهي (مُدرج في رأس المال وغير محسوب كأصل قابل للتحصيل)'),moneySyp(totals.expiredCostSyp)],
        [uiText('رصيد الصندوق'),moneySyp(totals.cashSyp)],
        [uiText('ذمم العملاء المستحقة'),moneySyp(Math.max(0,totals.receivablesSyp))],
        [uiText('دفعات مقدمة للموردين'),moneySyp(totals.supplierAdvancesSyp)],
        [uiText('مبالغ مستحقة من الموردين'),moneySyp(totals.supplierRefundReceivablesSyp)]
      ];
      const liabilityRows=[
        [uiText('ديون الموردين بعد خصم الدفعات المقدمة'),moneySyp(totals.supplierPayablesSyp)],
        [uiText('أرصدة دائنة للعملاء'),moneySyp(totals.customerCreditsSyp)]
      ];
      body='<div class="cards">'+kpis.map(item=>'<article><small>'+escapeHtml(item.label)+'</small><b>'+escapeHtml(item.value)+'</b></article>').join('')+'</div><h2>'+escapeHtml(uiText('الأصول'))+'</h2>'+printTable([uiText('البند'),uiText('القيمة')],assetRows)+'<h2>'+escapeHtml(uiText('الالتزامات'))+'</h2>'+printTable([uiText('البند'),uiText('القيمة')],liabilityRows)+'<div class="net"><span>'+escapeHtml(uiText('صافي المركز المالي التقديري'))+'</span><b>'+escapeHtml(moneySyp(totals.netFinancialValueSyp))+'</b></div>';
    }else if(activeTab==='debts'){
      const supplierData=supplierRows.map(row=>[row.name||'—',row.currency,moneyNative(row.invoice_total,row.currency),moneyNative(row.paid_total,row.currency),moneyNative(row.balance,row.currency),moneyNative(row.advance_credit,row.currency),moneySyp(Number(row.net_balance||0)*(row.currency==='USD'?data.fxRate:1))]);
      const customerData=debtorRows.map(row=>[row.debtor_name||'—',row.currency,moneyNative(row.debit_total,row.currency),moneyNative(row.credit_total,row.currency),moneyNative(row.balance_native,row.currency),moneySyp(row.balance_syp)]);
      body='<h2>'+escapeHtml(uiText('ديون الموردين'))+'</h2>'+printTable([uiText('المورد'),uiText('العملة'),uiText('إجمالي الفواتير'),uiText('المدفوع'),uiText('الرصيد المتبقي'),uiText('رصيد مقدم'),uiText('الصافي بالليرة')],supplierData)+'<h2>'+escapeHtml(uiText('ديون العملاء'))+'</h2>'+printTable([uiText('العميل'),uiText('العملة'),uiText('إجمالي المدين'),uiText('إجمالي الدائن'),uiText('الرصيد الصافي'),uiText('المقابل بالليرة')],customerData);
    }else{
      const inventoryData=data.rows.map(row=>[row.productName,row.barcode,fmt(row.quantity),moneySyp(row.unitCostSyp),moneySyp(row.costSyp),row.saleValueSyp==null?uiText('غير مسعّر'):moneySyp(row.saleValueSyp),row.expiryDate||'—']);
      body='<div class="cards"><article><small>'+escapeHtml(uiText('رأس مال المخزون الكامل بالتكلفة'))+'</small><b>'+escapeHtml(moneySyp(totals.totalStockCostSyp))+'</b></article><article><small>'+escapeHtml(uiText('إجمالي الوحدات المتبقية'))+'</small><b>'+escapeHtml(fmt(totals.totalUnits))+'</b></article><article><small>'+escapeHtml(uiText('المنتجات ذات المخزون'))+'</small><b>'+escapeHtml(fmt(data.sourceCounts.products))+'</b></article></div>'+printTable([uiText('اسم الدواء'),'الباركود',uiText('الكمية'),uiText('تكلفة الوحدة الفعلية'),uiText('قيمة التكلفة'),uiText('قيمة البيع'),uiText('الصلاحية')],inventoryData);
    }
    const printWindow=window.open('','_blank');
    if(!printWindow){window.alert(uiText('يرجى السماح بالنوافذ المنبثقة لإتمام الطباعة'));return;}
    printWindow.document.open();
    printWindow.document.write('<!doctype html><html lang="'+getSystemLanguage()+'" dir="'+getSystemDirection()+'"><head><meta charset="utf-8"><title>'+escapeHtml(brand+' — '+title)+'</title><style>'+
      'body{font-family:Arial,Tahoma,sans-serif;color:#1c3429;margin:28px;font-size:12px}header{display:flex;align-items:center;gap:14px;border-bottom:3px solid #1f7650;padding-bottom:14px;margin-bottom:16px}header img{width:66px;height:66px;object-fit:contain}h1{font-size:22px;margin:0 0 5px}h2{font-size:16px;margin:24px 0 9px;color:#205c42}.meta{color:#607469;font-size:10px;margin:12px 0 20px;line-height:2}.cards{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:16px 0}.cards article{border:1px solid #d6e5dc;border-radius:10px;padding:12px;background:#f6faf7}.cards small{display:block;color:#607469;margin-bottom:8px}.cards b{font-size:17px;color:#174e36}table{border-collapse:collapse;width:100%;margin:8px 0 20px;font-size:10px}th{background:#e8f2eb;color:#174e36;font-weight:700}th,td{border:1px solid #d6e0d9;padding:8px 7px;text-align:start}tr{break-inside:avoid}.net{margin-top:20px;padding:16px;background:#174e36;color:white;border-radius:10px;display:flex;justify-content:space-between;font-size:16px}.net b{font-size:21px}footer{margin-top:24px;border-top:1px solid #d6e0d9;padding-top:10px;color:#708078;font-size:9px}@page{size:A4 landscape;margin:12mm}@media print{body{margin:0}}</style></head><body><header><img src="'+escapeHtml(logo)+'" alt="'+escapeHtml(brand)+'"><div><h1>'+escapeHtml(brand)+'</h1><div>'+escapeHtml(uiText('المركز المالي وتقييم الصيدلية'))+' — '+escapeHtml(title)+'</div></div></header>'+meta+body+'<footer>'+escapeHtml(uiText('مصادر البيانات: دفعات المخزون، بنود الشراء، أسعار المنتجات، الصندوق، حركات ديون العملاء، وحسابات الموردين. لا تُجرى أي كتابة على قاعدة البيانات عند فتح هذا المركز.'))+'</footer><script>window.onload=()=>{const img=document.querySelector("header img");if(img.complete){setTimeout(()=>window.print(),250)}else{img.onload=()=>setTimeout(()=>window.print(),250);img.onerror=()=>window.print()}}</script></body></html>');
    printWindow.document.close();
  };


  return <LocalizedTree><section className="pharmacyValuation" dir={getSystemDirection()}>
    <header className="pv-head">
      <div><span className="pv-eyebrow">PHARMACY FINANCIAL INTELLIGENCE</span><h1>{uiText('المركز المالي وتقييم الصيدلية')}</h1><p>{uiText('رأس المال والمخزون والنقدية والديون — أرقام مرتبطة بحركات النظام الفعلية')}</p></div>
      <div className="pv-actions"><button type="button" className="pv-print-btn" onClick={printCurrentTab} disabled={!data}><Printer size={16}/> {uiText('طباعة التقرير الحالي')}</button><button type="button" className="secondaryAction" onClick={exportCsv} disabled={!data}><Download size={16}/> {uiText('تصدير التفاصيل')}</button><button type="button" className="primary" onClick={load} disabled={busy}><RefreshCw size={16} className={busy?'pv-spin':''}/> {uiText('تحديث التقييم')}</button></div>
    </header>
    {error&&<div className="pv-error"><AlertTriangle size={18}/><span>{uiText(error)}</span></div>}
    {busy&&!data&&<div className="pv-loading"><span className="pv-loader"/> {uiText('جارٍ قراءة المخزون والحسابات ومطابقة البيانات...')}</div>}
    {data&&<>
      <div className="pv-meta"><span>{uiText('سعر صرف الدولار المستخدم')}: <b>1 USD = {fmt(data.fxRate)} {uiText('ل.س')}</b></span><span>{uiText('آخر تحديث')}: <b>{updatedAt?.toLocaleString('en-GB')||'—'}</b></span><span>{uiText('دفعات المخزون المقروءة')}: <b>{fmt(data.sourceCounts.batches)}</b></span><span>{uiText('دفعات ذات كمية موجبة')}: <b>{fmt(data.sourceCounts.positiveBatches)}</b></span><span>{uiText('منتجات لها مخزون')}: <b>{fmt(data.sourceCounts.products)}</b></span><span>{uiText('تحديث تلقائي كل 30 ثانية عند فتح الصفحة')}</span></div>
      <nav className="pv-tabs" aria-label={uiText('أقسام المركز المالي')}>{tabs.map(tab=><button type="button" key={tab.id} className={'pv-tab pv-tab-'+tab.id+(activeTab===tab.id?' active':'')} onClick={()=>setActiveTab(tab.id)}><tab.icon size={17}/><span>{tab.label}</span></button>)}</nav>

      {activeTab==='overview'&&<>
        <div className="pv-kpis">{kpis.map(item=><article className={'pv-kpi '+(item.kind||'')} key={item.label}><div className="pv-kpi-icon"><item.icon size={19}/></div><span>{item.label}</span><strong>{item.value}</strong></article>)}</div>
        <section className="pv-section">
          <div className="pv-section-title"><div><h2>{uiText('ملخص الأصول والالتزامات')}</h2><p>{uiText('المخزون بالتكلفة، النقدية والذمم المدينة مقابل ديون الموردين والأرصدة الدائنة للعملاء.')}</p></div><span className="pv-tag">{uiText('تقييم محاسبي تقديري')}</span></div>
          <div className="pv-balance-grid">
            <div className="pv-balance-card assets"><h3><ArrowUpRight size={17}/> {uiText('الأصول')}</h3>
              <div><span>{uiText('المخزون الصالح للبيع — بالتكلفة')}</span><b>{moneySyp(totals.stockCostSyp)}</b></div>
              <div><span>{uiText('المخزون المنتهي (مُدرج في رأس المال وغير محسوب كأصل قابل للتحصيل)')}</span><b>{moneySyp(totals.expiredCostSyp)}</b></div>
              <div><span>{uiText('رصيد الصندوق')}</span><b>{moneySyp(totals.cashSyp)}</b></div>
              <div><span>{uiText('ذمم العملاء المستحقة')}</span><b>{moneySyp(Math.max(0,totals.receivablesSyp))}</b></div>
              <div><span>{uiText('دفعات مقدمة للموردين')}</span><b>{moneySyp(totals.supplierAdvancesSyp)}</b></div>
              <div><span>{uiText('مبالغ مستحقة من الموردين')}</span><b>{moneySyp(totals.supplierRefundReceivablesSyp)}</b></div>
              <strong><span>{uiText('إجمالي الأصول المعروفة')}</span><b>{moneySyp(totals.stockCostSyp+totals.cashSyp+Math.max(0,totals.receivablesSyp)+totals.supplierAdvancesSyp+totals.supplierRefundReceivablesSyp)}</b></strong>
            </div>
            <div className="pv-balance-card liabilities"><h3><ArrowDownRight size={17}/> {uiText('الالتزامات')}</h3>
              <div><span>{uiText('ديون الموردين بعد خصم الدفعات المقدمة')}</span><b>{moneySyp(totals.supplierPayablesSyp)}</b></div>
              <div><span>{uiText('أرصدة دائنة للعملاء')}</span><b>{moneySyp(totals.customerCreditsSyp)}</b></div>
              <strong><span>{uiText('إجمالي الالتزامات المعروفة')}</span><b>{moneySyp(totals.supplierPayablesSyp+totals.customerCreditsSyp)}</b></strong>
            </div>
            <div className="pv-net-card"><span>{uiText('صافي المركز المالي التقديري')}</span><strong>{moneySyp(totals.netFinancialValueSyp)}</strong><small>{uiText('إجمالي الأصول المعروفة مطروحاً منه الالتزامات المعروفة. المخزون المنتهي يظهر ضمن رأس المال، لكنه لا يُعامل كمخزون قابل للبيع في صافي التصفية.')}</small><div className="pv-net-liquidation"><span>{uiText('صافي المتحصلات التقديرية إذا تم بيع المخزون الصالح للبيع')}</span><b>{moneySyp(totals.netLiquidationValueSyp)}</b></div></div>
          </div>
        </section>
        <div className="pv-summary-foot"><span>{uiText('المنتجات ذات المخزون')}</span><b>{fmt(data.sourceCounts.products)}</b><span>{uiText('إجمالي الوحدات المتبقية')}</span><b>{fmt(totals.totalUnits)}</b><span>{uiText('الدفعات ذات الكمية الموجبة')}</span><b>{fmt(data.sourceCounts.positiveBatches)}</b></div>
        <aside className="pv-guidance"><b>{uiText('ملاحظات مالية مهمة')}</b><span>{uiText('رأس المال يعتمد على تكلفة الشراء الصافية والكمية المتبقية، وليس على سعر البيع.')}</span><span>{uiText('المنتهي يظهر ضمن قيمة المخزون، لكنه لا يدخل في تقدير المتحصلات من البيع.')}</span></aside>
      </>}

      {activeTab==='debts'&&<>
        <div className="pv-debt-kpis">
          <article><span>{uiText('المستحق للموردين')}</span><strong>{moneySyp(totals.supplierPayablesSyp)}</strong><small>{supplierPayables.length} {uiText('مورد لديه رصيد مستحق')}</small></article>
          <article><span>{uiText('المستحق لنا من العملاء')}</span><strong>{moneySyp(Math.max(0,totals.receivablesSyp))}</strong><small>{customerReceivables.length} {uiText('عميل لديه رصيد مستحق')}</small></article>
          <article><span>{uiText('دفعات مقدمة للموردين')}</span><strong>{moneySyp(totals.supplierAdvancesSyp)}</strong><small>{supplierCredits.length} {uiText('مورد لديه رصيد لصالح الصيدلية')}</small></article>
          <article><span>{uiText('أرصدة دائنة للعملاء')}</span><strong>{moneySyp(totals.customerCreditsSyp)}</strong><small>{customerCredits.length} {uiText('عميل لديه رصيد دائن')}</small></article>
        </div>
        <div className="pv-debt-grid">
          <section className="pv-debt-panel">
            <div className="pv-section-title"><div><h2><Building2 size={18}/> {uiText('ديون الموردين')}</h2><p>{uiText('الفواتير والمدفوع والمتبقي والدفعات المقدمة، مع فصل كل عملة.')}</p></div><span className="pv-tag">{supplierRows.length} {uiText('حساب')}</span></div>
            <div className="tableWrap"><table className="pv-table pv-debt-table"><thead><tr><th>{uiText('المورد')}</th><th>{uiText('العملة')}</th><th>{uiText('إجمالي الفواتير')}</th><th>{uiText('المدفوع')}</th><th>{uiText('الرصيد المتبقي')}</th><th>{uiText('رصيد مقدم')}</th><th>{uiText('الصافي بالليرة')}</th></tr></thead><tbody>
              {supplierRows.map((row,index)=><tr key={(row.id||row.supplier_id||row.name)+'-'+row.currency+'-'+index}><td><b>{row.name||'—'}</b><small>{row.phone||''}</small></td><td>{row.currency}</td><td>{moneyNative(row.invoice_total,row.currency)}</td><td>{moneyNative(row.paid_total,row.currency)}</td><td>{moneyNative(row.balance,row.currency)}</td><td>{moneyNative(row.advance_credit,row.currency)}</td><td><b>{moneySyp(Number(row.net_balance||0)*(row.currency==='USD'?data.fxRate:1))}</b></td></tr>)}
            </tbody></table>{!supplierRows.length&&<div className="pv-empty">{uiText('لا توجد حسابات موردين مسجلة.')}</div>}</div>
          </section>
          <section className="pv-debt-panel">
            <div className="pv-section-title"><div><h2><Users size={18}/> {uiText('ديون العملاء')}</h2><p>{uiText('المبالغ التي على العملاء لنا، والأرصدة الدائنة التي علينا ردها أو تسويتها.')}</p></div><span className="pv-tag">{debtorRows.length} {uiText('حساب')}</span></div>
            <div className="tableWrap"><table className="pv-table pv-debt-table"><thead><tr><th>{uiText('العميل')}</th><th>{uiText('العملة')}</th><th>{uiText('إجمالي المدين')}</th><th>{uiText('إجمالي الدائن')}</th><th>{uiText('الرصيد الصافي')}</th><th>{uiText('المقابل بالليرة')}</th><th>{uiText('عدد الحركات')}</th></tr></thead><tbody>
              {debtorRows.map((row,index)=><tr key={row.debtor_id+'-'+row.currency+'-'+index}><td><b>{row.debtor_name||'—'}</b><small>{row.phone||''}</small></td><td>{row.currency}</td><td>{moneyNative(row.debit_total,row.currency)}</td><td>{moneyNative(row.credit_total,row.currency)}</td><td className={Number(row.balance_native)>=0?'pv-positive':'pv-negative'}><b>{moneyNative(row.balance_native,row.currency)}</b></td><td>{moneySyp(row.balance_syp)}</td><td>{fmt(row.transaction_count)}</td></tr>)}
            </tbody></table>{!debtorRows.length&&<div className="pv-empty">{uiText('لا توجد ذمم عملاء مسجلة.')}</div>}</div>
          </section>
        </div>
        <p className="pv-debt-note">{uiText('الأرصدة بالدولار تُعرض بعملتها الأصلية، ويُعاد تقييم صافي الرصيد بسعر الصرف الحالي. لا نجمع الدولار والليرة قبل التحويل حتى لا تختلط العملات.')}</p>
      </>}

      {activeTab==='inventory'&&<>
        <section className="pv-section">
          <div className="pv-section-title"><div><h2>{uiText('رأس مال المخزون وتفاصيل الأصناف')}</h2><p>{uiText('قيمة جميع الكميات المتبقية × تكلفة الشراء الصافية، مع فصل المنتهي عن القابل للبيع.')}</p></div></div>
          <div className="pv-stat-strip">
            <div><span>{uiText('إجمالي الوحدات المتبقية')}</span><b>{fmt(totals.totalUnits)}</b></div>
            <div><span>{uiText('رأس مال المخزون الكامل بالتكلفة')}</span><b>{moneySyp(totals.totalStockCostSyp)}</b></div>
            <div><span>{uiText('تكلفة المخزون الصالح للبيع')}</span><b>{moneySyp(totals.stockCostSyp)}</b></div>
            <div><span>{uiText('قيمة المخزون المنتهي بالتكلفة')}</span><b>{moneySyp(totals.expiredCostSyp)}</b></div>
            <div><span>{uiText('تكلفة مخزون بلا سعر بيع')}</span><b>{moneySyp(totals.unpricedStockCostSyp)}</b></div>
            <div><span>{uiText('تكلفة المخزون بالدولار الأصلي')}</span><b>{'$'+fmt(totals.stockOriginalUsd)}</b></div>
            <div><span>{uiText('قيمة الدولار المحوّلة بسعر اليوم')}</span><b>{moneySyp(totals.stockUsdConvertedSyp)}</b></div>
            <div><span>{uiText('تكلفة المخزون بالليرة')}</span><b>{moneySyp(totals.stockOriginalSyp)}</b></div>
          </div>
          {(data.diagnostics.missingProductCount||data.diagnostics.missingPurchaseItemCount||data.diagnostics.missingPurchaseLinkCount||data.diagnostics.invalidCostCount||data.diagnostics.zeroSalePriceCount>0)&&<div className="pv-warning"><AlertTriangle size={18}/><div><b>{uiText('توجد سجلات تحتاج مراجعة قبل اعتماد التقييم النهائي')}</b><p>{uiText('منتجات غير مرتبطة')}: {data.diagnostics.missingProductCount} · {uiText('بنود شراء مفقودة')}: {data.diagnostics.missingPurchaseItemCount} · {uiText('دفعات بلا رابط شراء')}: {data.diagnostics.missingPurchaseLinkCount} · {uiText('تكاليف غير محسومة')}: {data.diagnostics.invalidCostCount} · {uiText('دفعات بلا سعر بيع')}: {data.diagnostics.zeroSalePriceCount}. {uiText('لا نخمن أسعاراً لهذه السجلات.')}</p></div></div>}
          <div className="pv-table-tools"><div className="pv-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={uiText('ابحث باسم الدواء أو الباركود')}/></div><div className="pv-filters"><button className={scope==='all'?'active':''} onClick={()=>setScope('all')}>{uiText('الكل')}</button><button className={scope==='active'?'active':''} onClick={()=>setScope('active')}>{uiText('الصالح للبيع')}</button><button className={scope==='expired'?'active':''} onClick={()=>setScope('expired')}>{uiText('المنتهي')}</button></div></div>
          <div className="tableWrap"><table className="pv-table"><thead><tr><th>{uiText('اسم الدواء')}</th><th>{uiText('الكمية')}</th><th>{uiText('تكلفة الوحدة الفعلية')}</th><th>{uiText('قيمة التكلفة')}</th><th>{uiText('قيمة البيع')}</th><th>{uiText('الربح المتوقع')}</th><th>{uiText('الصلاحية')}</th></tr></thead><tbody>{visibleRows.map(row=><tr key={row.batchId}><td><b>{row.productName}</b><small>{row.barcode||'—'}</small></td><td>{fmt(row.quantity)}</td><td>{moneySyp(row.unitCostSyp)}</td><td>{moneySyp(row.costSyp)}</td><td>{row.saleValueSyp==null?uiText('غير مسعّر'):moneySyp(row.saleValueSyp)}</td><td className={row.expectedProfitSyp==null?'':row.expectedProfitSyp>=0?'pv-positive':'pv-negative'}>{row.expectedProfitSyp==null?'—':moneySyp(row.expectedProfitSyp)}</td><td>{row.expiryDate||'—'}{row.expired&&<em>{uiText('منتهي')}</em>}</td></tr>)}</tbody></table>{!visibleRows.length&&<div className="pv-empty">{uiText('لا توجد نتائج مطابقة.')}</div>}</div>
          <div className="pv-pagination"><span>{uiText('عرض')} {filteredRows.length?fmt(page*100+1):0}–{fmt(Math.min((page+1)*100,filteredRows.length))} {uiText('من')} {fmt(filteredRows.length)} {uiText('دفعة')}</span><div><button type="button" className="secondaryAction" disabled={page===0} onClick={()=>setPage(p=>Math.max(0,p-1))}>{uiText('السابق')}</button><span>{fmt(page+1)} / {fmt(pageCount)}</span><button type="button" className="secondaryAction" disabled={page>=pageCount-1} onClick={()=>setPage(p=>Math.min(pageCount-1,p+1))}>{uiText('التالي')}</button></div></div>
        </section>
      </>}

      <footer className="pv-footnote">{uiText('مصادر البيانات: دفعات المخزون، بنود الشراء، أسعار المنتجات، الصندوق، حركات ديون العملاء، وحسابات الموردين. لا تُجرى أي كتابة على قاعدة البيانات عند فتح هذا المركز.')}</footer>
    </>}
  </section></LocalizedTree>;
}
