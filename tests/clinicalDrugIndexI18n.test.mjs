import test from 'node:test';
import assert from 'node:assert/strict';
import {clinicalDrugIndexText,clinicalDrugGroupName} from '../src/clinicalDrugIndexI18n.js';

const languages=['en','fr','ru','uk','tr','de','ro'];
test('clinical drug index has localized interface labels in every supported non-Arabic language',()=>{
 assert.equal(clinicalDrugIndexText('Advanced filters','en'),'Advanced filters');
 for(const lang of languages.filter(x=>x!=='en')){
  assert.notEqual(clinicalDrugIndexText('Advanced filters',lang),'Advanced filters',lang+' advanced filters');
  assert.notEqual(clinicalDrugIndexText('Mechanism of action',lang),'Mechanism of action',lang+' mechanism');
  assert.notEqual(clinicalDrugIndexText('Scientific sources',lang),'Scientific sources',lang+' sources');
  assert.notEqual(clinicalDrugIndexText('Close',lang),'Close',lang+' close');
 }
});
test('clinical drug index provides all 30 therapeutic class names for each supported non-Arabic language',()=>{
 for(const lang of languages){
  const names=Array.from({length:30},(_,i)=>clinicalDrugGroupName(i,lang));
  assert.equal(names.length,30);
  assert.ok(names.every(name=>typeof name==='string'&&name.length>2),lang+' class names');
  assert.equal(new Set(names).size,30,lang+' class names should be distinct');
 }
});
test('unknown language falls back to English without returning an empty label',()=>{
 assert.equal(clinicalDrugIndexText('Close','unknown'),'Close');
 assert.equal(clinicalDrugGroupName(0,'unknown'),'Antibiotics');
});
