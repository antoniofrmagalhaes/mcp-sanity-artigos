"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Outfit } from "next/font/google";
import { useEffect, useState } from "react";
import Logo from "@/components/logo";
import MobileMenuToggleButton from "@/components/mobile-menu-toggle-button";
import MobileNavigationDrawer from "@/components/mobile-navigation-drawer";
import { siteContent } from "@/content/site-content";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const transparentHeaderRoutes = ["/"];

export default function SiteHeaderV2() {
  const navigationItems = siteContent.layout.header.navItems;
  const pathname = usePathname();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const drawerId = "mobile-navigation-drawer-site-header-v2";
  const contactNavigationItem = navigationItems.find(
    (item) => item.href === "/contato" || item.label.toLowerCase() === "contato",
  ) ?? { href: "/contato", label: "Contato" };
  const centeredNavigationItems = navigationItems.filter(
    (item) => item.href !== contactNavigationItem.href,
  );
  const canUseTransparentHeader = transparentHeaderRoutes.includes(pathname);
  const isTransparentHeader = canUseTransparentHeader && !isScrolled;

  useEffect(() => {
    const updateScrolledState = () => {
      setIsScrolled(window.scrollY > 18);
    };

    updateScrolledState();
    window.addEventListener("scroll", updateScrolledState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrolledState);
    };
  }, []);

  return (
    <header
      key={pathname}
      className={[
        "sticky top-0 z-[90] -mb-[84px] h-[84px] w-full transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300",
        isTransparentHeader
          ? "border-b border-transparent bg-transparent shadow-none backdrop-blur-0"
          : "border-b border-white/10 bg-[#0c0a08]/72 shadow-[0_18px_42px_rgba(0,0,0,0.18)] backdrop-blur-md",
        outfit.className,
      ].join(" ")}
    >
      <div className="mx-auto grid h-full w-full max-w-[1336px] grid-cols-[minmax(180px,1fr)_auto_minmax(180px,1fr)] items-center gap-8 px-4 sm:px-5 md:px-6 lg:px-10 max-[1024px]:flex max-[1024px]:justify-between">
        <Logo />

        <nav className="flex items-center justify-center gap-[38px] max-[1024px]:hidden">
          {centeredNavigationItems.map((item) => (
            <DesktopNavLink
              key={item.label}
              href={item.href}
              label={item.label}
              isActive={pathname === item.href}
            />
          ))}
        </nav>

        <div className="flex justify-end max-[1024px]:hidden">
          <Link
            href={contactNavigationItem.href}
            className={[
              "inline-flex items-center justify-center border px-5 py-[8px] text-[11px] font-normal uppercase tracking-[0.16em] transition-colors duration-200",
              pathname === contactNavigationItem.href
                ? "border-[#f5f0e8] bg-[#f5f0e8] !text-[var(--color-dark-brown)]"
                : "border-white/75 !text-white hover:bg-white hover:!text-[var(--color-dark-brown)]",
            ].join(" ")}
          >
            {contactNavigationItem.label}
          </Link>
        </div>

        <MobileMenuToggleButton
          open={isDrawerOpen}
          controls={drawerId}
          onClick={() => setIsDrawerOpen((currentValue) => !currentValue)}
          className="hidden max-[1024px]:flex"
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
  return (
    <Link
      href={href}
      className={[
        "text-[12px] font-normal uppercase tracking-[0.2em] transition-colors duration-200",
        isActive ? "!text-[#f5f0e8]" : "!text-white/70 hover:!text-white",
      ].join(" ")}
    >
      {label}
    </Link>
  );
}
