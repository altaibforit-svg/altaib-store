'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProductBySlug, PRODUCTS } from '@/data/catalog';
import { CartItem, CurrencyMode, Locale, Product, ThemeMode, ViewStats } from '@/data/types';

interface StoreContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  toggleLocale: () => void;
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  toggleTheme: () => void;
  currency: CurrencyMode;
  setCurrency: (c: CurrencyMode) => void;
  cart: CartItem[];
  cartCount: number;
  addToCart: (product: Product, packageId: string) => void;
  removeFromCart: (productId: string, packageId: string) => void;
  updateQty: (productId: string, packageId: string, delta: number) => void;
  clearCart: () => void;
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  viewStats: ViewStats;
  recordProductView: (productId: string) => void;
  clearViewStats: () => void;

  activeProductSlug: string | null;
  activeProduct: Product | null;
  openProductModal: (slug: string) => void;
  closeProductModal: () => void;

  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;

  isPaymentOpen: boolean;
  activePaymentId: string;
  openPaymentModal: (methodId?: string) => void;
  closePaymentModal: () => void;

  isAssistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  locale: 'altaib_locale',
  theme: 'color-scheme',
  currency: 'altaib_currency',
  cart: 'altaib_cart',
  favorites: 'altaib_favorites',
  stats: 'altaib_view_stats',
};

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('ar');
  const [theme, setThemeState] = useState<ThemeMode>('dark');
  const [currency, setCurrencyState] = useState<CurrencyMode>('original');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [viewStats, setViewStats] = useState<ViewStats>({ totalViews: 0, products: {} });
  const [hydrated, setHydrated] = useState(false);

  const [activeProductSlug, setActiveProductSlug] = useState<string | null>(null);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isPaymentOpen, setPaymentOpen] = useState(false);
  const [activePaymentId, setActivePaymentId] = useState('jeeb');
  const [isAssistantOpen, setAssistantOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Hydrate persisted state from localStorage once on mount
  useEffect(() => {
    try {
      const savedLocale = window.localStorage.getItem(STORAGE_KEYS.locale);
      if (savedLocale === 'ar' || savedLocale === 'en') setLocaleState(savedLocale);

      const savedTheme = window.localStorage.getItem(STORAGE_KEYS.theme);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setThemeState(savedTheme);
      } else if (window.matchMedia?.('(prefers-color-scheme: light)').matches) {
        setThemeState('light');
      }

      const savedCurr = window.localStorage.getItem(STORAGE_KEYS.currency) as CurrencyMode | null;
      if (savedCurr && ['original', 'usd', 'yer_north', 'yer_south'].includes(savedCurr)) {
        setCurrencyState(savedCurr);
      }

      setCart(safeReadJson<CartItem[]>(STORAGE_KEYS.cart, []));
      setFavorites(safeReadJson<string[]>(STORAGE_KEYS.favorites, []));
      setViewStats(safeReadJson<ViewStats>(STORAGE_KEYS.stats, { totalViews: 0, products: {} }));
    } catch {
      // Ignore storage access errors in private browsing
    }
    setHydrated(true);
  }, []);

  // Keep <html lang dir> and <meta name="color-scheme"> synchronized
  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(STORAGE_KEYS.locale, locale);
    } catch {}
  }, [locale, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', theme);
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {}
  }, [theme, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.currency, currency);
    } catch {}
  }, [currency, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {}
  }, [favorites, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(viewStats));
    } catch {}
  }, [viewStats, hydrated]);

  // Cross-tab theme sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.theme && (e.newValue === 'light' || e.newValue === 'dark')) {
        setThemeState(e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  }, []);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);
  const toggleLocale = useCallback(() => setLocaleState((l) => (l === 'ar' ? 'en' : 'ar')), []);
  const setTheme = useCallback((t: ThemeMode) => setThemeState(t), []);
  const toggleTheme = useCallback(() => setThemeState((t) => (t === 'dark' ? 'light' : 'dark')), []);
  const setCurrency = useCallback((c: CurrencyMode) => setCurrencyState(c), []);

  const addToCart = useCallback(
    (product: Product, packageId: string) => {
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.productId === product.id && i.packageId === packageId);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          return next;
        }
        return [...prev, { productId: product.id, productSlug: product.slug, packageId, quantity: 1 }];
      });
      showToast(
        locale === 'ar'
          ? `تمت إضافة «${product.name.ar}» إلى السلة`
          : `Added "${product.name.en}" to cart`
      );
    },
    [locale, showToast]
  );

  const removeFromCart = useCallback((productId: string, packageId: string) => {
    setCart((prev) => prev.filter((i) => !(i.productId === productId && i.packageId === packageId)));
  }, []);

  const updateQty = useCallback((productId: string, packageId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.packageId === packageId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleFavorite = useCallback(
    (productId: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(productId);
        const prod = PRODUCTS.find((p) => p.id === productId);
        showToast(
          locale === 'ar'
            ? exists
              ? `أُزيلت «${prod?.name.ar ?? ''}» من المفضلة`
              : `أُضيفت «${prod?.name.ar ?? ''}» إلى المفضلة`
            : exists
              ? 'Removed from favorites'
              : 'Saved to favorites'
        );
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [locale, showToast]
  );

  const recordProductView = useCallback((productId: string) => {
    setViewStats((prev) => ({
      totalViews: prev.totalViews + 1,
      products: { ...prev.products, [productId]: (prev.products[productId] ?? 0) + 1 },
    }));
  }, []);

  const clearViewStats = useCallback(() => setViewStats({ totalViews: 0, products: {} }), []);

  const openProductModal = useCallback(
    (slug: string) => {
      setActiveProductSlug(slug);
      const prod = getProductBySlug(slug);
      if (prod) recordProductView(prod.id);
    },
    [recordProductView]
  );

  const closeProductModal = useCallback(() => setActiveProductSlug(null), []);

  const openPaymentModal = useCallback((methodId?: string) => {
    if (methodId) setActivePaymentId(methodId);
    setPaymentOpen(true);
  }, []);

  const closePaymentModal = useCallback(() => setPaymentOpen(false), []);

  const activeProduct = useMemo(
    () => (activeProductSlug ? getProductBySlug(activeProductSlug) ?? null : null),
    [activeProductSlug]
  );

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);

  const value: StoreContextValue = {
    locale,
    setLocale,
    toggleLocale,
    theme,
    setTheme,
    toggleTheme,
    currency,
    setCurrency,
    cart,
    cartCount,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    favorites,
    toggleFavorite,
    viewStats,
    recordProductView,
    clearViewStats,
    activeProductSlug,
    activeProduct,
    openProductModal,
    closeProductModal,
    isCartOpen,
    setCartOpen,
    isPaymentOpen,
    activePaymentId,
    openPaymentModal,
    closePaymentModal,
    isAssistantOpen,
    setAssistantOpen,
    toastMessage,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
