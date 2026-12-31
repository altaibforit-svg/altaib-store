'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  SlidersHorizontal,
  Heart,
  ShoppingBag,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Gamepad2,
  Share2,
  Cpu,
  ShieldCheck,
  CreditCard,
  BarChart3,
  ChevronDown,
  Zap,
  Layers,
  Instagram,
  Play,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  getCategoryById,
  getTotalPackagesCount,
} from '@/data/catalog';
import { PAYMENT_METHODS, STORE_CONFIG, buildWhatsAppUrl } from '@/data/config';
import { FAQS, SPECIALTIES, UI_TEXT } from '@/data/i18n';
import { Product, SpecialtyId } from '@/data/types';
import { formatMoney, getPackageUsd, getPriceRangeParts } from '@/lib/currency';
import { BrandMark, CategoryIcon } from './BrandMark';
import { useStore } from './StoreProvider';

export function HomeClient() {
  const {
    locale,
    currency,
    setCurrency,
    favorites,
    toggleFavorite,
    addToCart,
    openProductModal,
    openPaymentModal,
    setAssistantOpen,
    viewStats,
    clearViewStats,
  } = useStore();
  const t = UI_TEXT[locale];
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  // Interactive 3D tilt state for the hero Bento Command Deck
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  // Search & filter state
  const [heroQuery, setHeroQuery] = useState('');
  const [search, setSearch] = useState('');
  const [showSuggest, setShowSuggest] = useState(false);
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [specialty, setSpecialty] = useState<SpecialtyId>('all');
  const [budgetUsd, setBudgetUsd] = useState('');
  const [durationFilter, setDurationFilter] = useState('all');
  const [warrantyFilter, setWarrantyFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc'>('featured');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const totalPackages = useMemo(() => getTotalPackagesCount(), []);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -(py * 8), ry: px * 9 });
  };

  const handleCardSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const scrollToCatalog = (catId?: string) => {
    if (catId) setSelectedCat(catId);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(heroQuery);
    scrollToCatalog();
  };

  const resetFilters = () => {
    setSearch('');
    setHeroQuery('');
    setSelectedCat('all');
    setSpecialty('all');
    setBudgetUsd('');
    setDurationFilter('all');
    setWarrantyFilter('all');
    setSortBy('featured');
    setOnlyFavorites(false);
  };

  // Autocomplete suggestions
  const suggestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) => {
      const hay = `${p.name.ar} ${p.name.en} ${p.subtitle.ar} ${p.keywords.join(' ')}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 6);
  }, [search]);

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const maxUsd = parseFloat(budgetUsd);
    const hasBudget = !isNaN(maxUsd) && maxUsd > 0;

    const list = PRODUCTS.filter((p) => {
      if (onlyFavorites && !favorites.includes(p.id)) return false;
      if (selectedCat !== 'all' && p.categoryId !== selectedCat) return false;
      if (specialty !== 'all' && !p.specialties.includes(specialty)) return false;

      if (q) {
        const hay = `${p.name.ar} ${p.name.en} ${p.subtitle.ar} ${p.subtitle.en} ${p.description.ar} ${p.keywords.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (hasBudget) {
        const fits = p.packages.some((pkg) => getPackageUsd(pkg) <= maxUsd);
        if (!fits) return false;
      }

      if (durationFilter !== 'all') {
        const fits = p.packages.some((pkg) => pkg.durationKey === durationFilter);
        if (!fits) return false;
      }

      if (warrantyFilter !== 'all') {
        const fits = p.packages.some((pkg) => pkg.warrantyKey === warrantyFilter);
        if (!fits) return false;
      }

      return true;
    });

    const minUsdOf = (p: Product) =>
      Math.min(...p.packages.map((pkg) => getPackageUsd(pkg)));

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return minUsdOf(a) - minUsdOf(b);
      if (sortBy === 'price_desc') return minUsdOf(b) - minUsdOf(a);
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [search, selectedCat, specialty, budgetUsd, durationFilter, warrantyFilter, sortBy, onlyFavorites, favorites]);

  const spotlightProducts = useMemo(
    () => PRODUCTS.filter((p) => p.trending || p.featured).slice(0, 8),
    []
  );

  const topViewed = useMemo(() => {
    return Object.entries(viewStats.products)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([id, count]) => ({ product: PRODUCTS.find((p) => p.id === id), count }))
      .filter((x): x is { product: Product; count: number } => Boolean(x.product));
  }, [viewStats]);

  const heroWaUrl = buildWhatsAppUrl(
    locale === 'ar'
      ? `مرحباً ${STORE_CONFIG.brandAr}، أود الاستفسار عن الخدمات والاشتراكات المتاحة.`
      : `Hello ${STORE_CONFIG.brandEn}, I'd like to inquire about available digital services.`
  );

  return (
    <>
      {/* ═════════ 1. UNIQUE CYBER-CYAN BENTO HERO ═════════ */}
      <section className="hero-section">
        <div className="hero-mesh" aria-hidden="true" />
        <div className="hero-beam" aria-hidden="true" />

        <div className="container hero-grid">
          <div>
            <div className="live-pill">
              <span className="pulse-dot" aria-hidden="true" />
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-title-brand">
                {locale === 'ar' ? STORE_CONFIG.brandAr : STORE_CONFIG.brandEn}
              </span>
              <span className="gradient-text">{t.heroTitleHighlight}</span>{' '}
              <span>{t.heroTitleEnd}</span>
            </h1>

            <p className="hero-subtitle">{t.heroSub}</p>

            {/* Instant Hero Search */}
            <form className="hero-search-form" onSubmit={handleHeroSearch}>
              <Search size={18} color="var(--cyan-bright)" />
              <input
                type="search"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder={t.heroSearchPlaceholder}
                aria-label={t.heroSearchPlaceholder}
              />
              <button
                type="submit"
                className="btn-primary"
                style={{ padding: '0.58rem 1rem', fontSize: '0.86rem', borderRadius: 11 }}
              >
                {locale === 'ar' ? 'ابحث' : 'Search'}
              </button>
            </form>

            {/* Quick Jump Chips */}
            <div className="hero-chips">
              {[
                { label: locale === 'ar' ? 'ذكاء اصطناعي' : 'AI Tools', cat: 'ai' },
                { label: locale === 'ar' ? 'تصميم ومونتاج' : 'Design & Video', cat: 'design' },
                { label: locale === 'ar' ? 'برمجة وهواتف' : 'Dev & Phones', cat: 'dev-phones' },
                { label: locale === 'ar' ? 'سوشيال ميديا' : 'Social Media', cat: 'social' },
                { label: locale === 'ar' ? 'شحن ألعاب' : 'Gaming', cat: 'gaming' },
                { label: locale === 'ar' ? 'بطاقات افتراضية' : 'Virtual Cards', cat: 'cards' },
              ].map((chip) => (
                <button
                  key={chip.cat}
                  type="button"
                  className="hero-chip"
                  onClick={() => scrollToCatalog(chip.cat)}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="hero-cta-row">
              <button type="button" className="btn-primary" onClick={() => scrollToCatalog()}>
                <span>{t.heroCtaPrimary}</span>
                <ArrowIcon size={17} />
              </button>
              <a href={heroWaUrl} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <MessageCircle size={17} />
                <span>{t.heroCtaSecondary}</span>
              </a>
              <Link href="/order-guide" className="btn-secondary">
                <Play size={15} />
                <span>{t.heroCtaGuide}</span>
              </Link>
            </div>

            <div className="hero-stats-strip">
              <div className="hero-stat">
                <strong className="ltr">+{PRODUCTS.length}</strong>
                <span>{t.heroStatServices}</span>
              </div>
              <div className="hero-stat">
                <strong className="ltr">+{totalPackages}</strong>
                <span>{t.heroStatPackages}</span>
              </div>
              <div className="hero-stat">
                <strong className="ltr">{CATEGORIES.length}</strong>
                <span>{t.heroStatCategories}</span>
              </div>
              <div className="hero-stat">
                <strong className="ltr">24/7</strong>
                <span>{t.heroStatDelivery}</span>
              </div>
            </div>
          </div>

          {/* Interactive 3D-Tilt Bento Command Deck */}
          <div className="bento-stage-wrap">
            <div
              className="bento-stage"
              onMouseMove={handleStageMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <div className="bento-core-tile">
                <div className="bento-core-logo">
                  <img src="/images/logo-128.jpg" alt={STORE_CONFIG.brandAr} width={68} height={68} />
                  <div className="bento-core-meta">
                    <strong>{STORE_CONFIG.brandAr}</strong>
                    <small className="ltr">AL-TAIB STORE · {STORE_CONFIG.whatsappDisplay}</small>
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setAssistantOpen(true)}
                  style={{ borderColor: 'var(--cyan)', color: 'var(--cyan-bright)' }}
                >
                  <Sparkles size={16} />
                </button>
              </div>

              <button type="button" className="bento-mini-card" onClick={() => scrollToCatalog('ai')}>
                <div className="bento-mini-top">
                  <div className="bento-mini-icon" style={{ background: 'linear-gradient(135deg,#00C2FF,#007EA7)' }}>
                    <Sparkles size={18} />
                  </div>
                  <ArrowIcon size={15} color="var(--cyan-bright)" />
                </div>
                <strong>{t.deckCard1Title}</strong>
                <small className="ltr">ChatGPT · Gemini · Claude</small>
              </button>

              <button type="button" className="bento-mini-card" onClick={() => scrollToCatalog('gaming')}>
                <div className="bento-mini-top">
                  <div className="bento-mini-icon" style={{ background: 'linear-gradient(135deg,#2EE59D,#059669)' }}>
                    <Gamepad2 size={18} />
                  </div>
                  <ArrowIcon size={15} color="var(--mint)" />
                </div>
                <strong>{t.deckCard2Title}</strong>
                <small className="ltr">PUBG UC · Free Fire · PSN</small>
              </button>

              <button type="button" className="bento-mini-card" onClick={() => scrollToCatalog('social')}>
                <div className="bento-mini-top">
                  <div className="bento-mini-icon" style={{ background: 'linear-gradient(135deg,#FF5B99,#9671F6)' }}>
                    <Share2 size={18} />
                  </div>
                  <ArrowIcon size={15} color="#FF5B99" />
                </div>
                <strong>{t.deckCard3Title}</strong>
                <small className="ltr">Instagram · TikTok · TG</small>
              </button>

              <button type="button" className="bento-mini-card" onClick={() => scrollToCatalog('dev-phones')}>
                <div className="bento-mini-top">
                  <div className="bento-mini-icon" style={{ background: 'linear-gradient(135deg,#9671F6,#4F46E5)' }}>
                    <Cpu size={18} />
                  </div>
                  <ArrowIcon size={15} color="var(--violet)" />
                </div>
                <strong>{t.deckCard4Title}</strong>
                <small className="ltr">Cursor · FRP · Unlock · Web</small>
              </button>

              <div className="bento-ticker" aria-hidden="true">
                <span className="ticker-dot" />
                <div className="ticker-viewport">
                  <div className="ticker-track">
                    <span>ChatGPT Plus</span>•<span>Google Gemini 2TB</span>•<span>Canva Pro</span>•
                    <span>PUBG Mobile UC</span>•<span>Instagram Growth</span>•<span>Virtual Visa</span>•
                    <span>CapCut Pro</span>•<span>Phone Software</span>•<span>Telegram Stars</span>•
                    <span>ChatGPT Plus</span>•<span>Google Gemini 2TB</span>•<span>Canva Pro</span>•
                    <span>PUBG Mobile UC</span>•<span>Instagram Growth</span>•<span>Virtual Visa</span>•
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════ 2. COMMAND FILTER BAR ═════════ */}
      <div className="container" id="catalog">
        <div className="command-panel">
          <div className="command-top-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                {t.currencyLabel}:
              </span>
              <div className="currency-switch" role="group" aria-label={t.currencyLabel}>
                {(['original', 'usd', 'yer_north', 'yer_south'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    className={`curr-pill${currency === mode ? ' active' : ''}`}
                    onClick={() => setCurrency(mode)}
                  >
                    {mode === 'original'
                      ? t.currOriginal
                      : mode === 'usd'
                        ? t.currUsd
                        : mode === 'yer_north'
                          ? t.currNorth
                          : t.currSouth}
                  </button>
                ))}
              </div>
            </div>
            <span className="rates-note">{t.ratesNote}</span>
          </div>

          <div className="filters-main-row">
            <div className="search-box">
              <div className="search-input-wrap">
                <Search size={17} color="var(--ink-faint)" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setShowSuggest(true);
                  }}
                  onFocus={() => setShowSuggest(true)}
                  onBlur={() => window.setTimeout(() => setShowSuggest(false), 180)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                />
              </div>

              {showSuggest && suggestions.length > 0 && (
                <div className="suggestions-pop" role="listbox">
                  {suggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="suggestion-item"
                      onMouseDown={() => {
                        setSearch(item.name[locale]);
                        setShowSuggest(false);
                        openProductModal(item.slug);
                      }}
                    >
                      <span style={{ fontWeight: 700 }}>{item.name[locale]}</span>
                      <span className="price-range-inline" style={{ fontSize: '0.8rem', color: 'var(--cyan-bright)' }}>
                        {(() => {
                          const pr = getPriceRangeParts(item, currency, locale);
                          return pr.max ? (
                            <>
                              <bdi>{pr.min}</bdi>
                              <span>–</span>
                              <bdi>{pr.max}</bdi>
                            </>
                          ) : (
                            <bdi>{pr.min}</bdi>
                          );
                        })()}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <select
              className="control-select"
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              aria-label={t.navCategories}
            >
              <option value="all">{t.allCategories}</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name[locale]}
                </option>
              ))}
            </select>

            <select
              className="control-select"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value as SpecialtyId)}
              aria-label={t.specialtyLabel}
            >
              {SPECIALTIES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label[locale]}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="btn-secondary"
              style={{ height: 46, paddingInline: '1rem' }}
              onClick={() => setShowAdvanced((v) => !v)}
              aria-expanded={showAdvanced}
            >
              <SlidersHorizontal size={16} />
              <span>{t.filterBtn}</span>
            </button>
          </div>

          {showAdvanced && (
            <div className="advanced-drawer">
              <div className="field-group">
                <label htmlFor="budget-cap">{t.budgetLabel}</label>
                <input
                  id="budget-cap"
                  type="number"
                  min={0}
                  step="1"
                  className="control-input ltr"
                  value={budgetUsd}
                  onChange={(e) => setBudgetUsd(e.target.value)}
                  placeholder={t.budgetPlaceholder}
                />
              </div>

              <div className="field-group">
                <label htmlFor="dur-select">{t.durationLabel}</label>
                <select
                  id="dur-select"
                  className="control-select"
                  value={durationFilter}
                  onChange={(e) => setDurationFilter(e.target.value)}
                >
                  <option value="all">{t.allOption}</option>
                  <option value="monthly">{t.durMonthly}</option>
                  <option value="quarterly">{t.durQuarterly}</option>
                  <option value="annual">{t.durAnnual}</option>
                  <option value="instant">{t.durInstant}</option>
                  <option value="lifetime">{t.durLifetime}</option>
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="war-select">{t.warrantyLabel}</label>
                <select
                  id="war-select"
                  className="control-select"
                  value={warrantyFilter}
                  onChange={(e) => setWarrantyFilter(e.target.value)}
                >
                  <option value="all">{t.allOption}</option>
                  <option value="full">{t.warFull}</option>
                  <option value="partial">{t.warPartial}</option>
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="sort-select">{t.sortLabel}</label>
                <select
                  id="sort-select"
                  className="control-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                >
                  <option value="featured">{t.sortFeatured}</option>
                  <option value="price_asc">{t.sortPriceAsc}</option>
                  <option value="price_desc">{t.sortPriceDesc}</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ═════════ 3. CATEGORY BENTO GRID ═════════ */}
      <section className="section" id="categories">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">
                <Layers size={14} /> {t.categoriesEyebrow}
              </span>
              <h2 className="section-title">{t.categoriesTitle}</h2>
              <p className="section-sub">{t.categoriesSub}</p>
            </div>
          </div>

          <div className="category-bento">
            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
              const isActive = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`cat-card${cat.featuredSpan ? ' featured' : ''}${isActive ? ' active' : ''}`}
                  style={{
                    ['--cat-accent' as string]: cat.accent,
                    ['--cat-glow' as string]: cat.glow,
                  }}
                  onClick={() => scrollToCatalog(isActive ? 'all' : cat.id)}
                >
                  <div className="cat-icon-box" style={{ color: cat.accent }}>
                    <CategoryIcon name={cat.iconName} size={22} />
                  </div>
                  <div>
                    <h3>{cat.name[locale]}</h3>
                    <p>{cat.shortDesc[locale]}</p>
                  </div>
                  <div className="cat-meta" style={{ color: cat.accent }}>
                    <span>
                      <span className="ltr">{count}</span> {locale === 'ar' ? 'خدمة' : 'services'}
                    </span>
                    <ArrowIcon size={16} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═════════ 4. SPOTLIGHT PICKS RAIL ═════════ */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">
                <Zap size={14} /> {t.picksEyebrow}
              </span>
              <h2 className="section-title">{t.picksTitle}</h2>
            </div>
            <button type="button" className="btn-ghost" onClick={() => scrollToCatalog('all')}>
              <span>{t.viewAll}</span>
              <ArrowIcon size={15} />
            </button>
          </div>

          <div className="spotlight-rail">
            {spotlightProducts.map((product) => {
              const firstPkg = product.packages.find((k) => k.popular) ?? product.packages[0];
              return (
                <article
                  key={product.id}
                  className="spotlight-card"
                  style={{ borderTop: `2px solid ${product.brandColor}` }}
                >
                  <div className="prod-head">
                    <BrandMark
                      brandKey={product.brandKey}
                      color={product.brandColor}
                      secondary={product.brandSecondary}
                      size={48}
                    />
                    <span className="prod-cat-tag">
                      {getCategoryById(product.categoryId)?.name[locale]}
                    </span>
                  </div>
                  <h3 className="prod-title">{product.name[locale]}</h3>
                  <p className="prod-sub">{product.subtitle[locale]}</p>
                  <div className="prod-price-row">
                    <span className="prod-price ltr">
                      {formatMoney(firstPkg.price, firstPkg.baseCurrency, currency, locale)}
                    </span>
                    <span className="prod-pkg-count">{firstPkg.duration[locale]}</span>
                  </div>
                  <div className="prod-actions">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => openProductModal(product.slug)}
                    >
                      {t.viewDetails}
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => addToCart(product, firstPkg.id)}
                      aria-label={t.modalAddToCart}
                    >
                      <ShoppingBag size={16} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═════════ 5. FULL DIGITAL SERVICES CATALOG ═════════ */}
      <section className="section" id="results">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">
                {t.catalogTitle}{' '}
                <span className="ltr" style={{ color: 'var(--cyan-bright)', fontSize: '0.78em' }}>
                  ({filteredProducts.length})
                </span>
              </h2>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button
                type="button"
                className={onlyFavorites ? 'btn-primary' : 'btn-secondary'}
                style={{ padding: '0.55rem 1rem', fontSize: '0.86rem' }}
                onClick={() => setOnlyFavorites((v) => !v)}
              >
                <Heart size={15} fill={onlyFavorites ? 'currentColor' : 'none'} />
                <span>
                  {t.favorites} (<span className="ltr">{favorites.length}</span>)
                </span>
              </button>

              {(search || selectedCat !== 'all' || specialty !== 'all' || budgetUsd || durationFilter !== 'all' || warrantyFilter !== 'all' || onlyFavorites) && (
                <button type="button" className="btn-ghost" onClick={resetFilters}>
                  <RotateCcw size={15} />
                  <span>{t.resetFilters}</span>
                </button>
              )}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div
              style={{
                padding: '3rem 1.5rem',
                textAlign: 'center',
                borderRadius: 22,
                border: '1px dashed var(--border-strong)',
                background: 'var(--surface)',
              }}
            >
              <h3 style={{ marginTop: 0, fontFamily: 'var(--font-display)' }}>{t.noResultsTitle}</h3>
              <p style={{ color: 'var(--ink-muted)' }}>{t.noResultsDesc}</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button type="button" className="btn-secondary" onClick={resetFilters}>
                  {t.resetFilters}
                </button>
                <button type="button" className="btn-primary" onClick={() => setAssistantOpen(true)}>
                  <Sparkles size={16} />
                  <span>{t.askAssistant}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="catalog-grid">
              {filteredProducts.map((product) => {
                const cat = getCategoryById(product.categoryId);
                const isFav = favorites.includes(product.id);
                const defaultPkg = product.packages.find((k) => k.popular) ?? product.packages[0];

                return (
                  <article
                    key={product.id}
                    className="product-card"
                    style={{ ['--prod-accent' as string]: product.brandColor }}
                    onMouseMove={handleCardSpotlight}
                  >
                    <div className="prod-head">
                      <BrandMark
                        brandKey={product.brandKey}
                        color={product.brandColor}
                        secondary={product.brandSecondary}
                      />
                      <button
                        type="button"
                        className={`fav-btn${isFav ? ' active' : ''}`}
                        onClick={() => toggleFavorite(product.id)}
                        aria-label={t.favorites}
                      >
                        <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    {cat && <span className="prod-cat-tag">{cat.name[locale]}</span>}

                    <h3 className="prod-title">
                      <Link href={`/products/${product.slug}`}>{product.name[locale]}</Link>
                    </h3>

                    <p className="prod-sub">{product.subtitle[locale]}</p>

                    <div className="prod-price-row">
                      <span className="prod-price price-range-inline">
                        {(() => {
                          const pr = getPriceRangeParts(product, currency, locale);
                          return pr.max ? (
                            <>
                              <bdi>{pr.min}</bdi>
                              <span style={{ opacity: 0.65 }}>–</span>
                              <bdi>{pr.max}</bdi>
                            </>
                          ) : (
                            <bdi>{pr.min}</bdi>
                          );
                        })()}
                      </span>
                      <span className="prod-pkg-count">
                        <span className="ltr">{product.packages.length}</span>{' '}
                        {product.packages.length === 1 ? t.singlePackage : t.packagesCount}
                      </span>
                    </div>

                    <div className="prod-actions">
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => openProductModal(product.slug)}
                      >
                        {t.viewDetails}
                      </button>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => addToCart(product, defaultPkg.id)}
                        title={t.modalAddToCart}
                        aria-label={t.modalAddToCart}
                      >
                        <ShoppingBag size={16} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ═════════ 6. BENEFITS & LOCAL BROWSING STATS ═════════ */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">
                <ShieldCheck size={14} /> {t.whyEyebrow}
              </span>
              <h2 className="section-title">{t.whyTitle}</h2>
            </div>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon"><Layers size={20} /></div>
              <h3>{t.benefit1Title}</h3>
              <p>{t.benefit1Desc}</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"><CreditCard size={20} /></div>
              <h3>{t.benefit2Title}</h3>
              <p>{t.benefit2Desc}</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"><MessageCircle size={20} /></div>
              <h3>{t.benefit3Title}</h3>
              <p>{t.benefit3Desc}</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"><Cpu size={20} /></div>
              <h3>{t.benefit4Title}</h3>
              <p>{t.benefit4Desc}</p>
            </div>
          </div>

          <details className="stats-details">
            <summary>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <BarChart3 size={18} color="var(--cyan-bright)" />
                {t.browsingStatsTitle}
                <span className="ltr" style={{ color: 'var(--cyan-bright)', fontSize: '0.85rem' }}>
                  ({viewStats.totalViews})
                </span>
              </span>
              <ChevronDown size={18} />
            </summary>

            <div style={{ marginTop: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {topViewed.length === 0 ? (
                <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.88rem' }}>
                  {t.browsingStatsEmpty}
                </p>
              ) : (
                <>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    {topViewed.map(({ product, count }) => (
                      <button
                        key={product.id}
                        type="button"
                        className="hero-chip"
                        onClick={() => openProductModal(product.slug)}
                      >
                        {product.name[locale]} · <span className="ltr">{count}×</span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ alignSelf: 'flex-start', color: 'var(--danger)' }}
                    onClick={clearViewStats}
                  >
                    <Trash2 size={14} />
                    <span>{t.browsingStatsClear}</span>
                  </button>
                </>
              )}
            </div>
          </details>
        </div>
      </section>

      {/* ═════════ 7. LOCAL YEMENI PAYMENT METHODS ═════════ */}
      <section className="section" id="payments">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">
                <CreditCard size={14} /> {t.paymentsEyebrow}
              </span>
              <h2 className="section-title">{t.paymentsTitle}</h2>
              <p className="section-sub">{t.paymentsSub}</p>
            </div>
          </div>

          <div className="payments-grid">
            {PAYMENT_METHODS.map((pm) => (
              <button
                key={pm.id}
                type="button"
                className="pay-card"
                style={{ ['--pay-accent' as string]: pm.accent }}
                onClick={() => openPaymentModal(pm.id)}
              >
                <div className="pay-badge" style={{ background: pm.accent }}>
                  {pm.shortLabel}
                </div>
                <strong>{pm.name[locale]}</strong>
                <small>
                  {pm.currency[locale]} ·{' '}
                  {pm.isOnRequest
                    ? locale === 'ar'
                      ? 'عند الطلب'
                      : 'On Request'
                    : locale === 'ar'
                      ? 'اضغط لعرض البيانات'
                      : 'Tap for details'}
                </small>
              </button>
            ))}
          </div>

          <div className="notice-banner">
            <ShieldCheck size={22} color="#2EE59D" style={{ flexShrink: 0 }} />
            <span>{t.paymentNotice}</span>
          </div>
        </div>
      </section>

      {/* ═════════ 8. FAQ ACCORDION ═════════ */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{t.faqEyebrow}</span>
              <h2 className="section-title">{t.faqTitle}</h2>
            </div>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => (
              <details key={idx} className="faq-item">
                <summary>
                  <span>{item.q[locale]}</span>
                  <ChevronDown size={18} color="var(--cyan-bright)" style={{ flexShrink: 0 }} />
                </summary>
                <div className="faq-body">{item.a[locale]}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════ 9. CONTACT CTA ═════════ */}
      <section className="section" id="contact">
        <div className="container">
          <div className="contact-card">
            <div>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactDesc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', marginTop: '0.85rem', fontSize: '0.9rem' }}>
                <span>
                  WhatsApp: <strong className="ltr" style={{ color: 'var(--cyan-bright)' }}>{STORE_CONFIG.whatsappDisplay}</strong>
                </span>
                <span>
                  Instagram:{' '}
                  <a
                    href={`https://instagram.com/${STORE_CONFIG.instagramPrimary}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ltr"
                    style={{ color: 'var(--cyan-bright)', fontWeight: 700 }}
                  >
                    @{STORE_CONFIG.instagramPrimary}
                  </a>{' '}
                  ·{' '}
                  <a
                    href={`https://instagram.com/${STORE_CONFIG.instagramSecondary}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ltr"
                    style={{ color: 'var(--cyan-bright)', fontWeight: 700 }}
                  >
                    @{STORE_CONFIG.instagramSecondary}
                  </a>
                </span>
              </div>
            </div>

            <div className="contact-actions">
              <a href={heroWaUrl} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <MessageCircle size={18} />
                <span>{t.contactWa}</span>
              </a>
              <a
                href={`https://instagram.com/${STORE_CONFIG.instagramPrimary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Instagram size={17} />
                <span>{t.contactInsta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
