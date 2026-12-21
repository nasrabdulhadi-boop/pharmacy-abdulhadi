import {test} from 'node:test';
import assert from 'node:assert/strict';
import {activeIngredientsMatch, canonicalActiveIngredients, splitActiveIngredients, buildActiveIngredientSuggestions, buildCatalogFieldSuggestions} from '../src/catalogIngredientMatching.js';
import {findCatalogMatches} from '../src/posCatalogMatches.js';
import {loadInterfaceLanguage,translateInterfaceText} from '../src/systemLanguageCatalogs.js';

const product=(id,active_ingredient)=>({id,active_ingredient,strength:'500 mg',dosage_form:'tablet',stock:4});

test('multi-ingredient matching ignores ingredient order',()=>{
  const source=product('a','Amoxicillin + Clavulanic Acid');
  const matches=findCatalogMatches(source,[
    product('b','Clavulanic Acid + Amoxicillin'),
    product('c','Amoxicillin'),
    product('d','Clavulanic Acid + Amoxicillin + Sulbactam')
  ]);
  assert.deepEqual(matches.map(x=>x.id),['b']);
});

test('ingredient matching accepts common separators and spacing',()=>{
  assert.equal(activeIngredientsMatch('Amoxicillin / Clavulanic Acid','Clavulanic Acid & Amoxicillin'),true);
  assert.equal(activeIngredientsMatch('A, B; C','C + A / B'),true);
  assert.equal(activeIngredientsMatch('A - B','B + A'),true);
  assert.deepEqual(splitActiveIngredients('A + B / C & B'),['A','B','C']);
});

test('single ingredient does not match a combination',()=>{
  assert.equal(activeIngredientsMatch('Amoxicillin','Amoxicillin + Clavulanic Acid'),false);
});

test('canonical composition is stable regardless of order',()=>{
  assert.equal(canonicalActiveIngredients('B + A'),canonicalActiveIngredients('A / B'));
});

test('autocomplete suggests stored combinations and their individual ingredients',()=>{
  const values=buildActiveIngredientSuggestions([
    {active_ingredient:'Amoxicillin + Clavulanic Acid'},
    {active_ingredient:'Amoxicillin'}
  ],'clav');
  assert.ok(values.includes('Clavulanic Acid'));
  assert.ok(values.includes('Amoxicillin + Clavulanic Acid'));
});

test('dosage form and manufacturer autocomplete returns unique stored values',()=>{
  const rows=[
    {dosage_form:'Tablet',manufacturer:'Pharma One'},
    {dosage_form:'Tablet',manufacturer:'Pharma Two'},
    {dosage_form:'Syrup',manufacturer:'Pharma One'}
  ];
  assert.deepEqual(buildCatalogFieldSuggestions(rows,'dosage_form','ta'),['Tablet']);
  assert.deepEqual(buildCatalogFieldSuggestions(rows,'manufacturer','ph'),['Pharma One','Pharma Two']);
  assert.deepEqual(buildCatalogFieldSuggestions(rows,'manufacturer','p'),[]);
});

test('new product form labels are translated in every supported interface language',async()=>{
  for(const language of ['en','fr','de','tr','ro','ru']){
    await loadInterfaceLanguage(language);
    assert.notEqual(translateInterfaceText('المعلومات الأساسية',language),'المعلومات الأساسية',language);
    assert.notEqual(translateInterfaceText('لا توجد اقتراحات محفوظة مطابقة؛ يمكنك إدخال قيمة جديدة.',language),'لا توجد اقتراحات محفوظة مطابقة؛ يمكنك إدخال قيمة جديدة.',language);
    assert.notEqual(translateInterfaceText('شمل البحث أول 100 نتيجة لكل مكوّن من مكونات المادة الفعالة.',language),'شمل البحث أول 100 نتيجة لكل مكوّن من مكونات المادة الفعالة.',language);
    assert.notEqual(translateInterfaceText('ما ظهر صنف آخر بنفس مجموعة المواد الفعالة والعيار والشكل الصيدلاني ضمن نتائج البحث.',language),'ما ظهر صنف آخر بنفس مجموعة المواد الفعالة والعيار والشكل الصيدلاني ضمن نتائج البحث.',language);
  }
});
