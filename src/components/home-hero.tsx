"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import CtaButton from "./cta-button";
import { HOME_HERO_V2_SLIDES } from "./home-hero-slides";
import MobileMenuToggleButton from "./mobile-menu-toggle-button";
import MobileNavigationDrawer from "./mobile-navigation-drawer";
import { siteContent } from "@/content/site-content";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const DURATION = 5500;

export default function HomeHero() {
  const content = siteContent.pages.home.hero;
  const pathname = usePathname();
  const navigationItems = siteContent.layout.header.navItems;
  const contactNavigationItem = navigationItems.find(
    (item) => item.href === "/contato" || item.label.toLowerCase() === "contato",
  ) ?? { href: "/contato", label: "Contato" };
  const centeredNavigationItems = navigationItems.filter(
    (item) => item.href !== contactNavigationItem.href,
  );
  const slides = HOME_HERO_V2_SLIDES.map((slide, index) => ({
    ...slide,
    context: content.slideTexts[index]?.context ?? slide.context,
    caption: content.slideTexts[index]?.caption ?? slide.caption,
  }));
  const slideCount = slides.length;
  const [current, setCurrent] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [captionVisible, setCaptionVisible] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const fillsRef = useRef<(HTMLDivElement | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const captionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drawerId = "mobile-navigation-drawer-home-hero";

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMounted(true);
    });

    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const showCurrentSlide = () => {
      setCurrent((previous) => (previous + 1) % slideCount);
    };

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(showCurrentSlide, DURATION);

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
      className={[
        "relative flex h-screen min-h-screen w-screen items-center overflow-hidden bg-[#0c0a08]",
        "max-[760px]:[--hero-left-gutter:32px] max-[760px]:[--hero-right-gutter:32px]",
        outfit.className,
      ].join(" ")}
      style={
        {
          "--hero-left-gutter": "clamp(24px,7vw,132px)",
          "--hero-right-gutter": "clamp(24px,5.5vw,108px)",
        } as CSSProperties
      }
    >
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={`slide-${index}`}
            className={[
              "absolute inset-0 transition-opacity duration-[1400ms] [transition-timing-function:cubic-bezier(0.77,0,0.18,1)]",
              index === current ? "opacity-100" : "opacity-0",
            ].join(" ")}
          >
            <img
              src={slide.src}
              alt={slide.caption}
              className={[
                "h-full w-full object-cover object-top",
                "[filter:brightness(0.36)_saturate(0.55)]",
                "transition-transform duration-[9000ms] [transition-timing-function:cubic-bezier(0.25,0.46,0.45,0.94)]",
                index === current ? "scale-100" : "scale-[1.07]",
              ].join(" ")}
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-0 z-[1] bg-[linear-gradient(100deg,rgba(12,10,8,0.9)_0%,rgba(12,10,8,0.52)_44%,rgba(12,10,8,0.55)_100%)]" />
      <div className="absolute bottom-0 left-0 right-0 z-[1] h-[240px] bg-[linear-gradient(to_top,rgba(12,10,8,0.95),transparent)]" />
      <nav
        className={[
          "absolute left-1/2 top-[58px] z-20 flex -translate-x-1/2 gap-[38px]",
          "transition-opacity duration-1000 delay-[300ms]",
          mounted ? "opacity-100" : "opacity-0",
          "max-[1024px]:hidden",
        ].join(" ")}
      >
        {centeredNavigationItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="text-[12px] font-normal uppercase tracking-[0.2em] !text-white/70 transition-colors duration-200 hover:!text-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div
        className={[
          "absolute left-[var(--hero-left-gutter)] top-[34px] z-20",
          "translate-y-4 transition-all duration-[800ms] delay-[100ms]",
          mounted ? "translate-y-0 opacity-100" : "opacity-0",
          "max-[760px]:top-6",
        ].join(" ")}
      >
        <div
          className={`text-[15px] font-normal uppercase tracking-[0.14em] text-[#f5f0e8] ${cormorantGaramond.className}`}
        >
          {content.brandName}
        </div>
        <div className="mt-[3px] text-[9px] uppercase tracking-[0.22em] text-[#c9a96e]">
          {content.brandSubtitle}
        </div>
      </div>

      <div
        className={[
          "absolute right-[var(--hero-right-gutter)] top-[46px] z-20",
          "transition-opacity duration-1000 delay-[300ms]",
          mounted ? "opacity-100" : "opacity-0",
          "max-[1024px]:hidden",
        ].join(" ")}
      >
        <Link
          href={contactNavigationItem.href}
          className="inline-flex items-center justify-center border border-white/75 px-5 py-[8px] text-[11px] font-normal uppercase tracking-[0.16em] !text-white transition-colors duration-200 hover:bg-white hover:!text-[#24443e]"
        >
          {contactNavigationItem.label}
        </Link>
      </div>
      <div
        className={[
          "absolute right-[var(--hero-right-gutter)] top-6 z-20 hidden",
          "transition-opacity duration-700 delay-[250ms]",
          mounted ? "opacity-100" : "opacity-0",
          "max-[1024px]:flex",
        ].join(" ")}
      >
        <MobileMenuToggleButton
          open={isDrawerOpen}
          controls={drawerId}
          onClick={() => setIsDrawerOpen((currentValue) => !currentValue)}
        />
      </div>

      <div
        className={[
          "absolute left-[var(--hero-left-gutter)] top-1/2 z-10 w-[min(660px,calc(100vw-var(--hero-left-gutter)-var(--hero-right-gutter)-80px))] -translate-y-1/2",
          "max-[760px]:right-[var(--hero-right-gutter)] max-[760px]:w-auto",
        ].join(" ")}
      >
        <div
          className={[
            "mb-[26px] flex translate-y-4 items-center gap-[14px] transition-all duration-[900ms] delay-[350ms]",
            mounted ? "translate-y-0 opacity-100" : "opacity-0",
            "max-[760px]:mb-5",
          ].join(" ")}
        >
          <div className="h-px w-8 shrink-0 bg-[#c9a96e]" />
          <span className="text-[10px] font-normal uppercase tracking-[0.2em] text-[#c9a96e]">
            {content.kicker}
          </span>
        </div>

        <h1
          className={[
            `mb-[22px] text-[clamp(44px,5.8vw,78px)] font-light leading-[1.07] text-[#f5f0e8] ${cormorantGaramond.className}`,
            "translate-y-[22px] transition-all duration-1000 delay-[550ms]",
            mounted ? "translate-y-0 opacity-100" : "opacity-0",
            "max-[1024px]:text-[clamp(36px,9vw,68px)]",
            "max-[760px]:mb-[18px] max-[760px]:text-[clamp(34px,11vw,52px)] max-[760px]:leading-[1.05]",
          ].join(" ")}
        >
          {content.titleLines[0]}
          <br />
          {content.titleLines[1]}
          <br />
          <em className="italic text-[#e8d4a8]">{content.emphasizedTitle}</em>
        </h1>

        <p
          className={[
            "mb-[34px] max-w-[400px] translate-y-4 text-[clamp(13px,1.3vw,15px)] font-light leading-[1.75] text-[rgba(245,240,232,0.55)] transition-all duration-[900ms] delay-[800ms]",
            mounted ? "translate-y-0 opacity-100" : "opacity-0",
            "max-[760px]:mb-6 max-[760px]:max-w-none max-[760px]:text-[14px] max-[760px]:leading-[1.65]",
          ].join(" ")}
        >
          {content.descriptionLines[0]}
          <br />
          {content.descriptionLines[1]}
        </p>

        <div
          className={[
            "flex translate-y-[14px] items-center gap-[30px] pt-7 transition-all duration-[900ms] delay-1000",
            mounted ? "translate-y-0 opacity-100" : "opacity-0",
            "max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-4",
          ].join(" ")}
        >
          <CtaButton
            withIcon={false}
            href={content.primaryCta.href}
            className="shadow-[0_18px_36px_rgba(223,172,102,0.18)]"
          >
            {content.primaryCta.label}
          </CtaButton>
          <Link
            href={content.secondaryCta.href}
            className="border-b border-[rgba(245,240,232,0.25)] pb-[2px] text-[11px] font-normal uppercase tracking-[0.14em] !text-white opacity-70 transition-[opacity,color,border-color] duration-200 hover:border-[rgba(245,240,232,0.7)] hover:!text-[#f5f0e8] hover:opacity-100 max-[760px]:hidden"
          >
            {content.secondaryCta.label}
          </Link>
        </div>
      </div>

      <div
        className={[
          "absolute bottom-[42px] left-[var(--hero-left-gutter)] right-[var(--hero-right-gutter)] z-10 flex flex-wrap items-start gap-y-[14px] gap-x-7",
          "translate-y-4 transition-all duration-[900ms] delay-[1300ms]",
          mounted ? "translate-y-0 opacity-100" : "opacity-0",
          "max-[760px]:hidden",
        ].join(" ")}
      >
        {content.credentials.map((credential, index, array) => (
          <div
            key={credential.label}
            className={[
              "pr-6",
              index > 0 ? "border-l border-[rgba(201,169,110,0.25)] pl-6" : "",
              index === array.length - 1 ? "border-r border-[rgba(201,169,110,0.25)]" : "",
            ].join(" ")}
          >
            <div className="mb-1 text-[9px] uppercase tracking-[0.18em] text-[#c9a96e]">
              {credential.label}
            </div>
            <div
              className={`whitespace-nowrap text-[15px] font-normal tracking-[0.01em] text-[rgba(245,240,232,0.7)] ${cormorantGaramond.className}`}
            >
              {credential.value}
            </div>
          </div>
        ))}
      </div>

      <div
        className={[
          "absolute bottom-[46px] right-[var(--hero-right-gutter)] z-10 text-right transition-opacity duration-700",
          captionVisible ? "opacity-100" : "opacity-0",
          "max-[760px]:hidden",
        ].join(" ")}
      >
        <div className="mb-1 text-[9px] uppercase tracking-[0.18em] text-[#c9a96e]">
          {slides[current]?.context}
        </div>
        <div
          className={`text-[13px] font-light italic text-[rgba(245,240,232,0.45)] ${cormorantGaramond.className}`}
        >
          {slides[current]?.caption}
        </div>
      </div>

      <div className="absolute right-[var(--hero-right-gutter)] top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-[10px] max-[1024px]:right-[3vw] max-[760px]:hidden">
        {slides.map((_, index) => (
          <button
            type="button"
            key={`dot-${index}`}
            className={[
              "relative w-[2px] overflow-hidden rounded-[2px] border-0 p-0 transition-[height,background-color] duration-200",
              index === current
                ? "h-[34px] bg-[rgba(201,169,110,0.32)]"
                : "h-[22px] cursor-pointer bg-[rgba(201,169,110,0.18)] hover:h-[30px]",
            ].join(" ")}
            onClick={() => setCurrent(index)}
            aria-label={`Ir para o slide ${index + 1}`}
          >
            <div
              className="absolute inset-x-0 top-0 h-full rounded-[2px] bg-[#c9a96e] [clip-path:inset(0_0_100%_0)]"
              ref={(element) => {
                fillsRef.current[index] = element;
              }}
            />
          </button>
        ))}
      </div>
      <MobileNavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        pathname={pathname}
        drawerId={drawerId}
      />
    </section>
  );
}
