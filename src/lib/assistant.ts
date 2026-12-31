import { PRODUCTS } from '@/data/catalog';
import { STORE_CONFIG } from '@/data/config';
import { Locale, Product } from '@/data/types';
import { getPackageUsd } from './currency';

export interface AssistantRecommendation {
  product: Product;
  bestPkgId: string;
  reason: string;
}

export interface AssistantReply {
  text: string;
  recommendations: AssistantRecommendation[];
  suggestWhatsApp?: boolean;
}

function normalizeArabic(text: string): string {
  return text
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[ًٌٍَُِّْ]/g, '')
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

function extractBudgetUsd(raw: string): number | null {
  const norm = normalizeArabic(raw);

  // Check YER north (e.g. 5000 ريال / 3000 ر.ي)
  const yerMatch = norm.match(/(\d[\d,\.]*)\s*(ريال|ر\.ي|yer|يمني)/);
  if (yerMatch) {
    const val = parseFloat(yerMatch[1].replace(/,/g, ''));
    if (!isNaN(val) && val > 0) {
      if (norm.includes('جنوب') || norm.includes('عدن')) {
        return val / STORE_CONFIG.rates.usdToYerSouth;
      }
      return val / STORE_CONFIG.rates.usdToYerNorth;
    }
  }

  // Check USD (e.g. $10, 10 دولار, 5 usd)
  const usdMatch =
    norm.match(/\$\s*(\d+(?:\.\d+)?)/) ||
    norm.match(/(\d+(?:\.\d+)?)\s*(\$|دولار|usd|dollar)/);
  if (usdMatch) {
    const val = parseFloat(usdMatch[1]);
    if (!isNaN(val) && val > 0) return val;
  }

  return null;
}

const INTENT_MAP: { categoryId?: string; specialty?: string; terms: string[] }[] = [
  {
    categoryId: 'gaming',
    terms: ['ببجي', 'pubg', 'uc', 'شدات', 'فري فاير', 'free fire', 'جواهر', 'العاب', 'game', 'gaming', 'ستيم', 'steam', 'بلايستيشن', 'psn', 'روبلوكس', 'roblox', 'فالورانت', 'valorant'],
  },
  {
    categoryId: 'social',
    terms: ['متابعين', 'followers', 'انستقرام', 'انستا', 'instagram', 'تيك توك', 'tiktok', 'مشاهدات', 'views', 'لايكات', 'likes', 'يوتيوب', 'سوشيال', 'تيليجرام', 'telegram', 'stars', 'نجوم'],
  },
  {
    categoryId: 'design',
    terms: ['تصميم', 'design', 'كانفا', 'canva', 'مونتاج', 'فيديو', 'video', 'edit', 'كاب كات', 'capcut', 'فوتوشوب', 'adobe', 'photoshop', 'فيجما', 'figma', 'ميدجورني', 'midjourney', 'ريلز'],
  },
  {
    categoryId: 'dev-phones',
    terms: ['برمجه', 'برمجة', 'code', 'coding', 'dev', 'developer', 'cursor', 'copilot', 'github', 'هاتف', 'جوال', 'صيانه', 'صيانة', 'سوفت', 'فرمته', 'frp', 'تعريب', 'فك شفره', 'ايفون', 'iphone', 'android', 'دومين', 'موقع', 'متجر'],
  },
  {
    categoryId: 'cards',
    terms: ['فيزا', 'visa', 'ماستركارد', 'mastercard', 'بطاقه', 'بطاقة', 'card', 'virtual', 'افتراضيه', 'افتراضية', 'ايتونز', 'itunes', 'apple card', 'google play'],
  },
  {
    categoryId: 'ai',
    terms: ['ذكاء', 'ai', 'شات', 'gpt', 'chatgpt', 'gemini', 'جيمناي', 'claude', 'كلود', 'grok', 'perplexity', 'بحث', 'دراسه', 'طلاب', 'study'],
  },
  {
    categoryId: 'entertainment',
    terms: ['نتفليكس', 'netflix', 'سبوتيفاي', 'spotify', 'يوتيوب', 'youtube', 'vpn', 'nord', 'حمايه', 'افلام', 'موسيقي', 'اشتراك'],
  },
];

export function askLocalAssistant(query: string, locale: Locale): AssistantReply {
  const norm = normalizeArabic(query).trim();
  if (!norm) {
    return {
      text:
        locale === 'ar'
          ? 'اكتب اسم الخدمة أو ميزانيتك (مثلاً: تصميم بـ 5 دولار، شحن ببجي، شات جي بي تي) وسأرشّح لك فوراً.'
          : 'Type a service name or budget (e.g. design under $5, PUBG UC, ChatGPT) for instant picks.',
      recommendations: [],
    };
  }

  // Payment / Contact / Location / Warranty direct intents
  if (
    norm.includes('دفع') ||
    norm.includes('تحويل') ||
    norm.includes('جيب') ||
    norm.includes('جوالي') ||
    norm.includes('الكريمي') ||
    norm.includes('حاسب') ||
    norm.includes('بينانس') ||
    norm.includes('binance') ||
    norm.includes('usdt') ||
    norm.includes('pay') ||
    norm.includes('payment')
  ) {
    return {
      text:
        locale === 'ar'
          ? `نوفر الدفع المحلي داخل اليمن عبر: جيب، جوالي، ون كاش، فلوسك (774769411 — أحمد مطهر عبدالله الطيب)، الكريمي يمني (3038612513)، الكريمي سعودي (3160234414)، خدمة حاسب الكريمي (1666404 — الطيب للبرمجيات)، وBinance Pay USDT (ID: 1232072282). تأكّد من التوفر أولاً عبر واتساب (${STORE_CONFIG.whatsappDisplay}).`
          : `We accept Jeeb, Jawali, One Cash, Flousak (774769411 — Ahmed Mutaher Abdullah Al-Taib), Al-Kuraimi YER (3038612513), SAR (3160234414), Hasib (1666404 — Al-Taib for Software), and Binance Pay USDT (ID: 1232072282). Confirm availability first on WhatsApp (${STORE_CONFIG.whatsappDisplay}).`,
      recommendations: [],
      suggestWhatsApp: true,
    };
  }

  if (
    norm.includes('موقعكم') ||
    norm.includes('عنوان') ||
    norm.includes('وين') ||
    norm.includes('تواصل') ||
    norm.includes('واتس') ||
    norm.includes('انستا') ||
    norm.includes('contact') ||
    norm.includes('where') ||
    norm.includes('location')
  ) {
    return {
      text:
        locale === 'ar'
          ? `نحن متجر الطيب ستور في ${STORE_CONFIG.locationAr}. تواصل معنا مباشرة على واتساب: ${STORE_CONFIG.whatsappDisplay} أو عبر إنستغرام: @${STORE_CONFIG.instagramPrimary} و @${STORE_CONFIG.instagramSecondary}.`
          : `AL-TAIB STORE is based in ${STORE_CONFIG.locationEn}. Reach us on WhatsApp: ${STORE_CONFIG.whatsappDisplay} or Instagram: @${STORE_CONFIG.instagramPrimary} & @${STORE_CONFIG.instagramSecondary}.`,
      recommendations: [],
      suggestWhatsApp: true,
    };
  }

  if (norm.includes('ضمان') || norm.includes('استرجاع') || norm.includes('warranty') || norm.includes('refund')) {
    return {
      text:
        locale === 'ar'
          ? 'لكل باقة مدة ضمان موضّحة داخل تفاصيل الخدمة وجدول المقارنة (ضمان كامل المدة للحسابات المستقرة، وتعويض 30 يوماً لخدمات السوشيال، وشحن رسمي فوري للألعاب). يمكنك الاطلاع على صفحة «الضمان» أعلى الموقع.'
          : 'Every package shows its exact warranty inside its modal & comparison table (full duration for subscriptions, 30-day refill for social, official credit for gaming). See the Warranty page for full terms.',
      recommendations: [],
      suggestWhatsApp: true,
    };
  }

  const budgetUsd = extractBudgetUsd(query);
  const cheapIntent =
    norm.includes('ارخص') ||
    norm.includes('رخيص') ||
    norm.includes('اقتصادي') ||
    norm.includes('توفير') ||
    norm.includes('cheap') ||
    norm.includes('budget');

  const matchedCategories = new Set<string>();
  for (const intent of INTENT_MAP) {
    if (intent.terms.some((t) => norm.includes(normalizeArabic(t)))) {
      if (intent.categoryId) matchedCategories.add(intent.categoryId);
    }
  }

  const words = norm.split(/\s+/).filter((w) => w.length >= 2);

  const scored = PRODUCTS.map((product) => {
    let score = 0;
    const haystack = normalizeArabic(
      [
        product.name.ar,
        product.name.en,
        product.subtitle.ar,
        product.subtitle.en,
        product.description.ar,
        ...product.keywords,
      ].join(' ')
    );

    for (const w of words) {
      if (haystack.includes(w)) score += 6;
    }
    if (matchedCategories.has(product.categoryId)) score += 10;
    if (product.featured) score += 1;

    // Pick best fitting package
    const sortedPkgs = [...product.packages].sort(
      (a, b) => getPackageUsd(a) - getPackageUsd(b)
    );
    let bestPkg = sortedPkgs[0];

    if (budgetUsd !== null) {
      const withinBudget = sortedPkgs.filter((p) => getPackageUsd(p) <= budgetUsd + 0.25);
      if (withinBudget.length > 0) {
        bestPkg = withinBudget[withinBudget.length - 1]; // richest within budget
        score += 5;
      } else {
        score -= 8;
      }
    } else if (!cheapIntent && sortedPkgs.some((p) => p.popular)) {
      bestPkg = sortedPkgs.find((p) => p.popular) ?? sortedPkgs[0];
    }

    return { product, bestPkg, score, minUsd: getPackageUsd(sortedPkgs[0]) };
  })
    .filter((x) => (budgetUsd !== null ? x.score >= 3 || x.minUsd <= budgetUsd + 0.25 : x.score > 1))
    .sort((a, b) => {
      if (cheapIntent && matchedCategories.size === 0) return a.minUsd - b.minUsd;
      return b.score - a.score || a.minUsd - b.minUsd;
    })
    .slice(0, 4);

  if (scored.length === 0) {
    const fallback = budgetUsd !== null
      ? PRODUCTS.filter((p) => p.packages.some((pkg) => getPackageUsd(pkg) <= budgetUsd + 0.5)).slice(0, 3)
      : PRODUCTS.filter((p) => p.trending).slice(0, 3);

    return {
      text:
        locale === 'ar'
          ? budgetUsd !== null
            ? `لم أجد مطابقة حرفية لكن هذه أقرب الباقات في حدود ميزانيتك (≈ $${budgetUsd.toFixed(2)}):`
            : 'لم أفهم الطلب تماماً، لكن إليك أكثر الخدمات طلباً لدينا أو تواصل معنا مباشرة عبر واتساب:'
          : budgetUsd !== null
            ? `Closest picks within your budget (~$${budgetUsd.toFixed(2)}):`
            : 'I could not match that exactly — here are our trending picks, or chat on WhatsApp:',
      recommendations: fallback.map((p) => ({
        product: p,
        bestPkgId: p.packages[0].id,
        reason: p.subtitle[locale],
      })),
      suggestWhatsApp: true,
    };
  }

  const intro =
    locale === 'ar'
      ? budgetUsd !== null
        ? `ممتاز! وجدت لك أفضل الخيارات المناسبة لطلبك ضمن ميزانية ≈ $${budgetUsd.toFixed(2)}:`
        : 'هذه أفضل الترشيحات المطابقة لطلبك من متجر الطيب ستور:'
      : budgetUsd !== null
        ? `Great! Here are the best matching packages within ~$${budgetUsd.toFixed(2)}:`
        : 'Here are the top matching recommendations from AL-TAIB STORE:';

  return {
    text: intro,
    recommendations: scored.map((item) => ({
      product: item.product,
      bestPkgId: item.bestPkg.id,
      reason: item.bestPkg.name[locale],
    })),
  };
}
