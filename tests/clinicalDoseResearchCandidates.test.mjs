import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DOSE_RULES} from '../src/clinicalDoseRules.js';
import {CLINICAL_DOSE_RESEARCH_CANDIDATES} from '../src/clinicalDoseResearchCandidates.js';

test('cefalexin research candidates are source-linked and remain disabled',()=>{
 assert.equal(CLINICAL_DOSE_RESEARCH_CANDIDATES.length,3);
 for(const candidate of CLINICAL_DOSE_RESEARCH_CANDIDATES){
  assert.equal(candidate.ingredientInn,'cefalexin');
  assert.equal(candidate.approvalStatus,'PROVISIONAL_REVIEW_REQUIRED');
  assert.equal(candidate.calculatorEnabled,false);
  assert.ok(candidate.source.url.startsWith('https://'));
  assert.ok(candidate.source.section);
  assert.ok(candidate.ageMinimumDays>=28);
  assert.ok(candidate.exclusions.includes('neonates'));
  assert.equal(CLINICAL_DOSE_RULES.some(rule=>rule.id===candidate.id),false);
 }
});

test('cefalexin candidate dose caps and durations are explicit',()=>{
 for(const candidate of CLINICAL_DOSE_RESEARCH_CANDIDATES){
  assert.equal(candidate.dosageMode,'mg/kg/dose');
  assert.equal(candidate.doseMgPerKg,20);
  assert.equal(candidate.frequencyPerDay,3);
  assert.equal(candidate.intervalHours,8);
  assert.equal(candidate.maxDoseMg,750);
  assert.ok(candidate.durationDaysMin>0);
  assert.ok(candidate.durationDaysMax>=candidate.durationDaysMin);
 }
});
