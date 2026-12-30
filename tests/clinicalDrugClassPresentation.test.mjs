import test from 'node:test';
import assert from 'node:assert/strict';
import {clinicalClassListItems} from '../src/clinicalDrugClassPresentation.js';
import {CLINICAL_DRUG_CLASSES} from '../src/clinicalDrugClassesData.js';

test('class profile list renderer accepts arrays, plain text and empty fields',()=>{
 assert.deepEqual(clinicalClassListItems(['one','two']),['one','two']);
 assert.deepEqual(clinicalClassListItems('No standardized numbered generations.'),['No standardized numbered generations.']);
 assert.deepEqual(clinicalClassListItems(''),[]);
 assert.deepEqual(clinicalClassListItems(null),[]);
});

test('all class generation descriptions can be rendered as a list without a type error',()=>{
 for(const group of CLINICAL_DRUG_CLASSES){
  const value=group.generationsAr;
  assert.ok(Array.isArray(clinicalClassListItems(value)));
 }
});
