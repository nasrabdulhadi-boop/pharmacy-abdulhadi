import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';
import {getClinicalSubgroups} from '../src/clinicalDrugSubgroups.js';
import {clinicalDrugGroupProfileIds,clinicalDrugSubgroupProfileIds} from '../src/clinicalDrugIndexGroups.js';
import {CLINICAL_DRUG_INTERACTIONS} from '../src/clinicalDrugInteractions.js';

const groups=[{id:'antiepileptic',terms:[]},{id:'antihistamine',terms:[]}];
test('antiepileptic and antihistamine category counts resolve from actual monographs',()=>{
 assert.equal(clinicalDrugGroupProfileIds('antiepileptic',groups,CLINICAL_DRUG_PROFILES,getClinicalSubgroups).length,31);
 assert.equal(clinicalDrugGroupProfileIds('antihistamine',groups,CLINICAL_DRUG_PROFILES,getClinicalSubgroups).length,27);
});
test('every new subgroup medicine ID resolves to exactly one profile within its category',()=>{
 for(const category of ['antiepileptic','antihistamine']){
  const ids=getClinicalSubgroups(category).flatMap(s=>s.drugIds||[]);
  assert.equal(new Set(ids).size,ids.length,category+' duplicate subgroup assignment');
  for(const subgroup of getClinicalSubgroups(category)){
   const actual=clinicalDrugSubgroupProfileIds(category,subgroup.id,CLINICAL_DRUG_PROFILES,getClinicalSubgroups);
   assert.equal(actual.length,subgroup.drugIds.length,category+'/'+subgroup.id+' missing profile');
   for(const id of actual){
    const profile=CLINICAL_DRUG_PROFILES.find(p=>p.id===id);
    assert.ok(profile,category+'/'+id+' missing profile');
    assert.equal(profile.category,category,category+'/'+id+' wrong category');
    assert.ok(profile.sources?.length,category+'/'+id+' missing source');
    assert.ok(profile.clinicalNotesAr&&profile.clinicalNotesEn,category+'/'+id+' missing bilingual clinical interaction note');
    assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length,category+'/'+id+' missing interaction map');
    assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length,category+'/'+id+' missing English interaction map');
   }
  }
 }
});
test('antiepileptic and antihistamine profiles do not silently add dose calculator rules',()=>{
 const ids=new Set(['valproate','levetiracetam','lamotrigine','carbamazepine','oxcarbazepine','phenytoin','ethosuximide','topiramate','zonisamide','lacosamide','gabapentin','pregabalin','phenobarbital','clobazam','brivaracetam','perampanel','rufinamide','vigabatrin','tiagabine','felbamate','cenobamate','eslicarbazepine','primidone','clonazepam','cannabidiol','fenfluramine','stiripentol','fosphenytoin','midazolam','diazepam','lorazepam','diphenhydramine','chlorpheniramine','promethazine','hydroxyzine','dimenhydrinate','meclizine','doxylamine','cyproheptadine','cetirizine','levocetirizine','loratadine','desloratadine','fexofenadine','bilastine','rupatadine','ebastine','azelastine','olopatadine','famotidine','cimetidine','nizatidine','ranitidine','ketotifen','bepotastine','alcaftadine','epinastine','emedastine']);
 assert.equal(ids.size,58);
 for(const id of ids){
  const profile=CLINICAL_DRUG_PROFILES.find(p=>p.id===id);
  assert.ok(profile);
  assert.match(profile.doseNoteAr,/لا توجد جرعة موحدة|لا توجد جرعة/);
 }
});
test('ranitidine is clearly marked as a regulatory-status review item, not a default choice',()=>{
 const p=CLINICAL_DRUG_PROFILES.find(x=>x.id==='ranitidine');
 assert.ok(p);
 assert.match(p.counselingAr.join(' '),/لا تعتبره خياراً افتراضياً/);
});
