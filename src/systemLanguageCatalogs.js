import {ADMIN_EN,CAPABILITY_LABELS} from './systemAdminEnglish.js';
import {SYSTEM_EN} from './systemTranslations.js';
import {BRANCH_EN} from './systemBranchEnglish.js';
import {EXTRA_INTERFACE_TRANSLATIONS} from './systemLanguageCoverage.js';

export const ENGLISH_INTERFACE=Object.freeze({
 ...ADMIN_EN,
 ...SYSTEM_EN,
 ...BRANCH_EN,
 ...EXTRA_INTERFACE_TRANSLATIONS.en,
 ...Object.fromEntries(Object.values(CAPABILITY_LABELS))
});
const dictionaries={en:ENGLISH_INTERFACE},pending={};
const loaders={ru:()=>import('./locales/ru.js'),tr:()=>import('./locales/tr.js'),ro:()=>import('./locales/ro.js'),fr:()=>import('./locales/fr.js'),de:()=>import('./locales/de.js')};
const sourceByEnglish=new Map();
for(const [source,value] of Object.entries(ENGLISH_INTERFACE))if(!sourceByEnglish.has(value))sourceByEnglish.set(value,source);
const reverse=new Map();
const addReverse=(value,source)=>{if(!reverse.has(value))reverse.set(value,new Set());reverse.get(value).add(source);};
for(const [source,value] of Object.entries(ENGLISH_INTERFACE))addReverse(value,source);
export async function loadInterfaceLanguage(code){
 if(code==='ar'||dictionaries[code])return;
 if(!loaders[code])throw Error('unsupported_language');
 if(!pending[code])pending[code]=loaders[code]().then(module=>{
  dictionaries[code]={...module.default,...(EXTRA_INTERFACE_TRANSLATIONS[code]||{})};
  for(const [source,value] of Object.entries(dictionaries[code]))addReverse(value,source);
 }).catch(error=>{delete pending[code];throw error;});
 await pending[code];
}
export function sourceInterfaceTexts(value){const text=typeof value==='string'?value.trim():'';return reverse.has(text)?[...reverse.get(text)]:[text];}
export const sourceInterfaceText=value=>sourceInterfaceTexts(value)[0];
export function translateInterfaceText(value,code='ar'){
 if(code==='ar'||typeof value!=='string')return value;
 // Normalize the Syrian pound display code everywhere in non-Arabic UI text.
 // This is presentation-only; it never changes stored or calculated amounts.
 const currencyNormalized=value.replace(/ل\.س/g,'SYP').replace(/(^|[\\s:])LC(?=$|[\\s.,])/g,'$1SYP');
 if(currencyNormalized!==value)return currencyNormalized;
 if(/^[+-]?[\d,.\s]+\s+ل\.س$/.test(value))return value.replace(/ل\.س$/,'SYP');
 const key=value.trim(),source=sourceByEnglish.get(key)||key;
 const activityCount=key.match(/^([\d,.]+)(\s+)(?:حركة|حركات)$/);
 if(activityCount){
  const count=Number(activityCount[1].replace(/,/g,''));
  const labels={en:count===1?'activity':'activities',fr:count===1?'activité':'activités',de:count===1?'Aktivität':'Aktivitäten',tr:'hareket',ro:count===1?'activitate':'activități',ru:'операций'};
  return value.replace(key,activityCount[1]+activityCount[2]+(labels[code]||'activities'));
 }
 const counted=key.match(/^([\d,.]+)(\s+)(صنف يحتاج مراجعة|صنف يحتاج مراجعة التوريد|دفعة أو صنف حسب مؤشر النظام)$/);
 if(counted){const suffix=translateInterfaceText(counted[3],code);if(suffix!==counted[3])return value.replace(key,counted[1]+counted[2]+suffix);}
 const translated=dictionaries[code]?.[source]??ENGLISH_INTERFACE[source];
 return typeof translated==='string'?value.replace(key,translated):value;
}
