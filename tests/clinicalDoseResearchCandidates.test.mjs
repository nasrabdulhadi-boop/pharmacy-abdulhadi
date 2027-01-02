import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DOSE_RULES} from '../src/clinicalDoseRules.js';
import {CLINICAL_DOSE_RESEARCH_CANDIDATES} from '../src/clinicalDoseResearchCandidates.js';

test('all research candidates are source-linked and non-executable',()=>{
 assert.equal(CLINICAL_DOSE_RESEARCH_CANDIDATES.length,37);
 for(const candidate of CLINICAL_DOSE_RESEARCH_CANDIDATES){
  assert.ok(['cefalexin','amoxicillin','azithromycin','cefuroxime axetil','paracetamol','ibuprofen','cetirizine','loratadine','dexamethasone','prednisolone'].includes(candidate.ingredientInn));
  assert.equal(candidate.approvalStatus,'PROVISIONAL_REVIEW_REQUIRED');
  assert.equal(candidate.calculatorEnabled,false);
  assert.ok(candidate.source.url.startsWith('https://'));
  assert.ok(candidate.source.section);
  assert.ok(candidate.exclusions.length>0);
  assert.equal(CLINICAL_DOSE_RULES.some(rule=>rule.id===candidate.id),false);
 }
});

test('each candidate has explicit dose and interval boundaries with explicit duration only when sourced',()=>{
 for(const candidate of CLINICAL_DOSE_RESEARCH_CANDIDATES){
  assert.ok(['mg/kg/dose','mg/kg/day','fixed'].includes(candidate.dosageMode));
  if(candidate.dosageMode==='mg/kg/day') assert.ok(candidate.doseMgPerKgDay>0);
  else if(candidate.dosageMode==='mg/kg/dose') assert.ok(candidate.doseMgPerKg>0);
  else assert.ok(candidate.doseFixedMg>0 && candidate.doseFixedMgMax>=candidate.doseFixedMg);
  if(candidate.doseMgPerKgMax!==undefined) assert.ok(candidate.doseMgPerKgMax>=candidate.doseMgPerKg);
  if(candidate.maxDoseMg!==undefined) assert.ok(candidate.maxDoseMg>0);
  else assert.ok(candidate.maxDailyDoseMgPerKg>0 || candidate.maxDailyDoseMg>0);
  if(candidate.frequencyNotSpecifiedBySource===true){
   assert.equal(candidate.frequencyPerDay,null);
   assert.equal(candidate.intervalHours,null);
  } else {
   assert.ok(candidate.frequencyPerDay>0);
   assert.ok(candidate.intervalHours>0);
  }
  const hasDurationMin=candidate.durationDaysMin!==undefined && candidate.durationDaysMin!==null;
  const hasDurationMax=candidate.durationDaysMax!==undefined && candidate.durationDaysMax!==null;
  assert.equal(hasDurationMin,hasDurationMax);
  if(hasDurationMin){
   assert.ok(candidate.durationDaysMin>0);
   assert.ok(candidate.durationDaysMax>=candidate.durationDaysMin);
  } else {
   assert.equal(candidate.durationNotSpecifiedBySource,true);
  }
 }
});

test('cefalexin uncomplicated UTI candidate is limited to well children over 3 months',()=>{
 const candidate=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='cefalexin-uti-well-child-over-3-months-rch');
 assert.ok(candidate);
 assert.equal(candidate.ageMinimumMonths,3);
 assert.equal(candidate.ageMinimumInclusive,false);
 assert.match(candidate.indicationEn,/Cystitis/);
 assert.ok(candidate.exclusions.includes('under-3-months'));
 assert.ok(candidate.exclusions.includes('systemically-unwell'));
 assert.ok(candidate.exclusions.includes('acute-pyelonephritis'));
});

test('cefalexin pyelonephritis regimens are separated by the 12-month age boundary',()=>{
 const under12=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='cefalexin-pyelonephritis-under-12m-rch');
 const from12=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='cefalexin-pyelonephritis-12m-plus-rch');
 assert.ok(under12 && from12);
 assert.deepEqual([under12.ageMinimumMonths,under12.ageMaximumMonths],[3,12]);
 assert.equal(under12.ageMinimumInclusive,false);
 assert.equal(under12.ageMaximumInclusive,false);
 assert.deepEqual([under12.doseMgPerKg,under12.frequencyPerDay,under12.maxDoseMg],[25,4,1000]);
 assert.equal(under12.exclusions.includes('specialist-consultation-under-6-months'),true);
 assert.equal(from12.ageMinimumMonths,12);
 assert.deepEqual([from12.doseMgPerKg,from12.frequencyPerDay,from12.maxDoseMg],[45,3,1500]);
 assert.equal(under12.durationDaysMax,10);
 assert.equal(from12.durationDaysMax,10);
});

test('osteomyelitis cefalexin is only an oral step-down candidate',()=>{
 const candidate=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='cefalexin-osteomyelitis-oral-stepdown-rch');
 assert.ok(candidate);
 assert.equal(candidate.doseMgPerKg,45);
 assert.equal(candidate.frequencyPerDay,3);
 assert.equal(candidate.maxDoseMg,1500);
 assert.equal(candidate.durationDaysMin,21);
 assert.ok(candidate.exclusions.includes('requires-afebrile-and-clinical-improvement'));
 assert.ok(candidate.exclusions.includes('specialist-supervision'));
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

test('azithromycin pertussis candidates preserve the age split and loading/maintenance phases',()=>{
 const under6=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='azithromycin-pertussis-under-6m-rch');
 const from6=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='azithromycin-pertussis-6m-plus-rch');
 assert.ok(under6 && from6);
 assert.equal(under6.doseMgPerKg,10);
 assert.equal(under6.durationDaysMin,5);
 assert.deepEqual([under6.ageMinimumMonths,under6.ageMaximumMonths],[0,6]);
 assert.equal(under6.ageMinimumInclusive,true);
 assert.equal(under6.ageMaximumInclusive,false);
 assert.equal(from6.ageMinimumMonths,6);
 assert.equal(from6.dosePhases.length,2);
 assert.deepEqual(from6.dosePhases.map(x=>x.doseMgPerKg),[10,5]);
 assert.deepEqual(from6.dosePhases.map(x=>x.days),[1,4]);
 assert.deepEqual(from6.dosePhases.map(x=>x.maxDoseMg),[500,250]);
 assert.equal(from6.frequencyPerDay,1);
});

test('cefuroxime axetil label candidates are suspension-specific and daily-dose based',()=>{
 const pharyngitis=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='cefuroxime-axetil-pharyngitis-tonsillitis-suspension-label');
 const otitis=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='cefuroxime-axetil-acute-otitis-media-suspension-label');
 const impetigo=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='cefuroxime-axetil-impetigo-suspension-label');
 const sinusitis=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='cefuroxime-axetil-acute-bacterial-maxillary-sinusitis-suspension-label');
 assert.ok(pharyngitis && otitis && impetigo && sinusitis);
 for(const candidate of [pharyngitis,otitis,impetigo,sinusitis]){
  assert.equal(candidate.dosageFormScope,'oral-suspension-only');
  assert.equal(candidate.dosageMode,'mg/kg/day');
  assert.equal(candidate.frequencyPerDay,2);
  assert.deepEqual([candidate.ageMinimumMonths,candidate.ageMaximumMonths],[3,144]);
  assert.ok(candidate.exclusions.includes('tablet-suspension-not-interchangeable'));
  assert.ok(candidate.exclusions.includes('renal-failure-no-established-pediatric-regimen'));
 }
 assert.deepEqual([pharyngitis.doseMgPerKgDay,pharyngitis.maxDailyDoseMg,pharyngitis.durationDaysMin],[20,500,10]);
 assert.deepEqual([otitis.doseMgPerKgDay,otitis.maxDailyDoseMg,otitis.durationDaysMin],[30,1000,10]);
 assert.deepEqual([impetigo.doseMgPerKgDay,impetigo.maxDailyDoseMg,impetigo.durationDaysMin],[30,1000,10]);
 assert.deepEqual([sinusitis.doseMgPerKgDay,sinusitis.maxDailyDoseMg,sinusitis.durationDaysMin],[30,1000,10]);
 assert.ok(sinusitis.exclusions.includes('bacterial-diagnosis-required'));
 assert.match(sinusitis.notes,/with food/i);
});

test('term-neonate paracetamol is separated from the one-month-plus rule',()=>{
 const candidate=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='paracetamol-term-neonate-mild-pain-fever');
 assert.ok(candidate);
 assert.deepEqual([candidate.doseMgPerKg,candidate.doseMgPerKgMax,candidate.frequencyPerDay,candidate.maxDailyDoseMgPerKg],[10,15,3,45]);
 assert.deepEqual([candidate.ageMinimumMonths,candidate.ageMaximumMonths,candidate.ageMaximumInclusive],[0,1,false]);
 assert.ok(candidate.exclusions.includes('premature-neonate-not-covered'));
 assert.ok(candidate.exclusions.includes('liquid-excipient-suitability-required'));
});
test('ibuprofen pediatric candidate has strict age and weight eligibility and safety cautions',()=>{
 const candidate=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='ibuprofen-pediatric-pain-fever-over-3m-over-5kg');
 assert.ok(candidate);
 assert.deepEqual([candidate.ageMinimumMonths,candidate.ageMinimumInclusive,candidate.weightMinimumKg,candidate.weightMinimumInclusive],[3,false,5,false]);
 assert.deepEqual([candidate.doseMgPerKgMin,candidate.doseMgPerKg,candidate.frequencyPerDay,candidate.maxDailyDoseMgPerKg],[5,10,3,30]);
 assert.ok(candidate.exclusions.includes('dehydration-or-inadequate-hydration'));
 assert.ok(candidate.exclusions.includes('renal-impairment'));
});

test('adult fixed-dose candidates have explicit per-dose and daily caps',()=>{
 const paracetamol=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='paracetamol-adult-oral-18-plus');
 const ibuprofen=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='ibuprofen-adult-oral-18-plus');
 assert.ok(paracetamol && ibuprofen);
 assert.deepEqual([paracetamol.doseFixedMg,paracetamol.doseFixedMgMax,paracetamol.maxDailyDoseMg,paracetamol.weightMinimumKg],[500,1000,4000,50]);
 assert.deepEqual([ibuprofen.doseFixedMg,ibuprofen.doseFixedMgMax,ibuprofen.maxDailyDoseMg,ibuprofen.frequencyPerDay],[200,400,1200,3]);
 assert.ok(ibuprofen.exclusions.includes('third-trimester-pregnancy'));
});

test('antihistamine candidates preserve age and weight-specific label bands',()=>{
 const cetirizineChild=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='cetirizine-pediatric-6-to-under-12-oral');
 const loratadineLow=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='loratadine-pediatric-2-to-12-weight-under-30kg');
 const loratadineHigh=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='loratadine-pediatric-2-to-12-weight-over-30kg');
 assert.deepEqual([cetirizineChild.doseFixedMg,cetirizineChild.frequencyPerDay,cetirizineChild.ageMinimumMonths,cetirizineChild.ageMaximumMonths,cetirizineChild.ageMaximumInclusive],[5,2,72,144,true]);
 assert.deepEqual([loratadineLow.doseFixedMg,loratadineLow.weightMaximumKg,loratadineLow.weightMaximumInclusive],[5,30,false]);
 assert.equal(loratadineLow.ageMaximumInclusive,true);
 assert.deepEqual([loratadineHigh.doseFixedMg,loratadineHigh.weightMinimumKg,loratadineHigh.weightMinimumInclusive],[10,30,false]);
 assert.equal(loratadineHigh.ageMaximumInclusive,true);
});

test('antihistamine dose candidates are restricted to scored 10 mg tablets',()=>{
 const antihistamines=CLINICAL_DOSE_RESEARCH_CANDIDATES.filter(x=>x.therapeuticClass==='antihistamine');
 assert.equal(antihistamines.length,6);
 for(const candidate of antihistamines) assert.equal(candidate.dosageFormScope,'scored-10mg-tablet-only');
});
test('cetirizine and loratadine age bands do not silently overlap',()=>{
 const cetirizineChild=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='cetirizine-pediatric-6-to-under-12-oral');
 const cetirizineAdolescent=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='cetirizine-adolescent-12-to-under-18-oral');
 const loratadineChild=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='loratadine-pediatric-2-to-12-weight-under-30kg');
 const loratadineOlder=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='loratadine-over-12-oral');
 assert.equal(cetirizineChild.ageMaximumInclusive,true);
 assert.equal(cetirizineAdolescent.ageMinimumInclusive,false);
 assert.equal(loratadineChild.ageMaximumInclusive,true);
 assert.equal(loratadineOlder.ageMinimumInclusive,false);
});

test('adult cefuroxime tablet candidates are indication-specific and renal-review gated',()=>{
 const ids=[
 'cefuroxime-axetil-pharyngitis-tonsillitis-tablet-label-13plus',
 'cefuroxime-axetil-acute-maxillary-sinusitis-tablet-label-13plus',
 'cefuroxime-axetil-uncomplicated-skin-infection-tablet-label-13plus',
 'cefuroxime-axetil-uncomplicated-uti-tablet-label-13plus'
 ];
 for(const id of ids){
  const candidate=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id===id);
  assert.ok(candidate);
  assert.equal(candidate.dosageFormScope,'tablet-only');
  assert.equal(candidate.ageMinimumMonths,156);
  assert.ok(candidate.exclusions.includes('renal-impairment-dose-interval-adjustment'));
  assert.ok(candidate.exclusions.includes('beta-lactam-hypersensitivity'));
 }
 const uti=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id===ids[3]);
 assert.deepEqual([uti.doseFixedMg,uti.frequencyPerDay,uti.durationDaysMin,uti.durationDaysMax],[250,2,7,10]);
});
test('adult azithromycin sinusitis label candidate contains QT and resistance gates',()=>{
 const candidate=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='azithromycin-adult-acute-bacterial-sinusitis-label');
 assert.ok(candidate);
 assert.deepEqual([candidate.doseFixedMg,candidate.frequencyPerDay,candidate.durationDaysMin,candidate.durationDaysMax],[500,1,3,3]);
 assert.ok(candidate.exclusions.includes('macrolide-resistance-local-guideline-required'));
 assert.ok(candidate.exclusions.includes('QT-prolongation-or-arrhythmia-risk'));
 assert.ok(candidate.exclusions.includes('concurrent-QT-prolonging-drugs'));
});

test('croup corticosteroid candidates preserve severity, route and source boundaries',()=>{
 const mildDex=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='dexamethasone-croup-mild-moderate-oral-rch-aci');
 const mildPred=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='prednisolone-croup-mild-moderate-oral-rch-aci');
 const severeOral=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='dexamethasone-croup-severe-oral-rch');
 const severeIm=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='dexamethasone-croup-severe-im-rch');
 const severeIv=CLINICAL_DOSE_RESEARCH_CANDIDATES.find(x=>x.id==='dexamethasone-croup-severe-iv-rch');
 assert.ok(mildDex && mildPred && severeOral && severeIm && severeIv);
 assert.deepEqual([mildDex.doseMgPerKg,mildDex.maxDoseMg,mildDex.frequencyPerDay,mildDex.durationDaysMax],[0.15,12,1,1]);
 assert.deepEqual([mildPred.doseMgPerKg,mildPred.maxDoseMg,mildPred.frequencyPerDay,mildPred.durationDaysMax],[1,50,1,1]);
 assert.ok(mildPred.exclusions.includes('do-not-combine-with-dexamethasone-alternative'));
 for(const candidate of [severeOral,severeIm,severeIv]){
  assert.equal(candidate.doseMgPerKg,0.6);
  assert.equal(candidate.maxDoseMg,12);
  assert.equal(candidate.frequencyNotSpecifiedBySource,true);
  assert.equal(candidate.durationNotSpecifiedBySource,true);
  assert.ok(candidate.exclusions.includes('senior-clinician-and-high-acuity-care-required'));
  assert.ok(candidate.exclusions.includes('nebulised-adrenaline-and-airway-escalation-assessment'));
 }
 assert.deepEqual([severeOral.route,severeIm.route,severeIv.route],['oral','im','iv']);
 assert.equal(CLINICAL_DOSE_RULES.some(x=>[mildDex.id,mildPred.id,severeOral.id,severeIm.id,severeIv.id].includes(x.id)),false);
});
