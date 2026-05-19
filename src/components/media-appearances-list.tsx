"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Play } from "lucide-react";
import { useState } from "react";
import type { MediaAppearanceItem } from "@/content/site-content";
import SharedOverlay from "./shared-overlay";

type ActiveVideoOverlay = {
  title: string;
  embedUrl: string | null;
  originalHref: string;
};

type ActiveNewsOverlay = {
  title: string;
  imageSrc: string;
};

type MediaAppearancesListProps = {
  items: MediaAppearanceItem[];
};

const PAGE_SIZE = 6;

function normalizeExternalHref(url: string) {
  const normalized = url.trim();

  if (!normalized) {
    return "";
  }

  if (/^https?:\/\//i.test(normalized)) {
    return normalized;
  }

  return `https://${normalized}`;
}

function getYoutubeVideoId(url: string) {
  const normalized = url.trim();

  if (!normalized) {
    return null;
  }

  if (/^[a-zA-Z0-9_-]{11}$/.test(normalized)) {
    return normalized;
  }

  try {
    const hasProtocol = /^https?:\/\//i.test(normalized);
    const parsedUrl = new URL(hasProtocol ? normalized : `https://${normalized}`);
    const hostname = parsedUrl.hostname
      .toLowerCase()
      .replace(/^www\./, "")
      .replace(/^m\./, "");

    if (hostname === "youtu.be") {
      const videoId = parsedUrl.pathname.split("/").filter(Boolean)[0];
      return videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId) ? videoId : null;
    }

    if (hostname === "youtube.com" || hostname === "youtube-nocookie.com") {
      const watchId = parsedUrl.searchParams.get("v") ?? parsedUrl.searchParams.get("vi");

      if (watchId && /^[a-zA-Z0-9_-]{11}$/.test(watchId)) {
        return watchId;
      }

      const pathSegments = parsedUrl.pathname.split("/").filter(Boolean);
      const shortsIndex = pathSegments.indexOf("shorts");
      const shortsId = shortsIndex !== -1 ? pathSegments[shortsIndex + 1] : null;

      if (shortsId && /^[a-zA-Z0-9_-]{11}$/.test(shortsId)) {
        return shortsId;
      }

      const embedIndex = pathSegments.indexOf("embed");
      const embedId = embedIndex !== -1 ? pathSegments[embedIndex + 1] : null;

      if (embedId && /^[a-zA-Z0-9_-]{11}$/.test(embedId)) {
        return embedId;
      }

      const liveIndex = pathSegments.indexOf("live");
      const liveId = liveIndex !== -1 ? pathSegments[liveIndex + 1] : null;

      if (liveId && /^[a-zA-Z0-9_-]{11}$/.test(liveId)) {
        return liveId;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export default function MediaAppearancesList({ items }: MediaAppearancesListProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeVideo, setActiveVideo] = useState<ActiveVideoOverlay | null>(null);
  const [activeNews, setActiveNews] = useState<ActiveNewsOverlay | null>(null);
  const isEmpty = items.length === 0;
  const visibleItems = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;

  const openVideoOverlay = (item: MediaAppearanceItem) => {
    const videoId = getYoutubeVideoId(item.href);
    const embedUrl = videoId
      ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`
      : null;

    setActiveVideo({
      title: item.title,
      embedUrl,
      originalHref: normalizeExternalHref(item.href),
    });
  };

  const openNewsOverlay = (item: MediaAppearanceItem) => {
    setActiveNews({
      title: item.title,
      imageSrc: item.thumbnail,
    });
  };

  if (isEmpty) {
    return (
      <div className="card-surface-document card-shadow-md mt-12 flex min-h-[340px] items-center justify-center px-6 py-12 text-center sm:min-h-[380px] sm:px-8 lg:min-h-[408px] lg:px-12">
        <div className="mx-auto max-w-[760px]">
          <h3 className="type-section-title text-[var(--color-noir)]">
            Nenhuma publicação foi encontrada.
          </h3>
          <p className="type-section-body mx-auto mt-5 max-w-[620px] text-[rgba(12,10,8,0.7)]">
            Novas entrevistas, reportagens e participações em vídeo serão publicadas em breve.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="mt-12 md:mt-14">
        <div className="border-t border-[rgba(12,10,8,0.1)]">
          {visibleItems.map((item, index) => {
            const isVideo = item.category === "video";

            return (
              <article
                key={`${item.category}-${item.href}-${index}`}
                className="grid gap-5 border-b border-[rgba(12,10,8,0.1)] py-10 md:gap-6 lg:grid-cols-[380px_minmax(0,1fr)] lg:items-center lg:gap-10"
              >
                <div className="card-shadow-md relative overflow-hidden border border-[rgba(12,10,8,0.1)] bg-[var(--color-document)]">
                  {isVideo ? (
                    <button
                      type="button"
                      onClick={() => openVideoOverlay(item)}
                      className="group relative block w-full cursor-pointer text-left"
                      aria-label={`Assistir video: ${item.title}`}
                    >
                      <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(12,10,8,0.02),rgba(12,10,8,0.14))]" />
                      <div className="absolute inset-0 z-20 bg-black/26 transition-colors duration-200 group-hover:bg-black/32" />
                      <div className="absolute inset-0 z-30 flex items-center justify-center">
                        <div className="button-shadow-pressable relative flex h-14 w-14 items-center justify-center rounded-full bg-white">
                          <div className="absolute h-11 w-11 rounded-full bg-white/34 animate-[ping_1.85s_ease-out_infinite]" />
                          <Play
                            aria-hidden="true"
                            className="relative z-10 ml-0.5 h-5 w-5 fill-[var(--color-trust)] text-[var(--color-trust)]"
                            strokeWidth={1.8}
                          />
                        </div>
                      </div>
                      <Image
                        src={item.thumbnail}
                        alt={item.title}
                        width={920}
                        height={640}
                        sizes="(max-width: 1024px) 100vw, 380px"
                        className="h-[240px] w-full object-cover sm:h-[300px] lg:h-[320px]"
                      />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openNewsOverlay(item)}
                      className="group relative block w-full cursor-pointer text-left"
                      aria-label={`Ampliar imagem da publicação: ${item.title}`}
                    >
                      <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(12,10,8,0.02),rgba(12,10,8,0.14))]" />
                      <Image
                        src={item.thumbnail}
                        alt={item.title}
                        width={920}
                        height={640}
                        sizes="(max-width: 1024px) 100vw, 380px"
                        className="h-[240px] w-full object-cover transition-opacity duration-200 group-hover:opacity-95 sm:h-[300px] lg:h-[320px]"
                      />
                    </button>
                  )}
                </div>

                <div className="max-w-[720px]">
                  <div className="flex flex-wrap items-center gap-3 text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-kicker-contrast)]">
                    <span>{item.source}</span>
                  </div>

                  <h3 className="mt-5 font-serif text-[34px] leading-[1.02] tracking-[-0.04em] text-[var(--color-noir)] lg:text-[42px]">
                    {item.title}
                  </h3>

                  <p className="mt-5 max-w-[620px] text-[17px] leading-[1.8] text-[rgba(12,10,8,0.7)]">
                    {item.description}
                  </p>

                  <div className="mt-8 flex justify-end lg:justify-start">
                    <Link
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="action-base type-action-label cta-outline-light button-shadow-pressable"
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
              onClick={() =>
                setVisibleCount((current) => Math.min(current + PAGE_SIZE, items.length))
              }
              className="action-base type-action-label action-text-contrast cursor-pointer [--type-action-label-tracking:0.22em]"
            >
              Mostrar mais
            </button>
          </div>
        ) : (
          <div className="flex justify-center pt-8">
            <p className="type-action-label text-[var(--color-kicker-contrast)] [--type-action-label-tracking:0.22em]">
              Fim das publicações
            </p>
          </div>
        )}
      </div>

      <SharedOverlay
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        ariaLabel={activeVideo?.title ?? "Video"}
        closeButtonLabel="Fechar video"
        containerClassName="max-w-[1120px]"
        panelClassName="w-full max-w-[980px] border border-[rgba(247,244,239,0.16)] bg-black/40 shadow-[0_24px_80px_rgba(0,0,0,0.34)]"
      >
        {activeVideo ? (
          activeVideo.embedUrl ? (
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={activeVideo.embedUrl}
                title={activeVideo.title}
                className="absolute inset-0 h-full w-full"
                loading="eager"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center gap-5 px-6 py-10 text-center text-[var(--color-transparency)]">
              <p className="type-section-body max-w-[680px] text-[var(--color-transparency)]">
                Esta URL nao e um link direto de video do YouTube para incorporacao.
              </p>
              {activeVideo.originalHref ? (
                <a
                  href={activeVideo.originalHref}
                  target="_blank"
                  rel="noreferrer"
                  className="action-base type-action-label cta-outline-light button-shadow-pressable"
                >
                  Abrir no YouTube
                  <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                </a>
              ) : null}
            </div>
          )
        ) : null}
      </SharedOverlay>

      <SharedOverlay
        isOpen={Boolean(activeNews)}
        onClose={() => setActiveNews(null)}
        ariaLabel={activeNews?.title ?? "Imagem ampliada"}
        closeButtonLabel="Fechar imagem ampliada"
        containerClassName="max-w-[1200px]"
      >
        {activeNews ? (
          <Image
            src={activeNews.imageSrc}
            alt={activeNews.title}
            width={1600}
            height={1200}
            sizes="92vw"
            className="max-h-[82vh] w-auto max-w-[92vw] object-contain shadow-[0_24px_80px_rgba(0,0,0,0.34)]"
            priority
          />
        ) : null}
      </SharedOverlay>
    </>
  );
}
