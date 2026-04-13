import Link from "next/link";
import type { StyleSectionLayoutConfig } from "@/app/home-layout/config";
import ConfigurableSection from "./configurable-section";
import { siteContent } from "../content/site-content";

type TexturedMessageBandProps = Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
}>;

export default function TexturedMessageBand({
  backgroundStyle = "none",
}: TexturedMessageBandProps) {
  const content = siteContent.pages.home.texturedMessageBand;

  return (
    <ConfigurableSection
      configSection="home-message-band"
      configLabel="Faixa institucional"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className="relative overflow-hidden bg-[var(--color-trust)] py-22"
    >
      <div className="absolute inset-0 opacity-35">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundPosition: "0 0, 18px 18px",
            backgroundSize: "36px 36px",
          }}
        />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,40,45,0.18)_0%,rgba(3,40,45,0.1)_100%)]" />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 text-center lg:px-10">
        <p className="type-kicker-centered text-[#d8b68a]">
          {content.eyebrow}
        </p>

        <h2 className="type-section-title mt-4 text-[#f7f4ef]">
          {content.title}
        </h2>

        {content.description ? (
          <p className="type-section-body mx-auto mt-5 max-w-[760px] text-[#f1ebe2]">
            {content.description}
          </p>
        ) : null}

        <div className="mt-8 flex justify-center">
          <Link
            href="/contato"
            className="action-base type-action-label cta-outline-dark-surface"
          >
            Fale conosco
          </Link>
        </div>
      </div>
    </ConfigurableSection>
  );
}
