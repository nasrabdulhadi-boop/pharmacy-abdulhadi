import React,{useEffect,useMemo,useState} from 'react';
import {AlertTriangle,Calculator,CheckCircle2,ExternalLink,Info,ShieldCheck} from 'lucide-react';
import {getSystemLanguage,getSystemDirection,useSystemLanguage} from './systemLocale.js';
import {clinicalText} from './clinicalCenterI18n.js';
import {CLINICAL_DRUGS,CLINICAL_DOSE_RULES} from './clinicalDoseRules.js';
import {calculateClinicalDose} from './clinicalDoseEngine.js';
import {formatClinicalDoseRange} from './clinicalDosePresentation.js';
import {searchClinicalIngredients,normalizeIngredientQuery} from './clinicalIngredientSearch.js';
import {estimatePediatricWeightKg,PARACETAMOL_LIQUID_PRESETS} from './clinicalDoseInputHelpers.js';
import './CLINICAL_DOSE.css';

const RISK_FIELDS=[
 ['allergy','وجود حساسية معروفة لهذا الدواء'],
 ['duplicateIngredient','يتناول دواءً آخر يحتوي المادة الفعالة نفسها'],
 ['renal','قصور أو مرض كلوي'],
 ['hepatic','مرض أو قصور كبدي'],
 ['dehydration','تجفاف أو قيء/إسهال شديد'],
 ['ulcer','قرحة أو نزف معدي/معوي'],
 ['nsaidAllergy','تحسس سابق من الأسبرين أو مضادات الالتهاب NSAIDs'],
 ['chickenpox','إصابة بجدري الماء'],
 ['anticoagulant','استخدام مميعات الدم'],
 ['pregnancy','وجود حمل'],
 ['qtRisk','تاريخ إطالة QT أو اضطراب نظم أو بطء قلب أو قصور قلب غير معاوض أو نقص بوتاسيوم/مغنيسيوم'],
 ['qtDrug','استخدام دواء آخر معروف بإطالة فترة QT'],
 ['priorAmoxClavLiver','سابق يرقان ركودي أو خلل كبدي مرتبط بأموكسيسيلين/كلافولانات']
];
const ERROR_KEYS={
 age:'العمر غير صالح.',weight:'أدخل وزناً صحيحاً بالكيلوغرام.',drug:'اختر دواءً.',allergy:'توقف: توجد حساسية معلنة للدواء.',duplicateIngredient:'توقف: احتمال تكرار المادة الفعالة مع دواء آخر.',
 renal:'يلزم تقييم الوظيفة الكلوية وتعديل الجرعة قبل الحساب.',hepatic:'يلزم تقييم الوظيفة الكبدية والحد اليومي قبل الحساب.',dehydration:'تجنب الإيبوبروفين عند التجفاف؛ صحح الحالة واطلب تقييماً سريرياً.',
 ulcer:'الإيبوبروفين غير مناسب دون تقييم عند وجود قرحة أو نزف هضمي.',nsaidAllergy:'لا تستخدم الإيبوبروفين عند تحسس NSAIDs.',chickenpox:'تجنب الإيبوبروفين في جدري الماء.',anticoagulant:'يلزم تقييم خطر النزف والتداخلات قبل استخدام الإيبوبروفين.',pregnancy:'يلزم تقييم خاص قبل اختيار الدواء أثناء الحمل.',
 qtRisk:'توقف: توجد عوامل خطورة قلبية أو اضطراب شوارد قد يزيد خطر إطالة QT واضطراب النظم مع الأزيثروميسين؛ يلزم تقييم سريري قبل اختياره.',
 qtDrug:'توقف: يتناول المريض دواءً قد يطيل QT؛ راجع التداخل وخطر اضطراب النظم قبل استخدام الأزيثروميسين.',
 priorAmoxClavLiver:'يُمنع أموكسيسيلين/كلافولانات عند وجود تاريخ يرقان ركودي أو خلل كبدي مرتبط به.',
 noVerifiedRule:'لا توجد قاعدة جرعة معتمدة لهذا العمر والاستطباب حتى الآن.',ageOutOfRange:'العمر خارج المجال الذي تغطيه القاعدة الموثقة.',weightBelowMinimum:'الوزن أقل من الحد الأدنى الموثق لهذه القاعدة.',weightAboveValidatedRange:'الوزن خارج مجال القاعدة؛ يلزم استخدام جرعة البالغين أو مرجع آخر معتمد.',
 adultLowWeightReview:'وزن البالغ منخفض بالنسبة لهذه القاعدة؛ أوقف الحساب واطلب مراجعة جرعة خاصة بالوزن.',formulationNotSupported:'هذه القاعدة موثقة للمعلق الفموي المحدد فقط؛ لا تستخدم شكلًا دوائياً آخر.',concentrationPairRequired:'أدخل تركيز المادتين الفعالتين معاً بوحدة mg لكل 5 mL.',tabletStrengthPairRequired:'عيار الكلافولانات في القرص غير صالح أو مفقود.',tabletStrengthPairMismatch:'عيار القرص لا يطابق التركيبة الموثقة للمادتين؛ أوقف الحساب.',concentrationPairMismatch:'التركيز المدخل لا يطابق المعلق الموثق 600 mg/42.9 mg لكل 5 mL؛ أوقف الحساب.',clavulanateExposureExceeded:'تعرض الكلافولانات تجاوز الحد المرجعي لهذه القاعدة؛ أوقف الحساب وراجع التركيز.',concentrationRequired:'أدخل تركيز الشراب بوحدة mg لكل 5 mL.',tabletStrengthRequired:'أدخل عيار القرص أو الكبسولة بوحدة mg.',calculationError:'تعذر إجراء الحساب؛ راجع المدخلات وقاعدة الجرعة.'
};
const fmt=n=>Number.isInteger(n)?String(n):Number(n.toFixed(2)).toString();
export default function ClinicalDoseCalculator({supabase}){
 useSystemLanguage();
 const lang=getSystemLanguage(),t=x=>clinicalText(x,lang);
 const [category,setCategory]=useState('antibiotic');
 const [drugId,setDrugId]=useState('amoxicillin');
 const [ingredientSearch,setIngredientSearch]=useState('');
 const [ageYears,setAgeYears]=useState('3'),[ageMonths,setAgeMonths]=useState('0'),[weight,setWeight]=useState(''),[useEstimatedWeight,setUseEstimatedWeight]=useState(false);
 const [indicationId,setIndicationId]=useState('acute-otitis-media');
 const [ruleId,setRuleId]=useState('amoxicillin-aom-ped-bid');
 const [formulation,setFormulation]=useState('liquid'),[concentration,setConcentration]=useState(''),[clavulanateConcentration,setClavulanateConcentration]=useState(''),[tabletStrength,setTabletStrength]=useState(''),[clavulanateTabletStrength,setClavulanateTabletStrength]=useState('');
 const [risks,setRisks]=useState({}),[result,setResult]=useState(null),[catalogIngredients,setCatalogIngredients]=useState([]),[catalogState,setCatalogState]=useState('loading'),[selectedCatalogIngredient,setSelectedCatalogIngredient]=useState(null);
 const drugs=useMemo(()=>CLINICAL_DRUGS.filter(d=>d.category===category),[category]);
 useEffect(()=>{
  let cancelled=false;
  if(!supabase){setCatalogState('unavailable');return()=>{cancelled=true;};}
  (async()=>{
   try{
    const all=[];let from=0;
    while(from<5000){
     const {data,error}=await supabase.from('clinical_ingredient_catalog').select('ingredient_key,ingredient_display,product_count,identity_status,calculator_enabled').order('ingredient_display',{ascending:true}).range(from,from+999);
     if(error)throw error;
     all.push(...(data||[]));
     if(!data||data.length<1000)break;
     from+=1000;
    }
    if(!cancelled){setCatalogIngredients(all);setCatalogState('ready');}
   }catch(error){if(!cancelled)setCatalogState('error');}
  })();
  return()=>{cancelled=true;};
 },[supabase]);
 const normalizedQuery=normalizeIngredientQuery(ingredientSearch);
 const catalogMatches=useMemo(()=>!normalizedQuery?[]:catalogIngredients.filter(x=>normalizeIngredientQuery(x.ingredient_display).includes(normalizedQuery)||normalizeIngredientQuery(x.ingredient_key).includes(normalizedQuery)).slice(0,20),[catalogIngredients,normalizedQuery]);
 const selectCatalogIngredient=row=>{
  const known=searchClinicalIngredients(row.ingredient_display,CLINICAL_DRUGS)[0];
  setIngredientSearch(row.ingredient_display);setResult(null);
  if(known){setSelectedCatalogIngredient(null);setCategory(known.category);handleDrug(known.id);}
  else{setSelectedCatalogIngredient(row);setDrugId('');setIndicationId('');setRuleId('');setConcentration('');setClavulanateConcentration('');setTabletStrength('');setClavulanateTabletStrength('');setResult({ok:false,errors:['noVerifiedRule']});}
 };
 const ageTotal=Math.max(0,Number(ageYears||0)*12+Number(ageMonths||0));
 const estimatedWeight=estimatePediatricWeightKg(ageTotal);
 const measuredWeight=Number(weight);
 const patientWeight=useEstimatedWeight?Number(estimatedWeight):measuredWeight;
 const weightDiscrepancy=Number.isFinite(measuredWeight)&&measuredWeight>0&&estimatedWeight!==null?Math.abs(measuredWeight-estimatedWeight)/estimatedWeight:null;
 const population=ageTotal>=216||(drugId==="amoxicillin-clavulanate"&&patientWeight>=40)||(drugId==="cefixime"&&(ageTotal>144||patientWeight>45))?"adult":"pediatric";
 const rules=useMemo(()=>CLINICAL_DOSE_RULES.filter(r=>r.drugId===drugId&&r.population===population),[drugId,population]);
 const indications=useMemo(()=>Array.from(new Map(rules.map(r=>[r.indicationId,{id:r.indicationId,ar:r.indicationAr,en:r.indicationEn}])).values()),[rules]);
 const chosenRules=useMemo(()=>rules.filter(r=>r.indicationId===indicationId),[rules,indicationId]);
 const activeRule=chosenRules.find(r=>r.id===ruleId)||chosenRules[0];
 useEffect(()=>{
  if(!rules.some(r=>r.indicationId===indicationId)){
   const first=rules[0];setIndicationId(first?.indicationId||'');setRuleId(first?.id||'');setResult(null);
  }else if(!chosenRules.some(r=>r.id===ruleId)&&chosenRules[0]){
   setRuleId(chosenRules[0].id);setResult(null);
  }
 },[rules,indicationId,chosenRules,ruleId]);
  const handleCategory=v=>{setSelectedCatalogIngredient(null);setCategory(v);const first=CLINICAL_DRUGS.find(d=>d.category===v);setDrugId(first?.id||'');setConcentration('');setClavulanateConcentration('');setResult(null);};
 const handleDrug=v=>{setSelectedCatalogIngredient(null);setDrugId(v);setConcentration('');setClavulanateConcentration('');setTabletStrength('');setClavulanateTabletStrength('');setResult(null);const first=CLINICAL_DOSE_RULES.find(r=>r.drugId===v&&r.population===population);setIndicationId(first?.indicationId||'');setRuleId(first?.id||'');};
 const handleIndication=v=>{setIndicationId(v);const first=rules.find(r=>r.indicationId===v);setRuleId(first?.id||'');setResult(null);};
 const handleCalculate=()=>{if(selectedCatalogIngredient){setResult({ok:false,errors:['noVerifiedRule']});return;}setResult(Number(ageMonths)<0||Number(ageMonths)>11||!Number.isInteger(Number(ageMonths))?{ok:false,errors:['age']}:calculateClinicalDose({drugId,ageMonths:ageTotal,weightKg:patientWeight,indicationId,ruleId,formulation,concentrationMgPer5ml:concentration,clavulanateConcentrationMgPer5ml:clavulanateConcentration,tabletStrengthMg:tabletStrength,clavulanateTabletStrengthMg:clavulanateTabletStrength,...risks}));};
 const doseRange=formatClinicalDoseRange(result);
 return <section className="clinicalDose" dir={getSystemDirection()} lang={lang}>
  <header className="doseIntro"><span className="doseIntroIcon"><Calculator size={23}/></span><div><h3>{t('حاسبة الجرعات')}</h3><p>{t('حساب جرعات الأطفال والبالغين بناءً على العمر والوزن والاستطباب والتركيز.')}</p></div><span className="doseVersion">V2 · {t('قواعد مرتبطة بمصادر')}</span></header>
  <div className="doseSafetyTop"><ShieldCheck size={18}/><span>{t('هذه أداة مساعدة للصيدلي وليست وصفة تلقائية. لا تُظهر جرعة عند نقص البيانات أو وجود عامل خطر معلن.')}</span></div>
  <div className="doseFormGrid">
   <label>{t('الفئة الدوائية')}<select value={category} onChange={e=>handleCategory(e.target.value)}><option value="antibiotic">{t('مضادات حيوية')}</option><option value="antipyretic">{t('خافضات حرارة ومسكنات')}</option></select></label>
   <label className="doseWide">{t('ابحث عن المادة الفعالة')}<input type="search" value={ingredientSearch} onChange={e=>setIngredientSearch(e.target.value)} placeholder={t('اكتب الاسم العلمي بالعربية أو الإنجليزية')}/></label>
   {ingredientSearch.trim()&&<div className="doseWide doseIngredientMatches">{catalogMatches.length?catalogMatches.map((row,i)=><button type="button" key={row.ingredient_key+'-'+i} onClick={()=>selectCatalogIngredient(row)}>{row.ingredient_display}<small>{row.product_count} {t('منتج مرتبط')} · {row.identity_status==='PROVISIONAL_UNREVIEWED'?t('مادة مرشحة غير معتمدة'):t('اسم من كتالوج المنتجات غير محقق')}</small></button>):<span>{catalogState==='loading'?t('جارٍ تحميل فهرس المواد الفعالة...'):t('لا توجد مادة مطابقة في فهرس منتجات النسخة التجريبية.')}</span>}{catalogState==='error'&&<span>{t('تعذر تحميل فهرس المواد؛ تحقق من اتصال قاعدة QA.')}</span>}</div>}
   {selectedCatalogIngredient&&<div className="doseWide doseCatalogBlocked"><b>{selectedCatalogIngredient.ingredient_display}</b><span>{t('هذه المادة موجودة في فهرس المنتجات، لكن لم تُربط بعد بقاعدة جرعة معتمدة لهذا الاستطباب والعمر. لذلك الحساب محجوب ولا يتم تخمين الجرعة.')}</span></div>}
   <label>{t('اختر الدواء')}<select value={drugId} onChange={e=>handleDrug(e.target.value)}><option value="" disabled>{t('اختر مادة فعالة مدعومة بقواعد الجرعات')}</option>{drugs.map(d=><option key={d.id} value={d.id}>{lang==='ar'?d.nameAr:d.nameEn}</option>)}</select></label>
   <label>{t('العمر – سنوات')}<input type="number" min="0" max="120" step="1" value={ageYears} onChange={e=>{setAgeYears(e.target.value);setResult(null);}}/></label>
   <label>{t('الأشهر الإضافية')}<input type="number" min="0" max="11" step="1" value={ageMonths} onChange={e=>{setAgeMonths(e.target.value);setResult(null);}}/></label>
   <label>{t('الوزن المقاس بالكيلوغرام')}<input type="number" min="0.1" max="250" step="0.1" value={weight} onChange={e=>{setWeight(e.target.value);setUseEstimatedWeight(false);setResult(null);}}/></label>
   <div className="doseWide doseWeightEstimate"><div><b>{t('الوزن التقديري حسب العمر')}</b><strong>{estimatedWeight===null?t('غير متاح خارج عمر 2–10 سنوات'):fmt(estimatedWeight)+' kg'}</strong><small>{t('معادلة تقريبية: (العمر بالسنوات × 2) + 8، وليست بديلاً عن الوزن المقاس.')}</small></div><label><input type="checkbox" checked={useEstimatedWeight} disabled={estimatedWeight===null} onChange={e=>{setUseEstimatedWeight(e.target.checked);setResult(null);}}/><span>{t('استخدام الوزن التقديري مؤقتاً للحساب')}</span></label>{weightDiscrepancy!==null&&weightDiscrepancy>=0.05&&<p>{t('تنبيه: الوزن المدخل يختلف عن التقدير العمري. تحقق من الوزن الحقيقي قبل اعتماد النتيجة.')}</p>}{useEstimatedWeight&&<p className="doseEstimateWarning">{t('الحساب الحالي مبني على وزن تقديري وليس قياساً فعلياً؛ لا تعتمد النتيجة للصرف قبل قياس الوزن.')}</p>}</div>
   <label>{t('الاستطباب / سبب الاستخدام')}<select value={indicationId} onChange={e=>handleIndication(e.target.value)}>{indications.map(x=><option key={x.id} value={x.id}>{lang==='ar'?x.ar:x.en}</option>)}</select></label>
   {chosenRules.length>1&&<label className="doseWide">{t('نظام الجرعات')}<select value={ruleId} onChange={e=>{setRuleId(e.target.value);setResult(null);}}>{chosenRules.map(r=><option key={r.id} value={r.id}>{r.dosesPerDay} {t('مرات يومياً')} · {r.mode==='mgkgday'?r.doseMin+'–'+r.doseMax+' mg/kg/day':r.doseMin+'–'+r.doseMax+' mg/kg/dose'}</option>)}</select></label>}
  </div>
  <div className="doseFormulation">
   <div className="doseSubhead"><b>{t('شكل وتركيز المستحضر')}</b><span>{t('الحساب يعتمد على تركيز العبوة الفعلية')}</span></div>
   <div className="doseFormGrid">
    <label>{t('الشكل الدوائي')}<select value={formulation} onChange={e=>{setFormulation(e.target.value);setResult(null);}}><option value="liquid">{t('شراب / معلق فموي')}</option><option value="tablet">{t('قرص / كبسولة')}</option><option value="none">{t('جرعة mg فقط')}</option></select></label>
    {formulation==='liquid'&&drugId==='paracetamol'&&!activeRule?.requiresDualConcentration&&(<label>{t('تركيز الباراسيتامول')}<select value={concentration} onChange={e=>{setConcentration(e.target.value);setResult(null);}}><option value="">{t('اختر التركيز المكتوب على العبوة')}</option>{PARACETAMOL_LIQUID_PRESETS.map(p=><option key={p.id} value={p.mgPer5ml}>{lang==='ar'?p.labelAr:p.labelEn}</option>)}</select><small>{t('تراكيز إدخال مرجعية؛ طابق العبوة الفعلية قبل الحساب. القطرات 100 mg/mL تعادل حسابياً 500 mg/5 mL.')}</small></label>)}
    {formulation==='liquid'&&activeRule?.requiresDualConcentration&&(<><label>{t('تركيز الأموكسيسيلين (mg / 5 mL)')}<input type="number" min="0.01" step="0.01" value={concentration} onChange={e=>{setConcentration(e.target.value);setResult(null);}}/></label><label>{t('تركيز الكلافولانات (mg / 5 mL)')}<input type="number" min="0.01" step="0.01" value={clavulanateConcentration} onChange={e=>{setClavulanateConcentration(e.target.value);setResult(null);}}/></label></>)}
    {formulation==='liquid'&&drugId!=='paracetamol'&&!activeRule?.requiresDualConcentration&&(<label>{t('التركيز (mg / 5 mL)')}<input type="number" min="0.01" step="0.01" value={concentration} onChange={e=>{setConcentration(e.target.value);setResult(null);}}/></label>)}
    {formulation==='tablet'&&activeRule?.requiresDualConcentration?<><label>{t('عيار الأموكسيسيلين في القرص (mg)')}<input type="number" min="0.01" step="0.01" value={tabletStrength} onChange={e=>{setTabletStrength(e.target.value);setResult(null);}}/></label><label>{t('عيار الكلافولانات في القرص (mg)')}<input type="number" min="0.01" step="0.01" value={clavulanateTabletStrength} onChange={e=>{setClavulanateTabletStrength(e.target.value);setResult(null);}}/></label></>:formulation==='tablet'&&<label>{t('عيار الوحدة (mg)')}<input type="number" min="0.01" step="0.01" value={tabletStrength} onChange={e=>{setTabletStrength(e.target.value);setResult(null);}}/></label>}
   </div>
  </div>
  <div className="doseRiskBox">
   <div className="doseSubhead"><b>{t('فحص عوامل الخطورة قبل الحساب')}</b><span>{t('علّم أي عامل ينطبق على المريض')}</span></div>
   <div className="doseRiskGrid">{RISK_FIELDS.filter(([key])=>['allergy','duplicateIngredient'].includes(key)||(key==='renal'||key==='hepatic')||(drugId==='ibuprofen'&&['dehydration','ulcer','nsaidAllergy','chickenpox','anticoagulant','pregnancy'].includes(key))||(drugId==='azithromycin'&&['qtRisk','qtDrug'].includes(key))||(drugId==='amoxicillin-clavulanate'&&key==='priorAmoxClavLiver')).map(([key,label])=><label key={key} className={risks[key]?'checked':''}><input type="checkbox" checked={!!risks[key]} onChange={e=>{setRisks(old=>({...old,[key]:e.target.checked}));setResult(null);}}/><span>{t(label)}</span></label>)}</div>
  </div>
  <button type="button" className="doseCalculate" onClick={handleCalculate}><Calculator size={18}/>{t('احسب الجرعة')}</button>
  {result&&<div className={'doseResult '+(result.ok?'success':'blocked')} aria-live="polite">
   {result.ok?<>
    <div className="doseResultHead"><CheckCircle2 size={20}/><b>{t('نتيجة الحساب')}</b><span>{result.ageMonths>=216?t('بالغ'):t('طفل / مراهق')}</span></div>
    <div className="doseMetrics">
     <div><small>{t('الجرعة الواحدة')}</small><strong>{doseRange}</strong></div>
     <div><small>{t('عدد المرات')}</small><strong>{result.dosesPerDay} {t('مرات يومياً')}</strong></div>
     <div><small>{t('الفاصل الزمني')}</small><strong>{result.intervalMaxHours?result.intervalHours+'–'+result.intervalMaxHours+' '+t('ساعة'):result.intervalMinimumOnly?t('على الأقل')+' '+result.intervalHours+' '+t('ساعة'):result.intervalHours+' '+t('ساعة')}</strong></div>
     <div><small>{t('المجموع اليومي المحسوب')}</small><strong>{fmt(result.dailyMinMg)}–{fmt(result.dailyMaxMg)} mg</strong></div>
     {result.volumeMinMl!==null&&<div><small>{t('حجم الجرعة الواحدة')}</small><strong>{fmt(result.volumeMinMl)}–{fmt(result.volumeMaxMl)} mL</strong></div>}
     {result.volumeMaxMl!==null&&<div><small>{t('المجموع اليومي من الشراب')}</small><strong>{fmt(result.volumeMinMl*result.dosesPerDay)}–{fmt(result.volumeMaxMl*result.dosesPerDay)} mL</strong></div>}
     {result.maxDailyDoseMg!==null&&<div><small>{t('الحد الأقصى المسموح خلال 24 ساعة')}</small><strong>≤ {fmt(result.maxDailyDoseMg)} mg</strong></div>}
     <div><small>{t('الوزن المستخدم في الحساب')}</small><strong>{fmt(result.weightKg)} kg · {useEstimatedWeight?t('تقديري'):t('مدخل')}</strong></div>
     {result.clavulanateDoseMaxMg!==null&&<div><small>{t('الكلافولانات في الجرعة الواحدة')}</small><strong>{fmt(result.clavulanateDoseMinMg)}–{fmt(result.clavulanateDoseMaxMg)} mg</strong></div>}
     {result.tabletsMin!==null&&<div><small>{t('عدد الأقراص لكل جرعة')}</small><strong>{fmt(result.tabletsMin)}–{fmt(result.tabletsMax)}</strong></div>}
     {result.durationDays&&<div><small>{t('مدة النظام المرجعي')}</small><strong>{result.durationDays} {t('أيام')}</strong></div>}
    </div>
    {result.dailyLimitApplied&&<p className="doseClinicalNote"><AlertTriangle size={16}/>{t('تم تقييد الجرعة بالحد الأقصى اليومي الموثق؛ لا تتجاوزه خلال أي فترة 24 ساعة.')}</p>}
    {result.phases?.length>0&&<div className="dosePhases"><b>{t('جدول مراحل الجرعة')}</b>{result.phases.map((p,i)=><div key={i}><span>{t('الأيام')} {p.days}</span><strong>{fmt(p.doseMg)} mg {p.volumeMl!==null?' · '+fmt(p.volumeMl)+' mL':p.tablets!==null?' · '+fmt(p.tablets)+' '+t('قرص'):' · '+t('مرة يومياً')}</strong></div>)}</div>}
    <p className="doseClinicalNote"><Info size={16}/>{t(result.noteAr)}</p>
    <div className="doseSource"><span>{t('المصدر العلمي')}</span><a href={result.source.url} target="_blank" rel="noreferrer">{result.source.title}<ExternalLink size={13}/></a><small>{t('تاريخ الاطلاع على المصدر')}: {result.source.accessed}</small><small>{t('المراجعة العلمية المحلية مطلوبة قبل اعتماد القاعدة للصرف.')}</small>{result.rule.secondarySource&&<a href={result.rule.secondarySource.url} target="_blank" rel="noreferrer">{result.rule.secondarySource.title}<ExternalLink size={13}/></a>}</div>
   </>:<div className="doseBlocked"><AlertTriangle size={20}/><div><b>{t('تعذر اعتماد نتيجة الجرعة')}</b><ul>{result.errors.map(key=><li key={key}>{t(ERROR_KEYS[key]||'راجع بيانات المريض وقاعدة الجرعة.')}</li>)}</ul></div></div>}
  </div>}
  <footer className="doseFootnote"><AlertTriangle size={15}/><span>{t('الحاسبة الحالية تغطي قواعد فموية محددة فقط. لا تحسب الحقن أو الوريدي أو حديثي الولادة أو تعديل القصور الكلوي/الكبدي، ولا تحدد الاستطباب الطبي أو ضرورة المضاد.')}</span></footer>
 </section>;
}
