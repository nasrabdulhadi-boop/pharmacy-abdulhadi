import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_CLASSES} from '../src/clinicalDrugClassesData.js';
import {CLINICAL_DRUG_INTERACTIONS} from '../src/clinicalDrugInteractions.js';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';

test('pharmacological class reference has unique IDs and complete core sections',()=>{
 assert.ok(CLINICAL_DRUG_CLASSES.length>=10);
 assert.equal(new Set(CLINICAL_DRUG_CLASSES.map(x=>x.id)).size,CLINICAL_DRUG_CLASSES.length);
 for(const group of CLINICAL_DRUG_CLASSES){
  for(const key of ['nameAr','nameEn','familyAr','familyEn','mechanismAr','mechanismEn','subgroupsAr','subgroupsEn','generationsAr','generationsEn','indicationsAr','indicationsEn','contraAr','contraEn','adverseAr','adverseEn','interactionsAr','interactionsEn','doseAr','doseEn','precautionsAr','precautionsEn','resistanceAr','resistanceEn','sources','review'])assert.ok(group[key],group.id+' missing '+key);
  assert.ok(group.sources.length>0,group.id+' missing sources');
  for(const source of group.sources)assert.match(source.url,/^https:\/\//);
 }
});
test('cephalosporin reference describes five generations and differentiates key agents',()=>{
 const g=CLINICAL_DRUG_CLASSES.find(x=>x.id==='cephalosporins');
 assert.equal(g.generations.length,5);
 assert.ok(g.generations[2].spectrumEn.includes('Pseudomonas'));
 assert.ok(g.generations[4].drugs.includes('Ceftaroline'));
 assert.ok(g.doseEn.includes('no class-wide'));
});
test('groups without standardized generations explicitly say so',()=>{
 for(const id of ['penicillins','macrolides','tetracyclines','aminoglycosides','carbapenems']) {
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(/no |لا توجد|لا تُقسم/i.test(g.generationsEn+' '+g.generationsAr),id);
 }
});
test('all twelve existing medicine profiles have interaction notes in Arabic and English',()=>{
 assert.equal(Object.keys(CLINICAL_DRUG_INTERACTIONS).length,CLINICAL_DRUG_PROFILES.length);
 for(const d of CLINICAL_DRUG_PROFILES){
  const item=CLINICAL_DRUG_INTERACTIONS[d.id];
  assert.ok(item?.ar?.length>=2,d.id+' missing Arabic interaction notes');
  assert.ok(item?.en?.length>=2,d.id+' missing English interaction notes');
 }
});
