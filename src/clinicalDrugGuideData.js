export const CLINICAL_DRUG_PROFILES = [
 {id:"amoxicillin",category:"antibiotic",nameAr:"أموكسيسيلين",nameEn:"Amoxicillin",generic:"Amoxicillin",aliases:["Amoxil","Moxatag","أموكسيل","موكساتاغ"],ingredients:["Amoxicillin"],classAr:"مضاد حيوي من زمرة البنسلينات",classEn:"Aminopenicillin antibacterial",mechanismAr:"يرتبط ببروتينات ربط البنسلين ويثبط تصنيع جدار الخلية الجرثومية، ما يؤدي إلى قتل الجراثيم الحساسة. يرتبط الدواء بمواقع PBPs ويوقف خطوة الترانسبيبتيداز المسؤولة عن تشابك الببتيدوغليكان؛ فيتراكم جدار غير مكتمل ويفقد صلابته ويصبح عرضة للتحلل أثناء نمو الجرثوم. تتحدد الفعالية بحسب ألفة PBPs ونفاذ الدواء ومقاومة بيتالاكتاماز، كما أن التأثير القاتل يعتمد على مدة بقاء التركيز الحر فوق MIC.",mechanismEn:"Binds penicillin-binding proteins and inhibits bacterial cell-wall synthesis, leading to death of susceptible bacteria. The drug binds PBPs and blocks transpeptidation that cross-links peptidoglycan; incomplete wall material accumulates, wall strength falls and growing bacteria become vulnerable to lysis. Activity depends on PBP affinity, penetration and beta-lactamase resistance, and killing is related to the time free concentrations remain above MIC.",indicationsAr:["التهابات الأذن والأنف والحنجرة الجرثومية الحساسة","بعض التهابات الجهاز التنفسي السفلي","التهابات المسالك البولية المحددة بالزرع والحساسية","استطبابات أخرى حسب النشرة والحساسية الجرثومية"],indicationsEn:["Susceptible ear, nose and throat infections","Selected lower respiratory tract infections","Urinary tract infections when supported by susceptibility","Other label-specific susceptible bacterial infections"],contraindicationsAr:["تحسس شديد سابق للأموكسيسيلين أو البنسلينات أو بيتالاكتام ذات الصلة."],contraindicationsEn:["Previous serious hypersensitivity to amoxicillin, penicillins or related beta-lactams."],adverseAr:["إسهال أو غثيان أو قيء","طفح جلدي أو شرى","نادرًا: تأق أو تفاعلات جلدية شديدة أو إسهال مرتبط بالمطثية العسيرة"],adverseEn:["Diarrhea, nausea or vomiting","Skin rash or urticaria","Rare but serious: anaphylaxis, severe cutaneous reactions or C. difficile-associated diarrhea"],counselingAr:["اسأل عن حساسية البنسلين والسيفالوسبورينات قبل الصرف.","لا يُستخدم للعدوى الفيروسية أو دون اشتباه جرثومي مبرر.","أكمل المدة الموصوفة ولا تضاعف الجرعة المنسية.","راجع الطبيب عند طفح شديد أو صعوبة تنفس أو إسهال شديد/مستمر."],counselingEn:["Check history of penicillin and cephalosporin allergy before dispensing.","Not for viral infections or unsupported empirical use.","Follow the prescribed course; do not double a missed dose.","Seek urgent review for severe rash, breathing difficulty or severe/persistent diarrhea."],doseNoteAr:"الجرعة تتغير بحسب الاستطباب والعمر والوزن ووظيفة الكلى والحساسية الجرثومية. استخدم حاسبة الجرعات للقواعد المتاحة، وراجع النشرة المحلية للمستحضر.",doseNoteEn:"Dose depends on indication, age, weight, renal function and susceptibility. Use the dose calculator only for supported rules and verify the local product label.",sources:[{title:"DailyMed – Amoxicillin capsules (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=61a9829b-4792-4caa-b75a-b84812f28d4a"}],review:"2026-12-23"},
 {id:"amoxicillin-clavulanate",category:"antibiotic",nameAr:"أموكسيسيلين/كلافولانات",nameEn:"Amoxicillin / Clavulanate",generic:"Amoxicillin + Clavulanic acid",aliases:["Augmentin","Co-amoxiclav","أوغمنتين","كو-أموكسيكلاف"],ingredients:["Amoxicillin","Clavulanic acid"],classAr:"بنسلين مع مثبط بيتالاكتاماز",classEn:"Penicillin plus beta-lactamase inhibitor",mechanismAr:"الأموكسيسيلين يثبط بناء جدار الخلية. الكلافولانات يثبط بعض إنزيمات بيتالاكتاماز ويحمي الأموكسيسيلين من تعطيلها؛ لا يوسع التغطية ضد كل الجراثيم. يستهدف الأموكسيسيلين PBPs ويوقف تشابك الببتيدوغليكان، بينما يعمل الكلافولانات كمثبط آلي لبعض بيتالاكتامازات ويحمي الأموكسيسيلين من التحلل. لا يثبط كل إنزيمات بيتالاكتاماز ولا يتجاوز تغير PBPs أو جميع آليات المقاومة.",mechanismEn:"Amoxicillin inhibits cell-wall synthesis. Clavulanate inhibits certain beta-lactamases and protects amoxicillin from enzymatic degradation; it does not cover every resistant organism. Amoxicillin targets PBPs and blocks peptidoglycan cross-linking, while clavulanate is a mechanism-based inhibitor of selected beta-lactamases that protects amoxicillin from hydrolysis. It does not inhibit every beta-lactamase or overcome altered PBPs and all resistance mechanisms.",indicationsAr:["التهاب الأذن الوسطى الجرثومي الحاد عند تحقق شروط العلاج","التهاب الجيوب الأنفية الجرثومي","بعض التهابات الجهاز التنفسي السفلي والجلد والمسالك البولية بسبب جراثيم حساسة منتجة للبيتالاكتاماز"],indicationsEn:["Acute bacterial otitis media when antibiotic therapy is indicated","Acute bacterial sinusitis","Selected lower respiratory, skin and urinary infections caused by susceptible beta-lactamase-producing organisms"],contraindicationsAr:["تحسس شديد سابق للبنسلين أو بيتالاكتام.","يرقان ركودي أو خلل كبدي سابق مرتبط بأموكسيسيلين/كلافولانات."],contraindicationsEn:["Serious prior hypersensitivity to penicillins or beta-lactams.","Previous cholestatic jaundice or hepatic dysfunction associated with this combination."],adverseAr:["إسهال وبراز رخو","غثيان أو قيء","طفح جلدي أو شرى","قد يحدث خلل كبدي أو التهاب قولون مرتبط بالمطثية العسيرة."],adverseEn:["Diarrhea or loose stools","Nausea or vomiting","Rash or urticaria","Hepatic dysfunction or C. difficile-associated colitis may occur."],counselingAr:["تحقق من عيار المادتين معاً؛ التركيبات ليست قابلة للاستبدال حجماً بحجم.","يفضل تناوله في بداية الوجبة لتقليل اضطراب المعدة.","اسأل عن حساسية بيتالاكتام والتاريخ الكبدي المرتبط بالدواء.","القصور الكلوي الشديد قد يتطلب تعديل الجرعة."],counselingEn:["Verify both component strengths; formulations are not interchangeable milliliter-for-milliliter.","Taking at the start of a meal may improve gastrointestinal tolerability.","Check beta-lactam allergy and previous drug-related hepatic injury.","Severe renal impairment may require dose adjustment."],doseNoteAr:"لا تستبدل المعلق عالي التركيز بتركيز آخر أو قرص بآخر دون إعادة حساب المكوّنين. حاسبة الجرعات تغطي قواعد محددة فقط.",doseNoteEn:"Do not substitute high-strength suspension or tablets with another ratio without recalculating both components. The calculator covers only selected validated regimens.",sources:[{title:"DailyMed – Amoxicillin/Clavulanate tablets (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=52ab3500-d088-4693-acea-9b83c0843f66"}],review:"2026-12-23"},
 {id:"azithromycin",category:"antibiotic",nameAr:"أزيثروميسين",nameEn:"Azithromycin",generic:"Azithromycin",aliases:["Zithromax","Zmax","زيثروماكس","زماكس"],ingredients:["Azithromycin"],classAr:"مضاد حيوي من زمرة الماكروليدات",classEn:"Macrolide antibacterial",mechanismAr:"يرتبط بالوحدة الريبوسومية 50S ويثبط تصنيع البروتين الجرثومي. يؤثر الارتباط بالوحدة الريبوسومية في حركة الريبوسوم واستطالة السلسلة الببتيدية، فيتوقف تصنيع البروتينات اللازمة للنمو والانقسام. تكون النتيجة غالباً تثبيط نمو الجرثوم، وقد تتداخل مواقع الارتباط مع مجموعات دوائية أخرى فتظهر مقاومة متصالبة.",mechanismEn:"Binds the 50S ribosomal subunit and inhibits bacterial protein synthesis. Binding to the ribosomal subunit interferes with ribosomal movement and peptide-chain elongation, stopping synthesis of proteins needed for growth and division. The result is usually bacteriostatic; overlapping binding sites with other classes can produce cross-resistance.",indicationsAr:["بعض التهابات الجهاز التنفسي والجيوب والبلعوم بسبب جراثيم حساسة","بعض التهابات الجلد","استطبابات محددة أخرى حسب النشرة؛ ليس خياراً تلقائياً لكل التهاب"],indicationsEn:["Selected respiratory, sinus and pharyngeal infections caused by susceptible organisms","Selected skin infections","Other specific label indications; not an automatic choice for every infection"],contraindicationsAr:["تحسس للأزيثروميسين أو الماكروليدات/الكيتولايدات.","تاريخ خلل كبدي أو يرقان ركودي مرتبط سابقاً بالأزيثروميسين."],contraindicationsEn:["Hypersensitivity to azithromycin, macrolides or ketolides.","Previous azithromycin-associated cholestatic jaundice or hepatic dysfunction."],adverseAr:["إسهال وغثيان وألم بطني وقيء","قد يسبب إطالة QT واضطراب نظم خطيراً لدى المعرضين","احتمال اضطراب كبدي أو إسهال مرتبط بالمطثية العسيرة"],adverseEn:["Diarrhea, nausea, abdominal pain and vomiting","QT prolongation and serious arrhythmia in susceptible patients","Possible hepatic injury or C. difficile-associated diarrhea"],counselingAr:["راجع الأدوية التي تطيل QT واضطرابات النظم ونقص البوتاسيوم/المغنيسيوم.","لا تستخدمه بديلاً تلقائياً عن أموكسيسيلين؛ راعِ المقاومة والاستطباب.","راجع الطبيب عند خفقان أو إغماء أو يرقان."],counselingEn:["Review QT-prolonging medicines, arrhythmia history and low potassium/magnesium.","Do not use as an automatic substitute for amoxicillin; consider indication and resistance.","Seek review for palpitations, syncope or jaundice."],doseNoteAr:"تختلف الجرعة والمدة حسب الاستطباب؛ بعض الأنظمة تتضمن جرعة تحميل ثم صيانة. لا تعمم نظاماً واحداً على كل العدوى.",doseNoteEn:"Dose and duration vary by indication; some regimens use a loading dose followed by maintenance. Do not generalize one regimen to all infections.",sources:[{title:"DailyMed – Azithromycin tablets (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=90e65b83-32d6-40bc-be5d-19fbec051bdf"}],review:"2026-12-23"},
 {id:"cefixime",category:"antibiotic",nameAr:"سيفيكسيم",nameEn:"Cefixime",generic:"Cefixime",aliases:["Suprax","سوبراكس"],ingredients:["Cefixime"],classAr:"سيفالوسبورين من الجيل الثالث",classEn:"Third-generation cephalosporin",mechanismAr:"يرتبط ببروتينات ربط البنسلين ويثبط بناء جدار الخلية الجرثومية. يرتبط الدواء بمواقع PBPs ويوقف خطوة الترانسبيبتيداز المسؤولة عن تشابك الببتيدوغليكان؛ فيتراكم جدار غير مكتمل ويفقد صلابته ويصبح عرضة للتحلل أثناء نمو الجرثوم. تتحدد الفعالية بحسب ألفة PBPs ونفاذ الدواء ومقاومة بيتالاكتاماز، كما أن التأثير القاتل يعتمد على مدة بقاء التركيز الحر فوق MIC.",mechanismEn:"Binds penicillin-binding proteins and inhibits bacterial cell-wall synthesis. The drug binds PBPs and blocks transpeptidation that cross-links peptidoglycan; incomplete wall material accumulates, wall strength falls and growing bacteria become vulnerable to lysis. Activity depends on PBP affinity, penetration and beta-lactamase resistance, and killing is related to the time free concentrations remain above MIC.",indicationsAr:["التهابات بولية غير معقدة بسبب جراثيم حساسة","التهاب البلعوم واللوزتين عند تحقق شروط العلاج","استطبابات محددة أخرى حسب النشرة والزرع"],indicationsEn:["Uncomplicated urinary tract infections caused by susceptible organisms","Pharyngitis and tonsillitis when treatment is appropriate","Other specific label indications supported by susceptibility"],contraindicationsAr:["تحسس معروف للسيفيكسيم أو السيفالوسبورينات."],contraindicationsEn:["Known hypersensitivity to cefixime or cephalosporins."],adverseAr:["إسهال وبراز رخو","غثيان وألم بطني","طفح أو تفاعلات تحسسية؛ ونادراً تفاعلات شديدة","إسهال مرتبط بالمطثية العسيرة"],adverseEn:["Diarrhea or loose stools","Nausea and abdominal pain","Rash or allergic reactions; rarely severe reactions","C. difficile-associated diarrhea"],counselingAr:["تحقق من حساسية السيفالوسبورينات والبنسلينات.","لا يُستخدم إلا لعدوى جرثومية حساسة أو مرجحة بقوة.","راجع الطبيب عند طفح شديد أو إسهال شديد/مستمر."],counselingEn:["Check cephalosporin and penicillin allergy history.","Use only for proven or strongly suspected susceptible bacterial infection.","Seek review for severe rash or severe/persistent diarrhea."],doseNoteAr:"النشرة المرجعية تذكر جرعات مختلفة حسب العمر والوزن والاستطباب؛ القصور الكلوي قد يتطلب تعديلاً. تحقق من التركيز والشكل.",doseNoteEn:"Label dosing varies by age, weight and indication; renal impairment may require adjustment. Verify the actual formulation and strength.",sources:[{title:"DailyMed – Cefixime capsules (2026)",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6f1df975-f825-4301-87da-d7eba56a6890"}],review:"2026-12-23"},
 {id:"paracetamol",category:"antipyretic",nameAr:"باراسيتامول",nameEn:"Paracetamol / Acetaminophen",generic:"Paracetamol (Acetaminophen)",aliases:["Panadol","Tylenol","بنادول","تايلينول"],ingredients:["Paracetamol","Acetaminophen"],classAr:"مسكن وخافض حرارة",classEn:"Analgesic and antipyretic",mechanismAr:"يعمل مركزياً على مسارات الألم وتنظيم الحرارة؛ آليته الدقيقة متعددة العوامل وغير محسومة بالكامل. يرجح أن يقلل توليد إشارات الألم مركزياً ويؤثر في تنظيم الحرارة الوطائي، مع مساهمة محتملة لمسارات السيروتونين النازلة ومستقلبات مثل AM404. تأثيره المضاد للالتهاب المحيطي ضعيف، والآلية الجزيئية الكاملة غير محسومة ولا تختزل في تثبيط COX المحيطي التقليدي.",mechanismEn:"Acts centrally on pain and temperature-regulation pathways; its precise mechanism is not fully established. It is thought to reduce central pain signalling and influence hypothalamic thermoregulation, with possible contributions from descending serotonergic pathways and metabolites such as AM404. Peripheral anti-inflammatory activity is weak, and the complete molecular mechanism remains unsettled rather than being simple conventional peripheral COX inhibition.",indicationsAr:["تخفيف الألم الخفيف إلى المتوسط","خفض الحرارة"],indicationsEn:["Relief of mild to moderate pain","Fever reduction"],contraindicationsAr:["تحسس معروف للباراسيتامول أو مكونات المستحضر. تجنب الجرعات الزائدة، واطلب تقييماً خاصاً في المرض الكبدي الشديد."],contraindicationsEn:["Known hypersensitivity to paracetamol or product ingredients. Avoid overdose and seek specific review in severe liver disease."],adverseAr:["عادة جيد التحمل بالجرعات الصحيحة","الجرعة الزائدة قد تسبب أذية كبدية شديدة حتى قبل ظهور أعراض واضحة"],adverseEn:["Usually well tolerated at correct doses","Overdose can cause severe liver injury, sometimes before clear symptoms appear"],counselingAr:["تحقق من وجود باراسيتامول في أدوية الزكام والمسكنات المركبة لتجنب تكرار المادة.","استخدم أداة قياس مدرجة للسوائل.","لا تتجاوز الحد اليومي الخاص بالعمر والوزن والحالة الكبدية والنشرة.","اشتباه الجرعة الزائدة يستدعي تقييماً إسعافياً فورياً حتى دون أعراض."],counselingEn:["Check cold and combination products for duplicate acetaminophen.","Use a graduated oral measuring device for liquids.","Do not exceed the age-, weight-, liver-status- and label-specific daily limit.","Suspected overdose requires immediate emergency assessment, even without symptoms."],doseNoteAr:"تختلف الحدود القصوى بين المنتجات والبلدان والفئات العمرية. لا تجمع جرعات مستحضرات متعددة تحتوي المادة نفسها.",doseNoteEn:"Maximum limits differ by product, country and patient group. Do not combine multiple products containing the same ingredient.",sources:[{title:"DailyMed – Acetaminophen 325 mg label (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1622f694-4d63-4c56-8737-fae31f0ecfb7"}],review:"2026-12-23"},
 {id:"ibuprofen",category:"antipyretic",nameAr:"إيبوبروفين",nameEn:"Ibuprofen",generic:"Ibuprofen",aliases:["Brufen","Nurofen","بروفين","نوروفين"],ingredients:["Ibuprofen"],classAr:"مسكن وخافض حرارة ومضاد التهاب غير ستيروئيدي",classEn:"Nonsteroidal anti-inflammatory drug (NSAID)",mechanismAr:"يثبط إنزيمي COX-1 وCOX-2 ويقلل تصنيع البروستاغلاندينات، فيخفف الألم والالتهاب والحرارة. انخفاض البروستاغلاندينات يقلل تحسس مستقبلات الألم ويحد من الوذمة والحمى. لكن تثبيط COX-1 يقلل أيضاً البروستاغلاندينات الواقية للمعدة والداعمة لتروية الكلى، كما يؤثر اختلاف توازن COX-1/COX-2 في الملف القلبي الوعائي لكل دواء.",mechanismEn:"Inhibits COX-1 and COX-2, reducing prostaglandin synthesis and thereby pain, inflammation and fever. Lower prostaglandins reduce nociceptor sensitization, edema and fever. However, COX-1 inhibition also diminishes gastric-protective and renal-perfusion prostaglandins, while each drug's COX-1/COX-2 balance influences its cardiovascular profile.",indicationsAr:["الألم الخفيف إلى المتوسط","الحمى","حالات التهابية محددة وفق النشرة"],indicationsEn:["Mild to moderate pain","Fever","Selected inflammatory conditions according to the product label"],contraindicationsAr:["تحسس شديد سابق للإيبوبروفين أو الأسبرين/NSAIDs.","نزف أو قرحة هضمية نشطة أو تفاعل ربو/تحسس مع NSAIDs.","يُمنع في سياقات محددة من الحمل، خصوصاً من الأسبوع 20 إلا بتوجيه طبي ومن الأسبوع 30 فصاعداً."],contraindicationsEn:["Serious hypersensitivity to ibuprofen, aspirin or other NSAIDs.","Active gastrointestinal bleeding/ulcer or NSAID-triggered asthma/allergy.","Avoid in specific pregnancy stages; particularly from 20 weeks unless directed and from 30 weeks onward."],adverseAr:["عسر هضم وألم معدي وغثيان","قرحة أو نزف هضمي قد يكون خطيراً","احتباس سوائل وارتفاع ضغط أو تدهور كلوي","زيادة خطر الأحداث القلبية الوعائية مع بعض أنماط الاستخدام"],adverseEn:["Dyspepsia, stomach pain and nausea","Potentially serious gastrointestinal ulceration or bleeding","Fluid retention, raised blood pressure or renal deterioration","Increased cardiovascular risk with some patterns of use"],counselingAr:["استخدم أقل جرعة فعالة لأقصر مدة مناسبة.","تجنب الجمع مع NSAIDs أخرى دون توجيه.","الحذر مع مضادات التخثر والقرحة والمرض الكلوي والتجفاف.","أوقفه واطلب تقييماً عند براز أسود أو قيء دموي أو ضيق نفس أو تورم شديد."],counselingEn:["Use the lowest effective dose for the shortest appropriate duration.","Avoid combining with other NSAIDs unless specifically directed.","Use caution with anticoagulants, ulcer history, renal disease and dehydration.","Stop and seek care for black stools, vomiting blood, breathing difficulty or marked swelling."],doseNoteAr:"جرعة الإيبوبروفين تعتمد على العمر والوزن والاستطباب والمنتج. تجنب الحساب الذاتي عند التجفاف أو المرض الكلوي أو عوامل النزف.",doseNoteEn:"Ibuprofen dosing depends on age, weight, indication and product. Avoid unsupervised dosing with dehydration, renal disease or bleeding risks.",sources:[{title:"DailyMed – Ibuprofen tablets (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ac03f281-ed50-46ba-ab2c-b2cba4a9bf69"}],review:"2026-12-23"}
,
 {id:"cephalexin",category:"antibiotic",nameAr:"سيفاليكسين",nameEn:"Cephalexin",generic:"Cephalexin",aliases:["Keflex","Ceporex","كيفلكس","سيبوركس"],ingredients:["Cephalexin"],classAr:"سيفالوسبورين من الجيل الأول",classEn:"First-generation cephalosporin",mechanismAr:"يثبط تصنيع جدار الخلية الجرثومية عبر الارتباط ببروتينات ربط البنسلين، ويؤثر في الجراثيم الحساسة. يرتبط الدواء بمواقع PBPs ويوقف خطوة الترانسبيبتيداز المسؤولة عن تشابك الببتيدوغليكان؛ فيتراكم جدار غير مكتمل ويفقد صلابته ويصبح عرضة للتحلل أثناء نمو الجرثوم. تتحدد الفعالية بحسب ألفة PBPs ونفاذ الدواء ومقاومة بيتالاكتاماز، كما أن التأثير القاتل يعتمد على مدة بقاء التركيز الحر فوق MIC.",mechanismEn:"Inhibits bacterial cell-wall synthesis by binding penicillin-binding proteins in susceptible organisms. The drug binds PBPs and blocks transpeptidation that cross-links peptidoglycan; incomplete wall material accumulates, wall strength falls and growing bacteria become vulnerable to lysis. Activity depends on PBP affinity, penetration and beta-lactamase resistance, and killing is related to the time free concentrations remain above MIC.",indicationsAr:["التهابات الطرق التنفسية الناجمة عن جراثيم حساسة","التهاب الأذن الوسطى وفق الحساسية الجرثومية","التهابات الجلد والأنسجة الرخوة","بعض التهابات العظام والمسالك البولية وفق الزرع والحساسية"],indicationsEn:["Respiratory tract infections caused by susceptible organisms","Otitis media when supported by susceptibility","Skin and skin-structure infections","Selected bone and genitourinary infections based on susceptibility"],contraindicationsAr:["تحسس معروف للسيفاليكسين أو السيفالوسبورينات.","تحقق بعناية من سوابق التأق مع بيتالاكتام قبل الصرف."],contraindicationsEn:["Known hypersensitivity to cephalexin or cephalosporins.","Carefully assess previous beta-lactam anaphylaxis before dispensing."],adverseAr:["إسهال وغثيان وقيء وعسر هضم وألم بطني","طفح أو تفاعل تحسسي وقد يحدث تأق","إسهال مرتبط بالمطثية العسيرة","قد تتطلب الوظيفة الكلوية المنخفضة خفض الجرعة لتجنب السمية العصبية/الاختلاجات"],adverseEn:["Diarrhea, nausea, vomiting, dyspepsia and abdominal pain","Rash or allergic reaction, rarely anaphylaxis","C. difficile-associated diarrhea","Reduced renal function may require dose reduction to limit neurotoxicity/seizure risk"],counselingAr:["تحقق من حساسية السيفالوسبورينات والبيتالاكتام.","لا تستخدمه للعدوى الفيروسية؛ راعِ الزرع والمقاومة المحلية.","اسأل عن وظيفة الكلى والأدوية المصاحبة مثل الميتفورمين والبروبينسيد.","راجع الطبيب عند طفح شديد أو إسهال شديد/مستمر."],counselingEn:["Check cephalosporin and beta-lactam allergy history.","Do not use for viral infections; consider culture and local resistance.","Review renal function and concomitant medicines such as metformin and probenecid.","Seek review for severe rash or severe/persistent diarrhea."],doseNoteAr:"تختلف الجرعات حسب العمر والاستطباب؛ النشرة تتضمن قواعد منفصلة للأطفال فوق سنة والبالغين، مع تعديل في القصور الكلوي الشديد. لا تستنتج جرعة أو مدة من هذا الملف.",doseNoteEn:"Dosing varies by age and indication; labeling has separate regimens for children over 1 year and adults, with adjustment in severe renal impairment. Do not infer a dose or duration from this profile.",sources:[{title:"DailyMed – Cephalexin capsules (updated 2026)",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=19307ff0-71de-477b-965d-ea243e5ede3a"}],review:"2026-12-23"},
 {id:"cefuroxime",category:"antibiotic",nameAr:"سيفوروكسيم",nameEn:"Cefuroxime axetil",generic:"Cefuroxime axetil",aliases:["Zinnat","Ceftin","زينات","سيفتين"],ingredients:["Cefuroxime"],classAr:"سيفالوسبورين من الجيل الثاني",classEn:"Second-generation cephalosporin",mechanismAr:"يثبط بناء جدار الخلية الجرثومية عبر الارتباط ببروتينات ربط البنسلين؛ فعاليته تعتمد على حساسية الجرثوم. يرتبط الدواء بمواقع PBPs ويوقف خطوة الترانسبيبتيداز المسؤولة عن تشابك الببتيدوغليكان؛ فيتراكم جدار غير مكتمل ويفقد صلابته ويصبح عرضة للتحلل أثناء نمو الجرثوم. تتحدد الفعالية بحسب ألفة PBPs ونفاذ الدواء ومقاومة بيتالاكتاماز، كما أن التأثير القاتل يعتمد على مدة بقاء التركيز الحر فوق MIC.",mechanismEn:"Inhibits bacterial cell-wall synthesis through binding to penicillin-binding proteins; activity depends on organism susceptibility. The drug binds PBPs and blocks transpeptidation that cross-links peptidoglycan; incomplete wall material accumulates, wall strength falls and growing bacteria become vulnerable to lysis. Activity depends on PBP affinity, penetration and beta-lactamase resistance, and killing is related to the time free concentrations remain above MIC.",indicationsAr:["التهاب البلعوم واللوزتين الجرثومي","التهاب الأذن الوسطى الحاد عند الأطفال وفق النشرة","التهاب الجيوب الفكي الجرثومي الحاد","استطبابات تنفسية وجلدية وبولية محددة حسب العمر والنشرة"],indicationsEn:["Bacterial pharyngitis and tonsillitis","Acute otitis media in pediatric patients according to labeling","Acute bacterial maxillary sinusitis","Selected respiratory, skin and urinary infections depending on age and label"],contraindicationsAr:["تحسس معروف شديد للسيفوروكسيم أو بيتالاكتام، بما فيها تفاعلات التأق.","لا تخلط بين الشكل الفموي والسيفوروكسيم الحقني؛ فهما ليسا قابلين للاستبدال المباشر."],contraindicationsEn:["Known serious hypersensitivity to cefuroxime or beta-lactams, including anaphylaxis.","Do not confuse oral cefuroxime axetil with injectable cefuroxime; they are not directly interchangeable."],adverseAr:["إسهال وغثيان أو قيء","تفاعل ياريش-هيركسهايمر عند علاج داء لايم المبكر","طفح أو تفاعلات تحسسية","إسهال مرتبط بالمطثية العسيرة"],adverseEn:["Diarrhea, nausea or vomiting","Jarisch-Herxheimer reaction during treatment of early Lyme disease","Rash or hypersensitivity reactions","C. difficile-associated diarrhea"],counselingAr:["تحقق من الشكل الصيدلاني والعيار؛ الأقراص والمعلق قد يختلفان في طريقة الاستخدام والتوافر الحيوي.","تؤخذ الأقراص بعد الطعام وفق النشرة الخاصة بالمستحضر.","مضادات الحموضة ومثبطات إفراز الحمض قد تؤثر في الامتصاص.","راجع الحساسية ووظيفة الكلى والزرع الجرثومي."],counselingEn:["Verify dosage form and strength; tablets and suspension may differ in administration and bioavailability.","Take tablets after food as directed by the specific label.","Antacids and acid-reducing medicines may affect absorption.","Review allergy, renal function and bacterial culture."],doseNoteAr:"الجرعة والمدة تختلفان بحسب الاستطباب والعمر والشكل الصيدلاني. لا تحول جرعة القرص إلى معلق أو العكس دون الرجوع إلى النشرة المعتمدة.",doseNoteEn:"Dose and duration vary by indication, age and dosage form. Do not convert tablet and suspension regimens without consulting the approved product label.",sources:[{title:"DailyMed – Cefuroxime axetil tablets (2026)",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4d06a816-4e82-4327-950d-82ba83015227"}],review:"2026-12-23"},
 {id:"metronidazole",category:"antibiotic",nameAr:"ميترونيدازول",nameEn:"Metronidazole",generic:"Metronidazole",aliases:["Flagyl","فلاجيل","Metrozole","مترونيدازول"],ingredients:["Metronidazole"],classAr:"مضاد جرثومي ولاهوائي ومضاد طفيليات من زمرة النيتروإيميدازول",classEn:"Nitroimidazole antibacterial and antiprotozoal",mechanismAr:"يُختزل داخل الكائنات الحساسة إلى نواتج تفاعلية تُحدث أذية في الحمض النووي وتثبط تصنيعه، ويعمل ضد بعض الجراثيم اللاهوائية والطفيليات. تختزل الكائنات اللاهوائية مجموعة النيترو إلى جذور ونواتج تفاعلية تتداخل مع DNA، فتسبب كسوراً واضطراباً في بنيته وتثبيطاً لتصنيع الأحماض النووية. تعتمد الانتقائية على قدرة الكائن على تفعيل الدواء عبر ناقلات الإلكترون منخفضة الجهد.",mechanismEn:"Reduced within susceptible organisms to reactive metabolites that damage DNA and inhibit nucleic-acid synthesis; active against selected anaerobes and protozoa. Anaerobic organisms reduce its nitro group to reactive radicals and metabolites that damage DNA, disrupt its structure and inhibit nucleic-acid synthesis. Selectivity depends on the organism's ability to activate the drug through low-redox-potential electron-transfer pathways.",indicationsAr:["عدوى جرثومية لاهوائية محددة","داء المشعرات والجيارديا والأميبيا وفق التشخيص والبروتوكول","بعض حالات التهاب المهبل الجرثومي","استطبابات أخرى محددة في النشرة؛ لا يعالج الفيروسات ولا يغطي الجراثيم الهوائية وحده"],indicationsEn:["Selected anaerobic bacterial infections","Trichomoniasis, giardiasis and amebiasis according to diagnosis and protocol","Selected cases of bacterial vaginosis","Other specific label indications; it does not treat viruses or provide standalone aerobic bacterial coverage"],contraindicationsAr:["تحسس سابق للميترونيدازول أو مشتقات النيتروإيميدازول.","تجنب مشاركته مع ديسلفيرام خلال الأسبوعين السابقين وفق النشرة.","يُمنع في حالات محددة مثل متلازمة كوكايين، وتوجد قيود خاصة بالحمل بحسب الاستطباب."],contraindicationsEn:["Previous hypersensitivity to metronidazole or other nitroimidazoles.","Avoid use with disulfiram taken within the preceding two weeks as specified in labeling.","Contraindicated in specific conditions such as Cockayne syndrome; pregnancy restrictions depend on indication."],adverseAr:["غثيان وطعم معدني وفقد شهية واضطراب هضمي","صداع ودوخة","اعتلال أعصاب محيطية أو اختلاجات أو اعتلال دماغي، خاصة مع التعرض المطول أو ظهور أعراض عصبية","تفاعلات جلدية شديدة نادرة وأذية كبدية خطيرة في فئات خاصة"],adverseEn:["Nausea, metallic taste, appetite loss and gastrointestinal upset","Headache and dizziness","Peripheral neuropathy, seizures or encephalopathy, particularly with prolonged exposure or new neurologic symptoms","Rare severe cutaneous reactions and serious hepatic injury in specific populations"],counselingAr:["تجنب الكحول والمنتجات المحتوية على بروبيلين غليكول أثناء العلاج ولمدة 3 أيام بعده وفق النشرة.","راجع التداخلات المهمة، خصوصاً الوارفارين ومضادات التخثر والديسلفيرام.","أوقف الدواء واطلب تقييماً عاجلاً عند خدر أو وخز جديد أو اضطراب توازن أو اختلاجات أو طفح فقاعي.","في القصور الكبدي الشديد قد يلزم خفض الجرعة ومراقبة المريض."],counselingEn:["Avoid alcohol and propylene-glycol-containing products during treatment and for 3 days afterward as directed by labeling.","Review important interactions, especially warfarin/anticoagulants and disulfiram.","Stop and seek prompt assessment for new numbness/tingling, ataxia, seizures or blistering rash.","Severe hepatic impairment may require dose reduction and monitoring."],doseNoteAr:"تختلف الجرعة بشدة حسب العدوى (جرثومية لاهوائية أو طفيليات)، العمر والوزن وطريق الإعطاء ووظائف الكبد. لا توجد قاعدة جرعة واحدة تصلح لكل الاستطبابات؛ حاسبة الجرعات لا تحسبه حالياً حتى تُراجع قواعده حسب الاستطباب.",doseNoteEn:"Dosing differs substantially by infection (anaerobic bacterial or protozoal), age, weight, route and hepatic function. There is no single regimen for all indications; the dose calculator does not calculate it until indication-specific rules are reviewed.",sources:[{title:"DailyMed – Metronidazole tablets (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9ed89bfc-ccf3-4e6c-924f-2a14bf82163f"}],review:"2026-12-23"},
 {id:"doxycycline",category:"antibiotic",nameAr:"دوكسيسيكلين",nameEn:"Doxycycline",generic:"Doxycycline",aliases:["Vibramycin","Doryx","دوكسي","فيبرامايسين"],ingredients:["Doxycycline"],classAr:"مضاد حيوي من زمرة التتراسيكلينات",classEn:"Tetracycline-class antibacterial",mechanismAr:"يرتبط بالوحدة الريبوسومية 30S ويثبط تصنيع البروتين الجرثومي، ويكون غالباً مثبطاً لنمو الجراثيم. يمنع دخول aminoacyl-tRNA إلى موقع A على الريبوسوم، فيتوقف إدخال الأحماض الأمينية واستطالة البروتين. تكون النتيجة غالباً تثبيط نمو الجرثوم، وتقاومه بعض الأنواع بمضخات القذف أو بروتينات حماية الريبوسوم.",mechanismEn:"Binds the 30S ribosomal subunit and inhibits bacterial protein synthesis; generally bacteriostatic. It prevents aminoacyl-tRNA entry into the ribosomal A site, stopping amino-acid incorporation and peptide elongation. Activity is usually bacteriostatic; efflux pumps and ribosomal-protection proteins mediate resistance in some organisms.",indicationsAr:["عدوى الريكتسيا وبعض العدوى المنقولة بالقراد","عدوى الكلاميديا وبعض الأخماج المنقولة جنسياً وفق البروتوكول","بعض التهابات الجهاز التنفسي بجراثيم حساسة","حب الشباب الشديد كعلاج مساعد","استطبابات أخرى محددة بالنشرة؛ يعتمد الاختيار على الحساسية والمقاومة المحلية"],indicationsEn:["Rickettsial and selected tick-borne infections","Chlamydial and selected sexually transmitted infections according to protocol","Selected respiratory infections caused by susceptible organisms","Adjunctive treatment of severe acne","Other label-specific indications; selection depends on susceptibility and local resistance"],contraindicationsAr:["تحسس معروف للدوكسيسيكلين أو أي من التتراسيكلينات.","يُتجنب عادة أثناء الحمل، وتُقيّم ضرورة استخدامه لدى الأطفال دون 8 سنوات بعناية؛ توجد استثناءات علاجية لبعض العدوى الخطيرة بتوجيه اختصاصي."],contraindicationsEn:["Known hypersensitivity to doxycycline or other tetracyclines.","Generally avoid during pregnancy; use in children under 8 years requires careful risk-benefit assessment, with specialist-directed exceptions for certain serious infections."],adverseAr:["غثيان وإسهال واضطراب معدي مريئي","التهاب المريء أو تقرحه إذا تناول دون ماء كافٍ أو قبل الاستلقاء","حساسية ضوئية وزيادة قابلية حروق الشمس","تصبغ الأسنان وتأثر الميناء خلال تطور الأسنان، خاصة مع التعرض المتكرر أو المطول","نادرًا ارتفاع الضغط داخل القحف أو تفاعلات جلدية شديدة"],adverseEn:["Nausea, diarrhea and gastrointestinal/esophageal irritation","Esophagitis or esophageal ulceration if taken without enough water or before lying down","Photosensitivity and increased sunburn risk","Tooth discoloration and enamel effects during tooth development, especially with repeated or prolonged exposure","Rare intracranial hypertension or severe cutaneous reactions"],counselingAr:["يؤخذ مع كوب ماء كامل، مع البقاء جالساً أو واقفاً 30 دقيقة على الأقل وعدم تناوله قبل النوم مباشرة.","افصل تناوله عن الحديد والكالسيوم والمغنيسيوم ومضادات الحموضة وفق النشرة لتجنب نقص الامتصاص.","استخدم الوقاية من الشمس وتجنب التعرض الشديد للأشعة فوق البنفسجية.","راجع احتمال الحمل والعمر قبل الصرف، ولا تستخدمه ذاتياً لطفل صغير.","قد تقل فعالية موانع الحمل الفموية عند حدوث قيء أو إسهال شديد؛ ناقش الحالة عند اللزوم."],counselingEn:["Take with a full glass of water; remain upright for at least 30 minutes and avoid taking immediately before bedtime.","Separate from iron, calcium, magnesium and antacids as directed by the label to avoid reduced absorption.","Use sun protection and avoid excessive UV exposure.","Check pregnancy possibility and age before dispensing; do not self-treat young children.","Severe vomiting or diarrhea may compromise oral contraceptive reliability; discuss if relevant."],doseNoteAr:"تختلف الجرعة والمدة حسب العدوى؛ بعض الاستطبابات لها نظم خاصة. لا تُستخدم جرعة واحدة لكل الحالات. لا تُفعّل جرعات الأطفال دون 8 سنوات إلا لاستطبابات محددة معتمدة.",doseNoteEn:"Dose and duration vary by infection; some indications have specific regimens. One regimen must not be generalized. Do not enable dosing in children under 8 except for specifically approved indications.",sources:[{title:"DailyMed – Doxycycline hyclate capsules (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3a85933f-bd73-4ad7-968d-c90cb7c7a60c"}],review:"2026-12-23"},
 {id:"clindamycin",category:"antibiotic",nameAr:"كليندامايسين",nameEn:"Clindamycin",generic:"Clindamycin",aliases:["Dalacin C","Cleocin","دالاسين سي","كليندامايسين"],ingredients:["Clindamycin"],classAr:"مضاد حيوي من زمرة اللينكوساميدات",classEn:"Lincosamide antibacterial",mechanismAr:"يرتبط بالوحدة الريبوسومية 50S ويثبط تصنيع البروتين الجرثومي. يؤثر الارتباط بالوحدة الريبوسومية في حركة الريبوسوم واستطالة السلسلة الببتيدية، فيتوقف تصنيع البروتينات اللازمة للنمو والانقسام. تكون النتيجة غالباً تثبيط نمو الجرثوم، وقد تتداخل مواقع الارتباط مع مجموعات دوائية أخرى فتظهر مقاومة متصالبة.",mechanismEn:"Binds the 50S ribosomal subunit and inhibits bacterial protein synthesis. Binding to the ribosomal subunit interferes with ribosomal movement and peptide-chain elongation, stopping synthesis of proteins needed for growth and division. The result is usually bacteriostatic; overlapping binding sites with other classes can produce cross-resistance.",indicationsAr:["التهابات خطيرة بسبب جراثيم لاهوائية حساسة","بعض التهابات الجلد والأنسجة الرخوة والعظام والمفاصل","عدوى مختارة بالمكورات العقدية أو العنقودية عند ملاءمة الحساسية","يُحجز عادة للحالات التي لا تناسبها بدائل أقل سمية بسبب خطر التهاب القولون"],indicationsEn:["Serious infections caused by susceptible anaerobic bacteria","Selected skin, soft-tissue, bone and joint infections","Selected streptococcal or staphylococcal infections when susceptibility supports use","Generally reserved for situations where less toxic alternatives are unsuitable because of colitis risk"],contraindicationsAr:["تحسس معروف للكليندامايسين أو اللينكوميسين.","تجنب الاستخدام غير الضروري؛ وجود تاريخ التهاب قولون مرتبط بالمضادات يستلزم تقييماً شديد الحذر."],contraindicationsEn:["Known hypersensitivity to clindamycin or lincomycin.","Avoid unnecessary use; a history of antibiotic-associated colitis requires particularly careful assessment."],adverseAr:["إسهال وغثيان وألم بطني","التهاب قولون مرتبط بالمطثية العسيرة قد يكون شديداً أو مهدداً للحياة","طفح وتفاعلات تحسسية","ارتفاع إنزيمات الكبد أو اضطرابات دموية نادرة"],adverseEn:["Diarrhea, nausea and abdominal pain","C. difficile-associated colitis that may be severe or life-threatening","Rash and hypersensitivity reactions","Rare liver-enzyme elevations or hematologic abnormalities"],counselingAr:["تحذير أساسي: اطلب تقييماً طبياً عند إسهال شديد أو مائي أو دموي أثناء العلاج أو بعده، وقد يظهر بعد أسابيع.","لا يُستخدم لالتهابات فيروسية أو التهابات تنفسية علوية غير جرثومية.","تحقق من الزرع والحساسية ومن وجود بديل أقل خطورة.","راجع وظائف الكبد والكلى عند العلاج المطول أو المرض الشديد."],counselingEn:["Key warning: seek medical assessment for severe, watery or bloody diarrhea during or after therapy; it may occur weeks later.","Not for viral infections or nonbacterial upper respiratory illness.","Check culture and susceptibility and whether a less hazardous alternative is appropriate.","Review hepatic and renal status during prolonged therapy or severe illness."],doseNoteAr:"تختلف الجرعة حسب شدة العدوى وموضعها والعمر وطريق الإعطاء. لا تُعمم جرعات الكبسولات على الشراب أو الحقن، ولا تحدد المدة دون تشخيص وبروتوكول.",doseNoteEn:"Dose varies with infection severity/site, age and route. Do not generalize capsule dosing to oral solution or injection, and do not infer duration without diagnosis and protocol.",sources:[{title:"DailyMed – Clindamycin hydrochloride capsules (2026)",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2367340c-d297-4a3f-8253-6d27a0ed39cb"}],review:"2026-12-23"},
 {id:"nitrofurantoin",category:"antibiotic",nameAr:"نيتروفورانتوين",nameEn:"Nitrofurantoin",generic:"Nitrofurantoin",aliases:["Macrobid","Furadantin","ماكروبايد","فورادانتين"],ingredients:["Nitrofurantoin"],classAr:"مضاد جرثومي بولي من زمرة النيتروفورانات",classEn:"Nitrofuran urinary antibacterial",mechanismAr:"تُختزل مجموعاته داخل الجراثيم إلى نواتج تفاعلية تؤذي بروتينات وDNA وRNA الجرثومي؛ يتركز تأثيره في البول. تحول إنزيمات جرثومية الدواء داخل الخلية إلى وسائط تفاعلية متعددة تؤذي بروتينات وإنزيمات وأحماضاً نووية، لذلك يتداخل مع عدة وظائف خلوية بدلاً من هدف واحد. يتركز التعرض العلاجي في البول بسبب طرحه الكلوي، ولا يحقق عادة مستويات نسيجية كافية لعدوى الكلية.",mechanismEn:"Its nitro group is reduced within bacteria to reactive intermediates that damage bacterial proteins and nucleic acids; activity is concentrated in urine. Bacterial enzymes reduce the drug intracellularly to multiple reactive intermediates that damage proteins, enzymes and nucleic acids, affecting several cellular functions rather than one target. Renal excretion concentrates exposure in urine, but tissue levels are generally inadequate for renal parenchymal infection.",indicationsAr:["التهاب المثانة الحاد غير المعقد بسبب جراثيم بولية حساسة","لا يُستخدم لعلاج التهاب الحويضة والكلية أو الخراج حول الكلية بسبب ضعف التوزع النسيجي"],indicationsEn:["Acute uncomplicated cystitis caused by susceptible urinary pathogens","Not indicated for pyelonephritis or perinephric abscess because of inadequate tissue distribution"],contraindicationsAr:["تحسس معروف للنيتروفورانتوين.","انقطاع أو قلة البول أو قصور كلوي مهم وفق حدود النشرة المحلية وتقييم الطبيب.","قرب تمام الحمل أو أثناء المخاض والولادة، وحديثو الولادة دون شهر وفق النشرة.","سوابق يرقان ركودي أو خلل كبدي مرتبط بالنيتروفورانتوين."],contraindicationsEn:["Known hypersensitivity to nitrofurantoin.","Anuria, oliguria or clinically significant renal impairment according to the applicable local label and clinical assessment.","Near term pregnancy or during labor/delivery, and neonates under one month as specified in labeling.","Previous nitrofurantoin-associated cholestatic jaundice or hepatic dysfunction."],adverseAr:["غثيان واضطراب معدي وفقد شهية","تفاعلات رئوية حادة أو مزمنة قد تظهر بسعال أو ضيق نفس أو حمى","اعتلال أعصاب محيطية، ويزداد الخطر مع القصور الكلوي","أذية كبدية أو انحلال دم، خاصة لدى نقص G6PD","تلون البول بلون أصفر داكن أو بني قد يحدث"],adverseEn:["Nausea, gastrointestinal upset and appetite loss","Acute or chronic pulmonary reactions presenting with cough, dyspnea or fever","Peripheral neuropathy, with increased risk in renal impairment","Hepatic injury or hemolysis, especially with G6PD deficiency","Dark yellow or brown urine discoloration may occur"],counselingAr:["يؤخذ مع الطعام وفق النشرة لتحسين الامتصاص والتحمل.","تحقق من أن الحالة التهاب مثانة سفلي؛ الحمى وألم الخاصرة أو القيء قد تشير لالتهاب كلوي يحتاج تقييماً مختلفاً.","اسأل عن وظائف الكلى والحمل وعمر الرضيع ونقص G6PD والتاريخ الكبدي.","أوقفه واطلب تقييماً عاجلاً عند ضيق نفس أو سعال جديد أو يرقان أو خدر."],counselingEn:["Take with food as directed by the label to improve absorption and tolerability.","Confirm this is lower cystitis; fever, flank pain or vomiting may indicate kidney infection requiring a different assessment.","Check renal function, pregnancy, infant age, G6PD deficiency and hepatic history.","Stop and seek prompt assessment for dyspnea, new cough, jaundice or numbness."],doseNoteAr:"لا يصلح لكل عدوى المسالك البولية؛ يقتصر على التهاب المثانة السفلي الحساس. تختلف الجرعة والمدة باختلاف الشكل (monohydrate/macrocrystals أو macrocrystals) والنشرة والوظيفة الكلوية.",doseNoteEn:"Not suitable for all urinary infections; restricted to susceptible lower cystitis. Dose and duration differ by formulation (monohydrate/macrocrystals versus macrocrystals), label and renal function.",sources:[{title:"DailyMed – Nitrofurantoin monohydrate/macrocrystalline capsules (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a4afd48b-003f-4ffa-9ca0-9432b8b0e22b"}],review:"2026-12-23"}
,
 {id:"metformin",category:"metabolic",nameAr:"ميتفورمين",nameEn:"Metformin",generic:"Metformin hydrochloride",aliases:["Glucophage","Fortamet","ميتفورمين هيدروكلوريد","غلوكوفاج"],ingredients:["Metformin"],classAr:"خافض سكر من زمرة البيغوانيدات",classEn:"Biguanide antihyperglycemic agent",mechanismAr:"يقلل إنتاج الغلوكوز الكبدي ويحسن حساسية الأنسجة للإنسولين، ويخفض امتصاص الغلوكوز المعوي بدرجة محدودة. لا يحفز إفراز الإنسولين مباشرةً. تتداخل آثاره مع حالة الطاقة الخلوية والميتوكوندريا ومسارات AMPK وغيرها، فتقل استحداثات الغلوكوز في الكبد. كما يحسن استجابة الكبد والعضلات للإنسولين ويعدل استقلاب الغلوكوز المعوي دون تحفيز مباشر لإفراز الإنسولين؛ لذلك يكون نقص السكر منفرداً أقل شيوعاً.",mechanismEn:"Decreases hepatic glucose production and improves insulin sensitivity; it modestly reduces intestinal glucose absorption and does not directly stimulate insulin secretion. Its effects involve cellular energy state, mitochondria and signalling pathways including AMPK, reducing hepatic gluconeogenesis. It also improves liver and muscle insulin responsiveness and modifies intestinal glucose handling without directly stimulating insulin secretion, so hypoglycemia is less common when used alone.",indicationsAr:["تحسين ضبط سكر الدم لدى المصابين بالسكري من النمط الثاني، كإضافة إلى الحمية والنشاط البدني؛ تختلف الموافقات العمرية حسب المستحضر والبلد."],indicationsEn:["Improves glycemic control in type 2 diabetes as an adjunct to diet and exercise; approved age ranges vary by product and jurisdiction."],contraindicationsAr:["قصور كلوي شديد: eGFR أقل من 30 mL/min/1.73 m².","حماض استقلابي حاد أو مزمن، بما فيه الحماض الكيتوني السكري.","تحسس معروف للميتفورمين أو مكونات المستحضر."],contraindicationsEn:["Severe renal impairment: eGFR below 30 mL/min/1.73 m².","Acute or chronic metabolic acidosis, including diabetic ketoacidosis.","Known hypersensitivity to metformin or product components."],adverseAr:["إسهال وغثيان أو قيء وانتفاخ وعسر هضم وألم بطني.","قد يخفض فيتامين B12 مع الاستخدام المطول.","نادر لكنه خطير: الحماض اللبني، ويزداد خطره مع القصور الكلوي أو نقص الأكسجة أو القصور الكبدي أو الكحول المفرط."],adverseEn:["Diarrhea, nausea or vomiting, flatulence, dyspepsia and abdominal discomfort.","May lower vitamin B12 with long-term use.","Rare but serious lactic acidosis; risk increases with renal impairment, hypoxic states, hepatic impairment or excessive alcohol."],counselingAr:["يجب تقييم eGFR قبل البدء ومتابعته دورياً؛ لا يبدأ عادةً عند eGFR بين 30 و45، ويُمنع عند أقل من 30 وفق النشرة المرجعية.","قد يلزم إيقافه مؤقتاً حول بعض فحوصات التباين اليودي بحسب eGFR وعوامل الخطورة ونوع الإجراء؛ اتبع بروتوكول النشرة والطبيب.","تناوله مع الطعام قد يحسن التحمل الهضمي. لا تغيّر الجرعة أو الشكل ممتد التحرر دون مراجعة.","اطلب تقييماً إسعافياً عند ضعف شديد غير معتاد أو ضيق نفس أو ألم بطني أو نعاس/تدهور عام قد يشير إلى حماض لبني.","راقب B12 عند الاستخدام الطويل أو ظهور فقر دم أو اعتلال أعصاب؛ يزداد خطر نقص السكر عند المشاركة مع الإنسولين أو محفزات إفرازه."],counselingEn:["Assess eGFR before initiation and periodically; initiation is generally not recommended at eGFR 30–45 and use is contraindicated below 30 in the referenced label.","Temporary interruption around iodinated contrast may be required depending on eGFR, risk factors and procedure; follow the applicable label and clinical protocol.","Taking with meals may improve gastrointestinal tolerability. Do not alter dose or extended-release formulation without review.","Urgent assessment is required for marked weakness, respiratory distress, abdominal pain or somnolence/systemic deterioration suggestive of lactic acidosis.","Consider vitamin B12 monitoring with long-term use or anemia/neuropathy; hypoglycemia risk rises with insulin or insulin secretagogues."],doseNoteAr:"هذه البطاقة لا تحدد جرعة علاجية. تختلف الجرعات القصوى والتدرج حسب المستحضر فوري أو ممتد التحرر والنشرة المحلية ووظيفة الكلى. لا تستخدم الحاسبة السريرية الحالية لحساب جرعات الميتفورمين.",doseNoteEn:"This profile does not provide a treatment dose. Maximum doses and titration differ between immediate- and extended-release products, local labels and renal function. The current clinical calculator is not validated for metformin.",sources:[{title:"DailyMed – Metformin hydrochloride tablets; revised December 2026",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a59327bd-a3ba-417b-9e91-4cd3a941e640"}],review:"2026-12-25"},
 {id:"omeprazole",category:"gastrointestinal",nameAr:"أوميبرازول",nameEn:"Omeprazole",generic:"Omeprazole",aliases:["Losec","Prilosec","أوميبرازول","لوسيك","بريلوسيك"],ingredients:["Omeprazole"],classAr:"مثبط مضخة البروتون",classEn:"Proton pump inhibitor (PPI)",mechanismAr:"يثبط مضخة الهيدروجين/البوتاسيوم H+/K+-ATPase في الخلايا الجدارية المعدية، فيقلل إفراز الحمض المعدي. يتراكم طليع الدواء في القنيات الإفرازية الحمضية للخلايا الجدارية ويتحول إلى وسيط فعال يرتبط تساهمياً بمضخة البروتون. تعطيل H+/K+-ATPase يمنع الخطوة النهائية لنقل +H إلى تجويف المعدة، ويستمر التأثير حتى تصنيع مضخات جديدة.",mechanismEn:"Inhibits the gastric parietal-cell H+/K+-ATPase proton pump, reducing gastric acid secretion. The prodrug concentrates in acidic secretory canaliculi of parietal cells and converts to an active intermediate that covalently binds the proton pump. H+/K+-ATPase inactivation blocks the final step of H+ secretion until new pumps are synthesized.",indicationsAr:["حالات محددة من القرحة الهضمية وارتجاع المريء والتهاب المريء التآكلي المرتبط بالحمض.","ضمن أنظمة مركبة لاستئصال Helicobacter pylori وفق البروتوكول المحلي والحساسية.","حالات فرط الإفراز الحمضي المرضي؛ تختلف الأعمار والاستطبابات المعتمدة حسب النشرة."],indicationsEn:["Selected peptic-ulcer and gastroesophageal reflux disease indications, including acid-related erosive esophagitis.","As part of combination regimens for Helicobacter pylori eradication according to local protocols and susceptibility.","Pathological hypersecretory conditions; approved ages and indications vary by label."],contraindicationsAr:["تحسس معروف للأوميبرازول أو البنزيميدازولات المستبدلة أو مكونات المستحضر.","المشاركة مع مستحضرات تحتوي rilpivirine وفق النشرة المرجعية."],contraindicationsEn:["Known hypersensitivity to omeprazole, substituted benzimidazoles or product components.","Concomitant use with rilpivirine-containing products according to the referenced label."],adverseAr:["صداع وألم بطني وغثيان وإسهال أو إمساك وغازات.","قد يرتبط الاستخدام المطول بمخاطر نقص فيتامين B12 أو المغنيسيوم، والتهاب الكلية الخلالي الحاد، وزيادة احتمال عدوى المطثية العسيرة.","قد ترتبط المعالجة الطويلة أو المتعددة الجرعات بزيادة خطر الكسور لدى بعض المرضى."],adverseEn:["Headache, abdominal pain, nausea, diarrhea or constipation, and flatulence.","Long-term use may be associated with vitamin B12 or magnesium deficiency, acute interstitial nephritis and increased risk of C. difficile-associated diarrhea.","Long-term or multiple-daily-dose therapy may be associated with fracture risk in some patients."],counselingAr:["راجع سبب الاستخدام والمدة؛ لا تستمر على مثبط مضخة البروتون تلقائياً لفترات طويلة دون مراجعة الاستطباب.","تجنب المشاركة مع كلوبيدوغريل وفق النشرة المرجعية بسبب تثبيط CYP2C19 واحتمال خفض الفعالية المضادة للصفيحات.","اسأل عن rilpivirine وريفامبين وعشبة القديس يوحنا والميثوتريكسات عالي الجرعة قبل الصرف.","استجابة الأعراض لا تستبعد مرضاً مهماً؛ عسر البلع أو النزف أو نقص الوزن غير المفسر أو فقر الدم تستدعي تقييماً طبياً.","عند الاستخدام المطول راجع الحاجة لمراقبة المغنيسيوم وB12 وعوامل خطر الكسور."],counselingEn:["Review the indication and duration; do not continue a PPI indefinitely without reassessing the need.","Avoid concomitant clopidogrel according to the referenced label because CYP2C19 inhibition may reduce antiplatelet activity.","Check for rilpivirine, rifampin, St. John's wort and high-dose methotrexate before dispensing.","Symptom response does not exclude serious disease; dysphagia, bleeding, unexplained weight loss or anemia require medical assessment.","With prolonged use, reassess the need and consider magnesium, vitamin B12 and fracture-risk monitoring."],doseNoteAr:"لا تعرض هذه البطاقة جرعة موحدة؛ تختلف الجرعة والمدة باختلاف الاستطباب والعمر والشكل الدوائي. لا تُستخدم أنظمة H. pylori إلا ضمن تركيبة موثقة وبروتوكول محلي.",doseNoteEn:"This profile does not provide a universal dose; dose and duration depend on indication, age and formulation. H. pylori regimens must use a validated combination and local protocol.",sources:[{title:"DailyMed – Omeprazole delayed-release capsules; updated October 2026",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?audience=professional&setid=ed9895ae-3d18-434c-8b56-47bccdc8fe6d"}],review:"2026-12-25"}


,

 {id:"cetirizine",category:"antihistamine",nameAr:"سيتريزين",nameEn:"Cetirizine",generic:"Cetirizine",aliases:["Zyrtec","Reactine","زيرتك","ريأكتين"],ingredients:["Cetirizine hydrochloride"],classAr:"مضاد هيستامين H1 من الجيل الثاني",classEn:"Second-generation H1 antihistamine",mechanismAr:"مضاد انتقائي لمستقبلات الهيستامين H1 المحيطية، يخفف أعراض التحسس مع عبور أقل نسبياً للحاجز الدموي الدماغي من مضادات الهيستامين الأقدم؛ قد يسبب النعاس لدى بعض الأشخاص. يثبت مستقبل H1 في الحالة غير النشطة كناهض عكسي، فيحد من إشارات Gq/PLC/IP3 والكالسيوم التي يطلقها الهيستامين، فتقل نفاذية الأوعية والحكة والعطاس والإفرازات. تختلف الأدوية في انتقائيتها ونفاذها إلى الدماغ؛ فالأول أكثر عبوراً وله تأثيرات مسكارينية إضافية، والثاني أكثر محيطية وأقل تهدئة عادةً.",mechanismEn:"A selective peripheral H1-receptor antagonist that relieves allergic symptoms with less central penetration than older antihistamines, although somnolence can still occur. It stabilizes H1 receptors in the inactive state as an inverse agonist, limiting histamine-driven Gq/PLC/IP3 and calcium signalling and reducing vascular leakage, itch, sneezing and secretions. Agents differ in selectivity and brain penetration: first-generation drugs enter the CNS more readily and have additional muscarinic effects, while second-generation drugs are more peripheral and generally less sedating.",indicationsAr:["التهاب الأنف التحسسي وأعراضه مثل العطاس وسيلان الأنف والحكة العينية والأنفية.","الشرى المزمن مجهول السبب وفق العمر والنشرة المحلية."],indicationsEn:["Allergic rhinitis symptoms including sneezing, rhinorrhea and ocular/nasal itching.","Chronic idiopathic urticaria according to age and local labeling."],contraindicationsAr:["تحسس معروف للسيتريزين أو الهيدروكسيزين أو أحد مكونات المستحضر.","القصور الكلوي الشديد يستلزم مراجعة الجرعة والملاءمة وفق النشرة؛ لا تعتمد جرعة موحدة لكل درجات القصور."],contraindicationsEn:["Known hypersensitivity to cetirizine, hydroxyzine or any product component.","Severe renal impairment requires product-specific dose review; do not apply one regimen to all renal-function levels."],adverseAr:["نعاس أو تعب وقد يؤثر في القيادة لدى بعض المرضى.","جفاف الفم وصداع ودوخة.","نادرًا: تفاعلات تحسسية شديدة أو احتباس بول لدى المعرّضين."],adverseEn:["Somnolence or fatigue; driving may be affected in some patients.","Dry mouth, headache and dizziness.","Rarely, serious hypersensitivity or urinary retention in susceptible patients."],counselingAr:["اختبر تأثير النعاس قبل القيادة أو تشغيل الآلات، وتجنب الكحول والمهدئات عند حدوثه.","راجع وظائف الكلى عند المسنين أو مرضى القصور الكلوي؛ قد يلزم تعديل الجرعة.","لا تجمعه تلقائياً مع مضاد هيستامين آخر.","اطلب المساعدة عند تورم الوجه أو صعوبة التنفس."],counselingEn:["Assess individual drowsiness before driving or operating machinery; avoid alcohol and sedatives if affected.","Review renal function in older adults and patients with kidney impairment; dose adjustment may be required.","Do not routinely combine with another antihistamine.","Seek urgent help for facial swelling or breathing difficulty."],doseNoteAr:"تختلف الجرعة حسب العمر والشكل الدوائي ووظيفة الكلى. راجع النشرة المحلية المعتمدة؛ لا تستنتج جرعة الأطفال من جرعة البالغين ولا تستخدم جرعة قصور كلوي واحدة لجميع المرضى.",doseNoteEn:"Dosing depends on age, formulation and renal function. Verify the locally approved label; do not extrapolate pediatric dosing from adults or use one renal dose for all patients.",sources:[{title:"DailyMed – Cetirizine hydrochloride tablets (updated 2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=273172b2-9aaf-46fb-a1ce-2961650eacd3"}],review:"2026-12-25"},
 {id:"loratadine",category:"antihistamine",nameAr:"لوراتادين",nameEn:"Loratadine",generic:"Loratadine",aliases:["Claritin","Clarityn","كلاريتين","كلاريتين"],ingredients:["Loratadine"],classAr:"مضاد هيستامين H1 من الجيل الثاني",classEn:"Second-generation H1 antihistamine",mechanismAr:"مضاد لمستقبلات الهيستامين H1 المحيطية، يخفف أعراض التهاب الأنف التحسسي والشرى. تأثيره المهدئ أقل عادةً من مضادات الهيستامين القديمة لكنه ليس معدوماً لدى جميع المرضى. يثبت مستقبل H1 في الحالة غير النشطة كناهض عكسي، فيحد من إشارات Gq/PLC/IP3 والكالسيوم التي يطلقها الهيستامين، فتقل نفاذية الأوعية والحكة والعطاس والإفرازات. تختلف الأدوية في انتقائيتها ونفاذها إلى الدماغ؛ فالأول أكثر عبوراً وله تأثيرات مسكارينية إضافية، والثاني أكثر محيطية وأقل تهدئة عادةً.",mechanismEn:"A peripheral H1-receptor antagonist that relieves allergic rhinitis and urticaria symptoms. Sedation is generally less than with older antihistamines but is not impossible. It stabilizes H1 receptors in the inactive state as an inverse agonist, limiting histamine-driven Gq/PLC/IP3 and calcium signalling and reducing vascular leakage, itch, sneezing and secretions. Agents differ in selectivity and brain penetration: first-generation drugs enter the CNS more readily and have additional muscarinic effects, while second-generation drugs are more peripheral and generally less sedating.",indicationsAr:["التهاب الأنف التحسسي وأعراضه.","الشرى المزمن مجهول السبب وفق النشرة والعمر."],indicationsEn:["Allergic rhinitis and associated symptoms.","Chronic idiopathic urticaria according to labeling and age."],contraindicationsAr:["تحسس معروف للوراتادين أو أحد مكونات المستحضر.","القصور الكبدي أو الكلوي قد يستلزم نظام جرعات مختلفاً وفق النشرة."],contraindicationsEn:["Known hypersensitivity to loratadine or any product component.","Hepatic or renal impairment may require a different regimen according to the label."],adverseAr:["صداع ونعاس أو تعب لدى بعض المرضى.","جفاف الفم واضطرابات هضمية خفيفة.","نادرًا: خفقان أو تفاعلات تحسسية."],adverseEn:["Headache, somnolence or fatigue in some patients.","Dry mouth and mild gastrointestinal effects.","Rarely, palpitations or hypersensitivity reactions."],counselingAr:["لا تتجاوز الجرعة المكتوبة؛ الجرعة الزائدة قد تزيد النعاس.","استشر الطبيب أو الصيدلي عند وجود مرض كبدي أو كلوي لتحديد النظام المناسب.","أوقفه واطلب المساعدة عند حدوث تفاعل تحسسي.","تحقق من العمر والشكل والتركيز قبل اختيار مستحضر الأطفال."],counselingEn:["Do not exceed the labeled dose; overdose may increase drowsiness.","Seek product-specific advice in liver or kidney disease.","Stop and seek help if an allergic reaction occurs.","Verify age, formulation and concentration before selecting a pediatric product."],doseNoteAr:"تعتمد الجرعة على العمر والشكل الدوائي ووظائف الكبد والكلى. النشرات المتاحة دون وصفة للبالغين لا تكفي وحدها لتحديد جرعات الأطفال أو مرضى القصور العضوي.",doseNoteEn:"Dosing depends on age, dosage form and hepatic/renal function. Adult OTC directions alone are insufficient to determine pediatric or organ-impairment regimens.",sources:[{title:"DailyMed – Loratadine 10 mg tablets (updated 2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a527f83a-4ae9-47b1-94e0-7ab3148b025f"}],review:"2026-12-25"},
 {id:"amlodipine",category:"cardiovascular",nameAr:"أملوديبين",nameEn:"Amlodipine",generic:"Amlodipine",aliases:["Norvasc","أملور","نورفاسك"],ingredients:["Amlodipine besylate"],classAr:"حاصر قنوات الكالسيوم ثنائي هيدروبيريديني",classEn:"Dihydropyridine calcium-channel blocker",mechanismAr:"يثبط دخول الكالسيوم عبر قنوات L في العضلات الملساء الوعائية، فيسبب توسع الشرايين المحيطية ويخفض المقاومة الوعائية والضغط؛ وله تأثير مضاد للذبحة. انخفاض الكالسيوم داخل الخلية يقلل تنشيط مركب الكالسيوم-كالمودولين وMLCK في العضلات الملساء، فيحدث ارتخاء وعائي. ويختلف توزع التأثير بين الأوعية والعقد القلبية بحسب انتقائية الدواء للقنوات والأنسجة؛ فديلتيازيم يبطئ التوصيل العقدي بوضوح أكبر من أملوديبين.",mechanismEn:"Inhibits L-type calcium influx in vascular smooth muscle, producing peripheral arterial vasodilation and reduced vascular resistance and blood pressure; it also has antianginal effects. Lower intracellular calcium reduces calcium-calmodulin activation of myosin light-chain kinase in smooth muscle, producing vasorelaxation. Tissue effects differ by channel and organ selectivity; diltiazem has substantially greater nodal-conduction effects than amlodipine.",indicationsAr:["ارتفاع ضغط الدم لدى البالغين والأطفال وفق الترخيص.","الذبحة الصدرية المستقرة المزمنة والذبحة التشنجية الوعائية.","مرض الشرايين التاجية المختار وفق النشرة والتقييم السريري."],indicationsEn:["Hypertension in adults and children according to approved labeling.","Chronic stable and vasospastic angina.","Selected coronary artery disease according to labeling and clinical assessment."],contraindicationsAr:["تحسس معروف للأملوديبين أو مكونات المستحضر.","هبوط ضغط عرضي شديد أو صدمة دورانية يستلزم تقييماً عاجلاً؛ لا يبدأ العلاج دون تقييم الحالة.","الحذر عند تضيق الأبهر الشديد أو قصور القلب وبعض حالات القصور الكبدي."],contraindicationsEn:["Known hypersensitivity to amlodipine or product components.","Severe symptomatic hypotension or circulatory shock requires urgent assessment; do not initiate without evaluating the condition.","Use caution in severe aortic stenosis, heart failure and selected hepatic impairment."],adverseAr:["وذمة محيطية، خاصة الكاحلين، وهي من الآثار الشائعة.","صداع واحمرار ودوخة وخفقان.","قد يحدث هبوط ضغط عرضي أو تفاقم ذبحة نادر عند البدء أو زيادة الجرعة."],adverseEn:["Peripheral edema, especially ankle edema, is common.","Headache, flushing, dizziness and palpitations.","Symptomatic hypotension or rare worsening angina may occur after initiation or dose escalation."],counselingAr:["لا توقف علاج الضغط أو تعدل الجرعة ذاتياً؛ قِس الضغط وفق الخطة.","قد تتحسن الوذمة برفع الساقين لكنها تحتاج تقييماً إذا كانت شديدة أو مفاجئة أو ترافقها ضيق نفس.","يبدأ التأثير تدريجياً وليس دواء إسعاف لنوبة ألم صدري حادة.","أبلغ الطبيب عن دوخة شديدة أو إغماء أو ألم صدري جديد."],counselingEn:["Do not stop or change antihypertensive therapy independently; monitor blood pressure as directed.","Leg elevation may help mild edema, but severe, sudden edema or edema with dyspnea needs assessment.","Its effect develops gradually; it is not rescue treatment for acute chest pain.","Report severe dizziness, syncope or new chest pain."],doseNoteAr:"تختلف الجرعة حسب العمر والاستطباب والاستجابة. النشرة المرجعية تذكر بدءاً شائعاً للبالغين 5 mg مرة يومياً وحداً أقصى 10 mg يومياً؛ قد يبدأ بعض المسنين أو الضعفاء أو مرضى الكبد بجرعة أقل. جرعات الأطفال لها حدود خاصة ولا تتجاوز 5 mg يومياً وفق النشرة المرجعية.",doseNoteEn:"Dose depends on age, indication and response. The referenced label gives a common adult starting dose of 5 mg once daily and a maximum of 10 mg/day; some older, frail or hepatically impaired patients may start lower. Pediatric dosing has specific limits and should not exceed 5 mg/day per the referenced label.",sources:[{title:"DailyMed – Amlodipine besylate tablets (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5866d1ee-631d-d09e-e063-6294a90abe01"}],review:"2026-12-25"},
 {id:"losartan",category:"cardiovascular",nameAr:"لوسارتان",nameEn:"Losartan",generic:"Losartan",aliases:["Cozaar","كوزار"],ingredients:["Losartan potassium"],classAr:"حاصر مستقبلات الأنجيوتنسين II (ARB)",classEn:"Angiotensin II receptor blocker (ARB)",mechanismAr:"يحصر مستقبلات AT1 للأنجيوتنسين II، فيقلل تضيق الأوعية وإفراز الألدوستيرون. قد يخفض الضغط ويقلل الألبومين/البروتين البولي في استطبابات محددة. حصر AT1 يقلل التضيق الوعائي وإفراز الألدوستيرون واحتباس الصوديوم والتنشيط الودي وإعادة تشكيل القلب. لا يثبط ACE ولا يمنع تحلل البراديكينين مباشرة، لذلك يكون السعال أقل شيوعاً من مثبطات ACE.",mechanismEn:"Blocks angiotensin II AT1 receptors, reducing vasoconstriction and aldosterone effects. It lowers blood pressure and can reduce urinary protein in selected indications. AT1 blockade reduces vasoconstriction, aldosterone release, sodium retention, sympathetic activation and cardiac remodelling. These drugs do not inhibit ACE or directly prevent bradykinin breakdown, so cough is less common than with ACE inhibitors.",indicationsAr:["ارتفاع ضغط الدم لدى البالغين والأطفال فوق 6 سنوات وفق النشرة.","تقليل خطر السكتة في بعض مرضى ارتفاع الضغط مع تضخم البطين الأيسر وفق خصائص المريض.","اعتلال الكلية السكري من النمط الثاني مع ارتفاع الكرياتينين والبيلة البروتينية لدى مرضى مختارين."],indicationsEn:["Hypertension in adults and children over 6 years according to labeling.","Stroke-risk reduction in selected hypertensive patients with left ventricular hypertrophy, subject to patient-specific considerations.","Diabetic nephropathy in selected patients with type 2 diabetes, elevated creatinine and proteinuria."],contraindicationsAr:["تحسس معروف للوسارتان أو مكونات المستحضر.","مشاركة أليسكيرين لدى مرضى السكري ممنوعة وفق النشرة المرجعية.","الحمل: قد تسبب أدوية منظومة الرينين-أنجيوتنسين أذية أو وفاة الجنين؛ أوقفها عند اكتشاف الحمل بتوجيه طبي عاجل."],contraindicationsEn:["Known hypersensitivity to losartan or product components.","Concomitant aliskiren in patients with diabetes is contraindicated in the referenced labeling.","Pregnancy: renin-angiotensin system drugs can cause fetal injury or death; discontinue promptly when pregnancy is detected under urgent clinical guidance."],adverseAr:["دوخة أو هبوط ضغط، خاصة مع نقص الحجم أو التجفاف.","ارتفاع البوتاسيوم وتغير وظائف الكلى.","قد يحدث ارتفاع بوتاسيوم شديد أو تدهور كلوي لدى المعرضين."],adverseEn:["Dizziness or hypotension, particularly with volume depletion or dehydration.","Hyperkalemia and changes in renal function.","Severe hyperkalemia or renal deterioration may occur in susceptible patients."],counselingAr:["راقب ضغط الدم والبوتاسيوم والكرياتينين بعد البدء أو تعديل الجرعة حسب عوامل الخطورة.","تجنب مكملات البوتاسيوم وبدائل الملح المحتوية عليه دون مراجعة.","أخبر الطبيب فوراً عند الحمل أو الاشتباه به.","تجنب مضادات الالتهاب غير الستيروئيدية المتكررة دون مراجعة، خاصة مع المدرات أو القصور الكلوي."],counselingEn:["Monitor blood pressure, potassium and creatinine after initiation or dose changes according to risk.","Do not use potassium supplements or potassium-containing salt substitutes without review.","Inform the prescriber promptly if pregnancy occurs or is suspected.","Avoid repeated NSAID use without review, especially with diuretics or kidney impairment."],doseNoteAr:"تختلف الجرعة حسب الاستطباب والعمر ووظائف الكلى والكبد وحالة الحجم. النشرة المرجعية تذكر 50 mg مرة يومياً جرعة معتادة للبالغين في ارتفاع الضغط؛ وجرعة بدء أطفال محسوبة بالوزن لا تتجاوز الحد المذكور بالنشرة. لا تعمم جرعة واحدة على كل الاستطبابات.",doseNoteEn:"Dose depends on indication, age, renal/hepatic function and volume status. The referenced label lists 50 mg once daily as a usual adult hypertension dose; pediatric initiation is weight-based with a label-defined maximum. Do not generalize one regimen to all indications.",sources:[{title:"DailyMed – Losartan potassium tablets (2026)",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3585fdcc-d22a-b0a6-e063-6294a90a9b0c"}],review:"2026-12-25"},
 {id:"atorvastatin",category:"cardiovascular",nameAr:"أتورفاستاتين",nameEn:"Atorvastatin",generic:"Atorvastatin",aliases:["Lipitor","أتور","ليبيتور"],ingredients:["Atorvastatin calcium"],classAr:"مثبط إنزيم HMG-CoA reductase (ستاتين)",classEn:"HMG-CoA reductase inhibitor (statin)",mechanismAr:"يثبط تنافسياً إنزيم HMG-CoA reductase في الكبد، فيقل تصنيع الكوليسترول ويزداد تعبير مستقبلات LDL، ما يخفض LDL-C والدهون الثلاثية بدرجات متفاوتة. انخفاض الكوليسترول داخل الخلية الكبدية يحفز زيادة مستقبلات LDL على سطحها، فتزداد إزالة LDL والبقايا الغنية بالكوليسترول من الدم. وقد ينخفض أيضاً تصنيع VLDL والدهون الثلاثية بدرجات تعتمد على الجرعة والاستجابة.",mechanismEn:"Competitively inhibits hepatic HMG-CoA reductase, reducing cholesterol synthesis and increasing LDL-receptor expression, thereby lowering LDL-C and triglycerides to varying degrees. Reduced hepatocyte cholesterol increases cell-surface LDL-receptor expression, enhancing clearance of circulating LDL and cholesterol-rich remnants. VLDL and triglyceride production may also decline in a dose- and response-dependent manner.",indicationsAr:["خفض LDL-C في فرط شحميات الدم الأولي واضطرابات شحمية محددة.","تقليل خطر الأحداث القلبية الوعائية لدى فئات مختارة عالية الخطورة.","فرط كوليسترول الدم العائلي متغاير أو متماثل الزيجوت لدى أعمار محددة وفق النشرة."],indicationsEn:["LDL-C reduction in primary hyperlipidemia and selected dyslipidemias.","Reduction of cardiovascular event risk in selected high-risk populations.","Heterozygous or homozygous familial hypercholesterolemia in specified age groups according to labeling."],contraindicationsAr:["تحسس معروف للأتورفاستاتين أو مكونات المستحضر.","القصور الكبدي الحاد أو التشمع غير المعاوض وفق النشرة المرجعية.","الحمل والرضاعة: لا يُستخدم عادةً أثناء الحمل، وتوصي النشرة المرجعية بعدم الإرضاع أثناء العلاج؛ يلزم قرار طبي."],contraindicationsEn:["Known hypersensitivity to atorvastatin or product components.","Acute liver failure or decompensated cirrhosis in the referenced labeling.","Pregnancy and lactation: generally avoid during pregnancy; the referenced label does not recommend breastfeeding during treatment and requires clinician review."],adverseAr:["ألم عضلي أو مفصلي واضطرابات هضمية.","ارتفاع إنزيمات الكبد؛ نادراً اعتلال عضلي أو انحلال الربيدات.","قد يرتفع سكر الدم لدى بعض المرضى."],adverseEn:["Myalgia, arthralgia and gastrointestinal symptoms.","Elevated liver enzymes; rarely myopathy or rhabdomyolysis.","Blood glucose may increase in some patients."],counselingAr:["أبلغ عن ألم عضلي غير مفسر أو ضعف أو بول داكن، خاصة مع الحمى أو التعب الشديد.","راجع التداخلات قبل إضافة مضاد حيوي ماكروليدي أو مضاد فطري آزولي أو أدوية أخرى تؤثر في CYP3A4.","استمر على الحمية والنشاط؛ الدواء لا يستبدل تعديل نمط الحياة.","لا توقفه عند تحسن تحليل الدهون دون مراجعة الطبيب."],counselingEn:["Report unexplained muscle pain or weakness or dark urine, especially with fever or marked fatigue.","Review interactions before adding macrolide antibiotics, azole antifungals or other CYP3A4-affecting medicines.","Continue diet and activity measures; medication does not replace lifestyle changes.","Do not stop solely because lipid results improve without prescriber review."],doseNoteAr:"تختلف الجرعة حسب خطورة القلب والأوعية والهدف العلاجي والتداخلات والتحمل. النشرة المرجعية تذكر للبالغين بدءاً شائعاً 10–20 mg مرة يومياً ومجالاً 10–80 mg يومياً؛ جرعات الأطفال محصورة باستطبابات وأعمار محددة، ولا تُعمم على جميع الأطفال.",doseNoteEn:"Dose depends on cardiovascular risk, treatment target, interactions and tolerability. The referenced label lists a common adult starting dose of 10–20 mg once daily and a range of 10–80 mg/day; pediatric use is restricted to specified indications and ages and must not be generalized.",sources:[{title:"DailyMed – Atorvastatin calcium tablets (revised 2026)",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8821431a-c387-4b75-9540-f92bd455e961"}],review:"2026-12-25"},
 {id:"pantoprazole",category:"gastrointestinal",nameAr:"بانتوبرازول",nameEn:"Pantoprazole",generic:"Pantoprazole",aliases:["Controloc","Protonix","كونترولوك","بروتونيكس"],ingredients:["Pantoprazole sodium"],classAr:"مثبط مضخة البروتون (PPI)",classEn:"Proton-pump inhibitor (PPI)",mechanismAr:"يثبط بشكل انتقائي وغير عكوس مضخة البروتون H+/K+-ATPase في الخلايا الجدارية المعدية، فيقل إفراز الحمض المعدي. يتراكم طليع الدواء في القنيات الإفرازية الحمضية للخلايا الجدارية ويتحول إلى وسيط فعال يرتبط تساهمياً بمضخة البروتون. تعطيل H+/K+-ATPase يمنع الخطوة النهائية لنقل +H إلى تجويف المعدة، ويستمر التأثير حتى تصنيع مضخات جديدة.",mechanismEn:"Selectively and irreversibly inhibits the gastric parietal-cell H+/K+-ATPase proton pump, reducing gastric acid secretion. The prodrug concentrates in acidic secretory canaliculi of parietal cells and converts to an active intermediate that covalently binds the proton pump. H+/K+-ATPase inactivation blocks the final step of H+ secretion until new pumps are synthesized.",indicationsAr:["علاج قصير الأمد لالتهاب المريء التآكلي المرتبط بالارتجاع المعدي المريئي.","المحافظة على شفاء التهاب المريء التآكلي لدى البالغين وفق النشرة.","حالات فرط الإفراز المرضي مثل متلازمة زولينجر-إليسون تحت إشراف طبي."],indicationsEn:["Short-term treatment of erosive esophagitis associated with GERD.","Maintenance of healing of erosive esophagitis in adults according to labeling.","Pathological hypersecretory conditions such as Zollinger-Ellison syndrome under medical supervision."],contraindicationsAr:["تحسس معروف للبانتوبرازول أو البنزإيميدازولات المستبدلة أو مكونات المستحضر.","مشاركة المنتجات المحتوية على rilpivirine ممنوعة وفق النشرة المرجعية.","الحذر عند الاستعمال الطويل أو عالي الجرعة، وعند وجود إسهال مستمر أو عوامل خطورة لنقص المغنيسيوم أو الكسور."],contraindicationsEn:["Known hypersensitivity to pantoprazole, substituted benzimidazoles or product components.","Concomitant rilpivirine-containing products are contraindicated in the referenced labeling.","Use caution with prolonged/high-dose therapy and in patients with persistent diarrhea or risk factors for hypomagnesemia or fractures."],adverseAr:["صداع وإسهال وغثيان وألم بطني.","قد يرتبط الاستخدام الطويل بنقص المغنيسيوم أو فيتامين B12 وبعض المخاطر العظمية والكلوية وفق عوامل المريض.","قد يحدث إسهال مرتبط بالمطثية العسيرة، خاصة لدى المرضى المنومين."],adverseEn:["Headache, diarrhea, nausea and abdominal pain.","Long-term use may be associated with hypomagnesemia, vitamin B12 deficiency and selected bone or renal risks depending on patient factors.","C. difficile-associated diarrhea may occur, particularly in hospitalized patients."],counselingAr:["لا تسحق أو تمضغ الأقراص متأخرة التحرر؛ تُبلع كاملة وفق النشرة.","استخدم أقل جرعة فعالة ولأقصر مدة مناسبة، وراجع الحاجة عند العلاج الطويل.","راجع الطبيب عند صعوبة البلع أو نقص وزن غير مفسر أو قيء دموي أو براز أسود أو إسهال شديد مستمر.","تحقق من التداخلات، خاصة rilpivirine وبعض أدوية امتصاصها يعتمد على حموضة المعدة."],counselingEn:["Do not crush or chew delayed-release tablets; swallow whole as directed by the label.","Use the lowest effective dose for the shortest appropriate duration and reassess prolonged therapy.","Seek assessment for dysphagia, unexplained weight loss, hematemesis, black stools or severe persistent diarrhea.","Review interactions, especially rilpivirine and medicines whose absorption depends on gastric acidity."],doseNoteAr:"تختلف الجرعة حسب الاستطباب والشكل والعمر. النشرة المرجعية للأقراص تذكر 40 mg مرة يومياً حتى 8 أسابيع لالتهاب المريء التآكلي لدى البالغين، وجرعات أطفال مرتبطة بالوزن من عمر 5 سنوات لاستطباب محدد؛ لا تُعمم هذه الجرعات على الارتجاع البسيط أو كل أشكال البانتوبرازول.",doseNoteEn:"Dose depends on indication, formulation and age. The referenced tablet label lists 40 mg once daily for up to 8 weeks for adult erosive esophagitis, with weight-based pediatric dosing from age 5 for that specific indication; do not generalize these regimens to uncomplicated reflux or all pantoprazole formulations.",sources:[{title:"DailyMed – Pantoprazole sodium delayed-release tablets (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fbd035d0-529c-6033-e053-6294a90abf07"}],review:"2026-12-25"}

,

 {id:"albuterol",category:"respiratory",nameAr:"ألبوتيرول (سالبوتامول)",nameEn:"Albuterol (Salbutamol)",generic:"Albuterol (Salbutamol)",aliases:["Ventolin","Proventil","فنتولين","سالبوتامول"],ingredients:["Albuterol sulfate"],classAr:"ناهض مستقبلات بيتا-2 قصير المفعول (SABA)",classEn:"Short-acting beta-2 agonist (SABA)",mechanismAr:"ينشط مستقبلات بيتا-2 في العضلات الملساء القصبية، فيرفع AMP الحلقي ويسبب ارتخاء القصبات وتخفيف التشنج القصبي. يرفع تنشيط β2 مستوى cAMP عبر adenylyl cyclase، ثم ينشط PKA ويقلل نشاط MLCK وتوافر الكالسيوم داخل العضلة الملساء، فيحدث ارتخاء قصبي سريع. وقد يحد أيضاً من تحرير بعض الوسائط من الخلايا البدينة.",mechanismEn:"Stimulates beta-2 receptors in bronchial smooth muscle, increasing cyclic AMP and producing bronchodilation. β2 activation raises cAMP through adenylyl cyclase, activating PKA and reducing MLCK activity and intracellular calcium availability in smooth muscle, producing rapid bronchodilation. It may also reduce release of selected mast-cell mediators.",indicationsAr:["علاج أو الوقاية من التشنج القصبي في أمراض الطرق الهوائية الانسدادية العكوسة.","الوقاية من التشنج القصبي المحرّض بالجهد وفق العمر والنشرة."],indicationsEn:["Treatment or prevention of bronchospasm in reversible obstructive airway disease.","Prevention of exercise-induced bronchospasm according to age and labeling."],contraindicationsAr:["تحسس معروف للألبوتيرول أو مكونات المستحضر.","التشنج القصبي العكسي بعد الاستنشاق يستدعي إيقاف المستحضر فوراً وتقييماً إسعافياً.","الحذر في اضطرابات النظم وأمراض القلب وفرط الدرقية والسكري ونقص البوتاسيوم."],contraindicationsEn:["Known hypersensitivity to albuterol or product components.","Paradoxical bronchospasm after inhalation requires immediate discontinuation and urgent assessment.","Use caution in arrhythmias, cardiovascular disease, hyperthyroidism, diabetes and hypokalemia."],adverseAr:["رجفان وصداع وعصبية وخفقان.","تسرع قلب أو اضطراب نظم ونقص بوتاسيوم، خاصة مع الجرعات العالية.","قد يحدث تشنج قصبي عكسي نادر لكنه خطير."],adverseEn:["Tremor, headache, nervousness and palpitations.","Tachycardia, arrhythmia or hypokalemia, particularly with high doses.","Rare but serious paradoxical bronchospasm may occur."],counselingAr:["تأكد من تقنية البخاخ وعدد البخات وطريقة التحضير والتنظيف حسب نوع الجهاز.","زيادة الحاجة إلى بخاخ الإنقاذ أو ضعف الاستجابة قد يشيران إلى سوء ضبط الربو ويستدعيان مراجعة عاجلة.","ليس بديلاً عن العلاج المضاد للالتهاب المحتوي على كورتيكوستيرويد عند الحاجة.","اطلب المساعدة إذا لم تتحسن صعوبة التنفس أو ازدادت بعد الاستنشاق."],counselingEn:["Check inhaler technique, actuation count, priming and cleaning instructions for the specific device.","Increasing rescue-inhaler use or reduced response may indicate poor asthma control and needs prompt review.","It does not replace indicated inhaled corticosteroid-containing anti-inflammatory treatment.","Seek urgent help if breathing does not improve or worsens after inhalation."],doseNoteAr:"الجرعة تعتمد على نوع البخاخ وتركيزه والعمر والاستطباب. النشرة المرجعية لبخاخ محدد تذكر بخّتين كل 4–6 ساعات عند الحاجة للمرضى من عمر 4 سنوات، لكن لا تُعمم ذلك على كل الأجهزة أو المستحضرات.",doseNoteEn:"Dose depends on inhaler device, strength, age and indication. One referenced aerosol label lists two inhalations every 4–6 hours as needed from age 4 years; do not generalize this to every device or product.",sources:[{title:"DailyMed – Albuterol sulfate inhalation aerosol (2026)",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fd0389e0-3713-42e0-8ef2-3bb97676fded"}],review:"2026-12-25"},
 {id:"montelukast",category:"respiratory",nameAr:"مونتيلوكاست",nameEn:"Montelukast",generic:"Montelukast",aliases:["Singulair","سينغولير"],ingredients:["Montelukast sodium"],classAr:"مضاد مستقبلات اللوكوترين CysLT1",classEn:"Cysteinyl leukotriene receptor (CysLT1) antagonist",mechanismAr:"يحصر مستقبلات CysLT1 التي ترتبط بها اللوكوترينات، فيقلل التقبض القصبي والوذمة وإفراز المخاط المرتبط بالالتهاب التحسسي. يمنع ارتباط LTC4 وLTD4 وLTE4 بمستقبل CysLT1، فيثبط مسارات التقبض القصبي وزيادة نفاذية الأوعية والوذمة وإفراز المخاط واجتذاب الخلايا الالتهابية. لا يحصر مستقبل H1 ولا يعمل كمسعف فوري للتشنج الحاد.",mechanismEn:"Blocks CysLT1 receptors, reducing leukotriene-mediated bronchoconstriction, edema and mucus secretion. It prevents LTC4, LTD4 and LTE4 from activating CysLT1, suppressing bronchoconstriction, vascular leakage, edema, mucus secretion and inflammatory-cell recruitment. It does not block H1 receptors or act as immediate rescue treatment for acute bronchospasm.",indicationsAr:["الوقاية والعلاج المزمن للربو وفق العمر والنشرة، وليس لعلاج النوبة الحادة.","الوقاية من التشنج القصبي المحرض بالجهد وفق العمر.","التهاب الأنف التحسسي في حالات مختارة فقط عند عدم الاستجابة أو عدم تحمل البدائل بسبب التحذير العصبي النفسي."],indicationsEn:["Asthma prophylaxis and chronic treatment according to age and labeling; not for acute attacks.","Prevention of exercise-induced bronchoconstriction according to age.","Allergic rhinitis only in selected patients who fail or cannot tolerate alternatives because of the neuropsychiatric warning."],contraindicationsAr:["تحسس معروف للمونتيلوكاست أو مكونات المستحضر.","وجود أعراض عصبية نفسية جديدة أو تغيرات سلوكية يستلزم إيقافه والتواصل الطبي فوراً وفق التحذير المربع.","لا يُستخدم لعلاج نوبة الربو الحادة أو كبديل عن موسع القصبات الإسعافي."],contraindicationsEn:["Known hypersensitivity to montelukast or product components.","New neuropsychiatric symptoms or behavioral changes require discontinuation and immediate contact with a healthcare professional under the boxed warning.","Not for treatment of an acute asthma attack or as a substitute for rescue bronchodilator therapy."],adverseAr:["صداع وألم بطني وأعراض تنفسية علوية.","تحذير مهم من أحداث عصبية نفسية: اضطراب النوم والكوابيس والقلق والاكتئاب وتغير السلوك وأفكار أو سلوك انتحاري.","قد تحدث تفاعلات تحسسية أو اضطرابات كبدية نادرة."],adverseEn:["Headache, abdominal pain and upper respiratory symptoms.","Important warning for neuropsychiatric events including sleep disturbance, nightmares, anxiety, depression, behavioral changes and suicidal thoughts or behavior.","Rare hypersensitivity or hepatic reactions may occur."],counselingAr:["ناقش التحذير العصبي النفسي مع المريض أو الأهل قبل الاستخدام وراقب تغيرات المزاج والسلوك والنوم.","أوقف الدواء واطلب تقييماً فورياً عند ظهور أعراض عصبية نفسية جديدة أو أفكار انتحارية.","ليس دواء إسعاف لنوبة الربو؛ يجب توفر خطة علاج إسعافي مناسبة.","في التهاب الأنف التحسسي لا يُفضّل على البدائل الآمنة عند وجود استجابة لها."],counselingEn:["Discuss the boxed neuropsychiatric warning with patients or caregivers before use and monitor mood, behavior and sleep.","Stop the medicine and seek immediate assessment if new neuropsychiatric symptoms or suicidal thoughts occur.","It is not rescue treatment for an acute asthma attack; maintain an appropriate rescue plan.","For allergic rhinitis, do not prefer it over effective safer alternatives."],doseNoteAr:"تختلف الجرعة حسب العمر والاستطباب والشكل الدوائي. لا تُستخدم جرعة واحدة لجميع الأعمار؛ اتبع النشرة الخاصة بالقرص أو المضغ أو الحبيبات، ولا تستخدم جرعة الربو لعلاج النوبة الحادة.",doseNoteEn:"Dose varies by age, indication and dosage form. Do not use one dose across age groups; follow the specific tablet, chewable or granule label, and never use it to treat an acute asthma attack.",sources:[{title:"DailyMed – Montelukast sodium tablets (2026)",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ba42b0a9-83f1-4283-a853-f99cdd0761b9"}],review:"2026-12-25"},
 {id:"diclofenac",category:"musculoskeletal",nameAr:"ديكلوفيناك",nameEn:"Diclofenac",generic:"Diclofenac",aliases:["Voltaren","Cataflam","فولتارين","كتافلام"],ingredients:["Diclofenac sodium","Diclofenac potassium"],classAr:"مضاد التهاب غير ستيروئيدي (NSAID)",classEn:"Nonsteroidal anti-inflammatory drug (NSAID)",mechanismAr:"يثبط إنزيمي COX-1 وCOX-2 ويقلل تصنيع البروستاغلاندينات؛ يخفف الألم والالتهاب لكنه قد يؤثر في حماية المعدة ووظيفة الكلى والتوازن الوعائي. انخفاض البروستاغلاندينات يقلل تحسس مستقبلات الألم ويحد من الوذمة والحمى. لكن تثبيط COX-1 يقلل أيضاً البروستاغلاندينات الواقية للمعدة والداعمة لتروية الكلى، كما يؤثر اختلاف توازن COX-1/COX-2 في الملف القلبي الوعائي لكل دواء.",mechanismEn:"Inhibits COX-1 and COX-2, reducing prostaglandin synthesis. It relieves pain and inflammation but can impair gastric protection, renal function and vascular balance. Lower prostaglandins reduce nociceptor sensitization, edema and fever. However, COX-1 inhibition also diminishes gastric-protective and renal-perfusion prostaglandins, while each drug's COX-1/COX-2 balance influences its cardiovascular profile.",indicationsAr:["تخفيف أعراض الفصال العظمي والتهاب المفاصل الروماتويدي.","تخفيف أعراض التهاب الفقار اللاصق وفق المستحضر.","الأشكال الموضعية لها استطبابات مختلفة ولا تُستبدل بالأشكال الفموية جرعةً بجرعة."],indicationsEn:["Relief of osteoarthritis and rheumatoid arthritis symptoms.","Relief of ankylosing spondylitis symptoms according to the product label.","Topical formulations have different indications and are not dose-interchangeable with oral products."],contraindicationsAr:["تحسس معروف للديكلوفيناك أو تفاعل ربو/شرى بعد الأسبرين أو NSAIDs.","جراحة مجازة الشريان التاجي في سياق الاستعمال المحيط بالجراحة وفق النشرة.","قرحة أو نزف هضمي فعال، مرض قلبي وعائي مهم، قصور كلوي أو كبدي شديد، أو الحمل المتأخر تستلزم تجنباً أو تقييماً متخصصاً حسب الحالة والنشرة."],contraindicationsEn:["Known diclofenac hypersensitivity or asthma/urticaria reaction after aspirin or other NSAIDs.","Use around coronary artery bypass graft surgery is contraindicated in the referenced labeling.","Active GI ulcer/bleeding, significant cardiovascular disease, severe renal/hepatic impairment or later pregnancy require avoidance or specialist assessment according to the product label."],adverseAr:["عسر هضم وألم بطني وغثيان وقرحة أو نزف هضمي قد يكون قاتلاً.","احتباس سوائل وارتفاع ضغط وتفاقم قصور القلب أو أحداث خثرية قلبية وعائية.","أذية كلوية أو ارتفاع إنزيمات الكبد وتفاعلات جلدية شديدة نادرة."],adverseEn:["Dyspepsia, abdominal pain, nausea and potentially fatal GI ulceration or bleeding.","Fluid retention, hypertension, worsening heart failure and cardiovascular thrombotic events.","Renal injury, elevated liver enzymes and rare severe skin reactions."],counselingAr:["استخدم أقل جرعة فعالة لأقصر مدة ممكنة، ولا تجمعه مع إيبوبروفين أو نابروكسين أو NSAID آخر.","اسأل عن القرحة والنزف والضغط والقلب والكلى والكبد والحمل ومضادات التخثر.","أوقفه واطلب المساعدة عند براز أسود أو قيء دموي أو ألم صدري أو ضيق نفس أو تورم شديد.","تحقق من المادة والشكل: الصوديوم والبوتاسيوم والموضعي والفموي ليست متطابقة."],counselingEn:["Use the lowest effective dose for the shortest duration; do not combine with ibuprofen, naproxen or another NSAID.","Screen for ulcer/bleeding, hypertension, cardiovascular, renal and hepatic disease, pregnancy and anticoagulants.","Stop and seek help for black stools, bloody vomit, chest pain, dyspnea or severe edema.","Verify salt and formulation: sodium, potassium, topical and oral products are not interchangeable."],doseNoteAr:"تختلف الجرعة بشدة حسب الملح والشكل والاستطباب والمخاطر. النشرة المرجعية للأقراص متأخرة التحرر تذكر استطبابات التهابات مفصلية ولا تعطي أساساً لتعميم جرعة واحدة على كل أشكال الديكلوفيناك؛ لا تنقل جرعة الأقراص إلى الحقن أو التحاميل أو الجل.",doseNoteEn:"Dosing varies substantially by salt, formulation, indication and risk. The referenced delayed-release tablet label covers selected arthritic indications and does not justify one universal diclofenac dose; never transfer tablet dosing to injections, suppositories or topical gel.",sources:[{title:"DailyMed – Diclofenac sodium delayed-release tablets (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ecccd98-4a18-4d03-8c3e-20bf1759e58c"}],review:"2026-12-25"},
 {id:"fluconazole",category:"antifungal",nameAr:"فلوكونازول",nameEn:"Fluconazole",generic:"Fluconazole",aliases:["Diflucan","ديفلوكان"],ingredients:["Fluconazole"],classAr:"مضاد فطري من زمرة التريازولات",classEn:"Triazole antifungal",mechanismAr:"يثبط إنزيم الفطر 14-ألفا ديميثيلاز المعتمد على CYP، فيعطل تصنيع الإرغوستيرول الضروري لغشاء الخلية الفطرية. يؤدي نقص الإرغوستيرول وتراكم ستيرولات غير طبيعية إلى اضطراب سيولة الغشاء الفطري ونفاذيته ووظائف بروتيناته الغشائية، فتضعف قدرة الخلية على النمو والتكاثر.",mechanismEn:"Inhibits fungal CYP-dependent 14-alpha-demethylase, disrupting ergosterol synthesis required for fungal cell membranes. Ergosterol depletion and accumulation of abnormal sterols disrupt fungal membrane fluidity, permeability and membrane-protein function, impairing cell growth and replication.",indicationsAr:["داء المبيضات الفموي والمريئي والمهبلي في حالات محددة وفق التشخيص.","التهاب السحايا بالمستخفيات والعدوى الفطرية الجهازية المختارة تحت إشراف اختصاصي.","الوقاية من المبيضات لدى فئات عالية الخطورة وفق البروتوكول."],indicationsEn:["Selected oropharyngeal, esophageal and vaginal candidiasis according to diagnosis.","Cryptococcal meningitis and selected systemic fungal infections under specialist care.","Candida prophylaxis in selected high-risk patients under protocol."],contraindicationsAr:["تحسس معروف للفلوكونازول أو مكونات المستحضر.","مشاركة بعض الأدوية المطيلة لـQT والمعتمدة على CYP3A4 مثل كينيدين أو بيموزيد أو إريثروميسين ممنوعة وفق النشرة.","الحذر في مرض الكبد واضطراب النظم وإطالة QT والقصور الكلوي والحمل."],contraindicationsEn:["Known hypersensitivity to fluconazole or product components.","Coadministration with selected QT-prolonging CYP3A4 substrates such as quinidine, pimozide or erythromycin is contraindicated in the referenced labeling.","Use caution in hepatic disease, arrhythmia/QT prolongation, renal impairment and pregnancy."],adverseAr:["غثيان وألم بطني وإسهال وصداع وطفح.","ارتفاع إنزيمات الكبد ونادراً أذية كبدية شديدة.","إطالة QT واضطراب نظم خطير لدى المرضى المعرضين."],adverseEn:["Nausea, abdominal pain, diarrhea, headache and rash.","Elevated liver enzymes and rare serious hepatic injury.","QT prolongation and serious arrhythmia in susceptible patients."],counselingAr:["راجع جميع الأدوية بسبب تثبيط CYP2C9 وCYP2C19 وCYP3A4؛ قد تستمر التداخلات عدة أيام بعد الإيقاف.","تحقق من وظائف الكلى لتحديد النظام، ومن وظائف الكبد عند وجود عوامل خطورة.","لا تعمم جرعة علاج المبيضات المهبلية على المبيضات الجهازية أو التهاب السحايا.","اطلب المساعدة عند يرقان أو طفح شديد أو خفقان أو إغماء."],counselingEn:["Review all medicines because fluconazole inhibits CYP2C9, CYP2C19 and CYP3A4; interactions may persist for several days after stopping.","Assess renal function for regimen selection and liver function when risk factors exist.","Do not generalize a vaginal-candidiasis regimen to systemic candidiasis or meningitis.","Seek help for jaundice, severe rash, palpitations or syncope."],doseNoteAr:"تعتمد الجرعة والمدة على نوع الفطر وموقع العدوى وشدتها والحساسية ووظيفة الكلى؛ بعض الاستطبابات تستخدم جرعة تحميل، وأخرى جرعة واحدة أو علاجاً مطولاً. لا توجد جرعة موحدة لكل حالات الفطريات.",doseNoteEn:"Dose and duration depend on organism, infection site/severity, susceptibility and renal function; some indications use a loading dose, while others use a single or prolonged regimen. There is no universal fluconazole dose for all fungal infections.",sources:[{title:"DailyMed – Fluconazole tablets (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eeeb82e1-d668-418e-9716-f8bcf72f80c0"}],review:"2026-12-25"},
 {id:"levothyroxine",category:"endocrine",nameAr:"ليفوثيروكسين",nameEn:"Levothyroxine",generic:"Levothyroxine",aliases:["Euthyrox","Eltroxin","Synthroid","يوثيروكس","إلتروكسين"],ingredients:["Levothyroxine sodium"],classAr:"هرمون درقي اصطناعي (T4)",classEn:"Synthetic thyroid hormone (T4)",mechanismAr:"يعوض هرمون الثيروكسين T4؛ يتحول جزء منه محيطياً إلى T3 الفعال ويرتبط بمستقبلات نووية تنظم التعبير الجيني والاستقلاب. بعد التحول المحيطي إلى T3 يرتبط الهرمون بمستقبلات نووية على DNA ويغير نسخ جينات الاستقلاب والنمو واستهلاك الأكسجين. يعيد التعويض الهرموني التغذية الراجعة السلبية على TSH.",mechanismEn:"Replaces thyroxine (T4); a portion is converted peripherally to active T3, which binds nuclear receptors and regulates gene expression and metabolism. After peripheral conversion to T3, the hormone binds nuclear receptors at DNA response elements and changes transcription of genes regulating metabolism, growth and oxygen consumption. Replacement restores negative feedback on TSH.",indicationsAr:["العلاج التعويضي لقصور الدرق الأولي أو الثانوي أو الثالثي الخلقي أو المكتسب.","كعلاج مساعد لكبت TSH في بعض حالات سرطان الدرق المتمايز وفق الخطة الاختصاصية.","لا يستخدم لإنقاص الوزن أو لعلاج السمنة لدى من لديهم وظيفة درقية طبيعية."],indicationsEn:["Replacement therapy for primary, secondary or tertiary congenital or acquired hypothyroidism.","Adjunctive TSH suppression in selected differentiated thyroid cancer under specialist management.","Not indicated for weight loss or obesity treatment in euthyroid patients."],contraindicationsAr:["قصور الكظر غير المعالج مانع مهم؛ يجب تصحيحه قبل البدء.","الحذر الشديد لدى المسنين ومرضى القلب الإقفاري أو اضطراب النظم؛ البدء والمعايرة فرديان.","فرط الجرعة قد يسبب سمية قلبية وعظمية، ولا يستخدم لعلاج غيبوبة الوذمة المخاطية فموياً."],contraindicationsEn:["Uncorrected adrenal insufficiency is a key contraindication and must be treated before initiation.","Use particular caution in older adults and patients with ischemic heart disease or arrhythmia; initiation and titration are individualized.","Overdosage can cause cardiac and skeletal toxicity; oral products are not for myxedema coma."],adverseAr:["عند زيادة الجرعة: خفقان وتسرع قلب ورجفان وأرق وتعرق ونقص وزن.","قد يزيد خطر الرجفان الأذيني والذبحة أو نقص كثافة العظم مع فرط التعويض المزمن.","نقص الجرعة يسبب استمرار أعراض قصور الدرق وارتفاع TSH."],adverseEn:["Excess dosing may cause palpitations, tachycardia, tremor, insomnia, sweating and weight loss.","Chronic overtreatment may increase atrial fibrillation, angina and bone-loss risk.","Underdosing may leave hypothyroid symptoms and elevated TSH."],counselingAr:["يؤخذ عادة على معدة فارغة قبل الإفطار بنصف ساعة إلى ساعة وبطريقة ثابتة يومياً.","افصل الحديد والكالسيوم ومضادات الحموضة وبعض الأدوية المتداخلة 4 ساعات على الأقل وفق النشرة.","لا تبدل العلامة أو التركيز دون مراجعة؛ يلزم متابعة TSH/Free T4 بعد التعديل حسب الطبيب.","أوقف البيوتين قبل تحاليل الدرق بالمدة المذكورة في النشرة لأنه قد يشوش النتائج."],counselingEn:["Take consistently on an empty stomach, usually 30–60 minutes before breakfast.","Separate iron, calcium, antacids and other interfering medicines by at least 4 hours according to labeling.","Do not change brand or strength without review; monitor TSH/free T4 after adjustments as directed.","Stop biotin before thyroid testing for the label-recommended interval because it can interfere with results."],doseNoteAr:"الجرعة فردية وتعتمد على العمر والوزن والحالة القلبية والحمل والأدوية والتحاليل؛ لا توجد جرعة ثابتة تصلح للجميع. قد يستغرق الوصول إلى الأثر الكامل 4–6 أسابيع، ولا تُعدل الجرعة اعتماداً على الأعراض وحدها.",doseNoteEn:"Dosing is individualized to age, weight, cardiovascular status, pregnancy, concomitant medicines and laboratory results; there is no one-size-fits-all dose. Full effect may take 4–6 weeks, and dose changes should not be based on symptoms alone.",sources:[{title:"DailyMed – Levothyroxine sodium tablets (2026)",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6108759a-783e-42ca-b078-6a3cd84ce901"}],review:"2026-12-25"},
 {id:"clopidogrel",category:"hematologic",nameAr:"كلوبيدوغريل",nameEn:"Clopidogrel",generic:"Clopidogrel",aliases:["Plavix","بلافيكس"],ingredients:["Clopidogrel bisulfate"],classAr:"مثبط مستقبلات P2Y12 المضاد للصفيحات",classEn:"P2Y12 platelet inhibitor",mechanismAr:"دواء أولي يتحول عبر CYP2C19 إلى مستقلب فعال يثبط مستقبل ADP P2Y12 على الصفيحات بشكل غير عكوس، فيقلل تجمع الصفيحات. يحتاج إلى تنشيط كبدي لتكوين مستقلب يثبط P2Y12 بشكل غير عكوس، فيمنع إشارات ADP التي تنشط GPIIb/IIIa وتدعم تجمع الصفيحات. تبقى الصفيحة المتأثرة مثبطة طوال عمرها الوظيفي.",mechanismEn:"A prodrug converted, mainly through CYP2C19, to an active metabolite that irreversibly inhibits platelet ADP P2Y12 receptors and reduces aggregation. Hepatic bioactivation forms a metabolite that irreversibly inhibits P2Y12, preventing ADP signalling that activates GPIIb/IIIa and promotes aggregation. The affected platelet remains inhibited for its functional lifespan.",indicationsAr:["المتلازمات الإكليلية الحادة ضمن خطة علاجية محددة، غالباً مع الأسبرين.","الوقاية الثانوية بعد احتشاء قلبي أو سكتة إقفارية حديثة أو مرض شرياني محيطي مثبت.","لا يبدأ ولا يوقف بعد الدعامة دون خطة طبيب القلب."],indicationsEn:["Acute coronary syndromes within a defined treatment plan, often with aspirin.","Secondary prevention after recent myocardial infarction, ischemic stroke or established peripheral arterial disease.","Do not initiate or discontinue after stenting without a cardiology plan."],contraindicationsAr:["نزف مرضي فعال مثل القرحة النازفة أو النزف داخل القحف.","تحسس معروف لكلوبيدوغريل أو أحد مكونات المستحضر.","الحذر في ضعف CYP2C19 أو النزف السابق أو الجراحة القريبة؛ الإيقاف المبكر قد يرفع خطر الأحداث القلبية."],contraindicationsEn:["Active pathological bleeding such as bleeding peptic ulcer or intracranial hemorrhage.","Known hypersensitivity to clopidogrel or product components.","Use caution with CYP2C19 poor metabolism, prior bleeding or upcoming surgery; premature discontinuation may increase cardiovascular events."],adverseAr:["نزف وكدمات ورعاف أو نزف هضمي وقد يكون مهدداً للحياة.","قلة صفيحات أو فرفرية قليلة الصفيحات الخثارية نادرة لكنها خطيرة.","قد تقل الفعالية لدى ضعيفي الاستقلاب عبر CYP2C19."],adverseEn:["Bleeding, bruising, epistaxis or gastrointestinal hemorrhage, potentially life-threatening.","Rare but serious thrombocytopenia or thrombotic thrombocytopenic purpura (TTP).","Effectiveness may be reduced in CYP2C19 poor metabolizers."],counselingAr:["لا توقفه من تلقاء نفسك، خاصة بعد تركيب دعامة؛ تواصل مع الطبيب قبل أي إجراء جراحي.","تجنب أوميبرازول وإيزوميبرازول وفق النشرة بسبب تثبيط CYP2C19؛ راجع بديل حماية المعدة مع الطبيب.","أبلغ عن براز أسود أو قيء دموي أو نزف لا يتوقف أو كدمات غير معتادة.","راجع جميع مضادات التخثر وNSAIDs والأسبرين بسبب زيادة خطر النزف."],counselingEn:["Never stop it independently, especially after stent placement; contact the prescriber before surgery.","Avoid omeprazole and esomeprazole according to labeling because of CYP2C19 inhibition; review gastroprotection alternatives with the prescriber.","Report black stools, bloody vomit, persistent bleeding or unusual bruising.","Review anticoagulants, NSAIDs and aspirin because bleeding risk may increase."],doseNoteAr:"تختلف الجرعة حسب المتلازمة الإكليلية أو الوقاية الثانوية وخطة الدعامة وخطر النزف. النشرة المرجعية تذكر تحميل 300 mg ثم 75 mg يومياً في بعض حالات ACS، و75 mg يومياً دون تحميل لبعض استطبابات الوقاية الثانوية؛ لا تعمم نظاماً واحداً على كل المرضى.",doseNoteEn:"Dose depends on ACS versus secondary prevention, stent strategy and bleeding risk. The referenced label lists a 300 mg loading dose followed by 75 mg daily for selected ACS settings, and 75 mg daily without loading for some secondary-prevention indications; do not generalize one regimen to all patients.",sources:[{title:"DailyMed – Clopidogrel bisulfate tablets (2026)",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=602d4863-a62e-24d8-e063-6394a90a359e"}],review:"2026-12-25"}

,

 {id:"apixaban",category:"cardiovascular",nameAr:"أبيكسابان",nameEn:"Apixaban",generic:"Apixaban",aliases:["Eliquis","إليكويس"],ingredients:["Apixaban"],classAr:"مضاد تخثر فموي مباشر مثبط للعامل Xa",classEn:"Direct oral factor Xa inhibitor",mechanismAr:"يثبط العامل Xa الحر والمرتبط بالخثرة، فيقل توليد الثرومبين وتشكيل الخثرة. يمنع تثبيط Xa مركب البروثرومبيناز من توليد الثرومبين بكفاءة، فتقل صناعة الفيبرين وتضخيم شلال التخثر وتنشيط الصفيحات بوساطة الثرومبين. لا يحتاج التثبيط المباشر للعامل Xa إلى مضاد الثرومبين.",mechanismEn:"Inhibits free and clot-bound factor Xa, reducing thrombin generation and clot formation. Factor Xa inhibition limits prothrombinase-mediated thrombin generation, reducing fibrin formation, coagulation amplification and thrombin-mediated platelet activation. Direct Xa inhibition does not require antithrombin.",indicationsAr:["خفض خطر السكتة والصمة الجهازية لدى البالغين المصابين بالرجفان الأذيني غير الصمامي.","علاج الخثار الوريدي العميق والصمة الرئوية والوقاية من نكسهما بعد العلاج الأولي.","الوقاية من الخثار بعد جراحة استبدال الورك أو الركبة."],indicationsEn:["Stroke and systemic embolism risk reduction in adults with nonvalvular atrial fibrillation.","Treatment of DVT and PE and prevention of recurrence after initial therapy.","VTE prophylaxis after hip or knee replacement."],contraindicationsAr:["نزف مرضي فعال مهم.","تحسس شديد معروف للمادة أو السواغات.","الإيقاف المبكر دون تغطية بديلة قد يزيد خطر الخثار؛ الإجراءات النخاعية تحتاج تخطيطاً متخصصاً."],contraindicationsEn:["Active pathological bleeding.","Serious hypersensitivity to apixaban or excipients.","Premature discontinuation without alternative coverage may increase thrombosis; neuraxial procedures require specialist planning."],adverseAr:["نزف وكدمات وفقر دم وقد يكون النزف شديداً أو مهدداً للحياة.","نزف هضمي أو أنفي.","ورم دموي شوكي/فوق الجافية نادر قد يسبب أذية عصبية دائمة."],adverseEn:["Bleeding, bruising and anemia; bleeding may be severe or life-threatening.","Gastrointestinal or nasal bleeding.","Rare spinal/epidural hematoma may cause permanent neurologic injury."],counselingAr:["لا توقفه من تلقاء نفسك؛ الانقطاع المبكر يزيد خطر الخثار والسكتة.","تحقق من العمر والوزن والكرياتينين والاستطباب قبل اختيار الجرعة.","تجنب الجمع غير المبرر مع مضادات التخثر أو مضادات الصفيحات أو NSAIDs.","أبلغ الطبيب قبل التخدير النخاعي أو الجراحة، واطلب المساعدة عند نزف غير معتاد أو براز أسود أو صداع شديد مفاجئ."],counselingEn:["Do not stop independently; premature interruption increases thrombosis and stroke risk.","Check age, weight, creatinine and indication before dosing.","Avoid unnecessary combination with anticoagulants, antiplatelets or NSAIDs.","Inform clinicians before spinal anesthesia or surgery; seek care for unusual bleeding, black stools or sudden severe headache."],doseNoteAr:"الجرعة حسب الاستطباب. في الرجفان الأذيني غير الصمامي: 5 mg مرتين يومياً، وتخفض إلى 2.5 mg مرتين يومياً عند تحقق اثنين على الأقل من: العمر ≥80 سنة، الوزن ≤60 kg، كرياتينين المصل ≥1.5 mg/dL. علاج DVT/PE يبدأ بنظام مختلف: 10 mg مرتين يومياً 7 أيام ثم 5 mg مرتين يومياً. لا تخلط الأنظمة ولا تعممها على الأطفال.",doseNoteEn:"Indication-specific dosing. For adult nonvalvular AF: 5 mg twice daily, reduced to 2.5 mg twice daily when at least two apply: age ≥80 years, weight ≤60 kg, serum creatinine ≥1.5 mg/dL. DVT/PE treatment differs: 10 mg twice daily for 7 days, then 5 mg twice daily. Do not interchange regimens or extrapolate to children.",sources:[{title:"DailyMed – ELIQUIS (apixaban) prescribing information, 2026",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a454cd24-0c6d-46e8-b1e4-197388606175"}],review:"2026-12-25"},
 {id:"bisoprolol",category:"cardiovascular",nameAr:"بيسوبرولول",nameEn:"Bisoprolol",generic:"Bisoprolol fumarate",aliases:["Concor","Zebeta","كونكور","زيبيتا"],ingredients:["Bisoprolol fumarate"],classAr:"حاصر مستقبلات بيتا-1 انتقائي للقلب",classEn:"Cardioselective beta-1 blocker",mechanismAr:"يحصر مستقبلات بيتا-1 القلبية بانتقائية نسبية، فيقلل سرعة القلب وقوة التقلص وإفراز الرينين؛ وقد تقل الانتقائية مع الجرعات الأعلى. يقلل حصر β1 إشارات cAMP ودخول الكالسيوم في خلايا القلب، فيبطئ العقدة الجيبية والتوصيل الأذيني البطيني ويخفض التقلص واستهلاك الأكسجين. كما يقل إفراز الرينين من الجهاز المجاور للكبيبات.",mechanismEn:"Relatively selectively blocks cardiac beta-1 receptors, reducing heart rate, contractility and renin release; selectivity decreases at higher doses. β1 blockade reduces cAMP signalling and calcium entry in cardiac cells, slowing sinus rate and AV conduction and lowering contractility and oxygen demand. Renin release from juxtaglomerular cells is also reduced.",indicationsAr:["ارتفاع ضغط الدم وفق النشرة المحلية والإرشادات.","يستخدم في بعض البلدان والمستحضرات ضمن علاج قصور القلب المزمن المستقر؛ تحقق من اعتماد المستحضر والبروتوكول المحلي."],indicationsEn:["Hypertension according to local labeling and guidelines.","Used in some countries and formulations for stable chronic heart failure; verify local authorization and protocol."],contraindicationsAr:["بطء قلب شديد أو حصار أذيني بطيني من الدرجة الثانية أو الثالثة دون ناظمة.","صدمة قلبية أو قصور قلب حاد غير معاوض.","الحذر في الربو والسكري واضطرابات الدوران؛ الانتقائية القلبية لا تلغي خطر التشنج القصبي."],contraindicationsEn:["Severe bradycardia or second-/third-degree AV block without a pacemaker.","Cardiogenic shock or acute decompensated heart failure.","Use caution in asthma, diabetes and peripheral vascular disease; cardioselectivity does not eliminate bronchospasm risk."],adverseAr:["بطء قلب وهبوط ضغط ودوخة وتعب وبرودة الأطراف.","قد يفاقم اضطرابات التوصيل أو قصور القلب عند البدء أو المعايرة غير المناسبة.","قد يخفي بعض علامات نقص السكر ويسبب تشنجاً قصبياً لدى المعرضين."],adverseEn:["Bradycardia, hypotension, dizziness, fatigue and cold extremities.","May worsen conduction disorders or heart failure with inappropriate initiation or titration.","May mask some hypoglycemia symptoms and cause bronchospasm in susceptible patients."],counselingAr:["لا توقفه فجأة؛ خفضه تدريجياً بإشراف طبي.","راقب النبض والضغط والدوخة أو الإغماء، وراجع الطبيب عند بطء شديد أو ضيق نفس جديد.","قد يخفي الخفقان كعلامة لنقص السكر.","تحقق من الاستطباب والتركيز والجرعة؛ مستحضرات قصور القلب المعتمدة تختلف حسب البلد."],counselingEn:["Do not stop abruptly; taper under medical supervision.","Monitor pulse, blood pressure, dizziness or syncope; seek review for marked bradycardia or new dyspnea.","May mask palpitations as a warning sign of hypoglycemia.","Verify indication, strength and dose; approved heart-failure formulations vary by country."],doseNoteAr:"في ارتفاع الضغط يبدأ كثيراً بـ 5 mg مرة يومياً وقد يعاير حسب الاستجابة؛ قد تلزم جرعة بدء أقل في القصور الكلوي/الكبدي أو لدى المسنين. لا تعمم نظام ارتفاع الضغط على قصور القلب، وراجع النشرة المحلية.",doseNoteEn:"For hypertension, many labels start at 5 mg once daily with titration by response; lower starting doses may be needed in renal/hepatic impairment or older adults. Do not transfer hypertension dosing to heart failure; verify local labeling.",sources:[{title:"DailyMed – Bisoprolol fumarate tablets prescribing information",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c3ee566c-74c4-45f4-a947-526a7313e326"}],review:"2026-12-25"},
 {id:"valsartan",category:"cardiovascular",nameAr:"فالسارتان",nameEn:"Valsartan",generic:"Valsartan",aliases:["Diovan","ديوفان"],ingredients:["Valsartan"],classAr:"حاصر مستقبلات الأنجيوتنسين II من النمط AT1 (ARB)",classEn:"Angiotensin II type 1 receptor blocker (ARB)",mechanismAr:"يحصر مستقبل AT1 للأنجيوتنسين II، فيقلل التقبض الوعائي وإفراز الألدوستيرون دون تثبيط ACE مباشرة. حصر AT1 يقلل التضيق الوعائي وإفراز الألدوستيرون واحتباس الصوديوم والتنشيط الودي وإعادة تشكيل القلب. لا يثبط ACE ولا يمنع تحلل البراديكينين مباشرة، لذلك يكون السعال أقل شيوعاً من مثبطات ACE.",mechanismEn:"Blocks angiotensin II AT1 receptors, reducing vasoconstriction and aldosterone secretion without directly inhibiting ACE. AT1 blockade reduces vasoconstriction, aldosterone release, sodium retention, sympathetic activation and cardiac remodelling. These drugs do not inhibit ACE or directly prevent bradykinin breakdown, so cough is less common than with ACE inhibitors.",indicationsAr:["ارتفاع ضغط الدم لدى البالغين والأطفال من عمر 6 سنوات وفق المستحضر.","قصور القلب لدى البالغين لتقليل الاستشفاء في المرضى المناسبين.","بعد احتشاء عضلة القلب لدى مرضى مختارين مع خلل وظيفة البطين الأيسر."],indicationsEn:["Hypertension in adults and children aged 6 years and older according to product labeling.","Heart failure in eligible adults to reduce hospitalization.","Selected post-MI patients with left ventricular dysfunction."],contraindicationsAr:["الحمل: حاصرات منظومة الرينين-أنجيوتنسين قد تسبب أذية أو وفاة الجنين؛ أوقفها عند اكتشاف الحمل وفق التوجيه الطبي.","مشاركة أليسكيرين لدى مرضى السكري ممنوعة وفق النشرة.","الحذر في فرط البوتاسيوم ونقص الحجم وتضيق الشريان الكلوي والقصور الكلوي."],contraindicationsEn:["Pregnancy: renin-angiotensin system blockers can cause fetal injury or death; discontinue when pregnancy is detected under medical direction.","Aliskiren coadministration in patients with diabetes is contraindicated in labeling.","Use caution with hyperkalemia, volume depletion, renal artery stenosis and renal impairment."],adverseAr:["دوخة وهبوط ضغط وتعب.","فرط بوتاسيوم وارتفاع الكرياتينين أو تدهور الوظيفة الكلوية لدى المعرضين.","وذمة وعائية نادرة وقد يحدث إسهال أو ألم بطني."],adverseEn:["Dizziness, hypotension and fatigue.","Hyperkalemia, increased creatinine or worsening renal function in susceptible patients.","Rare angioedema; diarrhea or abdominal pain may occur."],counselingAr:["راقب ضغط الدم والبوتاسيوم والكرياتينين بعد البدء أو تعديل الجرعة.","تجنب بدائل الملح الغنية بالبوتاسيوم أو مكملاته دون توجيه.","لا تجمعه روتينياً مع ACE inhibitor أو ARB آخر أو أليسكيرين.","يجب إبلاغ الطبيب فوراً عند الحمل أو تورم الوجه/اللسان أو دوخة شديدة."],counselingEn:["Monitor blood pressure, potassium and creatinine after initiation or dose changes.","Avoid potassium-containing salt substitutes or supplements unless directed.","Do not routinely combine with an ACE inhibitor, another ARB or aliskiren.","Inform the prescriber promptly about pregnancy, facial/tongue swelling or severe dizziness."],doseNoteAr:"تختلف الجرعة حسب الاستطباب. لارتفاع الضغط لدى البالغين تذكر النشرة نطاق بدء 80–160 mg مرة يومياً ونطاقاً حتى 320 mg يومياً؛ قصور القلب وبعد الاحتشاء لهما أنظمة مختلفة. جرعات الأطفال حسب الوزن وحدود قصوى خاصة. لا تنقل جرعة استطباب إلى آخر.",doseNoteEn:"Dose depends on indication. Adult hypertension labeling lists an 80–160 mg once-daily starting range and up to 320 mg daily; heart-failure and post-MI regimens differ. Pediatric dosing is weight-based with specific maximums. Do not transfer one indication's regimen to another.",sources:[{title:"DailyMed – Valsartan tablets prescribing information, revised 2026",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5afd7c3d-c66b-479c-bfd0-6c04658b157d"}],review:"2026-12-25"},
 {id:"dapagliflozin",category:"metabolic",nameAr:"داباغليفلوزين",nameEn:"Dapagliflozin",generic:"Dapagliflozin",aliases:["Forxiga","Farxiga","فورسيغا","فاركسغا"],ingredients:["Dapagliflozin"],classAr:"مثبط ناقل الصوديوم والغلوكوز المشترك 2 (SGLT2)",classEn:"Sodium-glucose cotransporter 2 (SGLT2) inhibitor",mechanismAr:"يثبط SGLT2 في النبيب القريب الكلوي، فيقل امتصاص الغلوكوز والصوديوم ويزيد طرحهما في البول؛ وله تأثيرات قلبية وكلوية تتجاوز خفض السكر. زيادة طرح الغلوكوز والصوديوم تسبب إدراراً أسموزياً وتغيراً في التغذية الراجعة الأنبوبية الكبيبية، ما يخفض الضغط داخل الكبيبة والحمل الحجمي. تساهم هذه التأثيرات الكلوية والديناميكية الدموية في المنافع القلبية والكلوية المستقلة جزئياً عن خفض السكر.",mechanismEn:"Inhibits renal proximal-tubule SGLT2, reducing glucose and sodium reabsorption and increasing urinary excretion; cardiorenal benefits extend beyond glucose lowering. Glucose and sodium excretion produce osmotic diuresis and alter tubuloglomerular feedback, lowering intraglomerular pressure and volume load. These renal and hemodynamic effects contribute to cardiorenal benefits partly independent of glucose lowering.",indicationsAr:["تحسين ضبط سكر الدم لدى البالغين المصابين بالسكري من النمط الثاني كإضافة للحمية والرياضة.","تقليل مخاطر تدهور مرض الكلى المزمن لدى فئات محددة حسب النشرة.","تقليل مخاطر الوفاة القلبية الوعائية أو الاستشفاء بسبب قصور القلب لدى فئات محددة."],indicationsEn:["Improvement of glycemic control in adults with type 2 diabetes as an adjunct to diet and exercise.","Reduction of selected chronic kidney disease progression risks according to labeling.","Reduction of cardiovascular death or heart-failure hospitalization in selected populations."],contraindicationsAr:["تحسس شديد سابق للداباغليفلوزين أو مكونات المستحضر.","لا يوصى به لتحسين سكر الدم في السكري من النمط الأول؛ قد يحدث الحماض الكيتوني حتى دون ارتفاع كبير للسكر.","قيّم eGFR وحالة الحجم قبل البدء؛ حدود الاستخدام تختلف حسب الاستطباب والنشرة."],contraindicationsEn:["History of serious hypersensitivity to dapagliflozin or product components.","Not recommended for glycemic control in type 1 diabetes; ketoacidosis may occur without marked hyperglycemia.","Assess eGFR and volume status before initiation; thresholds vary by indication and label."],adverseAr:["التهابات فطرية تناسلية والتهابات بولية؛ ونادراً التهاب حويضة وكلية أو غرغرينا فورنييه.","نقص حجم وهبوط ضغط وتجفاف، خاصة مع المسنين والمدرات والقصور الكلوي.","حماض كيتوني سكري قد يحدث بسكر طبيعي أو مرتفع قليلاً؛ ونقص سكر عند المشاركة مع الإنسولين أو السلفونيل يوريا."],adverseEn:["Genital mycotic and urinary tract infections; rarely pyelonephritis or Fournier gangrene.","Volume depletion, hypotension and dehydration, especially in older adults, diuretic users and renal impairment.","DKA may occur with normal or mildly elevated glucose; hypoglycemia risk increases with insulin or sulfonylureas."],counselingAr:["قيّم وظائف الكلى وحالة السوائل والضغط قبل البدء، وراجع المدرات.","علّم أعراض الحماض الكيتوني حتى لو لم يكن السكر مرتفعاً: غثيان وقيء وألم بطني وتنفس سريع وتعب.","يوقف مؤقتاً قبل الجراحة أو الصيام المطول وفق النشرة (عادةً قبل 3 أيام إن أمكن)، ويعاد بعد الاستقرار والتغذية.","اطلب تقييماً عاجلاً عند ألم أو تورم عجاني مع حمى أو توعك."],counselingEn:["Assess renal function, volume status and blood pressure before initiation; review diuretics.","Teach DKA symptoms even if glucose is not markedly elevated: nausea, vomiting, abdominal pain, rapid breathing and fatigue.","Withhold before surgery or prolonged fasting per labeling (usually 3 days when possible); restart only when stable and eating.","Urgently evaluate perineal pain or swelling with fever or malaise."],doseNoteAr:"تذكر النشرة المرجعية 5 mg مرة يومياً كبداية لتحسين ضبط السكر مع إمكانية الزيادة إلى 10 mg، و10 mg مرة يومياً لاستطبابات قلبية/كلوية محددة. حدود eGFR تختلف حسب الاستطباب والنسخة التنظيمية؛ لا تستخدم رقماً واحداً لكل الحالات.",doseNoteEn:"The referenced label lists 5 mg once daily initially for glycemic control, with possible increase to 10 mg, and 10 mg once daily for specified cardiorenal indications. eGFR thresholds vary by indication and label version; do not apply one cutoff to every use.",sources:[{title:"DailyMed – FARXIGA prescribing information, 06/2026",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=72ad22ae-efe6-4cd6-a302-98aaee423d69"}],review:"2026-12-25"},
 {id:"sertraline",category:"psychiatric",nameAr:"سيرترالين",nameEn:"Sertraline",generic:"Sertraline hydrochloride",aliases:["Zoloft","Lustral","لوسترال","زولفت"],ingredients:["Sertraline hydrochloride"],classAr:"مضاد اكتئاب من مثبطات استرداد السيروتونين الانتقائية (SSRI)",classEn:"Selective serotonin reuptake inhibitor (SSRI)",mechanismAr:"يثبط ناقل السيروتونين SERT ويزيد توفر السيروتونين المشبكي؛ قد يحتاج الأثر السريري الكامل عدة أسابيع. يزيد السيروتونين المشبكي سريعاً، لكن التحسن السريري يحتاج تكيفات لاحقة في حساسية المستقبلات والدوائر العصبية واللدونة المشبكية. لذلك لا يظهر كامل الأثر المضاد للاكتئاب أو القلق فور بدء تثبيط الناقل.",mechanismEn:"Inhibits the serotonin transporter (SERT), increasing synaptic serotonin; full clinical response may take several weeks. Synaptic serotonin rises promptly, but clinical improvement requires downstream adaptation in receptor sensitivity, neural circuits and synaptic plasticity. Full antidepressant or anxiolytic benefit therefore does not occur immediately after transporter inhibition.",indicationsAr:["اضطراب الاكتئاب الشديد.","الوسواس القهري واضطراب الهلع واضطراب ما بعد الصدمة والقلق الاجتماعي.","اضطراب ما قبل الطمث الاكتئابي وفق النشرة."],indicationsEn:["Major depressive disorder.","Obsessive-compulsive disorder, panic disorder, PTSD and social anxiety disorder.","Premenstrual dysphoric disorder according to labeling."],contraindicationsAr:["مشاركة مثبطات MAO أو استخدامها خلال 14 يوماً من إيقافها؛ ومشاركة بيموزيد ممنوعة وفق النشرة.","خطر متلازمة السيروتونين مع الأدوية السيروتونينية أو الترامادول أو الليثيوم أو التريبتانات أو لينيزوليد.","الحذر من الأفكار الانتحارية لدى الشباب، والهوس، ونقص الصوديوم والنزف."],contraindicationsEn:["Concomitant MAO inhibitors or use within 14 days of stopping them; pimozide coadministration is contraindicated in labeling.","Serotonin syndrome risk with serotonergic drugs, tramadol, lithium, triptans or linezolid.","Use caution for suicidality in young people, mania, hyponatremia and bleeding."],adverseAr:["غثيان وإسهال وجفاف فم وتعرق ورعاش واضطراب نوم أو نعاس.","اضطرابات جنسية وتأخر القذف أو نقص الرغبة.","متلازمة السيروتونين ونقص صوديوم الدم والنزف والهوس أو أفكار انتحارية؛ نادرة لكنها مهمة."],adverseEn:["Nausea, diarrhea, dry mouth, sweating, tremor, insomnia or somnolence.","Sexual dysfunction, delayed ejaculation or reduced libido.","Serotonin syndrome, hyponatremia, bleeding, mania or suicidal thoughts are less common but important."],counselingAr:["يؤخذ يومياً بانتظام؛ قد يحتاج التحسن عدة أسابيع، ولا توقفه فجأة.","راقب تدهور المزاج أو أفكار إيذاء النفس خاصة عند بدء العلاج أو تعديل الجرعة، واطلب مساعدة عاجلة عند ظهورها.","لا تجمعه مع أدوية سيروتونينية أو MAOI دون مراجعة التداخلات؛ انتبه للترامادول واللينيزوليد والتريبتانات.","راجع الطبيب عند هياج مع حرارة وتعرق ورجفان/تصلب أو نزف غير معتاد أو ارتباك شديد."],counselingEn:["Take consistently each day; benefit may take weeks and abrupt discontinuation can cause withdrawal symptoms.","Monitor mood worsening or self-harm thoughts, especially after initiation or dose changes; seek urgent help if they occur.","Do not combine with serotonergic agents or MAOIs without interaction review; note tramadol, linezolid and triptans.","Seek care for agitation with fever, sweating, tremor/rigidity, unusual bleeding or severe confusion."],doseNoteAr:"تختلف الجرعة حسب الاستطباب. النشرة المرجعية تذكر 50 mg يومياً كبداية للاكتئاب، و25 mg يومياً كبداية لبعض اضطرابات القلق ثم ترفع تدريجياً؛ الحد الأقصى 200 mg يومياً لمعظم الاستطبابات، بينما PMDD له أنظمة وحدود مختلفة. الاستخدام عند الأطفال لاستطبابات محددة فقط.",doseNoteEn:"Dose is indication-specific. The referenced label lists 50 mg daily initially for depression and 25 mg daily initially for selected anxiety disorders with titration; maximum is 200 mg daily for most indications, while PMDD has different regimens. Pediatric use is approved only for selected indications.",sources:[{title:"DailyMed – Sertraline hydrochloride tablets prescribing information",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=687ebdc4-6946-454e-8d46-3207488ccf32"}],review:"2026-12-25"}

,

 {id:"ramipril",category:"cardiovascular",nameAr:"راميبريل",nameEn:"Ramipril",generic:"Ramipril",aliases:["Tritace","Altace","تريتاس"],ingredients:["Ramipril"],classAr:"مثبط ACE",classEn:"ACE inhibitor",mechanismAr:"يثبط تحويل الأنجيوتنسين I إلى II ويقلل الألدوستيرون، فيوسع الأوعية ويخفض الضغط. يقل الأنجيوتنسين II والألدوستيرون واحتباس الصوديوم، بينما يقل تحلل البراديكينين وقد يزداد تأثيره الموسع للأوعية. يفسر تراكم البراديكينين احتمال السعال والوذمة الوعائية لدى بعض المرضى.",mechanismEn:"Inhibits angiotensin I conversion to II and reduces aldosterone, producing vasodilation and lower blood pressure. Angiotensin II, aldosterone and sodium retention fall, while bradykinin breakdown is reduced and its vasodilator effect may increase. Bradykinin accumulation explains the potential for cough and angioedema.",indicationsAr:["ارتفاع ضغط الدم.","تقليل مخاطر الأحداث القلبية الوعائية لدى مرضى مختارين.","قصور القلب بعد احتشاء القلب لدى مرضى مستقرين مختارين."],indicationsEn:["Hypertension.","Cardiovascular risk reduction in selected patients.","Heart failure after myocardial infarction in selected stable patients."],contraindicationsAr:["سوابق وذمة وعائية مرتبطة بمثبط ACE أو وذمة وعائية وراثية.","الحمل.","مشاركة ساكوبيتريل/فالسارتان خلال 36 ساعة؛ وأليسكيرين لدى مرضى السكري."],contraindicationsEn:["Previous ACE-inhibitor angioedema or hereditary angioedema.","Pregnancy.","Sacubitril/valsartan within 36 hours; aliskiren in diabetes."],adverseAr:["سعال جاف وهبوط ضغط.","فرط بوتاسيوم وارتفاع الكرياتينين.","وذمة وعائية نادرة وخطيرة."],adverseEn:["Dry cough and hypotension.","Hyperkalemia and increased creatinine.","Rare serious angioedema."],counselingAr:["راقب الضغط والبوتاسيوم والكرياتينين بعد البدء والتعديل.","تورم اللسان أو الحلق حالة إسعافية.","تجنب مكملات البوتاسيوم دون توجيه.","يمنع أثناء الحمل."],counselingEn:["Monitor BP, potassium and creatinine after initiation and titration.","Tongue or throat swelling is an emergency.","Avoid potassium supplements unless directed.","Contraindicated in pregnancy."],doseNoteAr:"تختلف الجرعة حسب الاستطباب ووظائف الكلى وحالة الحجم. النشرة تذكر بدءاً من 2.5 mg يومياً لارتفاع الضغط في المرضى المناسبين؛ للاستطبابات القلبية أنظمة مختلفة.",doseNoteEn:"Dose varies by indication, renal function and volume status. The label lists 2.5 mg daily as a hypertension starting dose in suitable patients; cardiovascular indications use different regimens.",sources:[{title:"DailyMed – Ramipril prescribing information",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d270b634-0d6d-4614-b223-a2af1e238c2f"}],review:"2026-12-26"},
 {id:"spironolactone",category:"cardiovascular",nameAr:"سبيرونولاكتون",nameEn:"Spironolactone",generic:"Spironolactone",aliases:["Aldactone","ألداكتون"],ingredients:["Spironolactone"],classAr:"مضاد مستقبلات القشرانيات المعدنية ومدر حافظ للبوتاسيوم",classEn:"Mineralocorticoid receptor antagonist and potassium-sparing diuretic",mechanismAr:"يحجب مستقبلات الألدوستيرون في الكلية، فيزيد طرح الصوديوم والماء ويقلل طرح البوتاسيوم. يقل تنشيط المستقبل المعدني القشري النووي، فينخفض تعبير ENaC ومضخة Na+/K+-ATPase في القناة الجامعة. يقل امتصاص الصوديوم ويقل طرح البوتاسيوم والهيدروجين؛ كما يفسر حصر مستقبل الأندروجين بعض آثاره الهرمونية.",mechanismEn:"Blocks renal aldosterone receptors, increasing sodium and water excretion while reducing potassium loss. Reduced nuclear mineralocorticoid-receptor activation lowers ENaC and Na+/K+-ATPase expression in the collecting duct. Sodium reabsorption and potassium/hydrogen secretion fall; androgen-receptor antagonism explains some endocrine effects.",indicationsAr:["قصور القلب مع انخفاض الكسر القذفي لدى مرضى مختارين.","ارتفاع ضغط مقاوم كعلاج إضافي.","فرط الألدوستيرونية الأولي والوذمة في حالات مختارة."],indicationsEn:["Selected patients with heart failure with reduced ejection fraction.","Add-on treatment for resistant hypertension.","Primary hyperaldosteronism and selected edema settings."],contraindicationsAr:["فرط بوتاسيوم الدم أو قصور كلوي شديد بحسب النشرة.","داء أديسون.","مشاركة إبليرينون."],contraindicationsEn:["Hyperkalemia or severe renal impairment according to labeling.","Addison's disease.","Concomitant eplerenone."],adverseAr:["فرط بوتاسيوم واضطراب نظم محتمل.","تدهور كلوي وهبوط ضغط.","تثدي واضطرابات طمث وتأثيرات جنسية."],adverseEn:["Hyperkalemia with possible arrhythmia.","Worsening renal function and hypotension.","Gynecomastia, menstrual and sexual effects."],counselingAr:["افحص البوتاسيوم والكرياتينين قبل البدء وخلال أسبوع ثم دورياً.","تجنب مكملات البوتاسيوم وبدائل الملح الغنية به.","أبلغ عن ضعف عضلي أو خفقان أو إغماء."],counselingEn:["Check potassium and creatinine before treatment, within one week, and periodically.","Avoid potassium supplements and potassium-containing salt substitutes.","Report muscle weakness, palpitations or syncope."],doseNoteAr:"لا توجد جرعة موحدة؛ تختلف حسب الاستطباب ووظائف الكلى والبوتاسيوم. في قصور القلب قد يبدأ 25 mg يومياً لمرضى مختارين مع مراقبة مبكرة.",doseNoteEn:"No universal dose; regimens vary by indication, renal function and potassium. Selected heart-failure patients may start at 25 mg daily with early monitoring.",sources:[{title:"DailyMed – Spironolactone prescribing information",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b68235bb-0940-4810-bbf4-2a7a0881de68"}],review:"2026-12-26"},
 {id:"pregabalin",category:"neurologic",nameAr:"بريغابالين",nameEn:"Pregabalin",generic:"Pregabalin",aliases:["Lyrica","ليريكا"],ingredients:["Pregabalin"],classAr:"مضاد اختلاج من زمرة الغابابنتينويدات",classEn:"Gabapentinoid anticonvulsant",mechanismAr:"يرتبط بالوحدة α2δ لقنوات الكالسيوم المعتمدة على الجهد ويقلل إطلاق نواقل عصبية استثارية؛ ليس ناهضاً لمستقبلات GABA. يقل دخول الكالسيوم قبل المشبكي عبر الارتباط بالوحدة α2δ، فيحد من إطلاق الغلوتامات والنورأدرينالين والمادة P في المسارات العصبية المفرطة النشاط. لا يعمل الدواء كناهض لمستقبل GABA رغم التشابه البنيوي.",mechanismEn:"Binds the α2δ subunit of voltage-gated calcium channels and reduces excitatory neurotransmitter release; it is not a GABA agonist. Binding to α2δ reduces presynaptic calcium entry and release of glutamate, norepinephrine and substance P in hyperactive neural pathways. The drug is not a GABA-receptor agonist despite structural similarity.",indicationsAr:["ألم الاعتلال العصبي السكري والألم التالي للهربس.","علاج مساعد للنوبات الجزئية وفق النشرة.","الألم العضلي الليفي في البلدان التي تعتمد هذا الاستطباب."],indicationsEn:["Diabetic neuropathy and postherpetic neuralgia.","Adjunctive treatment of partial-onset seizures according to labeling.","Fibromyalgia where approved."],contraindicationsAr:["تحسس معروف للمادة.","القصور الكلوي يتطلب تعديل الجرعة.","الحذر مع الأفيونات ومثبطات CNS والمرض التنفسي."],contraindicationsEn:["Known hypersensitivity.","Renal impairment requires dose adjustment.","Use caution with opioids, CNS depressants and respiratory disease."],adverseAr:["دوخة ونعاس وترنح وتشوش الرؤية.","وذمة محيطية وزيادة وزن.","تثبيط تنفسي مع الأفيونات وأفكار انتحارية محتملة."],adverseEn:["Dizziness, somnolence, ataxia and blurred vision.","Peripheral edema and weight gain.","Respiratory depression with opioids and possible suicidal thoughts."],counselingAr:["تجنب القيادة حتى معرفة تأثيره.","لا توقفه فجأة؛ خفض تدريجي حسب الخطة الطبية.","راجع الجرعة في القصور الكلوي.","اطلب المساعدة عند بطء التنفس أو النعاس الشديد."],counselingEn:["Avoid driving until effects are known.","Do not stop abruptly; taper as directed.","Adjust for renal impairment.","Seek help for slow breathing or severe sedation."],doseNoteAr:"تختلف الجرعة والحد الأعلى حسب الاستطباب ووظيفة الكلى؛ لا تستخدم جرعة فئوية واحدة.",doseNoteEn:"Dose and maximum vary by indication and renal function; no single class dose applies.",sources:[{title:"DailyMed – Pregabalin prescribing information, 09/2026",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d8ca08a5-92a1-4efa-9ecd-c228a1fb63a3"}],review:"2026-12-26"},
 {id:"gabapentin",category:"neurologic",nameAr:"غابابنتين",nameEn:"Gabapentin",generic:"Gabapentin",aliases:["Neurontin","نيورونتين"],ingredients:["Gabapentin"],classAr:"مضاد اختلاج ومسكن للألم العصبي",classEn:"Anticonvulsant and neuropathic pain agent",mechanismAr:"يرتبط بالوحدة α2δ لقنوات الكالسيوم المعتمدة على الجهد ويعدل إطلاق النواقل العصبية؛ لا يرتبط مباشرة بمستقبلات GABA. يقل دخول الكالسيوم قبل المشبكي عبر الارتباط بالوحدة α2δ، فيحد من إطلاق الغلوتامات والنورأدرينالين والمادة P في المسارات العصبية المفرطة النشاط. لا يعمل الدواء كناهض لمستقبل GABA رغم التشابه البنيوي.",mechanismEn:"Binds the α2δ subunit of voltage-gated calcium channels and modulates neurotransmitter release; it does not directly bind GABA receptors. Binding to α2δ reduces presynaptic calcium entry and release of glutamate, norepinephrine and substance P in hyperactive neural pathways. The drug is not a GABA-receptor agonist despite structural similarity.",indicationsAr:["الألم العصبي التالي للهربس لدى البالغين.","علاج مساعد للنوبات الجزئية لدى البالغين والأطفال من عمر 3 سنوات لبعض المستحضرات."],indicationsEn:["Postherpetic neuralgia in adults.","Adjunctive therapy for partial-onset seizures in adults and children aged 3 years and older for selected formulations."],contraindicationsAr:["تحسس معروف للمادة.","القصور الكلوي يتطلب تعديل الجرعة والفواصل.","الحذر مع الأفيونات ومثبطات CNS."],contraindicationsEn:["Known hypersensitivity.","Renal impairment requires dose and interval adjustment.","Use caution with opioids and CNS depressants."],adverseAr:["نعاس ودوخة وترنح وتعب.","وذمة محيطية.","تثبيط تنفسي مع الأفيونات؛ الإيقاف المفاجئ قد يزيد خطر الاختلاجات."],adverseEn:["Somnolence, dizziness, ataxia and fatigue.","Peripheral edema.","Respiratory depression with opioids; abrupt discontinuation may increase seizure risk."],counselingAr:["افصل مضادات الحموضة Al/Mg ساعتين على الأقل.","لا توقفه فجأة؛ الخفض التدريجي مهم.","تجنب القيادة حتى معرفة التأثير.","راقب النعاس الشديد أو بطء التنفس."],counselingEn:["Separate Al/Mg antacids by at least two hours.","Do not stop abruptly; tapering is important.","Avoid driving until effects are known.","Monitor severe sedation or slow breathing."],doseNoteAr:"تختلف الجرعة حسب الاستطباب والعمر ووظيفة الكلى؛ لا تعمم نظام معايرة واحداً على كل المرضى.",doseNoteEn:"Dose varies by indication, age and renal function; do not generalize one titration schedule to all patients.",sources:[{title:"DailyMed – Gabapentin capsules prescribing information, 11/2026",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=507bf6d0-e7a2-413d-9848-cd2445a1411d"}],review:"2026-12-26"},
 {id:"glipizide",category:"metabolic",nameAr:"غليبيزيد",nameEn:"Glipizide",generic:"Glipizide",aliases:["Glucotrol"],ingredients:["Glipizide"],classAr:"خافض سكر فموي من السلفونيل يوريا",classEn:"Oral sulfonylurea antidiabetic",mechanismAr:"يرتبط بمستقبل SUR1 في قنوات KATP بخلايا بيتا البنكرياسية، فيحفز إفراز الإنسولين؛ يعتمد على وجود خلايا بيتا فعالة. إغلاق قناة KATP يسبب إزالة استقطاب خلية بيتا، فتفتح قنوات الكالسيوم المعتمدة على الجهد ويدخل Ca2+ الذي يحفز اندماج حبيبات الإنسولين مع الغشاء. لذلك يعتمد التأثير على وجود خلايا بيتا فعالة وقد يسبب نقص السكر.",mechanismEn:"Binds SUR1 on pancreatic beta-cell KATP channels and stimulates insulin release; requires functioning beta cells. KATP-channel closure depolarizes the beta cell, opening voltage-dependent calcium channels. Calcium influx triggers insulin-granule exocytosis; efficacy requires functioning beta cells and hypoglycemia can result.",indicationsAr:["تحسين ضبط سكر الدم لدى مرضى السكري من النمط الثاني مع الحمية والرياضة.","لا يستخدم للسكري من النمط الأول أو الحماض الكيتوني."],indicationsEn:["Improves glycemic control in type 2 diabetes alongside diet and exercise.","Not for type 1 diabetes or diabetic ketoacidosis."],contraindicationsAr:["السكري من النمط الأول أو الحماض الكيتوني.","تحسس معروف للمادة.","الحذر لدى المسنين أو مرضى الكلى والكبد وسوء التغذية بسبب نقص السكر."],contraindicationsEn:["Type 1 diabetes or diabetic ketoacidosis.","Known hypersensitivity.","Use caution in older adults, renal/hepatic impairment and poor nutrition because of hypoglycemia."],adverseAr:["نقص سكر الدم وقد يكون شديداً أو مطولاً.","زيادة وزن واضطرابات هضمية.","طفح أو تفاعلات دموية/كبدية نادرة."],adverseEn:["Hypoglycemia, potentially severe or prolonged.","Weight gain and gastrointestinal symptoms.","Rare rash or hematologic/hepatic reactions."],counselingAr:["الشكل فوري التحرر يؤخذ عادة قبل الوجبة بنحو 30 دقيقة؛ تعليمات ممتد التحرر مختلفة.","لا تتجاوز الوجبات بعد الجرعة.","تعلم علامات نقص السكر وعلاجه، وراجع التداخلات الدوائية."],counselingEn:["Immediate-release tablets are generally taken about 30 minutes before a meal; extended-release instructions differ.","Do not skip meals after dosing.","Learn hypoglycemia recognition and treatment; review interactions."],doseNoteAr:"تختلف الجرعة حسب الشكل والاستجابة وخطر نقص السكر. النشرة للشكل الفوري تبدأ غالباً بـ 5 mg قبل الإفطار؛ لا تنقل جرعات الفوري إلى ممتد التحرر.",doseNoteEn:"Dose varies by formulation, response and hypoglycemia risk. The immediate-release label commonly starts at 5 mg before breakfast; do not transfer IR dosing to ER products.",sources:[{title:"DailyMed – Glipizide tablets prescribing information, 08/2026",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ccfa5a38-3f90-48f4-b226-51e91497c06f"}],review:"2026-12-26"}
,
 {"id":"tamsulosin","category":"urologic","nameAr":"تامسولوسين","nameEn":"Tamsulosin","generic":"Tamsulosin","aliases":["Flomax","Omnic","تامسولين"],"ingredients":["Tamsulosin hydrochloride"],"classAr":"حاصر انتقائي لمستقبلات ألفا-1A في البروستاتا","classEn":"Selective alpha-1A adrenergic antagonist for BPH",mechanismAr:"يثبط مستقبلات ألفا-1A في العضلات الملساء بالبروستاتا وعنق المثانة، فيخفف المقاومة أمام جريان البول دون أن يعالج تضخم البروستاتا نفسه. حصر α1A يقلل تنبيه العضلات الملساء بالبروستاتا وعنق المثانة بالنورأدرينالين، فيخفض التوتر الديناميكي ومقاومة خروج البول. لا يؤثر مباشرة في حجم الغدة أو نموها التشريحي.",mechanismEn:"Blocks alpha-1A adrenergic receptors in prostatic and bladder-neck smooth muscle, reducing dynamic outlet resistance without shrinking the prostate. α1A blockade reduces norepinephrine-driven smooth-muscle tone in the prostate and bladder neck, lowering dynamic outlet resistance. It does not directly change prostate size or anatomical growth.","indicationsAr":["تخفيف أعراض وعلامات تضخم البروستاتا الحميد لدى الرجال."],"indicationsEn":["Relief of lower urinary tract symptoms associated with benign prostatic hyperplasia in men."],"contraindicationsAr":["تحسس شديد للتامسولوسين أو مكونات المستحضر.","الحذر عند انخفاض الضغط الانتصابي أو الإغماء السابق.","ليس علاجاً لارتفاع ضغط الدم ولا يعالج سرطان البروستاتا."],"contraindicationsEn":["Known serious hypersensitivity to tamsulosin or product components.","Use caution with orthostatic hypotension or prior syncope.","Not an antihypertensive and does not treat prostate cancer."],"adverseAr":["دوخة وهبوط ضغط انتصابي أو إغماء، خاصة عند البدء أو رفع الجرعة.","اضطرابات القذف، واحتقان أو التهاب الأنف.","متلازمة القزحية المرنة أثناء جراحة الساد."],"adverseEn":["Dizziness, orthostatic hypotension or syncope, especially after initiation or dose escalation.","Ejaculatory disorders and rhinitis.","Intraoperative floppy iris syndrome during cataract surgery."],"counselingAr":["يؤخذ بعد الوجبة نفسها يومياً وفق النشرة؛ لا تفتح الكبسولة أو تسحقها.","انهض ببطء، واطلب المساعدة عند الإغماء أو الدوار الشديد.","أخبر طبيب العيون قبل جراحة الساد حتى لو أوقفت الدواء.","راجع التداخلات مع مثبطات CYP3A4/2D6 وأدوية ضعف الانتصاب وخافضات الضغط."],"counselingEn":["Take after the same meal each day as directed; do not crush, chew or open capsules.","Rise slowly and seek review for syncope or severe dizziness.","Tell the ophthalmologist before cataract surgery, even if treatment has stopped.","Review CYP3A4/2D6 inhibitors, PDE5 inhibitors and other blood-pressure-lowering drugs."],"doseNoteAr":"جرعة النشرة الشائعة 0.4 mg مرة يومياً بعد الوجبة نفسها بنحو نصف ساعة؛ قد ترفع إلى 0.8 mg بعد 2–4 أسابيع عند عدم الاستجابة وفق تقييم الطبيب. لا تُستخدم هذه الجرعة خارج استطباب تضخم البروستاتا أو دون مراجعة النشرة المحلية.","doseNoteEn":"The label recommends 0.4 mg once daily about 30 minutes after the same meal; an increase to 0.8 mg may be considered after 2–4 weeks if response is inadequate. This is BPH-specific and must be checked against the local product label.","sources":[{"title":"DailyMed – Tamsulosin hydrochloride capsules prescribing information","url":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=13a5032d-0be1-4001-916e-459f0b1a051d"}],"review":"2026-12-26"},
 {"id":"finasteride","category":"urologic","nameAr":"فيناستيرايد","nameEn":"Finasteride","generic":"Finasteride","aliases":["Proscar","Propecia","بروستاكير"],"ingredients":["Finasteride"],"classAr":"مثبط إنزيم 5-ألفا ريدكتاز","classEn":"5-alpha-reductase inhibitor",mechanismAr:"يثبط إنزيم 5-ألفا ريدكتاز من النمط الثاني ويقلل تحويل التستوستيرون إلى ثنائي هيدروتستوستيرون، ما يؤدي تدريجياً إلى تقليل حجم البروستاتا لدى بعض الرجال. انخفاض DHT داخل البروستاتا يقلل التحفيز الأندروجيني للنسيج الظهاري، فتحدث استجابة ضمورية تدريجية ويتناقص حجم الغدة والضغط على الإحليل. يتطلب ذلك أشهراً ولا يحقق ارتخاءً فورياً للعضلات الملساء.",mechanismEn:"Inhibits type II 5-alpha-reductase, reducing conversion of testosterone to dihydrotestosterone and gradually reducing prostate volume in selected men. Lower intraprostatic DHT reduces androgen stimulation of epithelial tissue, leading to gradual involution and reduced prostate volume and urethral compression. This takes months and does not provide immediate smooth-muscle relaxation.","indicationsAr":["علاج أعراض تضخم البروستاتا الحميد لدى الرجال ذوي البروستاتا المتضخمة.","قد يستخدم مع حاصر ألفا لتقليل تقدم الأعراض لدى مرضى مختارين وفق النشرة."],"indicationsEn":["Treatment of symptomatic benign prostatic hyperplasia in men with an enlarged prostate.","May be combined with an alpha-blocker to reduce symptomatic progression in selected patients according to labeling."],"contraindicationsAr":["لا يستخدم لدى النساء أو الأطفال.","مضاد استطباب لدى الحامل أو من قد تكون حاملاً؛ لا تلمس الأقراص المكسورة أو المسحوقة.","تحسس للمادة أو مكونات المستحضر."],"contraindicationsEn":["Not indicated for females or pediatric patients.","Contraindicated in pregnancy; pregnant individuals or those who may be pregnant must not handle crushed or broken tablets.","Hypersensitivity to finasteride or product components."],"adverseAr":["ضعف الانتصاب أو انخفاض الرغبة الجنسية واضطرابات القذف.","ألم أو تضخم الثدي وطفح جلدي.","يخفض PSA بنحو 50% بعد عدة أشهر، ما يؤثر في تفسير الفحص."],"adverseEn":["Erectile dysfunction, decreased libido and ejaculatory disorders.","Breast tenderness/enlargement and rash.","Lowers PSA by about 50% after several months, affecting test interpretation."],"counselingAr":["التحسن بطيء وقد يحتاج ستة أشهر أو أكثر؛ لا يُحكم على الفعالية مبكراً.","أخبر الطبيب ومختبر PSA أنك تستخدم فيناستيرايد؛ يجب إنشاء خط أساس وتفسير النتائج وفق ذلك.","لا يُستخدم للوقاية من سرطان البروستاتا، وأي ارتفاع مؤكد في PSA يستلزم التقييم.","يُمنع تداول الأقراص المكسورة من الحامل أو من قد تكون حاملاً."],"counselingEn":["Symptom improvement is slow and may require six months or longer.","Tell clinicians and the PSA laboratory that finasteride is being used; establish and interpret PSA baselines accordingly.","It is not approved to prevent prostate cancer; a confirmed PSA rise requires evaluation.","Pregnant individuals or those who may be pregnant must not handle broken tablets."],"doseNoteAr":"لعلاج تضخم البروستاتا الحميد: 5 mg مرة يومياً مع الطعام أو بدونه وفق النشرة. لا تخلط جرعة 5 mg الخاصة بالبروستاتا مع مستحضرات 1 mg المخصصة لاستطبابات أخرى.","doseNoteEn":"For BPH, the labeled dose is 5 mg once daily with or without food. Do not confuse the 5-mg BPH product with 1-mg products used for other indications.","sources":[{"title":"DailyMed – Finasteride tablets prescribing information (professional label)","url":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?audience=professional&setid=a7a3af01-de3f-4cd4-ba05-a41ca0544ac2"}],"review":"2026-12-26"},
 {"id":"furosemide","category":"cardiovascular","nameAr":"فوروسيميد","nameEn":"Furosemide","generic":"Furosemide","aliases":["Lasix","Furosémide","لازيكس"],"ingredients":["Furosemide"],"classAr":"مدر بول عروي","classEn":"Loop diuretic",mechanismAr:"يثبط ناقل Na-K-2Cl في الجزء الصاعد الغليظ من عروة هنلي، فيزيد طرح الصوديوم والكلوريد والماء والبوتاسيوم. يضعف منع NKCC2 التدرج الأسموزي في لب الكلية ويزيد وصول الصوديوم للأنابيب البعيدة، فيرتفع طرح الماء والشوارد. كما يقل الجهد اللمعي الموجب في الجزء الصاعد الغليظ، فيزداد طرح الكالسيوم والمغنيسيوم.",mechanismEn:"Inhibits the Na-K-2Cl cotransporter in the thick ascending limb of the loop of Henle, increasing sodium, chloride, water and potassium excretion. NKCC2 inhibition weakens the renal medullary osmotic gradient and increases distal sodium delivery, raising water and electrolyte excretion. The lumen-positive potential in the thick ascending limb also falls, increasing calcium and magnesium loss.","indicationsAr":["الوذمة المرتبطة بقصور القلب أو أمراض الكبد أو الكلى وفق التقييم.","ارتفاع ضغط الدم في حالات مختارة أو عندما يلزم مدر أقوى."],"indicationsEn":["Edema associated with heart failure, hepatic disease or renal disease when clinically appropriate.","Selected hypertension cases when a potent diuretic is required."],"contraindicationsAr":["انقطاع البول.","تحسس معروف للفوروسيميد.","نقص شديد غير مصحح في الشوارد أو التجفاف يستلزم التقييم قبل العلاج."],"contraindicationsEn":["Anuria.","Known hypersensitivity to furosemide.","Severe uncorrected electrolyte depletion or dehydration requires assessment before treatment."],"adverseAr":["نقص حجم الدم وهبوط الضغط والتجفاف.","نقص البوتاسيوم أو الصوديوم أو المغنيسيوم وارتفاع حمض البول.","تدهور وظائف الكلى وارتفاع BUN عند نقص الحجم.","طنين أو ضعف سمع، خاصة مع الجرعات الوريدية السريعة أو القصور الكلوي أو أدوية سامة للأذن."],"adverseEn":["Volume depletion, hypotension and dehydration.","Hypokalemia, hyponatremia, hypomagnesemia and hyperuricemia.","Worsening renal function and increased BUN with volume depletion.","Tinnitus or hearing impairment, particularly with rapid IV dosing, renal impairment or other ototoxic drugs."],"counselingAr":["راقب الوزن والوذمة وضغط الدم والبول حسب خطة الطبيب.","تحتاج الشوارد والكرياتينين إلى متابعة، خاصة بعد بدء العلاج أو تعديل الجرعة.","خذ الجرعة الصباحية لتقليل التبول الليلي إن سمحت الخطة العلاجية.","راجع الطبيب عند دوخة شديدة أو تقلصات أو ضعف أو نقص واضح في البول أو طنين."],"counselingEn":["Monitor weight, edema, blood pressure and urine output as directed.","Electrolytes and renal function require monitoring, especially after initiation or dose changes.","Morning administration may reduce nocturia when consistent with the prescribed regimen.","Seek review for severe dizziness, cramps, weakness, markedly reduced urine or tinnitus."],"doseNoteAr":"لا توجد جرعة ثابتة لكل حالات الوذمة؛ تختلف حسب الاستطباب والاستجابة ووظائف الكلى والحالة الحجمية. يبدأ ويعاير طبياً بأقل جرعة فعالة، وتختلف جرعات الفم عن الحقن. لا تنقل جرعات الحقن إلى الأقراص.","doseNoteEn":"There is no single dose for all edema states; dosing depends on indication, response, renal function and volume status. Initiate and titrate clinically to the lowest effective dose. Oral and injectable regimens are not interchangeable.","sources":[{"title":"DailyMed – Furosemide tablets prescribing information","url":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?audience=professional&setid=12719d48-49b8-422d-a7ae-9e3a29adbb50"}],"review":"2026-12-26"},
 {"id":"hydrochlorothiazide","category":"cardiovascular","nameAr":"هيدروكلوروثيازيد","nameEn":"Hydrochlorothiazide","generic":"Hydrochlorothiazide","aliases":["HCTZ","Hydrodiuril","Esidrix"],"ingredients":["Hydrochlorothiazide"],"classAr":"مدر بول من زمرة الثيازيدات","classEn":"Thiazide diuretic",mechanismAr:"يثبط ناقل الصوديوم والكلوريد في النبيب الملتوي البعيد، فيزيد طرح الصوديوم والماء وقد يزيد فقد البوتاسيوم والمغنيسيوم. زيادة وصول الصوديوم إلى القناة الجامعة تعزز تبادل الصوديوم بالبوتاسيوم، ما يفسر نقص البوتاسيوم المحتمل. كما يزيد امتصاص الكالسيوم نسبياً في النبيب البعيد ويقل طرحه البولي؛ ويقل الضغط على المدى الطويل عبر انخفاض المقاومة الوعائية.",mechanismEn:"Inhibits the sodium-chloride cotransporter in the distal convoluted tubule, increasing sodium and water excretion and potentially increasing potassium and magnesium loss. Increased distal sodium delivery promotes sodium-potassium exchange in the collecting duct, explaining potential hypokalemia. Calcium reabsorption rises relatively in the distal tubule and urinary calcium falls; long-term blood-pressure reduction also involves lower vascular resistance.","indicationsAr":["علاج ارتفاع ضغط الدم منفرداً أو مع أدوية أخرى.","الوذمة المرتبطة بقصور القلب أو بعض أمراض الكبد والكلى وفق التقييم."],"indicationsEn":["Treatment of hypertension alone or with other agents.","Edema associated with heart failure and selected hepatic or renal disorders."],"contraindicationsAr":["انقطاع البول.","تحسس للمادة أو لمشتقات السلفوناميد.","الحذر في القصور الكلوي أو الكبدي واضطرابات الشوارد."],"contraindicationsEn":["Anuria.","Hypersensitivity to hydrochlorothiazide or sulfonamide-derived drugs.","Use caution in renal or hepatic impairment and electrolyte disorders."],"adverseAr":["نقص بوتاسيوم أو صوديوم أو مغنيسيوم، وارتفاع حمض البول أو السكر.","هبوط ضغط ودوخة وتجفاف.","حساسية ضوئية؛ ارتبط الاستعمال التراكمي بزيادة خطر سرطان الجلد غير الميلانيني.","نادرًا: قصر نظر حاد أو زرق انسداد الزاوية."],"adverseEn":["Hypokalemia, hyponatremia or hypomagnesemia; hyperuricemia or hyperglycemia.","Hypotension, dizziness and dehydration.","Photosensitivity; cumulative exposure is associated with increased non-melanoma skin cancer risk.","Rare acute myopia or secondary angle-closure glaucoma."],"counselingAr":["راقب ضغط الدم والشوارد ووظائف الكلى وحمض البول والسكر بحسب الحالة.","ناقش الوقاية من الشمس وفحص الجلد عند الاستعمال الطويل.","ألم العين المفاجئ أو تشوش الرؤية الحاد يستلزمان تقييماً إسعافياً.","راجع مشاركة الليثيوم ومضادات الالتهاب وأدوية الضغط."],"counselingEn":["Monitor blood pressure, electrolytes, renal function, uric acid and glucose as appropriate.","Discuss sun protection and skin surveillance with long-term use.","Sudden eye pain or acute blurred vision requires urgent assessment.","Review concomitant lithium, NSAIDs and other antihypertensives."],"doseNoteAr":"للضغط، جرعة البدء الشائعة في النشرة للبالغين 25 mg يومياً؛ لا تعني زيادة الجرعة تحسناً متناسباً وقد تزيد اضطراب البوتاسيوم. تختلف جرعات الوذمة والأطفال، ويجب الرجوع للنشرة والاستطباب ووظائف الكلى.","doseNoteEn":"For adult hypertension, a common labeled initial dose is 25 mg daily. Higher doses may increase potassium loss without proportional benefit. Edema and pediatric regimens differ; verify indication, renal function and local labeling.","sources":[{"title":"DailyMed – Hydrochlorothiazide tablets prescribing information","url":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7e03988e-4bc3-4a68-a69c-dab2d568006a"}],"review":"2026-12-26"},
 {"id":"carbamazepine","category":"neurologic","nameAr":"كاربامازيبين","nameEn":"Carbamazepine","generic":"Carbamazepine","aliases":["Tegretol","Carbatrol","Equetro"],"ingredients":["Carbamazepine"],"classAr":"مضاد اختلاجات من حاصرات قنوات الصوديوم","classEn":"Antiseizure dibenzazepine sodium-channel blocker",mechanismAr:"يثبت قنوات الصوديوم المعتمدة على الجهد في الحالة غير الفعالة، فيحد من التفريغ العصبي المتكرر عالي التواتر وانتشار النبضات. يثبت قنوات الصوديوم في الحالة غير الفعالة ويؤخر عودتها إلى الحالة القابلة للتنشيط، محدثاً حصراً يعتمد على الجهد والتواتر. لذلك تتأثر العصبونات التي تطلق جهود فعل متكررة أكثر من النقل الطبيعي منخفض التواتر، فيحد انتشار التفريغ الصرعي.",mechanismEn:"Stabilizes voltage-gated sodium channels in the inactivated state, limiting high-frequency repetitive neuronal firing and propagation of impulses. It stabilizes sodium channels in the inactivated state and delays recovery to the activatable state, producing voltage- and frequency-dependent block. Repetitively firing neurons are affected more than normal low-frequency signalling, limiting seizure propagation.","indicationsAr":["أنواع محددة من النوبات الجزئية والتوترية الرمعية وفق النشرة.","ألم العصب ثلاثي التوائم، وليس مسكناً عاماً.","استطبابات نفسية محددة حسب النشرة المحلية والتقييم الاختصاصي."],"indicationsEn":["Selected partial and generalized tonic-clonic seizure types according to labeling.","Trigeminal neuralgia; it is not a general analgesic.","Selected psychiatric indications according to local labeling and specialist assessment."],"contraindicationsAr":["تثبيط نقي العظم سابق أو تحسس شديد للكاربامازيبين أو مضادات الاكتئاب ثلاثية الحلقات.","استخدام مثبطات MAO خلال 14 يوماً السابقة.","الحذر في اضطرابات التوصيل القلبي والمرض الكبدي أو الدموي."],"contraindicationsEn":["Prior bone-marrow depression or serious hypersensitivity to carbamazepine or tricyclic compounds.","MAOI use within the preceding 14 days.","Use caution with cardiac conduction disease and hepatic or hematologic disorders."],"adverseAr":["دوخة ونعاس وازدواج رؤية وترنح وغثيان.","نقص صوديوم الدم.","طفح جلدي شديد قد يشمل SJS/TEN، خاصة في بداية العلاج؛ قد يلزم فحص HLA-B*1502 لدى مجموعات وراثية معينة.","قلة كريات أو فقر دم لاتنسجي أو سمية كبدية نادرة لكنها خطيرة."],"adverseEn":["Dizziness, somnolence, diplopia, ataxia and nausea.","Hyponatremia.","Serious cutaneous reactions including SJS/TEN, particularly early in treatment; HLA-B*1502 testing may be indicated in genetically at-risk populations.","Rare but serious leukopenia, aplastic anemia and hepatic toxicity."],"counselingAr":["لا توقف الدواء فجأة؛ قد يؤدي ذلك إلى تفاقم الاختلاجات.","اطلب تقييماً فورياً عند طفح أو تقرحات فموية أو حمى أو التهاب حلق أو كدمات أو يرقان.","له تداخلات إنزيمية كثيرة وقد يخفض فعالية موانع الحمل وأدوية أخرى؛ راجع كل الأدوية.","قد تتطلب المعالجة تعداد دم ووظائف كبد وصوديوم ومستويات دوائية ومراجعة وراثية حسب الأصل."],"counselingEn":["Do not stop abruptly; withdrawal may worsen seizures.","Urgent review is needed for rash, mouth sores, fever, sore throat, bruising or jaundice.","It is a potent enzyme inducer and may reduce hormonal contraceptive and other drug effectiveness; review the full medication list.","Monitoring may include CBC, liver tests, sodium, drug levels and ancestry-informed pharmacogenetic assessment."],"doseNoteAr":"تختلف الجرعة بشدة حسب نوع الاختلاج والاستطباب والعمر والشكل الدوائي والتداخلات. ابدأ بجرعة منخفضة وزد تدريجياً وفق النشرة والاختصاصي؛ لا تنقل جرعة الأقراص إلى المعلق أو المستحضرات ممتدة التحرر. قد تفيد مراقبة المستوى المصلي.","doseNoteEn":"Dosing is indication-, age- and formulation-specific and is affected by many interactions. Start low and titrate gradually under specialist/label guidance. Do not transfer tablet schedules to suspension or extended-release products; serum-level monitoring may be useful.","sources":[{"title":"DailyMed – Carbamazepine tablets prescribing information","url":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6183e248-76a7-9a35-e063-6294a90a527d"}],"review":"2026-12-26"},
 {"id":"insulin-glargine","category":"metabolic","nameAr":"إنسولين غلارجين","nameEn":"Insulin glargine","generic":"Insulin glargine","aliases":["Lantus","Basaglar","Toujeo","Abasaglar","لانتوس"],"ingredients":["Insulin glargine"],"classAr":"نظير إنسولين قاعدي طويل المفعول","classEn":"Long-acting basal insulin analogue",mechanismAr:"يرتبط بمستقبلات الإنسولين ويخفض سكر الدم عبر زيادة التقاط الغلوكوز المحيطي وتثبيط إنتاجه الكبدي. يترسب بعد الحقن تحت الجلد ويعطي امتصاصاً ممتداً نسبياً؛ تختلف المستحضرات والتركيزات ولا تعد وحداتها أو أقلامها قابلة للتبادل تلقائياً. بعد الحقن تحت الجلد يتشكل مستودع يطلق الإنسولين تدريجياً، ثم ينشط مستقبل التيروزين كيناز ومسارات IRS/PI3K-Akt. يزداد انتقال GLUT4 إلى غشاء العضلات والدهون ويقل إنتاج الغلوكوز الكبدي وتحلل الدهون والبروتين.",mechanismEn:"Activates insulin receptors to lower glucose by increasing peripheral uptake and suppressing hepatic glucose production. It forms a subcutaneous depot with prolonged absorption; products and concentrations differ and are not automatically interchangeable. After subcutaneous injection a depot releases insulin gradually, then activates the receptor tyrosine kinase and IRS/PI3K-Akt pathways. GLUT4 translocation in muscle/adipose tissue increases while hepatic glucose production and lipolysis/proteolysis are suppressed.","indicationsAr":["تحسين ضبط سكر الدم لدى البالغين المصابين بالسكري من النمط الأول أو الثاني، ولدى الأطفال المصابين بالنمط الأول وفق النشرة الخاصة بالمستحضر."],"indicationsEn":["Improve glycemic control in adults with type 1 or type 2 diabetes and in pediatric patients with type 1 diabetes, according to the specific product label."],"contraindicationsAr":["نوبة نقص سكر الدم الحالية.","تحسس شديد للإنسولين غلارجين أو مكونات المستحضر.","لا يحقن وريدياً ولا يخلط أو يمدد مع إنسولين آخر في المحقنة نفسها.","تحقق من التركيز: U-100 وU-300 ليسا قابلين للتحويل بالقلم أو الجرعة دون تعليمات خاصة."],"contraindicationsEn":["Current episode of hypoglycemia.","Serious hypersensitivity to insulin glargine or product components.","Do not administer intravenously or mix/dilute with another insulin in the same syringe.","Verify concentration: U-100 and U-300 pens are not interchangeable without product-specific instructions."],"adverseAr":["نقص سكر الدم، وقد يكون شديداً أو مطولاً.","زيادة الوزن وتفاعلات موضع الحقن والحثل الشحمي.","نقص بوتاسيوم الدم، خاصة مع الإعطاء غير المناسب أو الجرعات العالية."],"adverseEn":["Hypoglycemia, which may be severe or prolonged.","Weight gain, injection-site reactions and lipodystrophy.","Hypokalemia, particularly with inappropriate administration or high doses."],"counselingAr":["يحقن تحت الجلد مرة يومياً في الوقت نفسه تقريباً حسب المنتج والخطة؛ لا توقف الإنسولين القاعدي دون توجيه طبي.","بدّل مواضع الحقن وافحص مظهر المحلول؛ لا تستخدمه إذا تغير لونه أو احتوى جسيمات.","تحقق من اسم المستحضر وتركيزه والقلم قبل كل حقنة، ولا تسحب من قلم الإنسولين بمحقنة.","علّم المريض التعرف إلى نقص السكر وعلاجه، واحتفظ بمصدر غلوكوز سريع وغلوكاغون عند وصفه.","لا تشارك الأقلام أو الإبر حتى مع تغيير الإبرة."],"counselingEn":["Inject subcutaneously once daily at approximately the same time as directed for the specific product; do not stop basal insulin without medical guidance.","Rotate injection sites and inspect the solution; do not use if discolored or particulate.","Verify product name, concentration and pen before every injection; never withdraw insulin from a pen with a syringe.","Teach recognition and treatment of hypoglycemia; keep rapid glucose available and glucagon if prescribed.","Never share pens or needles, even if the needle is changed."],"doseNoteAr":"لا توجد جرعة بدء واحدة تصلح للجميع؛ تختلف حسب نوع السكري والإنسولين السابق والوزن وسكر الدم وخطر نقص السكر. تُحوّل الجرعة وتُعاير طبياً مع مراقبة السكر. لا تستبدل U-100 بـU-300 أو العكس حسابياً دون تعليمات النشرة الخاصة بالمنتج.","doseNoteEn":"There is no universal starting dose; it depends on diabetes type, prior insulin, body weight, glucose and hypoglycemia risk. Conversion and titration require clinical supervision and glucose monitoring. Do not mathematically substitute U-100 and U-300 without product-specific labeling instructions.","sources":[{"title":"DailyMed – Basaglar (insulin glargine) prescribing information","url":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ad21db3-2b1c-4ed9-a687-bdd6a74d0aae"}],"review":"2026-12-26"},
 {"id":"lamotrigine","category":"neurologic","nameAr":"لاموتريجين","nameEn":"Lamotrigine","generic":"Lamotrigine","aliases":["Lamictal","Lamictal ODT","لاميكتال"],"ingredients":["Lamotrigine"],"classAr":"مضاد اختلاج ومثبت للمزاج","classEn":"Antiseizure medicine and mood stabilizer",mechanismAr:"يؤثر في قنوات الصوديوم المعتمدة على الجهد ويقلل إطلاق الغلوتامات؛ آليته الدقيقة في الاضطراب ثنائي القطب غير محسومة بالكامل. يثبت قنوات الصوديوم في الحالة غير الفعالة ويؤخر عودتها إلى الحالة القابلة للتنشيط، محدثاً حصراً يعتمد على الجهد والتواتر. لذلك تتأثر العصبونات التي تطلق جهود فعل متكررة أكثر من النقل الطبيعي منخفض التواتر، فيحد انتشار التفريغ الصرعي.",mechanismEn:"Modulates voltage-sensitive sodium channels and reduces glutamate release; its precise mechanism in bipolar disorder is not fully established. It stabilizes sodium channels in the inactivated state and delays recovery to the activatable state, producing voltage- and frequency-dependent block. Repetitively firing neurons are affected more than normal low-frequency signalling, limiting seizure propagation.","indicationsAr":["علاج مساعد لأنواع محددة من الاختلاجات لدى الأطفال والبالغين حسب العمر والنشرة.","التحويل إلى علاج أحادي في حالات مختارة من النوبات الجزئية لدى البالغين وفق النشرة.","المعالجة المديدة للمحافظة على استقرار الاضطراب ثنائي القطب من النمط الأول؛ ليس علاجاً مثبتاً للهوس الحاد."],"indicationsEn":["Adjunctive treatment of selected seizure types in children and adults according to age and labeling.","Conversion to monotherapy in selected adults with partial-onset seizures according to labeling.","Maintenance treatment of bipolar I disorder; not established for acute mania."],"contraindicationsAr":["تحسس للاموتريجين أو مكونات المستحضر.","طفح جلدي سابق مرتبط باللاموتريجين يستلزم عدم إعادة البدء عادةً إلا إذا رجحت الفائدة بوضوح وتحت إشراف اختصاصي.","الحذر الشديد عند المشاركة مع فالبروات أو عند تجاوز جرعة البدء أو سرعة المعايرة."],"contraindicationsEn":["Hypersensitivity to lamotrigine or product components.","A prior lamotrigine-associated rash generally precludes restarting unless benefits clearly outweigh risks under specialist supervision.","Use particular caution with valproate or excessive starting doses/rapid titration."],"adverseAr":["طفح جلدي قد يتطور إلى متلازمة ستيفنز جونسون أو انحلال البشرة السمي، غالباً خلال الأسابيع الأولى.","دوخة وازدواج رؤية وصداع وغثيان ونعاس وترنح.","تفاعلات فرط تحسس متعددة الأعضاء واضطرابات دموية نادرة وخطيرة."],"adverseEn":["Rash that may progress to Stevens-Johnson syndrome or toxic epidermal necrolysis, often in the first weeks.","Dizziness, diplopia, headache, nausea, somnolence and ataxia.","Rare serious multiorgan hypersensitivity and blood dyscrasias."],"counselingAr":["اتبع جدول المعايرة بدقة؛ لا تسرّع رفع الجرعة ولا تستخدم جدولاً واحداً لكل المرضى.","أوقف الدواء واطلب تقييماً عاجلاً عند ظهور طفح جديد، خاصة مع حمى أو تقرحات فموية أو تورم الوجه.","فالبروات يرفع تركيز اللاموتريجين، بينما الكاربامازيبين وبعض المحرضات تخفضه؛ يجب تعديل الجدول طبياً.","موانع الحمل المحتوية على الإستروجين قد تخفض التركيز، وقد يتغير المستوى عند بدءها أو إيقافها.","إذا انقطع العلاج عدة أيام، لا تعد إلى الجرعة السابقة تلقائياً؛ اطلب تعليمات إعادة المعايرة."],"counselingEn":["Follow the titration schedule exactly; do not accelerate dose increases or reuse one schedule for all patients.","Stop and seek urgent assessment for a new rash, especially with fever, mouth sores or facial swelling.","Valproate increases lamotrigine exposure, while carbamazepine and other inducers reduce it; dose schedules require clinical adjustment.","Estrogen-containing contraceptives may lower concentrations; levels can change when they are started or stopped.","After a treatment interruption, do not automatically resume the previous dose; obtain instructions for re-titration."],"doseNoteAr":"الجرعة والمعايرة تتغيران بشدة بحسب الاستطباب والعمر والأدوية المصاحبة ووظائف الكبد والكلى. تجاوز جرعة البدء أو سرعة الزيادة يرفع خطر الطفح الخطير. لا يمكن عرض جدول موحد آمن؛ ارجع إلى جداول النشرة لكل حالة مشاركة دوائية.","doseNoteEn":"Dose and titration vary substantially by indication, age, concomitant medicines and hepatic/renal function. Exceeding the recommended starting dose or escalation increases serious-rash risk. No single safe schedule applies; use the label table for each concomitant-drug scenario.","sources":[{"title":"DailyMed – Lamotrigine orally disintegrating tablets prescribing information","url":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=83297e2e-9199-4b3d-9f44-a921787758fe"}],"review":"2026-12-26"},
 {"id":"allopurinol","category":"musculoskeletal","nameAr":"ألوبورينول","nameEn":"Allopurinol","generic":"Allopurinol","aliases":["Zyloprim","Zyloric","ألوبيورينول"],"ingredients":["Allopurinol"],"classAr":"مثبط أوكسيداز الزانثين وخافض لتكوين حمض البول","classEn":"Xanthine oxidase inhibitor and urate-lowering therapy",mechanismAr:"يثبط أوكسيداز الزانثين فيقلل تصنيع حمض البول، ويخفض اليورات في الدم والبول عند المعايرة المناسبة. يستمر تثبيط الإنزيم عبر مستقلب أوكسيبيورينول طويل التأثير، فيقل تحويل الهيبوكسانثين والزانثين إلى حمض البول. تزداد طلائع أكثر ذوباناً نسبياً يمكن طرحها، ولا يذيب الدواء البلورات الموجودة مباشرة.",mechanismEn:"Inhibits xanthine oxidase, reducing uric acid production and lowering serum and urinary urate with appropriate titration. Inhibition persists through the long-lived metabolite oxypurinol, reducing conversion of hypoxanthine and xanthine to uric acid. More soluble precursors remain available for excretion; the drug does not directly dissolve existing crystals.","indicationsAr":["علاج النقرس المزمن وفرط حمض البول العرضي لدى البالغين وفق معايير بدء العلاج.","الوقاية من فرط حمض البول المرتبط ببعض علاجات الأورام.","حالات مختارة من حصيات أوكسالات الكالسيوم مع فرط طرح حمض البول وفق النشرة."],"indicationsEn":["Chronic gout and symptomatic hyperuricemia in adults when urate-lowering therapy is indicated.","Prevention of treatment-related hyperuricemia in selected malignancies.","Selected recurrent calcium oxalate stones with hyperuricosuria according to labeling."],"contraindicationsAr":["تحسس سابق للألوبورينول أو تفاعل جلدي شديد مرتبط به.","لا يبدأ لعلاج نوبة النقرس الحادة كمسكن؛ قرار الاستمرار أو البدء أثناء النوبة يتبع الإرشادات السريرية.","تعديل البدء والمعايرة ضروريان في القصور الكلوي؛ راقب الطفح وأعراض فرط التحسس."],"contraindicationsEn":["Prior serious hypersensitivity or severe cutaneous reaction to allopurinol.","It is not an analgesic for an acute gout flare; decisions about initiation or continuation during a flare should follow clinical guidance.","Starting dose and titration require adjustment in renal impairment; monitor for rash and hypersensitivity."],"adverseAr":["طفح جلدي؛ قد يحدث نادراً تفاعل فرط تحسس شديد أو DRESS أو SJS/TEN.","اضطرابات كبدية أو دموية نادرة.","قد تحدث نوبات نقرس في بداية خفض اليورات؛ توصى وقاية مضادة للالتهاب عند البدء وفق التقييم."],"adverseEn":["Rash; rare severe hypersensitivity including DRESS or SJS/TEN.","Rare hepatic or hematologic abnormalities.","Gout flares may occur when urate lowering begins; anti-inflammatory prophylaxis is recommended when appropriate."],"counselingAr":["ابدأ بجرعة منخفضة وارفع تدريجياً حتى هدف حمض البول مع مراعاة وظائف الكلى؛ لا تستخدم جرعة ثابتة للجميع.","أوقف الدواء واطلب تقييماً عاجلاً عند طفح أو تقرحات مخاطية أو حمى أو تورم الوجه.","قد يلزم فحص HLA-B*58:01 قبل البدء لدى مجموعات ذات خطر وراثي مرتفع بحسب الأصل والإرشادات المحلية.","تداخل خطير مع أزاثيوبرين وميركابتوبورين؛ يحتاج خفضاً كبيراً أو تجنباً ومراقبة اختصاصية.","لا يُستخدم لعلاج الألم الفوري في نوبة النقرس؛ الالتزام طويل الأمد مهم."],"counselingEn":["Start low and titrate toward the serum-urate target with renal function considered; one fixed dose is not suitable for everyone.","Stop and seek urgent review for rash, mucosal lesions, fever or facial swelling.","HLA-B*58:01 testing may be appropriate before initiation in genetically higher-risk populations according to ancestry and local guidance.","Major interaction with azathioprine and mercaptopurine; substantial dose reduction or avoidance and specialist monitoring are required.","It does not provide immediate pain relief for an acute gout flare; long-term adherence matters."],"doseNoteAr":"للنقرس مع وظيفة كلوية طبيعية، تبدأ النشرة غالباً بـ100 mg يومياً ثم ترفع بمقدار 100 mg أسبوعياً للوصول إلى حمض بول ≤6 mg/dL؛ البداية أقل في القصور الكلوي. الجرعة القصوى والتدرج يعتمدان على النشرة والاستطباب والمراقبة. ليست جرعة نوبة حادة.","doseNoteEn":"For gout with normal renal function, labeling commonly starts at 100 mg daily and increases by 100 mg weekly toward serum urate ≤6 mg/dL; lower starting doses are used in renal impairment. Maximum dose and titration depend on indication, label and monitoring. This is not an acute-flare dose.","sources":[{"title":"DailyMed – Allopurinol tablets prescribing information","url":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=19a138b8-d225-03e6-f762-abe71560204b"}],"review":"2026-12-26"},
 {"id":"duloxetine","category":"psychiatric","nameAr":"دولوكسيتين","nameEn":"Duloxetine","generic":"Duloxetine","aliases":["Cymbalta","Duzela","سيمبالتا"],"ingredients":["Duloxetine hydrochloride"],"classAr":"مثبط استرداد السيروتونين والنورأدرينالين","classEn":"Serotonin-norepinephrine reuptake inhibitor (SNRI)",mechanismAr:"يثبط ناقلات استرداد السيروتونين والنورأدرينالين مركزياً، فيزيد النقل العصبي المرتبط بالمزاج ومسارات تثبيط الألم النازلة. زيادة السيروتونين والنورأدرينالين تعزز المسارات النازلة المثبطة للألم من جذع الدماغ إلى القرن الخلفي للنخاع الشوكي، وتعدل معالجة الإشارات الحسية. كما تؤثر في شبكات المزاج والقلق.",mechanismEn:"Inhibits central serotonin and norepinephrine reuptake transporters, enhancing neurotransmission involved in mood and descending pain modulation. Higher serotonin and norepinephrine strengthen descending inhibitory pain pathways from brainstem to spinal dorsal horn and alter sensory processing. They also modulate mood and anxiety networks.","indicationsAr":["الاكتئاب الشديد لدى البالغين.","اضطراب القلق المعمم لدى البالغين والأطفال من عمر 7 سنوات وفق النشرة.","ألم الاعتلال العصبي المحيطي السكري لدى البالغين.","الألم العضلي الليفي لدى البالغين وبعض المراهقين، والألم العضلي الهيكلي المزمن لدى البالغين وفق النشرة."],"indicationsEn":["Major depressive disorder in adults.","Generalized anxiety disorder in adults and children aged 7 years and older according to labeling.","Diabetic peripheral neuropathic pain in adults.","Fibromyalgia in adults and selected adolescents, and chronic musculoskeletal pain in adults according to labeling."],"contraindicationsAr":["مشاركة مثبطات MAO أو البدء خلال 14 يوماً من إيقافها؛ وانتظر 5 أيام على الأقل بعد إيقاف دولوكسيتين قبل بدء MAOI.","تجنب في مرض كبدي مزمن أو تناول كحول كثيف، والقصور الكلوي الشديد وفق النشرة.","الحذر عند ارتفاع الضغط أو اضطراب ثنائي القطب أو الزرق ضيق الزاوية أو الاختلاجات."],"contraindicationsEn":["Concomitant MAOI use or initiation within 14 days of stopping an MAOI; allow at least 5 days after stopping duloxetine before starting an MAOI.","Avoid in chronic liver disease or substantial alcohol use and in severe renal impairment according to labeling.","Use caution with hypertension, bipolar disorder, narrow-angle glaucoma or seizure disorders."],"adverseAr":["غثيان وجفاف فم وإمساك وتعرق ونعاس أو أرق.","ارتفاع ضغط الدم أو هبوط وضعي وسقوط.","قد يسبب متلازمة السيروتونين أو نزفاً أو نقص صوديوم أو أذية كبدية نادرة.","قد تظهر أعراض انسحاب عند الإيقاف المفاجئ."],"adverseEn":["Nausea, dry mouth, constipation, sweating, somnolence or insomnia.","Blood-pressure elevation or orthostatic hypotension and falls.","Serotonin syndrome, bleeding, hyponatremia and rare hepatic injury may occur.","Discontinuation symptoms may occur after abrupt withdrawal."],"counselingAr":["تُبلع الكبسولة ممتدة التحرر كاملة؛ لا تسحق أو تمضغ أو تفتح.","راقب الضغط قبل العلاج وخلاله، وراجع فوراً اليرقان أو البول الداكن أو ألم أعلى البطن.","تجنب الجمع العشوائي مع أدوية سيروتونينية أو الترامادول أو MAOI؛ راجع خطر متلازمة السيروتونين.","قد يزيد خطر النزف مع مضادات التخثر أو الصفيحات ومضادات الالتهاب غير الستيرويدية.","لا توقفه فجأة؛ خفّض الجرعة تدريجياً وفق الخطة الطبية."],"counselingEn":["Swallow delayed-release capsules whole; do not crush, chew or open.","Monitor blood pressure before and during treatment; promptly assess jaundice, dark urine or upper abdominal pain.","Avoid unsupervised combinations with serotonergic agents, tramadol or MAOIs; review serotonin-syndrome risk.","Bleeding risk may increase with anticoagulants, antiplatelets and NSAIDs.","Do not stop abruptly; taper under the prescriber's plan."],"doseNoteAr":"الجرعة مرتبطة بالاستطباب: الاكتئاب والقلق قد يبدآن بـ30–60 mg/day، بينما ألم الاعتلال العصبي السكري غالباً 60 mg/day. الحد الأقصى يختلف حسب الاستطباب، ولا تعني زيادة الجرعة فائدة إضافية دائماً. لا تستخدم جدولاً واحداً لكل الحالات.","doseNoteEn":"Dosing is indication-specific: depression/anxiety may start at 30–60 mg/day, while diabetic neuropathic pain is commonly 60 mg/day. Maximum doses differ by indication and higher doses do not always add benefit. Do not apply one regimen to every condition.","sources":[{"title":"DailyMed – Duloxetine delayed-release capsules prescribing information","url":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fb37745f-fb40-4f7f-8143-ea1874c38e1b"}],"review":"2026-12-26"},
 {"id":"levetiracetam","category":"neurologic","nameAr":"ليفيتيراسيتام","nameEn":"Levetiracetam","generic":"Levetiracetam","aliases":["Keppra","Elepsia","كيبرا"],"ingredients":["Levetiracetam"],"classAr":"مضاد اختلاج يرتبط ببروتين الحويصلات المشبكية SV2A","classEn":"SV2A-binding antiseizure medicine",mechanismAr:"يرتبط ببروتين الحويصلات المشبكية SV2A، ويعدل تحرير النواقل العصبية؛ آلية تأثيره المضاد للاختلاج ليست مفهومة بالكامل. يرتبط SV2A على الحويصلات قبل المشبكية ويعدل دورة الحويصلة وإطلاق النواقل العصبية أثناء النشاط غير الطبيعي، فيحد من فرط التزامن وانتشار التفريغ الصرعي. الهدف الجزيئي معروف لكن التفاصيل التي تربطه بالاستجابة السريرية ما زالت غير مكتملة.",mechanismEn:"Binds synaptic vesicle protein SV2A and modulates neurotransmitter release; its antiseizure mechanism is not fully understood. It binds presynaptic SV2A and modulates vesicle cycling and neurotransmitter release during abnormal activity, limiting hypersynchrony and seizure spread. The molecular target is known, but the precise link to clinical seizure control remains incompletely defined.","indicationsAr":["النوبات الجزئية لدى الرضع من عمر شهر فما فوق والبالغين وفق النشرة.","علاج مساعد للنوبات الرمعية العضلية لدى عمر 12 سنة فما فوق في الصرع الرمعي العضلي اليفعي.","علاج مساعد للنوبات التوترية الرمعية المعممة لدى الأطفال من عمر 6 سنوات فما فوق والبالغين وفق النشرة."],"indicationsEn":["Partial-onset seizures in patients from 1 month of age and adults according to labeling.","Adjunctive treatment of myoclonic seizures from age 12 years in juvenile myoclonic epilepsy.","Adjunctive treatment of primary generalized tonic-clonic seizures from age 6 years and adults according to labeling."],"contraindicationsAr":["تحسس معروف لليفيتيراسيتام أو مكونات المستحضر.","تعديل الجرعة ضروري في القصور الكلوي.","الحذر عند وجود اضطرابات مزاجية أو سلوك عدواني أو أفكار انتحارية سابقة."],"contraindicationsEn":["Known hypersensitivity to levetiracetam or product components.","Dose adjustment is required in renal impairment.","Use caution with prior mood disorders, aggression or suicidal ideation."],"adverseAr":["نعاس ووهن ودوخة واضطراب التناسق.","تهيج أو عدوانية أو اكتئاب أو تغيرات سلوكية ونفسية، ونادراً أفكار انتحارية.","طفح جلدي أو فرط تحسس متعدد الأعضاء نادر وخطير."],"adverseEn":["Somnolence, asthenia, dizziness and coordination difficulties.","Irritability, aggression, depression or behavioral/psychiatric changes, rarely suicidal ideation.","Rare serious rash or multiorgan hypersensitivity."],"counselingAr":["لا توقف الدواء فجأة؛ يجب سحبه تدريجياً لتجنب الاختلاجات الانسحابية.","راقب تغير المزاج أو العدوانية أو الأفكار الانتحارية، خصوصاً عند البدء أو تعديل الجرعة.","تُعدّل الجرعة وفق تصفية الكرياتينين؛ راجع وظائف الكلى.","استخدم محلولاً فموياً وأداة قياس معايرة للأطفال الصغار حسب الوزن، وليس ملعقة منزلية.","تجنب القيادة حتى تعرف تأثير النعاس والدوخة."],"counselingEn":["Do not stop abruptly; withdraw gradually to reduce risk of withdrawal seizures.","Monitor mood changes, aggression or suicidal thoughts, especially after initiation or dose changes.","Adjust dosing according to creatinine clearance; review renal function.","Use oral solution and a calibrated measuring device for young children when weight-based dosing is required, not a household spoon.","Avoid driving until the effects of somnolence and dizziness are known."],"doseNoteAr":"الجرعة تختلف حسب نوع الاختلاج والعمر والوزن والشكل ووظيفة الكلى. للبالغين في النوبات الجزئية، تبدأ النشرة الشائعة بـ500 mg مرتين يومياً ثم تعاير تدريجياً؛ جرعات الأطفال محسوبة بالوزن وتختلف حسب العمر والنوع. لا تنقل جرعات الأقراص إلى المحلول دون حساب التركيز.","doseNoteEn":"Dosing varies by seizure type, age, weight, formulation and renal function. A common adult partial-onset starting regimen is 500 mg twice daily with gradual titration; pediatric regimens are weight- and age-specific. Do not transfer tablet doses to solution without concentration-based calculation.","sources":[{"title":"DailyMed – Levetiracetam tablets prescribing information","url":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e31c6830-4647-4481-b4f1-494a52c48b1b"}],"review":"2026-12-26"}
,
 {
  "id": "sitagliptin",
  "category": "metabolic",
  "nameAr": "سيتاغلبتين",
  "nameEn": "Sitagliptin",
  "generic": "Sitagliptin",
  "aliases": [
   "Januvia",
   "جانوفيا"
  ],
  "ingredients": [
   "Sitagliptin phosphate"
  ],
  "classAr": "مثبط إنزيم ديبيبتيديل ببتيداز-4 (DPP-4)",
  "classEn": "Dipeptidyl peptidase-4 (DPP-4) inhibitor",
  mechanismAr:"يثبط إنزيم DPP-4، فيطيل فعالية الإنكريتينات GLP-1 وGIP المعتمدة على الغلوكوز، ويزيد إفراز الإنسولين ويخفض الغلوكاغون عند ارتفاع السكر. إطالة بقاء GLP-1 وGIP تزيد إفراز الإنسولين وتثبط الغلوكاغون بطريقة تعتمد على ارتفاع الغلوكوز، فيتحسن ضبط السكر دون دفع إفراز الإنسولين بالقدر نفسه عند انخفاضه.",
  mechanismEn:"Inhibits DPP-4, prolonging glucose-dependent incretin activity (GLP-1 and GIP), increasing insulin release and reducing glucagon when glucose is elevated. Prolonged GLP-1 and GIP activity increases insulin and suppresses glucagon in a glucose-dependent manner, improving glycemia without driving insulin secretion to the same extent when glucose is low.",
  "indicationsAr": [
   "تحسين ضبط سكر الدم لدى البالغين المصابين بالسكري من النمط الثاني كإضافة إلى الحمية والنشاط البدني، منفرداً أو مع أدوية أخرى."
  ],
  "indicationsEn": [
   "Improves glycemic control in adults with type 2 diabetes as an adjunct to diet and exercise, alone or with other agents."
  ],
  "contraindicationsAr": [
   "تحسس شديد سابق للسيتاغلبتين، بما في ذلك التأق أو الوذمة الوعائية.",
   "لا يستخدم لعلاج السكري من النمط الأول أو الحماض الكيتوني.",
   "تاريخ التهاب البنكرياس يستلزم تقييماً فردياً؛ لم تثبت سلامة الاستخدام في هذه الفئة."
  ],
  "contraindicationsEn": [
   "History of serious hypersensitivity to sitagliptin, including anaphylaxis or angioedema.",
   "Not for type 1 diabetes or diabetic ketoacidosis.",
   "A history of pancreatitis requires individualized assessment; safety in this population is not established."
  ],
  "adverseAr": [
   "التهاب البلعوم الأنفي وعدوى الطرق التنفسية العلوية والصداع.",
   "قد يحدث التهاب بنكرياس حاد، بما فيه أشكال نزفية أو ناخرة نادرة.",
   "ألم مفاصل شديد، فقاع جلدي، وفرط تحسس شديد نادر.",
   "نقص سكر الدم يزداد عند المشاركة مع الإنسولين أو السلفونيل يوريا."
  ],
  "adverseEn": [
   "Nasopharyngitis, upper respiratory tract infection and headache.",
   "Acute pancreatitis may occur, including rare hemorrhagic or necrotizing forms.",
   "Severe arthralgia, bullous pemphigoid and serious hypersensitivity are uncommon but important.",
   "Hypoglycemia risk increases when combined with insulin or sulfonylureas."
  ],
  "counselingAr": [
   "قيّم eGFR قبل البدء وبشكل دوري؛ يلزم تعديل الجرعة عند انخفاضه.",
   "راجع فوراً ألم البطن الشديد المستمر، خاصة إذا امتد إلى الظهر أو ترافق مع قيء.",
   "أوقفه واطلب تقييماً عند تورم الوجه أو صعوبة التنفس أو فقاعات جلدية.",
   "راقب السكر عند مشاركته مع الإنسولين أو السلفونيل يوريا."
  ],
  "counselingEn": [
   "Assess eGFR before treatment and periodically; dose reduction is required with renal impairment.",
   "Promptly assess persistent severe abdominal pain, especially radiating to the back or associated with vomiting.",
   "Stop and seek urgent assessment for facial swelling, breathing difficulty or blistering skin lesions.",
   "Monitor glucose when combined with insulin or a sulfonylurea."
  ],
  "doseNoteAr": "الجرعة المعتادة للبالغين 100 mg مرة يومياً. عند eGFR من 30 إلى أقل من 45 mL/min/1.73 m²: 50 mg يومياً؛ وعند eGFR أقل من 30 أو الغسيل: 25 mg يومياً. تحقق من النشرة المحلية ووظيفة الكلى.",
  "doseNoteEn": "Usual adult dose is 100 mg once daily. Reduce to 50 mg daily at eGFR 30 to <45 mL/min/1.73 m², and 25 mg daily at eGFR <30 or dialysis. Verify current local labeling and renal function.",
  "sources": [
   {
    "title": "DailyMed – Sitagliptin tablets prescribing information (revised 2026)",
    "url": "https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=1fcc6005-bf54-4212-859c-8358c23e9358&type=display"
   },
   {
    "title": "DailyMed – Sitagliptin tablets label",
    "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=983e9e14-e9bd-3136-e573-98b4dc67860b"
   }
  ],
  "review": "2026-12-26"
 },
 {
  "id": "empagliflozin",
  "category": "metabolic",
  "nameAr": "إمباغليفلوزين",
  "nameEn": "Empagliflozin",
  "generic": "Empagliflozin",
  "aliases": [
   "Jardiance",
   "جارديانس"
  ],
  "ingredients": [
   "Empagliflozin"
  ],
  "classAr": "مثبط ناقل الصوديوم والغلوكوز المشترك 2 (SGLT2)",
  "classEn": "Sodium-glucose cotransporter 2 (SGLT2) inhibitor",
  mechanismAr:"يثبط ناقل SGLT2 في النبيب القريب، فيزيد طرح الغلوكوز والصوديوم في البول، ويؤثر إيجابياً في نتائج قصور القلب والمرض الكلوي المزمن لدى فئات محددة. زيادة طرح الغلوكوز والصوديوم تسبب إدراراً أسموزياً وتغيراً في التغذية الراجعة الأنبوبية الكبيبية، ما يخفض الضغط داخل الكبيبة والحمل الحجمي. تساهم هذه التأثيرات الكلوية والديناميكية الدموية في المنافع القلبية والكلوية المستقلة جزئياً عن خفض السكر.",
  mechanismEn:"Inhibits SGLT2 in the proximal renal tubule, increasing urinary glucose and sodium excretion, with cardiorenal outcome benefits in selected heart-failure and chronic-kidney-disease populations. Glucose and sodium excretion produce osmotic diuresis and alter tubuloglomerular feedback, lowering intraglomerular pressure and volume load. These renal and hemodynamic effects contribute to cardiorenal benefits partly independent of glucose lowering.",
  "indicationsAr": [
   "تحسين ضبط سكر الدم لدى البالغين والأطفال من عمر 10 سنوات فأكثر المصابين بالسكري من النمط الثاني وفق النشرة.",
   "تقليل خطر الوفاة القلبية الوعائية لدى بالغين مصابين بالسكري من النمط الثاني ومرض قلبي وعائي مثبت.",
   "تقليل مخاطر الوفاة القلبية الوعائية والاستشفاء بسبب قصور القلب لدى البالغين.",
   "تقليل مخاطر تدهور المرض الكلوي المزمن لدى بالغين مختارين وفق معايير النشرة."
  ],
  "indicationsEn": [
   "Glycemic control in adults and children aged 10 years and older with type 2 diabetes, according to labeling.",
   "Reduces cardiovascular death in adults with type 2 diabetes and established cardiovascular disease.",
   "Reduces cardiovascular death and heart-failure hospitalization in adults with heart failure.",
   "Reduces progression-related outcomes in eligible adults with chronic kidney disease."
  ],
  "contraindicationsAr": [
   "تحسس شديد للمادة أو مكونات المستحضر.",
   "لا يوصى به لتحسين سكر الدم في السكري من النمط الأول بسبب خطر الحماض الكيتوني.",
   "قيّم حجم السوائل ووظيفة الكلى قبل البدء؛ حدود eGFR تختلف بحسب الاستطباب.",
   "لا يستخدم لعلاج الحماض الكيتوني السكري."
  ],
  "contraindicationsEn": [
   "Serious hypersensitivity to empagliflozin or product components.",
   "Not recommended for glycemic control in type 1 diabetes because of ketoacidosis risk.",
   "Assess volume status and renal function before initiation; eGFR thresholds vary by indication.",
   "Not a treatment for diabetic ketoacidosis."
  ],
  "adverseAr": [
   "التهابات فطرية تناسلية والتهابات بولية.",
   "نقص حجم وتجفاف وهبوط ضغط، خاصة مع المسنين أو المدرات.",
   "حماض كيتوني قد يحدث حتى دون ارتفاع شديد للسكر، خاصة أثناء المرض أو الصيام أو الجراحة.",
   "نقص سكر عند المشاركة مع الإنسولين أو السلفونيل يوريا؛ ونادراً التهاب حويضة وكلية أو غرغرينا فورنييه."
  ],
  "adverseEn": [
   "Genital mycotic infections and urinary tract infections.",
   "Volume depletion, dehydration and hypotension, particularly in older adults or those taking diuretics.",
   "Ketoacidosis can occur without marked hyperglycemia, especially during illness, fasting or surgery.",
   "Hypoglycemia with insulin or sulfonylureas; rare pyelonephritis or Fournier gangrene."
  ],
  "counselingAr": [
   "صحح نقص الحجم قبل البدء وراقب الضغط ووظيفة الكلى.",
   "علّم المريض علامات الحماض الكيتوني: غثيان، قيء، ألم بطني، تعب أو ضيق نفس، حتى لو لم يكن السكر مرتفعاً جداً.",
   "أوقفه مؤقتاً قبل الجراحة أو عند مرض حاد مع قلة تناول الطعام وفق النشرة وخطة الطبيب.",
   "راقب الالتهابات التناسلية والبولية، واطلب تقييماً عاجلاً عند ألم/تورم عجاني أو حمى شديدة.",
   "قد يلزم خفض الإنسولين أو السلفونيل يوريا لتقليل نقص السكر."
  ],
  "counselingEn": [
   "Correct volume depletion before initiation and monitor blood pressure and renal function.",
   "Teach ketoacidosis symptoms: nausea, vomiting, abdominal pain, fatigue or dyspnea, even without markedly elevated glucose.",
   "Withhold before surgery or during acute illness with reduced intake according to labeling and the prescriber's sick-day plan.",
   "Monitor genital and urinary infections; urgent assessment is required for perineal pain/swelling or severe systemic illness.",
   "Insulin or sulfonylurea doses may need review to reduce hypoglycemia."
  ],
  "doseNoteAr": "جرعة البدء/المعتادة للبالغين في استطبابات القلب والكلية والسكري 10 mg مرة صباحاً. قد ترفع إلى 25 mg يومياً لتحسين ضبط السكر لدى من يتحمل 10 mg؛ لا تعمم الزيادة على استطبابات القلب والكلية. الاستخدام السكري لدى الأطفال من عمر 10 سنوات له جرعة 10 mg وقد ترفع إلى 25 mg وفق النشرة.",
  "doseNoteEn": "The usual adult dose for heart-failure, CKD and type 2 diabetes indications is 10 mg once each morning. It may be increased to 25 mg for additional glycemic control in patients tolerating 10 mg; do not generalize this escalation to cardiorenal indications. Pediatric type 2 diabetes use from age 10 starts at 10 mg and may increase to 25 mg per labeling.",
  "sources": [
   {
    "title": "DailyMed – Jardiance (empagliflozin) prescribing information (revised 2026)",
    "url": "https://dailymed.awsprod.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=942a82a4-cbbd-4e44-9965-8d03f767912b&type=display"
   }
  ],
  "review": "2026-12-26"
 },
 {
  "id": "carvedilol",
  "category": "cardiovascular",
  "nameAr": "كارفيديلول",
  "nameEn": "Carvedilol",
  "generic": "Carvedilol",
  "aliases": [
   "Dilatrend",
   "Coreg",
   "ديلا تريند",
   "كوريغ"
  ],
  "ingredients": [
   "Carvedilol"
  ],
  "classAr": "حاصر مستقبلات ألفا-1 وبيتا الأدرينرجية",
  "classEn": "Non-selective beta- and alpha-1 adrenergic blocker",
  mechanismAr:"يحصر مستقبلات بيتا-1 وبيتا-2 وألفا-1، فيخفض النبض وقوة التقلص والمقاومة الوعائية، ويقلل الحمل القلبي. حصر β1 يقلل النبض والتقلص وإفراز الرينين، بينما حصر α1 يرخي الأوعية ويقلل المقاومة والحمولة البعدية. اجتماع الحصر الودي والتوسع الوعائي يخفف عبء القلب.",
  mechanismEn:"Blocks beta-1, beta-2 and alpha-1 adrenergic receptors, reducing heart rate, contractility and systemic vascular resistance. β1 blockade reduces heart rate, contractility and renin release, while α1 blockade relaxes vessels and lowers resistance and afterload. Combined sympathetic blockade and vasodilation reduce cardiac workload.",
  "indicationsAr": [
   "قصور القلب المزمن الخفيف إلى الشديد لدى المرضى المستقرين.",
   "خلل وظيفة البطين الأيسر بعد احتشاء عضلة القلب لدى مرضى مستقرين سريرياً.",
   "ارتفاع ضغط الدم وفق النشرة المحلية."
  ],
  "indicationsEn": [
   "Mild to severe chronic heart failure in clinically stable patients.",
   "Left ventricular dysfunction following myocardial infarction in clinically stable patients.",
   "Hypertension according to local labeling."
  ],
  "contraindicationsAr": [
   "ربو قصبي أو حالات تشنج قصبي شديدة.",
   "حصار أذيني بطيني من الدرجة الثانية أو الثالثة أو بطء قلب شديد دون ناظمة.",
   "صدمة قلبية أو قصور قلب غير معاوض يحتاج علاجاً وريدياً.",
   "مرض كبدي شديد؛ والحذر مع انخفاض الضغط والسكري وأمراض الأوعية المحيطية."
  ],
  "contraindicationsEn": [
   "Bronchial asthma or severe bronchospastic conditions.",
   "Second- or third-degree AV block or severe bradycardia without a pacemaker.",
   "Cardiogenic shock or decompensated heart failure requiring intravenous therapy.",
   "Severe hepatic impairment; use caution with hypotension, diabetes and peripheral vascular disease."
  ],
  "adverseAr": [
   "دوخة وهبوط ضغط وضعي وبطء قلب.",
   "تعب وإسهال وزيادة وزن أو وذمة.",
   "قد يفاقم قصور القلب أثناء المعايرة السريعة أو غير المناسبة.",
   "قد يخفي أعراض نقص السكر ويزيد خطر التشنج القصبي."
  ],
  "adverseEn": [
   "Dizziness, postural hypotension and bradycardia.",
   "Fatigue, diarrhea, weight gain or edema.",
   "Heart failure may worsen with overly rapid or inappropriate titration.",
   "May mask hypoglycemia symptoms and increase bronchospasm risk."
  ],
  "counselingAr": [
   "يؤخذ مع الطعام لتقليل هبوط الضغط الوضعي وإبطاء الامتصاص.",
   "لا تبدأ أو ترفع الجرعة أثناء قصور القلب غير المستقر؛ عاير ببطء وفق الخطة الطبية.",
   "لا توقفه فجأة؛ قد يلزم خفض تدريجي.",
   "راقب النبض والضغط والوزن والوذمة وضيق النفس، وراجع أعراض نقص السكر لدى مريض السكري."
  ],
  "counselingEn": [
   "Take with food to reduce orthostatic effects and slow absorption.",
   "Do not initiate or up-titrate during unstable decompensated heart failure; titrate gradually under the treatment plan.",
   "Do not stop abruptly; gradual withdrawal may be required.",
   "Monitor pulse, blood pressure, weight, edema and dyspnea; review hypoglycemia awareness in diabetes."
  ],
  "doseNoteAr": "في قصور القلب يبدأ عادة بجرعة منخفضة 3.125 mg مرتين يومياً ثم ترفع كل أسبوعين أو أكثر حسب التحمل حتى الجرعة المستهدفة المرتبطة بالوزن. ارتفاع الضغط وخلل البطين بعد الاحتشاء لهما أنظمة مختلفة؛ لا تنقل جرعة استطباب إلى آخر.",
  "doseNoteEn": "For heart failure, a common starting dose is 3.125 mg twice daily, titrated no faster than every two weeks as tolerated toward a weight-related target. Hypertension and post-MI LV dysfunction use different regimens; do not transfer one indication's dose to another.",
  "sources": [
   {
    "title": "DailyMed – Carvedilol tablets prescribing information (updated 2026)",
    "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?audience=consumer&setid=ee848543-12fb-446c-86db-bf2322ec986f"
   }
  ],
  "review": "2026-12-26"
 },
 {
  "id": "diltiazem",
  "category": "cardiovascular",
  "nameAr": "ديلتيازيم",
  "nameEn": "Diltiazem",
  "generic": "Diltiazem hydrochloride",
  "aliases": [
   "Tildiem",
   "Cardizem",
   "تيلديم",
   "كارديزيم"
  ],
  "ingredients": [
   "Diltiazem hydrochloride"
  ],
  "classAr": "حاصر قنوات الكالسيوم غير ثنائي الهيدروبيريدين",
  "classEn": "Non-dihydropyridine calcium-channel blocker",
  mechanismAr:"يثبط دخول الكالسيوم عبر قنوات L في عضلة القلب والعضلات الملساء الوعائية، فيوسع الشرايين ويبطئ التوصيل عبر العقدة الأذينية البطينية. انخفاض الكالسيوم داخل الخلية يقلل تنشيط مركب الكالسيوم-كالمودولين وMLCK في العضلات الملساء، فيحدث ارتخاء وعائي. ويختلف توزع التأثير بين الأوعية والعقد القلبية بحسب انتقائية الدواء للقنوات والأنسجة؛ فديلتيازيم يبطئ التوصيل العقدي بوضوح أكبر من أملوديبين.",
  mechanismEn:"Inhibits L-type calcium influx in cardiac and vascular smooth muscle, producing vasodilation and slowing atrioventricular nodal conduction. Lower intracellular calcium reduces calcium-calmodulin activation of myosin light-chain kinase in smooth muscle, producing vasorelaxation. Tissue effects differ by channel and organ selectivity; diltiazem has substantially greater nodal-conduction effects than amlodipine.",
  "indicationsAr": [
   "ارتفاع ضغط الدم وفق المستحضر.",
   "تحسين تحمل الجهد لدى مرضى الذبحة الصدرية المزمنة المستقرة.",
   "تستخدم بعض المستحضرات سريعة أو ممتدة التحرر لضبط سرعة القلب في اضطرابات نظم مختارة وفق النشرة والبروتوكول."
  ],
  "indicationsEn": [
   "Hypertension according to the specific product label.",
   "Improves exercise tolerance in chronic stable angina.",
   "Selected immediate- or extended-release products are used for rate control in certain arrhythmias according to labeling and protocol."
  ],
  "contraindicationsAr": [
   "متلازمة العقدة الجيبية المريضة أو حصار AV من الدرجة الثانية/الثالثة دون ناظمة فعالة.",
   "هبوط ضغط شديد أو صدمة قلبية.",
   "احتشاء قلبي حاد مترافق مع احتقان رئوي وفق موانع النشرة.",
   "الحذر في قصور القلب مع انخفاض الكسر القذفي وبطء القلب ومع حاصرات بيتا أو الديجوكسين."
  ],
  "contraindicationsEn": [
   "Sick sinus syndrome or second-/third-degree AV block without a functioning pacemaker.",
   "Severe hypotension or cardiogenic shock.",
   "Acute myocardial infarction with pulmonary congestion as specified by labeling.",
   "Use caution in reduced-ejection-fraction heart failure, bradycardia and with beta-blockers or digoxin."
  ],
  "adverseAr": [
   "وذمة محيطية وصداع ودوخة واحمرار.",
   "بطء قلب وحصار AV وهبوط ضغط.",
   "قد يفاقم قصور القلب بسبب التأثير السلبي على التقلص.",
   "ارتفاع إنزيمات الكبد أو أذية كبدية نادرة."
  ],
  "adverseEn": [
   "Peripheral edema, headache, dizziness and flushing.",
   "Bradycardia, AV block and hypotension.",
   "May worsen heart failure through negative inotropic effects.",
   "Elevated liver enzymes or rare hepatic injury."
  ],
  "counselingAr": [
   "تحقق من نوع التحرر؛ الأقراص ممتدة التحرر تُبلع كاملة ولا تسحق أو تمضغ.",
   "راقب النبض والضغط والوذمة وضيق النفس.",
   "راجع التداخل مع حاصرات بيتا والديجوكسين والستاتينات وأدوية CYP3A4.",
   "لا تستبدل المستحضرات ممتدة التحرر بعضها ببعض دون مطابقة الجرعة اليومية والنشرة."
  ],
  "counselingEn": [
   "Verify the release formulation; swallow extended-release tablets whole and do not crush or chew.",
   "Monitor pulse, blood pressure, edema and dyspnea.",
   "Review interactions with beta-blockers, digoxin, statins and CYP3A4 substrates.",
   "Do not substitute extended-release products without matching the total daily dose and product labeling."
  ],
  "doseNoteAr": "تختلف الجرعات باختلاف الشكل والاستطباب. في إحدى نشرات الأقراص ممتدة التحرر مرة يومياً يبدأ علاج الضغط عادة 180–240 mg/day، والذبحة 180 mg/day، مع المعايرة حسب الاستجابة وحدود المنتج. لا تنقل جرعة مستحضر إلى مستحضر آخر.",
  "doseNoteEn": "Dosing varies by formulation and indication. One once-daily extended-release label starts hypertension at 180–240 mg/day and angina at 180 mg/day, titrated to response and product limits. Do not transfer a regimen between formulations.",
  "sources": [
   {
    "title": "DailyMed – Diltiazem hydrochloride extended-release tablets (revised 2026)",
    "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bce61158-201d-458e-be0c-9bdd2d3a0bec"
   }
  ],
  "review": "2026-12-26"
 },
 {
  "id": "ondansetron",
  "category": "gastrointestinal",
  "nameAr": "أوندانسيترون",
  "nameEn": "Ondansetron",
  "generic": "Ondansetron",
  "aliases": [
   "Zofran",
   "زوفران"
  ],
  "ingredients": [
   "Ondansetron hydrochloride"
  ],
  "classAr": "مضاد غثيان من مضادات مستقبلات السيروتونين 5-HT3",
  "classEn": "Selective serotonin 5-HT3 receptor antagonist antiemetic",
  mechanismAr:"يحصر مستقبلات 5-HT3 المحيطية على النهايات المبهمية والمركزية في مناطق تحفيز القيء، فيثبط منعكس الغثيان والإقياء. يمنع تنشيط مستقبلات 5-HT3 على الألياف المبهمية الواردة بعد تحرر السيروتونين من خلايا الأمعاء، ويثبط النقل في المسارات المركزية المسؤولة عن منعكس القيء. لا يحصر مستقبلات الدوبامين.",
  mechanismEn:"Blocks peripheral 5-HT3 receptors on vagal afferents and central receptors in emetic pathways, suppressing nausea and vomiting. It prevents 5-HT3 activation on vagal afferents after serotonin release from intestinal cells and blocks central pathways involved in the emetic reflex. It does not antagonize dopamine receptors.",
  "indicationsAr": [
   "الوقاية من الغثيان والإقياء المرتبطين بالعلاج الكيميائي عالي أو متوسط الإحداث للقيء.",
   "الوقاية من الغثيان والإقياء المرتبطين بأنماط محددة من العلاج الشعاعي.",
   "استطبابات ما بعد الجراحة أو الغثيان الحاد تختلف حسب المستحضر والبروتوكول المحلي؛ لا تفترض أن كل استعمال مدرج في كل نشرة."
  ],
  "indicationsEn": [
   "Prevention of nausea and vomiting associated with highly or moderately emetogenic chemotherapy.",
   "Prevention of nausea and vomiting associated with specified radiotherapy regimens.",
   "Postoperative or acute nausea uses vary by product label and local protocol; do not assume every use is included in every label."
  ],
  "contraindicationsAr": [
   "مشاركة أبومورفين بسبب خطر هبوط ضغط عميق وفقد الوعي.",
   "تحسس معروف للأوندانسيترون أو مضادات 5-HT3.",
   "الحذر في إطالة QT الخلقية أو اضطراب الشوارد أو بطء القلب أو مشاركة أدوية تطيل QT."
  ],
  "contraindicationsEn": [
   "Concomitant apomorphine because of risk of profound hypotension and loss of consciousness.",
   "Known hypersensitivity to ondansetron or other 5-HT3 antagonists.",
   "Use caution with congenital long-QT syndrome, electrolyte abnormalities, bradyarrhythmia or other QT-prolonging medicines."
  ],
  "adverseAr": [
   "صداع وإمساك وإحساس بالتعب أو الدوخة.",
   "إطالة QT واضطراب نظم خطير نادر، خاصة مع عوامل الخطورة.",
   "قد يحدث ارتفاع إنزيمات الكبد أو تفاعل تحسسي.",
   "متلازمة السيروتونين نادرة عند المشاركة مع أدوية سيروتونينية."
  ],
  "adverseEn": [
   "Headache, constipation, fatigue or dizziness.",
   "QT prolongation and rare serious arrhythmia, particularly with risk factors.",
   "Elevated liver enzymes or hypersensitivity may occur.",
   "Serotonin syndrome is rare with concomitant serotonergic medicines."
  ],
  "counselingAr": [
   "راجع تخطيط القلب والشوارد والأدوية المطيلة لـQT لدى المرضى المعرضين.",
   "صحح نقص البوتاسيوم والمغنيسيوم قبل الإعطاء عند الحاجة.",
   "لا تشارك مع أبومورفين.",
   "تحقق من الاستطباب؛ جرعات العلاج الكيميائي تختلف عن الوقاية بعد الجراحة أو الاستخدامات الأخرى."
  ],
  "counselingEn": [
   "Review ECG, electrolytes and QT-prolonging medicines in at-risk patients.",
   "Correct hypokalemia and hypomagnesemia before administration when indicated.",
   "Do not combine with apomorphine.",
   "Verify the indication; chemotherapy regimens differ from postoperative prophylaxis and other uses."
  ],
  "doseNoteAr": "الجرعة تختلف بشدة حسب الاستطباب والطريق. في الوقاية من الإقياء الكيميائي تُستخدم أنظمة فموية أو وريدية خاصة بحسب شدة النظام؛ لا تنقل جرعات الوقاية الكيميائية إلى الغثيان الحاد أو الأطفال. اتبع النشرة والبروتوكول.",
  "doseNoteEn": "Dosing is highly indication- and route-specific. Chemotherapy prophylaxis uses distinct oral or IV regimens according to emetogenic risk; do not transfer those regimens to acute nausea or pediatric use. Follow the product label and protocol.",
  "sources": [
   {
    "title": "DailyMed – Ondansetron tablets prescribing information (updated 2026)",
    "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=416be720-82e8-4a6d-8531-c1a29869daae"
   }
  ],
  "review": "2026-12-26"
 }
 ,
 {id:"rivaroxaban",category:"hematologic",nameAr:"ريفاروكسابان",nameEn:"Rivaroxaban",generic:"Rivaroxaban",aliases:["Xarelto","زاريلتو"],ingredients:["Rivaroxaban"],classAr:"مضاد تخثر فموي مباشر مثبط للعامل Xa",classEn:"Direct oral factor Xa inhibitor",mechanismAr:"يثبط العامل Xa الحر والمرتبط بالخثرة، فيقل توليد الثرومبين وتشكيل الخثرة. يمنع تثبيط Xa مركب البروثرومبيناز من توليد الثرومبين بكفاءة، فتقل صناعة الفيبرين وتضخيم شلال التخثر وتنشيط الصفيحات بوساطة الثرومبين. لا يحتاج التثبيط المباشر للعامل Xa إلى مضاد الثرومبين.",mechanismEn:"Directly inhibits free and clot-bound factor Xa, reducing thrombin generation and clot formation. Factor Xa inhibition limits prothrombinase-mediated thrombin generation, reducing fibrin formation, coagulation amplification and thrombin-mediated platelet activation. Direct Xa inhibition does not require antithrombin.",indicationsAr:["خفض خطر السكتة والصمة الجهازية لدى فئات محددة من مرضى الرجفان الأذيني غير الصمامي.","علاج الخثار الوريدي العميق والصمة الرئوية والوقاية من النكس وفق مراحل العلاج.","الوقاية من الخثار الوريدي بعد جراحات استبدال الورك أو الركبة، واستطبابات قلبية وعائية محددة مع الأسبرين."],indicationsEn:["Stroke and systemic embolism risk reduction in selected adults with nonvalvular atrial fibrillation.","Treatment of DVT and PE and prevention of recurrence using indication-specific treatment phases.","VTE prophylaxis after hip or knee replacement and selected cardiovascular risk-reduction regimens with aspirin."],contraindicationsAr:["نزف مرضي فعال مهم.","تحسس شديد للمادة أو السواغات.","تجنب الاستخدام في القصور الكبدي المتوسط أو الشديد المصحوب باعتلال تخثر، وفي الصمامات القلبية الاصطناعية أو متلازمة أضداد الفوسفوليبيد الثلاثية الإيجابية وفق النشرة.","لا توقفه مبكراً دون خطة مضاد تخثر بديلة عند الحاجة."],contraindicationsEn:["Active pathological bleeding.","Serious hypersensitivity to rivaroxaban or product components.","Avoid in moderate or severe hepatic impairment with coagulopathy; not recommended for prosthetic heart valves or triple-positive antiphospholipid syndrome per labeling.","Do not discontinue prematurely without an appropriate alternative anticoagulation plan."],adverseAr:["نزف وكدمات وفقر دم؛ وقد يكون النزف شديداً أو مميتاً.","نزف هضمي أو أنفي أو بولي.","ورم دموي شوكي/فوق الجافية نادر مع الإجراءات النخاعية."],adverseEn:["Bleeding, bruising and anemia; bleeding may be severe or fatal.","Gastrointestinal, nasal or urinary bleeding.","Rare spinal or epidural hematoma with neuraxial procedures."],counselingAr:["تحقق من الاستطباب والجرعة ووظيفة الكلى والكبد قبل الصرف؛ أنظمة الجرعات تختلف بشدة.","جرعات 15 و20 ملغ تؤخذ مع الطعام وفق النشرة؛ لا تطبق هذه القاعدة تلقائياً على كل التراكيز.","لا توقف الدواء دون توجيه طبي؛ راجع فوراً عند نزف غير معتاد أو براز أسود أو صداع شديد بعد رض.","تجنب الجمع غير المراجع مع مضادات التخثر أو مضادات الصفيحات أو NSAIDs."],counselingEn:["Verify indication, dose, renal and hepatic function; regimens differ substantially by indication.","The 15 mg and 20 mg tablets are taken with food according to labeling; do not generalize this to every strength.","Do not stop without medical advice; seek urgent review for unusual bleeding, black stools or severe headache after trauma.","Avoid unreviewed combinations with anticoagulants, antiplatelets or NSAIDs."],doseNoteAr:"لا توجد جرعة موحدة: تختلف الجرعات بين الرجفان الأذيني وعلاج DVT/PE والوقاية بعد الجراحة والوقاية القلبية الوعائية. احسب CrCl وفق طريقة النشرة، وراجع حدود القصور الكلوي والكبدي والتوقيت مع الطعام. لا تستخدم INR لضبط الجرعة.",doseNoteEn:"There is no single dose: atrial fibrillation, DVT/PE treatment, postoperative prophylaxis and cardiovascular prevention use different regimens. Calculate CrCl as specified by labeling and check renal/hepatic limits and food timing. INR is not used to titrate rivaroxaban.",sources:[{title:"DailyMed – Xarelto (rivaroxaban) prescribing information, 2026",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d0e105f6-28f3-45ee-83bd-7d458835242b"},{title:"DailyMed – Rivaroxaban drug interactions and renal/hepatic considerations",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=481b7802-5093-43e7-bbd9-1532197eb6e6"}],review:"2026-12-26"},
 {id:"warfarin",category:"hematologic",nameAr:"وارفارين",nameEn:"Warfarin",generic:"Warfarin sodium",aliases:["Coumadin","Marevan","كومادين","ماريفان"],ingredients:["Warfarin sodium"],classAr:"مضاد تخثر فموي من مضادات فيتامين K",classEn:"Oral vitamin K antagonist",mechanismAr:"يثبط إنزيم VKORC1 ويقلل إعادة تدوير فيتامين K، فينخفض تصنيع عوامل التخثر المعتمدة عليه II وVII وIX وX والبروتينين C وS. نقص فيتامين K المختزل يوقف γ-carboxylation الضرورية لارتباط عوامل التخثر بالكالسيوم والأسطح الفوسفوليبيدية، فتنتج عوامل أقل كفاءة وظيفياً. يتأخر الأثر حتى تنخفض العوامل الموجودة مسبقاً، كما ينخفض البروتينان C وS.",mechanismEn:"Inhibits VKORC1 and vitamin K recycling, reducing synthesis of vitamin K-dependent clotting factors II, VII, IX and X and proteins C and S. Reduced vitamin K prevents γ-carboxylation needed for clotting factors to bind calcium and phospholipid surfaces, producing less functional proteins. Onset is delayed until existing factors clear; proteins C and S also fall.",indicationsAr:["علاج ووقاية الخثار الوريدي العميق والصمة الرئوية.","الوقاية من المضاعفات الخثرية في الرجفان الأذيني واستبدال الصمامات القلبية وفق الاستطباب.","استطبابات خثرية قلبية وعائية محددة وفق التقييم والمتابعة."],indicationsEn:["Treatment and prevention of DVT and pulmonary embolism.","Prevention of thromboembolic complications in atrial fibrillation and selected patients with cardiac valve replacement.","Other selected thrombotic cardiovascular indications with individualized monitoring."],contraindicationsAr:["نزف فعال أو ميل نزفي مهم.","الحمل عموماً؛ توجد استثناءات تخصصية محدودة لبعض الصمامات الميكانيكية وتتطلب قرار فريق خبير.","إجراءات جراحة حديثة أو وشيكة عالية الخطورة للنزف، وبعض حالات اعتلال التخثر.","عدم القدرة على إجراء مراقبة INR المنتظمة يجعل العلاج غير آمن."],contraindicationsEn:["Active bleeding or significant bleeding diathesis.","Generally contraindicated in pregnancy; rare specialist-managed exceptions exist for selected mechanical-valve patients.","Recent or planned high-bleeding-risk CNS/eye surgery and selected coagulopathies.","Inability to obtain reliable INR monitoring makes treatment unsafe."],adverseAr:["نزف قد يكون شديداً أو مميتاً.","كدمات ونزف أنفي أو لثوي أو هضمي.","نخر جلدي مرتبط بالوارفارين نادر، ومتلازمة الأصابع الأرجوانية نادرة."],adverseEn:["Bleeding that may be severe or fatal.","Bruising, epistaxis, gingival or gastrointestinal bleeding.","Rare warfarin-associated skin necrosis and purple-toe syndrome."],counselingAr:["يجب ضبط الجرعة بحسب INR وليس بجرعة ثابتة عامة؛ لا تبدأ أو تعدل ذاتياً.","حافظ على نمط ثابت لتناول فيتامين K ولا تمنع الخضار الورقية كلياً؛ المهم ثبات الكمية.","أبلغ الطبيب والصيدلي قبل بدء أو إيقاف أي دواء أو عشبة؛ التداخلات كثيرة.","اطلب المساعدة عند نزف مستمر أو براز أسود أو بول دموي أو صداع مفاجئ شديد."],counselingEn:["Dose must be individualized to INR; there is no universally safe fixed dose. Do not self-adjust.","Keep vitamin K intake consistent rather than avoiding leafy vegetables entirely.","Tell the care team before starting or stopping any medicine or herbal product; interactions are numerous.","Seek urgent care for persistent bleeding, black stools, blood in urine or sudden severe headache."],doseNoteAr:"الجرعة فردية وتُعاير وفق INR المستهدف والاستطباب والعمر والحالة الغذائية والكبدية والتداخلات والجينات أحياناً. يلزم INR متكرر عند البدء وبعد الاستقرار عادة كل 1–4 أسابيع بحسب الحالة، وبشكل إضافي عند تغيير الأدوية أو الحمية أو المرض. لا تضع جرعة بداية عامة في هذا الملف.",doseNoteEn:"Dosing is individualized to target INR, indication, age, diet, hepatic status, interactions and sometimes genotype. INR is checked frequently during initiation and commonly every 1–4 weeks once stable, with extra checks after medicine, diet or illness changes. This profile intentionally provides no generic starting dose.",sources:[{title:"DailyMed – Warfarin sodium professional prescribing information (2026)",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?audience=professional&setid=694e258d-86bd-440c-870b-a7d27fb1c467"},{title:"DailyMed – Warfarin hemorrhage and INR monitoring",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6b227c9e-02e9-4ec9-8b11-3ab6fe5093e5"}],review:"2026-12-26"},
 {id:"linagliptin",category:"metabolic",nameAr:"ليناغلبتين",nameEn:"Linagliptin",generic:"Linagliptin",aliases:["Trajenta","ترادجينتا"],ingredients:["Linagliptin"],classAr:"مثبط إنزيم DPP-4",classEn:"Dipeptidyl peptidase-4 (DPP-4) inhibitor",mechanismAr:"يثبط DPP-4 فيرفع مستويات الإنكريتينات الفعالة GLP-1 وGIP، ويعزز إفراز الإنسولين المعتمد على الغلوكوز ويخفض الغلوكاغون. إطالة بقاء GLP-1 وGIP تزيد إفراز الإنسولين وتثبط الغلوكاغون بطريقة تعتمد على ارتفاع الغلوكوز، فيتحسن ضبط السكر دون دفع إفراز الإنسولين بالقدر نفسه عند انخفاضه.",mechanismEn:"Inhibits DPP-4, increasing active GLP-1 and GIP, enhancing glucose-dependent insulin secretion and reducing glucagon. Prolonged GLP-1 and GIP activity increases insulin and suppresses glucagon in a glucose-dependent manner, improving glycemia without driving insulin secretion to the same extent when glucose is low.",indicationsAr:["تحسين ضبط سكر الدم لدى البالغين المصابين بالسكري من النمط الثاني كإضافة للحمية والنشاط البدني.","يمكن استخدامه منفرداً عند تعذر الميتفورمين أو بالمشاركة مع أدوية أخرى وفق التقييم."],indicationsEn:["Improves glycemic control in adults with type 2 diabetes as an adjunct to diet and exercise.","May be used alone when metformin is unsuitable or with other agents according to clinical assessment."],contraindicationsAr:["تحسس شديد سابق لليناغلبتين أو مكونات المستحضر.","ليس علاجاً للسكري من النمط الأول أو الحماض الكيتوني.","أوقفه وقيّم المريض عند الاشتباه بالتهاب البنكرياس أو تفاعل تحسسي شديد."],contraindicationsEn:["Serious hypersensitivity to linagliptin or product components.","Not a treatment for type 1 diabetes or diabetic ketoacidosis.","Discontinue and assess if pancreatitis or a serious hypersensitivity reaction is suspected."],adverseAr:["التهاب الأنف والبلعوم.","نقص سكر الدم خاصة عند المشاركة مع الإنسولين أو السلفونيل يوريا.","قد يحدث التهاب بنكرياس أو ألم مفصلي شديد أو فقاع جلدي مناعي نادراً."],adverseEn:["Nasopharyngitis.","Hypoglycemia, particularly with insulin or sulfonylureas.","Rare pancreatitis, severe arthralgia or bullous pemphigoid."],counselingAr:["الجرعة المرجعية للبالغين 5 ملغ مرة يومياً مع الطعام أو بدونه؛ لا تعممها على مستحضرات مركبة.","لا يحتاج عادة لتعديل الجرعة بسبب القصور الكلوي وفق النشرة، لكن راجع باقي مكونات العلاج.","راقب نقص السكر عند مشاركته مع الإنسولين أو السلفونيل يوريا وقد يلزم تعديل تلك الأدوية.","أبلغ عن ألم بطني شديد مستمر أو فقاعات جلدية أو تورم الوجه وصعوبة التنفس."],counselingEn:["The labeled adult dose is 5 mg once daily with or without food; do not generalize to fixed-dose combinations.","No renal dose adjustment is generally required per labeling, but review other components of the regimen.","Monitor for hypoglycemia with insulin or sulfonylureas; those medicines may need adjustment.","Report persistent severe abdominal pain, skin blisters, facial swelling or breathing difficulty."],doseNoteAr:"الجرعة المرجعية للبالغين 5 ملغ فموياً مرة يومياً. لا يحتاج عادة لتعديل كلوي؛ تحقق من النشرة المحلية ومن الجرعة عند استخدام تركيبات ثابتة أو حالات خاصة.",doseNoteEn:"The labeled adult dose is 5 mg orally once daily. Renal dose adjustment is generally not required; verify local labeling and fixed-dose combinations or special populations.",sources:[{title:"DailyMed – Tradjenta (linagliptin) prescribing information",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dfe327e8-f6ab-41e5-bdef-d520118cd83a"}],review:"2026-12-26"},
 {id:"budesonide-inhalation",category:"respiratory",nameAr:"بوديزونيد للاستنشاق",nameEn:"Budesonide inhalation",generic:"Budesonide",aliases:["Pulmicort Respules","بولميكورت"],ingredients:["Budesonide"],classAr:"كورتيكوستيرويد مستنشق",classEn:"Inhaled corticosteroid",mechanismAr:"ينشط مستقبلات القشرانيات السكرية داخل الخلايا ويقلل الالتهاب والوذمة وفرط الاستجابة في الطرق الهوائية. ينتقل مركب مستقبل الغلوكوكورتيكويد إلى النواة ويعدل التعبير الجيني، فيثبط السيتوكينات والكيموكينات ووسائط الالتهاب ويقلل نشاط الحمضات والخلايا البدينة. النتيجة خفض الالتهاب والوذمة وفرط الاستجابة، لا إرخاء القصبات فوراً.",mechanismEn:"Activates intracellular glucocorticoid receptors, reducing airway inflammation, edema and hyperresponsiveness. The glucocorticoid-receptor complex translocates to the nucleus and alters gene expression, suppressing cytokines, chemokines and inflammatory mediators while reducing eosinophil/mast-cell activity. This lowers airway inflammation, edema and hyperresponsiveness rather than producing immediate bronchodilation.",indicationsAr:["العلاج الوقائي والسيطرة طويلة الأمد على الربو باستخدام المعلق المخصص للنيبولايزر.","ليس علاجاً إسعافياً للتشنج القصبي الحاد ولا بديلاً عن موسع قصبي سريع المفعول عند النوبة."],indicationsEn:["Maintenance and preventive treatment of asthma using the nebulized suspension formulation.","Not a rescue treatment for acute bronchospasm and not a substitute for a rapid-acting bronchodilator during an attack."],contraindicationsAr:["تحسس معروف للبوديزونيد أو مكونات المستحضر.","لا يستخدم كعلاج أولي للحالة الربوية الحادة الشديدة أو نوبة الربو التي تتطلب تدخلاً إسعافياً.","الحذر عند وجود عدوى فطرية أو سل أو عدوى غير معالجة."],contraindicationsEn:["Known hypersensitivity to budesonide or product components.","Not for primary treatment of status asthmaticus or acute asthma episodes requiring intensive measures.","Use caution with active fungal infection, tuberculosis or untreated infection."],adverseAr:["سلاق فموي وبحة أو تهيج الحلق.","سعال أو تهيج بعد الاستنشاق.","مع الجرعات العالية أو الاستخدام الطويل قد يحدث تثبيط كظري أو آثار جهازية للقشرانيات."],adverseEn:["Oral candidiasis, hoarseness or throat irritation.","Cough or irritation after inhalation.","Adrenal suppression and systemic corticosteroid effects may occur with high doses or prolonged use."],counselingAr:["هذا الملف خاص بالمعلق المخصص للنيبولايزر؛ لا تستبدله تلقائياً بالبخاخات أو أجهزة المسحوق الجاف.","استخدم جهاز jet nebulizer المناسب حسب النشرة، وليس جهازاً فوق صوتيّاً إذا كانت النشرة تمنعه.","اغسل الفم بعد الجلسة ونظف الوجه عند استخدام القناع لتقليل السلاق والتهيج.","ليس دواء إسعاف للنوبة؛ استمر بخطة الإنقاذ الموصوفة واطلب تقييماً عند تدهور السيطرة."],counselingEn:["This profile refers to nebulized suspension; do not substitute inhalers or dry-powder devices interchangeably.","Use the specified jet nebulizer; the referenced label does not recommend ultrasonic devices.","Rinse the mouth after treatment and wash the face after mask use to reduce candidiasis and irritation.","Not a rescue medicine; follow the prescribed reliever plan and seek review if control worsens."],doseNoteAr:"تعتمد الجرعة على العمر والعلاج السابق وشدة الربو والاستجابة. النشرة المرجعية تعرض تراكيز 0.25 و0.5 و1 ملغ/2 مل وأنظمة بدء مختلفة؛ لا تنقل جرعات المعلق إلى أجهزة الاستنشاق الأخرى.",doseNoteEn:"Dose depends on age, prior therapy, asthma severity and response. The referenced label includes 0.25, 0.5 and 1 mg/2 mL strengths with different starting regimens; do not transfer nebulizer doses to other inhaler devices.",sources:[{title:"DailyMed – Budesonide inhalation suspension prescribing information (2026)",url:"https://dailymed-beta.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dcb35488-23c5-4e7b-ab86-8406cf855748"}],review:"2026-12-26"},
 {id:"tiotropium",category:"respiratory",nameAr:"تيوتروبيوم",nameEn:"Tiotropium",generic:"Tiotropium bromide",aliases:["Spiriva Respimat","Spiriva HandiHaler","سبيريفا"],ingredients:["Tiotropium bromide"],classAr:"مضاد مسكاريني طويل المفعول مستنشق (LAMA)",classEn:"Long-acting muscarinic antagonist (LAMA)",mechanismAr:"يحصر مستقبلات المسكارين، وخصوصاً M3 في العضلات الملساء القصبية، فيقلل التقبض القصبي ويوفر توسعاً قصبياً طويل المفعول. انفصاله البطيء نسبياً عن M1 وM3 يطيل الحصر الوظيفي لمستقبل M3 في القصبات، فيمنع مسار الأستيل كولين Gq/IP3 وارتفاع الكالسيوم اللازم للتقلص. يوفر توسعاً قصبياً طويل المفعول دون تثبيط مباشر للالتهاب.",mechanismEn:"Blocks muscarinic receptors, particularly M3 in airway smooth muscle, reducing bronchoconstriction and providing prolonged bronchodilation. Its relatively slow dissociation from M1/M3 prolongs functional M3 blockade in airways, preventing acetylcholine-driven Gq/IP3 signalling and the calcium rise needed for contraction. It provides long-acting bronchodilation without directly suppressing inflammation.",indicationsAr:["العلاج الصياني طويل الأمد لمرض الانسداد الرئوي المزمن وتقليل التفاقمات.","العلاج الصياني للربو لدى الفئات العمرية المعتمدة على المستحضر، بما فيها Respimat من عمر 6 سنوات وفق النشرة الأمريكية.","ليس علاجاً إسعافياً للتشنج القصبي الحاد."],indicationsEn:["Long-term maintenance treatment of COPD and reduction of exacerbations.","Maintenance treatment of asthma in product-approved age groups; the referenced Respimat label includes patients aged 6 years and older.","Not indicated for relief of acute bronchospasm."],contraindicationsAr:["تحسس للتيوتروبيوم أو الإبراتروبيوم أو الأتروبين ومشتقاته أو مكونات المستحضر.","الحذر في الزرق ضيق الزاوية واحتباس البول وتضخم البروستاتا والقصور الكلوي.","لا تبتلع كبسولات HandiHaler؛ مخصصة للاستنشاق بالجهاز المحدد فقط."],contraindicationsEn:["Hypersensitivity to tiotropium, ipratropium, atropine derivatives or product components.","Use caution in narrow-angle glaucoma, urinary retention, prostatic enlargement and renal impairment.","Do not swallow HandiHaler capsules; they are for inhalation through the specified device only."],adverseAr:["جفاف الفم وسعال أو تهيج الحلق.","إمساك أو احتباس بولي.","قد يحدث تفاقم زرق ضيق الزاوية عند وصول الرذاذ للعين أو تفاعل تحسسي فوري نادراً."],adverseEn:["Dry mouth, cough or throat irritation.","Constipation or urinary retention.","Narrow-angle glaucoma may worsen if mist reaches the eyes; immediate hypersensitivity is rare."],counselingAr:["تحقق من الجهاز والشكل: Respimat رذاذ، وHandiHaler كبسولة مسحوق للاستنشاق وليست للبلع.","استخدمه مرة يومياً وفق عدد البخات الخاص بالمستحضر؛ لا تتجاوز الجرعة اليومية.","تجنب توجيه الرذاذ نحو العينين وراجع الطبيب عند ألم العين أو تشوش الرؤية أو صعوبة التبول.","ليس بخاخ إنقاذ؛ احتفظ بموسع قصبي سريع المفعول حسب الخطة."],counselingEn:["Verify the device and formulation: Respimat is a soft-mist inhaler; HandiHaler capsules contain powder for inhalation, not swallowing.","Use once daily with the product-specific number of inhalations; do not exceed the daily dose.","Avoid spraying into the eyes; seek review for eye pain, blurred vision or difficulty urinating.","Not a rescue inhaler; keep the prescribed rapid-acting reliever available."],doseNoteAr:"تختلف الجرعة باختلاف الجهاز والاستطباب: Respimat لمرض COPD يختلف عن الربو، وHandiHaler له كبسولة وجهاز خاصان. ملف النشرة المرجعية Respimat يوصي ببختين مرة يومياً؛ لا تعتبر العيارات قابلة للتبادل بين الأجهزة.",doseNoteEn:"Dose depends on device and indication: Respimat regimens differ for COPD and asthma, while HandiHaler uses a device-specific capsule. The referenced Respimat label uses two inhalations once daily; strengths are not interchangeable across devices.",sources:[{title:"DailyMed – Spiriva Respimat prescribing information, updated 2026",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7b656b14-fcaa-2741-f6f0-e0be48971c02"},{title:"DailyMed – Spiriva HandiHaler administration information",url:"https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=c6343458-617b-41ed-8e96-763e91dc8e90&type=display"}],review:"2026-12-26"}
,

  {
    "id": "methotrexate",
    "category": "immunology",
    "nameAr": "ميثوتركسات",
    "nameEn": "Methotrexate",
    "generic": "Methotrexate",
    "aliases": [
      "MTX",
      "Trexall"
    ],
    "ingredients": [
      "Methotrexate"
    ],
    "classAr": "مضاد استقلاب ومضاد روماتيزمي معدّل لسير المرض",
    "classEn": "Antimetabolite and conventional synthetic DMARD",
    mechanismAr:"يثبط إنزيم ثنائي هيدروفولات ريدوكتاز بجرعات الأورام، ويؤثر بجرعات منخفضة على مسارات الأدينوزين والالتهاب؛ تختلف الجرعة جذرياً حسب الاستطباب. في الجرعات المنخفضة تتراكم مشتقاته متعددة الغلوتامات وتثبط AICAR transformylase ومسارات فولات أخرى، فيرتفع الأدينوزين خارج الخلية وتخف إشارات الالتهاب. في جرعات الأورام يبرز تثبيط DHFR وتصنيع النيوكليوتيدات؛ لذلك تختلف الآلية الغالبة باختلاف الجرعة.",
    mechanismEn:"Inhibits dihydrofolate reductase at oncology doses and modulates adenosine/inflammatory pathways at low weekly doses; regimens are indication-dependent. At low doses, intracellular polyglutamates inhibit AICAR transformylase and other folate pathways, increasing extracellular adenosine and reducing inflammatory signalling. At oncology doses, DHFR inhibition and impaired nucleotide synthesis predominate; the main mechanism depends on dose.",
    "indicationsAr": [
      "التهاب المفاصل الروماتويدي وبعض الأمراض الالتهابية المناعية.",
      "التهاب المفاصل الشبابي مجهول السبب متعدد المفاصل وفق البروتوكول.",
      "الصدفية الشديدة وبعض الأورام ضمن بروتوكولات اختصاصية."
    ],
    "indicationsEn": [
      "Rheumatoid arthritis and selected inflammatory autoimmune diseases.",
      "Polyarticular juvenile idiopathic arthritis according to protocol.",
      "Severe psoriasis and selected malignancies under specialist protocols."
    ],
    "contraindicationsAr": [
      "الحمل في الاستطبابات غير الورمية، ومرض كبدي شديد أو اضطراب دموي مهم أو قصور كلوي شديد أو عدوى فعالة خطيرة.",
      "لا يُستخدم يومياً لعلاج الروماتيزم أو الصدفية؛ الخطأ الأسبوعي قد يكون قاتلاً.",
      "تجنب الجمع مع trimethoprim/sulfamethoxazole أو أدوية مثبطة للنقي دون تقييم اختصاصي."
    ],
    "contraindicationsEn": [
      "Pregnancy for non-malignant indications; severe hepatic disease, significant blood dyscrasia, severe renal impairment or serious active infection.",
      "Do not use daily for rheumatologic or psoriasis indications; dosing errors can be fatal.",
      "Avoid unreviewed combination with trimethoprim/sulfamethoxazole or other marrow-suppressive agents."
    ],
    "adverseAr": [
      "تقرحات الفم والتهاب المخاطية وغثيان وإسهال.",
      "تثبيط نقي العظم وقلة الكريات والصفائح.",
      "سمية كبدية أو رئوية أو كلوية وعدوى خطيرة؛ سمية جنينية وإجهاض."
    ],
    "adverseEn": [
      "Stomatitis, mucositis, nausea and diarrhea.",
      "Bone-marrow suppression and cytopenias.",
      "Hepatic, pulmonary or renal toxicity and serious infection; embryo-fetal toxicity and miscarriage."
    ],
    "counselingAr": [
      "أكد كتابةً أن جرعة الروماتيزم والصدفية مرة واحدة أسبوعياً في اليوم المحدد، وليس يومياً؛ تحقق من عدد الأقراص والتركيز.",
      "استخدم حمض الفوليك حسب الوصفة، ولا تضاعف الجرعة المنسية.",
      "تحتاج متابعة CBC ووظائف الكبد والكلى؛ قيّم الحمى والسعال وضيق النفس وتقرحات الفم.",
      "راجع التداخلات قبل NSAIDs أو مضادات حيوية أو مثبطات مضخة البروتون."
    ],
    "counselingEn": [
      "Explicitly confirm that rheumatology/psoriasis dosing is once weekly on the specified day, never daily; verify strength and tablet count.",
      "Use folic acid as prescribed; do not double a missed dose.",
      "Monitor CBC, liver and renal function; assess fever, cough, dyspnea and oral ulcers.",
      "Review interactions before NSAIDs, antibiotics or proton-pump inhibitors."
    ],
    "doseNoteAr": "في التهاب المفاصل الروماتويدي يبدأ البالغون غالباً بـ7.5 ملغ فموياً مرة أسبوعياً ويُعاير؛ الصدفية 10–25 ملغ أسبوعياً وفق النشرة، والتهاب المفاصل الشبابي 10 ملغ/م² أسبوعياً. هذه أمثلة لاستطبابات محددة وليست جرعة موحدة. جرعات الأورام تختلف جذرياً بالطريق والبروتوكول ووظيفة الكلى. لا تحول الجرعة الأسبوعية إلى يومية.",
    "doseNoteEn": "A labeled adult RA starting regimen is commonly 7.5 mg orally once weekly; psoriasis labeling uses 10–25 mg weekly, and pJIA labeling 10 mg/m² weekly. These are indication-specific examples, not a universal dose. Oncology regimens differ substantially by route, protocol and renal function. Never convert weekly dosing to daily.",
    "sources": [
      {
        "title": "DailyMed – Methotrexate tablets prescribing information (2026)",
        "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=757d6cef-6696-7a1c-8074-01258aaa8bdd"
      }
    ],
    "review": "2026-12-26"
  },
  {
    "id": "azathioprine",
    "category": "immunology",
    "nameAr": "أزاثيوبرين",
    "nameEn": "Azathioprine",
    "generic": "Azathioprine",
    "aliases": [
      "Imuran",
      "إيموران"
    ],
    "ingredients": [
      "Azathioprine"
    ],
    "classAr": "مثبط مناعة من زمرة الثيوبيورينات",
    "classEn": "Thiopurine immunosuppressant",
    mechanismAr:"يتحول إلى 6-ميركابتوبورين ومستقلبات ثيوغوانين فعالة تثبط تصنيع البيورينات وتكاثر الخلايا اللمفاوية؛ تتأثر السمية بإنزيمي TPMT وNUDT15. تثبط مستقلبات الثيوغوانين تصنيع البيورينات وتندمج في DNA/RNA، فتعيق تضاعف المادة الوراثية وتكاثر الخلايا اللمفاوية. تعتمد السمية على تعطيل المستقلبات بواسطة TPMT وNUDT15؛ وقد يؤدي انخفاض نشاطهما إلى كبت نقي شديد.",
    mechanismEn:"Converted to 6-mercaptopurine and active thioguanine metabolites that inhibit purine synthesis and lymphocyte proliferation; toxicity is influenced by TPMT and NUDT15. Thioguanine metabolites inhibit purine synthesis and incorporate into DNA/RNA, impairing nucleic-acid replication and lymphocyte proliferation. Toxicity depends on inactivation by TPMT and NUDT15; low activity can cause severe marrow suppression.",
    "indicationsAr": [
      "الوقاية من رفض زرع الكلية بالمشاركة مع مثبطات مناعة أخرى.",
      "التهاب المفاصل الروماتويدي الشديد عند عدم كفاية العلاجات الأخرى وفق النشرة.",
      "أمراض مناعية والتهابية مختارة وفق البروتوكول المحلي."
    ],
    "indicationsEn": [
      "Prevention of renal allograft rejection with other immunosuppressants.",
      "Severe rheumatoid arthritis when other therapies are inadequate, according to labeling.",
      "Selected autoimmune/inflammatory diseases according to local protocols."
    ],
    "contraindicationsAr": [
      "تحسس شديد للأزاثيوبرين أو 6-ميركابتوبورين.",
      "تثبيط نقي شديد أو عدوى فعالة خطيرة دون تقييم اختصاصي.",
      "الجمع مع febuxostat غير موصى به؛ والجمع مع allopurinol يتطلب خفضاً كبيراً ومراقبة اختصاصية."
    ],
    "contraindicationsEn": [
      "Serious hypersensitivity to azathioprine or 6-mercaptopurine.",
      "Severe marrow suppression or serious active infection without specialist assessment.",
      "Febuxostat coadministration is not recommended; allopurinol requires major dose reduction and specialist monitoring."
    ],
    "adverseAr": [
      "تثبيط نقي العظم وقلة الكريات والصفائح وعدوى خطيرة.",
      "سمية كبدية والتهاب بنكرياس وغثيان وإقياء.",
      "زيادة خطر بعض الأورام مع التثبيط المناعي طويل الأمد."
    ],
    "adverseEn": [
      "Bone-marrow suppression, cytopenias and serious infections.",
      "Hepatotoxicity, pancreatitis, nausea and vomiting.",
      "Increased risk of selected malignancies with long-term immunosuppression."
    ],
    "counselingAr": [
      "راجع فحوص TPMT وNUDT15 عند البدء بحسب الإرشادات؛ لا تغني عن CBC المتكرر.",
      "راقب CBC ووظائف الكبد، واطلب تقييماً عند الحمى أو التهاب الحلق أو الكدمات أو اليرقان.",
      "allopurinol يتطلب خفض الأزاثيوبرين إلى نحو ثلث أو ربع الجرعة تحت إشراف اختصاصي؛ تجنب febuxostat.",
      "تجنب اللقاحات الحية دون موافقة اختصاصي."
    ],
    "counselingEn": [
      "Consider TPMT and NUDT15 testing before treatment; testing does not replace serial CBC monitoring.",
      "Monitor CBC and liver tests; assess fever, sore throat, bruising or jaundice promptly.",
      "Allopurinol may require azathioprine reduction to about one-third to one-quarter of usual dose under specialist supervision; avoid febuxostat.",
      "Avoid live vaccines without specialist approval."
    ],
    "doseNoteAr": "الجرعة تختلف حسب زرع الأعضاء أو المرض المناعي والوزن والتعداد الدموي ووظيفة الكبد والنمط الجيني TPMT/NUDT15. لا توجد جرعة واحدة صالحة لكل الاستطبابات؛ يبدأ العلاج ويُعاير تحت إشراف اختصاصي مع CBC متكرر.",
    "doseNoteEn": "Dosing varies by transplant or autoimmune indication, weight, blood counts, hepatic function and TPMT/NUDT15 status. There is no single dose for all indications; initiation and titration require specialist supervision and serial CBC monitoring.",
    "sources": [
      {
        "title": "DailyMed – Imuran (azathioprine) prescribing information, revised 2026",
        "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4d62b6e4-a9d4-4818-e063-6394a90aa208"
      }
    ],
    "review": "2026-12-26"
  },
  {
    "id": "hydroxychloroquine",
    "category": "immunology",
    "nameAr": "هيدروكسي كلوروكين",
    "nameEn": "Hydroxychloroquine",
    "generic": "Hydroxychloroquine sulfate",
    "aliases": [
      "Plaquenil",
      "بلاكوينيل"
    ],
    "ingredients": [
      "Hydroxychloroquine sulfate"
    ],
    "classAr": "مضاد ملاريا ومعدّل للمناعة من مشتقات 4-أمينوكينولين",
    "classEn": "4-aminoquinoline antimalarial and immunomodulatory DMARD",
    mechanismAr:"يتراكم في الجسيمات الحالّة ويعدل معالجة المستضدات والإشارات المناعية؛ كما يؤثر في أطوار دموية من بعض أنواع المتصورة الحساسة. رفع pH الجسيمات الحالّة يغير معالجة المستضدات وتحميلها على MHC-II، كما يثبط إشارات TLR7/9 واستجابة الإنترفيرون في الخلايا المناعية. يقل بذلك تنشيط الخلايا المتغصنة وبعض السيتوكينات.",
    mechanismEn:"Accumulates in lysosomes and modulates antigen processing and immune signaling; it also acts on erythrocytic stages of susceptible Plasmodium species. Raising lysosomal pH alters antigen processing and MHC-II loading, while inhibition of TLR7/9 dampens interferon responses in immune cells. Dendritic-cell activation and selected cytokines are reduced.",
    "indicationsAr": [
      "الذئبة الحمامية الجهازية والقرصية.",
      "التهاب المفاصل الروماتويدي.",
      "علاج أو وقاية بعض أنواع الملاريا الحساسة وفق مقاومة المنطقة والنشرة؛ لا يقضي على الأشكال الكبدية الكامنة لـP. vivax أو P. ovale."
    ],
    "indicationsEn": [
      "Systemic and discoid lupus erythematosus.",
      "Rheumatoid arthritis.",
      "Treatment or prophylaxis of selected susceptible malaria species; it does not eradicate dormant liver forms of P. vivax or P. ovale."
    ],
    "contraindicationsAr": [
      "تحسس لمشتقات 4-أمينوكينولين أو اعتلال شبكية سابق مرتبط بالدواء.",
      "إطالة QT أو اضطراب نظم مهم أو نقص بوتاسيوم/مغنيسيوم غير مصحح؛ الحذر مع الأدوية المطيلة لـQT.",
      "الحذر في القصور الكلوي أو الكبدي وفق النشرة."
    ],
    "contraindicationsEn": [
      "Hypersensitivity to 4-aminoquinoline compounds or pre-existing drug-related retinal disease.",
      "QT prolongation, significant arrhythmia or uncorrected hypokalemia/hypomagnesemia; caution with QT-prolonging medicines.",
      "Use caution in renal or hepatic impairment according to labeling."
    ],
    "adverseAr": [
      "اعتلال شبكية قد يكون غير عكوس ويرتبط بالجرعة التراكمية والمدة والقصور الكلوي والتاموكسيفين.",
      "غثيان وألم بطني وطفح وحكة.",
      "نقص سكر الدم واضطرابات عصبية عضلية نادرة؛ إطالة QT واعتلال عضلة القلب نادران وخطيران."
    ],
    "adverseEn": [
      "Potentially irreversible retinopathy related to cumulative exposure, duration, renal impairment and concomitant tamoxifen.",
      "Nausea, abdominal pain, rash and pruritus.",
      "Hypoglycemia and rare neuromuscular effects; QT prolongation and cardiomyopathy are rare but serious."
    ],
    "counselingAr": [
      "في الاستعمال المزمن للروماتيزم والذئبة، لا تتجاوز عادة 5 ملغ/كغ/يوم من وزن الجسم الفعلي لتقليل خطر اعتلال الشبكية.",
      "يلزم فحص عيني أساسي ومتابعة دورية؛ تزداد الخطورة مع القصور الكلوي أو tamoxifen أو الجرعات العالية.",
      "راجع الأدوية المطيلة لـQT وصحح الشوارد، وقيّم الأعراض القلبية عند وجود عوامل خطورة.",
      "قد يتأخر التحسن أسابيع إلى أشهر."
    ],
    "counselingEn": [
      "For chronic rheumatologic use, generally do not exceed 5 mg/kg/day of actual body weight to reduce retinopathy risk.",
      "Obtain baseline and periodic retinal screening; risk rises with renal impairment, tamoxifen and higher doses.",
      "Review QT-prolonging medicines, correct electrolytes and assess cardiac symptoms when risk factors are present.",
      "Clinical benefit may take weeks to months."
    ],
    "doseNoteAr": "تختلف جرعات الملاريا عن الذئبة والروماتيزم. في الاستعمال المناعي المزمن يراعى حد 5 ملغ/كغ/يوم من الوزن الفعلي بسبب سمية الشبكية. جرعات الملاريا تعتمد على نوع المتصورة والوزن ومقاومة المنطقة؛ لا تستخدم نظاماً واحداً لكل الاستطبابات.",
    "doseNoteEn": "Malaria regimens differ from lupus and rheumatoid arthritis. For chronic rheumatologic use, the 5 mg/kg/day actual-body-weight ceiling is used to limit retinal toxicity. Malaria dosing depends on species, weight and regional resistance; do not apply one regimen to all indications.",
    "sources": [
      {
        "title": "DailyMed – Hydroxychloroquine sulfate prescribing information, updated 2026",
        "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=96f613f3-bc73-45e9-8327-cabb54a40c0f"
      }
    ],
    "review": "2026-12-26"
  },
  {
    "id": "letrozole",
    "category": "oncology",
    "nameAr": "ليتروزول",
    "nameEn": "Letrozole",
    "generic": "Letrozole",
    "aliases": [
      "Femara",
      "فيمارا"
    ],
    "ingredients": [
      "Letrozole"
    ],
    "classAr": "مثبط غير ستيروئيدي لأروماتاز",
    "classEn": "Nonsteroidal aromatase inhibitor",
    mechanismAr:"يثبط إنزيم الأروماتاز بشكل عكوس، فيقل تصنيع الإستروجين المحيطي لدى النساء بعد سن اليأس ويحد من تحفيز الأورام الحساسة للهرمونات. انخفاض الإسترون والإستراديول يقلل تنشيط مستقبلات الإستروجين والنسخ الجيني المحفز لنمو الخلايا الحساسة للهرمون. لا يعمل كمضاد مباشر للمستقبل بل يخفض تصنيع الهرمون الذي ينشطه.",
    mechanismEn:"Reversibly inhibits aromatase, reducing peripheral estrogen synthesis in postmenopausal women and limiting stimulation of hormone-sensitive tumors. Lower estrone and estradiol reduce estrogen-receptor activation and estrogen-driven transcription in hormone-sensitive cells. It does not directly antagonize the receptor; it reduces production of its activating ligands.",
    "indicationsAr": [
      "العلاج المساعد لسرطان الثدي المبكر الإيجابي لمستقبلات الهرمونات لدى النساء بعد سن اليأس.",
      "العلاج المساعد الممتد بعد التاموكسيفين في حالات مختارة.",
      "العلاج الأول أو اللاحق لسرطان الثدي المتقدم الإيجابي للمستقبلات الهرمونية بعد سن اليأس."
    ],
    "indicationsEn": [
      "Adjuvant treatment of early hormone-receptor-positive breast cancer in postmenopausal women.",
      "Extended adjuvant treatment after tamoxifen in selected patients.",
      "First- or later-line treatment of advanced hormone-receptor-positive breast cancer in postmenopausal women."
    ],
    "contraindicationsAr": [
      "الحمل؛ قد يسبب أذى جنينياً، ويجب التحقق من حالة الحمل عند من يمكن أن تحمل.",
      "تحسس للمادة أو السواغات.",
      "ليس علاجاً للنساء قبل سن اليأس إلا ضمن سياق اختصاصي لكبح وظيفة المبيض."
    ],
    "contraindicationsEn": [
      "Pregnancy; may cause fetal harm, and pregnancy status must be assessed in patients of reproductive potential.",
      "Hypersensitivity to letrozole or excipients.",
      "Not for routine use in premenopausal women unless ovarian function is appropriately suppressed under specialist care."
    ],
    "adverseAr": [
      "هبات ساخنة وتعرق وألم مفاصل وعضلات وتعب.",
      "نقص كثافة العظم وهشاشة وكسور مع العلاج الطويل.",
      "ارتفاع الكوليسترول ودوخة أو صداع وارتفاع إنزيمات كبدية."
    ],
    "adverseEn": [
      "Hot flashes, sweating, arthralgia, myalgia and fatigue.",
      "Reduced bone mineral density, osteoporosis and fractures with prolonged therapy.",
      "Hypercholesterolemia, dizziness, headache and elevated liver enzymes."
    ],
    "counselingAr": [
      "الجرعة المرجعية 2.5 ملغ مرة يومياً؛ يحدد اختصاصي الأورام مدة العلاج.",
      "راقب كثافة العظم والكسور والكوليسترول.",
      "في تشمع الكبد أو القصور الكبدي الشديد قد توصي النشرة بـ2.5 ملغ يوماً بعد يوم؛ لا تعدل الجرعة ذاتياً.",
      "لا تجمعه مع التاموكسيفين دون بروتوكول اختصاصي."
    ],
    "counselingEn": [
      "The labeled dose is 2.5 mg once daily; the oncology team determines treatment duration.",
      "Monitor bone mineral density, fractures and cholesterol.",
      "For cirrhosis or severe hepatic impairment, labeling may recommend 2.5 mg every other day; do not self-adjust.",
      "Do not combine with tamoxifen without an oncology protocol."
    ],
    "doseNoteAr": "الجرعة المرجعية للبالغين بعد سن اليأس 2.5 ملغ فموياً مرة يومياً. في تشمع الكبد أو القصور الكبدي الشديد قد تُخفض إلى يوم بعد يوم وفق النشرة. مدة العلاج والاستطباب والتسلسل العلاجي يحددها اختصاصي الأورام.",
    "doseNoteEn": "The labeled adult postmenopausal dose is 2.5 mg orally once daily. In cirrhosis or severe hepatic impairment, labeling may recommend every-other-day dosing. Duration, indication and treatment sequencing are determined by the oncology specialist.",
    "sources": [
      {
        "title": "DailyMed – Letrozole tablets prescribing information, updated 2026",
        "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=63e54b62-a30d-4a56-9215-75e7a0b0bf02"
      }
    ],
    "review": "2026-12-26"
  },
  {
    "id": "tamoxifen",
    "category": "oncology",
    "nameAr": "تاموكسيفين",
    "nameEn": "Tamoxifen",
    "generic": "Tamoxifen citrate",
    "aliases": [
      "Nolvadex",
      "نولفاديكس"
    ],
    "ingredients": [
      "Tamoxifen citrate"
    ],
    "classAr": "معدّل انتقائي لمستقبلات الإستروجين",
    "classEn": "Selective estrogen receptor modulator (SERM)",
    mechanismAr:"يعمل كمضاد للإستروجين في نسيج الثدي وله تأثيرات جزئية ناهضة في أنسجة أخرى؛ يستقلب عبر CYP2D6 وCYP3A إلى مستقلبات فعالة منها إندوكسيفين. تختلف الاستجابة بحسب النسيج والمرافِقات البروتينية للمستقبل؛ فهو يحجب التنشيط الإستروجيني في الثدي، لكنه قد ينشط بعض المسارات جزئياً في العظم وبطانة الرحم والكبد. يعتمد جزء من الفعالية على تكوين endoxifen بواسطة CYP2D6.",
    mechanismEn:"Acts as an estrogen antagonist in breast tissue with partial agonist effects elsewhere; CYP2D6 and CYP3A contribute to active metabolites including endoxifen. Its activity depends on tissue-specific receptor co-regulators: it blocks estrogen-driven signalling in breast tissue but can partially activate selected pathways in bone, endometrium and liver. Part of its activity depends on CYP2D6-mediated formation of endoxifen.",
    "indicationsAr": [
      "العلاج المساعد لسرطان الثدي المبكر الإيجابي للمستقبلات الهرمونية.",
      "علاج سرطان الثدي المتقدم في حالات مختارة.",
      "تقليل خطر سرطان الثدي لدى فئات عالية الخطورة وفق تقييم متخصص."
    ],
    "indicationsEn": [
      "Adjuvant treatment of early hormone-receptor-positive breast cancer.",
      "Treatment of advanced breast cancer in selected patients.",
      "Breast-cancer risk reduction in selected high-risk populations after specialist assessment."
    ],
    "contraindicationsAr": [
      "الحمل والرضاعة وفق النشرة؛ يلزم منع حمل غير هرموني خلال العلاج وبعده للمدة المحددة.",
      "تاريخ خثار وريدي أو صمة رئوية عند استخدامه لبعض استطبابات الوقاية من سرطان الثدي أو DCIS.",
      "تحسس للمادة؛ يلزم تقييم خطر بطانة الرحم والخثار والسكتة."
    ],
    "contraindicationsEn": [
      "Pregnancy and breastfeeding according to labeling; nonhormonal contraception is required during treatment and for the label-specified period afterward.",
      "History of DVT or pulmonary embolism for selected breast-cancer risk-reduction or DCIS indications.",
      "Hypersensitivity; assess endometrial, thromboembolic and stroke risks."
    ],
    "adverseAr": [
      "هبات ساخنة وتعرق وإفرازات مهبلية واضطرابات دورة.",
      "خثار وريدي عميق وصمة رئوية وسكتة نادراً.",
      "زيادة خطر سرطان بطانة الرحم أو تغيراتها وفرط تنسجها.",
      "اضطرابات بصرية أو ساد وارتفاع إنزيمات كبدية."
    ],
    "adverseEn": [
      "Hot flashes, sweating, vaginal discharge and menstrual changes.",
      "DVT, pulmonary embolism and rare stroke.",
      "Increased risk of endometrial cancer or endometrial hyperplasia/changes.",
      "Visual disturbances, cataracts and elevated liver enzymes."
    ],
    "counselingAr": [
      "نظام شائع للعلاج المساعد 20 ملغ يومياً، لكن الجرعة والمدة يحددهما اختصاصي الأورام حسب الاستطباب.",
      "تجنب مثبطات CYP2D6 القوية مثل paroxetine وfluoxetine وbupropion إن أمكن؛ قد تخفض الإندوكسيفين والفعالية.",
      "اطلب تقييماً عاجلاً عند تورم ساق مفاجئ أو ضيق نفس أو ألم صدري أو نزف رحمي غير معتاد.",
      "لا توقف أو تغير العلاج أو مانع الحمل دون مراجعة الفريق المعالج."
    ],
    "counselingEn": [
      "A common adjuvant regimen is 20 mg daily, but dose and duration are determined by the oncology team and indication.",
      "Avoid strong CYP2D6 inhibitors such as paroxetine, fluoxetine and bupropion when possible; they may reduce endoxifen exposure and efficacy.",
      "Seek urgent assessment for unilateral leg swelling, sudden dyspnea, chest pain or unusual uterine bleeding.",
      "Do not stop or change treatment or contraception without the treating team."
    ],
    "doseNoteAr": "تختلف الجرعة والمدة حسب سرطان الثدي المبكر أو المتقدم أو الوقاية. نظام شائع للعلاج المساعد 20 ملغ يومياً، لكن الأنظمة تختلف بحسب النشرة والبروتوكول؛ لا تعتمد جرعة موحدة أو مدة ثابتة دون قرار اختصاصي.",
    "doseNoteEn": "Dose and duration vary for early or advanced breast cancer and risk reduction. A common adjuvant regimen is 20 mg daily, but regimens differ by label and protocol; do not apply a universal dose or duration without specialist direction.",
    "sources": [
      {
        "title": "DailyMed – Tamoxifen citrate tablets prescribing information",
        "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8c0eb763-420a-4106-ba56-526b53a7f72b"
      },
      {
        "title": "eMC – Tamoxifen 20 mg SmPC, CYP2D6 interactions",
        "url": "https://www.medicines.org.uk/emc/product/30769/smpc"
      }
    ],
    "review": "2026-12-26"
  }
,
{
  "id": "ceftriaxone",
  "category": "antibiotic",
  "nameAr": "سيفترياكسون",
  "nameEn": "Ceftriaxone",
  "generic": "Ceftriaxone sodium",
  "aliases": [
    "Rocephin",
    "روسيفين",
    "سيفترياكسون"
  ],
  "ingredients": [
    "Ceftriaxone"
  ],
  "classAr": "سيفالوسبورين من الجيل الثالث للحقن",
  "classEn": "Third-generation injectable cephalosporin",
  mechanismAr:"يرتبط ببروتينات ربط البنسلين ويثبط تشابك الببتيدوغليكان في جدار الخلية الجرثومية؛ قاتل للجراثيم الحساسة. يرتبط الدواء بمواقع PBPs ويوقف خطوة الترانسبيبتيداز المسؤولة عن تشابك الببتيدوغليكان؛ فيتراكم جدار غير مكتمل ويفقد صلابته ويصبح عرضة للتحلل أثناء نمو الجرثوم. تتحدد الفعالية بحسب ألفة PBPs ونفاذ الدواء ومقاومة بيتالاكتاماز، كما أن التأثير القاتل يعتمد على مدة بقاء التركيز الحر فوق MIC.",
  mechanismEn:"Binds penicillin-binding proteins and inhibits peptidoglycan cross-linking in the bacterial cell wall; bactericidal against susceptible organisms. The drug binds PBPs and blocks transpeptidation that cross-links peptidoglycan; incomplete wall material accumulates, wall strength falls and growing bacteria become vulnerable to lysis. Activity depends on PBP affinity, penetration and beta-lactamase resistance, and killing is related to the time free concentrations remain above MIC.",
  "indicationsAr": [
    "التهابات جرثومية متوسطة أو شديدة حساسة تشمل ذات الرئة والتهابات الدم والسحايا وبعض التهابات الجلد والعظام والمسالك.",
    "علاج السيلان غير المعقد وبعض الاستطبابات الوقائية الجراحية وفق النشرة والإرشادات المحلية.",
    "يُختار بناءً على موقع العدوى والزرع والحساسية؛ لا يغطي الزائفة الزنجارية أو الجراثيم المنتجة لبعض ESBL بصورة موثوقة."
  ],
  "indicationsEn": [
    "Moderate-to-severe susceptible bacterial infections including pneumonia, bacteremia, meningitis and selected skin, bone and urinary infections.",
    "Uncomplicated gonorrhea and selected surgical prophylaxis indications according to current guidance and labeling.",
    "Selection depends on infection site, culture and susceptibility; it is not reliable for Pseudomonas or many ESBL-producing organisms."
  ],
  "contraindicationsAr": [
    "تحسس شديد للسيفترياكسون أو السيفالوسبورينات؛ قيّم نوع التفاعل السابق مع بيتالاكتام.",
    "حديثو الولادة الخدج أو المصابون بفرط بيليروبين الدم لديهم موانع/قيود خاصة؛ راجع النشرة.",
    "ممنوع لدى حديثي الولادة بعمر 28 يوماً أو أقل ممن يحتاجون أو يُتوقع أن يحتاجوا محاليل وريدية حاوية على الكالسيوم."
  ],
  "contraindicationsEn": [
    "Serious hypersensitivity to ceftriaxone or cephalosporins; characterize prior beta-lactam reactions.",
    "Premature or hyperbilirubinemic neonates have specific restrictions; consult the product label.",
    "Contraindicated in neonates 28 days or younger who require or are expected to require calcium-containing IV solutions."
  ],
  "adverseAr": [
    "إسهال وطفح جلدي أو تفاعلات تحسسية.",
    "اضطرابات صفراوية أو ترسبات مرارية عكوسة وارتفاع إنزيمات الكبد.",
    "نقص خلايا الدم أو فقر دم انحلالي مناعي نادر لكنه خطير؛ التهاب قولون مرتبط بالمطثية العسيرة."
  ],
  "adverseEn": [
    "Diarrhea, rash and hypersensitivity reactions.",
    "Biliary sludge/pseudolithiasis and liver enzyme elevations.",
    "Cytopenias or rare serious immune hemolytic anemia; C. difficile-associated colitis."
  ],
  "counselingAr": [
    "يُعطى وريدياً أو عضلياً بحسب المستحضر؛ تحقق من التوافق والمذيب وطريق الإعطاء.",
    "لا تخلطه ولا تعطِه بالتزامن عبر نفس الخط مع محاليل وريدية حاوية على الكالسيوم؛ توجد استثناءات زمنية محددة لغير حديثي الولادة بعد غسل الخط وفق النشرة.",
    "راقب الحساسية الشديدة والإسهال المستمر وعلامات فقر الدم أو اليرقان.",
    "راجع الجرعة عند اجتماع قصور كلوي وكبدي شديدين، ولا تستخدمه دون استطباب جرثومي واضح."
  ],
  "counselingEn": [
    "Administer IV or IM according to the specific product; verify diluent, compatibility and route.",
    "Do not mix or simultaneously co-infuse through the same line with calcium-containing IV solutions; label-specific sequential administration rules apply only to non-neonates after line flushing.",
    "Monitor for severe allergy, persistent diarrhea, anemia or jaundice.",
    "Review dosing in combined severe renal and hepatic dysfunction and avoid unsupported antibacterial use."
  ],
  "doseNoteAr": "تختلف الجرعة حسب الاستطباب والعمر والوزن وشدة العدوى؛ جرعة البالغين الشائعة في كثير من الاستطبابات 1–2 غ يومياً مرة واحدة أو مقسمة، والحد الأقصى المعتاد 4 غ/اليوم وفق النشرة. السحايا وبعض العدوى الشديدة لها أنظمة مختلفة. جرعات الأطفال وحديثي الولادة تعتمد على الوزن والعمر بالساعات/الأيام والاستطباب؛ لا تُعمم جرعة البالغين. غالباً لا يلزم تعديل منفرد في القصور الكلوي أو الكبدي، لكن يلزم الحذر عند اجتماعهما.",
  "doseNoteEn": "Dose depends on indication, age, weight and severity. A common adult label regimen for many indications is 1–2 g daily once or divided, with a usual maximum of 4 g/day; meningitis and selected severe infections use different regimens. Pediatric and neonatal dosing is weight-, age- and indication-specific. Do not extrapolate adult doses. Single-organ renal or hepatic impairment often needs no adjustment, but combined severe impairment requires caution.",
  "sources": [
    {
      "title": "DailyMed – Ceftriaxone sodium injection prescribing information",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9c801096-ca61-4b29-a1e1-5f7e7813b191"
    },
    {
      "title": "DailyMed – Ceftriaxone calcium and neonatal precautions",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5116231f-82d1-44be-b08e-560c9a50e5c5"
    }
  ],
  "review": "2026-12-26"
},
{
  "id": "cefpodoxime",
  "category": "antibiotic",
  "nameAr": "سيفبودوكسيم",
  "nameEn": "Cefpodoxime",
  "generic": "Cefpodoxime proxetil",
  "aliases": [
    "Vantin",
    "سيفبودوكسيم بروكسيتيل"
  ],
  "ingredients": [
    "Cefpodoxime proxetil"
  ],
  "classAr": "سيفالوسبورين فموي من الجيل الثالث",
  "classEn": "Oral third-generation cephalosporin",
  mechanismAr:"يتحول طليعياً بعد الامتصاص إلى سيفبودوكسيم الفعال، الذي يثبط تصنيع جدار الخلية الجرثومية عبر الارتباط ببروتينات ربط البنسلين. يرتبط الدواء بمواقع PBPs ويوقف خطوة الترانسبيبتيداز المسؤولة عن تشابك الببتيدوغليكان؛ فيتراكم جدار غير مكتمل ويفقد صلابته ويصبح عرضة للتحلل أثناء نمو الجرثوم. تتحدد الفعالية بحسب ألفة PBPs ونفاذ الدواء ومقاومة بيتالاكتاماز، كما أن التأثير القاتل يعتمد على مدة بقاء التركيز الحر فوق MIC.",
  mechanismEn:"The oral prodrug is converted after absorption to active cefpodoxime, which inhibits bacterial cell-wall synthesis by binding penicillin-binding proteins. The drug binds PBPs and blocks transpeptidation that cross-links peptidoglycan; incomplete wall material accumulates, wall strength falls and growing bacteria become vulnerable to lysis. Activity depends on PBP affinity, penetration and beta-lactamase resistance, and killing is related to the time free concentrations remain above MIC.",
  "indicationsAr": [
    "التهاب البلعوم واللوزتين والجيوب الفكية الحاد الناجم عن جراثيم حساسة.",
    "ذات الرئة المكتسبة من المجتمع وتفاقم التهاب القصبات الجرثومي الحاد لدى فئات مناسبة.",
    "بعض التهابات الجلد والمسالك البولية غير المعقدة وفق الجراثيم والحساسية."
  ],
  "indicationsEn": [
    "Pharyngitis/tonsillitis and acute maxillary sinusitis caused by susceptible organisms.",
    "Community-acquired pneumonia and acute bacterial exacerbations of chronic bronchitis in appropriate patients.",
    "Selected skin infections and uncomplicated urinary tract infections based on pathogen susceptibility."
  ],
  "contraindicationsAr": [
    "تحسس شديد سابق للسيفبودوكسيم أو السيفالوسبورينات؛ قيّم حساسية بيتالاكتام.",
    "لا يستخدم عند غياب عدوى جرثومية مثبتة أو مشتبه بها بقوة.",
    "تحتاج الحساسية الفورية الشديدة للبنسلين إلى تقييم فردي قبل الصرف."
  ],
  "contraindicationsEn": [
    "Serious hypersensitivity to cefpodoxime or cephalosporins; assess beta-lactam allergy history.",
    "Do not use without a proven or strongly suspected bacterial infection.",
    "A history of severe immediate penicillin allergy requires individualized assessment."
  ],
  "adverseAr": [
    "إسهال وغثيان وألم بطني.",
    "طفح أو شرى وتفاعلات تحسسية.",
    "نادرًا: التهاب قولون مرتبط بالمطثية العسيرة أو اضطرابات دموية/كبدية."
  ],
  "adverseEn": [
    "Diarrhea, nausea and abdominal discomfort.",
    "Rash, urticaria and hypersensitivity reactions.",
    "Rare C. difficile-associated colitis or hematologic/hepatic abnormalities."
  ],
  "counselingAr": [
    "الأقراص تؤخذ مع الطعام لتحسين الامتصاص؛ لا تعمم ذلك على كل الأشكال دون مراجعة النشرة.",
    "مضادات الحموضة بجرعات عالية وحاصرات H2 قد تقلل الامتصاص؛ راجع الفواصل والنشرة.",
    "راجع الفاصل الجرعي عند CrCl أقل من 30 مل/دقيقة؛ في الغسيل الدموي تختلف مواعيد الجرعات.",
    "معلق الأطفال له جرعات محسوبة بالوزن وتركيزات مختلفة؛ لا تستبدل جرعة القرص بجرعة المعلق."
  ],
  "counselingEn": [
    "Film-coated tablets should be taken with food to enhance absorption; verify formulation-specific instructions.",
    "High-dose antacids and H2 blockers may reduce absorption; follow label-specific spacing guidance.",
    "Extend the dosing interval when CrCl is below 30 mL/min; hemodialysis requires a distinct schedule.",
    "Pediatric suspension dosing is weight- and concentration-specific; do not substitute tablet regimens."
  ],
  "doseNoteAr": "جرعة البالغين تختلف حسب الاستطباب: من الأنظمة الواردة بالنشرة 100 ملغ كل 12 ساعة لبعض الاستطبابات مثل التهاب البلعوم أو التهاب البول، و200 ملغ كل 12 ساعة لالتهاب الجيوب أو ذات الرئة، وقد تختلف جرعات الجلد. تؤخذ الأقراص مع الطعام. عند CrCl أقل من 30 مل/دقيقة يُمدد الفاصل عادة إلى كل 24 ساعة؛ الغسيل الدموي له جدول خاص. جرعات الأطفال للمعلق تُحسب بالوزن والاستطباب.",
  "doseNoteEn": "Adult regimens are indication-specific: labeling includes 100 mg every 12 hours for some indications such as pharyngitis or UTI, and 200 mg every 12 hours for sinusitis or pneumonia; skin regimens may differ. Tablets are taken with food. For CrCl below 30 mL/min, the interval is generally extended to every 24 hours; hemodialysis has a separate schedule. Pediatric suspension doses are weight- and indication-based.",
  "sources": [
    {
      "title": "DailyMed – Cefpodoxime proxetil tablets prescribing information",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8519a9d8-7106-4545-bc58-859ee9a6708e"
    },
    {
      "title": "DailyMed – Cefpodoxime drug interaction and absorption information",
      "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=8519a9d8-7106-4545-bc58-859ee9a6708e&type=display"
    }
  ],
  "review": "2026-12-26"
},
{
  "id": "enoxaparin",
  "category": "hematologic",
  "nameAr": "إنوكسابارين",
  "nameEn": "Enoxaparin",
  "generic": "Enoxaparin sodium",
  "aliases": [
    "Lovenox",
    "Clexane",
    "كليكسان",
    "لوفينوكس"
  ],
  "ingredients": [
    "Enoxaparin sodium"
  ],
  "classAr": "هيبارين منخفض الوزن الجزيئي",
  "classEn": "Low-molecular-weight heparin (LMWH)",
  mechanismAr:"يعزز تثبيط العامل Xa عبر مضاد الثرومبين، مع تأثير أقل على الثرومبين IIa مقارنة بالهيبارين غير المجزأ. الارتباط بالخماسي السكري في مضاد الثرومبين يغير شكله ويزيد تثبيط Xa؛ أما تثبيط IIa فيتطلب سلسلة أطول لتقريب الثرومبين من مضاد الثرومبين. لذلك تكون نسبة النشاط المضاد لـXa إلى IIa أعلى من الهيبارين غير المجزأ.",
  mechanismEn:"Enhances antithrombin-mediated factor Xa inhibition, with less activity against thrombin (factor IIa) than unfractionated heparin. Binding to antithrombin's pentasaccharide changes its conformation and accelerates Xa inhibition; IIa inhibition requires a longer chain to bridge thrombin to antithrombin. Its anti-Xa to anti-IIa activity ratio is therefore higher than that of unfractionated heparin.",
  "indicationsAr": [
    "الوقاية من الخثار الوريدي العميق بعد بعض العمليات الجراحية أو لدى المرضى قليلي الحركة أثناء المرض الحاد.",
    "علاج الخثار الوريدي العميق مع أو دون صمة رئوية.",
    "استطبابات قلبية إكليلية حادة محددة وفق بروتوكولات المستشفى."
  ],
  "indicationsEn": [
    "DVT prophylaxis after selected surgeries or in acutely ill medical patients with restricted mobility.",
    "Treatment of DVT with or without pulmonary embolism.",
    "Selected acute coronary syndrome indications under hospital protocols."
  ],
  "contraindicationsAr": [
    "نزف كبير فعال أو اضطراب نزفي شديد.",
    "قلة صفيحات مناعية محرضة بالهيبارين حديثة أو أجسام مضادة HIT مع اعتبارات النشرة.",
    "تحسس شديد للإنوكسابارين أو الهيبارين أو منتجات الخنزير وفق المستحضر."
  ],
  "contraindicationsEn": [
    "Active major bleeding or severe bleeding disorder.",
    "Recent immune-mediated heparin-induced thrombocytopenia or relevant HIT antibodies per labeling.",
    "Serious hypersensitivity to enoxaparin, heparin or porcine products as applicable to the product."
  ],
  "adverseAr": [
    "نزف وفقر دم أو كدمات وورم دموي موضع الحقن.",
    "قلة صفيحات بما فيها HIT؛ راقب تعداد الصفيحات بحسب الخطورة.",
    "ارتفاع إنزيمات الكبد وفرط بوتاسيوم الدم؛ ورم دموي شوكي/فوق الجافية نادر وخطير."
  ],
  "adverseEn": [
    "Bleeding, anemia, bruising and injection-site hematoma.",
    "Thrombocytopenia including HIT; monitor platelet counts according to risk.",
    "Elevated liver enzymes, hyperkalemia and rare serious spinal/epidural hematoma."
  ],
  "counselingAr": [
    "الجرعة وقائية أو علاجية بحسب الاستطباب والوزن ووظيفة الكلى؛ لا تستبدل الأنظمة بعضها ببعض.",
    "راجع CrCl قبل البدء؛ القصور الشديد يتطلب خفض الجرعة أو تعديل النظام وفق الاستطباب.",
    "تحذير مهم قبل التخدير النصفي/فوق الجافية أو البزل القطني: توقيت الجرعة والقثطرة يجب أن يحدده الفريق المعالج.",
    "تجنب الجمع غير المراجع مع NSAIDs أو مضادات الصفيحات أو مضادات التخثر الأخرى؛ راقب النزف والصفائح."
  ],
  "counselingEn": [
    "Prophylactic and therapeutic regimens differ by indication, body weight and renal function; they are not interchangeable.",
    "Assess CrCl before initiation; severe renal impairment requires indication-specific dose reduction or regimen adjustment.",
    "Important neuraxial/spinal warning: timing of doses and catheter placement/removal must be managed by the procedural team.",
    "Avoid unreviewed combinations with NSAIDs, antiplatelets or other anticoagulants; monitor bleeding and platelets."
  ],
  "doseNoteAr": "لا توجد جرعة موحدة: الوقاية بعد الجراحة أو لدى المرضى الطبيين تختلف عن علاج DVT/PE ومتلازمات الشريان التاجي. الجرعات العلاجية غالباً محسوبة بالوزن، ويستلزم CrCl أقل من 30 مل/دقيقة تعديلاً خاصاً. توقيت البزل النخاعي/القثاطر يعتمد على الجرعة والكلية والإجراء؛ لا تستعمل أرقاماً عامة لتحديد التوقيت. راجع النشرة والبروتوكول المحلي.",
  "doseNoteEn": "There is no single dose: postoperative/medical prophylaxis differs from DVT/PE treatment and acute coronary syndrome regimens. Therapeutic doses are commonly weight-based, and CrCl below 30 mL/min requires specific adjustment. Neuraxial catheter timing depends on dose, renal function and procedure; do not apply generic timing. Follow the current label and local protocol.",
  "sources": [
    {
      "title": "DailyMed – Lovenox (enoxaparin sodium) prescribing information, updated 2026",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59"
    },
    {
      "title": "DailyMed – Enoxaparin renal dose adjustment and neuraxial precautions",
      "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=3d263380-4f44-4fd8-aa2a-e69702ab258f&type=display"
    }
  ],
  "review": "2026-12-26"
},
{
  "id": "dabigatran",
  "category": "hematologic",
  "nameAr": "دابيغاتران",
  "nameEn": "Dabigatran",
  "generic": "Dabigatran etexilate",
  "aliases": [
    "Pradaxa",
    "براداكسا"
  ],
  "ingredients": [
    "Dabigatran etexilate"
  ],
  "classAr": "مضاد تخثر فموي مباشر مثبط للثرومبين",
  "classEn": "Direct oral thrombin inhibitor",
  mechanismAr:"يتحول إيتكسيلات دابيغاتران إلى دابيغاتران الفعال الذي يثبط الثرومبين الحر والمرتبط بالخثرة بشكل مباشر وعكوس. حصر الثرومبين يمنع تحويل الفيبرينوجين الذائب إلى فيبرين ويحد من تنشيط عوامل التخثر المعتمدة على الثرومبين وتغذية سلسلة التخثر الراجعة. يشمل تأثيره الثرومبين المرتبط بالخثرة وليس الحر فقط.",
  mechanismEn:"Dabigatran etexilate is converted to active dabigatran, which directly and reversibly inhibits free and clot-bound thrombin. Thrombin blockade prevents conversion of soluble fibrinogen to fibrin and limits thrombin-mediated activation of clotting factors and coagulation feedback. It inhibits clot-bound as well as free thrombin.",
  "indicationsAr": [
    "خفض خطر السكتة والصمة الجهازية لدى بالغين مختارين مصابين برجفان أذيني غير صمامي.",
    "علاج DVT والصمة الرئوية وتقليل خطر النكس بعد العلاج الأولي وفق النشرة.",
    "الوقاية من الخثار بعد جراحة استبدال الورك في البلدان والاستطبابات التي تعتمد هذا الاستخدام."
  ],
  "indicationsEn": [
    "Stroke and systemic embolism risk reduction in selected adults with nonvalvular atrial fibrillation.",
    "Treatment of DVT/PE and reduction of recurrence risk after initial therapy according to labeling.",
    "VTE prophylaxis after hip replacement in jurisdictions and indications where labeled."
  ],
  "contraindicationsAr": [
    "نزف مرضي فعال أو تحسس شديد للمادة.",
    "صمام قلبي ميكانيكي؛ لا يستبدل به الوارفارين في هذه الحالة.",
    "قصور كلوي شديد في بعض الاستطبابات أو مشاركة مثبطات P-gp بحسب CrCl والنشرة."
  ],
  "contraindicationsEn": [
    "Active pathological bleeding or serious hypersensitivity.",
    "Mechanical prosthetic heart valve; dabigatran is not a warfarin substitute in this setting.",
    "Severe renal impairment for specific indications or P-gp inhibitor combinations according to CrCl and labeling."
  ],
  "adverseAr": [
    "نزف وكدمات؛ نزف هضمي قد يكون مهماً.",
    "عسر هضم أو ألم بطني وغثيان.",
    "قد يحدث خثار عند الإيقاف المبكر دون تغطية بديلة مناسبة."
  ],
  "adverseEn": [
    "Bleeding and bruising; gastrointestinal bleeding may be significant.",
    "Dyspepsia, abdominal pain and nausea.",
    "Thrombotic events may occur after premature discontinuation without appropriate alternative anticoagulation."
  ],
  "counselingAr": [
    "قيّم CrCl قبل البدء وراقب الوظيفة الكلوية دورياً؛ القصور الحاد يستلزم إيقافه وتقييم بديل.",
    "ابتلع الكبسولة كاملة؛ لا تفتحها أو تسحقها أو تمضغها لأن التعرض قد يرتفع.",
    "احفظ الكبسولات في العبوة الأصلية وأغلقها بإحكام؛ اتبع مدة الصلاحية بعد الفتح في النشرة المحلية.",
    "لا تستخدم INR لمعايرة تأثيره؛ عند الحاجة قد تستخدم اختبارات aPTT أو ECT وفق السياق."
  ],
  "counselingEn": [
    "Assess CrCl before treatment and periodically; acute renal failure requires discontinuation and consideration of an alternative.",
    "Swallow capsules whole; do not open, crush or chew because exposure may increase.",
    "Keep capsules in the original tightly closed packaging and follow the product-specific in-use expiry.",
    "INR is not used to monitor dabigatran; aPTT or ECT may be used when assessment is necessary."
  ],
  "doseNoteAr": "الجرعة تختلف حسب الاستطباب والعمر ووظيفة الكلى والتداخلات مع مثبطات P-gp. في الرجفان الأذيني غير الصمامي توجد أنظمة مختلفة بحسب CrCl، بينما علاج DVT/PE يتطلب مرحلة علاج أولية بمضاد تخثر حقني قبل الدابيغاتران. لا توجد جرعة موحدة لكل الاستطبابات، ولا تعطى توصية عند القصور الكلوي الشديد دون مراجعة النشرة المحلية. لا تستخدم INR.",
  "doseNoteEn": "Dose varies by indication, age, renal function and P-gp interactions. Nonvalvular AF regimens differ by CrCl, while DVT/PE treatment requires an initial course of parenteral anticoagulation before dabigatran. There is no universal regimen; severe renal impairment requires label-specific review. INR is not used.",
  "sources": [
    {
      "title": "DailyMed – Dabigatran etexilate capsules prescribing information",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c0379093-3e19-45ae-a616-0f24a1d255f4"
    },
    {
      "title": "DailyMed – Dabigatran indication-specific dosing and P-gp adjustments",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e7eff2fc-3fac-4ad5-985b-2b8cc28eb84a"
    }
  ],
  "review": "2026-12-26"
},
{
  "id": "vancomycin-injection",
  "category": "antibiotic",
  "nameAr": "فانكوميسين (حقن)",
  "nameEn": "Vancomycin injection",
  "generic": "Vancomycin hydrochloride",
  "aliases": [
    "Vancocin IV",
    "فانكوسين"
  ],
  "ingredients": [
    "Vancomycin hydrochloride"
  ],
  "classAr": "مضاد حيوي من زمرة الغليكوببتيدات",
  "classEn": "Glycopeptide antibacterial",
  mechanismAr:"يرتبط بنهاية D-Ala-D-Ala لطلائع الببتيدوغليكان ويثبط تصنيع جدار الخلية الجرثومية؛ فعال ضد جراثيم إيجابية الغرام الحساسة بما فيها MRSA. يرتبط بطلائع الجدار نفسها عند D-Ala-D-Ala، فيحجب استطالة الببتيدوغليكان وتشابكه مكانياً، بخلاف بيتالاكتام الذي يستهدف إنزيم PBP. تمنع طبقة الغشاء الخارجي في الجراثيم سلبية الغرام وصوله إلى الهدف عادةً.",
  mechanismEn:"Binds the D-Ala-D-Ala terminus of peptidoglycan precursors and inhibits cell-wall synthesis; active against susceptible Gram-positive organisms including MRSA. It binds the wall precursor itself at D-Ala-D-Ala, sterically blocking peptidoglycan elongation and cross-linking, unlike beta-lactams that target PBPs. The outer membrane of Gram-negative bacteria generally prevents access to its target.",
  "indicationsAr": [
    "التهابات جهازية خطيرة ناجمة عن جراثيم إيجابية الغرام حساسة، بما فيها بعض أخماج MRSA.",
    "تجرثم الدم والتهاب الشغاف والعظام والجلد والأنسجة الرخوة وبعض التهابات الجهاز التنفسي وفق الزرع والحساسية.",
    "هذا الملف خاص بالشكل الوريدي؛ فانكوميسين الفموي له استعمالات معوية مختلفة ولا يعالج العدوى الجهازية."
  ],
  "indicationsEn": [
    "Serious systemic infections caused by susceptible Gram-positive organisms, including selected MRSA infections.",
    "Bacteremia, endocarditis, bone, skin/soft-tissue and selected respiratory infections according to cultures and susceptibility.",
    "This profile is for IV formulation; oral vancomycin has distinct intestinal indications and does not treat systemic infection."
  ],
  "contraindicationsAr": [
    "تحسس شديد معروف للفانكوميسين.",
    "لا يُعطى وريدياً كحقن سريع أو bolus؛ يجب التخفيف والتسريب.",
    "لا تستخدم الشكل الوريدي لعلاج التهاب القولون بالمطثية العسيرة بدلاً من الشكل الفموي المخصص."
  ],
  "contraindicationsEn": [
    "Known serious hypersensitivity to vancomycin.",
    "Do not administer as a rapid IV push or bolus; dilute and infuse.",
    "Do not use the IV formulation as a substitute for oral vancomycin in C. difficile colitis."
  ],
  "adverseAr": [
    "تفاعل التسريب: احمرار وحكة وألم صدري أو هبوط ضغط، خاصة مع التسريب السريع.",
    "أذية كلوية حادة؛ يزداد الخطر مع التعرض المرتفع أو أدوية سامة للكلية.",
    "سمية سمعية وقلة عدلات والتهاب وريدي وتفاعلات جلدية شديدة نادرة."
  ],
  "adverseEn": [
    "Infusion reaction with flushing, pruritus, chest/back discomfort or hypotension, especially with rapid infusion.",
    "Acute kidney injury; risk rises with high exposure and concomitant nephrotoxins.",
    "Ototoxicity, neutropenia, phlebitis and rare severe cutaneous reactions."
  ],
  "counselingAr": [
    "يُعطى وريدياً بالتسريب المخفف لمدة لا تقل عن 60 دقيقة؛ وقد يلزم وقت أطول بحسب الجرعة ومعدل التسريب.",
    "راقب وظائف الكلى وتراكيز/تعرض الفانكوميسين وفق بروتوكول المنشأة، خصوصاً عند تغير الوظيفة الكلوية.",
    "تجنب المشاركة غير المراجعة مع أدوية سامة للكلية أو السمع، وراقب مع piperacillin/tazobactam.",
    "ميّز بين الشكل الوريدي والفموي؛ لا تخلط بين استطباباتهما."
  ],
  "counselingEn": [
    "Administer as a diluted IV infusion over at least 60 minutes; larger doses or infusion-rate limits may require longer.",
    "Monitor renal function and vancomycin exposure/concentrations according to institutional protocol, especially when renal function changes.",
    "Review concomitant nephrotoxic or ototoxic medicines; monitor closely with piperacillin/tazobactam.",
    "Distinguish IV from oral formulations; their indications are not interchangeable."
  ],
  "doseNoteAr": "الجرعة تعتمد على الوزن ووظيفة الكلى وشدة العدوى والهدف العلاجي ومراقبة التعرض؛ لا تعتمد جرعة ثابتة أو trough منفرداً لكل المرضى. النشرة تذكر أنظمة مرجعية للبالغين ذوي الوظيفة الكلوية الطبيعية، لكن العلاج الخطير يتطلب ضبطاً ومراقبة حسب بروتوكول المؤسسة. التسريب لا يقل عن 60 دقيقة، وقد يلزم أطول. هذا الملف خاص بالحقن الوريدي فقط.",
  "doseNoteEn": "Dosing depends on body weight, renal function, infection severity, therapeutic target and exposure monitoring; do not apply one fixed dose or trough target to every patient. The label provides reference regimens for adults with normal renal function, but serious infections require individualized dosing and monitoring under institutional protocols. Infuse over at least 60 minutes, often longer. This profile is IV injection only.",
  "sources": [
    {
      "title": "DailyMed – Vancomycin hydrochloride injection prescribing information, 2026",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c757e65b-ca6f-4c00-afe2-025962b43d31"
    },
    {
      "title": "DailyMed – Vancomycin infusion reaction and nephrotoxicity precautions",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4239165c-4c15-b78e-e063-6294a90ae6af"
    }
  ],
  "review": "2026-12-26"
}
,
 {
  id:"oxybutynin-er",category:"urologic",nameAr:"أوكسيبوتينين ممتد التحرر",nameEn:"Oxybutynin extended-release",generic:"Oxybutynin chloride",aliases:["Ditropan XL","أوكسيبوتينين XL","أوكسيبيوتينين"],ingredients:["Oxybutynin chloride"],classAr:"مضاد مسكاريني لعلاج فرط نشاط المثانة",classEn:"Antimuscarinic for overactive bladder",
  mechanismAr:"مضاد للمستقبلات المسكارينية يقلل تقلصات العضلة النافصة غير الملائمة ويزيد سعة المثانة. تأثيره المضاد للكولين قد يكون مركزياً ومحيطياً، ويزداد العبء مع الأدوية المضادة للكولين الأخرى. يقلل حصر مستقبلات المسكارين استجابة العضلة النافصة للأستيل كولين خلال طور التخزين، فيخفف التقلصات غير الملائمة والإلحاح والتواتر. تختلف الألفة للمستقبلات والعبور إلى الدماغ والمستقلبات الفعالة بين الأدوية، ولا تعني الانتقائية النسبية غياب التأثيرات المضادة للكولين الجهازية.",
  mechanismEn:"A muscarinic receptor antagonist that reduces involuntary detrusor contractions and increases bladder capacity. Its anticholinergic effects may be central and peripheral, with cumulative burden from other anticholinergic medicines. Muscarinic blockade reduces detrusor responsiveness to acetylcholine during storage, relieving involuntary contractions, urgency and frequency. Receptor affinity, CNS penetration and active metabolites differ among agents; relative selectivity does not eliminate systemic anticholinergic effects.",
  indicationsAr:["أعراض فرط نشاط المثانة لدى البالغين: الإلحاح والتواتر والسلس الإلحاحي.","فرط نشاط النافصة العصبي لدى أطفال بعمر 6 سنوات فأكثر في مستحضرات ممتدة التحرر المعتمدة، وفق تقييم اختصاصي."],
  indicationsEn:["Adult overactive bladder with urgency, frequency and urge urinary incontinence.","Neurogenic detrusor overactivity in children aged 6 years and older for labeled extended-release products, under specialist assessment."],
  contraindicationsAr:["احتباس البول أو المعدة.","زرق انسداد الزاوية غير المضبوط.","تحسس معروف للمادة أو السواغات.","الحذر الشديد عند انسداد مخرج المثانة، بطء حركة الأمعاء، الوهن العضلي، باركنسون أو الخرف."],
  contraindicationsEn:["Urinary retention or gastric retention.","Uncontrolled narrow-angle glaucoma.","Known hypersensitivity to oxybutynin or product components.","Use great caution with bladder-outlet obstruction, reduced gastrointestinal motility, myasthenia gravis, Parkinson disease or dementia."],
  adverseAr:["جفاف الفم والإمساك وتشوش الرؤية.","نعاس ودوخة وقد يحدث ارتباك أو هلوسة أو هياج، خصوصاً لدى المسنين.","قد يفاقم احتباس البول أو الإمساك الشديد وقد يحدث وذمة وعائية نادراً."],
  adverseEn:["Dry mouth, constipation and blurred vision.","Somnolence and dizziness; confusion, hallucinations or agitation may occur, particularly in older adults.","May worsen urinary retention or severe constipation; angioedema has been reported rarely."],
  counselingAr:["هذا الملف خاص بالأقراص ممتدة التحرر؛ تُبلع كاملة ولا تُسحق أو تُمضغ أو تُقسم.","تجنب الجمع غير الضروري مع مضادات الكولين ومضادات الهيستامين المهدئة ومضادات الاكتئاب ثلاثية الحلقات.","راقب الإمساك والنعاس والارتباك وصعوبة التبول؛ اطلب التقييم عند احتباس البول أو تورم الوجه/اللسان.","لا توجد بيانات كافية لتعديل الجرعة في القصور الكلوي أو الكبدي؛ يلزم تقييم فردي."],
  counselingEn:["This profile is for extended-release tablets; swallow whole and do not crush, chew or split.","Avoid unnecessary duplication with other anticholinergics, sedating antihistamines or tricyclic antidepressants.","Monitor constipation, somnolence, confusion and difficulty urinating; seek care for retention or facial/tongue swelling.","Renal and hepatic impairment dosing has not been adequately studied; individual assessment is required."],
  doseNoteAr:"للبالغين: بدء 5 أو 10 ملغ مرة يومياً، وتعديل بمقدار 5 ملغ على فواصل تقارب أسبوعاً حسب الفعالية والتحمل؛ الحد الأقصى في النشرة المختارة 30 ملغ/اليوم. للأطفال 6 سنوات فأكثر في فرط نشاط النافصة العصبي: بدء 5 ملغ يومياً، والحد الأقصى 20 ملغ/اليوم وفق المنتج. لا تنقل جرعات الأقراص الفورية إلى ممتدة التحرر.",
  doseNoteEn:"Adults: start 5 or 10 mg once daily; adjust in 5-mg increments at roughly weekly intervals according to response and tolerability; the selected label maximum is 30 mg/day. Children aged 6 years and older with neurogenic detrusor overactivity: start 5 mg daily, maximum 20 mg/day per product label. Do not transfer immediate-release regimens to extended-release tablets.",
  sources:[{title:"DailyMed – Oxybutynin chloride extended-release tablets, revised 2026",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5dca4b55-5a94-4487-8a31-d15e98edab26"},{title:"DailyMed – Oxybutynin ER contraindications and CNS precautions",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7688cce8-797d-454c-95fb-52689741582e"}],review:"2026-12-26"
 },
 {
  id:"solifenacin",category:"urologic",nameAr:"سوليفيناسين",nameEn:"Solifenacin",generic:"Solifenacin succinate",aliases:["Vesicare","سوليفيناسين سكسينات","فيسيكير"],ingredients:["Solifenacin succinate"],classAr:"مضاد مسكاريني انتقائي نسبياً لعلاج فرط نشاط المثانة",classEn:"Relatively selective antimuscarinic for overactive bladder",
  mechanismAr:"مضاد تنافسي للمستقبلات المسكارينية، مع انتقائية وظيفية نسبية للمثانة، يقلل نشاط العضلة النافصة والإلحاح والتواتر. لا تلغي الانتقائية خطر الآثار المضادة للكولين. يقلل حصر مستقبلات المسكارين استجابة العضلة النافصة للأستيل كولين خلال طور التخزين، فيخفف التقلصات غير الملائمة والإلحاح والتواتر. تختلف الألفة للمستقبلات والعبور إلى الدماغ والمستقلبات الفعالة بين الأدوية، ولا تعني الانتقائية النسبية غياب التأثيرات المضادة للكولين الجهازية.",
  mechanismEn:"A competitive muscarinic receptor antagonist with relative functional selectivity for the bladder, reducing detrusor activity, urgency and frequency. Selectivity does not eliminate anticholinergic adverse effects. Muscarinic blockade reduces detrusor responsiveness to acetylcholine during storage, relieving involuntary contractions, urgency and frequency. Receptor affinity, CNS penetration and active metabolites differ among agents; relative selectivity does not eliminate systemic anticholinergic effects.",
  indicationsAr:["علاج أعراض فرط نشاط المثانة لدى البالغين، بما فيها السلس الإلحاحي والإلحاح وكثرة التبول."],
  indicationsEn:["Treatment of adult overactive bladder symptoms, including urge urinary incontinence, urgency and urinary frequency."],
  contraindicationsAr:["احتباس البول أو المعدة.","زرق انسداد الزاوية غير المضبوط.","تحسس للمادة.","لا تتجاوز 5 ملغ يومياً في القصور الكلوي الشديد أو القصور الكبدي المتوسط أو مع مثبطات CYP3A4 القوية؛ لا يستخدم في القصور الكبدي الشديد."],
  contraindicationsEn:["Urinary retention or gastric retention.","Uncontrolled narrow-angle glaucoma.","Hypersensitivity to solifenacin.","Do not exceed 5 mg/day in severe renal impairment, moderate hepatic impairment or with strong CYP3A4 inhibitors; avoid in severe hepatic impairment."],
  adverseAr:["جفاف الفم والإمساك والغثيان.","تشوش الرؤية وجفاف العين والنعاس.","قد يحدث احتباس بول أو إطالة QT لدى المعرضين، مع احتمال أعراض عصبية مضادة للكولين."],
  adverseEn:["Dry mouth, constipation and nausea.","Blurred vision, dry eyes and somnolence.","Urinary retention may occur; consider QT risk in susceptible patients and possible anticholinergic CNS effects."],
  counselingAr:["يؤخذ مرة يومياً ويُبلع القرص كاملاً مع الماء، مع الطعام أو بدونه.","راجع وظائف الكلى والكبد والأدوية المثبطة لـCYP3A4 قبل رفع الجرعة إلى 10 ملغ.","اسأل عن الزرق واحتباس البول والإمساك، وراجع الأدوية المطيلة لـQT عند وجود عوامل خطورة.","قد يتأخر التحسن الكامل؛ لا ترفع الجرعة ذاتياً."],
  counselingEn:["Take once daily and swallow the tablet whole with water, with or without food.","Review renal and hepatic function and strong CYP3A4 inhibitors before increasing to 10 mg.","Check glaucoma, urinary retention and constipation history; review QT-prolonging medicines when risk factors exist.","Full benefit may take time; do not increase the dose without review."],
  doseNoteAr:"الجرعة المعتادة 5 ملغ فموياً مرة يومياً؛ يمكن رفعها إلى 10 ملغ إذا كان التحمل جيداً. الحد الأقصى 5 ملغ يومياً عند CrCl أقل من 30 مل/دقيقة، أو Child-Pugh B، أو مشاركة مثبط CYP3A4 قوي. لا يستخدم في Child-Pugh C. لا توجد جرعة أطفال معتمدة لهذا الاستطباب في النشرة المشار إليها.",
  doseNoteEn:"Usual dose: 5 mg orally once daily; may increase to 10 mg once daily if tolerated. Maximum 5 mg/day with CrCl below 30 mL/min, Child-Pugh B impairment or a strong CYP3A4 inhibitor. Do not use in Child-Pugh C. No pediatric dose is established for this indication in the cited label.",
  sources:[{title:"DailyMed – Solifenacin succinate tablets prescribing information, revised 2026",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=56026679-4002-a6c6-e063-6294a90a7b55"},{title:"DailyMed – Solifenacin full prescribing information",url:"https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=1d8e8f6f-0a59-479f-8415-c5c5f19e1977&type=display"}],review:"2026-12-26"
 },
 {
  id:"tolterodine-er",category:"urologic",nameAr:"تولتيرودين ممتد التحرر",nameEn:"Tolterodine extended-release",generic:"Tolterodine tartrate",aliases:["Detrol LA","ديترول LA","تولتيرودين"],ingredients:["Tolterodine tartrate"],classAr:"مضاد مسكاريني لعلاج فرط نشاط المثانة",classEn:"Antimuscarinic for overactive bladder",
  mechanismAr:"مضاد تنافسي للمستقبلات المسكارينية يقلل تقلصات النافصة والإلحاح والتواتر. يتحول جزئياً إلى مستقلب فعال 5-hydroxymethyl tolterodine؛ ويتأثر التعرض بمثبطات CYP3A4 وبعض حالات القصور. يقلل حصر مستقبلات المسكارين استجابة العضلة النافصة للأستيل كولين خلال طور التخزين، فيخفف التقلصات غير الملائمة والإلحاح والتواتر. تختلف الألفة للمستقبلات والعبور إلى الدماغ والمستقلبات الفعالة بين الأدوية، ولا تعني الانتقائية النسبية غياب التأثيرات المضادة للكولين الجهازية.",
  mechanismEn:"A competitive muscarinic antagonist that reduces detrusor contractions, urgency and frequency. It is partly converted to the active 5-hydroxymethyl metabolite; exposure is affected by CYP3A4 inhibitors and organ impairment. Muscarinic blockade reduces detrusor responsiveness to acetylcholine during storage, relieving involuntary contractions, urgency and frequency. Receptor affinity, CNS penetration and active metabolites differ among agents; relative selectivity does not eliminate systemic anticholinergic effects.",
  indicationsAr:["علاج أعراض فرط نشاط المثانة لدى البالغين، بما فيها الإلحاح والتواتر والسلس الإلحاحي."],
  indicationsEn:["Treatment of adult overactive bladder symptoms, including urgency, frequency and urge urinary incontinence."],
  contraindicationsAr:["احتباس البول أو المعدة.","زرق انسداد الزاوية غير المضبوط.","تحسس معروف لتولتيرودين أو فيزوتيرودين أو مكونات المستحضر.","لا يوصى به عند CrCl أقل من 10 مل/دقيقة أو القصور الكبدي الشديد."],
  contraindicationsEn:["Urinary retention or gastric retention.","Uncontrolled narrow-angle glaucoma.","Known hypersensitivity to tolterodine, fesoterodine or product components.","Not recommended with CrCl below 10 mL/min or severe hepatic impairment."],
  adverseAr:["جفاف الفم والإمساك والصداع.","دوخة وجفاف العين وتشوش الرؤية.","قد يسبب احتباس البول، وقد يطيل QT لدى بعض المرضى المعرضين."],
  adverseEn:["Dry mouth, constipation and headache.","Dizziness, dry eyes and blurred vision.","May cause urinary retention and may prolong QT in susceptible patients."],
  counselingAr:["الجرعة المعتادة لممتد التحرر 4 ملغ مرة يومياً؛ تُبلع الكبسولة كاملة.","تُخفض إلى 2 ملغ يومياً في القصور الكلوي الشديد CrCl 10–30، أو Child-Pugh A/B، أو مع مثبطات CYP3A4 القوية وفق النشرة.","تجنب التكرار مع مضادات الكولين وراقب الإمساك واحتباس البول والدوخة.","لا تخلط بين الكبسولات ممتدة التحرر والأقراص فورية التحرر."],
  counselingEn:["Usual extended-release dose is 4 mg once daily; swallow the capsule whole.","Reduce to 2 mg once daily with severe renal impairment (CrCl 10–30), Child-Pugh A/B impairment or strong CYP3A4 inhibitors, per label.","Avoid duplicate anticholinergic therapy and monitor constipation, urinary retention and dizziness.","Do not confuse extended-release capsules with immediate-release tablets."],
  doseNoteAr:"ممتد التحرر: 4 ملغ مرة يومياً؛ يمكن خفضها إلى 2 ملغ حسب الاستجابة والتحمل. 2 ملغ مرة يومياً عند Child-Pugh A/B أو CrCl 10–30 مل/دقيقة أو مثبط CYP3A4 قوي. لا يوصى به عند CrCl أقل من 10 أو Child-Pugh C. هذه الجرعات تخص الكبسولات ممتدة التحرر فقط.",
  doseNoteEn:"Extended-release: 4 mg once daily; may be reduced to 2 mg based on response and tolerability. Use 2 mg once daily with Child-Pugh A/B impairment, CrCl 10–30 mL/min or a potent CYP3A4 inhibitor. Not recommended with CrCl below 10 or Child-Pugh C. These regimens apply to ER capsules only.",
  sources:[{title:"DailyMed – Tolterodine tartrate extended-release capsules, revised 2026",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e4b9ef09-c750-4e35-96fc-e759ba4849d8"},{title:"DailyMed – Tolterodine ER dosing and contraindications",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=973f98b5-4e8a-42d9-ac69-d4333d21c362"}],review:"2026-12-26"
 },
 {
  id:"mirabegron",category:"urologic",nameAr:"ميرابيغرون",nameEn:"Mirabegron",generic:"Mirabegron",aliases:["Myrbetriq","Betmiga","ميرابيغرون ممتد التحرر"],ingredients:["Mirabegron"],classAr:"ناهض مستقبلات بيتا-3 الأدرينرجية",classEn:"Beta-3 adrenergic receptor agonist",
  mechanismAr:"ينشط مستقبلات β3 الأدرينرجية في عضلة المثانة، فيرخي النافصة خلال طور الامتلاء ويزيد السعة الوظيفية دون الحصر المسكاريني المباشر. تنشيط β3 يرفع cAMP داخل خلايا النافصة ويعزز ارتخاءها أثناء امتلاء المثانة، فيزيد الحجم قبل حدوث الإلحاح. لا يثبط مستقبلات المسكارين مباشرةً، وتختلف خصائصه الحركية والتداخلات عن مضادات المسكارين.",
  mechanismEn:"Activates β3-adrenergic receptors in the bladder, relaxing the detrusor during the storage phase and increasing functional bladder capacity without direct muscarinic blockade. β3 activation raises cAMP in detrusor cells and promotes relaxation during bladder filling, increasing volume before urgency occurs. It does not directly block muscarinic receptors, and its pharmacokinetics/interactions differ from antimuscarinics.",
  indicationsAr:["علاج أعراض فرط نشاط المثانة لدى البالغين.","قد توجد استطبابات للأطفال المصابين بفرط نشاط النافصة العصبي في مستحضرات/نشرات محددة؛ يجب مطابقة العمر والوزن والشكل الدوائي مع النشرة المحلية."],
  indicationsEn:["Treatment of adult overactive bladder symptoms.","Pediatric neurogenic detrusor overactivity is included in selected product labels; verify age, weight and formulation against the specific local label."],
  contraindicationsAr:["تحسس للمادة.","لا يوصى به في ارتفاع الضغط الشديد غير المضبوط (≥180/110 مم زئبق).","الحذر في انسداد مخرج المثانة أو عند المشاركة مع مضادات مسكارينية بسبب احتباس البول."],
  contraindicationsEn:["Hypersensitivity to mirabegron.","Not recommended in severe uncontrolled hypertension (≥180/110 mmHg).","Use cautiously with bladder-outlet obstruction or concomitant muscarinic antagonists because of urinary-retention risk."],
  adverseAr:["ارتفاع ضغط الدم وخفقان أو تسرع قلب.","صداع والتهاب بولي وإمساك.","احتباس بول نادر لكنه مهم، خاصة مع انسداد المخرج أو المشاركة بمضاد مسكاريني."],
  adverseEn:["Increased blood pressure, palpitations or tachycardia.","Headache, urinary tract infection and constipation.","Urinary retention is uncommon but important, especially with outlet obstruction or an antimuscarinic combination."],
  counselingAr:["ابدأ عادةً 25 ملغ مرة يومياً؛ يمكن رفعها إلى 50 ملغ بعد 4–8 أسابيع حسب الاستجابة والتحمل والنشرة.","راقب ضغط الدم قبل العلاج وخلاله، ولا تستخدمه في ارتفاع الضغط الشديد غير المضبوط.","ميرابيغرون مثبط متوسط لـCYP2D6؛ راجع الميتوبرولول والفليكاينيد والبروبافينون ومضادات الاكتئاب ثلاثية الحلقات.","عند المشاركة مع الديجوكسين ابدأ بأقل جرعة مناسبة وراقب تركيزه؛ انتبه لاحتباس البول عند المشاركة مع مضاد مسكاريني."],
  counselingEn:["Usual adult starting dose is 25 mg once daily; increase to 50 mg after 4–8 weeks according to response, tolerability and the product label.","Check blood pressure before and during treatment; avoid use in severe uncontrolled hypertension.","Mirabegron is a moderate CYP2D6 inhibitor; review metoprolol, flecainide, propafenone and tricyclic antidepressants.","When combined with digoxin, start with the lowest appropriate digoxin dose and monitor levels; watch for urinary retention with antimuscarinics."],
  doseNoteAr:"للبالغين: 25 ملغ فموياً مرة يومياً، ويمكن الزيادة إلى 50 ملغ بعد 4–8 أسابيع. عند eGFR 15–29 أو Child-Pugh B: الحد الأقصى 25 ملغ/اليوم. لا يوصى به عند eGFR أقل من 15 أو الغسيل الكلوي أو Child-Pugh C. تختلف استطبابات وجرعات الأطفال باختلاف المنتج والوزن ولا تُستنتج من جرعة البالغين.",
  doseNoteEn:"Adults: 25 mg orally once daily; may increase to 50 mg after 4–8 weeks. With eGFR 15–29 or Child-Pugh B impairment, maximum is 25 mg/day. Not recommended with eGFR below 15, dialysis or Child-Pugh C. Pediatric indications and doses are product- and weight-specific and must not be inferred from adult dosing.",
  sources:[{title:"DailyMed – Mirabegron extended-release tablets prescribing information, 2026",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e597023d-6dcc-4d9e-8ce0-2d28a5d862f3"},{title:"DailyMed – Mirabegron renal/hepatic dose limits and interactions",url:"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0562af5d-1a1a-4174-be46-ca37f9d2bdbe"}],review:"2026-12-26"
 },
 {
  id:"vibegron",category:"urologic",nameAr:"فيبيغرون",nameEn:"Vibegron",generic:"Vibegron",aliases:["Gemtesa","جيمتيسا"],ingredients:["Vibegron"],classAr:"ناهض مستقبلات بيتا-3 الأدرينرجية",classEn:"Beta-3 adrenergic receptor agonist",
  mechanismAr:"ناهض انتقائي لمستقبلات β3 في عضلة المثانة، يعزز ارتخاء النافصة خلال مرحلة التخزين ويخفف أعراض فرط نشاط المثانة. تنشيط β3 يرفع cAMP داخل خلايا النافصة ويعزز ارتخاءها أثناء امتلاء المثانة، فيزيد الحجم قبل حدوث الإلحاح. لا يثبط مستقبلات المسكارين مباشرةً، وتختلف خصائصه الحركية والتداخلات عن مضادات المسكارين.",
  mechanismEn:"A selective β3-adrenergic receptor agonist that promotes detrusor relaxation during bladder filling and reduces overactive bladder symptoms. β3 activation raises cAMP in detrusor cells and promotes relaxation during bladder filling, increasing volume before urgency occurs. It does not directly block muscarinic receptors, and its pharmacokinetics/interactions differ from antimuscarinics.",
  indicationsAr:["علاج فرط نشاط المثانة لدى البالغين مع أعراض الإلحاح والتواتر والسلس الإلحاحي.","قد يستخدم مع علاج دوائي لتضخم البروستاتا الحميد لدى رجال مختارين وفق النشرة والتقييم."],
  indicationsEn:["Treatment of adult overactive bladder with urgency, frequency and urge urinary incontinence.","May be used with pharmacologic BPH therapy in selected men according to labeling and clinical assessment."],
  contraindicationsAr:["تحسس شديد سابق لفيبيغرون أو مكونات المستحضر.","الحذر عند انسداد مخرج المثانة أو عند الجمع مع مضادات مسكارينية بسبب خطر احتباس البول."],
  contraindicationsEn:["Previous serious hypersensitivity to vibegron or product components.","Use cautiously with bladder-outlet obstruction or concomitant antimuscarinics because of urinary-retention risk."],
  adverseAr:["صداع والتهاب بولي وأعراض هضمية مثل الإسهال أو الغثيان.","قد يحدث احتباس بول؛ أوقفه وقيّم المريض عند صعوبة التبول الجديدة أو المتفاقمة.","قد تحدث تفاعلات تحسسية أو وذمة وعائية."],
  adverseEn:["Headache, urinary tract infection and gastrointestinal effects such as diarrhea or nausea.","Urinary retention may occur; evaluate new or worsening difficulty urinating.","Hypersensitivity reactions or angioedema may occur."],
  counselingAr:["الجرعة المعتادة 75 ملغ مرة يومياً مع الطعام أو بدونه؛ يُبلع القرص كاملاً.","راقب احتباس البول خاصةً لدى المصابين بتضخم البروستاتا أو عند المشاركة بمضاد مسكاريني.","في حال المشاركة مع الديجوكسين، افحص مستواه قبل البدء وراقبه خلال العلاج وبعد الإيقاف.","لا تتطلب الجرعة تعديلاً عادةً في eGFR 15 إلى أقل من 90؛ لا يوصى به عند eGFR أقل من 15 أو القصور الكبدي الشديد."],
  counselingEn:["Usual dose is 75 mg once daily, with or without food; swallow the tablet whole.","Monitor for urinary retention, particularly with BPH or concomitant antimuscarinic therapy.","If used with digoxin, measure levels before initiation and monitor during treatment and after discontinuation.","Dose adjustment is generally not required with eGFR 15 to below 90; not recommended with eGFR below 15 or severe hepatic impairment."],
  doseNoteAr:"الجرعة الموصى بها للبالغين 75 ملغ فموياً مرة يومياً. لا يلزم تعديل الجرعة عادةً في القصور الكلوي الخفيف إلى الشديد ضمن eGFR 15 إلى أقل من 90 مل/دقيقة/1.73م²؛ لم يدرس جيداً عند eGFR أقل من 15 ولا يوصى به. لا يلزم تعديل في Child-Pugh A/B؛ لا يوصى به في Child-Pugh C. لا توجد جرعة أطفال معتمدة لفرط نشاط المثانة في النشرة المشار إليها.",
  doseNoteEn:"Recommended adult dose is 75 mg orally once daily. No adjustment is generally required for mild through severe renal impairment with eGFR 15 to below 90 mL/min/1.73 m²; it is not recommended below 15. No adjustment is required in Child-Pugh A/B; not recommended in Child-Pugh C. No pediatric OAB dose is established in the cited label.",
  sources:[{title:"DailyMed – GEMTESA (vibegron) prescribing information",url:"https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=25f21d25-14f8-4fda-91f6-7aa8b68aa1c8&type=display"}],review:"2026-12-26"
 }


 ,
{
  "id": "valproate",
  "category": "neurologic",
  "nameAr": "فالبروات (حمض الفالبرويك/فالبروات الصوديوم)",
  "nameEn": "Valproate (valproic acid / sodium valproate)",
  "generic": "Valproate",
  "aliases": [
    "Depakine",
    "Depakote",
    "Convulex",
    "ديباكين",
    "ديباكوت",
    "كونفلكس"
  ],
  "ingredients": [
    "Valproate"
  ],
  "classAr": "مضاد اختلاج واسع الطيف من مشتقات الأحماض الدهنية",
  "classEn": "Broad-spectrum antiseizure medicine; valproate",
  mechanismAr:"يزيد التأثير المثبط بوساطة GABA ويؤثر في قنوات الصوديوم وقنوات الكالسيوم من النمط T؛ آليته متعددة وليست محصورة بهدف واحد. يجمع بين تعزيز التثبيط بوساطة GABA وتعديل قنوات الصوديوم وتقليل تيارات الكالسيوم T في بعض الدارات؛ كما توجد تأثيرات على مسارات إشارات وتنظيم جيني. تبقى مساهمة كل مسار متفاوتة وغير محسومة بالكامل بحسب نوع النوبة والتركيز.",
  mechanismEn:"Enhances GABA-mediated inhibition and affects voltage-gated sodium and T-type calcium channels; its antiseizure action is multimodal. It combines enhancement of GABA-mediated inhibition with modulation of sodium channels and reduction of T-type calcium currents in selected circuits; effects on intracellular signalling and gene regulation have also been described. Relative contributions vary and remain incompletely resolved.",
  "indicationsAr": [
    "أنواع مختارة من النوبات المعممة والجزئية بحسب المستحضر والتقييم العصبي.",
    "نوبات الغياب وبعض المتلازمات متعددة أنواع النوبات وفق النشرة.",
    "لا يُختار تلقائياً لكل نوع اختلاج، ولا سيما عند وجود بدائل أكثر أماناً للنساء القادرات على الحمل."
  ],
  "indicationsEn": [
    "Selected generalized and focal seizure disorders according to the product label and specialist assessment.",
    "Absence seizures and selected mixed seizure syndromes where specifically indicated.",
    "Not an automatic choice for every seizure type, particularly when safer alternatives are suitable for people who could become pregnant."
  ],
  "contraindicationsAr": [
    "مرض كبدي فعال أو خلل كبدي مهم.",
    "اضطرابات دورة اليوريا أو اضطرابات ميتوكوندرية مرتبطة بـPOLG وفق النشرة.",
    "الحمل أو إمكانية الحمل دون تقييم اختصاصي صارم؛ يُمنع للوقاية من الشقيقة أثناء الحمل.",
    "التهاب بنكرياس سابق مرتبط بالفالبروات أو تحسس شديد للمادة."
  ],
  "contraindicationsEn": [
    "Active hepatic disease or significant hepatic dysfunction.",
    "Urea-cycle disorders or POLG-related mitochondrial disease as specified in labeling.",
    "Pregnancy or childbearing potential without stringent specialist risk assessment; contraindicated for migraine prevention during pregnancy.",
    "Previous valproate-associated pancreatitis or serious hypersensitivity."
  ],
  "adverseAr": [
    "غثيان وقيء وألم بطني ورعاش وزيادة وزن وتساقط شعر.",
    "قلة صفيحات واضطرابات تخثر وفرط أمونيا الدم.",
    "سمية كبدية قد تكون مهددة للحياة، والتهاب بنكرياس خطير.",
    "تشوهات جنينية ومخاطر نمائية عصبية عند التعرض أثناء الحمل."
  ],
  "adverseEn": [
    "Nausea, vomiting, abdominal discomfort, tremor, weight gain and alopecia.",
    "Thrombocytopenia, coagulation abnormalities and hyperammonemia.",
    "Potentially life-threatening hepatotoxicity and serious pancreatitis.",
    "Major congenital malformations and adverse neurodevelopment after in-utero exposure."
  ],
  "counselingAr": [
    "يجب إجراء تقييم سريري ووظائف كبد قبل البدء ومراقبتها دورياً، خصوصاً خلال الأشهر الستة الأولى؛ راقب CBC والصفائح بحسب الحالة.",
    "ناقش مخاطر الحمل والتشوهات والبدائل ووسائل منع الحمل مع كل من يمكن أن تحمل؛ لا توقف الدواء فجأة عند وجود صرع.",
    "قد ترفع الكاربابينيمات تركيز الفالبروات انخفاضاً شديداً وتؤدي إلى فقد السيطرة على الاختلاجات؛ تجنب المشاركة أو اطلب خطة بديلة عاجلة.",
    "ألم بطني شديد مستمر أو قيء غير معتاد أو يرقان أو خمول/تغير وعي يستدعي تقييماً عاجلاً.",
    "لا تخلط بين حمض الفالبرويك وفالبروات الصوديوم وديفالبروكس من حيث الشكل والتحرر والجرعة؛ راجع المستحضر المحدد."
  ],
  "counselingEn": [
    "Obtain baseline liver tests and monitor frequently, especially during the first six months; assess CBC/platelets as clinically indicated.",
    "Discuss pregnancy risks, alternatives and effective contraception with anyone who could become pregnant; do not abruptly stop antiseizure therapy.",
    "Carbapenems can markedly lower valproate concentrations and cause loss of seizure control; avoid the combination or urgently arrange an alternative plan.",
    "Persistent severe abdominal pain, unusual vomiting, jaundice, lethargy or altered mental status requires urgent assessment.",
    "Do not assume valproic acid, sodium valproate and divalproex formulations are milligram-for-milligram interchangeable; verify the exact product and release form."
  ],
  "doseNoteAr": "لا توجد جرعة واحدة لكل الاستطبابات أو الأشكال. تذكر النشرة لغياب النوبات بدءاً مرجعياً 10–15 ملغ/كغ/اليوم مع زيادة تدريجية أسبوعية 5–10 ملغ/كغ/الأسبوع بحسب الاستجابة والتحمل، ولا تُثبت السلامة فوق 60 ملغ/كغ/اليوم. هذا المثال لا يُعمم على باقي أنواع الاختلاجات؛ يلزم تحديد المستحضر والاستطباب ومراقبة المريض.",
  "doseNoteEn": "There is no universal dose across indications or formulations. One label regimen for absence seizures starts at 10–15 mg/kg/day with weekly 5–10 mg/kg/day increments according to response and tolerability; safety above 60 mg/kg/day is not established. This is not a regimen for every seizure type; verify the exact indication and formulation and monitor the patient.",
  "sources": [
    {
      "title": "DailyMed – Valproic acid capsules prescribing information",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ceb52870-76d0-4108-a1d4-ba7096fbacdd"
    },
    {
      "title": "DailyMed – Divalproex sodium delayed-release prescribing information",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5e59609f-d79d-414b-a6fc-7efb1ba5b200"
    }
  ],
  "review": "2027-01-02"
},
{
  "id": "phenytoin",
  "category": "neurologic",
  "nameAr": "فينيتوين",
  "nameEn": "Phenytoin",
  "generic": "Phenytoin / phenytoin sodium",
  "aliases": [
    "Epanutin",
    "Dilantin",
    "إيبانوتين",
    "دايلانتين"
  ],
  "ingredients": [
    "Phenytoin"
  ],
  "classAr": "مضاد اختلاج من الهيدانتوين وحاصرات قنوات الصوديوم",
  "classEn": "Hydantoin antiseizure medicine; voltage-gated sodium-channel blocker",
  mechanismAr:"يثبت قنوات الصوديوم المعتمدة على الجهد في الحالة غير الفعالة، فيحد من التفريغ العصبي عالي التواتر والمستمر. يثبت قنوات الصوديوم في الحالة غير الفعالة ويؤخر عودتها إلى الحالة القابلة للتنشيط، محدثاً حصراً يعتمد على الجهد والتواتر. لذلك تتأثر العصبونات التي تطلق جهود فعل متكررة أكثر من النقل الطبيعي منخفض التواتر، فيحد انتشار التفريغ الصرعي.",
  mechanismEn:"Stabilizes voltage-gated sodium channels in the inactivated state, limiting sustained high-frequency neuronal firing. It stabilizes sodium channels in the inactivated state and delays recovery to the activatable state, producing voltage- and frequency-dependent block. Repetitively firing neurons are affected more than normal low-frequency signalling, limiting seizure propagation.",
  "indicationsAr": [
    "النوبات التوترية الرمعية وبعض النوبات البؤرية وفق النشرة.",
    "حالات مختارة من الاختلاجات الحادة أو الوقاية منها في بيئة طبية؛ يختلف الشكل الوريدي عن الفموي."
  ],
  "indicationsEn": [
    "Generalized tonic-clonic and selected focal seizures according to labeling.",
    "Selected acute seizure settings or prevention in monitored clinical care; IV and oral formulations have distinct administration risks."
  ],
  "contraindicationsAr": [
    "تحسس للفينيتوين أو الهيدانتوينات.",
    "بطء جيبي أو حصار أذيني بطيني من الدرجة الثانية أو الثالثة أو متلازمة Adams–Stokes عند استخدام الشكل الوريدي.",
    "الحذر الشديد في اضطرابات النظم والمرض الكبدي والتداخلات الكثيرة."
  ],
  "contraindicationsEn": [
    "Hypersensitivity to phenytoin or hydantoins.",
    "Sinus bradycardia, sinoatrial block, second- or third-degree AV block, or Adams–Stokes syndrome for IV phenytoin.",
    "Major caution is required with arrhythmias, hepatic disease and extensive drug interactions."
  ],
  "adverseAr": [
    "رأرأة وازدواج رؤية وترنح ودوخة ونعاس.",
    "تضخم اللثة وفرط الشعر واعتلال أعصاب محيطية وتغيرات عظمية مع الاستخدام المزمن.",
    "طفح جلدي شديد بما فيه SJS/TEN وDRESS، واضطرابات دموية أو كبدية نادرة.",
    "سمية قلبية وهبوط ضغط واضطراب نظم مع التسريب الوريدي السريع."
  ],
  "adverseEn": [
    "Nystagmus, diplopia, ataxia, dizziness and somnolence.",
    "Gingival hyperplasia, hirsutism, peripheral neuropathy and bone effects with chronic use.",
    "Serious cutaneous reactions including SJS/TEN and DRESS; rare hematologic or hepatic toxicity.",
    "Cardiotoxicity, hypotension and arrhythmias with rapid IV administration."
  ],
  "counselingAr": [
    "له حركية غير خطية ومجال علاجي ضيق؛ الزيادة الصغيرة قد ترفع التركيز بشكل غير متناسب، لذلك لا تعدل الجرعة ذاتياً.",
    "قد يلزم قياس مستوى الفينيتوين الكلي أو الحر؛ في نقص الألبومين أو القصور الكلوي/الكبدي يكون المستوى الحر أكثر فائدة.",
    "أملاح الصوديوم والحمض الحر والأشكال ممتدة التحرر/المعلقة قد تختلف في المحتوى والامتصاص؛ لا تبدل المستحضر دون إشراف ومراقبة المستوى.",
    "الفينيتوين محفز إنزيمي قوي وقد يخفض فعالية موانع الحمل الهرمونية ومضادات التخثر الفموية المباشرة وأدوية كثيرة.",
    "حافظ على نظافة الفم وراقب اللثة والطفح والحمى والتهاب الحلق أو الكدمات غير المفسرة."
  ],
  "counselingEn": [
    "Phenytoin has nonlinear kinetics and a narrow therapeutic range; small dose increases can cause disproportionate concentration rises. Do not self-adjust.",
    "Total or free levels may be needed; the unbound concentration is more informative with hypoalbuminemia or renal/hepatic disease.",
    "Sodium salt, free-acid and extended-release/liquid formulations may differ in content or absorption; do not switch products without supervision and level monitoring.",
    "Phenytoin is a potent enzyme inducer and may reduce hormonal contraceptive efficacy, direct oral anticoagulant exposure and many other medicines.",
    "Maintain oral hygiene and promptly report rash, fever, sore throat or unexplained bruising."
  ],
  "doseNoteAr": "تُفرد الجرعة حسب نوع الاختلاج والعمر والشكل والتركيز ومستوى الدواء. المجال المرجعي الشائع للفينيتوين الكلي 10–20 ميكروغرام/مل والحر 1–2 ميكروغرام/مل، لكنه لا يغني عن التقييم السريري؛ راقب المستوى الحر عند نقص الألبومين أو القصور الكلوي/الكبدي. لا تُجرِ تعديلات متقاربة بسبب بلوغ الحالة المستقرة قد يستغرق 7–10 أيام.",
  "doseNoteEn": "Dose is individualized by seizure type, age, formulation, product strength and serum concentration. Common reference ranges are 10–20 mcg/mL total and 1–2 mcg/mL unbound, but these do not replace clinical assessment; monitor free levels with hypoalbuminemia or renal/hepatic disease. Avoid frequent dose changes because steady state may take 7–10 days.",
  "sources": [
    {
      "title": "DailyMed – Extended phenytoin sodium capsules prescribing information",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a9a1059e-63a2-486e-aa50-eda388f79525"
    },
    {
      "title": "DailyMed – Phenytoin nonlinear pharmacokinetics and serum-level monitoring",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f370c2ef-6d84-4c98-ac26-ed36d225fd65"
    }
  ],
  "review": "2027-01-02"
},
{
  "id": "topiramate",
  "category": "neurologic",
  "nameAr": "توبيراميت",
  "nameEn": "Topiramate",
  "generic": "Topiramate",
  "aliases": [
    "Topamax",
    "توباماكس"
  ],
  "ingredients": [
    "Topiramate"
  ],
  "classAr": "مضاد اختلاج واسع الطيف متعدد الآليات",
  "classEn": "Broad-spectrum multimodal antiseizure medicine",
  mechanismAr:"يعدل قنوات الصوديوم ويعزز النقل المثبط بوساطة GABA ويثبط مستقبلات الغلوتامات AMPA/kainate ويثبط الأنهيدراز الكربوني بدرجات مختلفة. تتضافر عدة أهداف: حصر قنوات الصوديوم، تعزيز وظيفة GABA-A، تقليل تنشيط مستقبلات AMPA/kainate للغلوتامات، وتثبيط ضعيف لبعض نظائر الأنهيدراز الكربوني. المحصلة خفض النقل الاستثاري وتعزيز الكبح العصبي، مع اختلاف مساهمة كل مسار بين الاستطبابات.",
  mechanismEn:"Modulates sodium channels, enhances GABA-mediated inhibition, antagonizes AMPA/kainate glutamate receptors and weakly inhibits carbonic anhydrase. Several targets contribute: sodium-channel blockade, enhancement of GABA-A function, reduced AMPA/kainate glutamate-receptor activation and weak inhibition of selected carbonic-anhydrase isoenzymes. The net effect reduces excitation and strengthens inhibition, with contributions varying by indication.",
  "indicationsAr": [
    "علاج أولي أو مساعد لأنواع محددة من النوبات البؤرية والمعممة ومتلازمة لينوكس–غاستو بحسب العمر والنشرة.",
    "الوقاية من الشقيقة لدى الفئات العمرية المعتمدة؛ ليس علاجاً إسعافياً لنوبة الشقيقة."
  ],
  "indicationsEn": [
    "Initial monotherapy or adjunctive treatment for specified focal/generalized seizures and Lennox–Gastaut syndrome according to age and labeling.",
    "Migraine prevention in approved age groups; it is not an acute migraine rescue medicine."
  ],
  "contraindicationsAr": [
    "تحسس للمادة؛ راجع موانع المستحضر المحدد.",
    "الحذر في الحماض الاستقلابي أو حصيات الكلى أو الزرق، وفي الحمل أو احتمال الحمل.",
    "تجنب الإيقاف المفاجئ حتى عند عدم وجود تاريخ صرع؛ قد يزيد الاختلاجات."
  ],
  "contraindicationsEn": [
    "Hypersensitivity to the active ingredient; verify the specific product label.",
    "Use caution with metabolic acidosis, nephrolithiasis, glaucoma, pregnancy or pregnancy potential.",
    "Avoid abrupt withdrawal even in patients without a seizure history because seizures may be precipitated."
  ],
  "adverseAr": [
    "تنميل الأطراف ونقص الشهية والوزن وتغير المذاق.",
    "بطء التفكير وصعوبة إيجاد الكلمات وضعف الذاكرة والتركيز ونعاس أو دوخة.",
    "حماض استقلابي وحصيات كلوية ونقص تعرق/ارتفاع حرارة.",
    "قصر نظر حاد وزرق انسدادي ثانوي، وتفاعلات جلدية أو اضطرابات مزاجية نادرة."
  ],
  "adverseEn": [
    "Paresthesia, reduced appetite/weight and taste disturbance.",
    "Cognitive slowing, word-finding difficulty, memory or concentration problems, somnolence and dizziness.",
    "Metabolic acidosis, kidney stones, reduced sweating and hyperthermia.",
    "Acute myopia with secondary angle-closure glaucoma; rare serious skin or mood effects."
  ],
  "counselingAr": [
    "عاير الجرعة تدريجياً حسب الاستطباب والتحمل؛ لا تنقل جدول معايرة الشقيقة إلى الصرع أو العكس.",
    "راقب البيكربونات عند وجود عوامل خطر أو أعراض الحماض، وشجع الترطيب المناسب ما لم توجد موانع.",
    "ألم عين مفاجئ أو تشوش رؤية أو احمرار يستدعي إيقافاً وتقييماً إسعافياً لاحتمال الزرق الحاد.",
    "راجع خطر الحمل؛ قد يسبب أذى جنينياً، وقد يؤثر في فعالية موانع الحمل الهرمونية بجرعات معينة.",
    "راقب الوظيفة الكلوية والحرارة والتعرق والوظيفة المعرفية؛ خفّض الجرعة في القصور الكلوي وفق النشرة."
  ],
  "counselingEn": [
    "Titrate gradually according to indication and tolerability; migraine and epilepsy titration schedules are not interchangeable.",
    "Monitor serum bicarbonate when risk factors or symptoms of acidosis are present; maintain appropriate hydration unless contraindicated.",
    "Sudden eye pain, blurred vision or red eye requires urgent assessment for acute glaucoma.",
    "Review pregnancy risk; topiramate can harm the fetus and may affect hormonal contraceptive efficacy at certain doses.",
    "Review renal function, heat intolerance/sweating and cognitive effects; renal impairment requires label-based dose adjustment."
  ],
  "doseNoteAr": "تختلف جرعة البداية والمعايرة والجرعة المستهدفة بحسب النوبة أو الوقاية من الشقيقة والعمر والوظيفة الكلوية. لا توجد جرعة واحدة صالحة لكل الاستطبابات؛ راجع النشرة الخاصة بالشكل الدوائي، وخفّض الجرعة عند القصور الكلوي. لا توقفه فجأة.",
  "doseNoteEn": "Starting dose, titration and target dose vary by seizure type or migraine prevention, age and renal function. There is no single regimen for all indications; follow the exact formulation label, adjust for renal impairment and avoid abrupt discontinuation.",
  "sources": [
    {
      "title": "DailyMed – Topiramate tablets prescribing information",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=690baf58-1ec9-463e-99b7-d601362ea56b"
    },
    {
      "title": "DailyMed – Topiramate tablets, indications and age-specific dosing",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d55b13c0-58f4-454f-b722-34410dbad5e4"
    }
  ],
  "review": "2027-01-02"
},
{
  "id": "oxcarbazepine",
  "category": "neurologic",
  "nameAr": "أوكسكاربازيبين",
  "nameEn": "Oxcarbazepine",
  "generic": "Oxcarbazepine",
  "aliases": [
    "Trileptal",
    "ترايليبتال"
  ],
  "ingredients": [
    "Oxcarbazepine"
  ],
  "classAr": "مضاد اختلاج من مشتقات الديبنزازيبين وحاصرات قنوات الصوديوم",
  "classEn": "Dibenzazepine antiseizure medicine; sodium-channel blocker",
  mechanismAr:"يحد من التفريغ العصبي المتكرر عبر تعديل قنوات الصوديوم المعتمدة على الجهد؛ يساهم المستقلب الفعال MHD في التأثير الدوائي. يثبت قنوات الصوديوم في الحالة غير الفعالة ويؤخر عودتها إلى الحالة القابلة للتنشيط، محدثاً حصراً يعتمد على الجهد والتواتر. لذلك تتأثر العصبونات التي تطلق جهود فعل متكررة أكثر من النقل الطبيعي منخفض التواتر، فيحد انتشار التفريغ الصرعي.",
  mechanismEn:"Limits repetitive neuronal firing by modulating voltage-gated sodium channels; the active MHD metabolite contributes to its effect. It stabilizes sodium channels in the inactivated state and delays recovery to the activatable state, producing voltage- and frequency-dependent block. Repetitively firing neurons are affected more than normal low-frequency signalling, limiting seizure propagation.",
  "indicationsAr": [
    "العلاج الأحادي أو المساعد للنوبات البؤرية بحسب العمر والنشرة.",
    "لا يُفترض أنه مناسب لكل أنواع الاختلاجات؛ تحقق من التشخيص ونوع النوبة."
  ],
  "indicationsEn": [
    "Monotherapy or adjunctive therapy for focal-onset seizures according to age and labeling.",
    "It is not appropriate for every seizure type; verify the seizure classification."
  ],
  "contraindicationsAr": [
    "تحسس للأوكسكاربازيبين أو إيسليكاربازيبين أو مكونات المستحضر.",
    "تاريخ تفاعل تحسسي شديد مع كاربامازيبين يستلزم الحذر لاحتمال التصالب.",
    "الحذر في نقص صوديوم الدم والقصور الكلوي والطفح الجلدي الشديد."
  ],
  "contraindicationsEn": [
    "Hypersensitivity to oxcarbazepine, eslicarbazepine or product components.",
    "A history of serious carbamazepine hypersensitivity requires caution because cross-reactivity may occur.",
    "Use caution with hyponatremia, renal impairment and serious cutaneous reactions."
  ],
  "adverseAr": [
    "دوخة ونعاس وازدواج رؤية وترنح وغثيان.",
    "نقص صوديوم الدم وقد يكون شديداً أو متأخراً.",
    "طفح جلدي وفرط تحسس ووذمة وعائية نادرة، واضطرابات دموية نادرة."
  ],
  "adverseEn": [
    "Dizziness, somnolence, diplopia, ataxia and nausea.",
    "Hyponatremia, which may be severe or delayed.",
    "Rash, hypersensitivity and rare angioedema or hematologic abnormalities."
  ],
  "counselingAr": [
    "قِس صوديوم الدم قبل العلاج وعند ظهور صداع أو غثيان أو خمول أو ارتباك أو زيادة الاختلاجات، وراقبه دورياً عند عوامل الخطورة.",
    "قد يقلل فعالية موانع الحمل الهرمونية؛ ناقش وسيلة إضافية أو بديلة.",
    "قد يلزم بدء نصف الجرعة المعتادة وزيادتها ببطء عند CrCl أقل من 30 مل/دقيقة وفق النشرة.",
    "لا توقفه فجأة، واطلب تقييماً عاجلاً عند طفح واسع أو تورم الوجه/اللسان أو صعوبة التنفس."
  ],
  "counselingEn": [
    "Check serum sodium at baseline and when headache, nausea, lethargy, confusion or worsening seizures occur; consider periodic monitoring in at-risk patients.",
    "May reduce hormonal contraceptive effectiveness; discuss additional or alternative contraception.",
    "For CrCl below 30 mL/min, labeling recommends a lower initial dose and slower titration.",
    "Do not stop abruptly; seek urgent care for extensive rash, facial/tongue swelling or breathing difficulty."
  ],
  "doseNoteAr": "الجرعة تعتمد على العمر والوزن ونوع النوبة والشكل الفوري أو ممتد التحرر ووظيفة الكلى. جرعات الأطفال محسوبة بالوزن، والقصور الكلوي الشديد يحتاج بداية أقل ومعايرة أبطأ. لا تستبدل الشكل الفوري بممتد التحرر دون مراجعة النشرة.",
  "doseNoteEn": "Dose depends on age, weight, seizure type, immediate- versus extended-release formulation and renal function. Pediatric dosing is weight-based; severe renal impairment requires a lower starting dose and slower titration. Do not substitute immediate- and extended-release products without label review.",
  "sources": [
    {
      "title": "DailyMed – Trileptal (oxcarbazepine) prescribing information",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4c5c86c8-ab7f-4fcf-bc1b-5a0b1fd0691b"
    },
    {
      "title": "DailyMed – Oxcarbazepine dosage and hyponatremia precautions",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b571ee0f-3c2a-4c55-9c2b-e00014e2ec7a"
    }
  ],
  "review": "2027-01-02"
},
{
  "id": "clobazam",
  "category": "neurologic",
  "nameAr": "كلوبازام",
  "nameEn": "Clobazam",
  "generic": "Clobazam",
  "aliases": [
    "Frisium",
    "Onfi",
    "فريزيوم",
    "أونفي"
  ],
  "ingredients": [
    "Clobazam"
  ],
  "classAr": "بنزوديازيبين مضاد للاختلاج",
  "classEn": "Benzodiazepine antiseizure medicine",
  mechanismAr:"يعزز تأثير GABA على مستقبلات GABA-A، فيزيد التثبيط العصبي؛ قد تتطور التهدئة والتحمل والاعتماد مع الاستعمال المستمر. يزيد كفاءة GABA الطبيعي في مستقبل GABA-A عبر موقع ألوستيري للبنزوديازيبين، فيزيد فتح قناة الكلوريد عند وجود GABA ولا يفتحها وحده. يؤدي ذلك إلى فرط استقطاب الخلايا العصبية وتقوية التثبيط الشبكي.",
  mechanismEn:"Enhances GABA activity at GABA-A receptors, increasing neuronal inhibition; sedation, tolerance and physical dependence may develop with continued use. It enhances endogenous GABA at an allosteric benzodiazepine site on GABA-A receptors, increasing chloride-channel opening in the presence of GABA rather than opening it alone. Neuronal hyperpolarization and network inhibition are increased.",
  "indicationsAr": [
    "علاج مساعد للاختلاجات المرتبطة بمتلازمة لينوكس–غاستو لدى المرضى بعمر سنتين فأكثر وفق النشرة.",
    "استعمالات أخرى قد تختلف بين البلدان وتتطلب وصفاً اختصاصياً؛ لا يُعامل كعلاج روتيني لكل أنواع الصرع."
  ],
  "indicationsEn": [
    "Adjunctive treatment of seizures associated with Lennox–Gastaut syndrome in patients aged 2 years and older according to labeling.",
    "Other uses vary by jurisdiction and require specialist prescribing; it is not a routine treatment for every epilepsy syndrome."
  ],
  "contraindicationsAr": [
    "تحسس لكلوبازام أو البنزوديازيبينات.",
    "قصور تنفسي شديد أو مشاركة غير مضبوطة مع الأفيونات/مثبطات الجهاز العصبي المركزي.",
    "الحذر في انقطاع النفس أثناء النوم والقصور الكبدي وتعاطي المواد أو خطر الاعتماد."
  ],
  "contraindicationsEn": [
    "Hypersensitivity to clobazam or benzodiazepines.",
    "Severe respiratory compromise or unmonitored co-use with opioids/other CNS depressants.",
    "Use caution with sleep apnea, hepatic impairment, substance-use risk and dependence."
  ],
  "adverseAr": [
    "نعاس وخمول وترنح وسيلان لعاب واضطراب سلوك.",
    "تثبيط تنفسي، خاصة عند المشاركة مع الأفيونات أو المهدئات.",
    "تحمل واعتماد جسدي وأعراض انسحاب قد تشمل اختلاجات أو حالة صرعية عند الإيقاف السريع.",
    "طفح جلدي شديد نادر."
  ],
  "adverseEn": [
    "Somnolence, lethargy, ataxia, drooling and behavioral effects.",
    "Respiratory depression, especially with opioids or other sedatives.",
    "Tolerance, physical dependence and withdrawal that may include seizures or status epilepticus after rapid discontinuation.",
    "Rare serious cutaneous reactions."
  ],
  "counselingAr": [
    "يُستخدم تحت إشراف اختصاصي وبأقل جرعة فعالة؛ راقب النعاس والتنفس والسلوك.",
    "الجمع مع الأفيونات أو الكحول أو المهدئات قد يسبب تثبيطاً تنفسياً عميقاً أو غيبوبة أو وفاة.",
    "لا توقفه فجأة؛ يجب خفض الجرعة تدريجياً وفق خطة طبية لتجنب الانسحاب وزيادة الاختلاجات.",
    "قد ترفع مثبطات CYP2C19 تركيز المستقلب الفعال؛ راجع التداخلات والقصور الكبدي.",
    "الجرعات في النشرة مرتبطة بالوزن وتزاد تدريجياً لا أسرع من أسبوع؛ لا تنقلها إلى استعمالات غير معتمدة."
  ],
  "counselingEn": [
    "Use under specialist supervision at the lowest effective dose; monitor sedation, respiration and behavior.",
    "Combining with opioids, alcohol or sedatives can cause profound respiratory depression, coma or death.",
    "Never stop abruptly; taper gradually under a clinician's plan to reduce withdrawal and seizure risk.",
    "CYP2C19 inhibitors may increase active-metabolite exposure; review interactions and hepatic function.",
    "Labeled dosing is weight-based and titrated no faster than weekly; do not extrapolate it to unapproved uses."
  ],
  "doseNoteAr": "الجرعة المعتمدة الموصوفة لمتلازمة لينوكس–غاستو تعتمد على الوزن والاستجابة والتحمل، وتُزاد تدريجياً أسبوعياً. تختلف الجرعة مع العمر والقصور الكبدي ومثبطات CYP2C19؛ لا توجد جرعة عامة لكل أنواع الصرع، ولا توقف الدواء فجأة.",
  "doseNoteEn": "The labeled Lennox–Gastaut regimen is weight-based and titrated weekly according to response and tolerability. Dosing changes with age, hepatic impairment and CYP2C19 inhibitors; there is no universal dose for all epilepsies, and abrupt withdrawal must be avoided.",
  "sources": [
    {
      "title": "DailyMed – Clobazam tablets prescribing information",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=721dde68-db83-4dad-8649-8046cb455372"
    }
  ],
  "review": "2027-01-02"
},
{
  "id": "fexofenadine",
  "category": "antihistamine",
  "nameAr": "فيكسوفينادين",
  "nameEn": "Fexofenadine",
  "generic": "Fexofenadine hydrochloride",
  "aliases": [
    "Allegra",
    "Telfast",
    "أليغرا",
    "تلفاست"
  ],
  "ingredients": [
    "Fexofenadine hydrochloride"
  ],
  "classAr": "مضاد هيستامين H1 من الجيل الثاني",
  "classEn": "Second-generation H1 antihistamine",
  mechanismAr:"مضاد/ناهض عكسي انتقائي لمستقبلات H1 المحيطية، ويعبر الحاجز الدماغي بدرجة محدودة لذلك يكون النعاس أقل عادةً. يثبت H1 المحيطي في الحالة غير النشطة ويقلل إشارات الكالسيوم المعتمدة على الهيستامين، فتخف نفاذية الأوعية والحكة والعطاس والإفرازات. وهو مستقلب التيرفينادين الفعال مع نفاذية دماغية منخفضة جداً؛ يصنف غالباً ضمن الجيل الثاني، ويسميه بعض المؤلفين مشتقاً من الجيل الثالث.",
  mechanismEn:"A selective peripheral H1-receptor antagonist/inverse agonist with limited blood-brain barrier penetration and generally low sedation. It stabilizes peripheral H1 receptors in the inactive state and reduces histamine-driven calcium signalling, limiting vascular leakage, itch, sneezing and secretions. As terfenadine's active metabolite it has very low CNS penetration; it is usually classified as second generation, though some authors call it a third-generation derivative.",
  "indicationsAr": [
    "التهاب الأنف التحسسي الموسمي أو الدائم وفق العمر والشكل الدوائي.",
    "الشرى المزمن مجهول السبب لدى الفئات العمرية المعتمدة."
  ],
  "indicationsEn": [
    "Seasonal or perennial allergic rhinitis according to age and formulation.",
    "Chronic idiopathic urticaria in approved age groups."
  ],
  "contraindicationsAr": [
    "تحسس للفكسوفينادين أو مكونات المستحضر.",
    "القصور الكلوي يستلزم مراجعة الجرعة؛ لا تفترض أن جميع الأعمار والأشكال لها نفس الجرعة."
  ],
  "contraindicationsEn": [
    "Hypersensitivity to fexofenadine or product components.",
    "Renal impairment requires dose review; do not assume the same regimen across ages and formulations."
  ],
  "adverseAr": [
    "صداع ودوخة وغثيان؛ النعاس أقل من مضادات الجيل الأول لكنه ممكن.",
    "تفاعلات فرط تحسس نادرة."
  ],
  "adverseEn": [
    "Headache, dizziness and nausea; sedation is less common than with first-generation agents but can occur.",
    "Rare hypersensitivity reactions."
  ],
  "counselingAr": [
    "يؤخذ مع الماء وليس مع عصير التفاح أو البرتقال أو الجريب فروت؛ قد تخفض العصائر الامتصاص.",
    "افصل مضادات الحموضة المحتوية على الألمنيوم أو المغنيسيوم عن الجرعة وفق النشرة.",
    "راجع الجرعة عند القصور الكلوي وكبار السن والأطفال، وتحقق من تركيز المعلق أو القرص.",
    "لا يعالج التأق ولا يغني عن الأدرينالين عند حدوث أعراض تحسسية جهازية."
  ],
  "counselingEn": [
    "Take with water, not apple, orange or grapefruit juice; fruit juices can reduce absorption.",
    "Separate aluminum- or magnesium-containing antacids from the dose according to the product label.",
    "Review dosing in renal impairment, older adults and children; verify tablet or suspension strength.",
    "It does not treat anaphylaxis and is not a substitute for epinephrine in systemic allergic reactions."
  ],
  "doseNoteAr": "تختلف الجرعة حسب العمر والاستطباب والشكل؛ توجد مستحضرات 60 ملغ كل 12 ساعة أو 180 ملغ مرة يومياً للبالغين في بعض النشرات، بينما تختلف جرعات الأطفال والمعلق. القصور الكلوي قد يستلزم بداية أقل. يؤخذ بالماء بعيداً عن عصائر الفاكهة ومضادات الحموضة المحتوية على الألمنيوم/المغنيسيوم.",
  "doseNoteEn": "Dose varies by age, indication and formulation; some adult labels use 60 mg every 12 hours or 180 mg once daily, while pediatric and suspension regimens differ. Renal impairment may require a lower starting regimen. Take with water and avoid fruit juice and aluminum/magnesium antacids near the dose.",
  "sources": [
    {
      "title": "DailyMed – Fexofenadine hydrochloride tablets prescribing information",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e5a207e4-472b-4bf9-8cd3-a018ef3a82bb"
    },
    {
      "title": "DailyMed – Allegra Allergy 24-hour label",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2de81a41-8488-7e39-e063-6294a90a394b"
    }
  ],
  "review": "2027-01-02"
},
{
  "id": "desloratadine",
  "category": "antihistamine",
  "nameAr": "ديسلوراتادين",
  "nameEn": "Desloratadine",
  "generic": "Desloratadine",
  "aliases": [
    "Aerius",
    "Clarinex",
    "إيريوس",
    "كلارينكس"
  ],
  "ingredients": [
    "Desloratadine"
  ],
  "classAr": "مضاد هيستامين H1 من الجيل الثاني",
  "classEn": "Second-generation H1 antihistamine",
  mechanismAr:"مضاد انتقائي لمستقبلات H1 المحيطية، وهو المستقلب الفعال للوراتادين؛ يخفف الأعراض التحسسية دون تأثير مضاد للكولين مهم عادةً. يثبت H1 في الحالة غير النشطة ويثبط الإشارات المحيطية للهيستامين؛ وهو المستقلب الفعال للوراتادين، مع نفاذية دماغية محدودة وانتقائية محيطية. يصنف عادةً ضمن الجيل الثاني، مع استعمال تسمية الجيل الثالث في بعض المراجع لوصف مستقلبات الجيل الثاني.",
  mechanismEn:"A selective peripheral H1 antagonist and active metabolite of loratadine; it relieves allergic symptoms with little clinically meaningful anticholinergic activity. It stabilizes H1 in the inactive state and suppresses peripheral histamine signalling; it is loratadine's active metabolite with limited brain penetration and peripheral selectivity. It is commonly classified as second generation, while some references use third generation for active metabolites.",
  "indicationsAr": [
    "التهاب الأنف التحسسي الموسمي والدائم.",
    "الشرى المزمن مجهول السبب وفق العمر والنشرة."
  ],
  "indicationsEn": [
    "Seasonal and perennial allergic rhinitis.",
    "Chronic idiopathic urticaria according to age and labeling."
  ],
  "contraindicationsAr": [
    "تحسس للديسلوراتادين أو اللوراتادين أو مكونات المستحضر.",
    "القصور الكلوي أو الكبدي قد يتطلب تعديل الجرعة بحسب النشرة."
  ],
  "contraindicationsEn": [
    "Hypersensitivity to desloratadine, loratadine or product components.",
    "Renal or hepatic impairment may require label-specific dose adjustment."
  ],
  "adverseAr": [
    "صداع وجفاف فم وإرهاق؛ قد يحدث نعاس لدى بعض المرضى.",
    "تفاعلات تحسسية نادرة."
  ],
  "adverseEn": [
    "Headache, dry mouth and fatigue; somnolence can occur in some patients.",
    "Rare hypersensitivity reactions."
  ],
  "counselingAr": [
    "يمكن تناوله مع الطعام أو بدونه وفق النشرة.",
    "تحقق من العمر والشكل الدوائي؛ جرعات الشراب للأطفال ليست قابلة للاستبدال بجرعة القرص.",
    "راجع وظائف الكلى والكبد قبل تحديد النظام عند وجود قصور.",
    "لا تكرر الديسلوراتادين مع اللوراتادين أو مستحضرات الزكام المركبة المحتوية أحدهما دون داعٍ."
  ],
  "counselingEn": [
    "May be taken with or without food according to the label.",
    "Verify age and dosage form; pediatric oral-solution regimens are not interchangeable with tablet dosing.",
    "Review renal and hepatic function before selecting a regimen in impairment.",
    "Avoid unnecessary duplication with loratadine or combination cold products containing either ingredient."
  ],
  "doseNoteAr": "الجرعة المرجعية للبالغين والمراهقين بعمر 12 سنة فأكثر 5 ملغ مرة يومياً في النشرة المشار إليها؛ تختلف جرعات الأطفال حسب العمر والشكل. القصور الكلوي أو الكبدي قد يتطلب بدءاً متباعداً أو تعديلاً وفق النشرة المحلية.",
  "doseNoteEn": "The referenced tablet label recommends 5 mg once daily for adults and adolescents aged 12 years and older; pediatric doses vary by age and formulation. Renal or hepatic impairment may require an altered starting schedule according to the local label.",
  "sources": [
    {
      "title": "DailyMed – Desloratadine tablets prescribing information, revised 2026",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f84c8de3-a7d3-4e8b-bfb6-04259e79450a"
    },
    {
      "title": "DailyMed – Clarinex desloratadine prescribing information",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c671342e-69a2-4ca5-abc2-8166ed4240d4"
    }
  ],
  "review": "2027-01-02"
},
{
  "id": "chlorpheniramine",
  "category": "antihistamine",
  "nameAr": "كلورفينيرامين",
  "nameEn": "Chlorpheniramine",
  "generic": "Chlorpheniramine maleate",
  "aliases": [
    "Piriton",
    "Aller-Chlor",
    "بيريتون",
    "ألير-كلور"
  ],
  "ingredients": [
    "Chlorpheniramine maleate"
  ],
  "classAr": "مضاد هيستامين H1 من الجيل الأول",
  "classEn": "First-generation sedating H1 antihistamine",
  mechanismAr:"يحصر مستقبلات H1 المحيطية والمركزية ويعبر الحاجز الدماغي؛ له تأثيرات مضادة للكولين تسبب النعاس والجفاف. نفاذه إلى الدماغ يسمح بحصر H1 المركزي المسؤول عن اليقظة، إضافة إلى حصر H1 المحيطي الذي يقلل أعراض الحساسية. كما يحصر مستقبلات مسكارينية بدرجات متفاوتة، ما يفسر النعاس وجفاف الفم وتشوش الرؤية؛ وهو من الجيل الأول.",
  mechanismEn:"Blocks peripheral and central H1 receptors and crosses the blood-brain barrier; anticholinergic activity contributes to sedation and dryness. Its brain penetration allows central H1 blockade involved in wakefulness, in addition to peripheral H1 blockade that reduces allergy symptoms. Variable muscarinic antagonism explains sedation, dry mouth and blurred vision; it is first generation.",
  "indicationsAr": [
    "التخفيف المؤقت لأعراض التهاب الأنف التحسسي والعطاس وسيلان الأنف والحكة العينية.",
    "استعمالات تحسسية أخرى وفق المستحضر؛ لا يعالج التأق."
  ],
  "indicationsEn": [
    "Temporary relief of allergic rhinitis symptoms including sneezing, rhinorrhea and itchy/watery eyes.",
    "Other product-specific allergic indications; it does not treat anaphylaxis."
  ],
  "contraindicationsAr": [
    "تحسس للمادة أو مكونات المستحضر.",
    "الحذر أو التجنب في الزرق ضيق الزاوية واحتباس البول وتضخم البروستات والمرض التنفسي المزمن.",
    "لا يستخدم لتنويم الأطفال، وتختلف حدود العمر بين المنتجات؛ لا تعمم جرعة منتج واحد على كل الأشكال."
  ],
  "contraindicationsEn": [
    "Hypersensitivity to the active ingredient or product components.",
    "Avoid or use strong caution with narrow-angle glaucoma, urinary retention, prostatic enlargement and chronic respiratory disease.",
    "Do not use to make children sleepy; age limits differ between products and must not be generalized."
  ],
  "adverseAr": [
    "نعاس وضعف الانتباه ودوخة وجفاف الفم وتشوش الرؤية وإمساك واحتباس بول.",
    "قد يحدث هياج عكسي لدى الأطفال.",
    "الجرعة الزائدة قد تسبب اختلاجات واضطراب وعي واضطراب نظم."
  ],
  "adverseEn": [
    "Somnolence, impaired attention, dizziness, dry mouth, blurred vision, constipation and urinary retention.",
    "Paradoxical excitation may occur in children.",
    "Overdose may cause seizures, altered consciousness and arrhythmias."
  ],
  "counselingAr": [
    "تجنب القيادة والكحول والمهدئات؛ يزداد النعاس عند المشاركة مع الأفيونات والمنومات.",
    "راجع الأدوية المضادة للكولين ومثبطات MAO؛ قد تزيد التأثيرات الجانبية.",
    "تحقق من الحد العمري في النشرة المحددة؛ لا تستخدمه لتهدئة الطفل أو جعله ينام.",
    "الحذر لدى المسنين بسبب الارتباك والسقوط والعبء المضاد للكولين."
  ],
  "counselingEn": [
    "Avoid driving, alcohol and sedatives; drowsiness increases with opioids and hypnotics.",
    "Review other anticholinergics and MAO inhibitors because adverse effects may be intensified.",
    "Check the exact product age limit; never use it to sedate or make a child sleep.",
    "Use caution in older adults because of confusion, falls and anticholinergic burden."
  ],
  "doseNoteAr": "الجرعة والفاصل والحد العمري تعتمد على الشكل والتركيز والنشرة المحلية. بعض أقراص OTC بتركيز 4 ملغ تحدد الاستخدام من عمر 6 سنوات أو 12 سنة بحسب المنتج؛ لا تعتمد جرعة موحدة للأطفال دون تحديد المستحضر.",
  "doseNoteEn": "Dose, interval and age limits depend on formulation, strength and local labeling. Some 4 mg OTC tablet labels restrict use to children aged 6 or 12 years and older depending on the product; do not apply a universal pediatric dose without identifying the exact product.",
  "sources": [
    {
      "title": "DailyMed – Chlorpheniramine maleate tablets, updated 2026",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04ca3806-72be-47d4-9fea-5b0dee087683"
    }
  ],
  "review": "2027-01-02"
},
{
  "id": "diphenhydramine",
  "category": "antihistamine",
  "nameAr": "ديفينهيدرامين",
  "nameEn": "Diphenhydramine",
  "generic": "Diphenhydramine hydrochloride",
  "aliases": [
    "Benadryl",
    "بنادريل"
  ],
  "ingredients": [
    "Diphenhydramine hydrochloride"
  ],
  "classAr": "مضاد هيستامين H1 من الجيل الأول ذو تأثير مهدئ ومضاد للكولين",
  "classEn": "First-generation sedating and anticholinergic H1 antihistamine",
  mechanismAr:"يحصر مستقبلات H1 المركزية والمحيطية ويملك تأثيراً مضاداً للمسكارين؛ يعبر الحاجز الدماغي ويسبب تهدئة واضحة. دخوله السهل إلى الجهاز العصبي المركزي يثبط H1 الدماغي ويسبب تهدئة واضحة، كما أن حصر المسكارين يضيف تأثيرات مضادة للكولين. هذا المزيج يفسر النعاس والارتباك وجفاف الفم واحتباس البول وخطورة السمية بجرعات زائدة؛ وهو من الجيل الأول.",
  mechanismEn:"Blocks central and peripheral H1 receptors and has antimuscarinic activity; it crosses the blood-brain barrier and commonly causes sedation. Ready CNS penetration blocks brain H1 receptors and causes marked sedation, while muscarinic blockade adds anticholinergic effects. This explains somnolence, confusion, dry mouth, urinary retention and overdose toxicity; it is first generation.",
  "indicationsAr": [
    "التخفيف المؤقت لأعراض الحساسية وفق النشرة والشكل.",
    "استطبابات محددة مثل دوار الحركة أو بعض الاستخدامات الدوائية الأخرى وفق المنتج؛ ليس علاجاً إسعافياً للتأق."
  ],
  "indicationsEn": [
    "Temporary relief of allergic symptoms according to the product label and formulation.",
    "Specific indications such as motion sickness or other labeled uses; it is not emergency treatment for anaphylaxis."
  ],
  "contraindicationsAr": [
    "يمنع في حديثي الولادة والخدج، ومع التحسس للمادة أو مضادات هيستامين مشابهة.",
    "الحذر في الزرق ضيق الزاوية واحتباس البول وتضخم البروستات والربو وبعض أمراض القلب.",
    "لا يستخدم لجعل الطفل ينام، ولا يكرر مع مستحضرات أخرى تحتوي ديفينهيدرامين حتى الموضعية."
  ],
  "contraindicationsEn": [
    "Contraindicated in neonates and premature infants and in patients with hypersensitivity to diphenhydramine or similar antihistamines.",
    "Use caution with narrow-angle glaucoma, urinary retention, prostatic enlargement, asthma and selected cardiovascular conditions.",
    "Do not use to make a child sleep and avoid duplicate diphenhydramine from other oral or topical products."
  ],
  "adverseAr": [
    "نعاس شديد وضعف الانتباه وجفاف الفم واحتباس البول وتشوش الرؤية.",
    "قد يسبب هياجاً عكسياً لدى الأطفال، ودوخة وهبوط ضغط لدى المسنين.",
    "الجرعة الزائدة قد تسبب هذياناً وهلوسة واختلاجات واضطراب نظم أو وفاة."
  ],
  "adverseEn": [
    "Marked sedation, impaired alertness, dry mouth, urinary retention and blurred vision.",
    "Paradoxical excitation may occur in children; dizziness and hypotension are more likely in older adults.",
    "Overdose can cause delirium, hallucinations, seizures, arrhythmias or death."
  ],
  "counselingAr": [
    "تجنب القيادة والكحول والأفيونات والمنومات والمهدئات؛ التأثير المثبط للجهاز العصبي مركزي تراكمي.",
    "لا تستخدمه لتنويم الأطفال أو تهدئتهم؛ راجع العمر والوزن والشكل قبل أي استخدام أطفال.",
    "لا يعطى لحديثي الولادة أو الخدج، ولا تجمعه مع مستحضر آخر يحتوي المادة حتى لو كان كريمًا.",
    "الجرعة الزائدة حالة إسعافية حتى لو لم تظهر الأعراض مباشرة."
  ],
  "counselingEn": [
    "Avoid driving, alcohol, opioids, hypnotics and sedatives because CNS depression is additive.",
    "Never use it to make children sleep or calm them; verify age, weight and exact formulation before pediatric use.",
    "Do not give to neonates or premature infants, and do not combine with another product containing diphenhydramine, including topical products.",
    "Suspected overdose requires urgent emergency assessment even before symptoms appear."
  ],
  "doseNoteAr": "تختلف الجرعة بحسب الاستطباب والعمر والشكل والتركيز؛ لا تستخدم جرعة واحدة لكل شراب أو قرص. النشرة المرجعية للمحلول تذكر 25–50 ملغ للبالغين و12.5–25 ملغ للأطفال في سياقات محددة، لكنها لا تبرر الاستخدام الروتيني للأطفال أو استعماله كمساعد نوم.",
  "doseNoteEn": "Dose varies by indication, age, formulation and strength; do not apply one regimen to every tablet or liquid. A referenced solution label lists 25–50 mg for adults and 12.5–25 mg for children in specific settings, but this does not justify routine pediatric use or use as a sleep aid.",
  "sources": [
    {
      "title": "DailyMed – Diphenhydramine hydrochloride oral solution prescribing information",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d8944f3c-acef-4ebe-9633-7d641ae95edf"
    },
    {
      "title": "DailyMed – Diphenhydramine contraindications, pediatric toxicity and interactions",
      "url": "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f808ee14-fccf-4abe-b53a-a40b0b3bba03"
    }
  ],
  "review": "2027-01-02"
},
{
  "id": "hydroxyzine",
  "category": "antihistamine",
  "nameAr": "هيدروكسيزين",
  "nameEn": "Hydroxyzine",
  "generic": "Hydroxyzine hydrochloride / hydroxyzine pamoate",
  "aliases": [
    "Atarax",
    "Vistaril",
    "أتاراكس",
    "فيستاريل"
  ],
  "ingredients": [
    "Hydroxyzine"
  ],
  "classAr": "مضاد هيستامين H1 من الجيل الأول ومشتق بيبيرازيني",
  "classEn": "First-generation piperazine H1 antihistamine",
  mechanismAr:"يحصر مستقبلات H1 ويملك تأثيرات مضادة للكولين ومهدئة مركزياً؛ له استعمالات محددة للحكة وبعض الاستطبابات الأخرى وفق النشرة. يحصر H1 المحيطي والمركزي ويملك تأثيراً مضاداً للمسكارين، ما يخفف الحكة لكنه يسبب تهدئة. يتحول جزئياً إلى سيتريزين الفعال؛ أما خطر إطالة QT المرتبط بقنوات hERG فهو اعتبار قلبي منفصل عن آلية H1.",
  mechanismEn:"Blocks H1 receptors and has central sedative and anticholinergic effects; it has specific labeled uses for pruritus and other indications. It blocks peripheral and central H1 receptors and has antimuscarinic activity, relieving itch but causing sedation. It is partly metabolized to active cetirizine; hERG-related QT prolongation is a separate cardiac safety issue, not part of H1 blockade.",
  "indicationsAr": [
    "الحكة التحسسية وبعض الأمراض الجلدية الحاكة وفق النشرة.",
    "استطبابات أخرى مثل القلق قصير الأمد أو التهدئة قبل الإجراءات في بعض البلدان وتحت إشراف طبي؛ تختلف الموافقات بين الدول."
  ],
  "indicationsEn": [
    "Allergic pruritus and selected itchy dermatoses according to labeling.",
    "Other uses such as short-term anxiety or procedural sedation are jurisdiction-specific and require medical supervision."
  ],
  "contraindicationsAr": [
    "إطالة QT المعروفة أو عوامل خطر اضطراب النظم البطيني؛ يمنع عند QT مطول وفق النشرة.",
    "تحسس للهيدروكسيزين أو السيتريزين أو ليفوسيتريزين.",
    "الحمل المبكر وفق النشرة المشار إليها؛ راجع توصيات الحمل المحلية.",
    "الحذر مع المهدئات والأفيونات ومضادات الكولين وكبار السن."
  ],
  "contraindicationsEn": [
    "Known prolonged QT or important ventricular-arrhythmia risk; contraindicated with prolonged QT in the referenced label.",
    "Hypersensitivity to hydroxyzine, cetirizine or levocetirizine.",
    "Early pregnancy is contraindicated in the referenced label; verify current local pregnancy guidance.",
    "Use caution with sedatives, opioids, anticholinergics and older adults."
  ],
  "adverseAr": [
    "نعاس ودوخة وجفاف فم وتشوش رؤية واحتباس بول.",
    "إطالة QT واضطراب نظم بطيني نادر لكنه خطير.",
    "قد يحدث ارتباك أو هبوط ضغط، خصوصاً مع المهدئات أو لدى المسنين."
  ],
  "adverseEn": [
    "Somnolence, dizziness, dry mouth, blurred vision and urinary retention.",
    "QT prolongation and rare but serious ventricular arrhythmia.",
    "Confusion or hypotension may occur, especially with sedatives or in older adults."
  ],
  "counselingAr": [
    "راجع تخطيط القلب والشوارد وعوامل الخطر والأدوية المطيلة لـQT قبل الاستخدام عند المرضى المعرضين؛ تجنب الجمع غير المبرر.",
    "لا تجمعه مع الكحول أو الأفيونات أو البنزوديازيبينات أو المنومات دون خطة طبية.",
    "استخدم أقل جرعة فعالة لأقصر مدة مناسبة؛ قد يزيد النعاس والارتباك وخطر السقوط.",
    "تحقق من شكل الملح (هيدروكلوريد/باموات) والتركيز؛ لا تستبدل الملليغرامات بين المنتجات دون مراجعة."
  ],
  "counselingEn": [
    "Review ECG, electrolytes, risk factors and QT-prolonging medicines in susceptible patients; avoid unnecessary combinations.",
    "Do not combine with alcohol, opioids, benzodiazepines or hypnotics without a clinical plan.",
    "Use the lowest effective dose for the shortest appropriate duration; sedation, confusion and falls may increase.",
    "Verify the salt form (hydrochloride/pamoate) and strength; do not substitute milligram doses between products without review."
  ],
  "doseNoteAr": "الجرعة تختلف بشدة حسب الاستطباب والعمر والملح والشكل الدوائي والبلد؛ لا توجد جرعة موحدة للحكة والقلق والتهدئة. يمنع عند QT المطول وفق النشرة، ويستلزم خفض الجرعة أو تجنب الاستخدام لدى المسنين والقصور الكلوي/الكبدي بحسب المرجع المحلي.",
  "doseNoteEn": "Dose varies substantially by indication, age, salt form, formulation and jurisdiction; there is no universal regimen for pruritus, anxiety and sedation. Avoid in prolonged QT per labeling, and review dose reduction or avoidance in older adults and renal/hepatic impairment according to local guidance.",
  "sources": [
    {
      "title": "DailyMed – Hydroxyzine hydrochloride oral solution prescribing information",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=083e3545-8fa9-418c-ad42-5b2186c26816"
    }
  ],
  "review": "2027-01-02"
}
];