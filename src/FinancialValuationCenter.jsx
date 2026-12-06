import React,{useEffect,useMemo,useState} from 'react';
import {RefreshCw,Wallet,Package,TrendingUp,AlertTriangle,Calculator,Coins} from 'lucide-react';

const fmt=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(Number(n)||0);
const today=()=>new Date().toISOString().slice(0,10);
async function allRows(client,table,columns,order='id'){
  const rows=[]; let from=0;
  while(true){const {data,error}=await client.from(table).select(columns).order(order,{ascending:true}).range(from,from+999);if(error)throw error;rows.push(...(data||[]));if(!data||data.length<1000)break;from+=data.length;if(from>100000)throw new Error('تجاوز حد تحميل سجلات التقييم');}
  return rows;
}
function Metric({label,value,sub,icon:Icon,tone=''}){return <div className="kpi" style={{minHeight:112}}><div><span>{label}</span><strong style={{color:tone||'inherit',fontSize:'clamp(18px,2vw,25px)'}}>{value}</strong>{sub&&<small>{sub}</small>}</div>{Icon&&<Icon size={22}/>}</div>}
export default function FinancialValuationCenter({client}){
 const [data,setData]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[updated,setUpdated]=useState(null),[showRows,setShowRows]=useState(false);
 const load=async()=>{
  setBusy(true);setError('');
  try{
   const [products,batches,cash,debts,debtorRows,settings,purchaseItems]=await Promise.all([
    allRows(client,'products','id,name,sale_price,sale_currency,active','name'),
    allRows(client,'batches','id,product_id,batch_number,expiry_date,quantity,purchase_price,purchase_currency,purchase_fx_rate,original_purchase_price','id'),
    client.rpc('admin_cashbox_summary_v2',{p_start:null,p_end:null}),
    client.rpc('admin_currency_supplier_debt_list_v1'),
    allRows(client,'debtor_transactions','id,currency,debit,credit,amount_syp,fx_rate','id'),
    client.from('pharmacy_currency_settings').select('usd_to_syp').limit(1).maybeSingle(),
    allRows(client,'purchase_items','id,purchase_id,product_id,batch_id,quantity,bonus_quantity,purchase_price,purchase_currency,purchase_fx_rate,purchase_price_syp','id')
   ]);
   for(const [name,r] of [['الصندوق',cash],['ديون الموردين',debts],['حركات ذمم الزبائن',debtorRows],['سعر الصرف',settings]])if(r.error)throw new Error(name+': '+r.error.message);
   const fx=Number(settings.data?.usd_to_syp);if(!(fx>0))throw new Error('سعر تصريف الدولار غير صالح أو غير مسجل');
   const pmap=new Map(products.map(p=>[p.id,p]));
   const now=today();
   const detail=batches.map(b=>{
    const p=pmap.get(b.product_id)||{};
    const qty=Number(b.quantity)||0, unitCost=Number(b.purchase_price)||0;
    const cost=qty*unitCost;
    const expired=!!b.expiry_date&&b.expiry_date<now;
    const saleUnit=Number(p.sale_price)||0;
    const saleCurrency=String(p.sale_currency||'SYP').toUpperCase();
    const saleUnitSyp=saleCurrency==='USD'?saleUnit*fx:saleUnit;
    return {...b,name:p.name||'صنف غير معروف',qty,unitCost,cost,expired,saleUnitSyp,saleValue:expired?0:qty*saleUnitSyp,realizableCost:expired?0:cost,profit:expired?0:qty*saleUnitSyp-cost,missingProduct:!p.id};
   }).filter(x=>x.qty!==0);
   const sum=(arr,key)=>arr.reduce((a,x)=>a+(Number(x[key])||0),0);
   const stockCost=sum(detail,'cost'),expiredCost=sum(detail.filter(x=>x.expired),'cost');
   const stockOriginalUsd=detail.filter(x=>String(x.purchase_currency||'SYP').toUpperCase()==='USD').reduce((a,x)=>a+x.qty*(Number(x.original_purchase_price)||0),0);
   const stockOriginalSyp=detail.filter(x=>String(x.purchase_currency||'SYP').toUpperCase()!=='USD').reduce((a,x)=>a+x.cost,0);
   const usable=detail.filter(x=>!x.expired);
   const saleValue=sum(usable,'saleValue'),usableCost=sum(usable,'cost');
   const cashBalance=Number(cash.data?.balance)||0;
   if(debtorRows.some(x=>x.amount_syp==null&&String(x.currency||'SYP').toUpperCase()==='USD'&&!(Number(x.fx_rate)>0)))throw new Error('يوجد رصيد زبون بالدولار بلا سعر تحويل محفوظ؛ أوقفنا صافي التقييم حتى لا نظهر رقماً ناقصاً');
   const receivables=debtorRows.reduce((a,x)=>{const raw=(Number(x.debit)||0)-(Number(x.credit)||0);const syp=x.amount_syp==null?raw*(String(x.currency||'SYP').toUpperCase()==='USD'?(Number(x.fx_rate)||0):1):Math.sign(raw)*Math.abs(Number(x.amount_syp)||0);return a+syp;},0);
   let supplierRows=debts.data;
   if(typeof supplierRows==='string'){try{supplierRows=JSON.parse(supplierRows)}catch{supplierRows=[]}}
   if(!Array.isArray(supplierRows))supplierRows=Array.isArray(supplierRows?.rows)?supplierRows.rows:[];
   const supplierLiabilities=supplierRows.reduce((a,x)=>a+(Number(x.net_balance??(Number(x.balance||0)-Number(x.advance_credit||0))) * (String(x.currency||'SYP').toUpperCase()==='USD'?fx:1)),0);
   const purchaseMap=new Map(purchaseItems.map(x=>[x.id,x]));
   const bonusLines=purchaseItems.filter(x=>Number(x.bonus_quantity)>0);
   const bonusUnits=bonusLines.reduce((a,x)=>a+Number(x.bonus_quantity||0),0);
   const bonusUnlinked=bonusLines.filter(x=>!x.batch_id).length;
   const netStock=usableCost;
   const netFinancial=netStock+cashBalance+receivables-supplierLiabilities;
   const audit={negativeQty:detail.filter(x=>x.qty<0).length,missingProduct:detail.filter(x=>x.missingProduct).length,missingBatchLink:bonusUnlinked,bonusLines:bonusLines.length,bonusUnits,expiredBatches:detail.filter(x=>x.expired).length,missingPrices:usable.filter(x=>!(x.saleUnitSyp>0)).length};
   setData({fx,detail,stockCost,expiredCost,usableCost,saleValue,stockOriginalUsd,stockOriginalSyp,profit:saleValue-usableCost,margin:saleValue>0?(saleValue-usableCost)/saleValue*100:0,cashBalance,receivables,supplierLiabilities,netFinancial,audit,units:sum(detail,'qty'),batchCount:detail.length,productCount:new Set(detail.map(x=>x.product_id)).size,bonusLines,updatedAt:new Date().toISOString()});
   setUpdated(new Date());
  }catch(e){setError(e?.message||String(e));setData(null)}finally{setBusy(false)}
 };
 useEffect(()=>{load()},[client]);
 const rows=useMemo(()=>data?.detail.slice().sort((a,b)=>b.profit-a.profit)||[],[data]);
 return <section className="page financialValuation" style={{display:'grid',gap:18}}>
  <header className="pageHeader"><div><div className="eyebrow">FINANCIAL OVERVIEW</div><h1>المركز المالي وتقييم الصيدلية</h1><p>تقييم المخزون والسيولة والذمم والالتزامات من السجلات الحالية — قراءة فقط</p></div><button className="primary" onClick={load} disabled={busy}><RefreshCw size={16}/>{busy?'جارٍ التحديث…':'تحديث التقييم'}</button></header>
  {error&&<div className="alert alertError" role="alert">{error}</div>}
  {busy&&!data&&<div className="panel">جارٍ قراءة السجلات ومطابقة البيانات…</div>}
  {data&&<>
   <div className="panel" style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}}><Coins size={20}/><b>سعر الصرف المعتمد:</b><strong>{fmt(data.fx)} ل.س لكل دولار</strong><span style={{marginInlineStart:'auto',opacity:.7,fontSize:12}}>آخر تحديث: {updated?.toLocaleString('en-GB')||'—'}</span></div>
   <div className="grid kpiGrid">
    <Metric label="رأس مال المخزون الصالح" value={fmt(data.usableCost)+' ل.س'} sub="تكلفة الدفعات غير المنتهية" icon={Package}/>
    <Metric label="قيمة البيع المتوقعة" value={fmt(data.saleValue)+' ل.س'} sub="بسعر البيع الحالي وبسعر الصرف الحالي" icon={TrendingUp}/>
    <Metric label="الربح الإجمالي المتوقع" value={fmt(data.profit)+' ل.س'} sub={'هامش '+fmt(data.margin)+'% من المبيعات'} icon={Calculator} tone={data.profit>=0?'#16834a':'#c0392b'}/>
    <Metric label="صافي المركز المالي التقديري" value={fmt(data.netFinancial)+' ل.س'} sub="مخزون صالح + صندوق + ذمم زبائن − صافي رصيد الموردين (الدين − السلف)" icon={Wallet}/>
   </div>
   <div className="grid kpiGrid">
     <Metric label="تكلفة المخزون بالدولار الأصلي" value={'$'+fmt(data.stockOriginalUsd)} sub="حسب أسعار الشراء الأصلية للدفعات الدولارية"/>
     <Metric label="تكلفة المخزون بالليرة الأصلية" value={fmt(data.stockOriginalSyp)+' ل.س'} sub="للدفعات المشتراة بالليرة"/>
     <Metric label="قيمة المخزون بكامل حالته" value={fmt(data.stockCost)+' ل.س'} sub="بعد تحويل تكاليف الدفعات بسعر صرف الشراء المخزن"/>
    <Metric label="تكلفة المنتهي الصلاحية" value={fmt(data.expiredCost)+' ل.س'} sub="مستبعد من قيمة البيع وصافي الأصول"/>
    <Metric label="رصيد الصندوق" value={fmt(data.cashBalance)+' ل.س'} sub="حسب حركات الصندوق المسجلة"/>
    <Metric label="ذمم الزبائن" value={fmt(data.receivables)+' ل.س'} sub="الأرصدة المدينة الموجبة فقط"/>
   </div>
   <div className="grid kpiGrid">
    <Metric label="صافي ديون الموردين" value={fmt(data.supplierLiabilities)+' ل.س'} sub="بعد احتساب السلف حسب عملة كل مورد"/>
    <Metric label="عدد الوحدات في الدفعات" value={fmt(data.units)} sub={data.batchCount+' دفعة / '+data.productCount+' صنف'}/>
    <Metric label="ربح المخزون القابل للبيع" value={fmt(data.profit)+' ل.س'} sub="قيمة البيع ناقص التكلفة"/>
    <Metric label="هامش الربح" value={fmt(data.margin)+'%'} sub="الربح ÷ قيمة البيع"/>
   </div>
   <div className="panel"><h3>فحص جودة بيانات التقييم</h3><div className="grid kpiGrid">
    <Metric label="دفعات منتهية" value={fmt(data.audit.expiredBatches)}/>
    <Metric label="أصناف بلا سعر بيع" value={fmt(data.audit.missingPrices)}/>
    <Metric label="دفعات مرتبطة بصنف مفقود" value={fmt(data.audit.missingProduct)}/>
    <Metric label="سطور بونص بلا دفعة مرتبطة" value={fmt(data.audit.missingBatchLink)} sub={fmt(data.audit.bonusUnits)+' وحدة بونص مسجلة'}/>
   </div><p style={{fontSize:13,opacity:.75}}>تنبيه: لا تتم إضافة البونص مرة ثانية إلى كميات الدفعات؛ تتم مراجعة ارتباطه فقط لتجنب مضاعفة الكميات. لا يوجد في بنية الدفعات حقل مستقل للتالف، لذلك لا يمكن استبعاده تلقائياً من التقييم قبل تسجيله/تمييزه. الربح هنا تقديري قبل المصاريف التشغيلية والضرائب والخصومات المستقبلية.</p></div>
   <div className="panel"><div style={{display:'flex',justifyContent:'space-between',gap:12,alignItems:'center',flexWrap:'wrap'}}><h3>تفاصيل قيمة المخزون حسب الدفعة</h3><button onClick={()=>setShowRows(x=>!x)}>{showRows?'إخفاء التفاصيل':'عرض التفاصيل'}</button></div>{showRows&&<div style={{overflowX:'auto'}}><table className="dataTable"><thead><tr><th>الدواء</th><th>الكمية</th><th>الصلاحية</th><th>تكلفة الوحدة</th><th>عملة الشراء</th><th>التكلفة الأصلية</th><th>تكلفة المخزون</th><th>قيمة البيع</th><th>الربح المتوقع</th></tr></thead><tbody>{rows.map(x=><tr key={x.id}><td>{x.name}</td><td>{fmt(x.qty)}</td><td>{x.expiry_date||'—'} {x.expired?'(منتهي)':''}</td><td>{fmt(x.unitCost)}</td><td>{x.purchase_currency||'SYP'}</td><td>{x.purchase_currency==='USD'?'<td>{fmt(x.saleValue)}</td><td>{fmt(x.profit)}</td></tr>)}</tbody></table></div>}</div>
  </>}
 </section>;
}
+fmt(data.stockOriginalUsd)} sub="حسب أسعار الشراء الأصلية للدفعات الدولارية"/>
    <Metric label="تكلفة المخزون بالليرة الأصلية" value={fmt(data.stockOriginalSyp)+' ل.س'} sub="للدفعات المشتراة بالليرة"/>
    <Metric label="قيمة المخزون بكامل حالته" value={fmt(data.stockCost)+' ل.س'} sub="تكلفة الدفعات بعد تحويلها بسعر صرف الشراء المخزن"/>
    <Metric label="تكلفة المنتهي الصلاحية" value={fmt(data.expiredCost)+' ل.س'} sub="مستبعد من قيمة البيع وصافي الأصول"/>
    <Metric label="رصيد الصندوق" value={fmt(data.cashBalance)+' ل.س'} sub="حسب حركات الصندوق المسجلة"/>
    <Metric label="ذمم الزبائن" value={fmt(data.receivables)+' ل.س'} sub="الأرصدة المدينة الموجبة فقط"/>
   </div>
   <div className="grid kpiGrid">
    <Metric label="صافي ديون الموردين" value={fmt(data.supplierLiabilities)+' ل.س'} sub="بعد احتساب السلف حسب عملة كل مورد"/>
    <Metric label="عدد الوحدات في الدفعات" value={fmt(data.units)} sub={data.batchCount+' دفعة / '+data.productCount+' صنف'}/>
    <Metric label="ربح المخزون القابل للبيع" value={fmt(data.profit)+' ل.س'} sub="قيمة البيع ناقص التكلفة"/>
    <Metric label="هامش الربح" value={fmt(data.margin)+'%'} sub="الربح ÷ قيمة البيع"/>
   </div>
   <div className="panel"><h3>فحص جودة بيانات التقييم</h3><div className="grid kpiGrid">
    <Metric label="دفعات منتهية" value={fmt(data.audit.expiredBatches)}/>
    <Metric label="أصناف بلا سعر بيع" value={fmt(data.audit.missingPrices)}/>
    <Metric label="دفعات مرتبطة بصنف مفقود" value={fmt(data.audit.missingProduct)}/>
    <Metric label="سطور بونص بلا دفعة مرتبطة" value={fmt(data.audit.missingBatchLink)} sub={fmt(data.audit.bonusUnits)+' وحدة بونص مسجلة'}/>
   </div><p style={{fontSize:13,opacity:.75}}>تنبيه: لا تتم إضافة البونص مرة ثانية إلى كميات الدفعات؛ تتم مراجعة ارتباطه فقط لتجنب مضاعفة الكميات. الربح هنا تقديري قبل المصاريف التشغيلية والضرائب والخصومات المستقبلية.</p></div>
   <div className="panel"><div style={{display:'flex',justifyContent:'space-between',gap:12,alignItems:'center',flexWrap:'wrap'}}><h3>تفاصيل قيمة المخزون حسب الدفعة</h3><button onClick={()=>setShowRows(x=>!x)}>{showRows?'إخفاء التفاصيل':'عرض التفاصيل'}</button></div>{showRows&&<div style={{overflowX:'auto'}}><table className="dataTable"><thead><tr><th>الدواء</th><th>الكمية</th><th>الصلاحية</th><th>تكلفة الوحدة</th><th>تكلفة المخزون</th><th>قيمة البيع</th><th>الربح المتوقع</th></tr></thead><tbody>{rows.map(x=><tr key={x.id}><td>{x.name}</td><td>{fmt(x.qty)}</td><td>{x.expiry_date||'—'} {x.expired?'(منتهي)':''}</td><td>{fmt(x.unitCost)}</td><td>{fmt(x.cost)}</td><td>{fmt(x.saleValue)}</td><td>{fmt(x.profit)}</td></tr>)}</tbody></table></div>}</div>
  </>}
 </section>;
}
+fmt(x.original_purchase_price):fmt(x.original_purchase_price||x.unitCost)}</td><td>{fmt(x.cost)}</td><td>{fmt(x.saleValue)}</td><td>{fmt(x.profit)}</td></tr>)}</tbody></table></div>}</div>
  </>}
 </section>;
}
+fmt(data.stockOriginalUsd)} sub="حسب أسعار الشراء الأصلية للدفعات الدولارية"/>
    <Metric label="تكلفة المخزون بالليرة الأصلية" value={fmt(data.stockOriginalSyp)+' ل.س'} sub="للدفعات المشتراة بالليرة"/>
    <Metric label="قيمة المخزون بكامل حالته" value={fmt(data.stockCost)+' ل.س'} sub="تكلفة الدفعات بعد تحويلها بسعر صرف الشراء المخزن"/>
    <Metric label="تكلفة المنتهي الصلاحية" value={fmt(data.expiredCost)+' ل.س'} sub="مستبعد من قيمة البيع وصافي الأصول"/>
    <Metric label="رصيد الصندوق" value={fmt(data.cashBalance)+' ل.س'} sub="حسب حركات الصندوق المسجلة"/>
    <Metric label="ذمم الزبائن" value={fmt(data.receivables)+' ل.س'} sub="الأرصدة المدينة الموجبة فقط"/>
   </div>
   <div className="grid kpiGrid">
    <Metric label="صافي ديون الموردين" value={fmt(data.supplierLiabilities)+' ل.س'} sub="بعد احتساب السلف حسب عملة كل مورد"/>
    <Metric label="عدد الوحدات في الدفعات" value={fmt(data.units)} sub={data.batchCount+' دفعة / '+data.productCount+' صنف'}/>
    <Metric label="ربح المخزون القابل للبيع" value={fmt(data.profit)+' ل.س'} sub="قيمة البيع ناقص التكلفة"/>
    <Metric label="هامش الربح" value={fmt(data.margin)+'%'} sub="الربح ÷ قيمة البيع"/>
   </div>
   <div className="panel"><h3>فحص جودة بيانات التقييم</h3><div className="grid kpiGrid">
    <Metric label="دفعات منتهية" value={fmt(data.audit.expiredBatches)}/>
    <Metric label="أصناف بلا سعر بيع" value={fmt(data.audit.missingPrices)}/>
    <Metric label="دفعات مرتبطة بصنف مفقود" value={fmt(data.audit.missingProduct)}/>
    <Metric label="سطور بونص بلا دفعة مرتبطة" value={fmt(data.audit.missingBatchLink)} sub={fmt(data.audit.bonusUnits)+' وحدة بونص مسجلة'}/>
   </div><p style={{fontSize:13,opacity:.75}}>تنبيه: لا تتم إضافة البونص مرة ثانية إلى كميات الدفعات؛ تتم مراجعة ارتباطه فقط لتجنب مضاعفة الكميات. الربح هنا تقديري قبل المصاريف التشغيلية والضرائب والخصومات المستقبلية.</p></div>
   <div className="panel"><div style={{display:'flex',justifyContent:'space-between',gap:12,alignItems:'center',flexWrap:'wrap'}}><h3>تفاصيل قيمة المخزون حسب الدفعة</h3><button onClick={()=>setShowRows(x=>!x)}>{showRows?'إخفاء التفاصيل':'عرض التفاصيل'}</button></div>{showRows&&<div style={{overflowX:'auto'}}><table className="dataTable"><thead><tr><th>الدواء</th><th>الكمية</th><th>الصلاحية</th><th>تكلفة الوحدة</th><th>تكلفة المخزون</th><th>قيمة البيع</th><th>الربح المتوقع</th></tr></thead><tbody>{rows.map(x=><tr key={x.id}><td>{x.name}</td><td>{fmt(x.qty)}</td><td>{x.expiry_date||'—'} {x.expired?'(منتهي)':''}</td><td>{fmt(x.unitCost)}</td><td>{fmt(x.cost)}</td><td>{fmt(x.saleValue)}</td><td>{fmt(x.profit)}</td></tr>)}</tbody></table></div>}</div>
  </>}
 </section>;
}
