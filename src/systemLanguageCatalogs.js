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
const loaders={ru:()=>import('./locales/ru.js'),uk:()=>import('./locales/uk.js'),tr:()=>import('./locales/tr.js'),ro:()=>import('./locales/ro.js'),fr:()=>import('./locales/fr.js'),de:()=>import('./locales/de.js')};
const sourceByEnglish=new Map();
const sourceByNormalized=new Map();
const reverse=new Map();
const addReverse=(value,source)=>{
 const key=typeof value==='string'?value.trim():'';
 if(!key)return;
 if(!reverse.has(key))reverse.set(key,new Set());
 reverse.get(key).add(source);
};
for(const [source,value] of Object.entries(ENGLISH_INTERFACE)){
 const normalizedSource=typeof source==='string'?source.trim():'';
 const key=typeof value==='string'?value.trim():'';
 if(normalizedSource&&!sourceByNormalized.has(normalizedSource))sourceByNormalized.set(normalizedSource,source);
 if(key&&!sourceByEnglish.has(key))sourceByEnglish.set(key,source);
 addReverse(value,source);
}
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
 if(typeof value!=='string')return value;
 // Normalize the Syrian pound display code in every interface language,
 // but translate surrounding text before applying the display code.
 // Presentation-only: stored values, calculations and currency fields remain untouched.
 const normalizeCurrency=text=>text.replace(/ل\.س/g,'SYP').replace(/(^|[\s:])LC(?=$|[\s.,])/g,'$1SYP');
 if(code==='ar')return normalizeCurrency(value);
 const key=value.trim(),preferred=sourceByEnglish.get(key),exactSource=Object.hasOwn(ENGLISH_INTERFACE,value)?value:null;
 const amountWithCurrency=key.match(/^(.+?)(\s+)([+-]?[\d,.]+)\s+ل\.س$/);
 if(amountWithCurrency){
  const prefix=translateInterfaceText(amountWithCurrency[1],code);
  return normalizeCurrency(value.replace(key,prefix+amountWithCurrency[2]+amountWithCurrency[3]+' ل.س'));
 }
 if(/^[+-]?[\d,.]+\s+ل\.س$/.test(key))return normalizeCurrency(key);
 const candidates=[];
 if(exactSource)candidates.push(exactSource);
 if(preferred&&!candidates.includes(preferred))candidates.push(preferred);
 for(const candidate of reverse.get(key)||[])if(!candidates.includes(candidate))candidates.push(candidate);
 const normalizedSource=sourceByNormalized.get(key);
 if(normalizedSource&&!candidates.includes(normalizedSource))candidates.push(normalizedSource);
 if(!candidates.includes(key))candidates.push(key);
 const resolved=candidates.map(source=>dictionaries[code]?.[source]??ENGLISH_INTERFACE[source]).filter(item=>typeof item==='string').map(item=>item.trim());
 const uniqueResolved=[...new Set(resolved)];
 const source=exactSource||preferred||sourceByNormalized.get(key)||key;
 const activityCount=key.match(/^([\d,.]+)(\s+)(?:حركة|حركات)$/);
 if(activityCount){
  const count=Number(activityCount[1].replace(/,/g,''));
  const labels={en:count===1?'activity':'activities',fr:count===1?'activité':'activités',de:count===1?'Aktivität':'Aktivitäten',tr:'hareket',ro:count===1?'activitate':'activități',ru:'операций'};
  return value.replace(key,activityCount[1]+activityCount[2]+(labels[code]||'activities'));
 }
 const counted=key.match(/^([\d,.]+)(\s+)(صنف يحتاج مراجعة|صنف يحتاج مراجعة التوريد|دفعة أو صنف حسب مؤشر النظام)$/);
 if(counted){const suffix=translateInterfaceText(counted[3],code);if(suffix!==counted[3])return value.replace(key,counted[1]+counted[2]+suffix);}
 const translated=uniqueResolved.length===1?uniqueResolved[0]:(dictionaries[code]?.[source]??ENGLISH_INTERFACE[source]);
 const translatedCore=typeof translated==='string'?translated.trim():translated;
 return normalizeCurrency(typeof translatedCore==='string'?value.replace(key,translatedCore):value);
}
