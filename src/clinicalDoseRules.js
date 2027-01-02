export const CLINICAL_DOSE_RULES = [
 {
  id:"amoxicillin-aom-ped-bid",drugId:"amoxicillin",category:"antibiotic",nameAr:"أموكسيسيلين",nameEn:"Amoxicillin",
  population:"pediatric",indicationId:"acute-otitis-media",indicationAr:"التهاب الأذن الوسطى الحاد",indicationEn:"Acute otitis media",
  minAgeMonths:3,maxAgeMonths:215,maxWeightKg:40,mode:"mgkgday",doseMin:75,doseMax:90,dosesPerDay:2,intervalHours:12,
  maxDoseMg:2000,maxDailyDoseMg:4000,durationDays:null,
  noteAr:"نظام مرتين يومياً؛ لا يُستخدم إلا عند تشخيص التهاب الأذن الوسطى الحاد وتحقق شروط العلاج بالمضاد.",
  noteEn:"Twice-daily regimen; use only for diagnosed acute otitis media when antibiotic treatment is indicated.",
  source:{title:"Canadian Paediatric Society – Acute otitis media",url:"https://cps.ca/en/documents/position/acute-otitis-media",accessed:"2026-12-21"},secondarySource:{title:"American Academy of Pediatrics – Initial antibiotic dosage table",url:"https://eqipp.aap.org/File%20Library/Courses/Antibiotics/InitialAntibioticManagementDosageAndCourseTable.pdf"}
 },
 {
  id:"amoxicillin-aom-ped-tid",drugId:"amoxicillin",category:"antibiotic",nameAr:"أموكسيسيلين",nameEn:"Amoxicillin",
  population:"pediatric",indicationId:"acute-otitis-media",indicationAr:"التهاب الأذن الوسطى الحاد",indicationEn:"Acute otitis media",
  minAgeMonths:3,maxAgeMonths:215,maxWeightKg:40,mode:"mgkgday",doseMin:45,doseMax:60,dosesPerDay:3,intervalHours:8,
  maxDoseMg:2000,maxDailyDoseMg:4000,durationDays:null,
  noteAr:"نظام ثلاث مرات يومياً؛ اختر نظاماً واحداً فقط ولا تجمعه مع النظام مرتين يومياً.",
  noteEn:"Three-times-daily regimen; select one regimen only and do not combine with the twice-daily regimen.",
  source:{title:"Canadian Paediatric Society – Acute otitis media",url:"https://cps.ca/en/documents/position/acute-otitis-media",accessed:"2026-12-21"},secondarySource:{title:"American Academy of Pediatrics – Initial antibiotic dosage table",url:"https://eqipp.aap.org/File%20Library/Courses/Antibiotics/InitialAntibioticManagementDosageAndCourseTable.pdf"}
 },
 {
  id:"amoxicillin-adult-ent-standard",drugId:"amoxicillin",category:"antibiotic",nameAr:"أموكسيسيلين",nameEn:"Amoxicillin",
  population:"adult",indicationId:"ent-mild-moderate",indicationAr:"عدوى الأنف والأذن والحنجرة الخفيفة إلى المتوسطة",indicationEn:"Mild-to-moderate ENT infection",
  minAgeMonths:216,mode:"fixed",doseMin:500,doseMax:500,dosesPerDay:2,intervalHours:12,maxDoseMg:875,maxDailyDoseMg:1750,
  noteAr:"جرعة مرجعية للبالغين حسب النشرة؛ يجب مطابقة التشخيص وشدة العدوى والحساسية الجرثومية.",
  noteEn:"Adult label regimen; confirm diagnosis, infection severity and organism susceptibility.",
  source:{title:"DailyMed – Amoxicillin prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ad804b34-169c-44bf-a469-f1149433d96b",accessed:"2026-12-21"}
 },
 {
  id:"amoxicillin-adult-ent-severe",drugId:"amoxicillin",category:"antibiotic",nameAr:"أموكسيسيلين",nameEn:"Amoxicillin",
  population:"adult",indicationId:"ent-severe",indicationAr:"عدوى الأنف والأذن والحنجرة الشديدة",indicationEn:"Severe ENT infection",
  minAgeMonths:216,mode:"fixed",doseMin:875,doseMax:875,dosesPerDay:2,intervalHours:12,maxDoseMg:875,maxDailyDoseMg:1750,
  noteAr:"جرعة مرجعية للبالغين حسب النشرة؛ يلزم تقييم الشدة والوظيفة الكلوية.",
  noteEn:"Adult label regimen; assess severity and renal function.",
  source:{title:"DailyMed – Amoxicillin prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ad804b34-169c-44bf-a469-f1149433d96b",accessed:"2026-12-21"}
 },
 ...[
  {id:"aom",ar:"التهاب الأذن الوسطى الحاد",en:"Acute otitis media",min:6,mode:"mgkgdose",doseMin:30,doseMax:30,dosesPerDay:1,intervalHours:24,maxDoseMg:1500,maxDailyDoseMg:1500,durationDays:1},
  {id:"sinusitis",ar:"التهاب الجيوب الأنفية الجرثومي الحاد",en:"Acute bacterial sinusitis",min:6,mode:"mgkgdose",doseMin:10,doseMax:10,dosesPerDay:1,intervalHours:24,maxDoseMg:500,maxDailyDoseMg:500,durationDays:3},
  {id:"cap",ar:"ذات الرئة المكتسبة من المجتمع",en:"Community-acquired pneumonia",min:6,mode:"mgkgdose",doseMin:10,doseMax:10,dosesPerDay:1,intervalHours:24,maxDoseMg:500,maxDailyDoseMg:500,durationDays:5,phases:[{days:"1",mode:"mgkgdose",dose:10,maxDoseMg:500},{days:"2–5",mode:"mgkgdose",dose:5,maxDoseMg:250}],noteAr:"جرعة اليوم الأول 10 mg/kg؛ ثم 5 mg/kg مرة يومياً في الأيام 2–5 وفق النشرة.",noteEn:"10 mg/kg on day 1, then 5 mg/kg once daily on days 2–5 per label."},
  {id:"pharyngitis",ar:"التهاب البلعوم/اللوزتين",en:"Pharyngitis/tonsillitis",min:6,mode:"mgkgdose",doseMin:12,doseMax:12,dosesPerDay:1,intervalHours:24,maxDoseMg:500,maxDailyDoseMg:500,durationDays:5}
 ].map(x=>({
  id:"azithromycin-"+x.id+"-ped",drugId:"azithromycin",category:"antibiotic",nameAr:"أزيثروميسين",nameEn:"Azithromycin",
  population:"pediatric",indicationId:x.id,indicationAr:x.ar,indicationEn:x.en,minAgeMonths:x.min,maxAgeMonths:215,mode:x.mode,
  doseMin:x.doseMin,doseMax:x.doseMax,dosesPerDay:x.dosesPerDay,intervalHours:x.intervalHours,maxDoseMg:x.maxDoseMg,maxDailyDoseMg:x.maxDailyDoseMg,durationDays:x.durationDays,phases:x.phases,
  noteAr:x.noteAr||"يُستخدم فقط للاستطباب المحدد وبعد التحقق من ملاءمة المضاد الحيوي ومقاومة الجراثيم.",
  noteEn:x.noteEn||"Use only for the specified indication after confirming antibiotic appropriateness and local resistance.",
  source:{title:"DailyMed – Azithromycin prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=db52b91e-79f7-4cc1-9564-f2eee8e31c45",accessed:"2026-12-21"}
 })),
 ...[
  {id:"cap",ar:"ذات الرئة المكتسبة من المجتمع",en:"Community-acquired pneumonia",dose:500,days:5,noteAr:"500 mg في اليوم الأول، ثم 250 mg مرة يومياً من اليوم الثاني حتى الخامس.",note:"500 mg on day 1, then 250 mg once daily on days 2–5.",phases:[{days:"1",dose:500},{days:"2–5",dose:250}]},
  {id:"skin",ar:"عدوى الجلد والأنسجة الرخوة غير المعقدة",en:"Uncomplicated skin/skin structure infection",dose:500,days:5,noteAr:"500 mg في اليوم الأول، ثم 250 mg مرة يومياً من اليوم الثاني حتى الخامس.",note:"500 mg on day 1, then 250 mg once daily on days 2–5.",phases:[{days:"1",dose:500},{days:"2–5",dose:250}]},
  {id:"sinusitis",ar:"التهاب الجيوب الأنفية الجرثومي الحاد",en:"Acute bacterial sinusitis",dose:500,days:3,noteAr:"500 mg مرة واحدة يومياً لمدة 3 أيام.",note:"500 mg once daily for 3 days."}
 ].map(x=>({id:"azithromycin-"+x.id+"-adult",drugId:"azithromycin",category:"antibiotic",nameAr:"أزيثروميسين",nameEn:"Azithromycin",population:"adult",indicationId:x.id,indicationAr:x.ar,indicationEn:x.en,minAgeMonths:216,mode:"fixed",doseMin:x.dose,doseMax:x.dose,dosesPerDay:1,intervalHours:24,maxDoseMg:500,maxDailyDoseMg:500,durationDays:x.days,phases:x.phases?.map(p=>({...p,mode:"fixed",maxDoseMg:p.dose})),noteAr:x.noteAr,noteEn:x.note,source:{title:"DailyMed – Azithromycin prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=db52b91e-79f7-4cc1-9564-f2eee8e31c45",accessed:"2026-12-21"}})),
 {
  id:"amoxicillin-clavulanate-aom-high-dose-ped",drugId:"amoxicillin-clavulanate",category:"antibiotic",nameAr:"أموكسيسيلين/كلافولانات",nameEn:"Amoxicillin / Clavulanate",population:"pediatric",
  indicationId:"aom-recurrent-persistent",indicationAr:"التهاب الأذن الوسطى المتكرر أو المستمر",indicationEn:"Recurrent or persistent acute otitis media",minAgeMonths:3,maxAgeMonths:144,minWeightKg:8,maxWeightKg:40.000001,
  mode:"mgkgday",doseMin:90,doseMax:90,dosesPerDay:2,intervalHours:12,maxDoseMg:1800,maxDailyDoseMg:3600,maxDailyClavulanateMgPerKg:6.435,durationDays:10,
  requiredFormulation:"liquid",requiresDualConcentration:true,expectedAmoxicillinMgPer5ml:600,expectedClavulanateMgPer5ml:42.9,
  noteAr:"نظام جرعة مرتفعة مخصص لالتهاب الأذن الوسطى الحاد المتكرر أو المستمر فقط، للأطفال بعمر 3 أشهر إلى 12 سنة ووزن 8–40 كغ. يجب استخدام معلق 600 mg/42.9 mg لكل 5 mL تحديداً؛ لا تستبدله بتركيز آخر ولا تعتمد تركيز الأموكسيسيلين وحده. الجرعة محسوبة على مكوّن الأموكسيسيلين، ويجب احتساب الكلافولانات أيضاً.",
  noteEn:"High-dose regimen only for recurrent or persistent acute otitis media in children aged 3 months to 12 years weighing 8–40 kg. Use specifically the 600 mg/42.9 mg per 5 mL suspension; do not substitute another ratio or rely on amoxicillin concentration alone. Dose is based on the amoxicillin component; clavulanate exposure must also be checked.",
  source:{title:"DailyMed – Amoxicillin and Clavulanate Potassium for Oral Suspension, prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5200ae31-8a79-45f9-84fc-98f8448483a7",accessed:"2026-12-22"}
 },
 {
  id:"amoxicillin-clavulanate-sinusitis-high-dose-ped",drugId:"amoxicillin-clavulanate",category:"antibiotic",nameAr:"أموكسيسيلين/كلافولانات",nameEn:"Amoxicillin / Clavulanate",population:"pediatric",
  indicationId:"acute-bacterial-sinusitis",indicationAr:"التهاب الجيوب الأنفية الجرثومي الحاد",indicationEn:"Acute bacterial sinusitis",minAgeMonths:3,maxAgeMonths:144,minWeightKg:8,maxWeightKg:40.000001,
  mode:"mgkgday",doseMin:90,doseMax:90,dosesPerDay:2,intervalHours:12,maxDoseMg:1800,maxDailyDoseMg:3600,maxDailyClavulanateMgPerKg:6.435,durationDays:null,
  requiredFormulation:"liquid",requiresDualConcentration:true,expectedAmoxicillinMgPer5ml:600,expectedClavulanateMgPer5ml:42.9,
  noteAr:"نظام جرعة مرتفعة لالتهاب الجيوب الأنفية الجرثومي الحاد فقط، للأطفال بعمر 3 أشهر إلى 12 سنة ووزن 8–40 كغ، عند تحقق شروط اختيار هذا النظام. يجب استخدام معلق 600 mg/42.9 mg لكل 5 mL تحديداً. الجرعة محسوبة على مكوّن الأموكسيسيلين، ويجب احتساب الكلافولانات أيضاً. لم تُحدد مدة علاج هنا؛ اتبع البروتوكول السريري المعتمد ولا تستنتج المدة من الحاسبة.",
  noteEn:"High-dose regimen only for acute bacterial sinusitis in children aged 3 months to 12 years weighing 8–40 kg when this regimen is clinically appropriate. Use specifically the 600 mg/42.9 mg per 5 mL suspension. Dose is based on amoxicillin; clavulanate exposure must also be checked. Duration is not specified here; follow the applicable clinical protocol rather than inferring duration from this calculator.",
  source:{title:"DailyMed – Amoxicillin and Clavulanate Potassium for Oral Suspension, prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5200ae31-8a79-45f9-84fc-98f8448483a7",accessed:"2026-12-22"}
 },
 {
  id:"cefixime-strep-pharyngitis-ped",drugId:"cefixime",category:"antibiotic",nameAr:"سيفيكسيم",nameEn:"Cefixime",
  population:"pediatric",indicationId:"strep-pharyngitis",indicationAr:"التهاب البلعوم/اللوزتين العقدي",indicationEn:"Streptococcal pharyngitis / tonsillitis",
  minAgeMonths:6,maxAgeMonths:144,minWeightKg:5,maxWeightKg:45.001,mode:"mgkgday",doseMin:8,doseMax:8,dosesPerDay:1,intervalHours:24,
  maxDoseMg:400,maxDailyDoseMg:400,durationDays:10,
  noteAr:"يُستخدم فقط عند ثبوت أو ترجيح عدوى جرثومية حساسة. تنص النشرة على علاج Streptococcus pyogenes لمدة لا تقل عن 10 أيام. يلزم تعديل الجرعة حسب الوظيفة الكلوية؛ ويُمنع عند الحساسية للسيفالوسبورينات.",
  noteEn:"Use only for confirmed or strongly suspected susceptible bacterial infection. The label requires at least 10 days for Streptococcus pyogenes. Adjust or avoid according to renal function; allergy to cephalosporins is a contraindication.",
  source:{title:"DailyMed – Cefixime for oral suspension, prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=068e6edd-a5fe-40d8-8dcf-ac82b78dced4",accessed:"2026-12-22"}
 },
 {
  id:"cefixime-strep-pharyngitis-adult",drugId:"cefixime",category:"antibiotic",nameAr:"سيفيكسيم",nameEn:"Cefixime",
  population:"adult",indicationId:"strep-pharyngitis",indicationAr:"التهاب البلعوم/اللوزتين العقدي",indicationEn:"Streptococcal pharyngitis / tonsillitis",
  minAgeMonths:0,mode:"fixed",doseMin:400,doseMax:400,dosesPerDay:1,intervalHours:24,maxDoseMg:400,maxDailyDoseMg:400,durationDays:10,
  noteAr:"يُستخدم فقط عند ثبوت أو ترجيح عدوى جرثومية حساسة. تنص النشرة على علاج Streptococcus pyogenes لمدة لا تقل عن 10 أيام. يلزم تعديل الجرعة حسب الوظيفة الكلوية؛ ويُمنع عند الحساسية للسيفالوسبورينات.",
  noteEn:"Use only for confirmed or strongly suspected susceptible bacterial infection. The label requires at least 10 days for Streptococcus pyogenes. Adjust or avoid according to renal function; allergy to cephalosporins is a contraindication.",
  source:{title:"DailyMed – Cefixime capsules, prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3194433c-c04e-442b-9668-fbeb0a15bac7",accessed:"2026-12-22"}
 },
 {
  id:"amoxicillin-clavulanate-adult-mild-500-125-q12",drugId:"amoxicillin-clavulanate",category:"antibiotic",nameAr:"أموكسيسيلين/كلافولانات",nameEn:"Amoxicillin / Clavulanate",population:"adult",
  indicationId:"adult-mild-moderate-infection",indicationAr:"عدوى خفيفة إلى متوسطة",indicationEn:"Mild-to-moderate infection",minAgeMonths:0,minWeightKg:40,
  mode:"fixed",doseMin:500,doseMax:500,dosesPerDay:2,intervalHours:12,maxDoseMg:500,maxDailyDoseMg:1000,durationDays:null,
  requiredFormulation:"tablet",requiresDualConcentration:true,expectedAmoxicillinMgPerTablet:500,expectedClavulanateMgPerTablet:125,
  noteAr:"جرعة مرجعية للبالغين أو المرضى بوزن 40 كغ فأكثر، وفق نوع العدوى والنشرة. يجب مطابقة عيار المادتين في القرص معاً؛ لا تستبدل تراكيز الأقراص بعضها ببعض. يُفضّل تناول الجرعة في بداية الوجبة. لا تحدد هذه القاعدة مدة العلاج؛ اتبع التشخيص والبروتوكول المحلي.",
  noteEn:"Reference regimen for adults or patients weighing at least 40 kg, selected by infection severity and label. Verify both tablet components; tablet strengths are not freely interchangeable. Administer at the start of a meal. Duration is not specified; follow the diagnosis and local protocol.",
  source:{title:"DailyMed – Amoxicillin and Clavulanate Potassium Tablets, prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a1d6bf78-4bb7-469e-ba39-318e14aaee29",accessed:"2026-12-22"}
 },
 {
  id:"amoxicillin-clavulanate-adult-mild-250-125-q8",drugId:"amoxicillin-clavulanate",category:"antibiotic",nameAr:"أموكسيسيلين/كلافولانات",nameEn:"Amoxicillin / Clavulanate",population:"adult",
  indicationId:"adult-mild-moderate-infection",indicationAr:"عدوى خفيفة إلى متوسطة",indicationEn:"Mild-to-moderate infection",minAgeMonths:0,minWeightKg:40,
  mode:"fixed",doseMin:250,doseMax:250,dosesPerDay:3,intervalHours:8,maxDoseMg:250,maxDailyDoseMg:750,durationDays:null,
  requiredFormulation:"tablet",requiresDualConcentration:true,expectedAmoxicillinMgPerTablet:250,expectedClavulanateMgPerTablet:125,
  noteAr:"جرعة مرجعية للبالغين أو المرضى بوزن 40 كغ فأكثر، وفق نوع العدوى والنشرة. يجب مطابقة عيار المادتين في القرص معاً؛ لا تستبدل تراكيز الأقراص بعضها ببعض. يُفضّل تناول الجرعة في بداية الوجبة. لا تحدد هذه القاعدة مدة العلاج؛ اتبع التشخيص والبروتوكول المحلي.",
  noteEn:"Reference regimen for adults or patients weighing at least 40 kg, selected by infection severity and label. Verify both tablet components; tablet strengths are not freely interchangeable. Administer at the start of a meal. Duration is not specified; follow the diagnosis and local protocol.",
  source:{title:"DailyMed – Amoxicillin and Clavulanate Potassium Tablets, prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a1d6bf78-4bb7-469e-ba39-318e14aaee29",accessed:"2026-12-22"}
 },
 {
  id:"amoxicillin-clavulanate-adult-severe-875-125-q12",drugId:"amoxicillin-clavulanate",category:"antibiotic",nameAr:"أموكسيسيلين/كلافولانات",nameEn:"Amoxicillin / Clavulanate",population:"adult",
  indicationId:"adult-severe-respiratory-infection",indicationAr:"عدوى شديدة أو عدوى الجهاز التنفسي",indicationEn:"Severe infection or respiratory tract infection",minAgeMonths:0,minWeightKg:40,
  mode:"fixed",doseMin:875,doseMax:875,dosesPerDay:2,intervalHours:12,maxDoseMg:875,maxDailyDoseMg:1750,durationDays:null,
  requiredFormulation:"tablet",requiresDualConcentration:true,expectedAmoxicillinMgPerTablet:875,expectedClavulanateMgPerTablet:125,
  noteAr:"جرعة مرجعية للبالغين أو المرضى بوزن 40 كغ فأكثر، وفق نوع العدوى والنشرة. يجب مطابقة عيار المادتين في القرص معاً؛ لا تستبدل تراكيز الأقراص بعضها ببعض. يُفضّل تناول الجرعة في بداية الوجبة. لا تحدد هذه القاعدة مدة العلاج؛ اتبع التشخيص والبروتوكول المحلي.",
  noteEn:"Reference regimen for adults or patients weighing at least 40 kg, selected by infection severity and label. Verify both tablet components; tablet strengths are not freely interchangeable. Administer at the start of a meal. Duration is not specified; follow the diagnosis and local protocol.",
  source:{title:"DailyMed – Amoxicillin and Clavulanate Potassium Tablets, prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a1d6bf78-4bb7-469e-ba39-318e14aaee29",accessed:"2026-12-22"}
 },
 {
  id:"amoxicillin-clavulanate-adult-severe-500-125-q8",drugId:"amoxicillin-clavulanate",category:"antibiotic",nameAr:"أموكسيسيلين/كلافولانات",nameEn:"Amoxicillin / Clavulanate",population:"adult",
  indicationId:"adult-severe-respiratory-infection",indicationAr:"عدوى شديدة أو عدوى الجهاز التنفسي",indicationEn:"Severe infection or respiratory tract infection",minAgeMonths:0,minWeightKg:40,
  mode:"fixed",doseMin:500,doseMax:500,dosesPerDay:3,intervalHours:8,maxDoseMg:500,maxDailyDoseMg:1500,durationDays:null,
  requiredFormulation:"tablet",requiresDualConcentration:true,expectedAmoxicillinMgPerTablet:500,expectedClavulanateMgPerTablet:125,
  noteAr:"جرعة مرجعية للبالغين أو المرضى بوزن 40 كغ فأكثر، وفق نوع العدوى والنشرة. يجب مطابقة عيار المادتين في القرص معاً؛ لا تستبدل تراكيز الأقراص بعضها ببعض. يُفضّل تناول الجرعة في بداية الوجبة. لا تحدد هذه القاعدة مدة العلاج؛ اتبع التشخيص والبروتوكول المحلي.",
  noteEn:"Reference regimen for adults or patients weighing at least 40 kg, selected by infection severity and label. Verify both tablet components; tablet strengths are not freely interchangeable. Administer at the start of a meal. Duration is not specified; follow the diagnosis and local protocol.",
  source:{title:"DailyMed – Amoxicillin and Clavulanate Potassium Tablets, prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a1d6bf78-4bb7-469e-ba39-318e14aaee29",accessed:"2026-12-22"}
 },
 {
  id:"paracetamol-pediatric-oral",drugId:"paracetamol",category:"antipyretic",nameAr:"باراسيتامول",nameEn:"Paracetamol / Acetaminophen",
  population:"pediatric",indicationId:"fever-pain",indicationAr:"الحمى أو الألم الخفيف إلى المتوسط",indicationEn:"Fever or mild-to-moderate pain",
  minAgeMonths:1,maxAgeMonths:215,mode:"mgkgdose",doseMin:10,doseMax:15,dosesPerDay:4,intervalHours:4,intervalMinimumOnly:true,intervalMaxHours:6,maxDoseMg:1000,maxDailyDoseMgPerKg:60,maxDailyDoseMg:4000,
  noteAr:"حد أقصى 60 mg/kg خلال 24 ساعة، وبحد أعلى 1000 mg للجرعة و4000 mg يومياً. حديثو الولادة دون شهر خارج هذه القاعدة.",
  noteEn:"Maximum 60 mg/kg in 24 hours, capped at 1000 mg per dose and 4000 mg/day. Neonates under 1 month are outside this rule.",
  source:{title:"Kinderformularium – Paracetamol",url:"https://kinderformularium.nl/geneesmiddel/21/paracetamol/",accessed:"2026-12-21"},secondarySource:{title:"MSF Medical Guidelines – Paracetamol (oral), updated October 2024",url:"https://medicalguidelines.msf.org/en/viewport/EssDr/english/paracetamol-acetaminophen-oral-16684400.html",accessed:"2026-12-29"}
 },
 {
  id:"paracetamol-adult-oral",drugId:"paracetamol",category:"antipyretic",nameAr:"باراسيتامول",nameEn:"Paracetamol / Acetaminophen",
  population:"adult",indicationId:"fever-pain",indicationAr:"الحمى أو الألم",indicationEn:"Fever or pain",minAgeMonths:216,minWeightKg:50,
  mode:"fixed",doseMin:500,doseMax:1000,dosesPerDay:4,intervalHours:4,intervalMinimumOnly:true,maxDoseMg:1000,maxDailyDoseMg:4000,
  noteAr:"الحد المعتاد الأعلى للبالغين؛ قد يلزم حد أقل في نقص الوزن أو مرض الكبد أو سوء التغذية أو تناول الكحول.",
  noteEn:"Usual adult upper limit; a lower limit may be needed with low body weight, liver disease, malnutrition or alcohol use.",
  source:{title:"NHS – Paracetamol for adults",url:"https://www.nhs.uk/medicines/paracetamol-for-adults/",accessed:"2026-12-21"}
 },
 {
  id:"ibuprofen-pediatric-oral",drugId:"ibuprofen",category:"antipyretic",nameAr:"إيبوبروفين",nameEn:"Ibuprofen",
  population:"pediatric",indicationId:"fever-pain",indicationAr:"الحمى أو الألم",indicationEn:"Fever or pain",
  minAgeMonths:3,maxAgeMonths:215,minWeightKg:5,mode:"mgkgdose",doseMin:5,doseMax:10,dosesPerDay:3,intervalHours:6,intervalMaxHours:8,maxDoseMg:400,maxDailyDoseMgPerKg:30,maxDailyDoseMg:1200,
  noteAr:"لا يُستخدم بعمر 3–6 أشهر إلا بتقييم مختص، ويُمنع عند التجفاف أو القصور الكلوي أو قرحة/نزف هضمي أو تحسس NSAIDs. لا يُستخدم بجدري الماء.",
  noteEn:"Use at 3–6 months only with professional assessment. Avoid with dehydration, renal impairment, GI ulcer/bleeding, NSAID allergy or chickenpox.",
  source:{title:"IWK Health – Pediatric ibuprofen dosing guidelines",url:"https://www.dir.iwk.nshealth.ca/Home/DDGDetails/1a660526-aa83-e911-80f2-005056b200d2?PatientPopulation=Ped",accessed:"2026-12-21"},secondarySource:{title:"MSF Medical Guidelines – Ibuprofen (oral)",url:"https://medicalguidelines.msf.org/en/viewport/EssDr/english/ibuprofen-oral-16683877.html",accessed:"2026-12-29"}
 },
 {
  id:"ibuprofen-adult-oral",drugId:"ibuprofen",category:"antipyretic",nameAr:"إيبوبروفين",nameEn:"Ibuprofen",
  population:"adult",indicationId:"fever-pain",indicationAr:"الحمى أو الألم",indicationEn:"Fever or pain",
  minAgeMonths:216,minWeightKg:40,mode:"fixed",doseMin:200,doseMax:400,dosesPerDay:3,intervalHours:4,intervalMinimumOnly:true,maxDoseMg:400,maxDailyDoseMg:1200,
  noteAr:"جرعة OTC للبالغين؛ يُفضّل مع/بعد الطعام. يُمنع أو يحتاج تقييماً عند القرحة والنزف والقصور الكلوي/القلبي/الكبدي والحمل والتحسس من NSAIDs.",
  noteEn:"OTC adult regimen; take with/after food. Avoid or assess carefully with ulcer/bleeding, renal/cardiac/hepatic disease, pregnancy or NSAID allergy.",
  source:{title:"NHS – Ibuprofen for adults",url:"https://www.nhs.uk/medicines/ibuprofen-for-adults/",accessed:"2026-12-21"},secondarySource:{title:"MSF Medical Guidelines – Ibuprofen (oral)",url:"https://medicalguidelines.msf.org/en/viewport/EssDr/english/ibuprofen-oral-16683877.html",accessed:"2026-12-29"}
 }
];

export const CLINICAL_DRUGS = [
 {id:"amoxicillin",category:"antibiotic",nameAr:"أموكسيسيلين",nameEn:"Amoxicillin",ingredients:["amoxicillin"]},
 {id:"amoxicillin-clavulanate",category:"antibiotic",nameAr:"أموكسيسيلين/كلافولانات",nameEn:"Amoxicillin / Clavulanate",ingredients:["amoxicillin","clavulanate"]},
 {id:"azithromycin",category:"antibiotic",nameAr:"أزيثروميسين",nameEn:"Azithromycin",ingredients:["azithromycin"]},
 {id:"cefixime",category:"antibiotic",nameAr:"سيفيكسيم",nameEn:"Cefixime",ingredients:["cefixime"]},
 {id:"paracetamol",category:"antipyretic",nameAr:"باراسيتامول",nameEn:"Paracetamol / Acetaminophen",ingredients:["paracetamol","acetaminophen"]},
 {id:"ibuprofen",category:"antipyretic",nameAr:"إيبوبروفين",nameEn:"Ibuprofen",ingredients:["ibuprofen"]}
];
