import test from 'node:test';
import assert from 'node:assert/strict';
import {estimatePediatricWeightKg,PARACETAMOL_LIQUID_PRESETS} from '../src/clinicalDoseInputHelpers.js';

test('age alone never supplies a dose-calculation weight without an approved reference',()=>{
 for(const months of [0,1,5,11,12,24,36,72,120,121,240]) {
  assert.equal(estimatePediatricWeightKg(months),null);
 }
 assert.equal(estimatePediatricWeightKg(NaN),null);
});

test('paracetamol liquid presets retain 5 mL denominator and convert drops explicitly',()=>{
 assert.deepEqual(PARACETAMOL_LIQUID_PRESETS.map(x=>x.mgPer5ml),[120,160,200,250,500]);
 assert.equal(PARACETAMOL_LIQUID_PRESETS.at(-1).labelAr.includes('100 mg / 1 mL'),true);
});
