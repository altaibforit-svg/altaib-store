'use client';

import React, { useRef, useState } from 'react';
import { Sparkles, X, RotateCcw, Send, MessageCircle, ShoppingBag, Eye } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppUrl } from '@/data/config';
import { UI_TEXT } from '@/data/i18n';
import { askLocalAssistant, AssistantRecommendation } from '@/lib/assistant';
import { formatMoney } from '@/lib/currency';
import { useStore } from './StoreProvider';

interface ChatMsg {
  id: string;
  role: 'bot' | 'user';
  text: string;
  recs?: AssistantRecommendation[];
  suggestWhatsApp?: boolean;
}

const QUICK_PROMPTS = {
  ar: [
    'شدات ببجي بـ 3000 ريال',
    'أداة تصميم بـ 5 دولار',
    'شات جي بي تي',
    'زيادة متابعين انستقرام',
    'صيانة وبرمجة هاتف',
  ],
  en: [
    'PUBG UC under $5',
    'Design tool under $5',
    'ChatGPT Plus',
    'Instagram followers',
    'Phone repair service',
  ],
};

export function SmartAssistant() {
  const {
    locale,
    currency,
    isAssistantOpen,
    setAssistantOpen,
    openProductModal,
    addToCart,
  } = useStore();
  const t = UI_TEXT[locale];
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    { id: 'welcome', role: 'bot', text: t.assistantWelcome },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  const sendQuery = (raw: string) => {
    const q = raw.trim();
    if (!q) return;
    const reply = askLocalAssistant(q, locale);
    const next: ChatMsg[] = [
      ...messages,
      { id: `u-${Date.now()}`, role: 'user', text: q },
      {
        id: `b-${Date.now() + 1}`,
        role: 'bot',
        text: reply.text,
        recs: reply.recommendations,
        suggestWhatsApp: reply.suggestWhatsApp,
      },
    ];
    setMessages(next);
    setInput('');
    window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  const resetChat = () => {
    setMessages([{ id: `welcome-${Date.now()}`, role: 'bot', text: t.assistantWelcome }]);
  };

  return (
    <>
      <button
        type="button"
        className="assistant-fab no-print"
        onClick={() => setAssistantOpen(!isAssistantOpen)}
        aria-expanded={isAssistantOpen}
      >
        <Sparkles size={18} />
        <span>{t.assistantTitle}</span>
      </button>

      {isAssistantOpen && (
        <section className="assistant-panel no-print" aria-label={t.assistantTitle}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
              padding: '0.85rem 1rem',
              borderBottom: '1px solid var(--border)',
              background: 'linear-gradient(120deg, rgba(0,194,255,0.16), rgba(150,113,246,0.16))',
            }}
          >
            <div>
              <strong style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.96rem' }}>
                <Sparkles size={16} color="var(--cyan-bright)" />
                {t.assistantTitle}
              </strong>
              <small style={{ color: 'var(--ink-muted)', fontSize: '0.73rem' }}>{t.assistantSub}</small>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <button
                type="button"
                className="icon-btn"
                style={{ height: 32, minWidth: 32, padding: 0 }}
                onClick={resetChat}
                title={t.assistantReset}
                aria-label={t.assistantReset}
              >
                <RotateCcw size={14} />
              </button>
              <button
                type="button"
                className="icon-btn"
                style={{ height: 32, minWidth: 32, padding: 0 }}
                onClick={() => setAssistantOpen(false)}
                aria-label={t.close}
              >
                <X size={15} />
              </button>
            </div>
          </div>

          <div className="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-bubble ${msg.role}`}>
                <div>{msg.text}</div>

                {msg.recs && msg.recs.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
                    {msg.recs.map((rec) => {
                      const pkg = rec.product.packages.find((k) => k.id === rec.bestPkgId) ?? rec.product.packages[0];
                      return (
                        <div key={`${rec.product.id}-${pkg.id}`} className="chat-rec-card">
                          <div style={{ minWidth: 0 }}>
                            <strong style={{ display: 'block', fontSize: '0.82rem' }}>
                              {rec.product.name[locale]}
                            </strong>
                            <small style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.73rem' }}>
                              {pkg.name[locale]} ·{' '}
                              <span className="ltr" style={{ color: 'var(--cyan-bright)', fontWeight: 700 }}>
                                {formatMoney(pkg.price, pkg.baseCurrency, currency, locale)}
                              </span>
                            </small>
                          </div>
                          <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                            <button
                              type="button"
                              className="icon-btn"
                              style={{ height: 30, minWidth: 30, padding: 0 }}
                              onClick={() => openProductModal(rec.product.slug)}
                              aria-label={t.viewDetails}
                            >
                              <Eye size={14} />
                            </button>
                            <button
                              type="button"
                              className="icon-btn"
                              style={{ height: 30, minWidth: 30, padding: 0, borderColor: 'var(--cyan)' }}
                              onClick={() => addToCart(rec.product, pkg.id)}
                              aria-label={t.modalAddToCart}
                            >
                              <ShoppingBag size={14} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {msg.suggestWhatsApp && (
                  <a
                    href={buildWhatsAppUrl(
                      locale === 'ar'
                        ? `مرحباً ${STORE_CONFIG.brandAr}، أحتاج مساعدة في اختيار باقة مناسبة.`
                        : `Hello ${STORE_CONFIG.brandEn}, please help me choose a suitable package.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wa"
                    style={{ marginTop: 8, padding: '0.42rem 0.75rem', fontSize: '0.78rem' }}
                  >
                    <MessageCircle size={14} />
                    <span>{t.contactWa}</span>
                  </a>
                )}
              </div>
            ))}

            {/* Quick suggestion chips */}
            {messages.length <= 1 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                {QUICK_PROMPTS[locale].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    className="hero-chip"
                    onClick={() => sendQuery(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="chat-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(input);
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.assistantPlaceholder}
            />
            <button
              type="submit"
              className="btn-primary"
              style={{ height: 40, padding: '0 0.85rem', borderRadius: 999 }}
              aria-label={t.assistantSend}
            >
              <Send size={15} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
