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
test('clinical center shell stays isolated from database writes',async()=>{
 const source=await readFile(new URL('../src/ClinicalCenter.jsx',import.meta.url),'utf8');
 assert.doesNotMatch(source,/createClient|supabase|\.from\(|\.rpc\(|fetch\(/i);
});
