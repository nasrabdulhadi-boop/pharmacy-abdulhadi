import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {clinicalText} from '../src/clinicalCenterI18n.js';

const required=[
 'المركز الصيدلاني','مرجع دوائي وحسابات سريرية وتداخلات وسلامة دوائية في مكان واحد.',
 'حاسبة الجرعات','دليل الأدوية','التداخلات الدوائية','المجموعات الدوائية',
 'التحذيرات والسلامة','المراجع والتحديثات','المرحلة صفر','مكونات القسم',
 'حساب جرعات الأطفال والبالغين وفق قواعد موثقة','نبدأ بمضادات حيوية الأطفال، ثم خافضات الحرارة، ثم بقية الفئات.',
 'الاسم التجاري والعلمي والمواد الفعالة','تصنيف شدة التداخل','الأدوية عالية الخطورة',
 'المصدر العلمي ورابطه','الهيكل جاهز للتطوير التدريجي. المحتوى والحسابات السريرية لن تُفعّل قبل إدخال قواعد موثقة واختبارها واعتمادها.'
];
for (const language of ['en','fr','tr','ro','ru']) {
 test(`clinical center translations: ${language}`,()=>{
  for(const key of required) assert.notEqual(clinicalText(key,language),key,`Missing ${language} translation for: ${key}`);
 });
}
test('Arabic remains the source language',()=>{
 for(const key of required) assert.equal(clinicalText(key,'ar'),key);
});
test('clinical ingredient catalog is read-only and unverified items cannot calculate',async()=>{
 const center=await readFile(new URL('../src/ClinicalCenter.jsx',import.meta.url),'utf8');
 const calculator=await readFile(new URL('../src/ClinicalDoseCalculator.jsx',import.meta.url),'utf8');
 assert.ok(center.includes('<ClinicalDoseCalculator supabase={supabase}/>'));
 assert.doesNotMatch(center,/createClient|\.insert\(|\.update\(|\.delete\(|\.rpc\(/i);
 assert.match(calculator,/from\('clinical_ingredient_catalog'\)\.select/);
 assert.doesNotMatch(calculator,/\.insert\(|\.update\(|\.delete\(|\.rpc\(/i);
 assert.match(calculator,/setResult\(\{ok:false,errors:\['noVerifiedRule'\]\}\)/);
});
