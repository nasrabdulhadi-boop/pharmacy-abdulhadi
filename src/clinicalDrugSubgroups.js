export const CLINICAL_DRUG_SUBGROUPS = {
 antibiotic: [
  {id:'penicillins',ar:'البنسلينات',en:'Penicillins',mechanismAr:'تثبط بروتينات ربط البنسلين وبناء جدار الخلية الجرثومية.',mechanismEn:'Inhibit penicillin-binding proteins and bacterial cell-wall synthesis.',drugIds:['amoxicillin','amoxicillin-clavulanate','penicillin-v','ampicillin','dicloxacillin','piperacillin-tazobactam']},
  {id:'cephalosporins',ar:'السيفالوسبورينات',en:'Cephalosporins',mechanismAr:'بيتالاكتام ترتبط ببروتينات ربط البنسلين وتثبط تصنيع الجدار؛ تختلف الأجيال بالطيف.',mechanismEn:'Beta-lactams that bind PBPs and inhibit cell-wall synthesis; generations differ in spectrum.',drugIds:['cephalexin','cefuroxime','cefixime','cefazolin','cefaclor','cefpodoxime','ceftriaxone','cefotaxime','ceftazidime','cefepime']},
  {id:'macrolides',ar:'الماكروليدات',en:'Macrolides',mechanismAr:'ترتبط بالوحدة الريبوسومية 50S وتثبط تصنيع البروتين.',mechanismEn:'Bind the 50S ribosomal subunit and inhibit protein synthesis.',drugIds:['azithromycin','clarithromycin','erythromycin']},
  {id:'tetracyclines',ar:'التتراسيكلينات',en:'Tetracyclines',mechanismAr:'ترتبط بالوحدة 30S وتثبط تصنيع البروتين الجرثومي.',mechanismEn:'Bind the 30S ribosomal subunit and inhibit bacterial protein synthesis.',drugIds:['doxycycline','minocycline','tetracycline','tigecycline']},
  {id:'lincosamides',ar:'اللينكوساميدات',en:'Lincosamides',mechanismAr:'تثبط تصنيع البروتين عبر الوحدة 50S.',mechanismEn:'Inhibit protein synthesis through the 50S ribosomal subunit.',drugIds:['clindamycin']},
  {id:'nitrofurans',ar:'النيتروفورانات',en:'Nitrofurans',mechanismAr:'تنتج مستقلبات تفاعلية تؤذي مكونات خلوية جرثومية متعددة.',mechanismEn:'Generate reactive metabolites that damage multiple bacterial cell components.',drugIds:['nitrofurantoin']},
  {id:'oxazolidinones',ar:'الأوكسازوليدينونات',en:'Oxazolidinones',mechanismAr:'تمنع تشكل معقد بدء تصنيع البروتين على الوحدة 50S.',mechanismEn:'Prevent formation of the 50S initiation complex for protein synthesis.',drugIds:['linezolid']},
  {id:'folate-antagonists',ar:'مضادات استقلاب الفولات',en:'Folate antagonists',mechanismAr:'يثبط TMP-SMX خطوتين متتاليتين في تصنيع الفولات الجرثومي.',mechanismEn:'TMP-SMX blocks two sequential steps in bacterial folate synthesis.',drugIds:['trimethoprim-sulfamethoxazole']},
  {id:'nitroimidazoles',ar:'النيتروإيميدازولات',en:'Nitroimidazoles',mechanismAr:'تُفعّل في الكائنات اللاهوائية وتولد نواتج تؤذي DNA.',mechanismEn:'Activated in anaerobic organisms to generate DNA-damaging intermediates.',drugIds:['metronidazole']}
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
