import test from 'node:test';
import assert from 'node:assert/strict';
import {searchClinicalIngredients,normalizeIngredientQuery} from '../src/clinicalIngredientSearch.js';
import {CLINICAL_DRUGS} from '../src/clinicalDoseRules.js';

test('Arabic spelling variations resolve to amoxicillin',()=>{
 const found=searchClinicalIngredients('اموكسيسيلين');
 assert.ok(found.some(x=>x.id==='amoxicillin'));
});

test('English common abbreviation resolves to azithromycin',()=>{
 const found=searchClinicalIngredients('azithro');
 assert.ok(found.some(x=>x.id==='azithromycin'));
});

test('combination name resolves to amoxicillin clavulanate',()=>{
 const found=searchClinicalIngredients('co-amoxiclav');
 assert.ok(found.some(x=>x.id==='amoxicillin-clavulanate'));
});

test('search respects category-filtered candidates',()=>{
 const antibiotics=CLINICAL_DRUGS.filter(x=>x.category==='antibiotic');
 const found=searchClinicalIngredients('ibuprofen',antibiotics);
 assert.equal(found.length,0);
});

test('normalization preserves Arabic search equivalence',()=>{
 assert.equal(normalizeIngredientQuery('أموكسيسيلين'),normalizeIngredientQuery('اموكسيسيلين'));
});
