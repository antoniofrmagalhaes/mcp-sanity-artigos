import CtaButton from "./cta-button";
import { siteContent } from "../content/site-content";
import type {
  HomeSectionVariant,
  StyleSectionLayoutConfig,
} from "@/app/home-layout/config";
import ConfigurableSection from "./configurable-section";

type BackgroundCtaSectionProps = Readonly<{
  variant?: HomeSectionVariant;
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
}>;

export default function BackgroundCtaSection({
  variant = "default",
  backgroundStyle = "none",
}: BackgroundCtaSectionProps) {
  const content = siteContent.pages.home.backgroundCta;
  const isCardVariant = variant === "v1";

  return (
    <ConfigurableSection
      configSection="home-background-cta"
      configLabel="Chamada final"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      data-layout-variant={variant}
      className="relative overflow-hidden"
    >
      <div
        className="relative min-h-[530px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/image_3.png')",
          backgroundPosition: "center 80%",
        }}
      >
        <div className="absolute inset-0 bg-[rgba(14,52,58,0.78)]" />

        <div
          className={`relative mx-auto flex min-h-[440px] w-full max-w-[1280px] items-center px-6 py-16 lg:px-10 ${
            isCardVariant ? "justify-start text-left" : "justify-center text-center"
          }`}
        >
          <div
            className={`${
              isCardVariant
                ? "max-w-[520px] border border-[rgba(247,244,239,0.14)] bg-[rgba(14,52,58,0.52)] p-8 backdrop-blur-[2px] sm:p-10"
                : "max-w-[860px]"
            }`}
          >
            <h2 className="type-section-title text-[#f7f4ef] [text-shadow:0_2px_12px_rgba(0,0,0,0.18)]">
              {content.title}
            </h2>

            <p
              className={`type-section-body mt-6 text-[#f1ebe2] ${
                isCardVariant ? "max-w-[460px]" : "mx-auto max-w-[720px]"
              }`}
            >
              {content.description}
            </p>

            <div className={`mt-10 flex ${isCardVariant ? "justify-start" : "justify-center"}`}>
              <CtaButton href={content.cta.href}>
                {content.cta.label}
              </CtaButton>
            </div>
          </div>
        </div>
      </div>
    </ConfigurableSection>
  );
}
