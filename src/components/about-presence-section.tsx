"use client";

import { useState } from "react";
import Image from "next/image";
import { siteContent, type AboutPresenceItem } from "@/content/site-content";
import type { SectionBackgroundStyle, SiteSectionVariant } from "./site-style";
import SharedOverlay from "./shared-overlay";
import { getSectionBackgroundClassName } from "./site-style";

type AboutPresenceVariant = "default" | "v3" | "v5";

function normalizeAboutPresenceVariant(variant: SiteSectionVariant): AboutPresenceVariant {
  if (variant === "v3" || variant === "v5") {
    return variant;
  }

  return "default";
}

function SectionIntro({
  centered = true,
  content,
}: Readonly<{
  centered?: boolean;
  content: typeof siteContent.pages.about.presence;
}>) {
  return (
    <div className={centered ? "mx-auto max-w-[760px] text-center" : "max-w-[540px]"}>
      {centered ? (
        <p className="type-kicker-centered text-[var(--color-kicker-contrast)]">
          {content.eyebrow}
        </p>
      ) : (
        <p className="type-kicker-centered text-left text-[var(--color-kicker-contrast)]">
          {content.eyebrow}
        </p>
      )}

      <h2 className="type-section-title mt-4 text-[var(--color-noir)]">{content.title}</h2>

      <p className="type-section-body mx-auto mt-5 max-w-[680px] text-[rgba(12,10,8,0.72)]">
        {content.description}
      </p>
    </div>
  );
}

function PresenceImageCard({
  item,
  className = "",
  centerImageVertically = false,
  imageClassName = "",
  label = false,
  onOpen,
  sizes,
}: Readonly<{
  item: AboutPresenceItem;
  className?: string;
  centerImageVertically?: boolean;
  imageClassName?: string;
  label?: boolean;
  onOpen: (item: AboutPresenceItem) => void;
  sizes: string;
}>) {
  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className={`group block cursor-pointer overflow-hidden border border-[rgba(160,128,93,0.22)] bg-[rgba(255,255,255,0.34)] text-left shadow-[0_16px_30px_rgba(36,68,62,0.06)] ${className}`.trim()}
      aria-label={`Ampliar imagem: ${item.alt}`}
    >
      <div
        className={`h-full overflow-hidden ${centerImageVertically ? "flex items-center" : ""}`.trim()}
      >
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          sizes={sizes}
          className={`block h-auto w-full transition-opacity duration-200 group-hover:opacity-[0.95] ${imageClassName}`.trim()}
        />
      </div>

      {label ? (
        <div className="border-t border-[rgba(160,128,93,0.18)] px-4 py-3">
          <p className="type-action-label text-[var(--color-elegance)]">{item.label}</p>
        </div>
      ) : null}
    </button>
  );
}

function V2DualParallaxGallery({
  onOpen,
  content,
}: Readonly<{
  onOpen: (item: AboutPresenceItem) => void;
  content: typeof siteContent.pages.about.presence;
}>) {
  const repeatedPresenceItems = [...content.items, ...content.items];

  return (
    <>
      <SectionIntro content={content} />

      <div className="mt-14 space-y-4">
        <div className="about-presence-viewport relative overflow-hidden">
          <div className="about-presence-edge about-presence-edge-left" />
          <div className="about-presence-edge about-presence-edge-right" />

          <div
            className="about-marquee-track flex gap-4"
            style={{ ["--about-marquee-duration" as string]: "44s" }}
          >
            {repeatedPresenceItems.map((item, index) => (
              <PresenceImageCard
                key={`top-${item.src}-${index}`}
                item={item}
                centerImageVertically
                className={`w-[250px] shrink-0 md:w-[320px] ${index % 2 === 0 ? "mt-0" : "mt-8"}`}
                onOpen={onOpen}
                sizes="(max-width: 768px) 68vw, 300px"
              />
            ))}
          </div>
        </div>

        <div className="about-presence-viewport relative overflow-hidden">
          <div className="about-presence-edge about-presence-edge-left" />
          <div className="about-presence-edge about-presence-edge-right" />

          <div
            className="about-marquee-track-reverse flex gap-4"
            style={{ ["--about-marquee-duration" as string]: "50s" }}
          >
            {repeatedPresenceItems.map((item, index) => (
              <PresenceImageCard
                key={`bottom-${item.src}-${index}`}
                item={item}
                centerImageVertically
                className={`w-[220px] shrink-0 md:w-[280px] ${index % 2 === 0 ? "mt-6" : "mt-0"}`}
                onOpen={onOpen}
                sizes="(max-width: 768px) 62vw, 260px"
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function V3SplitVerticalGallery({
  onOpen,
  content,
}: Readonly<{
  onOpen: (item: AboutPresenceItem) => void;
  content: typeof siteContent.pages.about.presence;
}>) {
  const leftColumnItems = content.items.slice(0, 5);
  const rightColumnItems = content.items.slice(5);
  const repeatedLeftColumnItems = [...leftColumnItems, ...leftColumnItems];
  const repeatedRightColumnItems = [...rightColumnItems, ...rightColumnItems];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.92fr)] lg:items-center lg:gap-14">
      <SectionIntro centered={false} content={content} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="about-presence-viewport-y relative h-[560px] overflow-hidden">
          <div className="about-presence-edge-y about-presence-edge-top" />
          <div className="about-presence-edge-y about-presence-edge-bottom" />

          <div
            className="about-marquee-track-y grid gap-4"
            style={{ ["--about-marquee-duration" as string]: "34s" }}
          >
            {repeatedLeftColumnItems.map((item, index) => (
              <PresenceImageCard
                key={`vertical-left-${item.src}-${index}`}
                item={item}
                className="w-full"
                onOpen={onOpen}
                sizes="(max-width: 768px) 88vw, (max-width: 1280px) 32vw, 24vw"
              />
            ))}
          </div>
        </div>

        <div className="about-presence-viewport-y relative hidden h-[560px] overflow-hidden sm:block">
          <div className="about-presence-edge-y about-presence-edge-top" />
          <div className="about-presence-edge-y about-presence-edge-bottom" />

          <div
            className="about-marquee-track-y-reverse grid gap-4"
            style={{ ["--about-marquee-duration" as string]: "39s" }}
          >
            {repeatedRightColumnItems.map((item, index) => (
              <PresenceImageCard
                key={`vertical-right-${item.src}-${index}`}
                item={item}
                className="w-full"
                onOpen={onOpen}
                sizes="(max-width: 1280px) 32vw, 24vw"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function V5InstitutionalTimeline({
  onOpen,
  content,
}: Readonly<{
  onOpen: (item: AboutPresenceItem) => void;
  content: typeof siteContent.pages.about.presence;
}>) {
  const repeatedPresenceItems = [...content.items, ...content.items];

  return (
    <>
      <SectionIntro content={content} />

      <div className="about-presence-viewport relative mt-14 overflow-hidden">
        <div className="pointer-events-none absolute left-0 right-0 top-[7.25rem] z-0 hidden h-px bg-[rgba(160,128,93,0.32)] md:block" />
        <div className="about-presence-edge about-presence-edge-left" />
        <div className="about-presence-edge about-presence-edge-right" />

        <div
          className="about-marquee-track relative z-10 flex gap-5"
          style={{ ["--about-marquee-duration" as string]: "46s" }}
        >
          {repeatedPresenceItems.map((item, index) => (
            <div key={`timeline-${item.src}-${index}`} className="w-[270px] shrink-0 md:w-[300px]">
              <div className="mb-4 hidden h-3 w-3 rounded-full border border-[rgba(160,128,93,0.44)] bg-[var(--color-background)] md:block" />
              <PresenceImageCard
                item={item}
                label
                onOpen={onOpen}
                sizes="(max-width: 768px) 70vw, 300px"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default function AboutPresenceSection({
  backgroundStyle = "none",
  variant = "default",
}: Readonly<{
  backgroundStyle?: SectionBackgroundStyle;
  variant?: SiteSectionVariant;
}>) {
  const safeVariant = normalizeAboutPresenceVariant(variant);
  const content = siteContent.pages.about.presence;
  const [activeItem, setActiveItem] = useState<AboutPresenceItem | null>(null);

  return (
    <>
      <section
        data-layout-variant={safeVariant}
        className={`${getSectionBackgroundClassName(backgroundStyle)} relative isolate overflow-hidden border-t border-[rgba(160,128,93,0.16)] py-16 sm:py-18 md:py-20 lg:py-24`.trim()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,rgba(247,241,232,0.72)_0%,rgba(247,241,232,0.72)_95%,rgba(247,241,232,0)_100%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
          {safeVariant === "default" && (
            <V2DualParallaxGallery onOpen={setActiveItem} content={content} />
          )}
          {safeVariant === "v3" && (
            <V3SplitVerticalGallery onOpen={setActiveItem} content={content} />
          )}
          {safeVariant === "v5" && (
            <V5InstitutionalTimeline onOpen={setActiveItem} content={content} />
          )}
        </div>
      </section>

      <SharedOverlay
        isOpen={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        ariaLabel={activeItem?.alt ?? "Imagem ampliada"}
        closeButtonLabel={content.overlayCloseLabel}
        containerClassName="max-w-[1200px]"
      >
        {activeItem ? (
          <Image
            src={activeItem.src}
            alt={activeItem.alt}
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
