'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Product } from '@/data/types';
import { ProductDetailContent } from './ProductModal';
import { useStore } from './StoreProvider';

export function ProductPageClient({ product }: { product: Product }) {
  const { locale, recordProductView } = useStore();
  const BackArrow = locale === 'ar' ? ArrowRight : ArrowLeft;

  useEffect(() => {
    recordProductView(product.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 980 }}>
        <div style={{ marginBottom: '1.1rem' }}>
          <Link href="/#catalog" className="btn-ghost">
            <BackArrow size={16} />
            <span>{locale === 'ar' ? 'العودة إلى الكتالوج' : 'Back to Catalog'}</span>
          </Link>
        </div>

        <div
          style={{
            borderRadius: 24,
            border: '1px solid var(--border-strong)',
            borderTop: `2px solid ${product.brandColor}`,
            background: 'var(--surface-solid)',
            padding: 'clamp(1.2rem, 3vw, 2rem)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <ProductDetailContent product={product} />
        </div>
      </div>
    </section>
  );
}
