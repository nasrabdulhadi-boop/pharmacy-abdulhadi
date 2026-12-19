import test from 'node:test';
import assert from 'node:assert/strict';
import { loadInterfaceLanguage, translateInterfaceText } from '../src/systemLanguageCatalogs.js';
import { setSystemLanguage, uiText } from '../src/systemLocale.js';

const locales = {
  en: {
    'شراب': 'Syrup', 'بودرة': 'Powder', 'اقراص مص': 'Lozenges', 'كريم جلدي': 'Skin cream',
    'شامبو': 'Shampoo', 'صبغة شعر': 'Hair dye', 'نقط فموية': 'Oral drops', 'مضغوطة': 'Tablets'
  },
  fr: {
    'شراب': 'Sirop', 'بودرة': 'Poudre', 'اقراص مص': 'Pastilles', 'كريم جلدي': 'Crème cutanée',
    'شامبو': 'Shampooing', 'صبغة شعر': 'Teinture pour cheveux', 'نقط فموية': 'Gouttes orales', 'مضغوطة': 'Comprimés',
    'تصفح المنتجات': 'Parcourir les produits',
    'فتح الخريطة': 'Ouvrir la carte',
    'تتبع الطلب': 'Suivre la commande',
    'متابعة الطلب': 'Suivre la commande',
    'إضافة للطلب': 'Ajouter à la commande',
    'فتح القائمة': 'Ouvrir le menu',
    'إرسال وصفة': 'Envoyer une ordonnance',
    'الدواء': 'Médicament',
    'إرسال الوصفة الآن': 'Soumettre la prescription maintenant',
    'منتج ضمن النتائج': 'produits trouvés',
    'عرض المزيد من المنتجات': 'Afficher plus de produits',
    'قريباً': 'Bientôt disponible',
    'واتساب أو اتصال مباشر': 'WhatsApp ou appel direct'
  },
  de: {
    'شراب': 'Sirup', 'بودرة': 'Pulver', 'اقراص مص': 'Lutschtabletten', 'كريم جلدي': 'Hautcreme',
    'شامبو': 'Shampoo', 'صبغة شعر': 'Haarfarbe', 'نقط فموية': 'Orale Tropfen', 'مضغوطة': 'Tabletten',
    'تصفح المنتجات': 'Produkte durchsuchen',
    'تتبع الطلب': 'Bestellung verfolgen',
    'إضافة للطلب': 'Zum Auftrag hinzufügen',
    'فتح القائمة': 'Menü öffnen',
    'إرسال وصفة': 'Rezept senden',
    'الدواء': 'Arzneimittel'
  },
  tr: {
    'شراب': 'Şurup', 'بودرة': 'Toz', 'اقراص مص': 'Pastil', 'كريم جلدي': 'Cilt kremi',
    'شامبو': 'Şampuan', 'صبغة شعر': 'Saç boyası', 'نقط فموية': 'Ağız damlası', 'مضغوطة': 'Tablet',
    'تصفح المنتجات': 'Ürünlere göz at',
    'تتبع الطلب': 'Siparişi takip et',
    'إضافة للطلب': 'Siparişe ekle',
    'فتح القائمة': 'Menüyü aç',
    'إرسال وصفة': 'Reçete gönder',
    'الدواء': 'İlaç'
  },
  ro: {
    'شراب': 'Sirop', 'بودرة': 'Pulbere', 'اقراص مص': 'Pastile', 'كريم جلدي': 'Cremă cutanată',
    'شامبو': 'Șampon', 'صبغة شعر': 'Vopsea de păr', 'نقط فموية': 'Picături orale', 'مضغوطة': 'Comprimate',
    'تصفح المنتجات': 'Răsfoiește produsele',
    'تتبع الطلب': 'Urmărește comanda',
    'إضافة للطلب': 'Adaugă la comandă',
    'فتح القائمة': 'Deschide meniul',
    'إرسال وصفة': 'Trimite o rețetă',
    'الدواء': 'Medicament'
  },
  ru: {
    'شراب': 'Сироп', 'بودرة': 'Порошок', 'اقراص مص': 'Пастилки', 'كريم جلدي': 'Крем для кожи',
    'شامبو': 'Шампунь', 'صبغة شعر': 'Краска для волос', 'نقط فموية': 'Капли для приема внутрь', 'مضغوطة': 'Таблетки',
    'تصفح المنتجات': 'Просмотреть товары',
    'تتبع الطلب': 'Отследить заказ',
    'إضافة للطلب': 'Добавить к заказу',
    'فتح القائمة': 'Открыть меню',
    'إرسال وصفة': 'Отправить рецепт',
    'الدواء': 'Лекарство'
  }
};

for (const [locale, entries] of Object.entries(locales)) {
  test(`${locale}: storefront source strings resolve to the intended locale`, async () => {
    await loadInterfaceLanguage(locale);
    for (const [source, expected] of Object.entries(entries)) {
      assert.equal(translateInterfaceText(source, locale), expected, `${locale} translation for ${source}`);
    }
  });
}

test('French reverse lookup translates English text produced by uiText before LocalizedTree visits it', async () => {
  await loadInterfaceLanguage('fr');
  const cases = [
    ['Browse products', 'Parcourir les produits'],
    ['Track order', 'Suivre la commande'],
    ['Add to order', 'Ajouter à la commande'],
    ['Open menu', 'Ouvrir le menu'],
    ['Send prescription', 'Envoyer une ordonnance'],
    ['Medicine', 'Médicament'],
    ['Submit prescription now', 'Soumettre la prescription maintenant']
  ];
  for (const [source, expected] of cases) {
    assert.equal(translateInterfaceText(source, 'fr'), expected, `reverse lookup for ${source}`);
  }
});

test('French preserves spacing while translating dynamic result-count and show-more fragments', async () => {
  await loadInterfaceLanguage('fr');
  assert.equal(translateInterfaceText(' منتج ضمن النتائج', 'fr'), ' produits trouvés');
  assert.equal(translateInterfaceText('عرض المزيد من المنتجات ', 'fr'), 'Afficher plus de produits ');
});


test('public storefront uiText uses the loaded locale after setSystemLanguage resolves', async () => {
  await setSystemLanguage('fr');
  const cases = [
    [' تصفح المنتجات', ' Parcourir les produits'],
    [' إرسال وصفة', ' Envoyer une ordonnance'],
    [' إضافة للطلب', ' Ajouter à la commande'],
    ['متابعة الطلب ', 'Suivre la commande '],
    [' منتج ضمن النتائج', ' produits trouvés'],
    ['عرض المزيد من المنتجات ', 'Afficher plus de produits '],
    ['فتح القائمة ', 'Ouvrir le menu '],
    ['إرسال الوصفة الآن ', 'Soumettre la prescription maintenant '],
    ['الدواء', 'Médicament'],
    ['8:00 صباحاً — 12:00 منتصف الليل', '8 h 00 – minuit']
  ];
  for (const [source, expected] of cases) {
    assert.equal(uiText(source), expected, `uiText translation for ${source}`);
  }
});


test('switching back from French re-translates already localized text to English', async () => {
  await loadInterfaceLanguage('fr');
  const cases = [
    ['Parcourir les produits', 'Browse products'],
    ['Envoyer une ordonnance', 'Send prescription'],
    ['Ajouter à la commande', 'Add to order'],
    ['Ouvrir le menu', 'Open menu'],
    ['Médicament', 'Medicine'],
    ['Soumettre la prescription maintenant', 'Submit prescription now'],
    ['Suivre la commande', 'Track order'],
    ['Afficher plus de produits', 'Show more products'],
    ['produits trouvés', 'products in results']
  ];
  for (const [french, english] of cases) {
    assert.equal(translateInterfaceText(french, 'en'), english, `reverse translation for ${french}`);
  }
  await setSystemLanguage('fr');
  const frenchButton = uiText('إضافة للطلب');
  await setSystemLanguage('en');
  assert.equal(uiText(frenchButton), 'Add to order');
});



test('Syrian pound display uses the international SYP code in every interface language', async () => {
  const languages = ['ar', 'en', 'fr', 'de', 'tr', 'ro', 'ru'];
  for (const language of languages) {
    if (language !== 'ar' && language !== 'en') await loadInterfaceLanguage(language);
    assert.equal(translateInterfaceText('ل.س', language), 'SYP', language + ' currency symbol');
    const mixedAmount = translateInterfaceText('الإجمالي 125 ل.س', language);
    assert.equal(mixedAmount.includes('125 SYP'), true, language + ' amount currency');
    if (language === 'ar') assert.ok(mixedAmount.includes('الإجمالي'));
    else assert.equal(/[\u0600-\u06FF]/.test(mixedAmount), false, language + ' translates text surrounding SYP');
    assert.equal(translateInterfaceText('12.5 USD', language), '12.5 USD', language + ' USD preservation');
  }
});


test('branch invoice confirmation is translated in all supported languages', async () => {
  const expected = {
    en: 'Confirm processing this branch invoice request?',
    fr: 'Confirmer le traitement de la demande de facture de cette succursale ?',
    de: 'Die Bearbeitung dieser Filialrechnungsanfrage bestätigen?',
    tr: 'Bu şube fatura talebinin işlenmesi onaylansın mı?',
    ro: 'Confirmați procesarea cererii de factură a acestei filiale?',
    ru: 'Подтвердить обработку запроса на счёт этого филиала?'
  };
  for (const [language, translation] of Object.entries(expected)) {
    await loadInterfaceLanguage(language);
    assert.equal(translateInterfaceText('تأكيد تنفيذ الطلب على فاتورة الفرع؟', language), translation, language + ' confirmation');
  }
});
