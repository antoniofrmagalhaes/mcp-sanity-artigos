import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteContent } from "../content/site-content";
import type {
  HomeSectionVariant,
  StyleSectionLayoutConfig,
} from "@/app/home-layout/config";
import ConfigurableSection from "./configurable-section";

type AsymmetricServiceGridSectionProps = Readonly<{
  variant?: HomeSectionVariant;
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
}>;

export default function AsymmetricServiceGridSection({
  variant = "default",
  backgroundStyle = "foco",
}: AsymmetricServiceGridSectionProps) {
  const content = siteContent.pages.home.asymmetricServiceGrid;
  const isStackedVariant = variant === "v1";

  return (
    <ConfigurableSection
      configSection="home-services"
      configLabel="Servicos"
      defaultBackgroundStyle="foco"
      backgroundStyle={backgroundStyle}
      data-layout-variant={variant}
      className="py-20"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div
          className={`grid gap-3 ${
            isStackedVariant ? "lg:grid-cols-1" : "lg:grid-cols-[3fr_2fr]"
          }`}
        >
          <article className="relative min-h-[274px] overflow-hidden bg-[var(--color-trust)] px-5 py-6 lg:px-9 lg:py-7">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_36%),linear-gradient(180deg,rgba(5,33,38,0.1),rgba(5,33,38,0.1))]" />
            <div className="relative max-w-[560px]">
              <p className="type-kicker-centered text-[#d6b287]">
                {content.topRight.eyebrow}
              </p>

              <h2 className="type-section-title mt-3 max-w-[560px] text-[#f7f4ef]">
                {content.topRight.title}
              </h2>
            </div>
          </article>

          <article className="card-surface-warm min-h-[274px] px-5 py-6 lg:px-6 lg:py-8">
            <div className="flex h-full max-w-[290px] flex-col justify-end">
              <h2 className="type-card-title text-[36px] tracking-[-0.04em] text-[var(--color-trust)]">
                {content.topLeft.title}
              </h2>

              <p className="type-card-body mt-4 text-[15px] leading-[1.5] text-[rgba(36,68,62,0.74)]">
                {content.topLeft.description}
              </p>
            </div>
          </article>
        </div>

        <div
          className={`mt-3 grid gap-3 ${
            isStackedVariant ? "lg:grid-cols-2" : "lg:grid-cols-3"
          }`}
        >
          {content.bottomCards.map((card) => (
            <Link
              key={card.title}
              href={`/servicos#${card.slug}`}
              className="card-surface-warm-interactive group min-h-[242px] px-5 py-6 lg:px-6 lg:py-8"
            >
              <div className="flex h-full flex-col pt-6">
                <h3 className="type-card-title text-[35px] leading-[0.95] tracking-[-0.04em] text-[var(--color-trust)]">
                  {card.title}
                </h3>

                <p className="type-card-body mt-4 flex-1 text-[15px] leading-[1.5] text-[rgba(36,68,62,0.74)]">
                  {card.description}
                </p>

                <span className="action-base type-action-label action-text-warm mt-6 self-end">
                  Saiba mais
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.8}
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            href="/servicos"
            className="action-base type-action-label group text-[var(--color-lightness)] transition-opacity duration-200 hover:opacity-80"
          >
            {content.viewAllLabel}
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.8}
            />
          </Link>
        </div>
      </div>
    </ConfigurableSection>
  );
}
