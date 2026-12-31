'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Printer,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS } from '@/data/catalog';
import { STORE_CONFIG, buildWhatsAppUrl } from '@/data/config';
import { ORDER_GUIDE_STEPS, UI_TEXT } from '@/data/i18n';
import { formatMoney } from '@/lib/currency';
import { useStore } from '@/components/StoreProvider';

export default function OrderGuidePage() {
  const { locale, currency, setAssistantOpen } = useStore();
  const t = UI_TEXT[locale];
  const BackArrow = locale === 'ar' ? ArrowRight : ArrowLeft;
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ORDER_GUIDE_STEPS[activeIdx];

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 1040 }}>
        <div className="no-print" style={{ marginBottom: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'space-between' }}>
          <Link href="/" className="btn-ghost">
            <BackArrow size={16} />
            <span>{locale === 'ar' ? 'العودة للرئيسية' : 'Back Home'}</span>
          </Link>
          <button type="button" className="btn-secondary" onClick={() => window.print()}>
            <Printer size={16} />
            <span>{locale === 'ar' ? 'حفظ الكتالوج الكامل PDF (مجاني)' : 'Save Full Catalog PDF (Free)'}</span>
          </button>
        </div>

        <div className="section-head">
          <div>
            <span className="eyebrow">{locale === 'ar' ? 'خطوات سهلة وسريعة' : 'Step-by-step'}</span>
            <h1 className="section-title">
              {locale === 'ar' ? 'دليل الطلب من متجر الطيب ستور' : 'How to Order from AL-TAIB STORE'}
            </h1>
            <p className="section-sub">
              {locale === 'ar'
                ? 'اضغط على أي خطوة للتنقل التفاعلي ومعرفة التفاصيل قبل التواصل عبر واتساب.'
                : 'Click any step to preview the full ordering flow before messaging on WhatsApp.'}
            </p>
          </div>
        </div>

        {/* Interactive Split Stepper */}
        <div
          className="no-print"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2.4rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {ORDER_GUIDE_STEPS.map((step, i) => {
              const active = i === activeIdx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  style={{
                    textAlign: 'start',
                    padding: '1rem 1.15rem',
                    borderRadius: 18,
                    border: active ? '1px solid var(--cyan)' : '1px solid var(--border)',
                    background: active ? 'rgba(0, 194, 255, 0.14)' : 'var(--surface)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.9rem',
                    transition: 'all 0.2s',
                  }}
                >
                  <span
                    className="ltr"
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: active ? 'var(--cyan)' : 'rgba(255,255,255,0.08)',
                      color: active ? '#00131D' : 'var(--cyan-bright)',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {step.num}
                  </span>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.96rem' }}>
                      {step.title[locale]}
                    </strong>
                    <small className="ltr" style={{ color: 'var(--ink-faint)' }}>
                      {step.durationSec}
                    </small>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="guide-preview-card">
            <div>
              <span className="prod-cat-tag ltr">STEP {current.num}</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, margin: '0.6rem 0 0.5rem' }}>
                {current.title[locale]}
              </h2>
              <p style={{ color: 'var(--ink-soft)', margin: 0, fontSize: '0.98rem' }}>
                {current.desc[locale]}
              </p>

              <div
                style={{
                  marginTop: '1.1rem',
                  padding: '0.8rem 1rem',
                  borderRadius: 14,
                  border: '1px solid rgba(46, 229, 157, 0.4)',
                  background: 'rgba(16, 185, 129, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  fontSize: '0.88rem',
                }}
              >
                <CheckCircle2 size={18} color="#2EE59D" style={{ flexShrink: 0 }} />
                <span>{current.tip[locale]}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setAssistantOpen(true)}
              >
                <Sparkles size={16} />
                <span>{t.askAssistant}</span>
              </button>
              <a
                href={buildWhatsAppUrl(
                  locale === 'ar'
                    ? `مرحباً ${STORE_CONFIG.brandAr}، أحتاج مساعدة في إتمام طلبي.`
                    : `Hello ${STORE_CONFIG.brandEn}, I need help completing my order.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa"
              >
                <MessageCircle size={16} />
                <span>{t.contactWa}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Printable Free PDF Catalog Summary */}
        <div
          style={{
            borderRadius: 20,
            border: '1px solid var(--border)',
            background: 'var(--surface-solid)',
            padding: '1.5rem',
          }}
        >
          <h2 style={{ marginTop: 0, fontFamily: 'var(--font-display)' }}>
            {locale === 'ar' ? `ملخص أسعار ${STORE_CONFIG.brandAr}` : `${STORE_CONFIG.brandEn} Price Sheet`}
          </h2>
          <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem' }}>
            {locale === 'ar'
              ? `واتساب: ${STORE_CONFIG.whatsappDisplay} · ذمار، اليمن`
              : `WhatsApp: ${STORE_CONFIG.whatsappDisplay} · Dhamar, Yemen`}
          </p>
          <div className="table-wrapper">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>{locale === 'ar' ? 'الخدمة' : 'Service'}</th>
                  <th>{locale === 'ar' ? 'الباقة' : 'Package'}</th>
                  <th>{t.modalPrice}</th>
                  <th>{t.modalDuration}</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCTS.flatMap((prod) =>
                  prod.packages.map((pkg) => (
                    <tr key={`${prod.id}-${pkg.id}`}>
                      <th>{prod.name[locale]}</th>
                      <td data-label={locale === 'ar' ? 'الباقة' : 'Package'}>{pkg.name[locale]}</td>
                      <td data-label={t.modalPrice} className="ltr">
                        {formatMoney(pkg.price, pkg.baseCurrency, currency, locale)}
                      </td>
                      <td data-label={t.modalDuration}>{pkg.duration[locale]}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
