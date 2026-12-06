import React,{useCallback,useEffect,useMemo,useState} from 'react';
import {Activity,AlertTriangle,Calculator,Download,RefreshCw,Search,Wallet,Package,TrendingUp,Receipt,ArrowDownRight,ArrowUpRight} from 'lucide-react';
import {calculatePharmacyValuation} from './pharmacyValuationMath.js';
import {uiText} from './systemLocale.js';
import './PHARMACY_VALUATION.css';

const PAGE_SIZE=500;
async function readAll(client,table,columns){
  const out=[];
  for(let offset=0;;offset+=PAGE_SIZE){
    const {data,error}=await client.from(table).select(columns).range(offset,offset+PAGE_SIZE-1);
    if(error)throw error;
    const page=data||[];
    out.push(...page);
    if(page.length<PAGE_SIZE)break;
    if(offset>100000)throw new Error('توقف تحميل البيانات لحماية النظام من تكرار غير منتهٍ');
  }
  return out;
}
async function readByIds(client,table,columns,ids){
  const out=[];
  for(let i=0;i<ids.length;i+=200){
    const {data,error}=await client.from(table).select(columns).in('id',ids.slice(i,i+200));
    if(error)throw error;
    out.push(...(data||[]));
  }
  return out;
}
const fmt=value=>new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(Number(value)||0);
const percent=value=>value==null?'—':new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(value)+'%';
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const moneySyp=value=>fmt(value)+' ل.س';

export default function PharmacyValuation({supabase}){
  const [data,setData]=useState(null),[busy,setBusy]=useState(true),[error,setError]=useState('');
  const [query,setQuery]=useState(''),[scope,setScope]=useState('all'),[updatedAt,setUpdatedAt]=useState(null);

  const load=useCallback(async()=>{
    if(!supabase){setError('اتصال قاعدة البيانات غير متاح');setBusy(false);return}
    setBusy(true);setError('');
    try{
      const [batches,currencyResult,cashResult,supplierResult,debtorTransactions]=await Promise.all([
        readAll(supabase,'batches','id,product_id,batch_number,quantity,purchase_price,purchase_currency,purchase_fx_rate,original_purchase_price,purchase_item_id,expiry_date'),
        supabase.rpc('admin_get_currency_settings'),
        supabase.rpc('admin_cashbox_summary_v2'),
        supabase.rpc('admin_currency_supplier_debt_list_v1'),
        readAll(supabase,'debtor_transactions','debit,credit,currency,fx_rate,amount_syp')
      ]);
      if(currencyResult.error)throw currencyResult.error;
      if(cashResult.error)throw cashResult.error;
      if(supplierResult.error)throw supplierResult.error;
      const fx=Number(currencyResult.data?.usd_to_syp);
      if(!Number.isFinite(fx)||fx<=0)throw new Error('سعر صرف الدولار غير صالح؛ أوقفنا التقييم حتى لا تظهر قيمة مالية مضللة');
      const productIds=[...new Set(batches.map(x=>x.product_id).filter(Boolean))];
      const itemIds=[...new Set(batches.map(x=>x.purchase_item_id).filter(Boolean))];
      const [products,purchaseItems]=await Promise.all([
        readByIds(supabase,'products','id,name,barcode,active,sale_price,sale_currency,parts_per_unit',productIds),
        readByIds(supabase,'purchase_items','id,quantity,bonus_quantity,purchase_price,purchase_price_syp,purchase_currency,purchase_fx_rate',itemIds)
      ]);
      const suppliers=Array.isArray(supplierResult.data)?supplierResult.data:[];
      const valuation=calculatePharmacyValuation({
        batches,products,purchaseItems,fxRate:fx,
        cashBalance:cashResult.data?.balance,
        debtorTransactions,supplierBalances:suppliers,today:todayKey()
      });
      setData({...valuation,sourceCounts:{batches:batches.length,products:products.length,purchaseItems:purchaseItems.length,debtorTransactions:debtorTransactions.length,suppliers:suppliers.length},currencyUpdatedAt:currencyResult.data?.updated_at});
      setUpdatedAt(new Date());
    }catch(e){setError(e?.message||'تعذر حساب التقييم المالي');setData(null)}
    finally{setBusy(false)}
  },[supabase]);

  useEffect(()=>{load()},[load]);
  const totals=data?.totals||{};
  const visibleRows=useMemo(()=>{
    if(!data)return[];
    const q=query.trim().toLowerCase();
    return data.rows.filter(row=>(scope==='expired'?row.expired:scope==='active'?!row.expired:true)&&(!q||row.productName.toLowerCase().includes(q)||row.barcode.toLowerCase().includes(q))).sort((a,b)=>(b.costSyp||0)-(a.costSyp||0)).slice(0,200);
  },[data,query,scope]);

  const exportCsv=()=>{
    if(!data)return;
    const lines=[[uiText('اسم الدواء'),'الباركود',uiText('الكمية'),'تكلفة الوحدة الفعلية ل.س','قيمة التكلفة ل.س','قيمة البيع ل.س','الربح المتوقع ل.س',uiText('الصلاحية')]];
    for(const row of data.rows)lines.push([row.productName,row.barcode,row.quantity,row.unitCostSyp,row.costSyp,row.saleValueSyp??'',row.expectedProfitSyp??'',row.expiryDate||'']);
    const csv='\ufeff'+lines.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='pharmacy-abdulhadi-valuation-'+todayKey()+'.csv';a.click();URL.revokeObjectURL(url);
  };

  const kpis=[
    {label:uiText('رأس مال المخزون الصالح للبيع'),value:moneySyp(totals.stockCostSyp),icon:Package,kind:'primary'},
    {label:uiText('قيمة بيع المخزون المسعّر'),value:moneySyp(totals.saleValueSyp),icon:TrendingUp},
    {label:uiText('الربح الإجمالي المتوقع'),value:moneySyp(totals.grossExpectedProfitSyp),icon:Calculator,kind:totals.grossExpectedProfitSyp>=0?'positive':'negative'},
    {label:uiText('هامش الربح من المبيعات'),value:percent(totals.grossMarginPercent),icon:Activity},
    {label:uiText('النقدية في الصندوق'),value:moneySyp(totals.cashSyp),icon:Wallet},
    {label:uiText('صافي قيمة الصيدلية التقديرية'),value:moneySyp(totals.netFinancialValueSyp),icon:Receipt,kind:'primary'},
    {label:uiText('صافي المبلغ المتوقع بعد بيع المخزون'),value:moneySyp(totals.netLiquidationValueSyp),icon:TrendingUp,kind:'positive'}
  ];

  return <section className="pharmacyValuation" dir="rtl">
    <header className="pv-head">
      <div><span className="pv-eyebrow">PHARMACY FINANCIAL INTELLIGENCE</span><h1>{uiText('المركز المالي وتقييم الصيدلية')}</h1><p>{uiText('قيمة المخزون، الربح المتوقع، النقدية، الذمم، وصافي المركز المالي — قراءة فقط دون تعديل السجلات')}</p></div>
      <div className="pv-actions"><button type="button" className="secondaryAction" onClick={exportCsv} disabled={!data}><Download size={16}/> {uiText("تصدير التفاصيل")}</button><button type="button" className="primary" onClick={load} disabled={busy}><RefreshCw size={16} className={busy?'pv-spin':''}/> {uiText("تحديث التقييم")}</button></div>
    </header>
    {error&&<div className="pv-error"><AlertTriangle size={18}/><span>{error}</span></div>}
    {busy&&!data&&<div className="pv-loading"><span className="pv-loader"/> {uiText("جارٍ قراءة المخزون والحسابات ومطابقة البيانات...")}</div>}
    {data&&<>
      <div className="pv-meta"><span>{uiText("سعر صرف الدولار المستخدم")}: <b>1 USD = {fmt(data.fxRate)} ل.س</b></span><span>{uiText('آخر تحديث')}: {updatedAt?.toLocaleString('en-GB')||'—'}</span><span>{uiText('البيانات مقروءة مباشرة من قاعدة الصيدلية')}</span></div>
      <div className="pv-kpis">{kpis.map((item,i)=><article className={'pv-kpi '+(item.kind||'')} key={item.label}><div className="pv-kpi-icon"><item.icon size={19}/></div><span>{item.label}</span><strong>{item.value}</strong>{i===2&&<small>{uiText('قيمة البيع − تكلفة المخزون القابل للبيع ذي سعر بيع معروف')}</small>}</article>)}</div>
      <section className="pv-section">
        <div className="pv-section-title"><div><h2>{uiText('تفصيل صافي قيمة الصيدلية')}</h2><p>{uiText('حساب الأصول والالتزامات المعروفة في النظام، وليس تقديراً لسعر بيع النشاط التجاري أو السمعة التجارية')}</p></div><span className="pv-tag">{uiText('تقييم محاسبي تقديري')}</span></div>
        <div className="pv-balance-grid">
          <div className="pv-balance-card assets"><h3><ArrowUpRight size={17}/> {uiText('الأصول')}</h3><div><span>{uiText('المخزون الصالح للبيع — بالتكلفة')}</span><b>{moneySyp(totals.stockCostSyp)}</b></div><div><span>{uiText('رصيد الصندوق')}</span><b>{moneySyp(totals.cashSyp)}</b></div><div><span>{uiText('ذمم العملاء المستحقة')}</span><b>{moneySyp(Math.max(0,totals.receivablesSyp))}</b></div><div><span>{uiText('دفعات مقدمة للموردين (صافي)')}</span><b>{moneySyp(totals.supplierAdvancesSyp)}</b></div><div><span>{uiText('مبالغ مستحقة من الموردين')}</span><b>{moneySyp(totals.supplierRefundReceivablesSyp)}</b></div><strong><span>{uiText('إجمالي الأصول المعروفة')}</span><b>{moneySyp(totals.stockCostSyp+totals.cashSyp+Math.max(0,totals.receivablesSyp)+totals.supplierAdvancesSyp+totals.supplierRefundReceivablesSyp)}</b></strong></div>
          <div className="pv-balance-card liabilities"><h3><ArrowDownRight size={17}/> {uiText('الالتزامات')}</h3><div><span>{uiText('ديون الموردين بعد خصم الدفعات المقدمة')}</span><b>{moneySyp(totals.supplierPayablesSyp)}</b></div><strong><span>{uiText('إجمالي الالتزامات المعروفة')}</span><b>{moneySyp(totals.supplierPayablesSyp)}</b></strong></div>
          <div className="pv-net-card"><span>{uiText('صافي المركز المالي التقديري')}</span><strong>{moneySyp(totals.netFinancialValueSyp)}</strong><small>{uiText('الأصول المعروفة − الالتزامات المعروفة. لا يشمل الأصول الثابتة أو الإيجارات أو الالتزامات غير المسجلة.')}</small><div className="pv-net-liquidation"><span>{uiText('صافي المتحصلات التقديرية إذا تم بيع المخزون بالأسعار الحالية')}</span><b>{moneySyp(totals.netLiquidationValueSyp)}</b></div></div>
        </div>
      </section>
      <section className="pv-section">
        <div className="pv-section-title"><div><h2>{uiText('تفاصيل المخزون والربحية')}</h2><p>{uiText('تُحسب تكلفة البونص بتوزيع تكلفة الوحدات المدفوعة على الكمية المدفوعة والمجانية المرتبطة ببند الشراء نفسه.')}</p></div></div>
        <div className="pv-stat-strip"><div><span>{uiText('إجمالي الوحدات المتبقية')}</span><b>{fmt(totals.totalUnits)}</b></div><div><span>{uiText('وحدات البونص المقدّرة ضمن الرصيد')}</span><b>{fmt(totals.bonusUnitsOnHand)}</b></div><div><span>{uiText('قيمة المخزون المنتهي بالتكلفة')}</span><b>{moneySyp(totals.expiredCostSyp)}</b></div><div><span>{uiText('تكلفة مخزون بلا سعر بيع')}</span><b>{moneySyp(totals.unpricedStockCostSyp)}</b></div><div><span>{uiText('تكلفة الشراء الأصلية بالدولار')}</span><b>{'$'+fmt(totals.stockOriginalUsd)}</b></div><div><span>{uiText('تكلفة الشراء الأصلية بالليرة')}</span><b>{moneySyp(totals.stockOriginalSyp)}</b></div></div>
        {(data.diagnostics.missingProductCount||data.diagnostics.missingPurchaseItemCount||data.diagnostics.invalidCostCount||data.diagnostics.negativeBatchCount||data.diagnostics.zeroSalePriceCount>0)&&<div className="pv-warning"><AlertTriangle size={18}/><div><b>{uiText('توجد سجلات تحتاج مراجعة قبل اعتماد التقييم النهائي')}</b><p>{uiText('منتجات غير مرتبطة')}: {data.diagnostics.missingProductCount} · {uiText('بنود شراء مفقودة')}: {data.diagnostics.missingPurchaseItemCount} · {uiText('تكاليف غير محسومة')}: {data.diagnostics.invalidCostCount} · {uiText('دفعات بكميات سالبة')}: {data.diagnostics.negativeBatchCount} · {uiText('دفعات بلا سعر بيع')}: {data.diagnostics.zeroSalePriceCount}. {uiText('لا نخمن أسعاراً لهذه السجلات.')}</p></div></div>}
        <div className="pv-table-tools"><div className="pv-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={uiText("ابحث باسم الدواء أو الباركود")}/></div><div className="pv-filters"><button className={scope==='all'?'active':''} onClick={()=>setScope('all')}>{uiText('الكل')}</button><button className={scope==='active'?'active':''} onClick={()=>setScope('active')}>{uiText('الصالح للبيع')}</button><button className={scope==='expired'?'active':''} onClick={()=>setScope('expired')}>{uiText('المنتهي')}</button></div></div>
        <div className="tableWrap"><table className="pv-table"><thead><tr><th>{uiText('اسم الدواء')}</th><th>{uiText('الكمية')}</th><th>{uiText('تكلفة الوحدة الفعلية')}</th><th>{uiText('عملة الشراء')}</th><th>{uiText('التكلفة الأصلية')}</th><th>{uiText('قيمة التكلفة')}</th><th>{uiText('قيمة البيع')}</th><th>{uiText('الربح المتوقع')}</th><th>{uiText('الصلاحية')}</th></tr></thead><tbody>{visibleRows.map(row=><tr key={row.batchId}><td><b>{row.productName}</b><small>{row.barcode||'—'}</small></td><td>{fmt(row.quantity)}</td><td>{fmt(row.unitCostSyp)} {uiText('ل.س')}</td><td>{row.purchaseCurrency||'SYP'}</td><td>{row.purchaseCurrency==='USD'?'$'+fmt(row.costOriginal):moneySyp(row.costOriginal)}</td><td>{moneySyp(row.costSyp)}</td><td>{row.saleValueSyp==null?uiText('غير مسعّر'):moneySyp(row.saleValueSyp)}</td><td className={row.expectedProfitSyp==null?'':row.expectedProfitSyp>=0?'pv-positive':'pv-negative'}>{row.expectedProfitSyp==null?'—':moneySyp(row.expectedProfitSyp)}</td><td>{row.expiryDate||'—'}{row.expired&&<em>{uiText('منتهي')}</em>}</td></tr>)}</tbody></table>{!visibleRows.length&&<div className="pv-empty">{uiText('لا توجد نتائج مطابقة.')}</div>}{visibleRows.length===200&&<div className="pv-empty">{uiText('يعرض أول 200 نتيجة. استخدم البحث لتضييق النتائج أو صدّر الملف الكامل.')}</div>}</div>
      </section>
      <footer className="pv-footnote">{uiText('مصادر البيانات: دفعات المخزون، بنود الشراء، أسعار المنتجات، الصندوق، حركات ديون العملاء، وحسابات الموردين. لا يتوفر في بنية الدفعات حقل مستقل للتالف؛ لذلك يجب تسجيل التالف أو استبعاده من المخزون قبل اعتماد التقييم النهائي. لا تُجرى أي كتابة على قاعدة البيانات عند فتح هذا المركز.')}</footer>
    </>}
  </section>;
}
+fmt(totals.stockOriginalUsd)}</b></div><div><span>{uiText('تكلفة الشراء الأصلية بالليرة')}</span><b>{moneySyp(totals.stockOriginalSyp)}</b></div></div>
        {(data.diagnostics.missingProductCount||data.diagnostics.missingPurchaseItemCount||data.diagnostics.invalidCostCount||data.diagnostics.zeroSalePriceCount>0)&&<div className="pv-warning"><AlertTriangle size={18}/><div><b>{uiText('توجد سجلات تحتاج مراجعة قبل اعتماد التقييم النهائي')}</b><p>{uiText('منتجات غير مرتبطة')}: {data.diagnostics.missingProductCount} · {uiText('بنود شراء مفقودة')}: {data.diagnostics.missingPurchaseItemCount} · {uiText('تكاليف غير محسومة')}: {data.diagnostics.invalidCostCount} · {uiText('دفعات بلا سعر بيع')}: {data.diagnostics.zeroSalePriceCount}. {uiText('لا نخمن أسعاراً لهذه السجلات.')}</p></div></div>}
        <div className="pv-table-tools"><div className="pv-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={uiText("ابحث باسم الدواء أو الباركود")}/></div><div className="pv-filters"><button className={scope==='all'?'active':''} onClick={()=>setScope('all')}>{uiText('الكل')}</button><button className={scope==='active'?'active':''} onClick={()=>setScope('active')}>{uiText('الصالح للبيع')}</button><button className={scope==='expired'?'active':''} onClick={()=>setScope('expired')}>{uiText('المنتهي')}</button></div></div>
        <div className="tableWrap"><table className="pv-table"><thead><tr><th>{uiText('اسم الدواء')}</th><th>{uiText('الكمية')}</th><th>{uiText('تكلفة الوحدة الفعلية')}</th><th>{uiText('قيمة التكلفة')}</th><th>{uiText('قيمة البيع')}</th><th>{uiText('الربح المتوقع')}</th><th>{uiText('الصلاحية')}</th></tr></thead><tbody>{visibleRows.map(row=><tr key={row.batchId}><td><b>{row.productName}</b><small>{row.barcode||'—'}</small></td><td>{fmt(row.quantity)}</td><td>{fmt(row.unitCostSyp)} {uiText('ل.س')}</td><td>{moneySyp(row.costSyp)}</td><td>{row.saleValueSyp==null?uiText('غير مسعّر'):moneySyp(row.saleValueSyp)}</td><td className={row.expectedProfitSyp==null?'':row.expectedProfitSyp>=0?'pv-positive':'pv-negative'}>{row.expectedProfitSyp==null?'—':moneySyp(row.expectedProfitSyp)}</td><td>{row.expiryDate||'—'}{row.expired&&<em>{uiText('منتهي')}</em>}</td></tr>)}</tbody></table>{!visibleRows.length&&<div className="pv-empty">{uiText('لا توجد نتائج مطابقة.')}</div>}{visibleRows.length===200&&<div className="pv-empty">{uiText('يعرض أول 200 نتيجة. استخدم البحث لتضييق النتائج أو صدّر الملف الكامل.')}</div>}</div>
      </section>
      <footer className="pv-footnote">{uiText('مصادر البيانات: دفعات المخزون، بنود الشراء، أسعار المنتجات، الصندوق، حركات ديون العملاء، وحسابات الموردين. لا تُجرى أي كتابة على قاعدة البيانات عند فتح هذا المركز.')}</footer>
    </>}
  </section>;
}
+fmt(row.costOriginal):moneySyp(row.costOriginal)}</td><td>{moneySyp(row.costSyp)}</td><td>{row.saleValueSyp==null?uiText('غير مسعّر'):moneySyp(row.saleValueSyp)}</td><td className={row.expectedProfitSyp==null?'':row.expectedProfitSyp>=0?'pv-positive':'pv-negative'}>{row.expectedProfitSyp==null?'—':moneySyp(row.expectedProfitSyp)}</td><td>{row.expiryDate||'—'}{row.expired&&<em>{uiText('منتهي')}</em>}</td></tr>)}</tbody></table>{!visibleRows.length&&<div className="pv-empty">{uiText('لا توجد نتائج مطابقة.')}</div>}{visibleRows.length===200&&<div className="pv-empty">{uiText('يعرض أول 200 نتيجة. استخدم البحث لتضييق النتائج أو صدّر الملف الكامل.')}</div>}</div>
      </section>
      <footer className="pv-footnote">{uiText('مصادر البيانات: دفعات المخزون، بنود الشراء، أسعار المنتجات، الصندوق، حركات ديون العملاء، وحسابات الموردين. لا تُجرى أي كتابة على قاعدة البيانات عند فتح هذا المركز.')}</footer>
    </>}
  </section>;
}
+fmt(totals.stockOriginalUsd)}</b></div><div><span>{uiText('تكلفة الشراء الأصلية بالليرة')}</span><b>{moneySyp(totals.stockOriginalSyp)}</b></div></div>
        {(data.diagnostics.missingProductCount||data.diagnostics.missingPurchaseItemCount||data.diagnostics.invalidCostCount||data.diagnostics.zeroSalePriceCount>0)&&<div className="pv-warning"><AlertTriangle size={18}/><div><b>{uiText('توجد سجلات تحتاج مراجعة قبل اعتماد التقييم النهائي')}</b><p>{uiText('منتجات غير مرتبطة')}: {data.diagnostics.missingProductCount} · {uiText('بنود شراء مفقودة')}: {data.diagnostics.missingPurchaseItemCount} · {uiText('تكاليف غير محسومة')}: {data.diagnostics.invalidCostCount} · {uiText('دفعات بلا سعر بيع')}: {data.diagnostics.zeroSalePriceCount}. {uiText('لا نخمن أسعاراً لهذه السجلات.')}</p></div></div>}
        <div className="pv-table-tools"><div className="pv-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={uiText("ابحث باسم الدواء أو الباركود")}/></div><div className="pv-filters"><button className={scope==='all'?'active':''} onClick={()=>setScope('all')}>{uiText('الكل')}</button><button className={scope==='active'?'active':''} onClick={()=>setScope('active')}>{uiText('الصالح للبيع')}</button><button className={scope==='expired'?'active':''} onClick={()=>setScope('expired')}>{uiText('المنتهي')}</button></div></div>
        <div className="tableWrap"><table className="pv-table"><thead><tr><th>{uiText('اسم الدواء')}</th><th>{uiText('الكمية')}</th><th>{uiText('تكلفة الوحدة الفعلية')}</th><th>{uiText('قيمة التكلفة')}</th><th>{uiText('قيمة البيع')}</th><th>{uiText('الربح المتوقع')}</th><th>{uiText('الصلاحية')}</th></tr></thead><tbody>{visibleRows.map(row=><tr key={row.batchId}><td><b>{row.productName}</b><small>{row.barcode||'—'}</small></td><td>{fmt(row.quantity)}</td><td>{fmt(row.unitCostSyp)} {uiText('ل.س')}</td><td>{moneySyp(row.costSyp)}</td><td>{row.saleValueSyp==null?uiText('غير مسعّر'):moneySyp(row.saleValueSyp)}</td><td className={row.expectedProfitSyp==null?'':row.expectedProfitSyp>=0?'pv-positive':'pv-negative'}>{row.expectedProfitSyp==null?'—':moneySyp(row.expectedProfitSyp)}</td><td>{row.expiryDate||'—'}{row.expired&&<em>{uiText('منتهي')}</em>}</td></tr>)}</tbody></table>{!visibleRows.length&&<div className="pv-empty">{uiText('لا توجد نتائج مطابقة.')}</div>}{visibleRows.length===200&&<div className="pv-empty">{uiText('يعرض أول 200 نتيجة. استخدم البحث لتضييق النتائج أو صدّر الملف الكامل.')}</div>}</div>
      </section>
      <footer className="pv-footnote">{uiText('مصادر البيانات: دفعات المخزون، بنود الشراء، أسعار المنتجات، الصندوق، حركات ديون العملاء، وحسابات الموردين. لا تُجرى أي كتابة على قاعدة البيانات عند فتح هذا المركز.')}</footer>
    </>}
  </section>;
}
