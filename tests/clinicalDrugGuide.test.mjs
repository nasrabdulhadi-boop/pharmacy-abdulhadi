import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';
import {CLINICAL_DRUG_INTERACTIONS} from '../src/clinicalDrugInteractions.js';
import {CLINICAL_DRUG_CLASSES} from '../src/clinicalDrugClassesData.js';

test('clinical drug guide contains the seventy-one current reference profiles',()=>{
 assert.equal(CLINICAL_DRUG_PROFILES.length,81);
 assert.deepEqual(CLINICAL_DRUG_PROFILES.map(x=>x.id),["amoxicillin","amoxicillin-clavulanate","azithromycin","cefixime","paracetamol","ibuprofen","cephalexin","cefuroxime","metronidazole","doxycycline","clindamycin","nitrofurantoin","metformin","omeprazole","cetirizine","loratadine","amlodipine","losartan","atorvastatin","pantoprazole","albuterol","montelukast","diclofenac","fluconazole","levothyroxine","clopidogrel","apixaban","bisoprolol","valsartan","dapagliflozin","sertraline","ramipril","spironolactone","pregabalin","gabapentin","glipizide","tamsulosin","finasteride","furosemide","hydrochlorothiazide","carbamazepine","insulin-glargine","lamotrigine","allopurinol","duloxetine","levetiracetam","sitagliptin","empagliflozin","carvedilol","diltiazem","ondansetron","rivaroxaban","warfarin","linagliptin","budesonide-inhalation","tiotropium","methotrexate","azathioprine","hydroxychloroquine","letrozole","tamoxifen","ceftriaxone","cefpodoxime","enoxaparin","dabigatran","vancomycin-injection","oxybutynin-er","solifenacin","tolterodine-er","mirabegron","vibegron","valproate","phenytoin","topiramate","oxcarbazepine","clobazam","fexofenadine","desloratadine","chlorpheniramine","diphenhydramine","hydroxyzine"]);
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
 for(const term of ['augmentin','panadol','brufen','suprax','amoxil','acetaminophen','clavulanic acid','keflex','zinnat','flagyl','vibramycin','dalacin c','macrobid','glucophage','losec','metformin','omeprazole'])assert.ok(all.includes(term.toLowerCase()),'missing '+term);
});
test('antibiotic and antipyretic categories remain distinct',()=>{
 assert.ok(CLINICAL_DRUG_PROFILES.filter(x=>x.category==='antibiotic').length>=10);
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

test('new metabolic and gastrointestinal profiles have current review metadata and interaction guidance',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 assert.equal(byId.metformin.category,'metabolic');
 assert.equal(byId.omeprazole.category,'gastrointestinal');
 for(const id of ['metformin','omeprazole']){
  assert.equal(byId[id].review,'2026-12-25');
  assert.ok(byId[id].sources.length>0);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=3);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=3);
 }
 assert.ok(byId.metformin.contraindicationsAr.some(x=>x.includes('30')));
 assert.ok(byId.omeprazole.counselingAr.some(x=>x.includes('كلوبيدوغريل')));
});

test('second expansion batch adds sourced antihistamine, cardiovascular and gastrointestinal profiles',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 for(const id of ['cetirizine','loratadine','amlodipine','losartan','atorvastatin','pantoprazole']){
  assert.ok(byId[id],id+' missing');
  assert.equal(byId[id].review,'2026-12-25');
  assert.ok(byId[id].sources.length>0);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2);
  assert.ok(byId[id].nameAr && byId[id].nameEn && byId[id].ingredients.length);
 }
 assert.equal(byId.cetirizine.category,'antihistamine');
 assert.equal(byId.loratadine.category,'antihistamine');
 assert.equal(byId.amlodipine.category,'cardiovascular');
 assert.equal(byId.losartan.category,'cardiovascular');
 assert.equal(byId.atorvastatin.category,'cardiovascular');
 assert.equal(byId.pantoprazole.category,'gastrointestinal');
});

test('third expansion batch adds sourced respiratory, musculoskeletal, antifungal, endocrine and antiplatelet profiles',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 for(const id of ['albuterol','montelukast','diclofenac','fluconazole','levothyroxine','clopidogrel']){
  assert.ok(byId[id],id+' missing');
  assert.equal(byId[id].review,'2026-12-25');
  assert.ok(byId[id].sources.length>0);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2);
 }
 assert.equal(byId.albuterol.category,'respiratory');
 assert.equal(byId.montelukast.category,'respiratory');
 assert.equal(byId.diclofenac.category,'musculoskeletal');
 assert.equal(byId.fluconazole.category,'antifungal');
 assert.equal(byId.levothyroxine.category,'endocrine');
 assert.equal(byId.clopidogrel.category,'hematologic');
 assert.ok(byId.montelukast.adverseAr.some(x=>x.includes('أفكار أو سلوك انتحاري')));
 assert.ok(byId.clopidogrel.counselingEn.some(x=>x.includes('omeprazole')));
 assert.ok(byId.levothyroxine.counselingAr.some(x=>x.includes('4 ساعات')));
});

test('fourth expansion batch adds sourced anticoagulant, beta-blocker, ARB, SGLT2 and SSRI profiles',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 for(const id of ['apixaban','bisoprolol','valsartan','dapagliflozin','sertraline']){
  assert.ok(byId[id],id+' missing');
  assert.equal(byId[id].review,'2026-12-25');
  assert.ok(byId[id].sources.length>0);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2);
 }
 assert.equal(byId.dapagliflozin.category,'metabolic');
 assert.equal(byId.sertraline.category,'psychiatric');
 assert.ok(byId.apixaban.doseNoteAr.includes('≥80'));
 assert.ok(byId.dapagliflozin.counselingEn.some(x=>x.includes('3 days')));
 assert.ok(byId.sertraline.contraindicationsEn.some(x=>x.includes('MAO')));
});

test('fifth expansion batch adds five sourced profiles with bilingual interaction notes',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 for(const id of ['ramipril','spironolactone','pregabalin','gabapentin','glipizide']){
  assert.ok(byId[id],id+' missing');
  assert.equal(byId[id].review,'2026-12-26');
  assert.ok(byId[id].sources.length>0);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2);
 }
 assert.equal(byId.pregabalin.category,'neurologic');
 assert.equal(byId.gabapentin.category,'neurologic');
 assert.ok(byId.spironolactone.counselingAr.some(x=>x.includes('أسبوع')));
 assert.ok(byId.glipizide.doseNoteEn.includes('immediate-release'));
});

test('sixth expansion batch adds five sourced urologic, cardiovascular and neurologic profiles',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 for(const id of ['tamsulosin','finasteride','furosemide','hydrochlorothiazide','carbamazepine']){
  assert.ok(byId[id],id+' missing');
  assert.equal(byId[id].review,'2026-12-26');
  assert.ok(byId[id].sources.length>0);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2);
 }
 assert.equal(byId.tamsulosin.category,'urologic');
 assert.equal(byId.finasteride.category,'urologic');
 assert.equal(byId.carbamazepine.category,'neurologic');
 assert.ok(byId.finasteride.counselingAr.some(x=>x.includes('PSA')));
 assert.ok(byId.carbamazepine.counselingEn.some(x=>x.includes('Do not stop abruptly')));
});

test('seventh expansion batch adds five sourced profiles with bilingual interaction guidance',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 for(const id of ['insulin-glargine','lamotrigine','allopurinol','duloxetine','levetiracetam']){
  assert.ok(byId[id],id+' missing');
  assert.equal(byId[id].review,'2026-12-26');
  assert.ok(byId[id].sources.length>0);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2);
 }
 assert.equal(byId['insulin-glargine'].category,'metabolic');
 assert.equal(byId.lamotrigine.category,'neurologic');
 assert.ok(byId.lamotrigine.counselingEn.some(x=>x.includes('new rash')));
 assert.ok(byId.allopurinol.counselingEn.some(x=>x.includes('azathioprine')));
 assert.ok(byId['insulin-glargine'].doseNoteEn.includes('U-100'));
});

test('eighth expansion batch adds five sourced cardiometabolic and antiemetic profiles',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 for(const id of ['sitagliptin','empagliflozin','carvedilol','diltiazem','ondansetron']){
  assert.ok(byId[id],id+' missing');
  assert.equal(byId[id].review,'2026-12-26');
  assert.ok(byId[id].sources.length>=1);
  assert.ok(byId[id].doseNoteAr && byId[id].doseNoteEn);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2);
 }
 assert.equal(byId.sitagliptin.category,'metabolic');
 assert.equal(byId.empagliflozin.category,'metabolic');
 assert.equal(byId.carvedilol.category,'cardiovascular');
 assert.equal(byId.diltiazem.category,'cardiovascular');
 assert.equal(byId.ondansetron.category,'gastrointestinal');
 assert.ok(byId.sitagliptin.doseNoteEn.includes('eGFR'));
 assert.ok(byId.empagliflozin.counselingEn.some(x=>x.includes('ketoacidosis')));
 assert.ok(byId.carvedilol.counselingEn.some(x=>x.includes('food')));
 assert.ok(byId.diltiazem.counselingEn.some(x=>x.includes('extended-release')));
 assert.ok(byId.ondansetron.contraindicationsEn.some(x=>x.includes('apomorphine')));
});


test('ninth expansion batch adds sourced anticoagulant, DPP-4 and respiratory profiles',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 for(const id of ['rivaroxaban','warfarin','linagliptin','budesonide-inhalation','tiotropium']){
  assert.ok(byId[id],id+' missing');
  assert.equal(byId[id].review,'2026-12-26');
  assert.ok(byId[id].sources.length>=1);
  assert.ok(byId[id].doseNoteAr && byId[id].doseNoteEn);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2);
 }
 assert.equal(byId.rivaroxaban.category,'hematologic');
 assert.equal(byId.warfarin.category,'hematologic');
 assert.equal(byId.linagliptin.category,'metabolic');
 assert.equal(byId['budesonide-inhalation'].category,'respiratory');
 assert.equal(byId.tiotropium.category,'respiratory');
 assert.ok(byId.warfarin.doseNoteEn.includes('INR'));
 assert.ok(byId.rivaroxaban.doseNoteEn.includes('CrCl'));
 assert.ok(byId.linagliptin.doseNoteEn.includes('5 mg'));
 assert.ok(byId['budesonide-inhalation'].counselingEn.some(x=>x.includes('Not a rescue medicine')));
 assert.ok(byId.tiotropium.counselingEn.some(x=>x.includes('not swallowing')));
});


test('tenth expansion batch adds five sourced immunology and oncology profiles',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 for(const id of ['methotrexate','azathioprine','hydroxychloroquine','letrozole','tamoxifen']){
  assert.ok(byId[id],id+' missing');
  assert.equal(byId[id].review,'2026-12-26');
  assert.ok(byId[id].sources.length>=1);
  assert.ok(byId[id].doseNoteAr && byId[id].doseNoteEn);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2);
 }
 assert.equal(byId.methotrexate.category,'immunology');
 assert.ok(byId.methotrexate.doseNoteEn.includes('once weekly'));
 assert.ok(byId.azathioprine.counselingEn.some(x=>x.includes('one-third to one-quarter')));
 assert.ok(byId.hydroxychloroquine.doseNoteEn.includes('5 mg/kg/day'));
 assert.equal(byId.letrozole.category,'oncology');
 assert.ok(byId.tamoxifen.counselingEn.some(x=>x.includes('CYP2D6')));
});


test('eleventh expansion batch adds five sourced antibacterial and anticoagulant profiles',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 for(const id of ['ceftriaxone','cefpodoxime','enoxaparin','dabigatran','vancomycin-injection']){
  assert.ok(byId[id],id+' missing');
  assert.equal(byId[id].review,'2026-12-26');
  assert.ok(byId[id].sources.length>=1);
  assert.ok(byId[id].doseNoteAr && byId[id].doseNoteEn);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2);
 }
 assert.equal(byId.ceftriaxone.category,'antibiotic');
 assert.ok(byId.ceftriaxone.contraindicationsEn.some(x=>x.includes('calcium-containing IV')));
 assert.ok(byId.cefpodoxime.counselingEn.some(x=>x.includes('with food')));
 assert.ok(byId.enoxaparin.doseNoteEn.includes('CrCl below 30'));
 assert.ok(byId.dabigatran.counselingEn.some(x=>x.includes('Swallow capsules whole')));
 assert.ok(byId['vancomycin-injection'].doseNoteEn.includes('at least 60 minutes'));
});


test('twelfth expansion batch adds five sourced overactive-bladder medicines with formulation and organ-function safeguards',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 for(const id of ['oxybutynin-er','solifenacin','tolterodine-er','mirabegron','vibegron']){
  assert.ok(byId[id],id+' missing');
  assert.equal(byId[id].category,'urologic');
  assert.equal(byId[id].review,'2026-12-26');
  assert.ok(byId[id].sources.length>=1);
  assert.ok(byId[id].doseNoteAr && byId[id].doseNoteEn);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2);
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2);
 }
 assert.ok(byId['oxybutynin-er'].doseNoteEn.includes('30 mg/day'));
 assert.ok(byId['oxybutynin-er'].counselingEn.some(x=>x.includes('do not crush')));
 assert.ok(byId.solifenacin.doseNoteEn.includes('CrCl below 30'));
 assert.ok(byId['tolterodine-er'].doseNoteEn.includes('CrCl 10–30'));
 assert.ok(byId.mirabegron.doseNoteEn.includes('eGFR 15–29'));
 assert.ok(byId.vibegron.doseNoteEn.includes('75 mg'));
});


test('metformin interaction profile retains bilingual iodinated-contrast precautions',()=>{
 const notes=CLINICAL_DRUG_INTERACTIONS.metformin;
 assert.ok(notes.ar.some(x=>x.includes('مواد التباين اليودية')));
 assert.ok(notes.en.some(x=>x.includes('Iodinated contrast')));
});


test('thirteenth expansion batch adds five antiseizure and five H1 antihistamine profiles with interaction coverage',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(x=>[x.id,x]));
 const neurologic=['valproate','phenytoin','topiramate','oxcarbazepine','clobazam'];
 const antihistamines=['fexofenadine','desloratadine','chlorpheniramine','diphenhydramine','hydroxyzine'];
 for(const id of [...neurologic,...antihistamines]){
  assert.ok(byId[id],id+' missing');
  assert.ok(byId[id].sources.length>=1,id+' missing source');
  assert.ok(byId[id].doseNoteAr && byId[id].doseNoteEn,id+' missing dose note');
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.ar?.length>=2,id+' missing Arabic interactions');
  assert.ok(CLINICAL_DRUG_INTERACTIONS[id]?.en?.length>=2,id+' missing English interactions');
 }
 for(const id of neurologic) assert.equal(byId[id].category,'neurologic');
 for(const id of antihistamines) assert.equal(byId[id].category,'antihistamine');
 assert.ok(byId.valproate.counselingEn.some(x=>x.toLowerCase().includes('carbapenem')));
 assert.ok(byId.phenytoin.counselingEn.some(x=>x.toLowerCase().includes('nonlinear')));
 assert.ok(byId.topiramate.counselingEn.some(x=>x.toLowerCase().includes('glaucoma')));
 assert.ok(byId.oxcarbazepine.counselingEn.some(x=>x.toLowerCase().includes('sodium')));
 assert.ok(byId.clobazam.counselingEn.some(x=>x.toLowerCase().includes('respiratory depression')));
 assert.ok(byId.fexofenadine.counselingEn.some(x=>x.toLowerCase().includes('fruit')));
 assert.ok(byId.desloratadine.doseNoteEn.includes('5 mg once daily'));
 assert.ok(byId.chlorpheniramine.counselingEn.some(x=>x.toLowerCase().includes('make a child sleep')));
 assert.ok(byId.diphenhydramine.contraindicationsEn.some(x=>x.toLowerCase().includes('neonates')));
 assert.ok(byId.hydroxyzine.contraindicationsEn.some(x=>x.toLowerCase().includes('prolonged qt')));
});


test('all 81 medicine mechanisms are expanded in Arabic and English',()=>{
 assert.equal(CLINICAL_DRUG_PROFILES.length,81);
 for(const p of CLINICAL_DRUG_PROFILES){
  assert.ok(p.mechanismAr.length>=250,p.id+' Arabic mechanism is too short');
  assert.ok(p.mechanismEn.length>=250,p.id+' English mechanism is too short');
  assert.ok(p.mechanismAr.length<1400,p.id+' Arabic mechanism unexpectedly long');
  assert.ok(p.mechanismEn.length<1400,p.id+' English mechanism unexpectedly long');
 }
});
test('H1 antihistamine generation labels are explicit and evidence-calibrated',()=>{
 const byId=Object.fromEntries(CLINICAL_DRUG_PROFILES.map(p=>[p.id,p]));
 for(const id of ['chlorpheniramine','diphenhydramine','hydroxyzine']) assert.ok(byId[id].classAr.includes('الجيل الأول'));
 for(const id of ['cetirizine','loratadine','fexofenadine','desloratadine']) assert.ok(byId[id].classAr.includes('الجيل الثاني'));
 const h1=CLINICAL_DRUG_CLASSES.find(x=>x.id==='antihistamines-h1');
 assert.ok(h1.generationsAr.includes('لا يوجد تصنيف دوائي راسخ'));
 assert.ok(h1.generationsEn.includes('No established or accepted fourth-generation'));
 assert.ok(h1.mechanismAr.length>300);
});
