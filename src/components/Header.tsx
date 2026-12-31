'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ShoppingBag,
  Sun,
  Moon,
  Globe,
  Menu,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '@/data/config';
import { UI_TEXT } from '@/data/i18n';
import { useStore } from './StoreProvider';

export function Header() {
  const { locale, toggleLocale, theme, toggleTheme, cartCount, setCartOpen } = useStore();
  const t = UI_TEXT[locale];
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '/#catalog', label: t.navProducts },
    { href: '/#categories', label: t.navCategories },
    { href: '/order-guide', label: t.navGuide, active: pathname === '/order-guide' },
    { href: '/#payments', label: t.navPayments },
    { href: '/policy', label: t.navPolicy, active: pathname === '/policy' },
    { href: '/#contact', label: t.navContact },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-link" onClick={() => setMenuOpen(false)}>
          <div className="brand-logo-wrap">
            <img src="/images/logo-128.jpg" alt={STORE_CONFIG.brandAr} width={44} height={44} />
          </div>
          <div className="brand-text">
            <strong>{locale === 'ar' ? STORE_CONFIG.brandAr : STORE_CONFIG.brandEn}</strong>
            <small className="ltr">AL-TAIB STORE · DHAMAR</small>
          </div>
        </Link>

        <nav className="nav-desktop" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link${item.active ? ' active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            title={theme === 'dark' ? t.lightMode : t.darkMode}
            aria-label={theme === 'dark' ? t.lightMode : t.darkMode}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleLocale}
            aria-label="Toggle language"
          >
            <Globe size={16} />
            <span className="ltr">{locale === 'ar' ? 'EN' : 'AR'}</span>
          </button>

          <button
            type="button"
            className="cart-btn"
            onClick={() => setCartOpen(true)}
            aria-label={`${t.cart} (${cartCount})`}
          >
            <ShoppingBag size={17} />
            <span>{t.cart}</span>
            <span className="cart-badge ltr">{cartCount}</span>
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={t.menu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav-drawer" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link${item.active ? ' active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
