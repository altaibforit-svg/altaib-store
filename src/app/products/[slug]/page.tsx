import React from 'react';
import { notFound } from 'next/navigation';
import { PRODUCTS, getProductBySlug } from '@/data/catalog';
import { STORE_CONFIG } from '@/data/config';
import { ProductPageClient } from '@/components/ProductPageClient';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: STORE_CONFIG.brandAr };
  return {
    title: `${product.name.ar} | ${STORE_CONFIG.brandAr}`,
    description: product.description.ar,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return <ProductPageClient product={product} />;
}
