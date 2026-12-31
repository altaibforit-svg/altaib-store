'use client';

import React from 'react';
import Link from 'next/link';
import { STORE_CONFIG, buildWhatsAppUrl } from '@/data/config';
import { UI_TEXT } from '@/data/i18n';
import { useStore } from './StoreProvider';

export function Footer() {
  const { locale } = useStore();
  const t = UI_TEXT[locale];

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="brand-link">
          <div className="brand-logo-wrap" style={{ width: 38, height: 38 }}>
            <img src="/images/logo-128.jpg" alt={STORE_CONFIG.brandAr} width={38} height={38} />
          </div>
          <div className="brand-text">
            <strong>{locale === 'ar' ? STORE_CONFIG.brandAr : STORE_CONFIG.brandEn}</strong>
            <small>{t.footerTag}</small>
          </div>
        </div>

        <div className="footer-links">
          <Link href="/#catalog">{t.navProducts}</Link>
          <Link href="/order-guide">{t.navGuide}</Link>
          <Link href="/policy">{t.navPolicy}</Link>
          <a
            href={buildWhatsAppUrl(
              locale === 'ar'
                ? `مرحباً ${STORE_CONFIG.brandAr}، لدي استفسار.`
                : `Hello ${STORE_CONFIG.brandEn}, I have a question.`
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp: <span className="ltr">{STORE_CONFIG.whatsappDisplay}</span>
          </a>
          <a
            href={`https://instagram.com/${STORE_CONFIG.instagramPrimary}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ltr">@{STORE_CONFIG.instagramPrimary}</span>
          </a>
          <a
            href={`https://instagram.com/${STORE_CONFIG.instagramSecondary}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ltr">@{STORE_CONFIG.instagramSecondary}</span>
          </a>
        </div>

        <div className="footer-meta">
          © <span className="ltr">{STORE_CONFIG.year}</span>{' '}
          <span className="ltr">{STORE_CONFIG.brandEn}</span> · {t.footerNote}
        </div>
      </div>
    </footer>
  );
}
