import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';
import {CLINICAL_DRUG_SUBGROUPS} from '../src/clinicalDrugSubgroups.js';
import {getClinicalClassDrugIds} from '../src/clinicalDrugClassMedicineMap.js';
import {CLINICAL_DRUG_INTERACTIONS} from '../src/clinicalDrugInteractions.js';
import {CLINICAL_GUIDE_DOSE_REFERENCES} from '../src/clinicalGuideDoseReferences.js';

test('all 22 antidepressant profiles are grouped exactly once and reachable',()=>{
 const expected=['sertraline','fluoxetine','escitalopram','paroxetine','venlafaxine','duloxetine','amitriptyline','nortriptyline','imipramine','clomipramine','phenelzine','tranylcypromine','bupropion','mirtazapine','trazodone','vortioxetine','citalopram','fluvoxamine','desvenlafaxine','milnacipran','doxepin','vilazodone'];
 const actual=CLINICAL_DRUG_PROFILES.filter(p=>p.category==='antidepressant').map(p=>p.id);
 assert.equal(actual.length,22);
 assert.deepEqual([...actual].sort(),[...expected].sort());
 const grouped=CLINICAL_DRUG_SUBGROUPS.antidepressant.flatMap(s=>s.drugIds);
 assert.equal(grouped.length,22);
 assert.equal(new Set(grouped).size,22);
 assert.deepEqual([...grouped].sort(),[...expected].sort());
 for(const subgroup of ['ssri','snri','tca','maoi','atypical']){
  const ids=getClinicalClassDrugIds(subgroup,'antidepressant');
  assert.ok(ids.length>0,subgroup+' must expose medicines');
  for(const id of ids)assert.ok(actual.includes(id),subgroup+' unresolved '+id);
 }
});
test('new antidepressant monographs include bilingual safety notes, interactions and official labels',()=>{
 const ids=['amitriptyline','nortriptyline','imipramine','clomipramine','phenelzine','tranylcypromine','bupropion','mirtazapine','trazodone','vortioxetine','citalopram','fluvoxamine','desvenlafaxine','milnacipran','doxepin','vilazodone'];
 for(const id of ids){
  const p=CLINICAL_DRUG_PROFILES.find(x=>x.id===id);
  assert.ok(p,p+' profile missing');
  assert.ok(p.sources?.some(s=>s.url?.startsWith('https://dailymed.nlm.nih.gov/')),id+' source missing');
  assert.ok(p.clinicalNotesAr?.length>=2 && p.clinicalNotesEn?.length>=2,id+' bilingual clinical notes missing');
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2 && CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2,id+' bilingual interactions missing');
  assert.equal((CLINICAL_GUIDE_DOSE_REFERENCES[id]||[]).length,0,id+' must remain reference-only');
  assert.ok(p.doseNoteAr.includes('لا توجد جرعة موحدة'),id+' dose safety boundary missing');
 }
 assert.ok(CLINICAL_DRUG_PROFILES.find(p=>p.id==='phenelzine').clinicalNotesAr.some(x=>x.includes('التيرامين')));
 assert.ok(CLINICAL_DRUG_PROFILES.find(p=>p.id==='bupropion').contraindicationsAr.some(x=>x.includes('اضطراب اختلاجي')));
 assert.ok(CLINICAL_DRUG_PROFILES.find(p=>p.id==='trazodone').clinicalNotesAr.some(x=>x.includes('4 ساعات')));
});
