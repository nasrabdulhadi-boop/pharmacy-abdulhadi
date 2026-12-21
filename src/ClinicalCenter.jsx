import React,{useMemo,useState} from 'react';
import {Activity,BookOpen,Calculator,ChevronLeft,GitCompareArrows,Layers3,LibraryBig,Search,ShieldAlert,Stethoscope} from 'lucide-react';
import {getSystemDirection,getSystemLanguage,uiText,useSystemLanguage} from './systemLocale.js';
import './CLINICAL_CENTER.css';

const SECTIONS=[
 {id:'dose',label:'حاسبة الجرعات',subtitle:'حساب جرعات الأطفال والبالغين وفق قواعد موثقة',icon:Calculator,scope:'نبدأ بمضادات حيوية الأطفال، ثم خافضات الحرارة، ثم بقية الفئات.',items:['حساب الجرعة بالمليغرام','تحويل الجرعة إلى mL حسب تركيز المستحضر','عدد الجرعات والفاصل الزمني','الحد الأعلى والتنبيهات']},
 {id:'guide',label:'دليل الأدوية',subtitle:'مرجع علمي قابل للبحث بالاسم التجاري أو العلمي',icon:BookOpen,scope:'ملف مستقل لكل دواء، مع محتوى عربي وإنجليزي ومراجع موثقة.',items:['الاسم التجاري والعلمي والمواد الفعالة','الاستطبابات وآلية العمل','الجرعات وموانع الاستعمال','الآثار الجانبية والتحذيرات']},
 {id:'interactions',label:'التداخلات الدوائية',subtitle:'كشف التداخلات وتقييم شدتها والتدبير الصيدلاني',icon:GitCompareArrows,scope:'قاعدة تداخلات تربط الدواءين بالتأثير السريري والإجراء المطلوب.',items:['تصنيف شدة التداخل','الآلية والتأثير المتوقع','التوصية: تجنب أو تعديل أو مراقبة','مصدر المعلومة وتاريخ مراجعتها']},
 {id:'classes',label:'المجموعات الدوائية',subtitle:'تصنيف الأدوية ودراسة خصائص كل مجموعة',icon:Layers3,scope:'ربط الأدوية بمجموعاتها وتصنيفاتها العلمية دون تكرار بياناتها.',items:['التصنيف والاسم العلمي','آلية العمل والاستطبابات','موانع الاستعمال والآثار الجانبية','الجرعات والأدوية التابعة للمجموعة']},
 {id:'safety',label:'التحذيرات والسلامة',subtitle:'احتياطات الاستخدام والسمية والأخطاء الدوائية',icon:ShieldAlert,scope:'إبراز المخاطر المهمة قبل اتخاذ قرار الصرف أو الإرشاد.',items:['الأدوية عالية الخطورة','الحساسية وموانع الاستعمال','الجرعة الزائدة والسمية','الحمل والإرضاع والقصور الكلوي والكبدي']},
 {id:'sources',label:'المراجع والتحديثات',subtitle:'توثيق المصادر والإصدارات والمراجعات العلمية',icon:LibraryBig,scope:'لا تُعتمد معلومة سريرية قبل ربطها بمصدر وتاريخ مراجعة.',items:['المصدر العلمي ورابطه','تاريخ النشر والإصدار','تاريخ آخر مراجعة','حالة التحقق والمراجع العلمي']}
];
export default function ClinicalCenter(){
 useSystemLanguage();
 const language=getSystemLanguage();
 const [active,setActive]=useState('dose');
 const [query,setQuery]=useState('');
 const current=SECTIONS.find(x=>x.id===active)||SECTIONS[0];
 const filtered=useMemo(()=>SECTIONS.filter(x=>!query.trim()||[x.label,x.subtitle,x.scope,...x.items].join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())),[query]);
 const Icon=current.icon;
 return <section className="clinicalCenter" dir={getSystemDirection()} lang={language} aria-label={uiText('المركز الصيدلاني')}>
  <header className="clinicalHero">
   <div className="clinicalHeroMark"><Stethoscope size={25}/></div>
   <div className="clinicalHeroCopy"><span className="clinicalEyebrow">PHARMACY ABDULHADI · CLINICAL CENTER</span><h1>{uiText('المركز الصيدلاني')}</h1><p>{uiText('مرجع دوائي وحسابات سريرية وتداخلات وسلامة دوائية في مكان واحد.')}</p></div>
   <span className="clinicalHeroStatus"><i/> {uiText('وحدة مستقلة')}</span>
  </header>
  <div className="clinicalSearch"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={uiText('ابحث داخل أقسام المركز...')} aria-label={uiText('ابحث داخل أقسام المركز...')}/>{query&&<button type="button" onClick={()=>setQuery('')} aria-label={uiText('مسح البحث')}>×</button>}</div>
  <nav className="clinicalTabs" aria-label={uiText('تبويبات المركز')}>
   {filtered.map(item=>{const TabIcon=item.icon;return <button type="button" key={item.id} className={active===item.id?'active':''} onClick={()=>setActive(item.id)} aria-current={active===item.id?'page':undefined}><TabIcon size={17}/><span>{uiText(item.label)}</span><ChevronLeft className="clinicalTabArrow" size={15}/></button>})}
   {!filtered.length&&<p className="clinicalNoResults">{uiText('لا توجد أقسام مطابقة لعبارة البحث.')}</p>}
  </nav>
  <div className="clinicalPanel" key={current.id}>
   <div className="clinicalPanelHead"><span className="clinicalPanelIcon"><Icon size={23}/></span><div><span className="clinicalPanelEyebrow">{uiText('القسم المحدد')}</span><h2>{uiText(current.label)}</h2><p>{uiText(current.subtitle)}</p></div><span className="clinicalStage">{uiText('المرحلة صفر')}</span></div>
   <div className="clinicalPanelBody"><p className="clinicalScope">{uiText(current.scope)}</p><h3>{uiText('مكونات القسم')}</h3><div className="clinicalFeatureGrid">{current.items.map((item,index)=><div className="clinicalFeature" key={item}><span>{String(index+1).padStart(2,'0')}</span><b>{uiText(item)}</b></div>)}</div></div>
   <div className="clinicalNotice"><Activity size={17}/><span>{uiText('الهيكل جاهز للتطوير التدريجي. المحتوى والحسابات السريرية لن تُفعّل قبل إدخال قواعد موثقة واختبارها واعتمادها.')}</span></div>
  </div>
  <footer className="clinicalFooter"><span>{uiText('المعلومات السريرية للاستخدام المهني بعد التحقق من المصدر.')}</span><b>ABDULHADI PHARMACY</b></footer>
 </section>;
}
