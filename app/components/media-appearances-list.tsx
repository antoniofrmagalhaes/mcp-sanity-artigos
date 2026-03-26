'use client';

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Play } from "lucide-react";
import { useState } from "react";
import { useMediaAppearances } from "../hooks/use-media-appearances";
import type { MediaAppearanceItem } from "../content/site-content";

const ITEMS_PER_PAGE = 6;

export default function MediaAppearancesList() {
  const { items, isLoading, isEmpty, error, configured } = useMediaAppearances();
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const visibleItems = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;

  if (isLoading) {
    return (
      <div className="mt-10 border-t border-[rgba(36,68,62,0.08)]">
        <div className="grid gap-8 border-b border-[rgba(36,68,62,0.08)] py-10 lg:grid-cols-[380px_minmax(0,1fr)] lg:items-center lg:gap-10">
          <div className="h-[240px] animate-pulse bg-[rgba(36,68,62,0.08)] sm:h-[300px] lg:h-[320px]" />
          <div>
            <div className="h-3 w-40 animate-pulse bg-[rgba(36,68,62,0.08)]" />
            <div className="mt-5 h-16 w-full max-w-[620px] animate-pulse bg-[rgba(36,68,62,0.08)]" />
            <div className="mt-5 h-24 w-full max-w-[560px] animate-pulse bg-[rgba(36,68,62,0.06)]" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-10 border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] px-8 py-14 text-center shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
        <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-humanity)]">
          Erro ao carregar
        </p>
        <h3 className="mt-4 font-serif text-[34px] leading-[1.02] tracking-[-0.04em] text-[var(--color-trust)]">
          Não foi possível carregar as publicações.
        </h3>
        <p className="mx-auto mt-4 max-w-[620px] text-[16px] leading-[1.75] text-[rgba(36,68,62,0.72)]">
          {configured
            ? error
            : "Sanity ainda não está configurado corretamente para esta página."}
        </p>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="mt-10 border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] px-8 py-14 text-center shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
        <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-humanity)]">
          Acervo vazio
        </p>
        <h3 className="mt-4 font-serif text-[34px] leading-[1.02] tracking-[-0.04em] text-[var(--color-trust)]">
          Nenhuma publicação foi encontrada.
        </h3>
        <p className="mx-auto mt-4 max-w-[620px] text-[16px] leading-[1.75] text-[rgba(36,68,62,0.72)]">
          Cadastre entrevistas, reportagens ou vídeos no Sanity para preencher esta seção.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-10">
      <div className="border-t border-[rgba(36,68,62,0.08)]">
        {visibleItems.map((item) => {
          const isVideo = item.category === "video";

          return (
            <article
              key={`${item.category}-${item.href}`}
              className="grid gap-8 border-b border-[rgba(36,68,62,0.08)] py-10 lg:grid-cols-[380px_minmax(0,1fr)] lg:items-center lg:gap-10"
            >
              <div className="relative overflow-hidden bg-[var(--color-surface)]">
                <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(36,68,62,0.02),rgba(36,68,62,0.12))]" />
                {isVideo ? (
                  <>
                    <div className="absolute inset-0 z-20 bg-black/26" />
                    <div className="absolute inset-0 z-30 flex items-center justify-center">
                      <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.24)]">
                        <div className="absolute h-11 w-11 rounded-full bg-white/34 animate-[ping_1.85s_ease-out_infinite]" />
                        <Play
                          aria-hidden="true"
                          className="relative z-10 ml-0.5 h-5 w-5 fill-[var(--color-trust)] text-[var(--color-trust)]"
                          strokeWidth={1.8}
                        />
                      </div>
                    </div>
                  </>
                ) : null}
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  width={920}
                  height={640}
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="h-[240px] w-full object-cover sm:h-[300px] lg:h-[320px]"
                />
              </div>

              <div className="max-w-[720px]">
                <div className="flex flex-wrap items-center gap-3 text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                  <span>{item.source}</span>
                </div>

                <h3 className="mt-5 font-serif text-[36px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)] lg:text-[44px]">
                  {item.title}
                </h3>

                <p className="mt-5 max-w-[620px] text-[17px] leading-[1.8] text-[rgba(36,68,62,0.72)]">
                  {item.description}
                </p>

                <div className="mt-8 flex justify-start">
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--color-trust)] px-5 py-3 text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-colors duration-200 hover:bg-[rgba(36,68,62,0.06)]"
                  >
                    {item.ctaLabel}
                    <ExternalLink
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.8}
                    />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {hasMore ? (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((current) => current + ITEMS_PER_PAGE)}
            className="inline-flex min-w-64.5 cursor-pointer items-center justify-center gap-2 bg-[linear-gradient(180deg,#f0c688_0%,#dfac66_100%)] px-8 py-4 text-[15px] font-medium uppercase tracking-[0.05em] text-[var(--color-trust)] shadow-[0_4px_10px_rgba(223,172,102,0.22)] transition-[transform,box-shadow] duration-200 hover:translate-y-[-1px] hover:shadow-[0_10px_22px_rgba(223,172,102,0.34)]"
          >
            Mostrar mais
          </button>
        </div>
      ) : (
        <div className="flex justify-center pt-8">
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[rgba(36,68,62,0.48)]">
            Fim das publicações
          </p>
        </div>
      )}
    </div>
  );
}
