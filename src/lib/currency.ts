import { STORE_CONFIG } from '@/data/config';
import { BaseCurrency, CurrencyMode, Locale, PackageOption, Product } from '@/data/types';

export function convertToUsd(amount: number, base: BaseCurrency): number {
  if (base === 'USD') return amount;
  return amount / STORE_CONFIG.rates.usdToYerNorth;
}

export function convertPrice(
  amount: number,
  base: BaseCurrency,
  mode: CurrencyMode
): { value: number; unit: string; approx: boolean } {
  const { usdToYerNorth, usdToYerSouth } = STORE_CONFIG.rates;

  if (mode === 'original') {
    return {
      value: amount,
      unit: base === 'USD' ? 'USD' : 'ر.ي شمال',
      approx: false,
    };
  }

  const usd = convertToUsd(amount, base);

  if (mode === 'usd') {
    return {
      value: usd,
      unit: 'USD',
      approx: base !== 'USD',
    };
  }

  if (mode === 'yer_north') {
    return {
      value: Math.round(base === 'YER_NORTH' ? amount : usd * usdToYerNorth),
      unit: 'ر.ي شمال',
      approx: base !== 'YER_NORTH',
    };
  }

  return {
    value: Math.round(usd * usdToYerSouth),
    unit: 'ر.ي جنوب',
    approx: true,
  };
}

export function formatMoney(
  amount: number,
  base: BaseCurrency,
  mode: CurrencyMode,
  locale: Locale
): string {
  if (amount <= 0) return locale === 'ar' ? 'مجاني' : 'Free';
  const conv = convertPrice(amount, base, mode);
  const unit =
    conv.unit === 'USD'
      ? '$'
      : conv.unit === 'ر.ي شمال'
        ? locale === 'ar'
          ? 'ر.ي شمال'
          : 'YER (N)'
        : locale === 'ar'
          ? 'ر.ي جنوب'
          : 'YER (S)';

  const formattedNumber =
    conv.unit === 'USD'
      ? conv.value.toFixed(conv.value % 1 === 0 ? 0 : 2)
      : Math.round(conv.value).toLocaleString('en-US');

  const prefix = conv.approx ? '≈ ' : '';
  if (conv.unit === 'USD') {
    return `${prefix}$${formattedNumber}`;
  }
  return `${prefix}${formattedNumber} ${unit}`;
}

export function getPriceRangeParts(
  product: Product,
  mode: CurrencyMode,
  locale: Locale
): { min: string; max?: string } {
  if (!product.packages.length) {
    return { min: locale === 'ar' ? 'عند الاستفسار' : 'Ask price' };
  }
  const sorted = [...product.packages].sort(
    (a, b) => convertToUsd(a.price, a.baseCurrency) - convertToUsd(b.price, b.baseCurrency)
  );
  const min = sorted[0];
  const max = sorted[sorted.length - 1];
  const minStr = formatMoney(min.price, min.baseCurrency, mode, locale);
  if (
    sorted.length === 1 ||
    Math.abs(convertToUsd(min.price, min.baseCurrency) - convertToUsd(max.price, max.baseCurrency)) < 0.01
  ) {
    return { min: minStr };
  }
  return {
    min: minStr,
    max: formatMoney(max.price, max.baseCurrency, mode, locale),
  };
}

export function getPriceRange(
  product: Product,
  mode: CurrencyMode,
  locale: Locale
): string {
  const parts = getPriceRangeParts(product, mode, locale);
  return parts.max ? `${parts.min} — ${parts.max}` : parts.min;
}

export function getPackageUsd(pkg: PackageOption): number {
  return convertToUsd(pkg.price, pkg.baseCurrency);
}

export function maskAccountNumber(num: string): string {
  if (num === 'ON-REQUEST') return '•••• ••••';
  if (num.length <= 4) return '••••';
  return `${'•'.repeat(Math.max(4, num.length - 3))}${num.slice(-3)}`;
}

export function buildSingleOrderMessage(
  product: Product,
  pkg: PackageOption,
  mode: CurrencyMode,
  locale: Locale
): string {
  const priceStr = formatMoney(pkg.price, pkg.baseCurrency, mode, locale);
  if (locale === 'en') {
    return [
      `Hello ${STORE_CONFIG.brandEn}, I'd like to inquire about:`,
      `• Service: ${product.name.en}`,
      `• Package: ${pkg.name.en} (${pkg.code})`,
      `• Price: ${priceStr}`,
      `• Duration: ${pkg.duration.en}`,
      `• Warranty: ${pkg.warranty.en}`,
      `Please confirm availability and payment details.`,
    ].join('\n');
  }
  return [
    `مرحباً ${STORE_CONFIG.brandAr}، أود الاستفسار عن توفر الباقة التالية:`,
    `• الخدمة: ${product.name.ar}`,
    `• الباقة: ${pkg.name.ar} (${pkg.code})`,
    `• السعر المعروض: ${priceStr}`,
    `• المدة: ${pkg.duration.ar}`,
    `• الضمان: ${pkg.warranty.ar}`,
    `فضلاً تأكيد السعر والتوفر وبيانات الدفع.`,
  ].join('\n');
}

export function buildCartOrderMessage(
  items: { product: Product; pkg: PackageOption; quantity: number }[],
  paymentLabel: string,
  mode: CurrencyMode,
  locale: Locale
): string {
  const totalUsd = items.reduce(
    (sum, item) => sum + getPackageUsd(item.pkg) * item.quantity,
    0
  );
  const totalStr = formatMoney(totalUsd, 'USD', mode === 'original' ? 'usd' : mode, locale);
  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name[locale]} — ${item.pkg.name[locale]} ×${item.quantity} (${formatMoney(
        item.pkg.price * item.quantity,
        item.pkg.baseCurrency,
        mode,
        locale
      )})`
  );

  if (locale === 'en') {
    return [
      `Hello ${STORE_CONFIG.brandEn}, here is my order summary:`,
      ...lines,
      `──────────────`,
      `Estimated Total: ${totalStr}`,
      `Preferred Payment: ${paymentLabel}`,
      `Please confirm availability before I transfer.`,
    ].join('\n');
  }
  return [
    `مرحباً ${STORE_CONFIG.brandAr}، هذا ملخص طلبي:`,
    ...lines,
    `──────────────`,
    `الإجمالي التقديري: ${totalStr}`,
    `طريقة الدفع المفضّلة: ${paymentLabel}`,
    `فضلاً تأكيد السعر والتوفر قبل التحويل.`,
  ].join('\n');
}
