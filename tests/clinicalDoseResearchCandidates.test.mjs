import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DOSE_RULES} from '../src/clinicalDoseRules.js';
import {CLINICAL_DOSE_RESEARCH_CANDIDATES} from '../src/clinicalDoseResearchCandidates.js';

test('all antibiotic research candidates are source-linked and non-executable',()=>{
 assert.equal(CLINICAL_DOSE_RESEARCH_CANDIDATES.length,7);
 for(const candidate of CLINICAL_DOSE_RESEARCH_CANDIDATES){
  assert.ok(['cefalexin','amoxicillin'].includes(candidate.ingredientInn));
  assert.equal(candidate.approvalStatus,'PROVISIONAL_REVIEW_REQUIRED');
  assert.equal(candidate.calculatorEnabled,false);
  assert.ok(candidate.source.url.startsWith('https://'));
  assert.ok(candidate.source.section);
  assert.ok(candidate.exclusions.some(x=>['neonates','under-3-months','young-infants-require-age-specific-review'].includes(x)));
  assert.equal(CLINICAL_DOSE_RULES.some(rule=>rule.id===candidate.id),false);
 }
});

test('each candidate has explicit dose, interval, cap and duration boundaries',()=>{
 for(const candidate of CLINICAL_DOSE_RESEARCH_CANDIDATES){
  assert.equal(candidate.dosageMode,'mg/kg/dose');
  assert.ok(candidate.doseMgPerKg>0);
  assert.ok(candidate.frequencyPerDay>0);
  assert.ok(candidate.intervalHours>0);
  assert.ok(candidate.maxDoseMg>0);
  assert.ok(candidate.durationDaysMin>0);
  assert.ok(candidate.durationDaysMax>=candidate.durationDaysMin);
 }
});

test('cefalexin uncomplicated UTI candidate is limited to well children over 3 months',()=>{
 const candidate=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='cefalexin-uti-well-child-over-3-months-rch');
 assert.ok(candidate);
 assert.equal(candidate.ageMinimumDays,91);
 assert.ok(candidate.exclusions.includes('under-3-months'));
 assert.ok(candidate.exclusions.includes('systemically-unwell'));
 assert.ok(candidate.exclusions.includes('acute-pyelonephritis'));
});

test('amoxicillin candidates distinguish otitis media and pneumonia regimens',()=>{
 const otitis=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='amoxicillin-acute-otitis-media-rch');
 const pneumonia=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='amoxicillin-pneumonia-mild-outpatient-rch');
 const moderate=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='amoxicillin-pneumonia-moderate-inpatient-rch');
 assert.equal(otitis.frequencyPerDay,2);
 assert.equal(otitis.durationDaysMin,5);
 assert.equal(pneumonia.frequencyPerDay,3);
 assert.deepEqual([pneumonia.durationDaysMin,pneumonia.durationDaysMax],[3,5]);
 assert.equal(moderate.frequencyPerDay,3);
 assert.equal(moderate.durationDaysMin,5);
 assert.equal(moderate.durationDaysMax,5);
});
