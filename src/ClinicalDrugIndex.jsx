import React,{useMemo,useState} from 'react';
import {Activity,BookOpen,Search,ShieldAlert,Info,X,ExternalLink,Layers3,Pill,Filter} from 'lucide-react';
import {getSystemLanguage,getSystemDirection,useSystemLanguage} from './systemLocale.js';
import {CLINICAL_DRUG_PROFILES} from './clinicalDrugGuideData.js';
import {CLINICAL_DRUG_INTERACTIONS} from './clinicalDrugInteractions.js';
import './CLINICAL_DRUG_INDEX.css';

const GROUPS=[
{id:'antibiotic',ar:'المضادات الحيوية',en:'Antibiotics',terms:['amoxicillin','amoxicillin-clavulanate','azithromycin','cefixime','cephalexin','cefuroxime','metronidazole','doxycycline','clindamycin','nitrofurantoin']},
{id:'antipyretic',ar:'خافضات الحرارة',en:'Antipyretics',terms:['paracetamol','ibuprofen']},
{id:'analgesic',ar:'المسكنات',en:'Analgesics',terms:['paracetamol','ibuprofen']},
{id:'antiinflammatory',ar:'مضادات الالتهاب غير الستيرويدية',en:'NSAIDs',terms:['ibuprofen']},
{id:'antifungal',ar:'مضادات الفطريات',en:'Antifungals',terms:[]},
{id:'antiviral',ar:'مضادات الفيروسات',en:'Antivirals',terms:[]},
{id:'antidepressant',ar:'مضادات الاكتئاب',en:'Antidepressants',terms:[]},
{id:'antipsychotic',ar:'مضادات الذهان',en:'Antipsychotics',terms:[]},
{id:'anxiolytic',ar:'مضادات القلق والمهدئات',en:'Anxiolytics and sedatives',terms:[]},
{id:'antiepileptic',ar:'مضادات الاختلاج والصرع',en:'Antiepileptics',terms:[]},
{id:'anthelmintic',ar:'مضادات الديدان',en:'Anthelmintics',terms:[]},
{id:'antiprotozoal',ar:'مضادات الأوالي والطفيليات',en:'Antiprotozoals',terms:['metronidazole']},
{id:'antihistamine',ar:'مضادات الهيستامين والحساسية',en:'Antihistamines',terms:[]},
{id:'respiratory',ar:'أدوية الربو والجهاز التنفسي',en:'Respiratory medicines',terms:[]},
{id:'antihypertensive',ar:'خافضات ضغط الدم',en:'Antihypertensives',terms:[]},
{id:'diuretic',ar:'مدرات البول',en:'Diuretics',terms:[]},
{id:'cardiac',ar:'أدوية القلب واضطراب النظم',en:'Cardiovascular and antiarrhythmic medicines',terms:[]},
{id:'anticoagulant',ar:'مضادات التخثر والصفيحات',en:'Anticoagulants and antiplatelets',terms:[]},
{id:'lipid',ar:'خافضات الشحوم',en:'Lipid-lowering medicines',terms:[]},
{id:'antidiabetic',ar:'أدوية السكري',en:'Antidiabetic medicines',terms:[]},
{id:'gastro',ar:'أدوية الجهاز الهضمي والحموضة',en:'Gastrointestinal medicines',terms:[]},
{id:'corticosteroid',ar:'الكورتيكوستيرويدات',en:'Corticosteroids',terms:[]},
{id:'hormone',ar:'الأدوية الهرمونية والغدد',en:'Hormonal and endocrine medicines',terms:[]},
{id:'dermatology',ar:'الأدوية الجلدية',en:'Dermatological medicines',terms:[]},
{id:'vitamin',ar:'الفيتامينات والمعادن والمكملات',en:'Vitamins and minerals',terms:[]},
{id:'urology',ar:'أدوية المسالك البولية',en:'Urological medicines',terms:[]},
{id:'obgyn',ar:'أدوية النسائية والتوليد',en:'Obstetric and gynecological medicines',terms:[]},
{id:'anesthetic',ar:'المخدرات والتخدير',en:'Anesthetics',terms:[]},
{id:'oncology',ar:'أدوية الأورام والمناعة',en:'Oncology and immunology',terms:[]},
{id:'vaccines',ar:'اللقاحات والمصول',en:'Vaccines and immunologicals',terms:[]}
];
const norm=v=>String(v||'').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const list=(items)=>(items?.length?<ul>{items.map((x,i)=><li key={i}>{x}</li>)}</ul>:<p className="cdiMissing">لا توجد بيانات موثقة مدخلة لهذا الحقل حالياً.</p>);
export default function ClinicalDrugIndex(){
 useSystemLanguage();const lang=getSystemLanguage(),ar=lang==='ar',t=(a,e)=>ar?a:e;
 const [query,setQuery]=useState(''),[group,setGroup]=useState('all'),[active,setActive]=useState(null);
 const filteredGroups=useMemo(()=>GROUPS.filter(g=>group==='all'||g.id===group).filter(g=>!query||norm([g.ar,g.en,...g.terms].join(' ')).includes(norm(query))||CLINICAL_DRUG_PROFILES.some(d=>g.terms.includes(d.id)&&norm([d.nameAr,d.nameEn,d.generic,...d.aliases,...d.ingredients].join(' ')).includes(norm(query)))),[query,group]);
 const medicines=useMemo(()=>CLINICAL_DRUG_PROFILES.filter(d=>(group==='all'||GROUPS.find(g=>g.id===group)?.terms.includes(d.id))&&(!query||norm([d.nameAr,d.nameEn,d.generic,...d.aliases,...d.ingredients,d.classAr,d.classEn,...(d.indicationsAr||[]),...(d.indicationsEn||[])].join(' ')).includes(norm(query)))),[query,group]);
 const txt=(d,key)=>ar?(d[key+'Ar']??d[key]??[]):(d[key+'En']??d[key]??[]);
 return <section className="clinicalDrugIndex" dir={getSystemDirection()} lang={lang}>
  <header className="cdiHeader"><span><BookOpen/></span><div><h3>{t('الفهرس الدوائي الشامل','Comprehensive drug index')}</h3><p>{t('تصنيف حسب المجموعات مع بحث موحد ونافذة مستقلة لملف كل مادة فعالة.','Browse by therapeutic class, search across ingredients and open a complete medicine profile.')}</p></div><b>{CLINICAL_DRUG_PROFILES.length} {t('ملف حالي','current profiles')}</b></header>
  <div className="cdiNotice"><Info size={16}/>{t('الفهرس يضم مجموعات دوائية واسعة، لكن عدد الملفات الفردية المكتملة حالياً محدود. المجموعة التي لا تظهر تحتها أدوية موسومة «بانتظار إضافة الملفات» وليست دليلاً على عدم وجود أدوية منها.','The taxonomy is broad, but the number of individual medicine profiles currently available is limited. Empty classes are marked as awaiting profiles, not as having no medicines.')}</div>
  <label className="cdiSearch"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('ابحث باسم الدواء أو المادة الفعالة أو الاسم التجاري أو الاستطباب أو المجموعة...','Search medicine, active ingredient, brand, indication or class...')}/>{query&&<button type="button" onClick={()=>setQuery('')} aria-label="Clear search"><X size={16}/></button>}</label>
  <div className="cdiStats"><span><Layers3 size={15}/>{GROUPS.length} {t('مجموعة دوائية','therapeutic classes')}</span><span><Pill size={15}/>{medicines.length} {t('ملف مطابق','matching profiles')}</span></div>
  <div className="cdiLayout">
   <aside className="cdiGroups"><div className="cdiGroupTitle"><Filter size={15}/>{t('فهرس المجموعات','Class index')}</div><button className={group==='all'?'active':''} onClick={()=>setGroup('all')} type="button">{t('كل المجموعات','All classes')} <b>{CLINICAL_DRUG_PROFILES.length}</b></button>
    {filteredGroups.map(g=>{const n=CLINICAL_DRUG_PROFILES.filter(d=>g.terms.includes(d.id)).length;return <button key={g.id} type="button" className={group===g.id?'active':''} onClick={()=>setGroup(g.id)}><span>{ar?g.ar:g.en}</span><b>{n||'—'}</b></button>})}
   </aside>
   <div className="cdiResults"><div className="cdiResultsHead"><b>{t('الأدوية والمواد الفعالة','Medicines and active ingredients')}</b><span>{medicines.length} {t('نتيجة','results')}</span></div>
    {medicines.length?medicines.map(d=><button type="button" className="cdiMedicine" key={d.id} onClick={()=>setActive(d)}><span className="cdiPill"><Pill size={18}/></span><span><b>{ar?d.nameAr:d.nameEn}</b><small>{d.generic} · {ar?d.classAr:d.classEn}</small></span><span className="cdiOpen">{t('عرض الملف','Open profile')} ↗</span></button>):<div className="cdiEmpty">{t('لا توجد ملفات دوائية مرتبطة بهذه المجموعة حالياً. ستظهر هنا عند إضافة المواد ومراجعتها.','No individual profiles are linked to this class yet. They will appear here as records are added and reviewed.')}</div>}
   </div>
  </div>
  {active&&<div className="cdiOverlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setActive(null)}}><article className="cdiModal" role="dialog" aria-modal="true" aria-labelledby="cdiModalTitle">
   <header className="cdiModalHead"><span><Pill size={22}/></span><div><small>{t('الملف العلمي للمادة الفعالة','Active ingredient monograph')}</small><h2 id="cdiModalTitle">{ar?active.nameAr:active.nameEn}</h2><p>{active.generic}</p></div><button type="button" onClick={()=>setActive(null)} aria-label="Close"><X/></button></header>
   <div className="cdiMeta"><div><small>{t('المواد الفعالة','Active ingredients')}</small><b>{active.ingredients?.join(' + ')}</b></div><div><small>{t('المجموعة الدوائية','Therapeutic class')}</small><b>{ar?active.classAr:active.classEn}</b></div><div><small>{t('آخر مراجعة مسجلة','Recorded review')}</small><b>{active.review||t('غير محدد','Not specified')}</b></div></div>
   <div className="cdiReview"><ShieldAlert size={16}/>{t('تاريخ المراجعة المسجل لا يعني اعتماداً سريرياً شاملاً؛ راجع المصدر والنشرة المحلية لكل استعمال.','A recorded review date does not imply comprehensive clinical approval; verify each use against its source and local product information.')}</div>
   <section><h3>{t('آلية العمل','Mechanism of action')}</h3><p>{ar?active.mechanismAr:active.mechanismEn}</p></section>
   <section><h3>{t('الاستطبابات','Indications')}</h3>{list(txt(active,'indications'))}</section>
   <section><h3>{t('موانع الاستعمال','Contraindications')}</h3>{list(txt(active,'contraindications'))}</section>
   <section><h3>{t('الآثار الجانبية','Adverse effects')}</h3>{list(txt(active,'adverse'))}</section>
   <section><h3>{t('الإرشاد الصيدلاني','Pharmacist counselling')}</h3>{list(txt(active,'counseling'))}</section>
   <section><h3>{t('ملاحظات الجرعات','Dosing notes')}</h3><p>{ar?active.doseNoteAr:active.doseNoteEn}</p></section>
   <section><h3>{t('التداخلات الدوائية','Drug interactions')}</h3>{list(CLINICAL_DRUG_INTERACTIONS[active.id]?.[ar?'ar':'en'])}</section>
   <section className="cdiSources"><h3>{t('المراجع العلمية','Scientific sources')}</h3>{(active.sources||[]).map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.title}<ExternalLink size={14}/></a>)}</section>
   <footer>{t('مرجع معلوماتي للصيدلي؛ لا يغني عن التقييم السريري أو النشرة المعتمدة في بلد الاستخدام.','A pharmacist reference; it does not replace clinical assessment or the approved local product label.')}</footer>
  </article></div>}
 </section>;
}
