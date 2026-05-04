"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import CtaButton from "./cta-button";
import { HOME_HERO_V2_SLIDES } from "./home-hero-slides";
import { siteContent } from "@/content/site-content";

const DURATION = 5500;
const SLIDE_OBJECT_POSITIONS = [
  "center center",
  "center center",
  "center center",
  "center center",
  "center center",
  "center center",
];

export default function HomeHeroV2() {
  const content = siteContent.pages.home.hero;
  const slides = HOME_HERO_V2_SLIDES.map((slide, index) => ({
    ...slide,
    context: content.slideTexts[index]?.context ?? slide.context,
    caption: content.slideTexts[index]?.caption ?? slide.caption,
  }));
  const slideCount = slides.length;
  const [current, setCurrent] = useState(0);
  const [captionVisible, setCaptionVisible] = useState(false);
  const fillsRef = useRef<(HTMLDivElement | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const captionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      setCurrent((previous) => (previous + 1) % slideCount);
    }, DURATION);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [current, slideCount]);

  useEffect(() => {
    fillsRef.current.forEach((fill) => {
      if (!fill) {
        return;
      }

      fill.style.transition = "none";
      fill.style.clipPath = "inset(0 0 100% 0)";
    });

    const activeFill = fillsRef.current[current];
    if (activeFill) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          activeFill.style.transition = `clip-path ${DURATION}ms linear`;
          activeFill.style.clipPath = "inset(0 0 0 0)";
        });
      });
    }

    const resetFrame = requestAnimationFrame(() => {
      setCaptionVisible(false);
    });

    if (captionTimerRef.current) {
      clearTimeout(captionTimerRef.current);
    }

    captionTimerRef.current = setTimeout(() => {
      setCaptionVisible(true);
    }, 500);

    return () => {
      cancelAnimationFrame(resetFrame);

      if (captionTimerRef.current) {
        clearTimeout(captionTimerRef.current);
      }
    };
  }, [current]);

  return (
    <section
      className="hero-root relative bg-[var(--color-background)]"
      data-hero-style="estilo_3"
      data-hero-background-style="fill"
      data-layout-variant="v2-triptych-image-rotator"
    >
      <div className="hero-stage relative min-h-[700px] overflow-hidden lg:min-h-[860px]">
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <div
              key={`slide-${index}`}
              className={[
                "absolute inset-0 transition-opacity duration-[1400ms]",
                "[transition-timing-function:cubic-bezier(0.77,0,0.18,1)]",
                index === current ? "opacity-100" : "opacity-0",
              ].join(" ")}
            >
              <img
                src={slide.src}
                alt={slide.caption}
                style={{ objectPosition: SLIDE_OBJECT_POSITIONS[index] ?? "center center" }}
                className={[
                  "h-full w-full object-cover",
                  "[filter:brightness(0.88)_saturate(0.78)_contrast(0.96)]",
                  "transition-transform duration-[9000ms]",
                  "[transition-timing-function:cubic-bezier(0.25,0.46,0.45,0.94)]",
                  index === current ? "scale-100" : "scale-[1.06]",
                ].join(" ")}
              />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 z-[1] bg-[rgba(247,241,232,0.30)] backdrop-blur-[1px]" />
        <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(247,241,232,0.62)_0%,rgba(247,241,232,0.24)_48%,rgba(36,68,62,0.08)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 z-[1] h-[220px] bg-[linear-gradient(180deg,rgba(247,241,232,0)_0%,rgba(247,241,232,0.92)_100%)]" />

        <div className="hero-content-shell relative z-10 flex min-h-[700px] w-full items-center px-6 pb-44 pt-18 lg:min-h-[860px] lg:px-[5vw] lg:pb-48 lg:pt-24">
          <div className="hero-content max-w-[720px]">
            <div className="hero-kicker section-kicker-inline">
              <p className="section-kicker-inline-label">{content.kicker}</p>
            </div>

            <h1 className="hero-title type-section-title mt-5 max-w-[880px] text-[var(--color-trust)] [--type-section-title-family:var(--font-family-sans)] [--type-section-title-line-height:0.94] [--type-section-title-size:clamp(2.875rem,6vw,5rem)] [--type-section-title-tracking:0] [--type-section-title-weight:500]">
              {content.titleLines[0]}
              <br />
              {content.titleLines[1]}
              <br />
              <span className="text-[var(--color-elegance)]">{content.emphasizedTitle}</span>
            </h1>

            <p className="hero-description type-section-body mt-6 max-w-[580px] text-[rgba(36,68,62,0.74)]">
              {content.descriptionLines[0]}
              <br className="hidden sm:block" /> {content.descriptionLines[1]}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
              <CtaButton href={content.primaryCta.href} withIcon={false}>
                {content.primaryCta.label}
              </CtaButton>
              <Link
                href={content.secondaryCta.href}
                className="action-base type-action-label action-text-warm self-start border-b border-[rgba(160,128,93,0.32)] pb-1 text-[var(--color-elegance)] hover:opacity-80 sm:self-center"
              >
                {content.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute right-6 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-[10px] lg:right-[5vw] max-[760px]:hidden">
          {slides.map((_, index) => (
            <button
              type="button"
              key={`dot-${index}`}
              className={[
                "group relative flex w-6 justify-center border-0 bg-transparent p-0 transition-[height] duration-200",
                index === current ? "h-[34px]" : "h-[22px] cursor-pointer hover:h-[30px]",
              ].join(" ")}
              onClick={() => setCurrent(index)}
              aria-label={`Ir para o slide ${index + 1}`}
            >
              <span
                className={[
                  "absolute top-0 h-full w-[2px] overflow-hidden rounded-[2px] transition-colors duration-200",
                  index === current ? "bg-[rgba(36,68,62,0.28)]" : "bg-[rgba(36,68,62,0.14)]",
                ].join(" ")}
              />
              <div
                className="absolute top-0 h-full w-[2px] rounded-[2px] bg-[var(--color-trust)] [clip-path:inset(0_0_100%_0)]"
                ref={(element) => {
                  fillsRef.current[index] = element;
                }}
              />
            </button>
          ))}
        </div>

        <div
          className={[
            "absolute bottom-36 right-6 z-20 text-right transition-opacity duration-700 lg:right-[5vw]",
            captionVisible ? "opacity-100" : "opacity-0",
            "max-[760px]:hidden",
          ].join(" ")}
        >
          <div className="mb-1 text-[9px] uppercase tracking-[0.18em] text-[var(--color-elegance)]">
            {slides[current]?.context}
          </div>
          <div className="text-[13px] font-light italic text-[rgba(36,68,62,0.52)]">
            {slides[current]?.caption}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 z-20 grid w-full overflow-hidden border-y border-[rgba(160,128,93,0.28)] bg-[var(--card-bg-warm)] md:grid-cols-3">
          {content.highlights.map((highlight) => (
            <div
              key={highlight}
              className="flex min-h-[108px] items-center justify-center border-b border-[rgba(160,128,93,0.18)] px-8 py-7 text-center last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
            >
              <p className="type-hero-highlight text-[var(--color-trust)]">{highlight}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
