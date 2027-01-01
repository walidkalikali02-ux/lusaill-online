/**
 * Hand-curated, externally hosted photographs. Do not add search results by URL
 * alone: open the source page, verify subject, author, license, dimensions and
 * whether the pictured product applies to the instructions in the article.
 */
export type CuratedWebImage = {
  src: string;
  alt: string;
  caption: string;
  step: number;
  width: number;
  height: number;
  sourceUrl: string;
  author: string;
  license: string;
  licenseUrl: string;
};

export const curatedWebMedia: Record<string, CuratedWebImage[]> = {
  "prepaid-meter-mobile-charge": [
    {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Smart_prepayment_meter.jpg?width=960",
      alt: "صورة فوتوغرافية لعداد كهرباء مسبق الدفع ذكي مثبت في شقة بالمملكة المتحدة",
      caption: "مثال مصور لشكل أحد العدادات مسبقة الدفع. النموذج من المملكة المتحدة، ولا يوضح تطبيق شحن مصريًا أو يثبت توافق كارتك مع NFC؛ افحص موديل العداد والكارت وتعليمات شركة التوزيع.",
      step: 2,
      width: 960,
      height: 1280,
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Smart_prepayment_meter.jpg",
      author: "SpicyPhoto / Wikimedia Commons",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  ],
  "electricity-bill-saudi": [
  {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Meter_for_Electricity.jpg",
    "alt": "عداد كهرباء مصور في ماكاو",
    "caption": "صورة عامة لعداد في ماكاو، وليست عدادًا سعوديًا أو شاشة تطبيق؛ لا تمثل رقم حساب صالحًا للاستعلام في السعودية. عرض دون تعديل من لوسيل.",
    "step": 1,
    "width": 720,
    "height": 960,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Meter_for_Electricity.jpg",
    "author": "Pauloleong2002",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  }
],
  "electricity-bill-uae": [
  {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e8/20250210_Electronic_electricity_meter.jpg",
    "alt": "عداد إلكتروني يعرض قراءة الطاقة؛ صورة عامة وليست لعداد إماراتي محدد",
    "caption": "صورة توضيحية لعداد إلكتروني تميّز قراءة الطاقة عن قيمة المطالبة؛ ليست واجهة استعلام أو نموذجًا معتمدًا لدى مزود إماراتي. معروضة دون تعديل من لوسيل.",
    "step": 5,
    "width": 2215,
    "height": 3637,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:20250210_Electronic_electricity_meter.jpg",
    "author": "Rakoon",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-qatar": [
  {
    "src": "https://upload.wikimedia.org/wikipedia/commons/1/18/Energiezaehler_mit_MID-Kennzeichnung.png",
    "alt": "عداد طاقة كهربائية يحمل علامات kWh وسهمًا نحو بياناته الفنية؛ نموذج عام",
    "caption": "عداد طاقة عام يوضح اختلاف بيانات الجهاز ووحدات القياس عن رقم الحساب ومبلغ الدفع؛ ليس عداد كهرماء أو واجهة قطرية. السهم من الصورة الأصلية، دون تعديل من لوسيل.",
    "step": 5,
    "width": 842,
    "height": 840,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Energiezaehler_mit_MID-Kennzeichnung.png",
    "author": "ANKAWÜ",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-kuwait": [
  {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Electricity_meter.JPG/960px-Electricity_meter.JPG",
    "alt": "عداد كهرباء بقراءة تراكمية للطاقة؛ نموذج عام لا يمثل حسابًا كويتيًا",
    "caption": "صورة عامة تبين قراءة الطاقة على الجهاز؛ ليست عدادًا كويتيًا موثقًا أو واجهة دفع للوزارة. نسخة مصغرة من ويكيميديا دون اقتصاص أو تغيير لمحتوى الصورة.",
    "step": 6,
    "width": 960,
    "height": 720,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Electricity_meter.JPG",
    "author": "Editor abcdef",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-oman": [
  {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/4f/StromzaehlerH2a.jpg",
    "alt": "عداد كهرباء بقراءة طاقة وعلامة معايرة؛ نموذج عام وليس حسابًا عُمانيًا",
    "caption": "صورة عامة تبين قراءة الطاقة وبيانات الجهاز؛ ليست عدادًا عُمانيًا محددًا أو شاشة حساب نماء. عرض دون تعديل من لوسيل، مع إبقاء الطمس الموجود في أصل الصورة.",
    "step": 3,
    "width": 1179,
    "height": 1500,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:StromzaehlerH2a.jpg",
    "author": "HelgeRieder",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-bahrain": [
  {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e8/20250210_Electronic_electricity_meter.jpg",
    "alt": "عداد إلكتروني بقراءة طاقة؛ نموذج عام وليس حسابًا أو عدادًا بحرينيًا موثقًا",
    "caption": "صورة عامة تميّز قراءة الطاقة وبيانات الجهاز عن مرجع الحساب ومبلغ الدفع؛ ليست واجهة للهيئة أو عدادًا بحرينيًا موثقًا. عرض دون تعديل من لوسيل.",
    "step": 3,
    "width": 2215,
    "height": 3637,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:20250210_Electronic_electricity_meter.jpg",
    "author": "Rakoon",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-jordan": [
  {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/4f/StromzaehlerH2a.jpg",
    "alt": "عداد كهرباء بقراءة طاقة وعلامات تعريف؛ صورة عامة وليست لعداد أردني موثق",
    "caption": "صورة عامة توضح موضع قراءة الطاقة وتميزها عن بيانات تعريف الجهاز؛ ليست شاشة حساب أو عدادًا أردنيًا موثقًا. عرض دون تعديل من لوسيل؛ التمويه ظاهر في الملف الأصلي.",
    "step": 3,
    "width": 1179,
    "height": 1500,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:StromzaehlerH2a.jpg",
    "author": "HelgeRieder",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-lebanon": [
  {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Electricity_meter.JPG/960px-Electricity_meter.JPG",
    "alt": "عداد بقراءة طاقة ميكانيكية وبيانات تعريف مستقلة؛ صورة عامة وليست لعداد لبناني موثق",
    "caption": "صورة عامة توضح الفرق بين نافذة قراءة الطاقة وأرقام تعريف الجهاز؛ ليست واجهة استعلام أو عدادًا لبنانيًا موثقًا. نسخة ويكيميديا مصغرة دون قص أو تعديل للمحتوى من لوسيل.",
    "step": 3,
    "width": 960,
    "height": 720,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Electricity_meter.JPG",
    "author": "Editor abcdef",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-iraq": [
  {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e8/20250210_Electronic_electricity_meter.jpg",
    "alt": "عداد إلكتروني ونافذة قراءة طاقة؛ صورة عامة وليست عدادًا عراقيًا موثقًا",
    "caption": "صورة عامة تميز نافذة قراءة الطاقة عن بيانات تعريف الجهاز؛ ليست شاشة دفع أو عدادًا عراقيًا موثقًا. عرض دون تعديل من لوسيل.",
    "step": 3,
    "width": 2215,
    "height": 3637,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:20250210_Electronic_electricity_meter.jpg",
    "author": "Rakoon",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-morocco": [
  {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/4f/StromzaehlerH2a.jpg",
    "alt": "عداد كهرباء بنافذة قراءة طاقة وعلامات تعريف؛ صورة عامة وليست لعداد مغربي موثق",
    "caption": "صورة عامة تميز قراءة الطاقة عن بيانات تعريف الجهاز؛ ليست شاشة أداء أو عدادًا مغربيًا موثقًا. عرض دون تعديل من لوسيل؛ التمويه موجود في الملف الأصلي.",
    "step": 3,
    "width": 1179,
    "height": 1500,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:StromzaehlerH2a.jpg",
    "author": "HelgeRieder",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-algeria": [
  {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Electricity_meter.JPG/960px-Electricity_meter.JPG",
    "alt": "عداد بقراءة طاقة ميكانيكية وبيانات جهاز مستقلة؛ صورة عامة وليست لعداد جزائري موثق",
    "caption": "صورة عامة تميز نافذة قراءة الطاقة عن أرقام تعريف الجهاز؛ ليست شاشة دفع أو عدادًا جزائريًا موثقًا. نسخة ويكيميديا مصغرة دون قص أو تعديل للمحتوى من لوسيل.",
    "step": 2,
    "width": 960,
    "height": 720,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Electricity_meter.JPG",
    "author": "Editor abcdef",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-tunisia": [
  {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e8/20250210_Electronic_electricity_meter.jpg",
    "alt": "عداد إلكتروني بنافذة قراءة طاقة وبيانات تعريف؛ صورة عامة وليست لعداد تونسي موثق",
    "caption": "صورة عامة توضح الفرق بين نافذة الطاقة وبيانات تعريف الجهاز؛ ليست شاشة خلاص أو عدادًا تونسيًا موثقًا. عرض دون تعديل من لوسيل.",
    "step": 3,
    "width": 2215,
    "height": 3637,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:20250210_Electronic_electricity_meter.jpg",
    "author": "Rakoon",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-libya": [
  {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/4f/StromzaehlerH2a.jpg",
    "alt": "عداد كهرباء بنافذة قراءة طاقة وبيانات تعريف؛ صورة عامة وليست لعداد ليبي موثق",
    "caption": "صورة عامة توضح الفرق بين نافذة قراءة الطاقة وأرقام تعريف الجهاز؛ ليست شاشة شحن أو عدادًا ليبيًا موثقًا. عرض دون تعديل من لوسيل؛ التمويه موجود في الملف الأصلي.",
    "step": 3,
    "width": 1179,
    "height": 1500,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:StromzaehlerH2a.jpg",
    "author": "HelgeRieder",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-mauritania": [
  {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/4f/StromzaehlerH2a.jpg",
    "alt": "عداد كهرباء بنافذة قراءة الطاقة وبيانات التعريف؛ مثال عام وليس عداد صوملك موثقًا",
    "caption": "صورة عامة تبيّن الفرق بين مؤشر الطاقة وأرقام تعريف الجهاز، وليست شاشة خدمة أو عدادًا موريتانيًا موثقًا. دون تعديل من لوسيل؛ التمويه موجود في الملف الأصلي.",
    "step": 3,
    "width": 1179,
    "height": 1500,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:StromzaehlerH2a.jpg",
    "author": "HelgeRieder",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
  "electricity-bill-sudan": [
  {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Electricity_meter.JPG/960px-Electricity_meter.JPG",
    "alt": "عداد كهرباء بنافذة قراءة ميكانيكية وبيانات تعريف مستقلة؛ صورة عامة وليست لعداد سوداني موثق",
    "caption": "صورة عامة توضح قراءة الطاقة مقارنة ببيانات تعريف الجهاز، وليست عداد دفع مقدم سودانيًا أو شاشة شحن. نسخة ويكيميديا مصغرة دون قص أو تعديل للمحتوى من لوسيل.",
    "step": 3,
    "width": 960,
    "height": 720,
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Electricity_meter.JPG",
    "author": "Editor abcdef",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
],
};
