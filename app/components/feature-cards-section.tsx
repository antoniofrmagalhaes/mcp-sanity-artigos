import { CircleAlert, HandCoins, HousePlus, Link2 } from "lucide-react";
import type { StyleSectionLayoutConfig } from "@/app/home-layout/config";
import ConfigurableSection from "./configurable-section";
import { siteContent } from "../content/site-content";

const icons = [CircleAlert, Link2, HandCoins, HousePlus];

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
        <div className="mx-auto max-w-[760px] text-center">
          <p className="type-kicker-centered text-[var(--color-humanity)]">
            {content.eyebrow}
          </p>

          <h2 className="type-section-title mt-4 text-[var(--color-trust)]">
            <span className="block whitespace-nowrap">
              {content.title.replace(" com visão integral", "")}
            </span>
            <span className="block whitespace-nowrap">com visão integral</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-3 lg:grid-cols-4">
          {content.items.map(({ description, title }, index) => {
            const Icon = icons[index];

            return (
              <article
                key={title}
                className="card-surface-warm min-h-[250px] px-5 py-6"
              >
                <Icon
                  className="h-11 w-11 text-[var(--color-humanity)]"
                  strokeWidth={1.5}
                />

                <h3 className="type-card-title mt-9 max-w-[210px] text-[23px] text-[var(--color-trust)]">
                  {title}
                </h3>

                <p className="type-card-body mt-3 max-w-[220px] text-[14px] leading-[1.45] text-[var(--color-lightness)]">
                  {description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </ConfigurableSection>
  );
}
