'use client';

import React from 'react';
import { useLuminaStore } from '@/context/LuminaStoreContext';

export default function PrivacidadePage() {
  const { storeSettings } = useLuminaStore();

  return (
    <div className="bg-blush-50 min-h-[70vh] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <article className="mx-auto max-w-3xl space-y-6">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-rose-gold">
            LGPD &amp; Privacidade
          </p>
          <h1 className="mt-1 font-serif text-4xl sm:text-5xl font-semibold text-ink">
            Política de <em className="italic font-medium">Privacidade</em>
          </h1>
        </div>

        <div className="lumina-card p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-ink-soft">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            1. Quais dados coletamos
          </h2>
          <p>
            Coletamos apenas os dados necessários para organizar sua solicitação
            de pedido e atendimento: nome completo, WhatsApp e, quando você
            escolhe entrega, o endereço informado. Não solicitamos CPF nem dados
            de cartão nesta etapa.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-ink">
            2. Consentimentos separados
          </h2>
          <p>
            A autorização para entrarmos em contato sobre um pedido específico é
            coletada de forma separada do convite opcional para novidades no
            Clube LUMINÁ.
          </p>

          <h2 className="font-serif text-2xl font-semibold text-ink">
            3. Modo protótipo
          </h2>
          <p>
            Nesta versão demonstrativa, seus dados de sacola, pedidos, favoritos
            e sessão ficam salvos localmente no seu navegador (
            <code>localStorage</code>).
          </p>

          <h2 className="font-serif text-2xl font-semibold text-ink">
            4. Exclusão e contato
          </h2>
          <p>
            Você pode sair da conta a qualquer momento ou solicitar revisão,
            exportação ou exclusão dos seus dados entrando em contato pelos
            canais oficiais da {storeSettings.name} (WhatsApp:{' '}
            <strong>{storeSettings.whatsapp}</strong>).
          </p>
        </div>
      </article>
    </div>
  );
}
