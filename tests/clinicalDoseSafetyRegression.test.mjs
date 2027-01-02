import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateClinicalDose} from '../src/clinicalDoseEngine.js';

const seed={drugId:'amoxicillin',ageMonths:48,weightKg:15,indicationId:'acute-otitis-media',ruleId:'amoxicillin-aom-ped-bid',formulation:'none'};

test('fractional month age is rejected',()=>{
 const r=calculateClinicalDose({...seed,ageMonths:48.5});
 assert.equal(r.ok,false);
 assert.ok(r.errors.includes('age'));
});

test('implausible weight above supported input range is rejected',()=>{
 const r=calculateClinicalDose({...seed,weightKg:251});
 assert.equal(r.ok,false);
 assert.ok(r.errors.includes('weight'));
});

test('phased pediatric azithromycin applies each phase independently',()=>{
 const r=calculateClinicalDose({drugId:'azithromycin',ageMonths:72,weightKg:25,indicationId:'cap',ruleId:'azithromycin-cap-ped',formulation:'none'});
 assert.equal(r.ok,true);
 assert.deepEqual(r.phases.map(p=>p.doseMg),[250,125]);
 assert.deepEqual(r.phases.map(p=>p.dailyMg),[250,125]);
});

test('renal impairment remains a hard stop until adjustment rules exist',()=>{
 const r=calculateClinicalDose({...seed,renal:true});
 assert.equal(r.ok,false);
 assert.ok(r.errors.includes('renal'));
});

test('unknown regimen never falls back to another indication',()=>{
 const r=calculateClinicalDose({...seed,indicationId:'unknown',ruleId:'unknown'});
 assert.equal(r.ok,false);
 assert.ok(r.errors.includes('noVerifiedRule'));
});
