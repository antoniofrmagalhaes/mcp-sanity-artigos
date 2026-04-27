"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { siteContent } from "@/content/site-content";

export default function SiteHeader() {
  const content = siteContent.layout.header;
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const pathname = usePathname();
  const headerLogoSrc = "/logo_letras_bege_dourado_fosco_coruja_dourado_fosco.svg";
  const mobilePrimaryNavItems = content.navItems.filter((item) => item.label !== "Contato");
  const mobileContactNavItem = content.navItems.find((item) => item.label === "Contato");
  const portalTarget = typeof document === "undefined" ? null : document.body;
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen]);

  if (pathname === "/") {
    return null;
  }

  return (
    <header className="site-header-root sticky top-0 z-[90] border-b border-white/5 bg-[var(--color-trust)]/95 shadow-[0_10px_24px_rgba(15,29,26,0.08)] backdrop-blur-sm">
      <div className="mx-auto flex h-[82px] w-full max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        <Link href="/" className="flex items-center text-[var(--color-elegance)]">
          <Image
            src={headerLogoSrc}
            alt="Nathália de Campos Valadares"
            width={401}
            height={105}
            className="h-16 w-auto"
          />
        </Link>

        <nav className="hidden flex-1 items-center justify-end gap-6 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-transparency)] lg:flex lg:gap-8 lg:text-[12px]">
          {content.navItems.map((item) => (
            <DesktopNavLink
              key={item.label}
              href={item.href}
              label={item.label}
              isActive={pathname === item.href}
            />
          ))}
        </nav>

        <button
          type="button"
          aria-label={isDrawerOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isDrawerOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setIsDrawerOpen((currentValue) => !currentValue)}
          className="flex h-12 w-12 items-center justify-center border border-[var(--color-elegance)] text-[var(--color-transparency)] transition-all duration-200 hover:-translate-y-px hover:opacity-80 lg:hidden"
        >
          {isDrawerOpen ? (
            <X className="h-5 w-5 transition-transform duration-200" />
          ) : (
            <Menu className="h-5 w-5 transition-transform duration-200" />
          )}
        </button>
      </div>

      {isMounted && portalTarget
        ? createPortal(
            <div
              className={`lg:hidden ${isDrawerOpen ? "pointer-events-auto" : "pointer-events-none"}`}
              aria-hidden={!isDrawerOpen}
            >
              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setIsDrawerOpen(false)}
                tabIndex={isDrawerOpen ? 0 : -1}
                className={`fixed inset-0 z-[120] bg-black/62 backdrop-blur-[1px] transition-opacity duration-200 ${isDrawerOpen ? "opacity-100" : "opacity-0"}`}
              />

              <div
                id="mobile-navigation-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Navegação principal"
                className={`fixed top-0 right-0 z-[130] flex h-dvh w-[min(88vw,360px)] flex-col border-l border-white/10 bg-[var(--color-trust)] px-6 py-6 shadow-[-18px_0_40px_rgba(0,0,0,0.22)] transition-all duration-300 ${isDrawerOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
              >
                <div className="mb-8 flex items-center justify-between">
                  <Image
                    src={headerLogoSrc}
                    alt="Nathália de Campos Valadares"
                    width={401}
                    height={105}
                    className="h-14 w-auto"
                  />

                  <button
                    type="button"
                    aria-label="Fechar menu"
                    tabIndex={isDrawerOpen ? 0 : -1}
                    onClick={() => setIsDrawerOpen(false)}
                    className="flex h-11 w-11 items-center justify-center border border-[var(--color-elegance)] text-[var(--color-transparency)] transition-all duration-200 hover:-translate-y-px hover:opacity-80"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="flex flex-col gap-3 text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--color-transparency)]">
                  {mobilePrimaryNavItems.map((item) => (
                    <MobileNavLink
                      key={item.label}
                      href={item.href}
                      label={item.label}
                      isActive={pathname === item.href}
                      isDrawerOpen={isDrawerOpen}
                      onClick={() => setIsDrawerOpen(false)}
                    />
                  ))}
                </nav>

                {mobileContactNavItem ? (
                  <div className="mt-auto pt-8">
                    <MobileNavLink
                      href={mobileContactNavItem.href}
                      label={mobileContactNavItem.label}
                      isActive={pathname === mobileContactNavItem.href}
                      isDrawerOpen={isDrawerOpen}
                      onClick={() => setIsDrawerOpen(false)}
                    />
                  </div>
                ) : null}
              </div>
            </div>,
            portalTarget,
          )
        : null}
    </header>
  );
}

function DesktopNavLink({
  href,
  label,
  isActive,
}: {
  href: string;
  label: string;
  isActive: boolean;
}) {
  if (label === "Contato") {
    return (
      <Link
        href={href}
        className={`action-base type-action-label cta-outline-dark-surface ${isActive ? "opacity-100" : ""}`}
      >
        {label}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 transition-colors duration-200 hover:text-[var(--color-humanity)] ${isActive ? "text-[var(--color-humanity)]" : ""}`}
    >
      <span>{label}</span>
      <ArrowRight
        className={`h-3.5 w-3.5 transition-all duration-200 ${isActive ? "translate-x-1 opacity-100" : "opacity-0 group-hover:translate-x-1 group-hover:opacity-100"}`}
        aria-hidden="true"
      />
    </Link>
  );
}

function MobileNavLink({
  href,
  label,
  isActive,
  isDrawerOpen,
  onClick,
}: {
  href: string;
  label: string;
  isActive: boolean;
  isDrawerOpen: boolean;
  onClick: () => void;
}) {
  if (label === "Contato") {
    return (
      <Link
        href={href}
        onClick={onClick}
        tabIndex={isDrawerOpen ? 0 : -1}
        className="action-base type-action-label cta-outline-dark-surface w-full px-5 py-4 text-center"
      >
        {label}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      tabIndex={isDrawerOpen ? 0 : -1}
      className={`group flex items-center justify-between border-b border-white/10 py-3 transition-colors duration-200 hover:text-[var(--color-humanity)] ${isActive ? "text-[var(--color-humanity)]" : ""}`}
    >
      <span>{label}</span>
      <ArrowRight
        className={`h-4 w-4 transition-transform duration-200 ${isActive ? "translate-x-1" : "group-hover:translate-x-1"}`}
        aria-hidden="true"
      />
    </Link>
  );
}
