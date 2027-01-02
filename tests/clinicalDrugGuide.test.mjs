import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';

test('clinical drug guide contains the expanded reference profiles',()=>{
 assert.equal(CLINICAL_DRUG_PROFILES.length,193);
 assert.equal(new Set(CLINICAL_DRUG_PROFILES.map(x=>x.id)).size,193);
 for(const id of ['amoxicillin','ibuprofen','ketorolac','mefenamic-acid','nimesulide','parecoxib','spiramycin','cefpirome','amitriptyline','nortriptyline','imipramine','clomipramine','phenelzine','tranylcypromine','bupropion','mirtazapine','trazodone','vortioxetine','neomycin','dalbavancin','oritavancin','cefiderocol','ceftolozane-tazobactam','meropenem-vaborbactam','omadacycline','eravacycline','secnidazole','netilmicin','delafloxacin','rifapentine','sulfadiazine','fenoprofen','oxaprozin','tolmetin','diflunisal','citalopram','fluvoxamine','desvenlafaxine','milnacipran','doxepin','vilazodone','valproate','levetiracetam','lamotrigine','carbamazepine','oxcarbazepine','phenytoin','ethosuximide','topiramate','zonisamide','lacosamide','gabapentin','pregabalin','phenobarbital','clobazam','brivaracetam','perampanel','rufinamide','vigabatrin','tiagabine','felbamate','cenobamate','eslicarbazepine','primidone','clonazepam','cannabidiol','fenfluramine','stiripentol','fosphenytoin','midazolam','diazepam','lorazepam','diphenhydramine','chlorpheniramine','promethazine','hydroxyzine','dimenhydrinate','meclizine','doxylamine','cyproheptadine','cetirizine','levocetirizine','loratadine','desloratadine','fexofenadine','bilastine','rupatadine','ebastine','azelastine','olopatadine','famotidine','cimetidine','nizatidine','ranitidine','ketotifen','bepotastine','alcaftadine','epinastine','emedastine']) assert.ok(CLINICAL_DRUG_PROFILES.some(x=>x.id===id),'missing '+id);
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
 assert.equal(CLINICAL_DRUG_PROFILES.filter(x=>x.category==='antibiotic').length,86);
 assert.ok(CLINICAL_DRUG_PROFILES.filter(x=>x.category==='antipyretic').length>=2);
 assert.equal(CLINICAL_DRUG_PROFILES.filter(x=>x.category==='antiinflammatory').length,25);
 assert.equal(CLINICAL_DRUG_PROFILES.filter(x=>x.category==='antidepressant').length,22);
 assert.equal(CLINICAL_DRUG_PROFILES.filter(x=>x.category==='antiepileptic').length,31);
 assert.equal(CLINICAL_DRUG_PROFILES.filter(x=>x.category==='antihistamine').length,27);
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
