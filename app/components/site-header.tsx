import Image from "next/image";
import Link from "next/link";
import CtaButton from "./cta-button";
import { siteContent } from "../content/site-content";

export default function SiteHeader() {
  const content = siteContent.layout.header;

  return (
    <header className="border-b border-white/5 bg-[var(--color-trust)]">
      <div className="mx-auto flex h-[82px] w-full max-w-[1280px] items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center text-[var(--color-elegance)]">
          <Image
            src="/logo-lateral.svg"
            alt={content.logoAlt}
            width={220}
            height={64}
            className="h-[56px] w-auto object-contain lg:h-[64px]"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 text-[11px] uppercase tracking-[0.16em] text-[var(--color-transparency)] md:flex lg:gap-8 lg:text-[12px]">
          {content.navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition-opacity duration-200 hover:opacity-80"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <CtaButton href={content.cta.href}>
          {content.cta.label}
        </CtaButton>
      </div>
    </header>
  );
}
