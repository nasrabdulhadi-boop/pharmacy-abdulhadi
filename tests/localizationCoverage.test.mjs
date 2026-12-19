import test from 'node:test';
import assert from 'node:assert/strict';
import { loadInterfaceLanguage, translateInterfaceText } from '../src/systemLanguageCatalogs.js';
import { setSystemLanguage, uiText } from '../src/systemLocale.js';

const locales = {
  fr: {
    'تصفح المنتجات': 'Parcourir les produits',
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
    'تصفح المنتجات': 'Produkte durchsuchen',
    'تتبع الطلب': 'Bestellung verfolgen',
    'إضافة للطلب': 'Zum Auftrag hinzufügen',
    'فتح القائمة': 'Menü öffnen',
    'إرسال وصفة': 'Rezept senden',
    'الدواء': 'Arzneimittel'
  },
  tr: {
    'تصفح المنتجات': 'Ürünlere göz at',
    'تتبع الطلب': 'Siparişi takip et',
    'إضافة للطلب': 'Siparişe ekle',
    'فتح القائمة': 'Menüyü aç',
    'إرسال وصفة': 'Reçete gönder',
    'الدواء': 'İlaç'
  },
  ro: {
    'تصفح المنتجات': 'Răsfoiește produsele',
    'تتبع الطلب': 'Urmărește comanda',
    'إضافة للطلب': 'Adaugă la comandă',
    'فتح القائمة': 'Deschide meniul',
    'إرسال وصفة': 'Trimite o rețetă',
    'الدواء': 'Medicament'
  },
  ru: {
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
