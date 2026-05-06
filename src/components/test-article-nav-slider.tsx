"use client";

import { useEffect, useState } from "react";

type SummaryItem = {
  label: string;
  href: string;
};

type TestArticleNavSliderProps = {
  items: SummaryItem[];
};

export default function TestArticleNavSlider({ items }: Readonly<TestArticleNavSliderProps>) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > 280);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <aside
      aria-label="Navegação do artigo"
      className={`fixed left-6 top-1/2 z-40 hidden w-[300px] -translate-y-1/2 border border-[rgba(12,10,8,0.12)] bg-[var(--color-background)] p-4 shadow-[0_12px_24px_rgba(12,10,8,0.08)] transition-all duration-500 min-[1400px]:block ${
        isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 pointer-events-none opacity-0"
      }`}
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-kicker-contrast)]">
        Tópicos
      </p>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="block font-serif text-[14px] leading-[1.35] text-[var(--color-noir)] transition-colors duration-200 hover:text-[var(--color-kicker-contrast)]"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
