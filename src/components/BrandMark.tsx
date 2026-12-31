'use client';

import React from 'react';
import {
  Sparkles,
  Palette,
  Cpu,
  Share2,
  Gamepad2,
  CreditCard,
  ShieldCheck,
  Smartphone,
  Globe,
  Play,
  Music,
  Film,
  Bot,
  Scissors,
  Terminal,
  Send,
  Camera,
  Lock,
} from 'lucide-react';

interface BrandMarkProps {
  brandKey: string;
  color: string;
  secondary?: string;
  size?: number;
}

const BRAND_GLYPHS: Record<string, { label?: string; icon?: React.ReactNode }> = {
  openai: { label: 'AI', icon: <Sparkles size={20} strokeWidth={2.1} /> },
  gemini: { icon: <Sparkles size={20} strokeWidth={2.2} /> },
  claude: { label: 'C', icon: <Bot size={20} strokeWidth={2.1} /> },
  perplexity: { label: 'P', icon: <Globe size={20} strokeWidth={2.1} /> },
  grok: { label: 'X' },
  canva: { label: 'Cv' },
  capcut: { icon: <Scissors size={19} strokeWidth={2.1} /> },
  adobe: { label: 'Cc' },
  midjourney: { icon: <Palette size={19} strokeWidth={2.1} /> },
  figma: { label: 'Fg' },
  cursor: { icon: <Terminal size={19} strokeWidth={2.2} /> },
  phone: { icon: <Smartphone size={19} strokeWidth={2.1} /> },
  web: { icon: <Globe size={19} strokeWidth={2.1} /> },
  instagram: { icon: <Camera size={19} strokeWidth={2.1} /> },
  tiktok: { label: '♪' },
  telegram: { icon: <Send size={18} strokeWidth={2.1} /> },
  youtube: { icon: <Play size={19} strokeWidth={2.2} fill="currentColor" /> },
  pubg: { label: 'UC' },
  freefire: { label: 'FF' },
  playstation: { icon: <Gamepad2 size={20} strokeWidth={2.1} /> },
  roblox: { label: 'RB' },
  visa: { icon: <CreditCard size={19} strokeWidth={2.1} /> },
  apple: { label: 'A+' },
  netflix: { label: 'N' },
  spotify: { icon: <Music size={19} strokeWidth={2.1} /> },
  vpn: { icon: <Lock size={19} strokeWidth={2.1} /> },
};

export function BrandMark({ brandKey, color, secondary, size = 46 }: BrandMarkProps) {
  const glyph = BRAND_GLYPHS[brandKey] ?? { icon: <Sparkles size={20} /> };
  const bg = secondary
    ? `linear-gradient(135deg, ${color}, ${secondary})`
    : `linear-gradient(145deg, ${color}, ${color}CC)`;

  return (
    <div
      className="brand-tile"
      style={{
        width: size,
        height: size,
        background: bg,
        boxShadow: `0 8px 22px -6px ${color}66, inset 0 1px 0 rgba(255,255,255,0.35)`,
      }}
      aria-hidden="true"
    >
      {glyph.icon ? (
        glyph.icon
      ) : (
        <span
          className="brand-tile-text"
          style={{ fontSize: size >= 52 ? '1.15rem' : '0.95rem' }}
        >
          {glyph.label}
        </span>
      )}
    </div>
  );
}

export function CategoryIcon({ name, size = 20 }: { name: string; size?: number }) {
  switch (name) {
    case 'Sparkles':
      return <Sparkles size={size} />;
    case 'Palette':
      return <Palette size={size} />;
    case 'Cpu':
      return <Cpu size={size} />;
    case 'Share2':
      return <Share2 size={size} />;
    case 'Gamepad2':
      return <Gamepad2 size={size} />;
    case 'CreditCard':
      return <CreditCard size={size} />;
    case 'ShieldCheck':
      return <ShieldCheck size={size} />;
    case 'Film':
      return <Film size={size} />;
    default:
      return <Sparkles size={size} />;
  }
}
