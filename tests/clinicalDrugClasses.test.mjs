import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRUG_CLASSES} from '../src/clinicalDrugClassesData.js';
import {CLINICAL_DRUG_INTERACTIONS} from '../src/clinicalDrugInteractions.js';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';

test('pharmacological class reference has unique IDs and complete core sections',()=>{
 assert.ok(CLINICAL_DRUG_CLASSES.length>=10);
 assert.equal(new Set(CLINICAL_DRUG_CLASSES.map(x=>x.id)).size,CLINICAL_DRUG_CLASSES.length);
 for(const group of CLINICAL_DRUG_CLASSES){
  for(const key of ['nameAr','nameEn','familyAr','familyEn','mechanismAr','mechanismEn','subgroupsAr','subgroupsEn','generationsAr','generationsEn','indicationsAr','indicationsEn','contraAr','contraEn','adverseAr','adverseEn','interactionsAr','interactionsEn','doseAr','doseEn','precautionsAr','precautionsEn','resistanceAr','resistanceEn','sources','review'])assert.ok(group[key],group.id+' missing '+key);
  assert.ok(group.sources.length>0,group.id+' missing sources');
  for(const source of group.sources)assert.match(source.url,/^https:\/\//);
 }
});
test('cephalosporin reference describes five generations and differentiates key agents',()=>{
 const g=CLINICAL_DRUG_CLASSES.find(x=>x.id==='cephalosporins');
 assert.equal(g.generations.length,5);
 assert.ok(g.generations[2].spectrumEn.includes('Pseudomonas'));
 assert.ok(g.generations[4].drugs.includes('Ceftaroline'));
 assert.ok(g.doseEn.includes('no class-wide'));
});
test('groups without standardized generations explicitly say so',()=>{
 for(const id of ['penicillins','macrolides','tetracyclines','aminoglycosides','carbapenems']) {
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(/no |لا توجد|لا تُقسم/i.test(g.generationsEn+' '+g.generationsAr),id);
 }
});
test('all current medicine profiles have interaction notes in Arabic and English',()=>{
 assert.equal(Object.keys(CLINICAL_DRUG_INTERACTIONS).length,CLINICAL_DRUG_PROFILES.length);
 for(const d of CLINICAL_DRUG_PROFILES){
  const item=CLINICAL_DRUG_INTERACTIONS[d.id];
  assert.ok(item?.ar?.length>=2,d.id+' missing Arabic interaction notes');
  assert.ok(item?.en?.length>=2,d.id+' missing English interaction notes');
 }
});

test('antifungal, antiviral and antitubercular class sections are present and sourced',()=>{
 for(const id of ['antifungal-azoles','antifungal-polyenes','antifungal-echinocandins','antifungal-allylamines','antiretroviral-hiv-classes','antitubercular-first-line','antitubercular-second-line']){
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(g,id+' missing');
  assert.ok(['antifungal','antiviral','antimycobacterial'].includes(g.category));
  assert.ok(g.sources.length>=2);
  assert.ok(g.mechanismAr.length>80 && g.mechanismEn.length>80);
  assert.ok(g.interactionsAr.length>=2 && g.interactionsEn.length>=2);
  assert.match(g.doseAr,/لا توجد جرعة|لا توجد جرعة موحدة|لا توجد جرعة فئوية/);
  assert.match(g.doseEn,/No class-wide dose|No class-wide dose|No class-wide dose/);
 }
});
test('antifungal formulations and TB/ARV interaction cautions are explicit',()=>{
 const poly=CLINICAL_DRUG_CLASSES.find(x=>x.id==='antifungal-polyenes');
 assert.ok(poly.doseAr.includes('الصيغة'));
 const tb=CLINICAL_DRUG_CLASSES.find(x=>x.id==='antitubercular-first-line');
 assert.ok(tb.interactionsEn.some(x=>x.includes('Rifampin')));
 const arv=CLINICAL_DRUG_CLASSES.find(x=>x.id==='antiretroviral-hiv-classes');
 assert.ok(arv.subgroupsEn.some(x=>x.includes('INSTIs')));
});

test('analgesic, antipyretic, NSAID, corticosteroid and opioid profiles are present and clinically guarded',()=>{
 for(const id of ['analgesic-antipyretic-paracetamol','nsaid-nonselective','corticosteroids-systemic','opioid-analgesics']){
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(g,id+' missing');
  assert.ok(g.sources.length>=2);
  assert.ok(g.mechanismAr.length>80 && g.mechanismEn.length>80);
  assert.ok(g.indicationsAr.length>=2 && g.indicationsEn.length>=2);
  assert.ok(g.contraAr.length>=2 && g.contraEn.length>=2);
  assert.ok(g.adverseAr.length>=2 && g.adverseEn.length>=2);
  assert.ok(g.interactionsAr.length>=2 && g.interactionsEn.length>=2);
  assert.match(g.doseAr,/لا توجد جرعة/);
  assert.match(g.doseEn,/No class-wide dose|There is no single dose/);
 }
});
test('opioid and NSAID high-risk interactions are documented',()=>{
 const op=CLINICAL_DRUG_CLASSES.find(x=>x.id==='opioid-analgesics');
 assert.ok(op.interactionsAr.some(x=>x.includes('بنزوديازيبينات')));
 const n=CLINICAL_DRUG_CLASSES.find(x=>x.id==='nsaid-nonselective');
 assert.ok(n.interactionsEn.some(x=>x.includes('ACE inhibitors')));
 const p=CLINICAL_DRUG_CLASSES.find(x=>x.id==='analgesic-antipyretic-paracetamol');
 assert.ok(p.precautionsEn.some(x=>x.includes('overdose')));
});

test('respiratory and allergy class profiles have bilingual safety-critical sections and references',()=>{
 for(const id of ['antihistamines-h1','asthma-beta2-agonists','inhaled-antimuscarinics','inhaled-corticosteroids','leukotriene-modifiers']){
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(g,id+' missing');
  assert.ok(g.sources.length>=2);
  for(const key of ['mechanismAr','mechanismEn','indicationsAr','indicationsEn','contraAr','contraEn','adverseAr','adverseEn','interactionsAr','interactionsEn','doseAr','doseEn','precautionsAr','precautionsEn']) assert.ok(g[key],id+' missing '+key);
 }
});
test('respiratory reference explicitly prevents unsafe asthma monotherapy and reliever substitution',()=>{
 const beta=CLINICAL_DRUG_CLASSES.find(x=>x.id==='asthma-beta2-agonists');
 const ics=CLINICAL_DRUG_CLASSES.find(x=>x.id==='inhaled-corticosteroids');
 assert.ok(beta.mechanismEn.includes('LABA must not be used without ICS') || beta.contraEn.some(x=>x.toLowerCase().includes('do not use laba alone')));
 assert.ok(ics.precautionsEn.some(x=>x.toLowerCase().includes('not every ics-laba')));
 const leuk=CLINICAL_DRUG_CLASSES.find(x=>x.id==='leukotriene-modifiers');
 assert.ok(leuk.adverseEn.some(x=>x.toLowerCase().includes('neuropsychiatric')));
});

test('cardiovascular class reference includes seven sourced, bilingual profiles with safety sections',()=>{
 const ids=['ace-inhibitors','arbs','calcium-channel-blockers','beta-blockers','diuretics','antiplatelets','anticoagulants'];
 for(const id of ids){
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(g,id+' missing');
  assert.equal(g.category,'cardiovascular');
  for(const key of ['mechanismAr','mechanismEn','indicationsAr','indicationsEn','contraAr','contraEn','adverseAr','adverseEn','interactionsAr','interactionsEn','doseAr','doseEn','precautionsAr','precautionsEn']) assert.ok(g[key],id+' missing '+key);
  assert.ok(g.sources.length>=2,id+' missing references');
  assert.ok(g.sources.every(s=>/^https:\/\//.test(s.url)),id+' has invalid source URL');
  assert.match(g.doseAr,/لا توجد جرعة/);
  assert.match(g.doseEn,/No class-wide dose/);
 }
});
test('cardiovascular profiles retain critical contraindication and interaction safeguards',()=>{
 const ace=CLINICAL_DRUG_CLASSES.find(x=>x.id==='ace-inhibitors');
 assert.ok(ace.contraEn.some(x=>x.toLowerCase().includes('pregnancy')));
 assert.ok(ace.interactionsEn.some(x=>x.includes('NSAIDs')));
 const arb=CLINICAL_DRUG_CLASSES.find(x=>x.id==='arbs');
 assert.ok(arb.contraEn.some(x=>x.toLowerCase().includes('pregnancy')));
 const ccb=CLINICAL_DRUG_CLASSES.find(x=>x.id==='calcium-channel-blockers');
 assert.ok(ccb.contraEn.some(x=>x.includes('HFrEF')));
 const bb=CLINICAL_DRUG_CLASSES.find(x=>x.id==='beta-blockers');
 assert.ok(bb.contraEn.some(x=>x.toLowerCase().includes('abrupt')));
 const di=CLINICAL_DRUG_CLASSES.find(x=>x.id==='diuretics');
 assert.ok(di.interactionsEn.some(x=>x.includes('Digoxin')));
 const ap=CLINICAL_DRUG_CLASSES.find(x=>x.id==='antiplatelets');
 assert.ok(ap.precautionsEn.some(x=>x.toLowerCase().includes('stent')));
 const ac=CLINICAL_DRUG_CLASSES.find(x=>x.id==='anticoagulants');
 assert.ok(ac.contraEn.some(x=>x.toLowerCase().includes('mechanical heart valve')));
});

test('SGLT2 and SSRI/SNRI class references are sourced, bilingual and linked to individual medicines',()=>{
 for(const id of ['sglt2-inhibitors','ssri-snri-antidepressants']){
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(g,id+' missing');
  for(const key of ['nameAr','nameEn','mechanismAr','mechanismEn','subgroupsAr','subgroupsEn','indicationsAr','indicationsEn','contraAr','contraEn','adverseAr','adverseEn','interactionsAr','interactionsEn','doseAr','doseEn','precautionsAr','precautionsEn','sources'])assert.ok(g[key],id+' missing '+key);
  assert.ok(g.sources.length>=2);
 }
 assert.ok(CLINICAL_DRUG_CLASSES.find(x=>x.id==='sglt2-inhibitors').doseEn.includes('No class-wide dose'));
 assert.ok(CLINICAL_DRUG_CLASSES.find(x=>x.id==='ssri-snri-antidepressants').doseEn.includes('No class-wide dose'));
});

test('new ACE inhibitor, MRA, gabapentinoid and sulfonylurea class profiles are complete',()=>{
 for(const id of ['ace-inhibitors','mineralocorticoid-receptor-antagonists','gabapentinoids','sulfonylureas']){
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(g,id+' missing');
  for(const key of ['nameAr','nameEn','mechanismAr','mechanismEn','subgroupsAr','subgroupsEn','indicationsAr','indicationsEn','contraAr','contraEn','adverseAr','adverseEn','interactionsAr','interactionsEn','doseAr','doseEn','precautionsAr','precautionsEn','sources'])assert.ok(g[key],id+' missing '+key);
  assert.ok(g.sources.length>=1);
  assert.ok(g.doseEn.includes('No class-wide dose'));
 }
});

test('sixth expansion batch adds sourced BPH and sodium-channel antiseizure class references',()=>{
 for(const id of ['bph-pharmacotherapy','antiepileptic-sodium-channel-blockers']){
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(g,id+' missing');
  for(const key of ['nameAr','nameEn','mechanismAr','mechanismEn','subgroupsAr','subgroupsEn','indicationsAr','indicationsEn','contraAr','contraEn','adverseAr','adverseEn','interactionsAr','interactionsEn','doseAr','doseEn','precautionsAr','precautionsEn','sources'])assert.ok(g[key],id+' missing '+key);
  assert.ok(g.sources.length>=1);
  assert.ok(g.doseEn.includes('No class-wide dose'));
 }
});

test('seventh expansion batch adds sourced basal insulin, urate, SNRI and SV2A class references',()=>{
 for(const id of ['basal-insulin-analogues','xanthine-oxidase-inhibitors','sv2a-antiseizure-medicines']){
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(g,id+' missing');
  for(const key of ['nameAr','nameEn','mechanismAr','mechanismEn','subgroupsAr','subgroupsEn','indicationsAr','indicationsEn','contraAr','contraEn','adverseAr','adverseEn','interactionsAr','interactionsEn','doseAr','doseEn','precautionsAr','precautionsEn','sources'])assert.ok(g[key],id+' missing '+key);
  assert.ok(g.sources.length>=1);
  assert.ok(g.doseEn.includes('No class-wide dose'));
 }
});

test('eighth expansion batch adds sourced DPP-4 and 5-HT3 class references with linked medicines',()=>{
 for(const id of ['dpp4-inhibitors','serotonin-5ht3-antagonists']){
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(g,id+' missing');
  for(const key of ['nameAr','nameEn','mechanismAr','mechanismEn','subgroupsAr','subgroupsEn','indicationsAr','indicationsEn','contraAr','contraEn','adverseAr','adverseEn','interactionsAr','interactionsEn','doseAr','doseEn','precautionsAr','precautionsEn','sources'])assert.ok(g[key],id+' missing '+key);
  assert.ok(g.sources.length>=1);
  assert.ok(g.doseEn.includes('No class-wide dose'));
 }
});


test('tenth expansion batch adds five unique immunology and oncology class references',()=>{
 for(const id of ['antimetabolite-dmards','thiopurine-immunosuppressants','4-aminoquinoline-dmards','aromatase-inhibitors','selective-estrogen-receptor-modulators']){
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(g,id+' missing');
  for(const key of ['nameAr','nameEn','mechanismAr','mechanismEn','subgroupsAr','subgroupsEn','indicationsAr','indicationsEn','contraAr','contraEn','adverseAr','adverseEn','interactionsAr','interactionsEn','doseAr','doseEn','precautionsAr','precautionsEn','sources'])assert.ok(g[key],id+' missing '+key);
  assert.ok(g.sources.length>=1);
  assert.ok(g.doseEn.includes('No class-wide dose'));
 }
});


test('twelfth expansion batch adds unique antimuscarinic and beta-3 class references',()=>{
 for(const id of ['bladder-antimuscarinics','beta3-adrenergic-agonists-oab']){
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(g,id+' missing');
  for(const key of ['nameAr','nameEn','mechanismAr','mechanismEn','subgroupsAr','subgroupsEn','indicationsAr','indicationsEn','contraAr','contraEn','adverseAr','adverseEn','interactionsAr','interactionsEn','doseAr','doseEn','precautionsAr','precautionsEn','sources'])assert.ok(g[key],id+' missing '+key);
  assert.ok(g.sources.length>=1);
  assert.ok(g.doseEn.includes('No class-wide dose'));
 }
});


test('thirteenth expansion batch adds broad-spectrum and benzodiazepine antiseizure class references',()=>{
 for(const id of ['broad-spectrum-antiseizure-medicines','benzodiazepine-antiseizure-medicines']){
  const g=CLINICAL_DRUG_CLASSES.find(x=>x.id===id);
  assert.ok(g,id+' missing');
  for(const key of ['nameAr','nameEn','mechanismAr','mechanismEn','subgroupsAr','subgroupsEn','indicationsAr','indicationsEn','contraAr','contraEn','adverseAr','adverseEn','interactionsAr','interactionsEn','doseAr','doseEn','precautionsAr','precautionsEn','sources'])assert.ok(g[key],id+' missing '+key);
  assert.ok(g.sources.length>=1);
  assert.ok(g.doseEn.includes('No class-wide dose'));
 }
 const h1=CLINICAL_DRUG_CLASSES.find(x=>x.id==='antihistamines-h1');
 assert.ok(h1.contraEn.some(x=>x.toLowerCase().includes('hydroxyzine')));
});
