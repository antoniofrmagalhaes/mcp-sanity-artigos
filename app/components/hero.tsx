import CtaButton from "./cta-button";
import { siteContent } from "../content/site-content";
import {
  DEFAULT_HOME_LAYOUT_PALETTE,
  type HomeHeroDividerStyle,
  type HomeLayoutColorToken,
  type HomeLayoutPalette,
  type HomeSectionVariant,
} from "@/app/home-layout/config";

type HeroProps = Readonly<{
  backgroundStyle?: "none" | "foco" | "fill";
  backgroundToken?: HomeLayoutColorToken;
  colorPalette?: HomeLayoutPalette;
  dividerStyle?: HomeHeroDividerStyle;
  variant?: HomeSectionVariant;
}>;

function getHeroDividerClasses(
  dividerStyle: HomeHeroDividerStyle,
  isEditorialVariant: boolean,
) {
  const baseFloatingWrapper = isEditorialVariant
    ? "relative mx-auto mt-4 w-[calc(100%-32px)] max-w-[1180px] sm:w-[min(100%-48px,1180px)]"
    : "absolute bottom-0 left-1/2 w-[calc(100%-32px)] max-w-[920px] -translate-x-1/2 translate-y-1/2 sm:w-[min(100%-48px,920px)]";

  switch (dividerStyle) {
    case "highlight-cards-split":
      return {
        wrapper: `${baseFloatingWrapper} z-20 grid gap-px overflow-hidden border border-[rgba(160,128,93,0.24)] bg-[rgba(160,128,93,0.16)] md:grid-cols-3`,
        item: "flex min-h-[108px] items-center justify-center bg-[#efe4d5] px-7 py-6 text-center",
        text: "type-hero-highlight text-[var(--color-trust)]",
      };
    case "highlight-cards-outline":
      return {
        wrapper: `${baseFloatingWrapper} z-20 grid gap-4 md:grid-cols-3`,
        item: "flex min-h-[108px] items-center justify-center border border-[rgba(160,128,93,0.36)] bg-[rgba(247,241,232,0.72)] px-7 py-6 text-center backdrop-blur-[2px]",
        text: "type-hero-highlight text-[var(--color-trust)]",
      };
    case "highlight-band-dark":
      return {
        wrapper: `${baseFloatingWrapper} z-20 grid overflow-hidden border border-[rgba(247,244,239,0.12)] bg-[var(--color-trust)] shadow-[0_18px_40px_rgba(36,68,62,0.18)] md:grid-cols-3`,
        item: "flex min-h-[108px] items-center justify-center border-b border-[rgba(247,244,239,0.12)] px-7 py-6 text-center last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0",
        text: "type-hero-highlight text-[var(--color-transparency)]",
      };
    case "highlight-list-minimal":
      return {
        wrapper: `${baseFloatingWrapper} z-20 grid border-y border-[rgba(160,128,93,0.32)] bg-[rgba(247,241,232,0.84)] md:grid-cols-3`,
        item: "flex min-h-[84px] items-center justify-center px-6 py-5 text-center border-b border-[rgba(160,128,93,0.22)] last:border-b-0 md:min-h-[92px] md:border-b-0 md:border-r md:last:border-r-0",
        text: "type-action-label text-[var(--color-trust)]",
      };
    case "highlight-cards":
    default:
      return {
        wrapper: `card-surface-warm ${baseFloatingWrapper} z-20 grid overflow-hidden md:grid-cols-3`,
        item: "relative flex min-h-[108px] flex-col justify-center border-b border-[rgba(36,68,62,0.08)] px-7 py-6 text-center last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0",
        text: "type-hero-highlight text-[var(--color-trust)]",
      };
  }
}

function hexToRgbTriplet(value: string) {
  const normalizedValue = value.replace("#", "");
  const isShortHex = normalizedValue.length === 3;
  const safeValue = isShortHex
    ? normalizedValue
        .split("")
        .map((character) => `${character}${character}`)
        .join("")
    : normalizedValue;

  const red = Number.parseInt(safeValue.slice(0, 2), 16);
  const green = Number.parseInt(safeValue.slice(2, 4), 16);
  const blue = Number.parseInt(safeValue.slice(4, 6), 16);

  if ([red, green, blue].some((channel) => Number.isNaN(channel))) {
    return "36 68 62";
  }

  return `${red} ${green} ${blue}`;
}

export default function Hero({
  backgroundStyle = "fill",
  backgroundToken = "trust",
  colorPalette = DEFAULT_HOME_LAYOUT_PALETTE,
  dividerStyle = "highlight-cards",
  variant = "default",
}: HeroProps) {
  const content = siteContent.pages.home.hero;
  const isEditorialVariant = variant === "v1";
  const isImageFocusVariant = variant === "v2";
  const heroDividerClasses = getHeroDividerClasses(dividerStyle, isEditorialVariant);
  const backgroundHex =
    colorPalette[backgroundToken] ?? DEFAULT_HOME_LAYOUT_PALETTE.trust;
  const backgroundRgb = hexToRgbTriplet(backgroundHex);

  return (
    <section
      data-config-hero="home-hero"
      data-config-label="Hero"
      data-default-hero-style="padrao"
      data-default-hero-background-style="fill"
      data-hero-style={isImageFocusVariant ? "estilo_2" : "padrao"}
      data-hero-background-style={backgroundStyle}
      data-layout-variant={variant}
      style={
        {
          "--hero-background-fill": backgroundHex,
          "--hero-background-fill-rgb": backgroundRgb,
          "--hero-background-focus": backgroundHex,
          "--hero-background-focus-rgb": backgroundRgb,
          "--hero-background-none": backgroundHex,
        } as React.CSSProperties
      }
      className={`hero-root relative ${
        isImageFocusVariant
          ? "bg-[linear-gradient(180deg,#f3ede4_0%,#fbf8f2_100%)]"
          : ""
      }`.trim()}
    >
      <div className="hero-stage relative overflow-hidden">
        <div
          className={`hero-content-shell mx-auto grid min-h-[680px] w-full max-w-[1280px] items-center gap-10 px-6 pb-24 pt-18 lg:px-10 lg:pt-24 ${
            isEditorialVariant
              ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.8fr)] lg:pb-20"
              : isImageFocusVariant
                ? "lg:grid-cols-[minmax(340px,0.82fr)_minmax(0,1.08fr)] lg:pb-18"
                : "lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.68fr)] lg:pb-32"
          }`}
        >
          <div
            className={`hero-content relative z-10 ${
              isEditorialVariant ? "max-w-[720px]" : "max-w-[840px]"
            }`}
          >
            <div className="hero-kicker section-kicker-inline">
              <p className="section-kicker-inline-label">
                Advocacia em fami&#769;lia e sucess&#245;es
              </p>
            </div>

            <h1
              className="hero-title type-section-title mt-5 max-w-[880px] text-[var(--color-trust)]"
              style={
                isEditorialVariant
                  ? ({
                      fontFamily: "var(--font-family-sans)",
                      fontWeight: "500",
                    } as React.CSSProperties)
                  : undefined
              }
            >
              {content.title}
            </h1>

            <p className="hero-description type-section-body mt-6 max-w-[580px] text-[rgba(36,68,62,0.74)]">
              {content.description}
            </p>

            <div className="mt-10 flex gap-4">
              <CtaButton
                href={content.cta.href}
                className="shadow-[0_18px_36px_rgba(223,172,102,0.18)]"
              >
                {content.cta.label}
              </CtaButton>
            </div>

            <div className="mt-10 h-px w-28 bg-[linear-gradient(90deg,var(--color-humanity),rgba(203,170,139,0))]" />
          </div>

          <div
            className={`hero-visual relative z-10 hidden shrink-0 lg:flex ${
              isImageFocusVariant ? "justify-start" : "justify-end"
            }`}
          >
            <div
              className={`hero-visual-frame relative ${
                isEditorialVariant
                  ? "max-w-[420px]"
                  : isImageFocusVariant
                    ? "max-w-[520px]"
                    : "max-w-[420px]"
              }`}
            >
              {isImageFocusVariant ? (
                <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(214,178,135,0.26),rgba(214,178,135,0))] blur-2xl" />
              ) : null}

              <img
                src="/hero_no_bg.png"
                alt=""
                aria-hidden="true"
                className={`hero-visual-image h-full w-auto object-contain ${
                  isImageFocusVariant ? "max-h-[620px]" : ""
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {dividerStyle !== "none" ? (
        <div className={heroDividerClasses.wrapper}>
          {content.highlights.map((highlight) => (
            <div key={highlight} className={heroDividerClasses.item}>
              <p className={heroDividerClasses.text}>{highlight}</p>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}
