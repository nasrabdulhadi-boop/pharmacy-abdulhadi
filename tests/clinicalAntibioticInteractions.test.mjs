import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';
import {CLINICAL_DRUG_INTERACTIONS} from '../src/clinicalDrugInteractions.js';
const ids=['neomycin','dalbavancin','oritavancin','cefiderocol','ceftolozane-tazobactam','meropenem-vaborbactam','omadacycline','eravacycline','secnidazole','netilmicin','delafloxacin','rifapentine','sulfadiazine'];
test('every newly added antibiotic has a linked profile and bilingual interaction warnings',()=>{
 for(const id of ids){
  assert.ok(CLINICAL_DRUG_PROFILES.some(p=>p.id===id),id+' profile missing');
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2,id+' Arabic interactions missing');
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2,id+' English interactions missing');
 }
});
test('high-risk antibiotic interactions are explicitly protected',()=>{
 assert.ok(CLINICAL_DRUG_INTERACTIONS.oritavancin.ar.some(x=>x.includes('120')));
 assert.ok(CLINICAL_DRUG_INTERACTIONS['meropenem-vaborbactam'].ar.some(x=>x.includes('فالبروات')));
 assert.ok(CLINICAL_DRUG_INTERACTIONS.omadacycline.ar.some(x=>x.includes('الكالسيوم')));
});
