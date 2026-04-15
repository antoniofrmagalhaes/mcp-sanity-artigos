'use client';

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { MediaAppearanceItem } from "../content/site-content";
import { useMediaAppearances } from "../hooks/use-media-appearances";

type ActiveVideoOverlay = {
  title: string;
  source: string;
  embedUrl: string;
};

function getYoutubeEmbedUrl(url: string) {
  const normalized = url.trim();

  if (!normalized) {
    return null;
  }

  try {
    const hasProtocol = /^https?:\/\//i.test(normalized);
    const parsedUrl = new URL(hasProtocol ? normalized : `https://${normalized}`);
    const hostname = parsedUrl.hostname.toLowerCase().replace(/^www\./, "");

    if (hostname === "youtu.be") {
      const videoId = parsedUrl.pathname.split("/").filter(Boolean)[0];
      return videoId
        ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`
        : null;
    }

    if (
      hostname === "youtube.com" ||
      hostname === "m.youtube.com" ||
      hostname === "youtube-nocookie.com"
    ) {
      const watchId = parsedUrl.searchParams.get("v");

      if (watchId) {
        return `https://www.youtube.com/embed/${watchId}?autoplay=1&rel=0&modestbranding=1`;
      }

      const pathSegments = parsedUrl.pathname.split("/").filter(Boolean);
      const shortsIndex = pathSegments.indexOf("shorts");

      if (shortsIndex !== -1 && pathSegments[shortsIndex + 1]) {
        return `https://www.youtube.com/embed/${pathSegments[shortsIndex + 1]}?autoplay=1&rel=0&modestbranding=1`;
      }

      const embedIndex = pathSegments.indexOf("embed");

      if (embedIndex !== -1 && pathSegments[embedIndex + 1]) {
        return `https://www.youtube.com/embed/${pathSegments[embedIndex + 1]}?autoplay=1&rel=0&modestbranding=1`;
      }

      const liveIndex = pathSegments.indexOf("live");

      if (liveIndex !== -1 && pathSegments[liveIndex + 1]) {
        return `https://www.youtube.com/embed/${pathSegments[liveIndex + 1]}?autoplay=1&rel=0&modestbranding=1`;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export default function MediaAppearancesList() {
  const { items, isLoading, isLoadingMore, isEmpty, error, hasMore, loadMore } =
    useMediaAppearances();
  const [activeVideo, setActiveVideo] = useState<ActiveVideoOverlay | null>(null);

  useEffect(() => {
    if (!activeVideo) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo]);

  const openVideoOverlay = (item: MediaAppearanceItem) => {
    const embedUrl = getYoutubeEmbedUrl(item.href);

    if (!embedUrl) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }

    setActiveVideo({
      title: item.title,
      source: item.source,
      embedUrl,
    });
  };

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

  if (isEmpty || error) {
    return (
      <div className="mt-10 flex min-h-[340px] items-center justify-center px-6 py-12 text-center sm:min-h-[380px] sm:px-8 lg:min-h-[408px] lg:px-12">
        <div className="mx-auto max-w-[760px]">
          <h3 className="font-serif text-[34px] leading-[1.02] tracking-[-0.04em] text-[var(--color-trust)] sm:text-[42px] lg:text-[48px]">
            Nenhuma publicação foi encontrada.
          </h3>
          <p className="type-section-body mx-auto mt-5 max-w-[620px] text-[rgba(36,68,62,0.72)] sm:text-[17px] lg:text-[18px]">
            Novas entrevistas, reportagens e participações em vídeo serão publicadas em breve.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="mt-10">
        <div className="border-t border-[rgba(36,68,62,0.08)]">
          {items.map((item) => {
            const isVideo = item.category === "video";

            return (
              <article
                key={`${item.category}-${item.href}`}
                className="grid gap-8 border-b border-[rgba(36,68,62,0.08)] py-10 lg:grid-cols-[380px_minmax(0,1fr)] lg:items-center lg:gap-10"
              >
                <div className="relative overflow-hidden bg-[var(--color-surface)]">
                  {isVideo ? (
                    <button
                      type="button"
                      onClick={() => openVideoOverlay(item)}
                      className="group relative block w-full cursor-pointer text-left"
                      aria-label={`Assistir video: ${item.title}`}
                    >
                      <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(36,68,62,0.02),rgba(36,68,62,0.12))]" />
                      <div className="absolute inset-0 z-20 bg-black/26 transition-colors duration-200 group-hover:bg-black/32" />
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
                    <>
                      <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(36,68,62,0.02),rgba(36,68,62,0.12))]" />
                      <Image
                        src={item.thumbnail}
                        alt={item.title}
                        width={920}
                        height={640}
                        sizes="(max-width: 1024px) 100vw, 380px"
                        className="h-[240px] w-full object-cover sm:h-[300px] lg:h-[320px]"
                      />
                    </>
                  )}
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
                      className="action-base type-action-label cta-outline-light"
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
              onClick={() => {
                void loadMore();
              }}
              disabled={isLoadingMore}
              className="action-base type-action-label cta-primary-gold cursor-pointer"
            >
              {isLoadingMore ? "Carregando..." : "Mostrar mais"}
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

      {activeVideo ? (
        <div
          className="fixed inset-0 z-[999] bg-[rgba(8,14,13,0.82)] px-6 py-8 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center border border-white/16 bg-white/8 text-white transition-colors duration-200 hover:bg-white/14"
            aria-label="Fechar video"
          >
            <X className="h-5 w-5" strokeWidth={1.8} />
          </button>

          <div className="mx-auto flex h-full w-full max-w-[1120px] items-center justify-center">
            <div
              className="w-full max-w-[980px] border border-[rgba(247,244,239,0.16)] bg-black/40 shadow-[0_24px_80px_rgba(0,0,0,0.34)]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={activeVideo.embedUrl}
                  title={`${activeVideo.source}: ${activeVideo.title}`}
                  className="absolute inset-0 h-full w-full"
                  loading="eager"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
