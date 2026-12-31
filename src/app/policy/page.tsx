'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, MessageCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppUrl } from '@/data/config';
import { POLICY_SECTIONS, UI_TEXT } from '@/data/i18n';
import { useStore } from '@/components/StoreProvider';

export default function PolicyPage() {
  const { locale } = useStore();
  const t = UI_TEXT[locale];
  const BackArrow = locale === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 920 }}>
        <div style={{ marginBottom: '1rem' }}>
          <Link href="/" className="btn-ghost">
            <BackArrow size={16} />
            <span>{locale === 'ar' ? 'العودة للرئيسية' : 'Back Home'}</span>
          </Link>
        </div>

        <div className="section-head">
          <div>
            <span className="eyebrow">
              <ShieldCheck size={14} /> {locale === 'ar' ? 'شفافية وضمان واضح' : 'Clear Terms'}
            </span>
            <h1 className="section-title">
              {locale === 'ar'
                ? 'سياسة الضمان والاسترجاع — متجر الطيب ستور'
                : 'Warranty & Refund Policy — AL-TAIB STORE'}
            </h1>
            <p className="section-sub">
              {locale === 'ar'
                ? 'نوضّح جميع شروط الضمان والاستبدال والاسترجاع لكل نوع خدمة لضمان تجربة عادلة وواضحة.'
                : 'Clear rules covering warranty, replacements, and refunds across every service category.'}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {POLICY_SECTIONS.map((sec) => (
            <article
              key={sec.num}
              style={{
                borderRadius: 20,
                border: '1px solid var(--border)',
                borderTop: '2px solid var(--cyan)',
                background: 'var(--surface)',
                padding: '1.3rem 1.4rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.65rem' }}>
                <span
                  className="ltr"
                  style={{
                    fontWeight: 700,
                    color: 'var(--cyan-bright)',
                    background: 'rgba(0, 194, 255, 0.14)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: 8,
                    fontSize: '0.82rem',
                  }}
                >
                  {sec.num}
                </span>
                <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                  {sec.title[locale]}
                </h2>
              </div>
              <ul style={{ margin: 0, paddingInlineStart: '1.2rem', color: 'var(--ink-muted)', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {sec.body[locale].map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="contact-card" style={{ marginTop: '1.8rem' }}>
          <div>
            <h2>{locale === 'ar' ? 'هل لديك استفسار عن ضمان باقة محددة؟' : 'Question about a package warranty?'}</h2>
            <p>
              {locale === 'ar'
                ? `تواصل معنا مباشرة على واتساب ${STORE_CONFIG.whatsappDisplay}.`
                : `Message us directly on WhatsApp: ${STORE_CONFIG.whatsappDisplay}.`}
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              locale === 'ar'
                ? `مرحباً ${STORE_CONFIG.brandAr}، لدي استفسار بخصوص سياسة الضمان.`
                : `Hello ${STORE_CONFIG.brandEn}, I have a question about the warranty policy.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa"
          >
            <MessageCircle size={18} />
            <span>{t.contactWa}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
