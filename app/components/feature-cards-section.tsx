import Link from "next/link";
import { ArrowUpRight, CircleAlert, HandCoins, HousePlus, Link2 } from "lucide-react";
import type { StyleSectionLayoutConfig } from "@/app/home-layout/config";
import ConfigurableSection from "./configurable-section";
import { siteContent } from "../content/site-content";

const icons = [CircleAlert, Link2, HandCoins, HousePlus];
const featureCardsHref = "/servicos";
const featureCardsCtaLabel = "Saiba mais";

type FeatureCardsSectionProps = Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
}>;

export default function FeatureCardsSection({
  backgroundStyle = "none",
}: FeatureCardsSectionProps) {
  const content = siteContent.pages.home.featureCards;

  return (
    <ConfigurableSection
      configSection="home-feature-cards"
      configLabel="Cards de destaque"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className="py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="mx-auto max-w-[740px] text-center">
          <p className="type-kicker-centered text-[var(--color-humanity)]">
            {content.eyebrow}
          </p>

          <h2 className="type-section-title mt-4 text-[var(--color-trust)]">
            {content.title}
          </h2>
        </div>

        <div className="mt-14 grid gap-3 lg:grid-cols-4">
          {content.items.map(({ description, title }, index) => {
            const Icon = icons[index];

            return (
              <Link
                key={title}
                href={featureCardsHref}
                aria-label={`${featureCardsCtaLabel} sobre ${title}`}
                className="card-surface-warm-interactive group min-h-[250px] px-5 py-6"
              >
                <div className="flex h-full flex-col">
                  <Icon
                    className="h-11 w-11 text-[var(--color-humanity)]"
                    strokeWidth={1.5}
                  />

                  <h3 className="type-card-title mt-9 max-w-[210px] text-[var(--color-trust)] [--type-card-title-size:24px]">
                    {title}
                  </h3>

                  <p className="type-card-body mt-3 max-w-[220px] flex-1 text-[14px] leading-[1.45] text-[var(--color-lightness)]">
                    {description}
                  </p>

                  <span className="action-base type-action-label action-text-warm mt-6 self-end">
                    {featureCardsCtaLabel}
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      strokeWidth={1.8}
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </ConfigurableSection>
  );
}
