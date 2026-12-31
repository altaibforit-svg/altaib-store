'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, MessageCircle, ShoppingBag, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '@/data/catalog';
import { PAYMENT_METHODS, buildWhatsAppUrl } from '@/data/config';
import { UI_TEXT } from '@/data/i18n';
import { buildCartOrderMessage, formatMoney, getPackageUsd } from '@/lib/currency';
import { useStore } from './StoreProvider';
import { ModalDialog } from './ModalDialog';
import { BrandMark } from './BrandMark';

export function CartModal() {
  const {
    locale,
    currency,
    cart,
    updateQty,
    removeFromCart,
    clearCart,
    isCartOpen,
    setCartOpen,
  } = useStore();
  const t = UI_TEXT[locale];
  const [selectedPay, setSelectedPay] = useState(PAYMENT_METHODS[0].id);

  const detailed = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      const pkg = product?.packages.find((k) => k.id === item.packageId);
      if (!product || !pkg) return null;
      return { ...item, product, pkg };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const totalUsd = detailed.reduce((sum, x) => sum + getPackageUsd(x.pkg) * x.quantity, 0);
  const displayMode = currency === 'original' ? 'usd' : currency;
  const totalFormatted = formatMoney(totalUsd, 'USD', displayMode, locale);
  const paymentMethod = PAYMENT_METHODS.find((m) => m.id === selectedPay) ?? PAYMENT_METHODS[0];

  const waUrl = buildWhatsAppUrl(
    buildCartOrderMessage(detailed, paymentMethod.name[locale], currency, locale)
  );

  return (
    <ModalDialog
      open={isCartOpen}
      onClose={() => setCartOpen(false)}
      title={`${t.cartTitle} (${detailed.reduce((s, x) => s + x.quantity, 0)})`}
      narrow
    >
      {detailed.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--ink-muted)' }}>
          <ShoppingBag size={42} style={{ opacity: 0.45, marginInline: 'auto', marginBottom: '0.8rem' }} />
          <p style={{ margin: 0 }}>{t.cartEmpty}</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {detailed.map((item) => (
            <div
              key={`${item.productId}-${item.packageId}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem',
                borderRadius: 14,
                border: '1px solid var(--border)',
                background: 'var(--surface)',
              }}
            >
              <BrandMark
                brandKey={item.product.brandKey}
                color={item.product.brandColor}
                secondary={item.product.brandSecondary}
                size={42}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <strong style={{ display: 'block', fontSize: '0.92rem' }}>
                  {item.product.name[locale]}
                </strong>
                <small style={{ color: 'var(--ink-muted)', display: 'block' }}>
                  {item.pkg.name[locale]}
                </small>
                <span className="ltr" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--cyan-bright)' }}>
                  {formatMoney(item.pkg.price * item.quantity, item.pkg.baseCurrency, currency, locale)}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ height: 32, minWidth: 32, padding: 0 }}
                  onClick={() => updateQty(item.productId, item.packageId, -1)}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="ltr" style={{ minWidth: 22, textAlign: 'center', fontWeight: 700 }}>
                  {item.quantity}
                </span>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ height: 32, minWidth: 32, padding: 0 }}
                  onClick={() => updateQty(item.productId, item.packageId, 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ height: 32, minWidth: 32, padding: 0, color: 'var(--danger)' }}
                  onClick={() => removeFromCart(item.productId, item.packageId)}
                  aria-label="Remove item"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}

          <div className="field-group">
            <label htmlFor="cart-payment-select">{t.cartPaymentSelect}</label>
            <select
              id="cart-payment-select"
              className="control-select"
              value={selectedPay}
              onChange={(e) => setSelectedPay(e.target.value)}
            >
              {PAYMENT_METHODS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name[locale]} ({m.currency[locale]})
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.85rem 1rem',
              borderRadius: 14,
              background: 'rgba(0, 194, 255, 0.1)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <strong>{t.cartTotal}</strong>
            <span className="ltr" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--cyan-bright)' }}>
              {totalFormatted}
            </span>
          </div>

          <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{t.cartNote}</p>

          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ width: '100%' }}>
            <MessageCircle size={18} />
            <span>{t.cartSendWa}</span>
          </a>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
            <Link href="/policy" className="btn-ghost" onClick={() => setCartOpen(false)}>
              <ShieldCheck size={15} />
              <span>{t.navPolicy}</span>
            </Link>
            <button type="button" className="btn-ghost" style={{ color: 'var(--danger)' }} onClick={clearCart}>
              <Trash2 size={15} />
              <span>{t.cartClear}</span>
            </button>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}
