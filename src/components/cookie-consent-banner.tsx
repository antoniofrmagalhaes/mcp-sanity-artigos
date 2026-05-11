"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  readCookieConsent,
  subscribeCookieConsent,
  writeCookieConsent,
  type CookieConsentState,
} from "@/lib/cookie-consent";

const COOKIE_CONSENT_PENDING = "pending";

type CookieConsentSnapshot = CookieConsentState | null | typeof COOKIE_CONSENT_PENDING;

function readPendingCookieConsent(): CookieConsentSnapshot {
  return COOKIE_CONSENT_PENDING;
}

export default function CookieConsentBanner() {
  const consent = useSyncExternalStore<CookieConsentSnapshot>(
    subscribeCookieConsent,
    readCookieConsent,
    readPendingCookieConsent,
  );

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
      className="fixed inset-x-0 bottom-0 z-[70] border-t border-[rgba(245,240,232,0.18)] bg-[var(--color-noir)] px-4 py-5 text-[var(--color-parchment)] shadow-[0_-16px_36px_rgba(12,10,8,0.34)] sm:px-5 md:px-6 lg:px-10"
    >
      <div className="mx-auto flex w-full max-w-[1336px] flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[860px]">
          <p className="section-kicker-inline-label text-[var(--color-muted-gold)]">COOKIES</p>
          <p className="mt-3 max-w-[820px] text-[14px] leading-[1.65] text-[var(--color-parchment)] sm:text-[15px]">
            Utilizamos cookies essenciais para garantir o funcionamento do site. Com seu
            consentimento, também usamos cookies de medição e marketing para analisar desempenho,
            campanhas e aprimorar a experiência de navegação.
          </p>
          <p className="mt-2 flex items-center gap-3 text-[12px] leading-[1.6] text-[rgba(245,240,232,0.7)]">
            <Link
              href="/politica-de-privacidade"
              className="font-medium text-[var(--color-muted-gold)] underline decoration-[rgba(201,169,110,0.42)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
            >
              Política de Privacidade
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/politica-de-cookies"
              className="font-medium text-[var(--color-muted-gold)] underline decoration-[rgba(201,169,110,0.42)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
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
