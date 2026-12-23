import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';

test('clinical drug guide contains the nine current reference profiles',()=>{
 assert.equal(CLINICAL_DRUG_PROFILES.length,9);
 assert.deepEqual(CLINICAL_DRUG_PROFILES.map(x=>x.id),['amoxicillin','amoxicillin-clavulanate','azithromycin','cefixime','paracetamol','ibuprofen','cephalexin','cefuroxime','metronidazole']);
});
test('every medicine profile has bilingual core sections and a source URL',()=>{
 for(const drug of CLINICAL_DRUG_PROFILES){
  for(const key of ['nameAr','nameEn','generic','ingredients','classAr','classEn','mechanismAr','mechanismEn','indicationsAr','indicationsEn','contraindicationsAr','contraindicationsEn','adverseAr','adverseEn','counselingAr','counselingEn','doseNoteAr','doseNoteEn']){
   assert.ok(drug[key],drug.id+' missing '+key);
  }
  assert.ok(drug.sources.length>0,drug.id+' missing source');
  for(const source of drug.sources)assert.match(source.url,/^https:\/\//);
 }
});
test('brand aliases and active ingredients are searchable fields',()=>{
 const all=CLINICAL_DRUG_PROFILES.flatMap(x=>[x.nameAr,x.nameEn,x.generic,...x.aliases,...x.ingredients]).join(' ').toLowerCase();
 for(const term of ['augmentin','panadol','brufen','suprax','amoxil','acetaminophen','clavulanic acid','keflex','zinnat','flagyl'])assert.ok(all.includes(term.toLowerCase()),'missing '+term);
});
test('antibiotic and antipyretic categories remain distinct',()=>{
 assert.ok(CLINICAL_DRUG_PROFILES.filter(x=>x.category==='antibiotic').length>=7);
 assert.ok(CLINICAL_DRUG_PROFILES.filter(x=>x.category==='antipyretic').length>=2);
});
