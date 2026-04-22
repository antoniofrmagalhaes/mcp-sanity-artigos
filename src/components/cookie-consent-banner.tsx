"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  readCookieConsent,
  subscribeCookieConsent,
  writeCookieConsent,
  type CookieConsentState,
} from "@/lib/cookie-consent";

export default function CookieConsentBanner() {
  const consent = useSyncExternalStore(subscribeCookieConsent, readCookieConsent, () => null);

  const setConsentChoice = (value: CookieConsentState) => {
    writeCookieConsent(value);
  };

  if (consent !== null) {
    return null;
  }

  return (
    <aside
      role="dialog"
      aria-live="polite"
      aria-label="Preferências de cookies"
      className="fixed inset-x-0 bottom-0 z-[70] border-t border-[rgba(160,128,93,0.3)] bg-[var(--color-trust)]/98 px-6 py-5 shadow-[0_-16px_36px_rgba(15,29,26,0.28)] backdrop-blur-sm"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[860px]">
          <p className="section-kicker-inline-label text-[var(--color-humanity)]">COOKIES</p>
          <p className="mt-3 max-w-[820px] text-[14px] leading-[1.65] text-[var(--color-transparency)] sm:text-[15px]">
            Usamos cookies essenciais para o funcionamento do site e, com sua autorização, cookies
            de medição para melhorar desempenho e conteúdo. Você pode escolher agora.
          </p>
          <p className="mt-2 text-[12px] leading-[1.6] text-[rgba(247,244,239,0.74)]">
            Detalhes na{" "}
            <Link
              href="/politica-de-privacidade"
              className="font-medium text-[var(--color-humanity)] underline decoration-[rgba(203,170,139,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
            >
              Política de Privacidade
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => setConsentChoice("essential")}
            className="action-base type-action-label cta-outline-dark-surface w-full sm:w-auto"
          >
            Somente Essenciais
          </button>
          <button
            type="button"
            onClick={() => setConsentChoice("accepted")}
            className="action-base type-action-label cta-primary-gold w-full sm:w-auto"
          >
            Aceitar Cookies
          </button>
        </div>
      </div>
    </aside>
  );
}
