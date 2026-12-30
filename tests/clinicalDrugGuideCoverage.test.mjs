import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';
import {CLINICAL_DOSE_RULES} from '../src/clinicalDoseRules.js';
import {CLINICAL_GUIDE_DOSE_REFERENCES,GUIDE_DOSE_SOURCE_STATUS} from '../src/clinicalGuideDoseReferences.js';
import {clinicalDoseLabel} from '../src/clinicalDoseLabelsI18n.js';

test('all twelve current antibiotic monographs have at least one sourced dose reference or explicit calculator rule',()=>{
 const antibiotics=CLINICAL_DRUG_PROFILES.filter(p=>p.category==='antibiotic');
 assert.equal(antibiotics.length,12);
 for(const p of antibiotics){
  const hasGuide=(CLINICAL_GUIDE_DOSE_REFERENCES[p.id]||[]).length>0;
  const hasRule=CLINICAL_DOSE_RULES.some(r=>r.drugId===p.id);
  assert.ok(hasGuide||hasRule,p.id+' has no dose reference');
 }
});
test('all added NSAID and antidepressant monographs are grouped and have sourced dose references where available',()=>{
 for(const id of ['ibuprofen','naproxen','celecoxib','diclofenac','sertraline','fluoxetine','escitalopram','linezolid','trimethoprim-sulfamethoxazole']){
  assert.ok(CLINICAL_DRUG_PROFILES.some(p=>p.id===id),id+' profile');
 }
 for(const id of ['naproxen','celecoxib','diclofenac','meloxicam','indomethacin','sertraline','fluoxetine','escitalopram','paroxetine','venlafaxine','duloxetine']){
  assert.ok((CLINICAL_GUIDE_DOSE_REFERENCES[id]||[]).length>0,id+' sourced dose cards');
 }
});
test('every guide dose card is source linked and reference-only, never implicitly calculator enabled',()=>{
 assert.equal(GUIDE_DOSE_SOURCE_STATUS,'REFERENCE_ONLY_NOT_CALCULATOR_ENABLED');
 for(const [drug,items] of Object.entries(CLINICAL_GUIDE_DOSE_REFERENCES)){
  for(const item of items){
   assert.ok(item.id,drug+' dose id');
   assert.ok(item.indicationAr&&item.indicationEn,drug+' indication');
   assert.ok(item.doseAr&&item.doseEn,drug+' dose');
   assert.match(item.source,/^https:\/\//,drug+' source');
   assert.equal(item.calculationEnabled,undefined);
  }
 }
});
test('dose reference labels are localized in all supported system languages',()=>{
 for(const lang of ['ar','en','fr','ru','uk','tr','de','ro']){
  for(const key of ['contentEnglish','doseTitle','doseSubtitle','adult','pediatric','referenceOnly','openSource','noDose']){
   assert.ok(clinicalDoseLabel(key,lang).length>2,lang+' '+key);
  }
 }
});
