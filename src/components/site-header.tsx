"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import MobileMenuToggleButton from "@/components/mobile-menu-toggle-button";
import MobileNavigationDrawer from "@/components/mobile-navigation-drawer";
import { siteContent } from "@/content/site-content";

export default function SiteHeader() {
  const content = siteContent.layout.header;
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const pathname = usePathname();
  const drawerId = "mobile-navigation-drawer-site-header";
  const headerLogoSrc = "/logo_letras_bege_dourado_fosco_coruja_dourado_fosco.svg";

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

        <MobileMenuToggleButton
          open={isDrawerOpen}
          controls={drawerId}
          onClick={() => setIsDrawerOpen((currentValue) => !currentValue)}
          className="lg:hidden"
        />
      </div>
      <MobileNavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        pathname={pathname}
        drawerId={drawerId}
      />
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
        className={`action-base type-action-label cta-outline-dark-surface cta-no-lift ${isActive ? "opacity-100" : ""}`}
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
    </Link>
  );
}
