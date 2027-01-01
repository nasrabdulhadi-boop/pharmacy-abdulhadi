import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';
import {getClinicalSubgroups} from '../src/clinicalDrugSubgroups.js';
import {clinicalDrugGroupProfileIds,clinicalDrugSubgroupProfileIds} from '../src/clinicalDrugIndexGroups.js';
const groups=[
 {id:'antibiotic',terms:['amoxicillin','azithromycin']},
 {id:'antiinflammatory',terms:['ibuprofen','naproxen']},
 {id:'antidepressant',terms:['sertraline','fluoxetine']},
 {id:'antipyretic',terms:['paracetamol','ibuprofen']}
];
test('category pages use the complete subgroup taxonomy rather than stale short term lists',()=>{
 assert.equal(clinicalDrugGroupProfileIds('antibiotic',groups,CLINICAL_DRUG_PROFILES,getClinicalSubgroups).length,86);
 assert.equal(clinicalDrugGroupProfileIds('antiinflammatory',groups,CLINICAL_DRUG_PROFILES,getClinicalSubgroups).length,26);
 assert.equal(clinicalDrugGroupProfileIds('antidepressant',groups,CLINICAL_DRUG_PROFILES,getClinicalSubgroups).length,22);
});
test('every antibiotic subgroup count matches the number of individual medicine profiles displayed',()=>{
 for(const subgroup of getClinicalSubgroups('antibiotic')){
  const actual=clinicalDrugSubgroupProfileIds('antibiotic',subgroup.id,CLINICAL_DRUG_PROFILES,getClinicalSubgroups);
  assert.equal(actual.length,subgroup.drugIds.length,subgroup.id+' count mismatch');
  assert.equal(new Set(actual).size,actual.length,subgroup.id+' duplicate medicine');
 }
});
test('all NSAID subgroups include their full medicine list including ibuprofen cross-listed as antipyretic',()=>{
 for(const subgroup of getClinicalSubgroups('antiinflammatory')){
  const actual=clinicalDrugSubgroupProfileIds('antiinflammatory',subgroup.id,CLINICAL_DRUG_PROFILES,getClinicalSubgroups);
  assert.equal(actual.length,subgroup.drugIds.length,subgroup.id+' count mismatch');
 }
 assert.ok(clinicalDrugSubgroupProfileIds('antiinflammatory','propionic-acids',CLINICAL_DRUG_PROFILES,getClinicalSubgroups).includes('ibuprofen'));
});
test('all antidepressant subgroup counts match their full individual medicine lists',()=>{
 for(const subgroup of getClinicalSubgroups('antidepressant')){
  const actual=clinicalDrugSubgroupProfileIds('antidepressant',subgroup.id,CLINICAL_DRUG_PROFILES,getClinicalSubgroups);
  assert.equal(actual.length,subgroup.drugIds.length,subgroup.id+' count mismatch');
 }
});
test('legacy categories without subgroup maps retain their curated terms list',()=>{
 assert.deepEqual(clinicalDrugGroupProfileIds('antipyretic',groups,CLINICAL_DRUG_PROFILES,getClinicalSubgroups),['paracetamol','ibuprofen']);
});
