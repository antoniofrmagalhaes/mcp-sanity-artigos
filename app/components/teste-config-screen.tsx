"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function TesteConfigScreen() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen]);

  return (
    <section className="flex min-h-dvh w-full items-center justify-center bg-[var(--color-background)]">
      <button
        type="button"
        onClick={() => setIsDrawerOpen(true)}
        className="action-base type-action-label cta-primary-gold min-w-[240px] cursor-pointer"
      >
        configuracoes
      </button>

      {isDrawerOpen ? (
        <>
          <button
            type="button"
            aria-label="Fechar configuracoes"
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 z-40 bg-[rgba(17,27,24,0.34)]"
          />

          <aside className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-[440px] flex-col border-l border-[rgba(36,68,62,0.1)] bg-[#fbfaf7] shadow-[-24px_0_60px_rgba(15,23,42,0.16)]">
            <div className="flex items-center justify-between border-b border-[rgba(36,68,62,0.1)] px-5 py-4">
              <h1 className="text-[18px] font-medium tracking-[-0.03em] text-[var(--color-trust)]">
                configuracoes
              </h1>

              <button
                type="button"
                aria-label="Fechar drawer"
                onClick={() => setIsDrawerOpen(false)}
                className="flex h-11 w-11 items-center justify-center border border-[rgba(36,68,62,0.12)] bg-white text-[var(--color-trust)]"
              >
                <X className="h-4 w-4" strokeWidth={1.9} />
              </button>
            </div>
          </aside>
        </>
      ) : null}
    </section>
  );
}
