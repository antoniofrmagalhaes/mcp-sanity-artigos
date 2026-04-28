"use client";

import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useSyncExternalStore } from "react";
import MobileMenuToggleButton from "@/components/mobile-menu-toggle-button";
import { siteContent } from "@/content/site-content";

type MobileNavigationDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
  drawerId: string;
};

const headerLogoSrc = "/logo_letras_bege_dourado_fosco_coruja_dourado_fosco.svg";

export default function MobileNavigationDrawer({
  isOpen,
  onClose,
  pathname,
  drawerId,
}: MobileNavigationDrawerProps) {
  const navItems = siteContent.layout.header.navItems;
  const mobilePrimaryNavItems = navItems.filter((item) => item.label !== "Contato");
  const mobileContactNavItem = navItems.find((item) => item.label === "Contato");
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const portalTarget = typeof document === "undefined" ? null : document.body;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isMounted || !portalTarget) {
    return null;
  }

  return createPortal(
    <div
      className={`lg:hidden ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Fechar menu"
        onClick={onClose}
        tabIndex={isOpen ? 0 : -1}
        className={`fixed inset-0 z-[120] bg-black/62 backdrop-blur-[1px] transition-opacity duration-200 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />

      <div
        id={drawerId}
        role="dialog"
        aria-modal="true"
        aria-label="Navegação principal"
        className={`fixed top-0 right-0 z-[130] flex h-dvh w-[min(88vw,360px)] flex-col border-l border-white/10 bg-[var(--color-trust)] px-6 py-6 shadow-[-18px_0_40px_rgba(0,0,0,0.22)] transition-all duration-300 ${isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
      >
        <div className="mb-8 flex items-center justify-between">
          <Image
            src={headerLogoSrc}
            alt="Nathália de Campos Valadares"
            width={401}
            height={105}
            className="h-14 w-auto"
          />

          <MobileMenuToggleButton
            open
            controls={drawerId}
            onClick={onClose}
            className="h-11 w-11"
            ariaLabelClose="Fechar menu"
          />
        </div>

        <nav className="flex flex-col gap-3 text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--color-transparency)]">
          {mobilePrimaryNavItems.map((item) => (
            <MobileNavLink
              key={item.label}
              href={item.href}
              label={item.label}
              isActive={pathname === item.href}
              isDrawerOpen={isOpen}
              onClick={onClose}
            />
          ))}
        </nav>

        {mobileContactNavItem ? (
          <div className="mt-auto pt-8">
            <MobileNavLink
              href={mobileContactNavItem.href}
              label={mobileContactNavItem.label}
              isActive={pathname === mobileContactNavItem.href}
              isDrawerOpen={isOpen}
              onClick={onClose}
            />
          </div>
        ) : null}
      </div>
    </div>,
    portalTarget,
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
        className="action-base type-action-label cta-outline-dark-surface cta-no-lift w-full px-5 py-4 text-center"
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
    </Link>
  );
}
