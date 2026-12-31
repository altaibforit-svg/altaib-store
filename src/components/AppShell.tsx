'use client';

import React from 'react';
import Link from 'next/link';
import { Home, LayoutGrid, ShoppingBag, CreditCard, Sparkles, CheckCircle2 } from 'lucide-react';
import { UI_TEXT } from '@/data/i18n';
import { useStore } from './StoreProvider';
import { Header } from './Header';
import { Footer } from './Footer';
import { ProductModal } from './ProductModal';
import { CartModal } from './CartModal';
import { PaymentModal } from './PaymentModal';
import { SmartAssistant } from './SmartAssistant';

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    locale,
    cartCount,
    setCartOpen,
    openPaymentModal,
    isAssistantOpen,
    setAssistantOpen,
    toastMessage,
  } = useStore();
  const t = UI_TEXT[locale];

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />

      {/* Mobile bottom quick dock */}
      <nav className="mobile-dock no-print" aria-label="Quick mobile navigation">
        <Link href="/" className="dock-btn">
          <Home size={19} />
          <span>{t.dockHome}</span>
        </Link>
        <Link href="/#catalog" className="dock-btn">
          <LayoutGrid size={19} />
          <span>{t.dockCatalog}</span>
        </Link>
        <button type="button" className="dock-btn" onClick={() => setCartOpen(true)}>
          <ShoppingBag size={19} />
          {cartCount > 0 && <span className="dock-badge ltr">{cartCount}</span>}
          <span>{t.dockCart}</span>
        </button>
        <button type="button" className="dock-btn" onClick={() => openPaymentModal()}>
          <CreditCard size={19} />
          <span>{t.dockPay}</span>
        </button>
        <button
          type="button"
          className={`dock-btn${isAssistantOpen ? ' active' : ''}`}
          onClick={() => setAssistantOpen(!isAssistantOpen)}
        >
          <Sparkles size={19} />
          <span>{t.dockAssistant}</span>
        </button>
      </nav>

      {/* Global native <dialog> modals */}
      <ProductModal />
      <CartModal />
      <PaymentModal />
      <SmartAssistant />

      {toastMessage && (
        <div className="toast-pop" role="status" aria-live="polite">
          <CheckCircle2 size={18} color="#2EE59D" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
