'use client';

import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  MessageSquareHeart,
  Package,
  Save,
  ShoppingBag,
} from 'lucide-react';
import { useLuminaStore } from '@/context/LuminaStoreContext';

export default function AdminDashboardPage() {
  const { products, orders, reviews, storeSettings, updateStoreSettings } =
    useLuminaStore();

  const [announcementDraft, setAnnouncementDraft] = useState(
    storeSettings.announcementText
  );

  useEffect(() => {
    setAnnouncementDraft(storeSettings.announcementText);
  }, [storeSettings.announcementText]);

  const activeProducts = products.filter((p) => p.isActive).length;
  const lowStockCount = products.filter((p) => p.stock <= p.lowStockThreshold).length;
  const pendingOrders = orders.filter(
    (o) => o.status === 'novo' || o.status === 'aguardando_contato'
  ).length;
  const pendingReviews = reviews.filter((r) => r.status === 'pendente').length;

  const handleSaveAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    updateStoreSettings({ announcementText: announcementDraft.trim() });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-rose-gold">
          Visão geral
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-ink">
          Painel LUMINÁ
        </h1>
        <p className="mt-1 text-sm text-ink-soft">
          Estrutura base pronta na Etapa 1. As telas completas de pedidos, produtos,
          avaliações, cupons e configurações serão expandidas na Etapa 4.
        </p>
      </div>

      {/* Cards de resumo ao vivo */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lumina-card p-5">
          <div className="flex items-center justify-between text-rose-gold">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em]">
              Produtos ativos
            </span>
            <Package className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-plum">{activeProducts}</p>
        </div>

        <div className="lumina-card p-5">
          <div className="flex items-center justify-between text-warning">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em]">
              Estoque baixo
            </span>
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-plum">{lowStockCount}</p>
        </div>

        <div className="lumina-card p-5">
          <div className="flex items-center justify-between text-rose-500">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em]">
              Pedidos pendentes
            </span>
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-plum">{pendingOrders}</p>
        </div>

        <div className="lumina-card p-5">
          <div className="flex items-center justify-between text-rose-gold">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em]">
              Avaliações pendentes
            </span>
            <MessageSquareHeart className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-plum">{pendingReviews}</p>
        </div>
      </div>

      {/* Teste rápido de sincronização ao vivo com a vitrine */}
      <div className="lumina-card p-6">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Barra de anúncio da vitrine
        </h2>
        <p className="mt-1 text-sm text-ink-soft">
          Altere o texto abaixo e clique em salvar para verificar a sincronização
          instantânea com o topo da vitrine via estado global + <code>localStorage</code>.
        </p>
        <form onSubmit={handleSaveAnnouncement} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={announcementDraft}
            onChange={(e) => setAnnouncementDraft(e.target.value)}
            placeholder="Texto exibido na barra superior..."
            className="h-11 flex-1 rounded-full bg-blush-50 px-5 text-sm text-ink lumina-border-rose focus:bg-pearl focus:outline-none focus:ring-2 focus:ring-rose-500/30"
          />
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-plum px-6 text-xs font-bold uppercase tracking-wider text-pearl transition-colors hover:bg-ink cursor-pointer"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            Salvar anúncio
          </button>
        </form>
      </div>
    </div>
  );
}
