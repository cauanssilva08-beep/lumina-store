'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ExternalLink,
  LayoutDashboard,
  Menu,
  MessageSquareHeart,
  Package,
  RotateCcw,
  Settings,
  ShieldAlert,
  ShoppingBag,
  Tag,
  X,
} from 'lucide-react';
import { useLuminaStore } from '@/context/LuminaStoreContext';
import { cn } from '@/lib/format';

const ADMIN_NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/pedidos', label: 'Pedidos', icon: ShoppingBag },
  { href: '/admin/produtos', label: 'Produtos', icon: Package },
  { href: '/admin/avaliacoes', label: 'Avaliações', icon: MessageSquareHeart },
  { href: '/admin/cupons', label: 'Cupons', icon: Tag },
  { href: '/admin/configuracoes', label: 'Configurações', icon: Settings },
] as const;

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const { resetDemoData } = useLuminaStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleReset = () => {
    if (
      window.confirm(
        'Restaurar todos os dados demonstrativos (produtos, pedidos, avaliações, cupons e configurações)?'
      )
    ) {
      resetDemoData();
    }
  };

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav aria-label="Menu do painel" className="flex flex-col gap-1">
      {ADMIN_NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === '/admin'
            ? pathname === '/admin'
            : pathname?.startsWith(item.href) ?? false;

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              'flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-colors min-h-[44px]',
              active
                ? 'bg-blush-100 text-plum lumina-border-rose-soft'
                : 'text-ink-soft hover:bg-blush-50 hover:text-ink'
            )}
          >
            <Icon
              className={cn('h-4 w-4 shrink-0', active ? 'text-rose-500' : 'text-rose-gold')}
              aria-hidden="true"
            />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-blush-50 text-ink lg:flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col border-r border-rose-gold/15 bg-pearl">
        <div className="flex h-[72px] items-center justify-between border-b border-rose-gold/12 px-5">
          <Link href="/admin" className="flex flex-col leading-none">
            <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-ink">
              LUMINÁ
            </span>
            <span className="mt-0.5 text-[9px] font-extrabold uppercase tracking-[0.22em] text-rose-gold">
              Painel da Lojista
            </span>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto lumina-scroll p-4">
          {renderNavLinks()}
        </div>

        <div className="border-t border-rose-gold/12 p-4 space-y-2">
          <Link
            href="/"
            className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-plum text-xs font-bold text-pearl transition-colors hover:bg-ink"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Ver Vitrine
          </Link>
          <button
            type="button"
            onClick={handleReset}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-blush-100 text-xs font-bold text-ink-soft transition-colors hover:bg-blush-200 hover:text-ink cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Resetar demo
          </button>
        </div>
      </aside>

      {/* Drawer Mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu do painel"
        >
          <div
            className="animate-overlay-in absolute inset-0 bg-plum/35 backdrop-blur-[2px]"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="animate-drawer-left-in relative flex h-full w-[82%] max-w-[290px] flex-col bg-pearl lumina-shadow-lg">
            <div className="flex h-[68px] items-center justify-between border-b border-rose-gold/12 px-5">
              <div className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-ink">
                  LUMINÁ
                </span>
                <span className="mt-0.5 text-[9px] font-extrabold uppercase tracking-[0.22em] text-rose-gold">
                  Painel da Lojista
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Fechar menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blush-100 text-ink cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {renderNavLinks(() => setSidebarOpen(false))}
            </div>
            <div className="border-t border-rose-gold/12 p-4 space-y-2">
              <Link
                href="/"
                onClick={() => setSidebarOpen(false)}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-plum text-xs font-bold text-pearl"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Ver Vitrine
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  handleReset();
                }}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-blush-100 text-xs font-bold text-ink-soft cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Resetar demo
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Conteúdo Principal */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex min-h-[68px] flex-wrap items-center justify-between gap-3 border-b border-rose-gold/15 bg-pearl/90 px-4 py-2.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Abrir menu do painel"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blush-100 text-ink lg:hidden cursor-pointer shrink-0"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="inline-flex items-center gap-2 rounded-full bg-blush-100 px-3 py-1.5 text-[11px] font-semibold text-ink-soft lumina-border-rose-soft">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-warning" aria-hidden="true" />
              <span className="truncate">
                Modo Demo — na versão final protegido por login da lojista
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full border border-rose-gold/25 px-3.5 text-xs font-bold text-ink-soft transition-colors hover:bg-blush-100 hover:text-ink cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Resetar
            </button>
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-plum px-4 text-xs font-bold text-pearl transition-colors hover:bg-ink"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Ver Vitrine
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
