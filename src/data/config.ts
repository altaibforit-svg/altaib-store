import { PaymentMethod } from './types';

export const STORE_CONFIG = {
  brandAr: 'متجر الطيب ستور',
  brandEn: 'AL-TAIB STORE',
  taglineAr: 'منصتك الذكية للخدمات الرقمية والاشتراكات',
  taglineEn: 'Smart Hub for Digital Services & Subscriptions',
  locationAr: 'ذمار، اليمن',
  locationEn: 'Dhamar, Yemen',
  whatsappDisplay: '774769411',
  whatsappIntl: '967774769411',
  instagramPrimary: 'bn_altaib',
  instagramSecondary: 'tib.str',
  siteUrlPlaceholder: 'https://altaib-store.vercel.app',
  year: 2026,
  /**
   * أسعار الصرف التقريبية للعرض فقط (يمكنك تعديلها من هنا بسهولة).
   * Prices are converted client-side for free without any paid API.
   */
  rates: {
    usdToYerNorth: 535,   // صنعاء - شمال
    usdToYerSouth: 2050,  // عدن - جنوب
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_CONFIG.whatsappIntl}?text=${encodeURIComponent(message)}`;
}

/**
 * بيانات طرق الدفع الرسمية لمتجر الطيب ستور.
 */
export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'jeeb',
    name: { ar: 'محفظة جيب', en: 'Jeeb Wallet' },
    shortLabel: 'JB',
    currency: { ar: 'ريال يمني', en: 'YER' },
    accent: '#FF4658',
    accountName: { ar: 'أحمد مطهر عبدالله الطيب', en: 'Ahmed Mutaher Abdullah Al-Taib' },
    accountNumber: '774769411',
    note: {
      ar: 'تحويل فوري عبر محفظة جيب. تأكّد من التوفر والسعر عبر واتساب قبل التحويل ثم أرسل صورة الإشعار.',
      en: 'Instant transfer via Jeeb. Confirm availability and price on WhatsApp first, then share the receipt.',
    },
  },
  {
    id: 'jawali',
    name: { ar: 'محفظة جوالي', en: 'Jawali Wallet' },
    shortLabel: 'JW',
    currency: { ar: 'ريال يمني', en: 'YER' },
    accent: '#FFB020',
    accountName: { ar: 'أحمد مطهر عبدالله الطيب', en: 'Ahmed Mutaher Abdullah Al-Taib' },
    accountNumber: '774769411',
    note: {
      ar: 'تحويل مباشر عبر محفظة جوالي. أرسل صورة إشعار التحويل على واتساب لتنفيذ طلبك فوراً.',
      en: 'Direct transfer via Jawali. Send the transfer receipt screenshot on WhatsApp for fast fulfillment.',
    },
  },
  {
    id: 'onecash',
    name: { ar: 'ون كاش', en: 'One Cash' },
    shortLabel: '1C',
    currency: { ar: 'ريال يمني', en: 'YER' },
    accent: '#FF7A20',
    accountName: { ar: 'أحمد مطهر عبدالله الطيب', en: 'Ahmed Mutaher Abdullah Al-Taib' },
    accountNumber: '774769411',
    note: {
      ar: 'تحويل مباشر عبر تطبيق ون كاش. تأكّد من التوفر عبر واتساب وأرسل الإشعار بعد التحويل.',
      en: 'Direct transfer via One Cash. Confirm availability on WhatsApp and share your receipt.',
    },
  },
  {
    id: 'flousak',
    name: { ar: 'محفظة فلوسك', en: 'Flousak Wallet' },
    shortLabel: 'FL',
    currency: { ar: 'ريال يمني', en: 'YER' },
    accent: '#00C2FF',
    accountName: { ar: 'أحمد مطهر عبدالله الطيب', en: 'Ahmed Mutaher Abdullah Al-Taib' },
    accountNumber: '774769411',
    note: {
      ar: 'تحويل فوري عبر محفظة فلوسك. أرسل صورة الإشعار عبر واتساب لتأكيد وتنفيذ طلبك.',
      en: 'Instant transfer via Flousak. Send the receipt screenshot via WhatsApp to fulfill your order.',
    },
  },
  {
    id: 'kuraimi-yer',
    name: { ar: 'الكريمي · يمني', en: 'Al-Kuraimi · YER' },
    shortLabel: 'KY',
    currency: { ar: 'ريال يمني', en: 'YER' },
    accent: '#9671F6',
    accountName: { ar: 'أحمد مطهر عبدالله الطيب', en: 'Ahmed Mutaher Abdullah Al-Taib' },
    accountNumber: '3038612513',
    note: {
      ar: 'حساب بنك الكريمي بالريال اليمني. تأكّد من الاسم والرقم قبل التحويل وأرسل الإشعار عبر واتساب.',
      en: 'Al-Kuraimi Bank YER account. Verify name and number before transferring and share the receipt.',
    },
  },
  {
    id: 'kuraimi-sar',
    name: { ar: 'الكريمي · سعودي', en: 'Al-Kuraimi · SAR' },
    shortLabel: 'KS',
    currency: { ar: 'ريال سعودي', en: 'SAR' },
    accent: '#7BEFFF',
    accountName: { ar: 'أحمد مطهر عبدالله الطيب', en: 'Ahmed Mutaher Abdullah Al-Taib' },
    accountNumber: '3160234414',
    note: {
      ar: 'حساب بنك الكريمي بالريال السعودي. أرسل صورة إشعار التحويل على واتساب بعد الإرسال.',
      en: 'Al-Kuraimi Bank SAR account. Send the transfer receipt screenshot on WhatsApp after sending.',
    },
  },
  {
    id: 'kuraimi-haseb',
    name: { ar: 'خدمة حاسب · الكريمي', en: 'Al-Kuraimi Hasib' },
    shortLabel: 'HB',
    currency: { ar: 'رقم نقطة حاسب', en: 'Hasib ID' },
    accent: '#38BDF8',
    accountName: { ar: 'الطيب للبرمجيات', en: 'Al-Taib for Software' },
    accountNumber: '1666404',
    note: {
      ar: 'دفع سريع عبر خدمة حاسب الكريمي باسم «الطيب للبرمجيات». أرسل صورة الإشعار عبر واتساب للتنفيذ الفوري.',
      en: 'Fast payment via Al-Kuraimi Hasib under "Al-Taib for Software". Share your receipt on WhatsApp.',
    },
  },
  {
    id: 'usdt',
    name: { ar: 'USDT · Binance Pay', en: 'USDT · Binance Pay' },
    shortLabel: '₿',
    currency: { ar: 'Binance Pay ID', en: 'Binance Pay ID' },
    accent: '#26A17B',
    accountName: { ar: 'Binance Pay ID (متجر الطيب ستور)', en: 'Binance Pay ID (AL-TAIB STORE)' },
    accountNumber: '1232072282',
    isOnRequest: false,
    note: {
      ar: 'تحويل مباشر بدون رسوم عبر Binance Pay باستخدام المعرّف (ID: 1232072282). أرسل لقطة الإشعار عبر واتساب.',
      en: 'Instant zero-fee transfer via Binance Pay ID (1232072282). Send your confirmation screenshot on WhatsApp.',
    },
  },
];
