'use client';

import React, { useEffect, useState } from 'react';
import { Copy, Eye, EyeOff, MessageCircle, AlertTriangle } from 'lucide-react';
import { PAYMENT_METHODS, STORE_CONFIG, buildWhatsAppUrl } from '@/data/config';
import { UI_TEXT } from '@/data/i18n';
import { maskAccountNumber } from '@/lib/currency';
import { useStore } from './StoreProvider';
import { ModalDialog } from './ModalDialog';

export function PaymentModal() {
  const { locale, isPaymentOpen, activePaymentId, closePaymentModal, showToast } = useStore();
  const t = UI_TEXT[locale];
  const [selectedId, setSelectedId] = useState(activePaymentId);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setSelectedId(activePaymentId);
    setRevealed(false);
  }, [activePaymentId, isPaymentOpen]);

  const method = PAYMENT_METHODS.find((m) => m.id === selectedId) ?? PAYMENT_METHODS[0];

  const copyText = async (txt: string) => {
    try {
      await navigator.clipboard.writeText(txt);
      showToast(t.copied);
    } catch {
      showToast(txt);
    }
  };

  const fullText = `${method.name[locale]}\n${method.accountName[locale]}\n${method.accountNumber}`;

  const waUrl = buildWhatsAppUrl(
    locale === 'ar'
      ? `مرحباً ${STORE_CONFIG.brandAr}، أرجو إرسال بيانات التحويل المحدّثة لطريقة: ${method.name.ar}.`
      : `Hello ${STORE_CONFIG.brandEn}, please send active transfer details for: ${method.name.en}.`
  );

  return (
    <ModalDialog
      open={isPaymentOpen}
      onClose={closePaymentModal}
      title={t.paymentsTitle}
      narrow
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div className="field-group">
          <label htmlFor="payment-method-picker">{t.paymentsEyebrow}</label>
          <select
            id="payment-method-picker"
            className="control-select"
            value={selectedId}
            onChange={(e) => {
              setSelectedId(e.target.value);
              setRevealed(false);
            }}
          >
            {PAYMENT_METHODS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name[locale]} — {m.currency[locale]}
              </option>
            ))}
          </select>
        </div>

        <div
          className="pay-modal-card"
          style={{
            borderColor: `${method.accent}88`,
            borderTop: `3px solid ${method.accent}`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <div className="pay-badge" style={{ background: method.accent }}>
                {method.shortLabel}
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '1.05rem' }}>{method.name[locale]}</strong>
                <small style={{ color: 'var(--ink-muted)' }}>{method.currency[locale]}</small>
              </div>
            </div>
          </div>

          <div className="pay-modal-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', fontSize: '0.84rem' }}>
              <span style={{ color: 'var(--ink-muted)' }}>{locale === 'ar' ? 'اسم المستلم:' : 'Account Name:'}</span>
              <strong>{revealed || method.isOnRequest ? method.accountName[locale] : '•••• ••••'}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', fontSize: '0.94rem' }}>
              <span style={{ color: 'var(--ink-muted)' }}>{locale === 'ar' ? 'رقم الحساب / المحفظة:' : 'Account / Wallet:'}</span>
              <span className="ltr" style={{ fontWeight: 700, color: 'var(--cyan-bright)' }}>
                {method.isOnRequest
                  ? locale === 'ar'
                    ? 'عند الطلب'
                    : 'On Request'
                  : revealed
                    ? method.accountNumber
                    : maskAccountNumber(method.accountNumber)}
              </span>
            </div>
          </div>

          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-soft)' }}>{method.note[locale]}</p>

          {method.isOnRequest ? (
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-wa" style={{ width: '100%' }}>
              <MessageCircle size={17} />
              <span>{t.requestViaWa}</span>
            </a>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn-primary"
                style={{ flex: 1, padding: '0.68rem 0.9rem', fontSize: '0.86rem' }}
                onClick={() => setRevealed((v) => !v)}
              >
                {revealed ? <EyeOff size={16} /> : <Eye size={16} />}
                <span>{revealed ? t.hideData : t.revealData}</span>
              </button>
              <button
                type="button"
                className="btn-secondary"
                style={{ padding: '0.68rem 0.9rem', fontSize: '0.84rem' }}
                onClick={() => copyText(method.accountNumber)}
              >
                <Copy size={15} />
                <span>{t.copyNumber}</span>
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => copyText(fullText)}
              >
                <Copy size={15} />
                <span>{t.copyAll}</span>
              </button>
            </div>
          )}
        </div>

        {method.isPlaceholder && (
          <div className="placeholder-banner" style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
            <AlertTriangle size={18} color="#FFB020" style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{t.paymentPlaceholderWarn}</span>
          </div>
        )}

        <div className="notice-banner" style={{ marginTop: 0 }}>
          <span>{t.paymentNotice}</span>
        </div>
      </div>
    </ModalDialog>
  );
}
