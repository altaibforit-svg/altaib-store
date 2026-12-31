export type Locale = 'ar' | 'en';
export type ThemeMode = 'dark' | 'light';
export type CurrencyMode = 'original' | 'usd' | 'yer_north' | 'yer_south';
export type BaseCurrency = 'USD' | 'YER_NORTH';

export type SpecialtyId =
  | 'all'
  | 'students'
  | 'developers'
  | 'designers'
  | 'creators'
  | 'gamers'
  | 'business';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface Category {
  id: string;
  name: LocalizedText;
  shortDesc: LocalizedText;
  accent: string;
  glow: string;
  iconName: string;
  featuredSpan?: boolean;
}

export interface PackageOption {
  id: string;
  code: string;
  name: LocalizedText;
  price: number;
  baseCurrency: BaseCurrency;
  duration: LocalizedText;
  durationKey: 'monthly' | 'quarterly' | 'biannual' | 'annual' | 'lifetime' | 'instant' | 'custom';
  warranty: LocalizedText;
  warrantyKey: 'full' | 'partial' | 'none';
  accountType: LocalizedText;
  delivery: LocalizedText;
  badge?: LocalizedText;
  features: { ar: string[]; en: string[] };
  popular?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  categoryId: string;
  specialties: Exclude<SpecialtyId, 'all'>[];
  brandKey: string;
  brandColor: string;
  brandSecondary?: string;
  featured?: boolean;
  trending?: boolean;
  keywords: string[];
  packages: PackageOption[];
}

export interface PaymentMethod {
  id: string;
  name: LocalizedText;
  shortLabel: string;
  currency: LocalizedText;
  accent: string;
  accountName: LocalizedText;
  accountNumber: string;
  isOnRequest?: boolean;
  note: LocalizedText;
  isPlaceholder?: boolean;
}

export interface CartItem {
  productId: string;
  productSlug: string;
  packageId: string;
  quantity: number;
}

export interface ViewStats {
  totalViews: number;
  products: Record<string, number>;
}
