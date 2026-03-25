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
          className="inline-flex min-w-[220px] items-center justify-center gap-2 rounded-[6px] border-2 border-[var(--color-elegance)] bg-[linear-gradient(180deg,rgba(203,170,139,0.14)_0%,rgba(160,128,93,0.08)_100%)] px-7 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#d8b27d] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_24px_rgba(0,0,0,0.16)] transition-all duration-200 hover:border-[var(--color-humanity)] hover:bg-[linear-gradient(180deg,rgba(203,170,139,0.24)_0%,rgba(160,128,93,0.14)_100%)] hover:text-[#e7c798]"
          style={{
            borderColor: "#a0805d",
            color: "#d8b27d",
          }}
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
