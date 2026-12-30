import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';

test('clinical drug guide contains forty-four reference profiles after antibiotic expansion',()=>{
 assert.equal(CLINICAL_DRUG_PROFILES.length,44);
 assert.deepEqual(CLINICAL_DRUG_PROFILES.map(x=>x.id),['amoxicillin','amoxicillin-clavulanate','azithromycin','cefixime','paracetamol','ibuprofen','cephalexin','cefuroxime','metronidazole','doxycycline','clindamycin','nitrofurantoin','naproxen','celecoxib','diclofenac','sertraline','fluoxetine','escitalopram','linezolid','trimethoprim-sulfamethoxazole','meloxicam','indomethacin','paroxetine','venlafaxine','duloxetine','penicillin-v','ampicillin','dicloxacillin','piperacillin-tazobactam','cefazolin','cefaclor','cefpodoxime','ceftriaxone','cefotaxime','ceftazidime','cefepime','clarithromycin','erythromycin','minocycline','tetracycline','tigecycline','flucloxacillin','benzylpenicillin','oxacillin']);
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
 for(const term of ['augmentin','panadol','brufen','suprax','amoxil','acetaminophen','clavulanic acid','keflex','zinnat','flagyl','vibramycin','dalacin c','macrobid'])assert.ok(all.includes(term.toLowerCase()),'missing '+term);
});
test('antibiotic and antipyretic categories remain distinct',()=>{
 assert.equal(CLINICAL_DRUG_PROFILES.filter(x=>x.category==='antibiotic').length,28);
 assert.ok(CLINICAL_DRUG_PROFILES.filter(x=>x.category==='antipyretic').length>=2);
});

test('high-risk antibiotic counselling is explicitly represented',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 assert.ok(byId.clindamycin.counselingAr.some(x=>x.includes('إسهال شديد')));
 assert.ok(byId.doxycycline.counselingAr.some(x=>x.includes('كوب ماء')));
 assert.ok(byId.nitrofurantoin.indicationsAr.some(x=>x.includes('لا يُستخدم لعلاج التهاب الحويضة')));
});
test('all profile identifiers are unique and all references use HTTPS',()=>{
 assert.equal(new Set(CLINICAL_DRUG_PROFILES.map(x=>x.id)).size,CLINICAL_DRUG_PROFILES.length);
 for(const d of CLINICAL_DRUG_PROFILES)for(const source of d.sources)assert.match(source.url,/^https:\/\//);
});
