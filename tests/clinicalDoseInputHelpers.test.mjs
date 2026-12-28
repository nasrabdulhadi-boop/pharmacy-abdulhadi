import test from 'node:test';
import assert from 'node:assert/strict';
import {estimatePediatricWeightKg,PARACETAMOL_LIQUID_PRESETS} from '../src/clinicalDoseInputHelpers.js';

test('age-based estimate follows 2x age plus 8 only from 2 through 10 years',()=>{
 assert.equal(estimatePediatricWeightKg(36),14);
 assert.equal(estimatePediatricWeightKg(24),12);
 assert.equal(estimatePediatricWeightKg(120),28);
 assert.equal(estimatePediatricWeightKg(23),null);
 assert.equal(estimatePediatricWeightKg(121),null);
 assert.equal(estimatePediatricWeightKg(NaN),null);
});

test('paracetamol liquid presets retain 5 mL denominator and convert drops explicitly',()=>{
 assert.deepEqual(PARACETAMOL_LIQUID_PRESETS.map(x=>x.mgPer5ml),[120,160,200,250,500]);
 assert.equal(PARACETAMOL_LIQUID_PRESETS.at(-1).labelAr.includes('100 mg / 1 mL'),true);
});
