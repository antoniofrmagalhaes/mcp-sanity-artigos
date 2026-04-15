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
    ? "absolute bottom-0 left-1/2 z-20 w-[calc(100%-32px)] max-w-[1180px] -translate-x-1/2 translate-y-1/2 sm:w-[min(100%-48px,1180px)]"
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

function isFloatingHeroDivider(dividerStyle: HomeHeroDividerStyle) {
  return (
    dividerStyle === "highlight-cards" ||
    dividerStyle === "highlight-cards-split" ||
    dividerStyle === "highlight-cards-outline" ||
    dividerStyle === "highlight-band-dark" ||
    dividerStyle === "highlight-list-minimal"
  );
}

function renderNonFloatingHeroDivider(
  dividerStyle: HomeHeroDividerStyle,
  highlights: string[],
) {
  if (dividerStyle === "authority-rule") {
    return (
      <div className="relative z-20 mt-4 px-6 sm:px-8 lg:px-10" aria-hidden="true">
        <div className="mx-auto w-full max-w-[1280px] border-b border-[var(--color-trust)]" />
      </div>
    );
  }

  if (dividerStyle === "icon-repeat-band") {
    return (
      <div
        className="hero-icon-repeat-band relative z-20 mt-2 border-y border-[rgba(36,68,62,0.18)] bg-[rgba(247,241,232,0.72)]"
        aria-hidden="true"
      >
        <div
          className="h-[84px] w-full bg-repeat-x bg-center opacity-70 sm:h-[96px]"
          style={{
            backgroundImage: "url('/icon.svg')",
            backgroundSize: "auto 54px",
          }}
        />
      </div>
    );
  }

  if (dividerStyle === "icon-repeat-band-dark") {
    return (
      <div
        className="relative z-20 mt-2 border-y border-[rgba(247,244,239,0.2)] bg-[var(--color-trust)]"
        aria-hidden="true"
      >
        <div
          className="h-[86px] w-full bg-repeat-x bg-center opacity-35 sm:h-[98px]"
          style={{
            backgroundImage: "url('/icon.svg')",
            backgroundSize: "auto 56px",
          }}
        />
      </div>
    );
  }

  if (dividerStyle === "icon-repeat-strip-thin") {
    return (
      <div
        className="relative z-20 mt-3 border-y border-[rgba(160,128,93,0.34)] bg-[rgba(232,220,203,0.56)]"
        aria-hidden="true"
      >
        <div
          className="h-[52px] w-full bg-repeat-x bg-center opacity-45"
          style={{
            backgroundImage: "url('/icon.svg')",
            backgroundSize: "auto 26px",
          }}
        />
      </div>
    );
  }

  if (dividerStyle === "editorial-triptych") {
    return (
      <div className="relative z-20 mt-5 border-y border-[rgba(160,128,93,0.28)] bg-[var(--card-bg-warm)]">
        <div className="mx-auto grid w-full max-w-[1280px] md:grid-cols-3">
          {highlights.map((highlight) => (
            <div
              key={highlight}
              className="flex min-h-[108px] items-center justify-center border-b border-[rgba(160,128,93,0.18)] px-8 py-7 text-center last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
            >
              <p className="type-hero-highlight text-[var(--color-trust)]">{highlight}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (dividerStyle === "asymmetric-highlight-panel") {
    const [firstHighlight, secondHighlight, thirdHighlight] = highlights;

    return (
      <div className="relative z-20 mt-6 px-6 sm:px-8 lg:px-10">
        <div className="mx-auto grid w-full max-w-[1280px] overflow-hidden border border-[rgba(160,128,93,0.26)] bg-[rgba(247,241,232,0.74)] md:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
          <div className="flex min-h-[168px] items-center border-b border-[rgba(160,128,93,0.18)] px-8 py-8 md:min-h-[196px] md:border-b-0 md:border-r">
            <p className="font-serif text-[28px] leading-[1.02] tracking-[-0.04em] text-[var(--color-trust)] sm:text-[34px]">
              {firstHighlight}
            </p>
          </div>

          <div className="grid">
            <div className="flex min-h-[84px] items-center border-b border-[rgba(160,128,93,0.18)] px-8 py-6">
              <p className="type-hero-highlight text-[var(--color-trust)]">{secondHighlight}</p>
            </div>
            <div className="flex min-h-[84px] items-center px-8 py-6">
              <p className="type-hero-highlight text-[var(--color-trust)]">{thirdHighlight}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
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
  const isVideoBackgroundVariant = variant === "v3" || variant === "v4" || variant === "v5";
  const heroVideoSource =
    variant === "v4"
      ? "/hero-15mb-bg.mp4"
      : variant === "v5"
        ? "/C0113_compressed.mp4"
        : "/hero_bg.mp4";
  const videoOverlayClassName =
    variant === "v5" ? "bg-[rgba(247,244,239,0.72)]" : "bg-[rgba(247,241,232,0.64)]";
  const usesEditorialLayout = isEditorialVariant || isVideoBackgroundVariant;
  const heroDividerClasses = getHeroDividerClasses(dividerStyle, usesEditorialLayout);
  const usesFloatingDivider = isFloatingHeroDivider(dividerStyle);
  const backgroundHex =
    colorPalette[backgroundToken] ?? DEFAULT_HOME_LAYOUT_PALETTE.trust;
  const backgroundRgb = hexToRgbTriplet(backgroundHex);

  return (
    <section
      data-config-hero="home-hero"
      data-config-label="Hero"
      data-default-hero-style="padrao"
      data-default-hero-background-style="fill"
      data-hero-style={
        isImageFocusVariant
          ? "estilo_2"
          : isVideoBackgroundVariant
            ? "estilo_3"
            : "padrao"
      }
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
        {isVideoBackgroundVariant ? (
          <>
            <video
              className="hero-video-background absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            >
              <source src={heroVideoSource} type="video/mp4" />
            </video>
            <div className={`hero-video-overlay absolute inset-0 ${videoOverlayClassName}`} />
          </>
        ) : null}

        <div
          className={`hero-content-shell mx-auto grid min-h-[680px] w-full max-w-[1280px] items-center gap-10 px-6 pb-24 pt-18 lg:px-10 lg:pt-24 ${
            usesEditorialLayout
              ? usesFloatingDivider
                ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.8fr)] lg:pb-32"
                : "lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.8fr)] lg:pb-20"
              : isImageFocusVariant
                ? "lg:grid-cols-[minmax(340px,0.82fr)_minmax(0,1.08fr)] lg:pb-18"
                : usesFloatingDivider
                  ? "lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.68fr)] lg:pb-32"
                  : "lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.68fr)] lg:pb-18"
          }`}
        >
          <div
            className={`hero-content relative z-10 ${
              usesEditorialLayout ? "max-w-[720px]" : "max-w-[840px]"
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
                usesEditorialLayout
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
                usesEditorialLayout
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

      {dividerStyle !== "none" && usesFloatingDivider ? (
        <div className={heroDividerClasses.wrapper}>
          {content.highlights.map((highlight) => (
            <div key={highlight} className={heroDividerClasses.item}>
              <p className={heroDividerClasses.text}>{highlight}</p>
            </div>
          ))}
        </div>
      ) : null}

      {!usesFloatingDivider ? renderNonFloatingHeroDivider(dividerStyle, content.highlights) : null}
    </section>
  );
}
