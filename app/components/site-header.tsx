import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { siteContent } from "../content/site-content";

export default function SiteHeader() {
  const content = siteContent.layout.header;

  return (
    <header className="border-b border-white/5 bg-[var(--color-trust)]">
      <div className="mx-auto flex h-[82px] w-full max-w-[1280px] items-center justify-between px-6 lg:px-10">
        <a href="#" className="flex items-center text-[var(--color-elegance)]">
          <Image
            src="/logo.png"
            alt={content.logoAlt}
            width={144}
            height={81}
            className="h-[81px] w-[144px] object-contain"
            priority
          />
        </a>

        <nav className="hidden items-center gap-10 text-[12px] text-[var(--color-transparency)] md:flex">
          {content.navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition-opacity duration-200 hover:opacity-80"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={content.cta.href}
          className="inline-flex min-w-[258px] items-center justify-center gap-2 bg-[linear-gradient(180deg,#f0c688_0%,#dfac66_100%)] px-8 py-4 text-[15px] font-medium uppercase tracking-[0.05em] text-[var(--color-trust)] shadow-[0_18px_36px_rgba(223,172,102,0.3)] transition-transform duration-200 hover:translate-y-[-1px]"
        >
          {content.cta.label}
          <ExternalLink
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
            strokeWidth={1.8}
          />
        </a>
      </div>
    </header>
  );
}
