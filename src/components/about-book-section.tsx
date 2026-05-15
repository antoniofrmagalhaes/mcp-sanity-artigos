"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { SectionBackgroundStyle } from "./site-style";
import { siteContent } from "@/content/site-content";
import { getSectionBackgroundClassName } from "./site-style";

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
}: Readonly<{
  backgroundStyle?: SectionBackgroundStyle;
}>) {
  const content = siteContent.pages.about.book;

  return (
    <section
      className={`${getSectionBackgroundClassName(backgroundStyle)} bg-[var(--color-dark-brown)] py-16 text-[var(--color-parchment)] sm:py-18 md:py-20 lg:py-24`.trim()}
    >
      <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
        <div className="grid gap-10 border border-[rgba(245,240,232,0.2)] px-6 py-8 shadow-[0_10px_24px_rgba(0,0,0,0.28),0_2px_6px_rgba(0,0,0,0.18)] lg:grid-cols-[minmax(0,0.95fr)_minmax(300px,0.52fr)] lg:gap-14 lg:px-10 lg:py-10">
          <div>
            <p className="type-kicker-centered text-left text-[var(--color-muted-gold)]">
              {content.eyebrow}
            </p>
            <h2 className="type-section-title mt-4 max-w-[760px] text-[var(--color-parchment)]">
              {content.title}
            </h2>
            <div className="type-section-body mt-8 space-y-5 text-[rgba(245,240,232,0.86)]">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <BookPurchaseLink />
          </div>

          <div className="relative overflow-hidden border border-[rgba(245,240,232,0.24)] bg-[rgba(245,240,232,0.05)] p-3 shadow-[0_4px_6px_rgba(0,0,0,0.3),0_1px_3px_rgba(0,0,0,0.24)]">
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
      </div>
    </section>
  );
}
