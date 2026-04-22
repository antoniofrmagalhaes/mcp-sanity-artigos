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
      className="fixed inset-x-0 bottom-0 z-[70] border-t border-[rgba(160,128,93,0.3)] bg-[var(--color-trust)]/98 px-4 py-5 shadow-[0_-16px_36px_rgba(15,29,26,0.28)] backdrop-blur-sm sm:px-6"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[860px]">
          <p className="section-kicker-inline-label text-[var(--color-humanity)]">COOKIES</p>
          <p className="mt-3 max-w-[820px] text-[14px] leading-[1.65] text-[var(--color-transparency)] sm:text-[15px]">
            Utilizamos cookies essenciais para garantir o funcionamento do site. Com seu
            consentimento, também usamos cookies de medição para analisar desempenho e aprimorar a
            experiência de navegação.
          </p>
          <p className="mt-2 flex items-center gap-3 text-[12px] leading-[1.6] text-[rgba(247,244,239,0.74)]">
            <Link
              href="/politica-de-privacidade"
              className="font-medium text-[var(--color-humanity)] underline decoration-[rgba(203,170,139,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
            >
              Política de Privacidade
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/politica-de-cookies"
              className="font-medium text-[var(--color-humanity)] underline decoration-[rgba(203,170,139,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
            >
              Política de Cookies
            </Link>
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
          <button
            type="button"
            onClick={() => setConsentChoice("essential")}
            className="action-base type-action-label cta-outline-dark-surface h-14 w-full cursor-pointer whitespace-nowrap sm:min-w-[248px]"
          >
            Somente Essenciais
          </button>
          <button
            type="button"
            onClick={() => setConsentChoice("accepted")}
            className="action-base type-action-label cta-primary-gold h-14 w-full cursor-pointer whitespace-nowrap sm:min-w-[248px]"
          >
            Aceitar Cookies
          </button>
        </div>
      </div>
    </aside>
  );
}
