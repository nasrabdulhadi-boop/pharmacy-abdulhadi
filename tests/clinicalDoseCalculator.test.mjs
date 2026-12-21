import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateClinicalDose} from '../src/clinicalDoseEngine.js';

const calc=(overrides={})=>calculateClinicalDose({
 drugId:'amoxicillin',ageMonths:36,weightKg:15,indicationId:'acute-otitis-media',
 ruleId:'amoxicillin-aom-ped-bid',formulation:'liquid',concentrationMgPer5ml:250,
 tabletStrengthMg:500,...overrides
});

test('amoxicillin pediatric AOM BID calculates mg/kg/day and liquid volume',()=>{
 const r=calc();
 assert.equal(r.ok,true);
 assert.equal(r.dosesPerDay,2);
 assert.equal(r.doseMinMg,562.5);
 assert.equal(r.doseMaxMg,675);
 assert.equal(r.volumeMinMl,11.25);
 assert.equal(r.volumeMaxMl,13.5);
});

test('amoxicillin pediatric TID is a separate regimen, not merged with BID',()=>{
 const r=calc({ruleId:'amoxicillin-aom-ped-tid'});
 assert.equal(r.ok,true);
 assert.equal(r.dosesPerDay,3);
 assert.equal(r.doseMinMg,225);
 assert.equal(r.doseMaxMg,300);
});

test('amoxicillin pediatric rule refuses weight at or above 40 kg',()=>{
 const r=calc({weightKg:40});
 assert.deepEqual(r.errors,['weightAboveValidatedRange']);
});

test('paracetamol child uses mg/kg/dose and caps daily total by mg/kg/day',()=>{
 const r=calc({drugId:'paracetamol',ageMonths:60,weightKg:20,indicationId:'fever-pain',ruleId:'paracetamol-pediatric-oral'});
 assert.equal(r.ok,true);
 assert.equal(r.doseMinMg,200);
 assert.equal(r.doseMaxMg,300);
 assert.equal(r.dailyMinMg,800);
 assert.equal(r.dailyMaxMg,1200);
});

test('ibuprofen child applies weight ceiling and requires minimum age and weight',()=>{
 const r=calc({drugId:'ibuprofen',ageMonths:72,weightKg:20,indicationId:'fever-pain',ruleId:'ibuprofen-pediatric-oral'});
 assert.equal(r.ok,true);
 assert.equal(r.doseMinMg,100);
 assert.equal(r.doseMaxMg,200);
 assert.equal(r.dailyMaxMg,600);
 assert.deepEqual(calc({drugId:'ibuprofen',ageMonths:2,weightKg:6,indicationId:'fever-pain',ruleId:'ibuprofen-pediatric-oral'}).errors,['ageOutOfRange']);
 assert.deepEqual(calc({drugId:'ibuprofen',ageMonths:6,weightKg:4.5,indicationId:'fever-pain',ruleId:'ibuprofen-pediatric-oral'}).errors,['weightBelowMinimum']);
});

test('adult paracetamol uses adult fixed-dose rules and daily ceiling',()=>{
 const r=calc({drugId:'paracetamol',ageMonths:240,weightKg:70,indicationId:'fever-pain',ruleId:'paracetamol-adult-oral'});
 assert.equal(r.ok,true);
 assert.equal(r.doseMinMg,500);
 assert.equal(r.doseMaxMg,1000);
 assert.equal(r.dailyMaxMg,4000);
});

test('low-weight adult is blocked from generic adult fixed dose',()=>{
 const r=calc({drugId:'paracetamol',ageMonths:240,weightKg:45,indicationId:'fever-pain',ruleId:'paracetamol-adult-oral'});
 assert.deepEqual(r.errors,['weightBelowMinimum']);
});

test('missing liquid concentration blocks dose conversion',()=>{
 const r=calc({concentrationMgPer5ml:''});
 assert.deepEqual(r.errors,['concentrationRequired']);
});

test('allergy, renal and hepatic risk flags block output',()=>{
 assert.deepEqual(calc({allergy:true}).errors,['allergy']);
 assert.deepEqual(calc({renal:true}).errors,['renal']);
 assert.deepEqual(calc({hepatic:true}).errors,['hepatic']);
 assert.deepEqual(calc({duplicateIngredient:true}).errors,['duplicateIngredient']);
});

test('azithromycin pediatric CAP phase doses scale with weight',()=>{
 const r=calc({drugId:'azithromycin',ageMonths:120,weightKg:20,indicationId:'cap',ruleId:'azithromycin-cap-ped',concentrationMgPer5ml:200});
 assert.equal(r.ok,true);
 assert.equal(r.phases[0].doseMg,200);
 assert.equal(r.phases[1].doseMg,100);
 assert.equal(r.phases[0].volumeMl,5);
 assert.equal(r.phases[1].volumeMl,2.5);
});

test('adult azithromycin CAP displays loading and maintenance phases',()=>{
 const r=calc({drugId:'azithromycin',ageMonths:360,weightKg:70,indicationId:'cap',ruleId:'azithromycin-cap-adult'});
 assert.equal(r.ok,true);
 assert.deepEqual(r.phases.map(p=>p.doseMg),[500,250]);
 assert.equal(r.durationDays,5);
});

test('unmapped indication never falls back to a guessed dose',()=>{
 const r=calc({indicationId:'unknown'});
 assert.deepEqual(r.errors,['noVerifiedRule']);
});
