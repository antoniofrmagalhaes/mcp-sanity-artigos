import Link from "next/link";
import { siteContent } from "../content/site-content";

export default function SiteHeader() {
  const content = siteContent.layout.header;

  return (
    <header className="border-b border-white/5 bg-[var(--color-trust)]">
      <div className="mx-auto flex h-[82px] w-full max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        <Link href="/" className="flex items-center text-[var(--color-elegance)]">
          <div className="flex h-16 w-16 items-center justify-center rounded-sm border border-[var(--color-elegance)] text-[12px] font-semibold uppercase tracking-[0.24em] text-[var(--color-elegance)]">
            LOGO
          </div>
        </Link>

        <nav className="hidden flex-1 items-center justify-end gap-6 text-[11px] uppercase tracking-[0.16em] text-[var(--color-transparency)] md:flex lg:gap-8 lg:text-[12px]">
          {content.navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={
                item.label === "Contato"
                  ? "border border-[var(--color-transparency)] bg-transparent px-5 py-3 font-medium text-[var(--color-transparency)] transition-opacity duration-200 hover:opacity-80"
                  : "transition-opacity duration-200 hover:opacity-80"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
