import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteContent } from "../content/site-content";
import type {
  HomeSectionVariant,
  StyleSectionLayoutConfig,
} from "@/app/home-layout/config";
import ConfigurableSection from "./configurable-section";

type ProfileSplitSectionProps = Readonly<{
  variant?: HomeSectionVariant;
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
}>;

export default function ProfileSplitSection({
  variant = "default",
  backgroundStyle = "none",
}: ProfileSplitSectionProps) {
  const content = siteContent.pages.home.profileSplit;
  const isImageFirstVariant = variant === "v1";

  return (
    <ConfigurableSection
      id="sobre"
      configSection="home-profile"
      configLabel="Sobre"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      data-layout-variant={variant}
      className="use-royal-castle overflow-hidden py-20 lg:py-24"
    >
      <div
        className={`mx-auto grid w-full max-w-[1280px] items-start gap-12 px-6 lg:gap-14 lg:px-10 ${
          isImageFirstVariant
            ? "lg:grid-cols-[minmax(320px,0.72fr)_minmax(0,1.18fr)]"
            : "lg:grid-cols-[minmax(0,1.18fr)_minmax(320px,0.72fr)]"
        }`}
      >
        <div className="relative max-w-[680px]">
          <div className="section-kicker-inline mb-8">
            <p className="section-kicker-inline-label">
              Sobre
            </p>
          </div>

          <h2 className="type-section-title max-w-[560px] text-[var(--color-trust)]">
            {content.name}
          </h2>

          <p className="mt-3 text-[12px] uppercase tracking-[0.34em] text-[var(--color-humanity)] sm:text-[13px]">
            {content.role}
          </p>

          <div className="mt-8 max-w-[620px] border-l border-[rgba(160,128,93,0.28)] pl-5">
            <p className="text-[22px] leading-[1.42] text-[rgba(36,68,62,0.88)] sm:text-[25px]">
              {content.summary}
            </p>
          </div>

          <div className="type-paragraph-body mt-10 space-y-5 text-[rgba(36,68,62,0.7)]">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[620px]">
                {paragraph}
              </p>
            ))}
          </div>

          <Link
            href="/sobre"
            className="action-base type-action-label action-text-warm group mt-8"
          >
            Conhecer mais sobre a atuação
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.8}
            />
          </Link>
        </div>

        <div
          className={`relative flex justify-center ${
            isImageFirstVariant ? "lg:order-first lg:justify-start" : "lg:justify-end"
          }`}
        >
          <div className="pointer-events-none absolute left-[6%] top-[4%] hidden h-32 w-32 rounded-full border border-[rgba(160,128,93,0.2)] lg:block" />
          <div className="pointer-events-none absolute bottom-[8%] left-0 hidden h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(203,170,139,0.2),rgba(203,170,139,0))] blur-2xl lg:block" />

          <div className="relative w-full max-w-[350px]">
            <div className="absolute inset-0 translate-x-4 translate-y-4 bg-[rgba(36,68,62,0.08)]" />
            <div className="absolute -left-5 top-8 hidden h-[72%] w-px bg-[linear-gradient(180deg,rgba(160,128,93,0),rgba(160,128,93,0.5),rgba(160,128,93,0))] lg:block" />

            <div className="relative overflow-hidden border border-[rgba(36,68,62,0.08)] bg-[linear-gradient(180deg,#efe4d8_0%,#f7f4ef_100%)] p-4 shadow-[0_22px_50px_rgba(36,68,62,0.14)] sm:p-5">
              <div className="absolute inset-x-10 top-0 h-28 bg-[radial-gradient(circle,rgba(255,255,255,0.55),rgba(255,255,255,0))] blur-2xl" />

              <div className="relative overflow-hidden bg-[#d7dde1]">
                <div className="absolute inset-x-0 top-0 z-10 h-16 bg-[linear-gradient(180deg,rgba(255,255,255,0.22),rgba(255,255,255,0))]" />
                <div className="absolute bottom-0 left-1/2 z-10 h-24 w-3/4 -translate-x-1/2 bg-[radial-gradient(circle,rgba(36,68,62,0.14),rgba(36,68,62,0))]" />

                <Image
                  src="/profile_image.jpeg"
                  alt={content.imageAlt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 768px) 92vw, (max-width: 1280px) 28vw, 350px"
                  className="relative z-0 h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </ConfigurableSection>
  );
}
