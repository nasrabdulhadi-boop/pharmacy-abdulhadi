export const CLINICAL_DRUG_SUBGROUPS = {
 antibiotic: [
  {id:'penicillins',ar:'البنسلينات',en:'Penicillins',mechanismAr:'تثبط بروتينات ربط البنسلين وبناء جدار الخلية الجرثومية.',mechanismEn:'Inhibit penicillin-binding proteins and bacterial cell-wall synthesis.',drugIds:['amoxicillin','amoxicillin-clavulanate','penicillin-v','ampicillin','dicloxacillin','piperacillin-tazobactam','flucloxacillin','benzylpenicillin','oxacillin','cloxacillin','nafcillin']},
  {id:'cephalosporins',ar:'السيفالوسبورينات',en:'Cephalosporins',mechanismAr:'بيتالاكتام ترتبط ببروتينات ربط البنسلين وتثبط تصنيع الجدار؛ تختلف الأجيال بالطيف.',mechanismEn:'Beta-lactams that bind PBPs and inhibit cell-wall synthesis; generations differ in spectrum.',drugIds:['cephalexin','cefuroxime','cefixime','cefazolin','cefaclor','cefpodoxime','ceftriaxone','cefotaxime','ceftazidime','cefepime','cefdinir','ceftaroline','cefadroxil','cephradine','cefprozil','cefpirome','cefoperazone-sulbactam','ceftriaxone-sulbactam']},
  {id:'cephamycins',ar:'السيفامايسينات',en:'Cephamycins',mechanismAr:'مجموعة فرعية من بيتالاكتامات قريبة من السيفالوسبورينات؛ تتميز بعض أفرادها بثبات أكبر أمام إنزيمات بيتالاكتاماز ونشاط لاهوائي نسبي، ولا يُعمم ذلك على كل الأدوية.',mechanismEn:'A cephalosporin-related beta-lactam subgroup; selected agents have greater beta-lactamase stability and added anaerobic activity, which should not be generalized beyond the specific drugs.',drugIds:['cefoxitin','cefotetan']},
  {id:'carbapenems',ar:'الكاربابينيمات',en:'Carbapenems',mechanismAr:'بيتالاكتامات واسعة الطيف ترتبط ببروتينات ربط البنسلين وتثبط تصنيع جدار الخلية؛ يختلف الطيف والقيود بين الأدوية.',mechanismEn:'Broad-spectrum beta-lactams that bind PBPs and inhibit cell-wall synthesis; spectrum and limitations vary by agent.',drugIds:['meropenem','imipenem-cilastatin','ertapenem']},
  {id:'aminoglycosides',ar:'الأمينوغليكوزيدات',en:'Aminoglycosides',mechanismAr:'ترتبط بالوحدة الريبوسومية 30S وتسبب أخطاء في ترجمة البروتين؛ قاتلة للجراثيم وتعتمد على التركيز.',mechanismEn:'Bind the 30S ribosomal subunit and cause mistranslation; bactericidal with concentration-dependent activity.',drugIds:['gentamicin','amikacin','tobramycin','streptomycin']},
  {id:'glycopeptides',ar:'الغليكوببتيدات',en:'Glycopeptides',mechanismAr:'ترتبط بطلائع الببتيدوغليكان وتثبط بناء جدار الخلية، مع نشاط أساساً ضد الجراثيم إيجابية الغرام.',mechanismEn:'Bind peptidoglycan precursors and inhibit cell-wall synthesis, with activity mainly against Gram-positive organisms.',drugIds:['vancomycin','teicoplanin']},
  {id:'fluoroquinolones',ar:'الفلوروكينولونات',en:'Fluoroquinolones',mechanismAr:'تثبط DNA gyrase وtopoisomerase IV وتمنع تضاعف DNA الجرثومي؛ تختلف التغطية والتحذيرات بين الأدوية.',mechanismEn:'Inhibit DNA gyrase and topoisomerase IV to block bacterial DNA replication; spectrum and warnings differ by agent.',drugIds:['ciprofloxacin','levofloxacin','moxifloxacin','ofloxacin','norfloxacin','gatifloxacin','sparfloxacin']},
  {id:'rifamycins',ar:'الريفامايسينات',en:'Rifamycins',mechanismAr:'تثبط RNA polymerase الجرثومي؛ يشيع تطور المقاومة عند الاستخدام المنفرد في السل النشط.',mechanismEn:'Inhibit bacterial RNA polymerase; resistance commonly develops with monotherapy in active TB.',drugIds:['rifampin','rifaximin','rifabutin']},
  {id:'monobactams',ar:'المونوباكتامات',en:'Monobactams',mechanismAr:'بيتالاكتامات أحادية الحلقة تثبط بناء جدار الخلية، وتستهدف أساساً العصيات الهوائية سالبة الغرام.',mechanismEn:'Monocyclic beta-lactams that inhibit cell-wall synthesis, primarily targeting aerobic Gram-negative bacilli.',drugIds:['aztreonam']},
  {id:'polymyxins',ar:'البوليميكسينات',en:'Polymyxins',mechanismAr:'تخلخل الغشاء الخارجي لسالبة الغرام عبر الارتباط بالليبيد A؛ أدوية احتياطية بسبب السمية.',mechanismEn:'Disrupt the outer membrane of Gram-negative bacteria by binding lipid A; reserve agents because of toxicity.',drugIds:['colistin','polymyxin-b']},
  {id:'lipopeptides',ar:'الليبوببتيدات',en:'Lipopeptides',mechanismAr:'تسبب إزالة استقطاب غشاء الجراثيم إيجابية الغرام؛ لا يُستخدم الدابتومايسين لعلاج ذات الرئة.',mechanismEn:'Cause membrane depolarization in Gram-positive bacteria; daptomycin is not used for pneumonia.',drugIds:['daptomycin']},
  {id:'phosphonic-acids',ar:'مشتقات حمض الفوسفونيك',en:'Phosphonic acid derivatives',mechanismAr:'يثبط الفوسفوميسين إنزيم MurA في مرحلة مبكرة من بناء جدار الخلية.',mechanismEn:'Fosfomycin inhibits MurA at an early stage of cell-wall synthesis.',drugIds:['fosfomycin']},
  {id:'amphenicols',ar:'الأمفينيكولات',en:'Amphenicols',mechanismAr:'تثبط تصنيع البروتين عبر الوحدة الريبوسومية 50S؛ الكلورامفينيكول محدود بسبب السمية الدموية.',mechanismEn:'Inhibit protein synthesis through the 50S ribosomal subunit; chloramphenicol use is restricted by hematologic toxicity.',drugIds:['chloramphenicol']},
  {id:'macrolides',ar:'الماكروليدات',en:'Macrolides',mechanismAr:'ترتبط بالوحدة الريبوسومية 50S وتثبط تصنيع البروتين.',mechanismEn:'Bind the 50S ribosomal subunit and inhibit protein synthesis.',drugIds:['azithromycin','clarithromycin','erythromycin','roxithromycin','spiramycin']},
  {id:'tetracyclines',ar:'التتراسيكلينات',en:'Tetracyclines',mechanismAr:'ترتبط بالوحدة 30S وتثبط تصنيع البروتين الجرثومي.',mechanismEn:'Bind the 30S ribosomal subunit and inhibit bacterial protein synthesis.',drugIds:['doxycycline','minocycline','tetracycline']},
  {id:'lincosamides',ar:'اللينكوساميدات',en:'Lincosamides',mechanismAr:'تثبط تصنيع البروتين عبر الوحدة 50S.',mechanismEn:'Inhibit protein synthesis through the 50S ribosomal subunit.',drugIds:['clindamycin','lincomycin']},
  {id:'glycylcyclines',ar:'الغليسيلسيكلينات',en:'Glycylcyclines',mechanismAr:'مشتقات تتراسيكلينية ترتبط بالوحدة الريبوسومية 30S وتثبط تصنيع البروتين.',mechanismEn:'Tetracycline-derived agents that bind the 30S ribosomal subunit and inhibit protein synthesis.',drugIds:['tigecycline']},
  {id:'nitrofurans',ar:'النيتروفورانات',en:'Nitrofurans',mechanismAr:'تنتج مستقلبات تفاعلية تؤذي مكونات خلوية جرثومية متعددة.',mechanismEn:'Generate reactive metabolites that damage multiple bacterial cell components.',drugIds:['nitrofurantoin']},
  {id:'oxazolidinones',ar:'الأوكسازوليدينونات',en:'Oxazolidinones',mechanismAr:'تمنع تشكل معقد بدء تصنيع البروتين على الوحدة 50S.',mechanismEn:'Prevent formation of the 50S initiation complex for protein synthesis.',drugIds:['linezolid','tedizolid']},
  {id:'folate-antagonists',ar:'مضادات استقلاب الفولات',en:'Folate antagonists',mechanismAr:'يثبط TMP-SMX خطوتين متتاليتين في تصنيع الفولات الجرثومي.',mechanismEn:'TMP-SMX blocks two sequential steps in bacterial folate synthesis.',drugIds:['trimethoprim-sulfamethoxazole']},
  {id:'nitroimidazoles',ar:'النيتروإيميدازولات',en:'Nitroimidazoles',mechanismAr:'تُفعّل في الكائنات اللاهوائية وتولد نواتج تؤذي DNA.',mechanismEn:'Activated in anaerobic organisms to generate DNA-damaging intermediates.',drugIds:['metronidazole','tinidazole']}
 ],
 antidepressant: [
  {id:'ssri',ar:'مثبطات استرداد السيروتونين الانتقائية (SSRI)',en:'Selective serotonin reuptake inhibitors (SSRIs)',mechanismAr:'تثبط ناقل السيروتونين SERT وتزيد توفر السيروتونين المشبكي.',mechanismEn:'Inhibit SERT and increase synaptic serotonin.',drugIds:['sertraline','fluoxetine','escitalopram','paroxetine']},
  {id:'snri',ar:'مثبطات استرداد السيروتونين والنورأدرينالين (SNRI)',en:'Serotonin-norepinephrine reuptake inhibitors (SNRIs)',mechanismAr:'تثبط ناقلي السيروتونين والنورأدرينالين بدرجات تختلف حسب الدواء.',mechanismEn:'Inhibit serotonin and norepinephrine transporters to varying degrees.',drugIds:['venlafaxine','duloxetine']},
  {id:'tca',ar:'مضادات الاكتئاب ثلاثية الحلقات (TCA)',en:'Tricyclic antidepressants (TCAs)',mechanismAr:'تثبط استرداد النورأدرينالين والسيروتونين ولها تأثيرات مستقبلية متعددة.',mechanismEn:'Inhibit norepinephrine and serotonin reuptake and have multiple receptor effects.',drugIds:[]},
  {id:'maoi',ar:'مثبطات أوكسيداز أحادي الأمين (MAOI)',en:'Monoamine oxidase inhibitors (MAOIs)',mechanismAr:'تثبط استقلاب الأمينات الأحادية؛ تتطلب قيوداً غذائية ودوائية بحسب العامل.',mechanismEn:'Inhibit monoamine metabolism; agent-specific dietary and drug restrictions apply.',drugIds:[]},
  {id:'atypical',ar:'مضادات اكتئاب غير نمطية',en:'Atypical antidepressants',mechanismAr:'آليات متنوعة تشمل مستقبلات أو نواقل عصبية مختلفة.',mechanismEn:'Heterogeneous mechanisms involving distinct receptors and neurotransmitter transporters.',drugIds:[]}
 ],
 antiinflammatory: [
  {id:'traditional-nsaid',ar:'مضادات الالتهاب غير الانتقائية (COX-1/COX-2)',en:'Traditional non-selective NSAIDs',mechanismAr:'تثبط إنزيمات COX بدرجات متفاوتة فتقلل تصنيع البروستاغلاندينات.',mechanismEn:'Inhibit COX enzymes to varying degrees and reduce prostaglandin synthesis.',drugIds:['ibuprofen','naproxen','diclofenac','meloxicam','indomethacin']},
  {id:'cox2-selective',ar:'مثبطات COX-2 الانتقائية',en:'Selective COX-2 inhibitors',mechanismAr:'تثبط COX-2 بشكل انتقائي نسبياً؛ لا تلغي مخاطر القلب والكلى.',mechanismEn:'Relatively selectively inhibit COX-2; cardiovascular and renal risks remain.',drugIds:['celecoxib']}
 ],
 antipyretic: [
  {id:'central-analgesic',ar:'مسكنات وخافضات حرارة غير NSAID',en:'Non-NSAID analgesic-antipyretics',mechanismAr:'يؤثر الباراسيتامول مركزياً في الألم وتنظيم الحرارة.',mechanismEn:'Paracetamol acts centrally on pain and temperature regulation.',drugIds:['paracetamol']},
  {id:'nsaid-antipyretic',ar:'خافضات حرارة من مضادات الالتهاب',en:'NSAID antipyretics',mechanismAr:'تثبط COX وتقلل البروستاغلاندينات.',mechanismEn:'Inhibit COX and reduce prostaglandin synthesis.',drugIds:['ibuprofen']}
 ]
};
export function getClinicalSubgroups(groupId){return CLINICAL_DRUG_SUBGROUPS[groupId]||[];}

const SUBGROUP_LABELS={
 penicillins:{fr:'Pénicillines',ru:'Пенициллины',uk:'Пеніциліни',tr:'Penisilinler',de:'Penicilline',ro:'Peniciline'},
 cephamycins:{fr:'Céphamycines',ru:'Цефамицины',uk:'Цефаміцини',tr:'Sefamisinler',de:'Cephamycine',ro:'Cefamicine'},
 cephalosporins:{fr:'Céphalosporines',ru:'Цефалоспорины',uk:'Цефалоспорини',tr:'Sefalosporinler',de:'Cephalosporine',ro:'Cefalosporine'},
 macrolides:{fr:'Macrolides',ru:'Макролиды',uk:'Макроліди',tr:'Makrolidler',de:'Makrolide',ro:'Macrolide'},
 tetracyclines:{fr:'Tétracyclines',ru:'Тетрациклины',uk:'Тетрацикліни',tr:'Tetrasiklinler',de:'Tetracycline',ro:'Tetracicline'},
 lincosamides:{fr:'Lincosamides',ru:'Линкозамиды',uk:'Лінкозаміди',tr:'Linkozamidler',de:'Lincosamide',ro:'Lincosamide'},
 glycylcyclines:{fr:'Glycylcyclines',ru:'Глицилциклины',uk:'Гліцилцикліни',tr:'Glisilsiklinler',de:'Glycylcycline',ro:'Glicilcicline'},
 nitrofurans:{fr:'Nitrofuranes',ru:'Нитрофураны',uk:'Нітрофурани',tr:'Nitrofuranlar',de:'Nitrofurane',ro:'Nitrofurani'},
 oxazolidinones:{fr:'Oxazolidinones',ru:'Оксазолидиноны',uk:'Оксазолідинони',tr:'Oksazolidinonlar',de:'Oxazolidinone',ro:'Oxazolidinone'},
 'folate-antagonists':{fr:'Antagonistes des folates',ru:'Антагонисты фолатов',uk:'Антагоністи фолатів',tr:'Folat antagonistleri',de:'Folatantagonisten',ro:'Antagoniști ai folatului'},
 nitroimidazoles:{fr:'Nitroimidazolés',ru:'Нитроимидазолы',uk:'Нітроімідазоли',tr:'Nitroimidazoller',de:'Nitroimidazole',ro:'Nitroimidazoli'},
 ssri:{fr:'ISRS',ru:'СИОЗС',uk:'СІЗЗС',tr:'SSRI',de:'SSRI',ro:'ISRS'},
 snri:{fr:'IRSN',ru:'СИОЗСН',uk:'ІЗЗСН',tr:'SNRI',de:'SNRI',ro:'IRSN'},
 tca:{fr:'Tricycliques (TCA)',ru:'Трициклические (ТЦА)',uk:'Трициклічні (ТЦА)',tr:'Trisiklikler (TCA)',de:'Trizyklika (TZA)',ro:'Triciclice (TCA)'},
 maoi:{fr:'IMAO',ru:'ИМАО',uk:'ІМАО',tr:'MAO inhibitörleri',de:'MAO-Hemmer',ro:'IMAO'},
 atypical:{fr:'Antidépresseurs atypiques',ru:'Атипичные антидепрессанты',uk:'Атипові антидепресанти',tr:'Atipik antidepresanlar',de:'Atypische Antidepressiva',ro:'Antidepresive atipice'},
 'traditional-nsaid':{fr:'AINS non sélectifs',ru:'Неселективные НПВП',uk:'Неселективні НПЗЗ',tr:'Seçici olmayan NSAİİ',de:'Nichtselektive NSAR',ro:'AINS neselective'},
 'cox2-selective':{fr:'Inhibiteurs sélectifs COX-2',ru:'Селективные ингибиторы ЦОГ-2',uk:'Селективні інгібітори ЦОГ-2',tr:'Seçici COX-2 inhibitörleri',de:'Selektive COX-2-Hemmer',ro:'Inhibitori selectivi COX-2'},
 'central-analgesic':{fr:'Antalgiques-antipyrétiques non AINS',ru:'Не-НПВП анальгетики-антипиретики',uk:'Не-НПЗЗ анальгетики-антипіретики',tr:'NSAİİ dışı analjezik-antipiretikler',de:'Nicht-NSAR-Analgetika/Antipyretika',ro:'Analgezice-antipiretice non-AINS'},
 'nsaid-antipyretic':{fr:'Antipyrétiques AINS',ru:'НПВП-антипиретики',uk:'НПЗЗ-антипіретики',tr:'NSAİİ antipiretikler',de:'NSAR-Antipyretika',ro:'Antipiretice AINS'}
};
export function clinicalSubgroupName(subgroup,lang='en'){return lang==='ar'?subgroup.ar:lang==='en'?subgroup.en:(SUBGROUP_LABELS[subgroup.id]?.[lang]||subgroup.en);}

