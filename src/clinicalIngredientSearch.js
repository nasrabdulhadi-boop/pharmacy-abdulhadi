import {CLINICAL_DRUGS} from './clinicalDoseRules.js';

const ALIASES={
 amoxicillin:['amoxicillin','amox','أموكسيسيلين','اموكسيسيلين','أموكس','اموكس'],
 'amoxicillin-clavulanate':['amoxicillin clavulanate','amoxicillin/clavulanate','co-amoxiclav','augmentin','أموكسيسيلين كلافولانات','أموكسكلاف','أموكسيكلاف','اوغمنتين','أوجمنتين'],
 azithromycin:['azithromycin','azithro','أزيثروميسين','ازيثرومايسين','أزيثرو'],
 cefixime:['cefixime','سيفيكسيم','سيفيكسيم'],
 paracetamol:['paracetamol','acetaminophen','acetaminophen','باراسيتامول','بنادول'],
 ibuprofen:['ibuprofen','ايبوبروفين','إيبوبروفين','بروفين']
};

export function normalizeIngredientQuery(value){
 return String(value??'').normalize('NFC').toLocaleLowerCase().replace(/[\u064B-\u065F\u0670]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/[\s/_-]+/g,' ').trim();
}

export function searchClinicalIngredients(query,drugs=CLINICAL_DRUGS){
 const q=normalizeIngredientQuery(query);
 if(!q)return [];
 return drugs.filter(drug=>{
  const terms=[drug.nameAr,drug.nameEn,drug.id,...(drug.ingredients||[]),...(ALIASES[drug.id]||[])];
  return terms.some(term=>normalizeIngredientQuery(term).includes(q));
 });
}
