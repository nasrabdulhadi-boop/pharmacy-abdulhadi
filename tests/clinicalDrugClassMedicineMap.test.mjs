import test from 'node:test';
import assert from 'node:assert/strict';
import {getClinicalClassDrugIds} from '../src/clinicalDrugClassMedicineMap.js';
import {CLINICAL_DRUG_PROFILES} from '../src/clinicalDrugGuideData.js';
import {CLINICAL_DRUG_CLASSES} from '../src/clinicalDrugClassesData.js';

test('every medicine in populated antibiotic subgroups is reachable from its matching class card',()=>{
 const ids=new Set(CLINICAL_DRUG_PROFILES.map(profile=>profile.id));
 for(const group of CLINICAL_DRUG_CLASSES.filter(item=>item.category==='antibiotic')){
  for(const id of getClinicalClassDrugIds(group.id,group.category)) assert.ok(ids.has(id),group.id+' links missing profile '+id);
 }
});

test('sulfonamide class opens the trimethoprim-sulfamethoxazole medicine profile',()=>{
 assert.deepEqual(getClinicalClassDrugIds('sulfonamides','antibiotic'),['trimethoprim-sulfamethoxazole']);
});

test('all currently populated antibiotic monographs are reachable through exactly one subgroup',()=>{
 const antibiotics=CLINICAL_DRUG_PROFILES.filter(profile=>profile.category==='antibiotic').map(profile=>profile.id);
 const reachable=CLINICAL_DRUG_CLASSES.filter(group=>group.category==='antibiotic').flatMap(group=>getClinicalClassDrugIds(group.id,group.category));
 assert.equal(new Set(reachable).size,reachable.length,'a medicine is duplicated across antibiotic class navigation');
 assert.deepEqual([...reachable].sort(),[...antibiotics].sort());
});

test('non-antibiotic analgesic, anti-inflammatory and antidepressant classes open matching profiles',()=>{
 const ids=new Set(CLINICAL_DRUG_PROFILES.map(profile=>profile.id));
 const analgesic=CLINICAL_DRUG_CLASSES.find(group=>group.id==='analgesic-antipyretic-paracetamol');
 const antiinflammatory=CLINICAL_DRUG_CLASSES.find(group=>group.id==='nsaid-nonselective');
 const cox2=CLINICAL_DRUG_CLASSES.find(group=>group.id==='cox2-selective');
 const ssri=CLINICAL_DRUG_CLASSES.find(group=>group.id==='ssri');
 const snri=CLINICAL_DRUG_CLASSES.find(group=>group.id==='snri');
 assert.ok(analgesic);assert.ok(antiinflammatory);assert.ok(cox2);assert.ok(ssri);assert.ok(snri);
 for(const group of [analgesic,antiinflammatory,cox2,ssri,snri]) for(const id of getClinicalClassDrugIds(group.id,group.category)) assert.ok(ids.has(id),group.id+' links missing profile '+id);
 assert.ok(getClinicalClassDrugIds('analgesic-antipyretic-paracetamol','analgesic').includes('paracetamol'));
 assert.ok(getClinicalClassDrugIds('nsaid-nonselective','antiinflammatory').includes('ibuprofen'));
 assert.ok(!getClinicalClassDrugIds('nsaid-nonselective','antiinflammatory').includes('celecoxib'));
 assert.deepEqual(getClinicalClassDrugIds('cox2-selective','antiinflammatory'),['celecoxib']);
 assert.deepEqual(getClinicalClassDrugIds('ssri','antidepressant'),['sertraline','fluoxetine','escitalopram','paroxetine']);
 assert.deepEqual(getClinicalClassDrugIds('snri','antidepressant'),['venlafaxine','duloxetine']);
});

test('carbapenem, aminoglycoside and glycopeptide classes expose their new monographs',()=>{
 assert.deepEqual(getClinicalClassDrugIds('carbapenems','antibiotic'),['meropenem','imipenem-cilastatin']);
 assert.deepEqual(getClinicalClassDrugIds('aminoglycosides','antibiotic'),['gentamicin']);
 assert.deepEqual(getClinicalClassDrugIds('glycopeptides','antibiotic'),['vancomycin']);
});
