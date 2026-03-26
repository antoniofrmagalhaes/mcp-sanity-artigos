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
            src="/logo.png"
            alt={content.logoAlt}
            width={144}
            height={81}
            className="h-[81px] w-[144px] object-contain"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 text-[11px] text-[var(--color-transparency)] lg:gap-8 lg:text-[12px] md:flex">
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
