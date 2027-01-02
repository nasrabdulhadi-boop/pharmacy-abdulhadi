import React,{useEffect,useMemo,useState} from 'react';
import {Activity,BookOpen,Search,ShieldAlert,Info,X,ExternalLink,Layers3,Pill,Filter,ArrowUpRight,SlidersHorizontal,CheckCircle2} from 'lucide-react';
import {getSystemLanguage,getSystemDirection,useSystemLanguage} from './systemLocale.js';
import {clinicalDrugIndexText,clinicalDrugGroupName} from './clinicalDrugIndexI18n.js';
import {CLINICAL_DRUG_PROFILES} from './clinicalDrugGuideData.js';
import {CLINICAL_DRUG_INTERACTIONS} from './clinicalDrugInteractions.js';
import {CLINICAL_DOSE_RULES} from './clinicalDoseRules.js';
import {CLINICAL_GUIDE_DOSE_REFERENCES} from './clinicalGuideDoseReferences.js';
import {clinicalDoseLabel} from './clinicalDoseLabelsI18n.js';
import {getClinicalSubgroups,clinicalSubgroupName} from './clinicalDrugSubgroups.js';
import {clinicalDrugGroupProfileIds,clinicalDrugSubgroupProfileIds} from './clinicalDrugIndexGroups.js';
import './CLINICAL_DRUG_INDEX.css';

const GROUPS=[
{id:'antibiotic',ar:'المضادات الحيوية',en:'Antibiotics',terms:[]},
{id:'antipyretic',ar:'خافضات الحرارة',en:'Antipyretics',terms:['paracetamol','ibuprofen']},
{id:'analgesic',ar:'مسكنات الألم',en:'Analgesics',terms:['paracetamol','ibuprofen']},
{id:'antiinflammatory',ar:'مضادات الالتهاب غير الستيرويدية',en:'Non-steroidal anti-inflammatory drugs',terms:[]},
{id:'antifungal',ar:'مضادات الفطريات',en:'Antifungals',terms:[]},
{id:'antiviral',ar:'مضادات الفيروسات',en:'Antivirals',terms:[]},
{id:'antidepressant',ar:'مضادات الاكتئاب',en:'Antidepressants',terms:[]},
{id:'antipsychotic',ar:'مضادات الذهان',en:'Antipsychotics',terms:[]},
{id:'anxiolytic',ar:'مضادات القلق والمهدئات',en:'Anxiolytics and sedatives',terms:[]},
{id:'antiepileptic',ar:'مضادات الصرع والاختلاجات',en:'Antiepileptics',terms:[]},
{id:'anthelmintic',ar:'مضادات الديدان',en:'Anthelmintics',terms:[]},
{id:'antiprotozoal',ar:'مضادات الأوالي والطفيليات',en:'Antiprotozoals',terms:['metronidazole']},
{id:'antihistamine',ar:'مضادات الهيستامين والحساسية',en:'Antihistamines',terms:[]},
{id:'respiratory',ar:'أدوية الربو والجهاز التنفسي',en:'Respiratory medicines',terms:[]},
{id:'antihypertensive',ar:'أدوية ارتفاع ضغط الدم',en:'Antihypertensives',terms:[]},
{id:'diuretic',ar:'مدرات البول',en:'Diuretics',terms:[]},
{id:'cardiac',ar:'أدوية القلب واضطراب النظم',en:'Cardiovascular and antiarrhythmic medicines',terms:[]},
{id:'anticoagulant',ar:'مضادات التخثر والصفيحات',en:'Anticoagulants and antiplatelets',terms:[]},
{id:'lipid',ar:'خافضات الشحوم',en:'Lipid-lowering medicines',terms:[]},
{id:'antigout',ar:'أدوية النقرس',en:'Antigout medicines',terms:[]},
{id:'antidiabetic',ar:'أدوية السكري',en:'Antidiabetic medicines',terms:[]},
{id:'gastro',ar:'أدوية الجهاز الهضمي والحموضة',en:'Gastrointestinal medicines',terms:[]},
{id:'corticosteroid',ar:'الكورتيكوستيرويدات',en:'Corticosteroids',terms:[]},
{id:'hormone',ar:'أدوية الغدد والهرمونات',en:'Endocrine and hormonal medicines',terms:[]},
{id:'dermatology',ar:'الأدوية الجلدية',en:'Dermatological medicines',terms:[]},
{id:'vitamin',ar:'الفيتامينات والمعادن',en:'Vitamins and minerals',terms:[]},
{id:'urology',ar:'أدوية المسالك البولية',en:'Urological medicines',terms:[]},
{id:'obgyn',ar:'أدوية النسائية والتوليد',en:'Obstetric and gynecological medicines',terms:[]},
{id:'anesthetic',ar:'أدوية التخدير',en:'Anesthetics',terms:[]},
{id:'oncology',ar:'أدوية الأورام والمناعة',en:'Oncology and immunology',terms:[]},
{id:'vaccines',ar:'اللقاحات والمصول',en:'Vaccines and immunologicals',terms:[]}
];
const norm=v=>String(v||'').toLocaleLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\\p{L}\\p{N}]+/gu,' ').trim();
const list=(items,missing)=>(items?.length?<ul>{items.map((x,i)=><li key={i}>{x}</li>)}</ul>:<p className="cdiMissing">{missing}</p>);
export default function ClinicalDrugIndex({requestedDrugId}){
 useSystemLanguage();const lang=getSystemLanguage(),ar=lang==='ar';
 const t=(a,e)=>ar?a:clinicalDrugIndexText(e,lang);
 const [query,setQuery]=useState(''),[group,setGroup]=useState('all'),[subgroup,setSubgroup]=useState(null),[active,setActive]=useState(null),[advanced,setAdvanced]=useState(false),[availability,setAvailability]=useState('all'),[sort,setSort]=useState('az');
 const text=(d,key)=>ar?(d[key+'Ar']??d[key]??[]):(d[key+'En']??d[key]??[]);
 const doseEntries=active?[...(CLINICAL_GUIDE_DOSE_REFERENCES[active.id]||[]),...CLINICAL_DOSE_RULES.filter(r=>r.drugId===active.id).map(r=>({id:r.id,population:r.population,indicationAr:r.indicationAr,indicationEn:r.indicationEn,doseAr:r.noteAr||`${r.doseMin}–${r.doseMax} mg`,doseEn:r.noteEn||`${r.doseMin}–${r.doseMax} mg`,limitsAr:`${r.mode==='mgkgday'?'mg/kg/day':r.mode==='mgkgdose'?'mg/kg/dose':'Fixed dose'} · ${r.dosesPerDay} ${r.dosesPerDay===1?'مرة يومياً':'مرات يومياً'}${r.durationDays?` · ${r.durationDays} أيام`:''}`,limitsEn:`${r.mode==='mgkgday'?'mg/kg/day':r.mode==='mgkgdose'?'mg/kg/dose':'Fixed dose'} · ${r.dosesPerDay} dose(s)/day${r.durationDays?` · ${r.durationDays} days`:''}`,source:r.source?.url,sourceTitle:r.source?.title,calculatorRule:true}))]:[];
 const groupName=g=>ar?g.ar:(clinicalDrugGroupName(GROUPS.findIndex(x=>x.id===g.id),lang)||g.en);
 const idsFor=g=>clinicalDrugGroupProfileIds(g.id,GROUPS,CLINICAL_DRUG_PROFILES,getClinicalSubgroups);
 const countFor=g=>idsFor(g).length;
 const activeSubgroup=subgroup?getClinicalSubgroups(group).find(s=>s.id===subgroup)||null:null;
 const groupSearch=useMemo(()=>GROUPS.filter(g=>group==='all'||g.id===group).filter(g=>!query||norm([g.ar,g.en].join(' ')).includes(norm(query))||idsFor(g).some(id=>{const d=CLINICAL_DRUG_PROFILES.find(p=>p.id===id);return d&&norm([d.nameAr,d.nameEn,d.generic,...(d.aliases||[]),...(d.ingredients||[])].join(' ')).includes(norm(query));})),[query,group,lang]);
 const medicines=useMemo(()=>{const selectedIds=group==='all'?null:new Set(subgroup?clinicalDrugSubgroupProfileIds(group,subgroup,CLINICAL_DRUG_PROFILES,getClinicalSubgroups):idsFor(GROUPS.find(g=>g.id===group)||{id:group}));return CLINICAL_DRUG_PROFILES.filter(d=>(!selectedIds||selectedIds.has(d.id))&&(!query||norm([d.nameAr,d.nameEn,d.generic,...(d.aliases||[]),...(d.ingredients||[]),d.classAr,d.classEn,...(d.indicationsAr||[]),...(d.indicationsEn||[])].join(' ')).includes(norm(query)))&&(availability==='all'||(availability==='sources'?(d.sources||[]).length>0:!(d.sources||[]).length))).sort((a,b)=>sort==='az'?String(ar?a.nameAr:a.nameEn).localeCompare(String(ar?b.nameAr:b.nameEn),lang):String(b.id).localeCompare(String(a.id)));},[query,group,subgroup,availability,sort,lang]);
 useEffect(()=>{if(!active)return;const onKey=e=>{if(e.key==='Escape')setActive(null);};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey);},[active]);
 useEffect(()=>{if(!requestedDrugId)return;const drug=CLINICAL_DRUG_PROFILES.find(d=>d.id===requestedDrugId);if(drug)setActive(drug);},[requestedDrugId]);
 return <section className="clinicalDrugIndex" dir={getSystemDirection()} lang={lang}>
  <header className="cdiHeader"><span><BookOpen/></span><div><h3>{t('الفهرس الدوائي الشامل','Comprehensive drug index')}</h3><p>{t('تصفح المجموعات المستقلة وابحث عن المادة الفعالة وافتح ملفها العلمي.','Browse independent therapeutic classes, search active ingredients and open their monographs.')}</p></div><b>{CLINICAL_DRUG_PROFILES.length} {t('ملف دوائي حالي','current profiles')}</b></header>
  <div className="cdiNotice"><Info size={16}/>{t('المجموعات أدناه هي هيكل التصنيف الكامل المستهدف؛ ظهور عدد صفر يعني أن ملفات هذه المجموعة لم تُربط بعد، وليس أن المجموعة لا تحتوي أدوية.','The classes below are the target taxonomy. A zero count means individual profiles have not yet been linked, not that the class has no medicines.')}</div>
  <div className="cdiSearch"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('بحث متقدم: اسم الدواء، المادة الفعالة، الاسم التجاري، الاستطباب أو المجموعة...','Advanced search: medicine, active ingredient, brand, indication or class...')}/>{query&&<button type="button" onClick={()=>setQuery('')} aria-label={t('مسح البحث','Clear search')}><X size={16}/></button>}</div>
  <div className="cdiToolbar"><div className="cdiStats"><span><Layers3 size={15}/>{GROUPS.length} {t('مجموعة علاجية','therapeutic classes')}</span><span><Pill size={15}/>{medicines.length} {t('ملف مطابق','matching profiles')}</span></div><button type="button" className={advanced?'active':''} onClick={()=>setAdvanced(v=>!v)}><SlidersHorizontal size={15}/>{t('فلاتر متقدمة','Advanced filters')}</button></div>
  {advanced&&<div className="cdiAdvanced"><label><span>{t('حالة الملف','Profile data')}</span><select value={availability} onChange={e=>setAvailability(e.target.value)}><option value="all">{t('كل الملفات','All profiles')}</option><option value="sources">{t('ملفات مرتبطة بمراجع','Profiles with references')}</option><option value="missing">{t('ملفات تحتاج استكمال','Profiles needing completion')}</option></select></label><label><span>{t('ترتيب النتائج','Sort results')}</span><select value={sort} onChange={e=>setSort(e.target.value)}><option value="az">{t('الاسم أبجدياً','Name A–Z')}</option><option value="new">{t('معرف المادة','Ingredient ID')}</option></select></label><button type="button" onClick={()=>{setAvailability('all');setSort('az');setGroup('all');setQuery('');}}>{t('إعادة ضبط الفلاتر','Reset filters')}</button></div>}
  {group==='all'?<div className="cdiGroupGrid">{groupSearch.map(g=>{const n=countFor(g);return <button key={g.id} type="button" className="cdiGroupCard" onClick={()=>{setGroup(g.id);setSubgroup(null);}}><span className="cdiGroupIcon"><Layers3 size={19}/></span><span className="cdiGroupCopy"><b>{groupName(g)}</b><small>{n?t('ملفات مرتبطة','linked profiles'):t('بانتظار إضافة الملفات','profiles pending')}</small></span><strong>{n}</strong><ArrowUpRight size={16}/></button>;})}</div>:<section className="cdiClassView">
   {!subgroup?<>
    <header><button type="button" onClick={()=>{setGroup('all');setSubgroup(null);}}><Layers3 size={15}/>{t('كل المجموعات','All classes')}</button><div><h3>{groupName(GROUPS.find(g=>g.id===group))}</h3><p>{countFor(GROUPS.find(g=>g.id===group))} {t('ملف مرتبط حالياً','currently linked profiles')}</p></div></header>
    {getClinicalSubgroups(group).length>0?<div className="cdiSubgroupGrid">{getClinicalSubgroups(group).map(sg=>{const n=clinicalDrugSubgroupProfileIds(group,sg.id,CLINICAL_DRUG_PROFILES,getClinicalSubgroups).length;return <button type="button" key={sg.id} className="cdiGroupCard" onClick={()=>setSubgroup(sg.id)}><span className="cdiGroupIcon"><Layers3 size={18}/></span><span className="cdiGroupCopy"><b>{clinicalSubgroupName(sg,lang)}</b><small>{ar?sg.mechanismAr:sg.mechanismEn}</small></span><strong>{n}</strong><ArrowUpRight size={16}/></button>;})}</div>:<><div className="cdiResultsHead"><b>{t('الأدوية المرتبطة بالقسم','Medicines linked to this category')}</b><span>{medicines.length} {t('نتيجة','results')}</span></div>{medicines.length?medicines.map(d=><button type="button" className="cdiMedicine" key={d.id} onClick={()=>setActive(d)}><span className="cdiPill"><Pill size={18}/></span><span><b>{ar?d.nameAr:d.nameEn}</b><small>{d.generic} · {ar?d.classAr:d.classEn}</small></span><span className="cdiOpen">{t('عرض الملف','Open profile')} <ArrowUpRight size={14}/></span></button>):<div className="cdiEmpty">{t('لا توجد ملفات دوائية مرتبطة بهذه المجموعة حالياً.','No individual profiles are linked to this class yet.')}</div>}</>}
   </>:<div className="cdiSubgroupPage">
    <header className="cdiSubgroupPageHead"><button type="button" onClick={()=>setSubgroup(null)}><Layers3 size={15}/>{t('العودة إلى الزمر الفرعية','Back to subgroups')}</button><div><h3>{activeSubgroup?clinicalSubgroupName(activeSubgroup,lang):''}</h3><p>{activeSubgroup?(ar?activeSubgroup.mechanismAr:activeSubgroup.mechanismEn):''}</p></div><strong>{medicines.length} {t('دواء','medicines')}</strong></header>
    <div className="cdiResultsHead"><b>{t('الأدوية ضمن هذه الزمرة','Medicines in this subgroup')}</b><span>{medicines.length} {t('نتيجة','results')}</span></div>
    {medicines.length?medicines.map(d=><button type="button" className="cdiMedicine" key={d.id} onClick={()=>setActive(d)}><span className="cdiPill"><Pill size={18}/></span><span><b>{ar?d.nameAr:d.nameEn}</b><small>{d.generic} · {ar?d.classAr:d.classEn}</small></span><span className="cdiOpen">{t('عرض الملف','Open profile')} <ArrowUpRight size={14}/></span></button>):<div className="cdiEmpty">{t('لا توجد ملفات دوائية مرتبطة بهذه المجموعة حالياً.','No individual profiles are linked to this subgroup yet.')}</div>}
   </div>}
  </section>}
  {group==='all'&&query&&medicines.length>0&&<section className="cdiSearchResults"><div className="cdiResultsHead"><b>{t('نتائج البحث في الأدوية','Medicine search results')}</b><span>{medicines.length}</span></div>{medicines.map(d=><button type="button" className="cdiMedicine" key={d.id} onClick={()=>setActive(d)}><span className="cdiPill"><Pill size={18}/></span><span><b>{ar?d.nameAr:d.nameEn}</b><small>{d.generic} · {ar?d.classAr:d.classEn}</small></span><span className="cdiOpen">{t('عرض الملف','Open profile')} <ArrowUpRight size={14}/></span></button>)}</section>}
  {active&&<div className="cdiOverlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setActive(null)}}><article className="cdiModal" role="dialog" aria-modal="true" aria-labelledby="cdiModalTitle"><header className="cdiModalHead"><span><Pill size={22}/></span><div><small>{t('الملف العلمي للمادة الفعالة','Active ingredient monograph')}</small><h2 id="cdiModalTitle">{ar?active.nameAr:active.nameEn}</h2><p>{active.generic}</p></div><button type="button" onClick={()=>setActive(null)} aria-label={t('إغلاق','Close')}><X/></button></header>
   {lang!=='ar'&&lang!=='en'&&<div className="cdiReview cdiLanguageNotice"><Info size={16}/>{clinicalDoseLabel('contentEnglish',lang)}</div>}
   <div className="cdiMeta"><div><small>{t('المواد الفعالة','Active ingredients')}</small><b>{active.ingredients?.join(' + ')}</b></div><div><small>{t('المجموعة الدوائية','Therapeutic class')}</small><b>{ar?active.classAr:active.classEn}</b></div><div><small>{t('حالة الملف','Profile status')}</small><b>{(active.sources||[]).length?t('مصادر مرفقة - تحتاج مراجعة سريرية','Sources attached · clinical review required'):t('بيانات تحتاج استكمالاً','Data completion required')}</b></div></div>
   <div className="cdiReview"><ShieldAlert size={16}/>{t('وجود مرجع أو تاريخ مراجعة لا يعني اعتماداً سريرياً شاملاً؛ تحقق من المصدر والنشرة المحلية لكل استعمال.','A reference or review date does not equal full clinical approval; verify the source and local product information for each use.')}</div>
   {(active.ageNoteAr||active.ageNoteEn)&&<section><h3>{clinicalDoseLabel('ageGroups',lang)}</h3><p>{ar?active.ageNoteAr:active.ageNoteEn}</p></section>}
   <section><h3>{t('آلية العمل','Mechanism of action')}</h3><p>{ar?active.mechanismAr:active.mechanismEn}</p></section>
   <section><h3>{t('الاستطبابات','Indications')}</h3>{list(text(active,'indications'),t('لا توجد بيانات موثقة مدخلة لهذا الحقل حالياً.','No verified information is currently recorded for this field.'))}</section>
   <section><h3>{t('موانع الاستعمال','Contraindications')}</h3>{list(text(active,'contraindications'),t('لا توجد بيانات موثقة مدخلة لهذا الحقل حالياً.','No verified information is currently recorded for this field.'))}</section>
   <section><h3>{t('الآثار الجانبية','Adverse effects')}</h3>{list(text(active,'adverse'),t('لا توجد بيانات موثقة مدخلة لهذا الحقل حالياً.','No verified information is currently recorded for this field.'))}</section>
   <section><h3>{t('الإرشاد الصيدلاني','Pharmacist counselling')}</h3>{list(text(active,'counseling'),t('لا توجد بيانات موثقة مدخلة لهذا الحقل حالياً.','No verified information is currently recorded for this field.'))}</section>
   <section className="cdiDoseSection"><div className="cdiDoseHeading"><div><h3>{clinicalDoseLabel('doseTitle',lang)}</h3><p>{clinicalDoseLabel('doseSubtitle',lang)}</p></div><span>{doseEntries.length} {clinicalDoseLabel('doseCount',lang)}</span></div>
    {doseEntries.length?doseEntries.map((dose,i)=><article className="cdiDoseCard" key={dose.id||i}><div className="cdiDoseCardTop"><span className="cdiPopulation">{dose.population==='pediatric'?clinicalDoseLabel('pediatric',lang):clinicalDoseLabel('adult',lang)}</span><span className={dose.calculatorRule?'cdiDoseStatus':'cdiDoseStatus reference'}>{dose.calculatorRule?clinicalDoseLabel('calculatorRule',lang):clinicalDoseLabel('referenceOnly',lang)}</span></div><h4>{ar?dose.indicationAr:dose.indicationEn}</h4><div className="cdiDoseValue">{ar?dose.doseAr:dose.doseEn}</div><p>{ar?dose.limitsAr:dose.limitsEn}</p>{dose.source&&<a href={dose.source} target="_blank" rel="noreferrer">{dose.sourceTitle||clinicalDoseLabel('openSource',lang)} <ExternalLink size={13}/></a>}</article>):<div className="cdiEmpty">{clinicalDoseLabel('noDose',lang)}</div>}
   </section>
   <section><h3>{t('ملاحظات الجرعات','Dosing notes')}</h3><p>{ar?active.doseNoteAr:active.doseNoteEn}</p></section>
   <section><h3>{t('التداخلات الدوائية','Drug interactions')}</h3>{list(CLINICAL_DRUG_INTERACTIONS[active.id]?.[ar?'ar':'en'],t('لا توجد بيانات تداخلات مرتبطة حالياً؛ لا يعني ذلك عدم وجود تداخلات.','No interactions are currently linked; this does not mean none exist.'))}</section>
   <section className="cdiSources"><h3>{t('المراجع العلمية','Scientific sources')}</h3>{(active.sources||[]).map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.title}<ExternalLink size={14}/></a>)}</section>
   <footer>{t('مرجع معلوماتي للصيدلي؛ لا يغني عن التقييم السريري أو النشرة المعتمدة في بلد الاستخدام.','A pharmacist reference; it does not replace clinical assessment or the approved local product label.')}</footer></article></div>}
 </section>;
}
