import test from 'node:test';
import assert from 'node:assert/strict';
import {formatClinicalDoseRange} from '../src/clinicalDosePresentation.js';

test('dose range presentation is safe before the first calculation', () => {
  assert.equal(formatClinicalDoseRange(null), '');
  assert.equal(formatClinicalDoseRange(undefined), '');
});

test('dose range presentation is safe for blocked or incomplete results', () => {
  assert.equal(formatClinicalDoseRange({ok:false, errors:['noVerifiedRule']}), '');
  assert.equal(formatClinicalDoseRange({ok:true, doseMinMg:null, doseMaxMg:null}), '');
  assert.equal(formatClinicalDoseRange({ok:true, doseMinMg:10, doseMaxMg:NaN}), '');
});

test('dose range presentation formats valid fixed and ranged results', () => {
  assert.equal(formatClinicalDoseRange({ok:true, doseMinMg:250, doseMaxMg:250}), '250 mg');
  assert.equal(formatClinicalDoseRange({ok:true, doseMinMg:112.5, doseMaxMg:225}), '112.5–225 mg');
});
