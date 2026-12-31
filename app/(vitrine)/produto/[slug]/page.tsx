import React from 'react';
import { ProductDetailView } from '@/components/product/ProductDetailView';

export default async function ProdutoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetailView slug={slug} />;
}
