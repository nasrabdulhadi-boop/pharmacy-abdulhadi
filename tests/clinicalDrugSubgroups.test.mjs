import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_SUBGROUPS,getClinicalSubgroups} from '../src/clinicalDrugSubgroups.js';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';

test('major populated therapeutic sections expose nested subgroups',()=>{
 for(const id of ['antibiotic','antidepressant','antiinflammatory','antipyretic']) assert.ok(getClinicalSubgroups(id).length>=2,id);
});
test('every subgroup medicine id resolves to a clinical profile',()=>{
 const ids=new Set(CLINICAL_DRUG_PROFILES.map(x=>x.id));
 for(const [group,subgroups] of Object.entries(CLINICAL_DRUG_SUBGROUPS)) for(const subgroup of subgroups) for(const id of subgroup.drugIds) assert.ok(ids.has(id),`${group}/${subgroup.id}: missing ${id}`);
});
test('antidepressant classes are separated by pharmacologic mechanism',()=>{
 const groups=getClinicalSubgroups('antidepressant');
 for(const id of ['ssri','snri','tca','maoi']) assert.ok(groups.some(x=>x.id===id));
 assert.deepEqual(groups.find(x=>x.id==='ssri').drugIds,['sertraline','fluoxetine','escitalopram','paroxetine']);
 assert.deepEqual(groups.find(x=>x.id==='snri').drugIds,['venlafaxine','duloxetine']);
});
test('antibiotic groups separate beta-lactams from non-beta-lactam classes',()=>{
 const groups=getClinicalSubgroups('antibiotic');
 assert.ok(groups.some(x=>x.id==='penicillins'));
 assert.ok(groups.some(x=>x.id==='cephalosporins'));
 assert.ok(groups.some(x=>x.id==='macrolides'));
 assert.ok(groups.some(x=>x.id==='tetracyclines'));
});
