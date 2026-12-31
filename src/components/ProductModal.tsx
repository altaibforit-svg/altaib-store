'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import QRCode from 'qrcode';
import {
  ExternalLink,
  Share2,
  Copy,
  QrCode,
  ShoppingBag,
  MessageCircle,
  ShieldCheck,
  Clock,
  Layers,
  Zap,
} from 'lucide-react';
import { getCategoryById } from '@/data/catalog';
import { buildWhatsAppUrl } from '@/data/config';
import { UI_TEXT } from '@/data/i18n';
import { buildSingleOrderMessage, formatMoney } from '@/lib/currency';
import { Product } from '@/data/types';
import { useStore } from './StoreProvider';
import { ModalDialog } from './ModalDialog';
import { BrandMark } from './BrandMark';

export function ProductDetailContent({
  product,
  inModal = false,
  onNavigate,
}: {
  product: Product;
  inModal?: boolean;
  onNavigate?: () => void;
}) {
  const { locale, currency, setCurrency, addToCart, showToast } = useStore();
  const t = UI_TEXT[locale];
  const category = getCategoryById(product.categoryId);
  const [qrSvg, setQrSvg] = useState<string | null>(null);
  const [showQr, setShowQr] = useState(false);

  const productPath = `/products/${product.slug}`;

  useEffect(() => {
    if (!showQr) return;
    const url =
      typeof window !== 'undefined' ? `${window.location.origin}${productPath}` : productPath;
    QRCode.toString(url, {
      type: 'svg',
      margin: 1,
      width: 176,
      color: { dark: '#001F2E', light: '#FFFFFF' },
    })
      .then(setQrSvg)
      .catch(() => setQrSvg(null));
  }, [showQr, productPath]);

  const handleCopyLink = async () => {
    const url =
      typeof window !== 'undefined' ? `${window.location.origin}${productPath}` : productPath;
    try {
      await navigator.clipboard.writeText(url);
      showToast(t.copied);
    } catch {
      showToast(url);
    }
  };

  const handleShare = async () => {
    const url =
      typeof window !== 'undefined' ? `${window.location.origin}${productPath}` : productPath;
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name[locale], text: product.subtitle[locale], url });
        return;
      } catch {
        // User canceled share
      }
    }
    handleCopyLink();
  };

  const captionId = React.useId();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
      {/* Top Hero Card */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '1rem',
          padding: '1rem',
          borderRadius: 18,
          border: '1px solid var(--border)',
          background: 'rgba(0, 194, 255, 0.06)',
        }}
      >
        <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'center', maxWidth: 560 }}>
          <BrandMark
            brandKey={product.brandKey}
            color={product.brandColor}
            secondary={product.brandSecondary}
            size={56}
          />
          <div>
            {category && <span className="prod-cat-tag">{category.name[locale]}</span>}
            {inModal ? (
              <h3 style={{ margin: '0.35rem 0 0.2rem', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                {product.name[locale]}
              </h3>
            ) : (
              <h1 style={{ margin: '0.35rem 0 0.2rem', fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
                {product.name[locale]}
              </h1>
            )}
            <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.88rem' }}>
              {product.description[locale]}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {inModal && (
            <Link href={productPath} className="btn-ghost" onClick={onNavigate}>
              <ExternalLink size={15} />
              <span>{t.modalProductPage}</span>
            </Link>
          )}
          <button type="button" className="btn-ghost" onClick={handleShare}>
            <Share2 size={15} />
            <span>{t.modalShare}</span>
          </button>
          <button type="button" className="btn-ghost" onClick={handleCopyLink}>
            <Copy size={15} />
            <span>{t.modalCopyLink}</span>
          </button>
          <button type="button" className="btn-ghost" onClick={() => setShowQr((v) => !v)}>
            <QrCode size={15} />
            <span>{t.modalQr}</span>
          </button>
        </div>
      </div>

      {/* Free local SVG QR code */}
      {showQr && qrSvg && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.9rem',
            borderRadius: 16,
            border: '1px solid var(--border-strong)',
            background: 'rgba(0,0,0,0.2)',
            flexWrap: 'wrap',
          }}
        >
          <div
            style={{ background: '#fff', padding: 8, borderRadius: 12, lineHeight: 0 }}
            dangerouslySetInnerHTML={{ __html: qrSvg }}
          />
          <div>
            <strong>{locale === 'ar' ? 'امسح الرمز لفتح صفحة الخدمة مباشرة' : 'Scan to open this service'}</strong>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
              {locale === 'ar'
                ? 'مُولّد محلياً 100% مجاناً داخل المتصفح.'
                : 'Generated 100% locally in your browser for free.'}
            </p>
          </div>
        </div>
      )}

      {/* Currency Quick Switcher */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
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
        <Link href="/policy" className="btn-ghost" onClick={onNavigate}>
          <ShieldCheck size={15} />
          <span>{t.navPolicy}</span>
        </Link>
      </div>

      {/* Packages Grid */}
      <div className="pkg-grid">
        {product.packages.map((pkg) => {
          const priceStr = formatMoney(pkg.price, pkg.baseCurrency, currency, locale);
          const waUrl = buildWhatsAppUrl(buildSingleOrderMessage(product, pkg, currency, locale));

          return (
            <div key={pkg.id} className={`pkg-card${pkg.popular ? ' popular' : ''}`}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span className="ltr" style={{ fontSize: '0.74rem', color: 'var(--ink-faint)', fontWeight: 700 }}>
                  {pkg.code}
                </span>
                {pkg.badge && <span className="pkg-badge">{pkg.badge[locale]}</span>}
              </div>

              <h4 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem' }}>
                {pkg.name[locale]}
              </h4>

              <div className="pkg-price ltr">{priceStr}</div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={13} color="var(--cyan)" /> {pkg.duration[locale]}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Zap size={13} color="var(--mint)" /> {pkg.delivery[locale]}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, gridColumn: '1 / -1' }}>
                  <ShieldCheck size={13} color="var(--cyan-bright)" /> {pkg.warranty[locale]}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, gridColumn: '1 / -1', color: 'var(--ink-muted)' }}>
                  <Layers size={13} /> {pkg.accountType[locale]}
                </span>
              </div>

              <ul className="pkg-features">
                {pkg.features[locale].map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%', padding: '0.68rem 0.9rem', fontSize: '0.88rem' }}
                  onClick={() => addToCart(product, pkg.id)}
                >
                  <ShoppingBag size={16} />
                  <span>{t.modalAddToCart}</span>
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa"
                  style={{ width: '100%', padding: '0.62rem 0.9rem', fontSize: '0.84rem' }}
                >
                  <MessageCircle size={15} />
                  <span>{t.modalInquireWa}</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Accessible Responsive Comparison Table */}
      {product.packages.length > 1 && (
        <div
          tabIndex={0}
          role="region"
          aria-labelledby={captionId}
          className="table-wrapper"
        >
          <table className="compare-table">
            <caption id={captionId}>{t.modalCompareTitle}</caption>
            <thead>
              <tr>
                <th>{locale === 'ar' ? 'الباقة' : 'Package'}</th>
                <th>{t.modalPrice}</th>
                <th>{t.modalDuration}</th>
                <th>{t.modalWarranty}</th>
                <th>{t.modalAccountType}</th>
                <th>{t.modalDelivery}</th>
              </tr>
            </thead>
            <tbody>
              {product.packages.map((pkg) => (
                <tr key={pkg.id}>
                  <th>{pkg.name[locale]}</th>
                  <td data-label={t.modalPrice} className="ltr" style={{ fontWeight: 700, color: 'var(--cyan-bright)' }}>
                    {formatMoney(pkg.price, pkg.baseCurrency, currency, locale)}
                  </td>
                  <td data-label={t.modalDuration}>{pkg.duration[locale]}</td>
                  <td data-label={t.modalWarranty}>{pkg.warranty[locale]}</td>
                  <td data-label={t.modalAccountType}>{pkg.accountType[locale]}</td>
                  <td data-label={t.modalDelivery}>{pkg.delivery[locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function ProductModal() {
  const { locale, activeProduct, closeProductModal } = useStore();
  return (
    <ModalDialog
      open={Boolean(activeProduct)}
      onClose={closeProductModal}
      title={activeProduct ? activeProduct.name[locale] : ''}
    >
      {activeProduct && (
        <ProductDetailContent product={activeProduct} inModal onNavigate={closeProductModal} />
      )}
    </ModalDialog>
  );
}
