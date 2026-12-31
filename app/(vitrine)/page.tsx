'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { HeroShowcase } from '@/components/home/HeroShowcase';
import { NecessaireSection } from '@/components/home/NecessaireSection';
import { useLuminaStore } from '@/context/LuminaStoreContext';
import { flyToBag } from '@/lib/flyToBag';
import { cn, formatBRL } from '@/lib/format';
import { Product } from '@/types/lumina';

export default function HomePage() {
  const { products, addToCart, toggleFavorite, isFavorite, hydrated } = useLuminaStore();
  const [poppingHearts, setPoppingHearts] = useState<Record<string, number>>({});

  const activeProducts = products.filter((p) => p.isActive);
  const featured = activeProducts.slice(0, 8);

  const handleCardAdd = (product: Product, sourceEl: HTMLElement | null) => {
    const firstVariantId = product.variants[0]?.id ?? null;
    flyToBag({
      sourceEl,
      imageSrc: product.imageCutout || product.imageOriginal,
      imageAlt: product.name,
      onLand: () => {
        addToCart(product.id, firstVariantId, 1, { openDrawer: false });
      },
    });
  };

  const handleCardFavorite = (productId: string) => {
    toggleFavorite(productId);
    setPoppingHearts((prev) => ({ ...prev, [productId]: (prev[productId] ?? 0) + 1 }));
  };

  return (
    <div className="bg-blush-50">
      {/* 1. Hero 2.5D/3D — Base: Aero Drift */}
      <HeroShowcase />

      {/* 2. Seção Interativa "Monte sua nécessaire" — Base: Cluley + GSAP */}
      <NecessaireSection />

      {/* 3. Grade de produtos reais (100% visíveis imediatamente) */}
      <section className="lumina-grain mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-rose-gold">
              Catálogo inicial ({activeProducts.length} produtos)
            </p>
            <h2 className="mt-1 font-serif text-4xl font-semibold text-ink">
              Favoritos da <em className="italic font-medium">LUMINÁ</em>
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-rose-500 transition-colors hover:text-plum"
          >
            Ver catálogo completo
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((product) => {
            const fav = hydrated && isFavorite(product.id);
            const popCount = poppingHearts[product.id] ?? 0;
            const outOfStock = product.stock <= 0;

            return (
              <article
                key={product.id}
                className="lumina-card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-rose-gold/45 hover:shadow-[0_22px_48px_-14px_rgba(183,110,88,0.22)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-blush-200/70">
                  <img
                    src={product.imageOriginal}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.badge && (
                    <span className="absolute left-3 top-3 rounded-full bg-pearl/90 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-rose-gold lumina-border-rose-soft">
                      {product.badge}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleCardFavorite(product.id)}
                    aria-label={
                      fav
                        ? `Remover ${product.name} dos favoritos`
                        : `Favoritar ${product.name}`
                    }
                    className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-pearl/90 text-ink transition-transform duration-200 hover:scale-105 hover:bg-pearl cursor-pointer"
                  >
                    <Heart
                      key={popCount}
                      className={cn(
                        'h-4 w-4 transition-colors duration-200',
                        popCount > 0 && 'animate-heart-pop',
                        fav ? 'fill-rose-500 text-rose-500' : 'text-ink-soft'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-rose-gold">
                    {product.brand}
                  </p>
                  <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-ink">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-[11px] text-ink-soft">
                    {product.category}
                    {product.variants.length > 0
                      ? ` · ${product.variants.length} tons`
                      : ''}
                  </p>

                  <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                    <span className="text-base font-extrabold text-plum">
                      {formatBRL(product.price)}
                    </span>
                    <button
                      type="button"
                      disabled={outOfStock}
                      onClick={(e) => {
                        const card = e.currentTarget.closest('article');
                        const img = card?.querySelector('img') ?? e.currentTarget;
                        handleCardAdd(product, img);
                      }}
                      aria-label={`Adicionar ${product.name} à sacola`}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-blush-100 px-3.5 text-xs font-bold text-ink transition-all duration-300 hover:bg-plum hover:text-pearl disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">
                        {outOfStock ? 'Esgotado' : 'Adicionar'}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
