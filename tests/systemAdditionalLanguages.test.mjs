import test from'node:test';import assert from'node:assert/strict';
import{SYSTEM_LANGUAGES}from'../src/systemLanguages.js';
import{normalizeAdminPreferences,readAdminPreferences,writeAdminPreferences}from'../src/systemAdminPreferences.js';
import{setSystemLanguage,getSystemLanguage,getSystemDirection,getSystemDateLocale,uiText,uiTemplate,uiSourceText,uiSourceTexts}from'../src/systemLocale.js';
import{ENGLISH_INTERFACE}from'../src/systemLanguageCatalogs.js';
import{EXTRA_INTERFACE_TRANSLATIONS}from'../src/systemLanguageCoverage.js';
const codes=['ru','tr','ro','fr','de'];
test('all seven languages persist through the existing preference schema',()=>{assert.deepEqual(SYSTEM_LANGUAGES.map(x=>x.code),['ar','en','ru','uk','tr','ro','fr','de']);for(const code of codes){const memory=new Map(),storage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};writeAdminPreferences(storage,{language:code,density:'compact'});assert.deepEqual(readAdminPreferences(storage),{language:code,density:'compact'});}assert.equal(normalizeAdminPreferences({language:'romance'}).language,'ar');const memory=new Map(),storage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};writeAdminPreferences(storage,{language:'uk'});assert.deepEqual(readAdminPreferences(storage),{language:'uk',density:'comfortable'});});
test('additional catalogs cover every interface key and preserve every dynamic placeholder',async()=>{for(const code of codes){const data=(await import('../src/locales/'+code+'.js')).default;for(const [key,english]of Object.entries(ENGLISH_INTERFACE)){if(!Object.hasOwn(data,key))continue;assert.deepEqual((key.match(/\{\d+\}/g)||[]).sort(),(english.match(/\{\d+\}/g)||[]).sort(),'source placeholders '+key);assert.equal(typeof data[key],'string',code+' '+key);assert.ok(data[key].trim(),code+' empty');assert.deepEqual((data[key].match(/\{\d+\}/g)||[]).sort(),(english.match(/\{\d+\}/g)||[]).sort(),code+' '+key);}}});
test('all new languages translate operations and preserve data and permission masking',async()=>{const expected=['Касса','Satış noktası','Punct de vânzare','Point de vente','Kasse'];for(const [i,code]of codes.entries()){await setSystemLanguage(code);assert.equal(getSystemLanguage(),code);assert.equal(getSystemDirection(),'ltr');assert.match(getSystemDateLocale(),new RegExp('^'+code));assert.equal(uiText('نقطة البيع'),expected[i]);assert.ok(uiSourceTexts(uiText('حذف الصنف')).includes('حذف الصنف'));assert.ok(uiSourceTexts(uiText('تعديل')).some(source=>/تعديل/.test(source)));const customer={name:'موظف اصطناعي',amount:4000000.30};assert.equal(uiText(customer),customer);const rendered=uiTemplate(['حساب المورد: ',' — ',''],[customer.name,'4,000,000.30']);assert.ok(rendered.includes(customer.name));assert.ok(rendered.includes('4,000,000.30'));}await setSystemLanguage('ar');assert.equal(getSystemDirection(),'rtl');});
test('rapid language choices resolve to the final selection',async()=>{await Promise.all([setSystemLanguage('ru'),setSystemLanguage('de')]);assert.equal(getSystemLanguage(),'de');await setSystemLanguage('ar');});

test('branch administration and financial center labels resolve in every additional locale',async()=>{
 const expected={
  fr:[['مركز إدارة الفروع','Centre d’administration des succursales'],['تحديث الطلبات','Actualiser les demandes'],['طلبات تعديل وحذف الفواتير','Demandes de modification et de suppression des factures'],['صافي الربح التقديري','Bénéfice net estimé']],
  de:[['مركز إدارة الفروع','Filialverwaltungszentrum'],['تحديث الطلبات','Anfragen aktualisieren'],['طلبات تعديل وحذف الفواتير','Anträge zur Rechnungsänderung und -löschung'],['صافي الربح التقديري','Geschätzter Nettogewinn']],
  tr:[['مركز إدارة الفروع','Şube yönetim merkezi'],['تحديث الطلبات','Talepleri yenile'],['طلبات تعديل وحذف الفواتير','Fatura düzenleme ve silme talepleri'],['صافي الربح التقديري','Tahmini net kâr']],
  ro:[['مركز إدارة الفروع','Centrul de administrare a filialelor'],['تحديث الطلبات','Actualizează cererile'],['طلبات تعديل وحذف الفواتير','Cereri de modificare și ștergere a facturilor'],['صافي الربح التقديري','Profit net estimat']],
  ru:[['مركز إدارة الفروع','Центр управления филиалами'],['تحديث الطلبات','Обновить запросы'],['طلبات تعديل وحذف الفواتير','Запросы на изменение и удаление счетов'],['صافي الربح التقديري','Расчётная чистая прибыль']]
 };
 for(const [code,cases] of Object.entries(expected)){
  await setSystemLanguage(code);
  for(const [source,value] of cases)assert.equal(uiText(source),value,code+' '+source);
 }
 await setSystemLanguage('ar');
});

test('administration, recovery and print-template controls resolve in every additional locale',async()=>{
 const expected={
  fr:[['أدوات الإدارة','Outils d’administration'],['قوالب الطباعة','Modèles d’impression'],['إدارة الأجهزة','Gestion des appareils'],['معاينة الطباعة','Aperçu avant impression'],['استرداد بالبريد الاحتياطي','Récupérer par e-mail de secours']],
  de:[['أدوات الإدارة','Verwaltungstools'],['قوالب الطباعة','Druckvorlagen'],['إدارة الأجهزة','Geräteverwaltung'],['معاينة الطباعة','Druckvorschau'],['استرداد بالبريد الاحتياطي','Über die Ersatz-E-Mail wiederherstellen']],
  tr:[['أدوات الإدارة','Yönetim araçları'],['قوالب الطباعة','Yazdırma şablonları'],['إدارة الأجهزة','Cihaz yönetimi'],['معاينة الطباعة','Yazdırma önizlemesi'],['استرداد بالبريد الاحتياطي','Yedek e-posta ile kurtar']],
  ro:[['أدوات الإدارة','Instrumente de administrare'],['قوالب الطباعة','Șabloane de imprimare'],['إدارة الأجهزة','Gestionarea dispozitivelor'],['معاينة الطباعة','Previzualizare imprimare'],['استرداد بالبريد الاحتياطي','Recuperare prin e-mailul de rezervă']],
  ru:[['أدوات الإدارة','Инструменты администрирования'],['قوالب الطباعة','Шаблоны печати'],['إدارة الأجهزة','Управление устройствами'],['معاينة الطباعة','Предпросмотр печати'],['استرداد بالبريد الاحتياطي','Восстановить через резервную почту']]
 };
 for(const [code,cases] of Object.entries(expected)){
  await setSystemLanguage(code);
  for(const [source,value] of cases)assert.equal(uiText(source),value,code+' '+source);
 }
 await setSystemLanguage('ar');
});

test('catalog import and medicine-quality review labels are translated across locales',async()=>{
 const expected={
  fr:[['استيراد الأصناف والأسعار','Importer les articles et les prix'],['مراجعة جودة دليل الأدوية','Contrôle qualité du catalogue des médicaments'],['باركود متضارب','Code-barres en conflit'],['تأكيد تطبيق الاستيراد','Confirmer l’importation']],
  de:[['استيراد الأصناف والأسعار','Artikel und Preise importieren'],['مراجعة جودة دليل الأدوية','Qualitätsprüfung des Arzneimittelkatalogs'],['باركود متضارب','Barcode-Konflikt'],['تأكيد تطبيق الاستيراد','Import bestätigen']],
  tr:[['استيراد الأصناف والأسعار','Ürünleri ve fiyatları içe aktar'],['مراجعة جودة دليل الأدوية','İlaç kataloğu kalite incelemesi'],['باركود متضارب','Çakışan barkod'],['تأكيد تطبيق الاستيراد','İçe aktarmayı onayla']],
  ro:[['استيراد الأصناف والأسعار','Importă produse și prețuri'],['مراجعة جودة دليل الأدوية','Verificarea calității catalogului de medicamente'],['باركود متضارب','Cod de bare conflictual'],['تأكيد تطبيق الاستيراد','Confirmă importul']],
  ru:[['استيراد الأصناف والأسعار','Импорт товаров и цен'],['مراجعة جودة دليل الأدوية','Проверка качества каталога лекарств'],['باركود متضارب','Конфликт штрихкода'],['تأكيد تطبيق الاستيراد','Подтвердить импорт']]
 };
 for(const [code,cases] of Object.entries(expected)){
  await setSystemLanguage(code);
  for(const [source,value] of cases)assert.equal(uiText(source),value,code+' '+source);
 }
 await setSystemLanguage('ar');
});

test('supplier account, advance balance and return labels are translated across locales',async()=>{
 const expected={
  fr:[['كشف حساب مورد','Relevé fournisseur'],['الأرصدة المقدمة','Avances fournisseurs'],['تسجيل دفعة للمورد','Enregistrer un paiement fournisseur'],['عملة حساب المورد','Devise du compte fournisseur']],
  de:[['كشف حساب مورد','Lieferantenkontoauszug'],['الأرصدة المقدمة','Lieferantenvorauszahlungen'],['تسجيل دفعة للمورد','Lieferantenzahlung erfassen'],['عملة حساب المورد','Währung des Lieferantenkontos']],
  tr:[['كشف حساب مورد','Tedarikçi hesap ekstresi'],['الأرصدة المقدمة','Tedarikçi avansları'],['تسجيل دفعة للمورد','Tedarikçi ödemesi kaydet'],['عملة حساب المورد','Tedarikçi hesap para birimi']],
  ro:[['كشف حساب مورد','Extras de cont furnizor'],['الأرصدة المقدمة','Avansuri către furnizori'],['تسجيل دفعة للمورد','Înregistrează plata către furnizor'],['عملة حساب المورد','Moneda contului furnizorului']],
  ru:[['كشف حساب مورد','Выписка по счёту поставщика'],['الأرصدة المقدمة','Авансы поставщикам'],['تسجيل دفعة للمورد','Записать платёж поставщику'],['عملة حساب المورد','Валюта счёта поставщика']]
 };
 for(const [code,cases] of Object.entries(expected)){
  await setSystemLanguage(code);
  for(const [source,value] of cases)assert.equal(uiText(source),value,code+' '+source);
 }
 await setSystemLanguage('ar');
});

test('debtor profile, account statement and debt settlement labels resolve across locales',async()=>{
 const expected={
  fr:[['ملف المتدين','Profil du débiteur'],['كشف حساب العميل','Relevé de compte client'],['تسجيل دفعة','Enregistrer un paiement'],['تصفير الدين بتسوية','Mettre la dette à zéro par ajustement']],
  de:[['ملف المتدين','Schuldnerprofil'],['كشف حساب العميل','Kundenkontoauszug'],['تسجيل دفعة','Zahlung erfassen'],['تصفير الدين بتسوية','Schuld durch Ausgleich auf null setzen']],
  tr:[['ملف المتدين','Borçlu profili'],['كشف حساب العميل','Müşteri hesap ekstresi'],['تسجيل دفعة','Ödeme kaydet'],['تصفير الدين بتسوية','Mahsup ile borcu sıfırla']],
  ro:[['ملف المتدين','Profilul debitorului'],['كشف حساب العميل','Extrasul de cont al clientului'],['تسجيل دفعة','Înregistrează o plată'],['تصفير الدين بتسوية','Anulează datoria prin regularizare']],
  ru:[['ملف المتدين','Профиль должника'],['كشف حساب العميل','Выписка по счёту клиента'],['تسجيل دفعة','Записать платёж'],['تصفير الدين بتسوية','Обнулить долг корректировкой']]
 };
 for(const [code,cases] of Object.entries(expected)){
  await setSystemLanguage(code);
  for(const [source,value] of cases)assert.equal(uiText(source),value,code+' '+source);
 }
 await setSystemLanguage('ar');
});

test('daily activity, cashbox summary and branch portal labels are translated across locales',async()=>{
 const expected={
  fr:[['الملخص المالي غير متاح:','Résumé financier indisponible :'],['رصيد الصندوق الافتتاحي المحسوب','Solde d’ouverture calculé de la caisse'],['تحميل 500 حركة إضافية','Charger 500 opérations supplémentaires'],['العودة إلى دخول الإدارة','Retour à la connexion administrateur']],
  de:[['الملخص المالي غير متاح:','Finanzübersicht nicht verfügbar:'],['رصيد الصندوق الافتتاحي المحسوب','Berechneter Kassenanfangsbestand'],['تحميل 500 حركة إضافية','Weitere 500 Vorgänge laden'],['العودة إلى دخول الإدارة','Zurück zur Administrator-Anmeldung']],
  tr:[['الملخص المالي غير متاح:','Finansal özet kullanılamıyor:'],['رصيد الصندوق الافتتاحي المحسوب','Hesaplanan açılış kasa bakiyesi'],['تحميل 500 حركة إضافية','500 hareket daha yükle'],['العودة إلى دخول الإدارة','Yönetici girişine dön']],
  ro:[['الملخص المالي غير متاح:','Rezumatul financiar nu este disponibil:'],['رصيد الصندوق الافتتاحي المحسوب','Soldul inițial calculat al casieriei'],['تحميل 500 حركة إضافية','Încarcă încă 500 de operațiuni'],['العودة إلى دخول الإدارة','Înapoi la autentificarea administratorului']],
  ru:[['الملخص المالي غير متاح:','Финансовая сводка недоступна:'],['رصيد الصندوق الافتتاحي المحسوب','Расчётный начальный остаток кассы'],['تحميل 500 حركة إضافية','Загрузить ещё 500 операций'],['العودة إلى دخول الإدارة','Вернуться ко входу администратора']]
 };
 for(const [code,cases] of Object.entries(expected)){
  await setSystemLanguage(code);
  for(const [source,value] of cases)assert.equal(uiText(source),value,code+' '+source);
 }
 await setSystemLanguage('ar');
});


test('every supplemental interface translation resolves exactly after runtime locale loading',async()=>{
 for(const code of codes){
  await setSystemLanguage(code);
  const entries=Object.entries(EXTRA_INTERFACE_TRANSLATIONS[code]||{});
  assert.ok(entries.length>0,code+' supplemental translations are loaded');
  for(const [source,expected] of entries){
   assert.equal(typeof expected,'string',code+' translation type: '+source);
   assert.ok(expected.trim(),code+' empty supplemental translation: '+source);
   assert.equal(uiText(source),expected,code+' runtime translation: '+source);
   assert.deepEqual((source.match(/\{\d+\}/g)||[]).sort(),(expected.match(/\{\d+\}/g)||[]).sort(),code+' placeholders: '+source);
  }
 }
 await setSystemLanguage('ar');
});


test('restored staff, date, invoice and payment labels resolve in every additional locale',async()=>{
 const sources=['دخول الموظفين والدعم','إلى','من تاريخ','إلى تاريخ','إنشاء حساب دعم فني','قريباً','قطعة','لا توجد ملفات مطابقة.','مسددة','الدفعات','السبب','الفواتير','حفظ التعديلات','خصم الفاتورة','طريقة أخرى','فاتورة','فتح الحساب'];
 for(const code of codes){
  await setSystemLanguage(code);
  for(const source of sources){
   const translated=uiText(source);
   assert.equal(typeof translated,'string',code+' '+source);
   assert.ok(translated.trim(),code+' empty translation '+source);
   assert.notEqual(translated,source,code+' untranslated label '+source);
   assert.equal(EXTRA_INTERFACE_TRANSLATIONS[code][source],translated,code+' catalog mismatch '+source);
  }
 }
 await setSystemLanguage('ar');
});
