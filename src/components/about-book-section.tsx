"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { SectionBackgroundStyle, SiteSectionVariant } from "./site-style";
import { siteContent } from "@/content/site-content";
import { getSectionBackgroundClassName } from "./site-style";

type AboutBookVariant = "default" | "v1" | "v2" | "v3" | "v9";

function normalizeAboutBookVariant(variant: SiteSectionVariant): AboutBookVariant {
  if (
    variant === "default" ||
    variant === "v1" ||
    variant === "v2" ||
    variant === "v3" ||
    variant === "v9"
  ) {
    return variant;
  }

  return "default";
}

function BookPurchaseLink() {
  const content = siteContent.pages.about.book.purchaseLink;

  return (
    <a
      href={content.href}
      target="_blank"
      rel="noreferrer"
      className="action-base type-action-label action-text-warm group mt-7 justify-start"
    >
      {content.label}
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
        strokeWidth={1.8}
      />
    </a>
  );
}

export default function AboutBookSection({
  backgroundStyle = "none",
  variant = "default",
}: Readonly<{
  backgroundStyle?: SectionBackgroundStyle;
  variant?: SiteSectionVariant;
}>) {
  const safeVariant = normalizeAboutBookVariant(variant);
  const content = siteContent.pages.about.book;
  const isAuthorityBanner =
    safeVariant === "default" ||
    safeVariant === "v1" ||
    safeVariant === "v2" ||
    safeVariant === "v3";

  if (isAuthorityBanner) {
    return (
      <section
        data-layout-variant={safeVariant}
        className={`${getSectionBackgroundClassName(backgroundStyle)} bg-[var(--color-dark-brown)] py-16 text-[var(--color-parchment)] sm:py-18 md:py-20 lg:py-24`.trim()}
      >
        <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
          {safeVariant === "default" ? (
            <div className="grid gap-10 border border-[rgba(245,240,232,0.2)] p-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(300px,0.52fr)] lg:gap-14 lg:p-5">
              <div className="bg-[rgba(245,240,232,0.96)] px-6 py-8 lg:px-10 lg:py-10">
                <p className="type-kicker-centered text-left text-[var(--color-kicker-contrast)]">
                  {content.eyebrow}
                </p>
                <h2 className="type-section-title mt-4 max-w-[760px] text-[var(--color-trust)]">
                  {content.title}
                </h2>
                <div className="type-section-body mt-8 space-y-5 text-[rgba(36,68,62,0.74)]">
                  {content.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <BookPurchaseLink />
              </div>

              <div className="relative overflow-hidden border border-[rgba(245,240,232,0.24)] bg-[rgba(245,240,232,0.05)] p-3">
                <Image
                  src={content.image.src}
                  alt={content.image.alt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="h-full w-full object-cover"
                />
                <p className="absolute bottom-3 left-3 border border-[rgba(245,240,232,0.26)] bg-[rgba(var(--color-noir-overlay),0.72)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-parchment)]">
                  {content.image.badgeLabel}
                </p>
              </div>
            </div>
          ) : null}

          {safeVariant === "v1" ? (
            <div className="grid gap-6 border-y border-[rgba(245,240,232,0.24)] py-8 lg:grid-cols-[minmax(280px,0.52fr)_minmax(0,0.95fr)] lg:py-10">
              <div className="relative overflow-hidden border border-[rgba(245,240,232,0.24)]">
                <Image
                  src={content.image.src}
                  alt={content.image.alt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(111,81,47,0),rgba(12,10,8,0.84))]" />
              </div>

              <div className="bg-[rgba(245,240,232,0.96)] px-6 py-8 lg:px-10 lg:py-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-kicker-contrast)]">
                  {content.eyebrow}
                </p>
                <h2 className="mt-4 text-[42px] leading-[0.92] tracking-[-0.045em] text-[var(--color-trust)] lg:text-[48px]">
                  {content.title}
                </h2>
                <div className="type-section-body mt-8 space-y-5 text-[rgba(36,68,62,0.74)]">
                  {content.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <BookPurchaseLink />
              </div>
            </div>
          ) : null}

          {safeVariant === "v2" ? (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <article className="relative overflow-hidden border border-[rgba(245,240,232,0.22)] bg-[rgba(245,240,232,0.05)] p-3">
                <Image
                  src={content.image.src}
                  alt={content.image.alt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="h-full w-full object-cover"
                />
              </article>
              <article className="border border-[rgba(245,240,232,0.22)] bg-[rgba(245,240,232,0.96)] px-7 py-8 lg:px-9 lg:py-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-kicker-contrast)]">
                  {content.eyebrow}
                </p>
                <h2 className="type-section-title mt-6 text-[var(--color-trust)]">
                  {content.title}
                </h2>
                <div className="type-section-body mt-8 space-y-5 border-l border-[rgba(160,128,93,0.22)] pl-6 text-[rgba(36,68,62,0.74)]">
                  {content.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <BookPurchaseLink />
              </article>
            </div>
          ) : null}

          {safeVariant === "v3" ? (
            <div className="relative overflow-hidden border border-[rgba(245,240,232,0.22)]">
              <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(320px,0.5fr)]">
                <div className="bg-[rgba(245,240,232,0.96)] px-7 py-8 lg:px-10 lg:py-10">
                  <p className="type-kicker-centered text-left text-[var(--color-kicker-contrast)]">
                    {content.eyebrow}
                  </p>
                  <h2 className="type-section-title mt-5 text-[var(--color-trust)]">
                    {content.title}
                  </h2>
                  <div className="type-section-body mt-8 space-y-5 text-[rgba(36,68,62,0.74)]">
                    {content.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <BookPurchaseLink />
                </div>
                <div className="relative min-h-[300px] border-t border-[rgba(245,240,232,0.22)] lg:border-l lg:border-t-0">
                  <Image
                    src={content.image.src}
                    alt={content.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(111,81,47,0.06),rgba(12,10,8,0.58))]" />
                  <p className="absolute bottom-4 left-4 max-w-[240px] text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-parchment)]">
                    {content.image.supportingLabel}
                  </p>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section
      data-layout-variant={safeVariant}
      className={`${getSectionBackgroundClassName(backgroundStyle)} py-16 sm:py-18 md:py-20 lg:py-24`.trim()}
    >
      <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
        {safeVariant === "v9" ? (
          <div className="border border-[rgba(36,68,62,0.1)] bg-[#f9f4ec]">
            <div className="h-2 w-full bg-[var(--color-trust)]" />
            <div className="grid gap-6 px-7 py-8 lg:grid-cols-[minmax(280px,0.42fr)_minmax(0,1fr)] lg:px-10 lg:py-10">
              <article className="card-surface-warm overflow-hidden p-3">
                <Image
                  src={content.image.src}
                  alt={content.image.alt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="h-full w-full object-cover"
                />
              </article>
              <article>
                <p className="type-kicker-centered text-left text-[var(--color-kicker-contrast)]">
                  {content.eyebrow}
                </p>
                <h2 className="type-section-title mt-5 text-[var(--color-trust)]">
                  {content.title}
                </h2>
                <div className="type-section-body mt-8 space-y-5 text-[rgba(36,68,62,0.76)]">
                  {content.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <BookPurchaseLink />
              </article>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
