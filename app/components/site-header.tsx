"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { siteContent } from "../content/site-content";
import { useHomeLayout } from "@/app/home-layout/context";

export default function SiteHeader() {
  const content = siteContent.layout.header;
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { preset } = useHomeLayout();
  const headerLogoSrc = `/${preset.global.header.vector}`;

  return (
    <header
      data-config-header="site-header"
      data-config-label="Header"
      data-default-header-type="normal"
      data-header-type={preset.global.header.type}
      className="site-header-root border-b border-white/5 bg-[var(--color-trust)]"
    >
      <div className="mx-auto flex h-[82px] w-full max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        <Link href="/" className="flex items-center text-[var(--color-elegance)]">
          <img
            src={headerLogoSrc}
            alt="Nathália de Campos Valadares"
            className="h-16 w-auto"
          />
        </Link>

        <nav className="hidden flex-1 items-center justify-end gap-6 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-transparency)] lg:flex lg:gap-8 lg:text-[12px]">
          {content.navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={getNavItemClassName(item.label)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={isDrawerOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isDrawerOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setIsDrawerOpen((currentValue) => !currentValue)}
          className="flex h-12 w-12 items-center justify-center border border-[var(--color-elegance)] text-[var(--color-transparency)] transition-opacity duration-200 hover:opacity-80 lg:hidden"
        >
          {isDrawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isDrawerOpen ? (
        <div className="lg:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 z-40 bg-[rgba(15,29,26,0.52)]"
          />

          <div
            id="mobile-navigation-drawer"
            className="fixed top-0 right-0 z-50 flex h-dvh w-[min(88vw,360px)] flex-col border-l border-white/10 bg-[var(--color-trust)] px-6 py-6 shadow-[-18px_0_40px_rgba(0,0,0,0.22)]"
          >
            <div className="mb-8 flex items-center justify-between">
              <img
                src={headerLogoSrc}
                alt="Nathália de Campos Valadares"
                className="h-14 w-auto"
              />

              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setIsDrawerOpen(false)}
                className="flex h-11 w-11 items-center justify-center border border-[var(--color-elegance)] text-[var(--color-transparency)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--color-transparency)]">
              {content.navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsDrawerOpen(false)}
                  className={getMobileNavItemClassName(item.label)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function getNavItemClassName(label: string) {
  if (label === "Contato") {
    return "action-base type-action-label cta-outline-dark-surface";
  }

  return "transition-opacity duration-200 hover:opacity-80";
}

function getMobileNavItemClassName(label: string) {
  if (label === "Contato") {
    return "action-base type-action-label cta-outline-dark-surface mt-3 px-5 py-4 text-center";
  }

  return "border-b border-white/10 py-3 transition-opacity duration-200 hover:opacity-80";
}
