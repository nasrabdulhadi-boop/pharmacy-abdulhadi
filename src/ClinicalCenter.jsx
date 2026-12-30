import React,{useMemo,useState} from 'react';
import {Activity,BookOpen,Calculator,ChevronLeft,GitCompareArrows,Layers3,LibraryBig,Search,ShieldAlert,Stethoscope} from 'lucide-react';
import {getSystemDirection,getSystemLanguage,useSystemLanguage} from './systemLocale.js';
import {clinicalText} from './clinicalCenterI18n.js';
import './CLINICAL_CENTER.css';
import ClinicalDoseCalculator from './ClinicalDoseCalculator.jsx';
import ClinicalDrugIndex from './ClinicalDrugIndex.jsx';
import ClinicalDrugClasses from './ClinicalDrugClasses.jsx';

const SECTIONS=[
 {id:'dose',label:'حاسبة الجرعات',subtitle:'حساب جرعات الأطفال والبالغين وفق قواعد موثقة',icon:Calculator,scope:'نبدأ بمضادات حيوية الأطفال، ثم خافضات الحرارة، ثم بقية الفئات.',items:['حساب الجرعة بالمليغرام','تحويل الجرعة إلى mL حسب تركيز المستحضر','عدد الجرعات والفاصل الزمني','الحد الأعلى والتنبيهات']},
 {id:'guide',label:'دليل الأدوية',subtitle:'مرجع علمي قابل للبحث بالاسم التجاري أو العلمي',icon:BookOpen,scope:'ملف مستقل لكل دواء، مع محتوى عربي وإنجليزي ومراجع موثقة.',items:['الاسم التجاري والعلمي والمواد الفعالة','الاستطبابات وآلية العمل','الجرعات وموانع الاستعمال','الآثار الجانبية والتحذيرات']},
 {id:'interactions',label:'التداخلات الدوائية',subtitle:'كشف التداخلات وتقييم شدتها والتدبير الصيدلاني',icon:GitCompareArrows,scope:'قاعدة تداخلات تربط الدواءين بالتأثير السريري والإجراء المطلوب.',items:['تصنيف شدة التداخل','الآلية والتأثير المتوقع','التوصية: تجنب أو تعديل أو مراقبة','مصدر المعلومة وتاريخ مراجعتها']},
 {id:'classes',label:'المجموعات الدوائية',subtitle:'تصنيف الأدوية ودراسة خصائص كل مجموعة',icon:Layers3,scope:'ربط الأدوية بمجموعاتها وتصنيفاتها العلمية دون تكرار بياناتها.',items:['التصنيف والاسم العلمي','آلية العمل والاستطبابات','موانع الاستعمال والآثار الجانبية','الجرعات والأدوية التابعة للمجموعة']},
 {id:'safety',label:'التحذيرات والسلامة',subtitle:'احتياطات الاستخدام والسمية والأخطاء الدوائية',icon:ShieldAlert,scope:'إبراز المخاطر المهمة قبل اتخاذ قرار الصرف أو الإرشاد.',items:['الأدوية عالية الخطورة','الحساسية وموانع الاستعمال','الجرعة الزائدة والسمية','الحمل والإرضاع والقصور الكلوي والكبدي']},
 {id:'sources',label:'المراجع والتحديثات',subtitle:'توثيق المصادر والإصدارات والمراجعات العلمية',icon:LibraryBig,scope:'لا تُعتمد معلومة سريرية قبل ربطها بمصدر وتاريخ مراجعة.',items:['المصدر العلمي ورابطه','تاريخ النشر والإصدار','تاريخ آخر مراجعة','حالة التحقق والمراجع العلمي']}
];
export default function ClinicalCenter({supabase}){
 useSystemLanguage();
 const language=getSystemLanguage();
 const t=value=>clinicalText(value,language);
 const [active,setActive]=useState('dose');
 const [query,setQuery]=useState('');
 const [requestedDrugId,setRequestedDrugId]=useState(null);
 const current=SECTIONS.find(x=>x.id===active)||SECTIONS[0];
 const filtered=useMemo(()=>SECTIONS.filter(x=>!query.trim()||[x.label,x.subtitle,x.scope,...x.items].map(t).join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())),[query,language]);
 const Icon=current.icon;
 return <section className="clinicalCenter" dir={getSystemDirection()} lang={language} aria-label={t('المركز الصيدلاني')}>
  <header className="clinicalHero">
   <div className="clinicalHeroMark"><img src="/logo.png" alt={t('شعار صيدلية عبدالهادي')}/></div>
   <div className="clinicalHeroCopy"><span className="clinicalEyebrow">PHARMACY ABDULHADI · CLINICAL CENTER</span><h1>{t('المركز الصيدلاني')}</h1><p>{t('مرجع دوائي وحسابات سريرية وتداخلات وسلامة دوائية في مكان واحد.')}</p></div>
   <span className="clinicalHeroStatus"><i/> {t('وحدة مستقلة')}</span>
  </header>
  <div className="clinicalSearch"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('ابحث داخل أقسام المركز...')} aria-label={t('ابحث داخل أقسام المركز...')}/>{query&&<button type="button" onClick={()=>setQuery('')} aria-label={t('مسح البحث')}>×</button>}</div>
  <nav className="clinicalTabs" aria-label={t('تبويبات المركز')}>
   {filtered.map(item=>{const TabIcon=item.icon;return <button type="button" key={item.id} className={active===item.id?'active':''} onClick={()=>setActive(item.id)} aria-current={active===item.id?'page':undefined}><TabIcon size={17}/><span>{t(item.label)}</span><ChevronLeft className="clinicalTabArrow" size={15}/></button>})}
   {!filtered.length&&<p className="clinicalNoResults">{t('لا توجد أقسام مطابقة لعبارة البحث.')}</p>}
  </nav>
  <div className="clinicalPanel" key={current.id}>
   <div className="clinicalPanelHead"><span className="clinicalPanelIcon"><Icon size={23}/></span><div><span className="clinicalPanelEyebrow">{t('القسم المحدد')}</span><h2>{t(current.label)}</h2><p>{t(current.subtitle)}</p></div><span className="clinicalStage">{current.id==='dose'?t('المرحلة الأولى'):current.id==='guide'?t('المرحلة الثانية'):current.id==='classes'?t('المرحلة الثالثة'):t('المرحلة صفر')}</span></div>
   {current.id==='dose'?<div className="clinicalPanelBody clinicalDosePanel"><ClinicalDoseCalculator supabase={supabase}/></div>:current.id==='guide'?<div className="clinicalPanelBody clinicalGuidePanel"><ClinicalDrugIndex requestedDrugId={requestedDrugId}/></div>:current.id==='classes'?<div className="clinicalPanelBody clinicalGuidePanel"><ClinicalDrugClasses onSelectDrug={id=>{setRequestedDrugId(id);setActive('guide');}}/></div>:<div className="clinicalPanelBody"><p className="clinicalScope">{t(current.scope)}</p><h3>{t('مكونات القسم')}</h3><div className="clinicalFeatureGrid">{current.items.map((item,index)=><div className="clinicalFeature" key={item}><span>{String(index+1).padStart(2,'0')}</span><b>{t(item)}</b></div>)}</div></div>}
   <div className="clinicalNotice"><Activity size={17}/><span>{current.id==='dose'?t('قواعد الجرعات الأولية مرتبطة بمصادر علمية وتحتاج اعتماداً علمياً محلياً قبل استخدامها للصرف. بقية أقسام المركز ما زالت قيد التطوير.'):current.id==='guide'?t('الدليل يحتوي ملفات دوائية أولية موثقة، ويجب مطابقة كل مستحضر مع نشرته المحلية ومراجعة التحديثات قبل الصرف.'):current.id==='classes'?t('مرجع المجموعات قيد التوسع المرحلي؛ الجرعات العامة ليست وصفة ولا تُفعّل بالحاسبة دون قواعد مستقلة موثقة.'):t('الهيكل جاهز للتطوير التدريجي. المحتوى والحسابات السريرية لن تُفعّل قبل إدخال قواعد موثقة واختبارها واعتمادها.')}</span></div>
  </div>
  <footer className="clinicalFooter"><span>{t('المعلومات السريرية للاستخدام المهني بعد التحقق من المصدر.')}</span><b>ABDULHADI PHARMACY</b></footer>
 </section>;
}
