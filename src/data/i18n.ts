import { Locale, SpecialtyId } from './types';

export const SPECIALTIES: { id: SpecialtyId; label: Record<Locale, string> }[] = [
  { id: 'all', label: { ar: 'كل التخصصات', en: 'All Specialties' } },
  { id: 'students', label: { ar: 'طلاب وباحثون', en: 'Students & Research' } },
  { id: 'developers', label: { ar: 'مبرمجون ومطورون', en: 'Developers' } },
  { id: 'designers', label: { ar: 'مصممون ومونتاج', en: 'Designers & Editors' } },
  { id: 'creators', label: { ar: 'صنّاع محتوى', en: 'Content Creators' } },
  { id: 'gamers', label: { ar: 'لاعبون وشحن', en: 'Gamers' } },
  { id: 'business', label: { ar: 'أعمال وتسويق', en: 'Business & Marketing' } },
];

export const UI_TEXT = {
  ar: {
    navProducts: 'الخدمات',
    navCategories: 'الأقسام',
    navGuide: 'كيف أطلب؟',
    navPayments: 'الدفع',
    navPolicy: 'الضمان',
    navContact: 'تواصل',
    cart: 'السلة',
    favorites: 'المفضلة',
    lightMode: 'الوضع الفاتح',
    darkMode: 'الوضع الداكن',
    menu: 'القائمة',
    close: 'إغلاق',

    heroBadge: 'متصل الآن · ذمار، اليمن',
    heroTitleTop: 'متجر الطيب ستور',
    heroTitleHighlight: 'بوابتك الذكية',
    heroTitleEnd: 'للاشتراكات والخدمات الرقمية',
    heroSub:
      'اشتراكات ذكاء اصطناعي، تصميم ومونتاج، برمجة وصيانة هواتف، خدمات سوشيال ميديا، شحن ألعاب، وبطاقات افتراضية — بضمان موثّق ودفع محلي يمني وتنفيذ مباشر عبر واتساب.',
    heroCtaPrimary: 'استكشف الكتالوج',
    heroCtaSecondary: 'اطلب عبر واتساب',
    heroCtaGuide: 'كيف أطلب؟',
    heroSearchPlaceholder: 'ابحث عن خدمة: ChatGPT، شدات ببجي، Canva، صيانة...',
    heroDeckLabel: 'منصة الخدمات التفاعلية',
    heroStatServices: 'خدمة رقمية',
    heroStatPackages: 'باقة متنوعة',
    heroStatCategories: 'أقسام رئيسية',
    heroStatDelivery: 'رد وتنفيذ سريع',
    deckCard1Title: 'اشتراكات AI',
    deckCard2Title: 'شحن الألعاب',
    deckCard3Title: 'السوشيال ميديا',
    deckCard4Title: 'برمجة وهواتف',

    currencyLabel: 'عرض الأسعار',
    currOriginal: 'الأصل',
    currUsd: 'دولار $',
    currNorth: 'شمال · صنعاء',
    currSouth: 'جنوب · عدن',
    ratesNote: 'أسعار التحويل تقريبية للعرض فقط؛ يتم تأكيد السعر النهائي عبر واتساب.',

    searchPlaceholder: 'ابحث بالاسم أو الاستخدام (مثال: مونتاج، ببجي، متابعين)...',
    allCategories: 'كل الأقسام',
    specialtyLabel: 'حسب التخصص',
    budgetLabel: 'أقصى ميزانية ($)',
    budgetPlaceholder: 'بدون حد',
    filterBtn: 'تصفية متقدمة',
    resetFilters: 'مسح الفلاتر',
    durationLabel: 'المدة',
    warrantyLabel: 'الضمان',
    sortLabel: 'الترتيب',
    sortFeatured: 'الأكثر طلباً',
    sortPriceAsc: 'الأقل سعراً',
    sortPriceDesc: 'الأعلى سعراً',
    allOption: 'الكل',
    durMonthly: 'شهري',
    durQuarterly: '3 أشهر',
    durAnnual: 'سنوي',
    durInstant: 'تنفيذ فوري',
    durLifetime: 'دائم / لمرة واحدة',
    warFull: 'ضمان كامل المدة',
    warPartial: 'ضمان جزئي / تشغيلي',

    categoriesEyebrow: 'تصفّح حسب المجال',
    categoriesTitle: 'الأقسام الرئيسية',
    categoriesSub: '7 أقسام متكاملة تغطي احتياجاتك التقنية والرقمية والترفيهية في مكان واحد.',
    picksEyebrow: 'الأعلى تقييماً وطلباً',
    picksTitle: 'مختارات الطيب ستور',
    viewAll: 'عرض الكل',

    catalogTitle: 'جميع الخدمات الرقمية',
    noResultsTitle: 'لم نجد خدمات مطابقة لبحثك',
    noResultsDesc: 'جرّب تغيير الكلمات المفتاحية أو مسح بعض الفلاتر، أو اسأل مساعد الطيب الذكي.',
    askAssistant: 'اسأل مساعد الطيب',
    packagesCount: 'باقات',
    singlePackage: 'باقة واحدة',
    viewDetails: 'عرض الباقات والتفاصيل',
    quickAdd: 'أضف',

    whyEyebrow: 'لماذا تختارنا؟',
    whyTitle: 'تجربة شراء واضحة وسريعة',
    benefit1Title: 'مقارنة شفافة للباقات',
    benefit1Desc: 'قارن الأسعار والمدد ونوع الحساب والضمان بوضوح قبل ما تقرر.',
    benefit2Title: 'دفع محلي ميسّر باليمن',
    benefit2Desc: 'ندعم جيب، جوالي، ون كاش، فلوسك، الكريمي (يمني/سعودي/حاسب)، وBinance USDT.',
    benefit3Title: 'تنفيذ مباشر عبر واتساب',
    benefit3Desc: 'تواصل فوري مع فريق متجر الطيب ستور بدون تعقيد أو حسابات إجبارية.',
    benefit4Title: 'دعم وبرمجة متخصّصة',
    benefit4Desc: 'لسنا متجر اشتراكات فقط — نقدّم صيانة وبرمجة هواتف وخدمات متكاملة.',
    browsingStatsTitle: 'إحصائيات تصفحي (محلية على جهازك)',
    browsingStatsEmpty: 'ابدأ بتصفح الخدمات لتظهر لك هنا أكثر ما شاهدته.',
    browsingStatsClear: 'مسح الإحصائيات',
    totalViewsLabel: 'إجمالي المشاهدات',

    paymentsEyebrow: 'دفع مرن وآمن',
    paymentsTitle: 'طرق الدفع المتاحة',
    paymentsSub: 'تأكّد من التوفر والسعر النهائي عبر واتساب قبل إجراء أي تحويل.',
    copyNumber: 'نسخ الرقم',
    copyAll: 'نسخ البيانات',
    revealData: 'إظهار البيانات',
    hideData: 'إخفاء البيانات',
    copied: 'تم النسخ بنجاح!',
    requestViaWa: 'اطلب البيانات عبر واتساب',
    paymentNotice:
      'بعد التحويل، احتفظ بصورة الإشعار وأرسلها مباشرة على واتساب 774769411 ليتم تنفيذ طلبك فوراً.',
    paymentPlaceholderWarn:
      'تنبيه للمالك: هذه أرقام تجريبية مؤقتة للعرض. عدّلها من ملف src/data/config.ts قبل النشر.',

    faqEyebrow: 'إجابات سريعة',
    faqTitle: 'الأسئلة الشائعة',

    contactTitle: 'جاهز للطلب أو عندك استفسار؟',
    contactDesc: 'فريق متجر الطيب ستور في ذمار جاهز لمساعدتك واختيار الأنسب لميزانيتك.',
    contactWa: 'تواصل عبر واتساب',
    contactInsta: 'تابعنا على إنستغرام',

    footerNote: 'جميع الحقوق محفوظة',
    footerTag: 'ذمار، اليمن · تصميم وتنفيذ رقمي متكامل',

    modalCompareTitle: 'مقارنة الباقات جنباً إلى جنب',
    modalProductPage: 'صفحة الخدمة المستقلة',
    modalShare: 'مشاركة',
    modalCopyLink: 'نسخ الرابط',
    modalQr: 'رمز QR',
    modalAddToCart: 'أضف للسلة',
    modalInquireWa: 'اطلب الباقة عبر واتساب',
    modalDuration: 'المدة',
    modalWarranty: 'الضمان',
    modalAccountType: 'نوع الحساب / التنفيذ',
    modalDelivery: 'سرعة التسليم',
    modalPrice: 'السعر',
    modalFeatures: 'أبرز المزايا',

    cartTitle: 'سلة الطلبات',
    cartEmpty: 'سلتك فارغة حالياً — أضف أي باقة لتجهيز ملخص طلبك على واتساب.',
    cartTotal: 'الإجمالي التقديري',
    cartPaymentSelect: 'طريقة الدفع المفضّلة',
    cartSendWa: 'إرسال الطلب عبر واتساب',
    cartClear: 'تفريغ السلة',
    cartNote: 'لا يتم الدفع عبر الموقع — نرسل لك ملخصاً جاهزاً للواتساب لتأكيد التوفر أولاً.',

    assistantTitle: 'مساعد الطيب الذكي',
    assistantSub: 'مجاني 100% · اقتراحات فورية حسب ميزانيتك',
    assistantPlaceholder: 'مثلاً: أريد شدات ببجي أو أداة تصميم بـ 5 دولار...',
    assistantSend: 'إرسال',
    assistantReset: 'محادثة جديدة',
    assistantWelcome:
      'أهلاً بك في متجر الطيب ستور! اكتب ما تحتاجه أو ميزانيتك (مثلاً: تصميم بـ 5 دولار، شحن ببجي، شات جي بي تي، متابعين انستقرام، صيانة هاتف) وسأرشّح لك أفضل الباقات فوراً.',

    dockHome: 'الرئيسية',
    dockCatalog: 'الكتالوج',
    dockCart: 'السلة',
    dockPay: 'الدفع',
    dockAssistant: 'المساعد',
  },
  en: {
    navProducts: 'Services',
    navCategories: 'Categories',
    navGuide: 'How to Order',
    navPayments: 'Payments',
    navPolicy: 'Warranty',
    navContact: 'Contact',
    cart: 'Cart',
    favorites: 'Favorites',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    menu: 'Menu',
    close: 'Close',

    heroBadge: 'Live Support · Dhamar, Yemen',
    heroTitleTop: 'AL-TAIB STORE',
    heroTitleHighlight: 'Your Smart Hub',
    heroTitleEnd: 'for Digital Services & AI Tools',
    heroSub:
      'AI subscriptions, design & video editing, smartphone programming & maintenance, social media growth, gaming top-ups, and virtual cards — backed by clear warranty and local Yemeni payments via WhatsApp.',
    heroCtaPrimary: 'Explore Catalog',
    heroCtaSecondary: 'Order on WhatsApp',
    heroCtaGuide: 'How to Order?',
    heroSearchPlaceholder: 'Search services: ChatGPT, PUBG UC, Canva, iPhone...',
    heroDeckLabel: 'Interactive Service Hub',
    heroStatServices: 'Digital Services',
    heroStatPackages: 'Packages',
    heroStatCategories: 'Categories',
    heroStatDelivery: 'Fast Support',
    deckCard1Title: 'AI Tools',
    deckCard2Title: 'Gaming Top-Ups',
    deckCard3Title: 'Social Media',
    deckCard4Title: 'Dev & Phones',

    currencyLabel: 'Display Currency',
    currOriginal: 'Original',
    currUsd: 'USD $',
    currNorth: 'North · Sanaa',
    currSouth: 'South · Aden',
    ratesNote: 'Conversion rates are approximate for display only; final prices are confirmed on WhatsApp.',

    searchPlaceholder: 'Search by name or need (e.g., editing, PUBG, followers)...',
    allCategories: 'All Categories',
    specialtyLabel: 'Specialty',
    budgetLabel: 'Max Budget ($)',
    budgetPlaceholder: 'No limit',
    filterBtn: 'Advanced Filters',
    resetFilters: 'Reset',
    durationLabel: 'Duration',
    warrantyLabel: 'Warranty',
    sortLabel: 'Sort by',
    sortFeatured: 'Most Popular',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    allOption: 'All',
    durMonthly: 'Monthly',
    durQuarterly: '3 Months',
    durAnnual: 'Annual',
    durInstant: 'Instant',
    durLifetime: 'One-time / Lifetime',
    warFull: 'Full Period Warranty',
    warPartial: 'Partial / Activation',

    categoriesEyebrow: 'Browse by domain',
    categoriesTitle: 'Core Categories',
    categoriesSub: '7 integrated categories covering AI, creative, tech, social, gaming, and digital cards.',
    picksEyebrow: 'Top requested',
    picksTitle: 'AL-TAIB Picks',
    viewAll: 'View All',

    catalogTitle: 'All Digital Services',
    noResultsTitle: 'No matching services found',
    noResultsDesc: 'Try different keywords, reset filters, or ask the smart assistant.',
    askAssistant: 'Ask Smart Assistant',
    packagesCount: 'packages',
    singlePackage: '1 package',
    viewDetails: 'View Packages & Details',
    quickAdd: 'Add',

    whyEyebrow: 'Why choose us?',
    whyTitle: 'Clear, fast, trustworthy ordering',
    benefit1Title: 'Side-by-Side Comparison',
    benefit1Desc: 'Compare prices, durations, account types, and warranty before ordering.',
    benefit2Title: 'Local Yemeni Payments',
    benefit2Desc: 'Jeeb, Jawali, One Cash, Flousak, Al-Kuraimi (YER/SAR/Hasib), and Binance USDT.',
    benefit3Title: 'Direct WhatsApp Fulfillment',
    benefit3Desc: 'Instant human support — no forced account signup or checkout fees.',
    benefit4Title: 'Tech & Phone Expertise',
    benefit4Desc: 'Beyond subscriptions: smartphone programming, unlocking, and maintenance.',
    browsingStatsTitle: 'My Browsing Stats (local on your device)',
    browsingStatsEmpty: 'Open any service card to track your most viewed items here.',
    browsingStatsClear: 'Clear stats',
    totalViewsLabel: 'Total Views',

    paymentsEyebrow: 'Flexible & local',
    paymentsTitle: 'Available Payment Methods',
    paymentsSub: 'Always confirm availability and final price on WhatsApp before transferring.',
    copyNumber: 'Copy Number',
    copyAll: 'Copy All',
    revealData: 'Reveal Details',
    hideData: 'Hide Details',
    copied: 'Copied!',
    requestViaWa: 'Request via WhatsApp',
    paymentNotice:
      'After transferring, send the receipt screenshot to WhatsApp 774769411 for immediate fulfillment.',
    paymentPlaceholderWarn:
      'Owner note: Placeholder numbers are shown for demo. Edit src/data/config.ts before launch.',

    faqEyebrow: 'Quick answers',
    faqTitle: 'Frequently Asked Questions',

    contactTitle: 'Ready to order or have a question?',
    contactDesc: 'The AL-TAIB STORE team in Dhamar is ready to help pick the best plan for your budget.',
    contactWa: 'Chat on WhatsApp',
    contactInsta: 'Follow on Instagram',

    footerNote: 'All rights reserved',
    footerTag: 'Dhamar, Yemen · Digital Services Hub',

    modalCompareTitle: 'Side-by-Side Package Comparison',
    modalProductPage: 'Standalone Page',
    modalShare: 'Share',
    modalCopyLink: 'Copy Link',
    modalQr: 'QR Code',
    modalAddToCart: 'Add to Cart',
    modalInquireWa: 'Order via WhatsApp',
    modalDuration: 'Duration',
    modalWarranty: 'Warranty',
    modalAccountType: 'Account / Type',
    modalDelivery: 'Delivery Speed',
    modalPrice: 'Price',
    modalFeatures: 'Key Features',

    cartTitle: 'Order Cart',
    cartEmpty: 'Your cart is empty — add packages to build a ready WhatsApp order summary.',
    cartTotal: 'Estimated Total',
    cartPaymentSelect: 'Preferred Payment Method',
    cartSendWa: 'Send Order on WhatsApp',
    cartClear: 'Clear Cart',
    cartNote: 'No online payment is charged — we prepare a clean WhatsApp message to confirm first.',

    assistantTitle: 'AL-TAIB Smart Assistant',
    assistantSub: '100% Free · Instant local recommendations',
    assistantPlaceholder: 'e.g. PUBG UC, design tool under $5, ChatGPT...',
    assistantSend: 'Send',
    assistantReset: 'New Chat',
    assistantWelcome:
      'Welcome to AL-TAIB STORE! Tell me what you need or your budget (e.g., design under $5, PUBG UC, ChatGPT, Instagram followers, phone repair) and I will suggest the best matching packages.',

    dockHome: 'Home',
    dockCatalog: 'Catalog',
    dockCart: 'Cart',
    dockPay: 'Pay',
    dockAssistant: 'Assistant',
  },
} as const;

export const FAQS: { q: Record<Locale, string>; a: Record<Locale, string> }[] = [
  {
    q: {
      ar: 'كيف أطلب وأتأكد من السعر والتوفر قبل الدفع؟',
      en: 'How do I order and confirm availability before paying?',
    },
    a: {
      ar: 'اختر الخدمة والباقة وأضفها للسلة أو اضغط «اطلب عبر واتساب» مباشرة. سيُرسل لك ملخص جاهز لتأكيد السعر النهائي والتوفر قبل إجراء أي تحويل.',
      en: 'Pick a service and package, add it to the cart or tap "Order on WhatsApp". A pre-filled message is sent to confirm final price and availability before transferring.',
    },
  },
  {
    q: {
      ar: 'هل أسعار التحويل بين الدولار والريال اليمني ثابتة؟',
      en: 'Are currency conversions fixed?',
    },
    a: {
      ar: 'الأرقام المحوّلة (شمال صنعاء / جنوب عدن / دولار) هي أسعار تقريبية لتسهيل المقارنة فقط. يتم تثبيت السعر النهائي لحظة الطلب عبر واتساب.',
      en: 'Converted prices (USD / North YER / South YER) are approximate for easy comparison. Final rates are confirmed on WhatsApp at order time.',
    },
  },
  {
    q: {
      ar: 'ماذا أفعل بعد إرسال الحوالة؟',
      en: 'What should I do after transferring?',
    },
    a: {
      ar: 'أرسل صورة إشعار التحويل عبر واتساب مع اسم الخدمة والباقة، وسيتم التفعيل أو الشحن مباشرة حسب نوع الخدمة.',
      en: 'Send the transfer receipt screenshot on WhatsApp along with the chosen package for fast activation or delivery.',
    },
  },
  {
    q: {
      ar: 'هل الضمان يشمل جميع الباقات بنفس الشروط؟',
      en: 'Is warranty the same for every package?',
    },
    a: {
      ar: 'لا — لكل باقة مدة ضمان ونوع حساب خاص بها موضّح داخل تفاصيل الخدمة وجدول المقارنة، كما يمكنك مراجعة صفحة سياسة الضمان والاسترجاع كاملة.',
      en: 'No — each package specifies its own warranty and account type inside the details and comparison table. Check our Warranty Policy page for full terms.',
    },
  },
  {
    q: {
      ar: 'هل تقدّمون خدمات برمجة وصيانة الهواتف فعلياً؟',
      en: 'Do you actually provide smartphone programming and maintenance?',
    },
    a: {
      ar: 'نعم! نقدم في متجر الطيب ستور (ذمار، اليمن) خدمات السوفت وير، فك الشفرات الرسمية، الصيانة عن بُعد والحضورية، وحلول الحسابات.',
      en: 'Yes! AL-TAIB STORE in Dhamar, Yemen offers software flashing, official unlocks, remote & on-site maintenance, and account solutions.',
    },
  },
];

export const ORDER_GUIDE_STEPS: {
  num: string;
  title: Record<Locale, string>;
  desc: Record<Locale, string>;
  tip: Record<Locale, string>;
  durationSec: string;
}[] = [
  {
    num: '01',
    title: { ar: 'تصفّح وابحث أو اسأل المساعد الذكي', en: 'Browse, Filter, or Ask the Assistant' },
    desc: {
      ar: 'استخدم شريط البحث المباشر أو اختر القسم أو التخصص وحدّد ميزانيتك، أو افتح «مساعد الطيب الذكي» ليقترح عليك الباقات الأنسب لك فوراً.',
      en: 'Use instant search, filter by category/specialty/budget, or open the smart assistant for quick tailored picks.',
    },
    tip: { ar: 'يمكنك التبديل بين الدولار وريال شمال وريال جنوب بنقرة واحدة.', en: 'Switch between USD, North YER, and South YER with one click.' },
    durationSec: '00:00',
  },
  {
    num: '02',
    title: { ar: 'قارن الباقات بدقة', en: 'Compare Packages Side by Side' },
    desc: {
      ar: 'افتح أي خدمة لتظهر لك جميع الباقات مع جدول مقارنة يوضّح السعر، المدة، نوع الحساب (شخصي أم مشترك)، والضمان وسرعة التسليم.',
      en: 'Open any service to inspect packages and compare price, duration, account type, warranty, and delivery speed.',
    },
    tip: { ar: 'احفظ خدماتك المهمة في المفضلة للرجوع لها لاحقاً.', en: 'Bookmark favorites to revisit easily later.' },
    durationSec: '00:25',
  },
  {
    num: '03',
    title: { ar: 'أضف للسلة وجهّز ملخص الطلب', en: 'Add to Cart & Build Summary' },
    desc: {
      ar: 'أضف باقة واحدة أو عدة باقات إلى السلة، واختر وسيلة الدفع المفضّلة لديك (جيب، جوالي، فلوسك، ون كاش، الكريمي، أو USDT).',
      en: 'Add one or multiple packages to the cart and pick your preferred local payment method.',
    },
    tip: { ar: 'السلة تُحفظ تلقائياً على جهازك حتى لو أغلقت المتصفح.', en: 'Your cart is saved locally even if you close the tab.' },
    durationSec: '00:50',
  },
  {
    num: '04',
    title: { ar: 'تأكيد التوفر والدفع وإرسال الإشعار', en: 'Confirm Availability & Send Receipt' },
    desc: {
      ar: 'اضغط «إرسال الطلب عبر واتساب» لتأكيد التوفر والسعر النهائي، ثم قم بالتحويل وأرسل صورة الإشعار لاستلام خدمتك فوراً.',
      en: 'Tap "Send Order on WhatsApp" to confirm availability first, then transfer and share the receipt for fast fulfillment.',
    },
    tip: { ar: 'رقم الواتساب الرسمي الوحيد: 774769411', en: 'Official WhatsApp number: 774769411' },
    durationSec: '01:15',
  },
];

export const POLICY_SECTIONS: {
  num: string;
  title: Record<Locale, string>;
  body: Record<Locale, string[]>;
}[] = [
  {
    num: '01',
    title: { ar: 'نطاق الضمان ومدّته', en: 'Warranty Coverage & Duration' },
    body: {
      ar: [
        'تُحدّد مدة الضمان لكل باقة بشكل واضح داخل صفحة الخدمة وجدول المقارنة قبل الطلب.',
        'يشمل الضمان تعويض أو إصلاح الاشتراك طوال مدة الضمان المعلنة بشرط عدم مخالفة تعليمات الاستخدام المرسلة عند التسليم.',
        'تختلف شروط الضمان بين الحسابات الشخصية الخاصة والحسابات المشتركة والتفعيلات المباشرة.',
      ],
      en: [
        'Warranty length is explicitly listed per package inside the service modal and comparison table.',
        'Coverage includes fixing or replacing the subscription during the stated warranty window, provided usage rules are followed.',
        'Terms differ between private personal accounts, shared slots, and direct activations.',
      ],
    },
  },
  {
    num: '02',
    title: { ar: 'الإصلاح أو الاستبدال', en: 'Repair or Replacement' },
    body: {
      ar: [
        'في حال حدوث خلل تقني من جهة الحساب أو التفعيل خلال فترة الضمان، يعمل فريقنا على إصلاح المشكلة خلال وقت قصير أو استبدال الحساب بحساب مكافئ.',
        'قد يتطلب الفحص إرسال لقطة شاشة للخطأ وتفاصيل الباقة عبر واتساب.',
      ],
      en: [
        'If a technical issue occurs within the warranty window, we prioritize repairing it or providing an equivalent replacement.',
        'Please send a clear screenshot of the error and your order details via WhatsApp for quick verification.',
      ],
    },
  },
  {
    num: '03',
    title: { ar: 'شحن الألعاب وخدمات السوشيال ميديا', en: 'Gaming Top-Ups & Social Services' },
    body: {
      ar: [
        'عمليات شحن الألعاب (مثل ببجي وفري فاير) والبطاقات الرقمية تُنفّذ مباشرة ولا يمكن استرجاعها بعد التنفيذ — لذا تأكّد من صحة معرّف اللاعب (ID) قبل الإرسال.',
        'في خدمات السوشيال ميديا، يُشترط أن يكون الحساب عاماً (Public) طوال مدة التنفيذ، وتُوضّح شروط التعويض إن وُجدت داخل وصف الباقة.',
      ],
      en: [
        'Direct gaming top-ups (e.g., PUBG, Free Fire) and redeemed gift cards are non-refundable once delivered — always double-check your Player ID.',
        'For social media orders, keep the target account public during fulfillment; refill/warranty rules are noted per package.',
      ],
    },
  },
  {
    num: '04',
    title: { ar: 'برمجة وصيانة الهواتف والبطاقات الافتراضية', en: 'Phone Programming & Virtual Cards' },
    body: {
      ar: [
        'يُفحص نوع الجهاز وإصدار النظام بدقة قبل بدء أي عملية سوفت وير أو فتح شفرة رسمية لتوضيح إمكانية التنفيذ والتكلفة والمدة.',
        'البطاقات الافتراضية تُصدر وتُسلّم وفق قواعد الأمان والمنصة المزوّدة، ويُمنع استخدامها في أي أنشطة مخالفة.',
      ],
      en: [
        'Device model and firmware version are verified prior to any software or official unlock task to confirm feasibility, price, and ETA.',
        'Virtual cards are delivered under provider security rules and may not be used for prohibited transactions.',
      ],
    },
  },
  {
    num: '05',
    title: { ar: 'التواصل والاسترداد عند تعذّر التنفيذ', en: 'Refunds & Support Contact' },
    body: {
      ar: [
        'إذا تعذّر تنفيذ أي طلب بعد التحويل لسبب من جهة المتجر أو نفاد الكمية، يتم إعادة المبلغ كاملاً أو استبداله بخدمة أخرى حسب رغبة العميل.',
        'لجميع الاستفسارات أو البلاغات تواصل معنا مباشرة عبر واتساب على الرقم 774769411.',
      ],
      en: [
        'If an order cannot be fulfilled after payment due to stock or store-side constraints, a full refund or alternative service is offered.',
        'For any inquiry or support request, reach us directly on WhatsApp: 774769411.',
      ],
    },
  },
];
