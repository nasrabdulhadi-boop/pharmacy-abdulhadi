import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_SUBGROUPS,getClinicalSubgroups,clinicalSubgroupName} from '../src/clinicalDrugSubgroups.js';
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
 assert.deepEqual(groups.find(x=>x.id==='ssri').drugIds,['sertraline','fluoxetine','escitalopram','paroxetine','citalopram','fluvoxamine']);
 assert.deepEqual(groups.find(x=>x.id==='snri').drugIds,['venlafaxine','duloxetine','desvenlafaxine','milnacipran']);
 assert.deepEqual(groups.find(x=>x.id==='tca').drugIds,['amitriptyline','nortriptyline','imipramine','clomipramine','doxepin']);
 assert.deepEqual(groups.find(x=>x.id==='maoi').drugIds,['phenelzine','tranylcypromine']);
 assert.deepEqual(groups.find(x=>x.id==='atypical').drugIds,['bupropion','mirtazapine','trazodone','vortioxetine','vilazodone']);
});
test('antibiotic groups separate beta-lactams from non-beta-lactam classes and include expanded penicillins',()=>{
 const groups=getClinicalSubgroups('antibiotic');
 assert.ok(groups.some(x=>x.id==='penicillins'));
 assert.ok(groups.some(x=>x.id==='cephalosporins'));
 assert.ok(groups.some(x=>x.id==='macrolides'));
 assert.ok(groups.some(x=>x.id==='tetracyclines'));
 for(const id of ['penicillin-v','ampicillin','dicloxacillin','piperacillin-tazobactam','flucloxacillin','benzylpenicillin','oxacillin']) assert.ok(groups.find(x=>x.id==='penicillins').drugIds.includes(id));
 assert.ok(groups.find(x=>x.id==='aminoglycosides').drugIds.includes('netilmicin'));
 assert.ok(groups.find(x=>x.id==='fluoroquinolones').drugIds.includes('delafloxacin'));
 assert.ok(groups.find(x=>x.id==='rifamycins').drugIds.includes('rifapentine'));
 assert.ok(groups.find(x=>x.id==='folate-antagonists').drugIds.includes('sulfadiazine'));
 assert.ok(groups.find(x=>x.id==='glycylcyclines').drugIds.includes('tigecycline'));
 assert.ok(!groups.find(x=>x.id==='tetracyclines').drugIds.includes('tigecycline'));
});

test('subgroup titles are localized in every supported interface language',()=>{
 for(const lang of ['ar','en','fr','ru','uk','tr','de','ro']) for(const groups of Object.values(CLINICAL_DRUG_SUBGROUPS)) for(const subgroup of groups) assert.ok(clinicalSubgroupName(subgroup,lang).length>1,lang+'/'+subgroup.id);
});
