import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateClinicalDose} from '../src/clinicalDoseEngine.js';
import {clinicalText} from '../src/clinicalCenterI18n.js';

const calc=(overrides={})=>calculateClinicalDose({
 drugId:'amoxicillin',ageMonths:36,weightKg:15,indicationId:'acute-otitis-media',
 ruleId:'amoxicillin-aom-ped-bid',formulation:'liquid',concentrationMgPer5ml:250,
 tabletStrengthMg:500,...overrides
});

test('amoxicillin pediatric AOM BID calculates mg/kg/day and liquid volume',()=>{
 const r=calc();
 assert.equal(r.ok,true);
 assert.equal(r.dosesPerDay,2);
 assert.equal(r.doseMinMg,562.5);
 assert.equal(r.doseMaxMg,675);
 assert.equal(r.volumeMinMl,11.25);
 assert.equal(r.volumeMaxMl,13.5);
});

test('amoxicillin pediatric TID is a separate regimen, not merged with BID',()=>{
 const r=calc({ruleId:'amoxicillin-aom-ped-tid'});
 assert.equal(r.ok,true);
 assert.equal(r.dosesPerDay,3);
 assert.equal(r.doseMinMg,225);
 assert.equal(r.doseMaxMg,300);
});

test('amoxicillin pediatric rule refuses weight at or above 40 kg',()=>{
 const r=calc({weightKg:40});
 assert.deepEqual(r.errors,['weightAboveValidatedRange']);
});

test('paracetamol child uses mg/kg/dose and caps daily total by mg/kg/day',()=>{
 const r=calc({drugId:'paracetamol',ageMonths:60,weightKg:20,indicationId:'fever-pain',ruleId:'paracetamol-pediatric-oral'});
 assert.equal(r.ok,true);
 assert.equal(r.doseMinMg,200);
 assert.equal(r.doseMaxMg,300);
 assert.equal(r.dailyMinMg,800);
 assert.equal(r.dailyMaxMg,1200);
});

test('ibuprofen child applies weight ceiling and requires minimum age and weight',()=>{
 const r=calc({drugId:'ibuprofen',ageMonths:72,weightKg:20,indicationId:'fever-pain',ruleId:'ibuprofen-pediatric-oral'});
 assert.equal(r.ok,true);
 assert.equal(r.doseMinMg,100);
 assert.equal(r.doseMaxMg,200);
 assert.equal(r.dailyMaxMg,600);
 assert.deepEqual(calc({drugId:'ibuprofen',ageMonths:2,weightKg:6,indicationId:'fever-pain',ruleId:'ibuprofen-pediatric-oral'}).errors,['ageOutOfRange']);
 assert.deepEqual(calc({drugId:'ibuprofen',ageMonths:6,weightKg:4.5,indicationId:'fever-pain',ruleId:'ibuprofen-pediatric-oral'}).errors,['weightBelowMinimum']);
});

test('adult paracetamol uses adult fixed-dose rules and daily ceiling',()=>{
 const r=calc({drugId:'paracetamol',ageMonths:240,weightKg:70,indicationId:'fever-pain',ruleId:'paracetamol-adult-oral'});
 assert.equal(r.ok,true);
 assert.equal(r.doseMinMg,500);
 assert.equal(r.doseMaxMg,1000);
 assert.equal(r.dailyMaxMg,4000);
});

test('low-weight adult is blocked from generic adult fixed dose',()=>{
 const r=calc({drugId:'paracetamol',ageMonths:240,weightKg:45,indicationId:'fever-pain',ruleId:'paracetamol-adult-oral'});
 assert.deepEqual(r.errors,['weightBelowMinimum']);
});

test('missing liquid concentration blocks dose conversion',()=>{
 const r=calc({concentrationMgPer5ml:''});
 assert.deepEqual(r.errors,['concentrationRequired']);
});

test('allergy, renal and hepatic risk flags block output',()=>{
 assert.deepEqual(calc({allergy:true}).errors,['allergy']);
 assert.deepEqual(calc({renal:true}).errors,['renal']);
 assert.deepEqual(calc({hepatic:true}).errors,['hepatic']);
 assert.deepEqual(calc({duplicateIngredient:true}).errors,['duplicateIngredient']);
});

test('azithromycin pediatric CAP phase doses scale with weight',()=>{
 const r=calc({drugId:'azithromycin',ageMonths:120,weightKg:20,indicationId:'cap',ruleId:'azithromycin-cap-ped',concentrationMgPer5ml:200});
 assert.equal(r.ok,true);
 assert.equal(r.phases[0].doseMg,200);
 assert.equal(r.phases[1].doseMg,100);
 assert.equal(r.phases[0].volumeMl,5);
 assert.equal(r.phases[1].volumeMl,2.5);
});

test('adult azithromycin CAP displays loading and maintenance phases',()=>{
 const r=calc({drugId:'azithromycin',ageMonths:360,weightKg:70,indicationId:'cap',ruleId:'azithromycin-cap-adult'});
 assert.equal(r.ok,true);
 assert.deepEqual(r.phases.map(p=>p.doseMg),[500,250]);
 assert.equal(r.durationDays,5);
});

test('azithromycin QT risk factors and QT-prolonging medicines block dose output',()=>{
 assert.deepEqual(calc({drugId:'azithromycin',ageMonths:120,weightKg:20,indicationId:'cap',ruleId:'azithromycin-cap-ped',qtRisk:true}).errors,['qtRisk']);
 assert.deepEqual(calc({drugId:'azithromycin',ageMonths:120,weightKg:20,indicationId:'cap',ruleId:'azithromycin-cap-ped',qtDrug:true}).errors,['qtDrug']);
 assert.equal(calc({qtRisk:true}).ok,true);
});

test('amoxicillin clavulanate high-dose pediatric AOM validates both ingredients and calculates volume',()=>{
 const r=calc({drugId:'amoxicillin-clavulanate',ageMonths:60,weightKg:20,indicationId:'aom-recurrent-persistent',ruleId:'amoxicillin-clavulanate-aom-high-dose-ped',formulation:'liquid',concentrationMgPer5ml:600,clavulanateConcentrationMgPer5ml:42.9});
 assert.equal(r.ok,true);assert.equal(r.doseMinMg,900);assert.equal(r.doseMaxMg,900);assert.equal(r.volumeMinMl,7.5);assert.equal(r.clavulanateDoseMinMg,64.35);assert.equal(r.clavulanateDailyMaxMg,128.7);assert.equal(r.durationDays,10);
});
test('amoxicillin clavulanate high-dose acute bacterial sinusitis has no invented duration',()=>{
 const r=calc({drugId:'amoxicillin-clavulanate',ageMonths:84,weightKg:24,indicationId:'acute-bacterial-sinusitis',ruleId:'amoxicillin-clavulanate-sinusitis-high-dose-ped',formulation:'liquid',concentrationMgPer5ml:600,clavulanateConcentrationMgPer5ml:42.9});
 assert.equal(r.ok,true);assert.equal(r.doseMinMg,1080);assert.equal(r.doseMaxMg,1080);assert.equal(r.volumeMinMl,9);assert.equal(r.durationDays,null);assert.equal(r.clavulanateDoseMaxMg,77.22);
});
test('amoxicillin clavulanate refuses missing or mismatched component concentrations and tablets',()=>{
 const b={drugId:'amoxicillin-clavulanate',ageMonths:60,weightKg:20,indicationId:'aom-recurrent-persistent',ruleId:'amoxicillin-clavulanate-aom-high-dose-ped',formulation:'liquid'};
 assert.deepEqual(calc({...b,concentrationMgPer5ml:600}).errors,['concentrationPairRequired']);
 assert.deepEqual(calc({...b,concentrationMgPer5ml:400,clavulanateConcentrationMgPer5ml:57}).errors,['concentrationPairMismatch']);
 assert.deepEqual(calc({...b,formulation:'tablet',tabletStrengthMg:875}).errors,['formulationNotSupported']);
});
test('amoxicillin clavulanate enforces age, weight and associated liver history',()=>{
 const b={drugId:'amoxicillin-clavulanate',indicationId:'aom-recurrent-persistent',ruleId:'amoxicillin-clavulanate-aom-high-dose-ped',formulation:'liquid',concentrationMgPer5ml:600,clavulanateConcentrationMgPer5ml:42.9};
 assert.deepEqual(calc({...b,ageMonths:2,weightKg:9}).errors,['ageOutOfRange']);
 assert.deepEqual(calc({...b,ageMonths:60,weightKg:7.9}).errors,['weightBelowMinimum']);
 assert.deepEqual(calc({...b,ageMonths:60,weightKg:40.1}).errors,['weightAboveValidatedRange']);
 assert.deepEqual(calc({...b,ageMonths:60,weightKg:20,priorAmoxClavLiver:true}).errors,['priorAmoxClavLiver']);
});
test('cefixime pediatric streptococcal pharyngitis uses 8 mg/kg/day, max 400 mg, for 10 days',()=>{
 const r=calc({drugId:'cefixime',ageMonths:120,weightKg:20,indicationId:'strep-pharyngitis',ruleId:'cefixime-strep-pharyngitis-ped',concentrationMgPer5ml:100});
 assert.equal(r.ok,true);
 assert.equal(r.doseMinMg,160);
 assert.equal(r.doseMaxMg,160);
 assert.equal(r.dailyMaxMg,160);
 assert.equal(r.volumeMinMl,8);
 assert.equal(r.durationDays,10);
});

test('cefixime pediatric rule enforces label age and weight boundaries',()=>{
 assert.deepEqual(calc({drugId:'cefixime',ageMonths:5,weightKg:8,indicationId:'strep-pharyngitis',ruleId:'cefixime-strep-pharyngitis-ped'}).errors,['ageOutOfRange']);
 assert.deepEqual(calc({drugId:'cefixime',ageMonths:120,weightKg:45.1,indicationId:'strep-pharyngitis',ruleId:'cefixime-strep-pharyngitis-ped'}).errors,['weightAboveValidatedRange']);
});

test('cefixime adult rule returns 400 mg daily and renal risk blocks output',()=>{
 const r=calc({drugId:'cefixime',ageMonths:240,weightKg:70,indicationId:'strep-pharyngitis',ruleId:'cefixime-strep-pharyngitis-adult'});
 assert.equal(r.ok,true);
 assert.equal(r.doseMinMg,400);
 assert.equal(r.dosesPerDay,1);
 assert.equal(r.durationDays,10);
 assert.deepEqual(calc({drugId:'cefixime',ageMonths:240,weightKg:70,indicationId:'strep-pharyngitis',renal:true}).errors,['renal']);
});


test('adult amoxicillin clavulanate mild-to-moderate tablet regimens validate both strengths',()=>{
 const base={drugId:'amoxicillin-clavulanate',ageMonths:360,weightKg:70,indicationId:'adult-mild-moderate-infection',formulation:'tablet'};
 const q12=calc({...base,ruleId:'amoxicillin-clavulanate-adult-mild-500-125-q12',tabletStrengthMg:500,clavulanateTabletStrengthMg:125});
 assert.equal(q12.ok,true);assert.equal(q12.doseMinMg,500);assert.equal(q12.dosesPerDay,2);assert.equal(q12.tabletsMin,1);assert.equal(q12.clavulanateDoseMaxMg,125);assert.equal(q12.durationDays,null);
 const q8=calc({...base,ruleId:'amoxicillin-clavulanate-adult-mild-250-125-q8',tabletStrengthMg:250,clavulanateTabletStrengthMg:125});
 assert.equal(q8.ok,true);assert.equal(q8.dosesPerDay,3);assert.equal(q8.clavulanateDailyMaxMg,375);
});
test('adult amoxicillin clavulanate severe or respiratory regimens validate label tablet pairs',()=>{
 const base={drugId:'amoxicillin-clavulanate',ageMonths:300,weightKg:65,indicationId:'adult-severe-respiratory-infection',formulation:'tablet'};
 const q12=calc({...base,ruleId:'amoxicillin-clavulanate-adult-severe-875-125-q12',tabletStrengthMg:875,clavulanateTabletStrengthMg:125});
 assert.equal(q12.ok,true);assert.equal(q12.doseMaxMg,875);assert.equal(q12.clavulanateDoseMaxMg,125);
 const q8=calc({...base,ruleId:'amoxicillin-clavulanate-adult-severe-500-125-q8',tabletStrengthMg:500,clavulanateTabletStrengthMg:125});
 assert.equal(q8.ok,true);assert.equal(q8.dosesPerDay,3);
});
test('adult amoxicillin clavulanate rejects wrong component pair, low weight and renal risk',()=>{
 const base={drugId:'amoxicillin-clavulanate',ageMonths:360,weightKg:70,indicationId:'adult-severe-respiratory-infection',ruleId:'amoxicillin-clavulanate-adult-severe-875-125-q12',formulation:'tablet',tabletStrengthMg:875};
 assert.deepEqual(calc({...base}).errors,['tabletStrengthPairRequired']);
 assert.deepEqual(calc({...base,clavulanateTabletStrengthMg:62.5}).errors,['tabletStrengthPairMismatch']);
 assert.deepEqual(calc({...base,clavulanateTabletStrengthMg:125,weightKg:39.9}).errors,['weightBelowMinimum']);
 assert.deepEqual(calc({...base,clavulanateTabletStrengthMg:125,renal:true}).errors,['renal']);
});


test('cefixime uses label adult dose for adolescents over 12 years or patients over 45 kg',()=>{
 const base={drugId:'cefixime',indicationId:'strep-pharyngitis',ruleId:'cefixime-strep-pharyngitis-adult',formulation:'tablet',tabletStrengthMg:400};
 const olderAdolescent=calc({...base,ageMonths:156,weightKg:42});
 assert.equal(olderAdolescent.ok,true);assert.equal(olderAdolescent.doseMinMg,400);
 const heavierChild=calc({...base,ageMonths:132,weightKg:46});
 assert.equal(heavierChild.ok,true);assert.equal(heavierChild.doseMinMg,400);
});
test('amoxicillin clavulanate tablets use the labeled 40 kg threshold even before age 18',()=>{
 const r=calc({drugId:'amoxicillin-clavulanate',ageMonths:144,weightKg:40,indicationId:'adult-mild-moderate-infection',ruleId:'amoxicillin-clavulanate-adult-mild-500-125-q12',formulation:'tablet',tabletStrengthMg:500,clavulanateTabletStrengthMg:125});
 assert.equal(r.ok,true);assert.equal(r.doseMinMg,500);assert.equal(r.clavulanateDoseMaxMg,125);
});

test('unmapped indication never falls back to a guessed dose',()=>{
 const r=calc({indicationId:'unknown'});
 assert.deepEqual(r.errors,['noVerifiedRule']);
});

test('all calculator labels and safety messages resolve in five supported locales',()=>{
 const keys=[
 'مركز سريري','قواعد مرتبطة بمصادر',
 'حساب جرعات الأطفال والبالغين بناءً على العمر والوزن والاستطباب والتركيز.',
 'هذه أداة مساعدة للصيدلي وليست وصفة تلقائية. لا تُظهر جرعة عند نقص البيانات أو وجود عامل خطر معلن.',
 'الفئة الدوائية','مضادات حيوية','خافضات حرارة ومسكنات','اختر الدواء','العمر – سنوات','الأشهر الإضافية','الوزن بالكيلوغرام',
 'الاستطباب / سبب الاستخدام','نظام الجرعات','شكل وتركيز المستحضر','الشكل الدوائي','شراب / معلق فموي','قرص / كبسولة',
 'التركيز (mg / 5 mL)','عيار الوحدة (mg)','فحص عوامل الخطورة قبل الحساب','وجود حساسية معروفة لهذا الدواء',
 'يتناول دواءً آخر يحتوي المادة الفعالة نفسها','قصور أو مرض كلوي','مرض أو قصور كبدي','تجفاف أو قيء/إسهال شديد',
 'قرحة أو نزف معدي/معوي','تحسس سابق من الأسبرين أو مضادات الالتهاب NSAIDs','إصابة بجدري الماء','استخدام مميعات الدم','وجود حمل','تاريخ إطالة QT أو اضطراب نظم أو بطء قلب أو قصور قلب غير معاوض أو نقص بوتاسيوم/مغنيسيوم','استخدام دواء آخر معروف بإطالة فترة QT',
 'احسب الجرعة','نتيجة الحساب','بالغ','طفل / مراهق','الجرعة الواحدة','عدد المرات','الفاصل الزمني','المجموع اليومي المحسوب',
 'حجم الجرعة الواحدة','عدد الأقراص لكل جرعة','مدة النظام المرجعي','جدول مراحل الجرعة','المصدر العلمي',
 'تاريخ الاطلاع على المصدر','المراجعة العلمية المحلية مطلوبة قبل اعتماد القاعدة للصرف.','توقف: توجد عوامل خطورة قلبية أو اضطراب شوارد قد يزيد خطر إطالة QT واضطراب النظم مع الأزيثروميسين؛ يلزم تقييم سريري قبل اختياره.','توقف: يتناول المريض دواءً قد يطيل QT؛ راجع التداخل وخطر اضطراب النظم قبل استخدام الأزيثروميسين.','المرحلة الأولى',
 'قواعد الجرعات الأولية مرتبطة بمصادر علمية وتحتاج اعتماداً علمياً محلياً قبل استخدامها للصرف. بقية أقسام المركز ما زالت قيد التطوير.',
 'الحاسبة الحالية تغطي قواعد فموية محددة فقط. لا تحسب الحقن أو الوريدي أو حديثي الولادة أو تعديل القصور الكلوي/الكبدي، ولا تحدد الاستطباب الطبي أو ضرورة المضاد.',
 'نظام مرتين يومياً؛ لا يُستخدم إلا عند تشخيص التهاب الأذن الوسطى الحاد وتحقق شروط العلاج بالمضاد.',
 'نظام ثلاث مرات يومياً؛ اختر نظاماً واحداً فقط ولا تجمعه مع النظام مرتين يومياً.',
 'جرعة مرجعية للبالغين حسب النشرة؛ يجب مطابقة التشخيص وشدة العدوى والحساسية الجرثومية.',
 'جرعة مرجعية للبالغين حسب النشرة؛ يلزم تقييم الشدة والوظيفة الكلوية.',
 'يُستخدم فقط للاستطباب المحدد وبعد التحقق من ملاءمة المضاد الحيوي ومقاومة الجراثيم.',
 'جرعة اليوم الأول 10 mg/kg؛ ثم 5 mg/kg مرة يومياً في الأيام 2–5 وفق النشرة.',
 'حد أقصى 60 mg/kg خلال 24 ساعة، وبحد أعلى 1000 mg للجرعة و4000 mg يومياً. حديثو الولادة دون شهر خارج هذه القاعدة.',
 'الحد المعتاد الأعلى للبالغين؛ قد يلزم حد أقل في نقص الوزن أو مرض الكبد أو سوء التغذية أو تناول الكحول.',
 'لا يُستخدم بعمر 3–6 أشهر إلا بتقييم مختص، ويُمنع عند التجفاف أو القصور الكلوي أو قرحة/نزف هضمي أو تحسس NSAIDs. لا يُستخدم بجدري الماء.',
 'جرعة OTC للبالغين؛ يُفضّل مع/بعد الطعام. يُمنع أو يحتاج تقييماً عند القرحة والنزف والقصور الكلوي/القلبي/الكبدي والحمل والتحسس من NSAIDs.',
 'أموكسيسيلين/كلافولانات','التهاب الأذن الوسطى المتكرر أو المستمر','التهاب الجيوب الأنفية الجرثومي الحاد','نظام جرعة مرتفعة لالتهاب الجيوب الأنفية الجرثومي الحاد فقط، للأطفال بعمر 3 أشهر إلى 12 سنة ووزن 8–40 كغ، عند تحقق شروط اختيار هذا النظام. يجب استخدام معلق 600 mg/42.9 mg لكل 5 mL تحديداً. الجرعة محسوبة على مكوّن الأموكسيسيلين، ويجب احتساب الكلافولانات أيضاً. لم تُحدد مدة علاج هنا؛ اتبع البروتوكول السريري المعتمد ولا تستنتج المدة من الحاسبة.','تركيز الأموكسيسيلين (mg / 5 mL)','عيار الأموكسيسيلين في القرص (mg)','عيار الكلافولانات في القرص (mg)','عدوى خفيفة إلى متوسطة','عدوى شديدة أو عدوى الجهاز التنفسي','عيار الكلافولانات في القرص غير صالح أو مفقود.','عيار القرص لا يطابق التركيبة الموثقة للمادتين؛ أوقف الحساب.','جرعة مرجعية للبالغين أو المرضى بوزن 40 كغ فأكثر، وفق نوع العدوى والنشرة. يجب مطابقة عيار المادتين في القرص معاً؛ لا تستبدل تراكيز الأقراص بعضها ببعض. يُفضّل تناول الجرعة في بداية الوجبة. لا تحدد هذه القاعدة مدة العلاج؛ اتبع التشخيص والبروتوكول المحلي.','تركيز الكلافولانات (mg / 5 mL)','الكلافولانات في الجرعة الواحدة','سابق يرقان ركودي أو خلل كبدي مرتبط بأموكسيسيلين/كلافولانات','يُمنع أموكسيسيلين/كلافولانات عند وجود تاريخ يرقان ركودي أو خلل كبدي مرتبط به.','هذه القاعدة موثقة للمعلق الفموي المحدد فقط؛ لا تستخدم شكلًا دوائياً آخر.','أدخل تركيز المادتين الفعالتين معاً بوحدة mg لكل 5 mL.','التركيز المدخل لا يطابق المعلق الموثق 600 mg/42.9 mg لكل 5 mL؛ أوقف الحساب.','تعرض الكلافولانات تجاوز الحد المرجعي لهذه القاعدة؛ أوقف الحساب وراجع التركيز.','سيفيكسيم','التهاب البلعوم/اللوزتين العقدي','يُستخدم فقط عند ثبوت أو ترجيح عدوى جرثومية حساسة. تنص النشرة على علاج Streptococcus pyogenes لمدة لا تقل عن 10 أيام. يلزم تعديل الجرعة حسب الوظيفة الكلوية؛ ويُمنع عند الحساسية للسيفالوسبورينات.',
 '500 mg في اليوم الأول، ثم 250 mg مرة يومياً من اليوم الثاني حتى الخامس.',
 '500 mg مرة واحدة يومياً لمدة 3 أيام.'
 ];
 for(const language of ['en','fr','tr','ro','ru']){
  for(const key of keys)assert.notEqual(clinicalText(key,language),key,language+' missing: '+key);
 }
});
