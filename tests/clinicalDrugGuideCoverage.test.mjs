import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';
import {CLINICAL_DOSE_RULES} from '../src/clinicalDoseRules.js';
import {CLINICAL_GUIDE_DOSE_REFERENCES,GUIDE_DOSE_SOURCE_STATUS} from '../src/clinicalGuideDoseReferences.js';
import {clinicalDoseLabel} from '../src/clinicalDoseLabelsI18n.js';

test('all 73 antibiotic monographs retain explicit bilingual dosing boundaries and sources',()=>{
 const antibiotics=CLINICAL_DRUG_PROFILES.filter(p=>p.category==='antibiotic');
 assert.equal(antibiotics.length,73);
 for(const p of antibiotics){
  assert.ok(p.doseNoteAr?.trim() && p.doseNoteEn?.trim(),p.id+' missing agent-specific dose note');
  assert.ok(p.sources?.length>0,p.id+' missing product or clinical reference');
  const hasGuide=(CLINICAL_GUIDE_DOSE_REFERENCES[p.id]||[]).length>0;
  const hasRule=CLINICAL_DOSE_RULES.some(r=>r.drugId===p.id);
  if(!hasGuide&&!hasRule){
   assert.ok(/حسب|تختلف|لا توجد|لا تُعمم|لا تستخدم|راجع|تحقق/.test(p.doseNoteAr),p.id+' dose note lacks a clear Arabic boundary');
   assert.ok(/depends|differ|no class-wide|no universal|do not|verify|refer|label/i.test(p.doseNoteEn),p.id+' dose note lacks a clear English boundary');
  }
  if(['penicillin-v','ampicillin','dicloxacillin','piperacillin-tazobactam','cefazolin','cefaclor','cefpodoxime','ceftriaxone','cefotaxime','ceftazidime','cefepime','clarithromycin','erythromycin','minocycline','tetracycline','tigecycline','flucloxacillin','benzylpenicillin','oxacillin'].includes(p.id)) assert.ok(p.ageNoteAr&&p.ageNoteEn,p.id+' missing age eligibility note');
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
  for(const key of ['contentEnglish','doseTitle','doseSubtitle','adult','pediatric','referenceOnly','openSource','noDose','ageGroups']){
   assert.ok(clinicalDoseLabel(key,lang).length>2,lang+' '+key);
  }
 }
});

test('expanded antibiotic subgroup records resolve to all 31 profiles',async()=>{
 const {getClinicalSubgroups}=await import('../src/clinicalDrugSubgroups.js');
 const ids=new Set(CLINICAL_DRUG_PROFILES.map(p=>p.id));
 for(const subgroup of getClinicalSubgroups('antibiotic')) for(const id of subgroup.drugIds) assert.ok(ids.has(id),subgroup.id+': '+id);
 for(const id of ['penicillin-v','ampicillin','dicloxacillin','piperacillin-tazobactam','flucloxacillin','benzylpenicillin','oxacillin']) assert.ok(getClinicalSubgroups('antibiotic').find(s=>s.id==='penicillins').drugIds.includes(id));
 for(const id of ['cefazolin','cefaclor','cefpodoxime','ceftriaxone','cefotaxime','ceftazidime','cefepime']) assert.ok(getClinicalSubgroups('antibiotic').find(s=>s.id==='cephalosporins').drugIds.includes(id));
 for(const id of ['clarithromycin','erythromycin']) assert.ok(getClinicalSubgroups('antibiotic').find(s=>s.id==='macrolides').drugIds.includes(id));
 for(const id of ['minocycline','tetracycline']) assert.ok(getClinicalSubgroups('antibiotic').find(s=>s.id==='tetracyclines').drugIds.includes(id));
  assert.ok(getClinicalSubgroups('antibiotic').find(s=>s.id==='glycylcyclines').drugIds.includes('tigecycline'));
});
