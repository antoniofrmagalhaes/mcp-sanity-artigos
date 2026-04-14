'use client';

import Image from "next/image";
import type {
  StyleSectionLayoutConfig,
  StyleSectionVariant,
} from "@/app/home-layout/config";
import ConfigurableSection from "./configurable-section";

type PresenceItem = {
  alt: string;
  label: string;
  src: string;
};

const presenceTitle = "Atuação para além do processo";
const presenceDescription =
  "Presença e contribuição no cenário jurídico, acadêmico e institucional";

const presenceItems: PresenceItem[] = [
  { src: "/imp1.png", alt: "Participação em conteúdo institucional", label: "Institucional" },
  { src: "/imp2.png", alt: "Atuação em contexto acadêmico", label: "Acadêmico" },
  { src: "/imp3.png", alt: "Participação em mídia jurídica", label: "Mídia" },
  { src: "/imp4.png", alt: "Contribuição em evento da área jurídica", label: "Eventos" },
  { src: "/imp5.png", alt: "Presença em atividade profissional pública", label: "Presença pública" },
  { src: "/imp6.png", alt: "Registro de atuação docente", label: "Docência" },
  { src: "/imp7.png", alt: "Participação institucional em direito de família", label: "IBDFAM" },
  { src: "/imp8.png", alt: "Contribuição em produção e debate jurídico", label: "Debate jurídico" },
  { src: "/imp9.png", alt: "Atuação em publicação e imprensa", label: "Publicação" },
  { src: "/imp10.png", alt: "Registro institucional da trajetória profissional", label: "Trajetória" },
];

const repeatedPresenceItems = [...presenceItems, ...presenceItems];

function SectionIntro({ centered = true }: Readonly<{ centered?: boolean }>) {
  return (
    <div className={centered ? "mx-auto max-w-[820px] text-center" : "max-w-[540px]"}>
      {centered ? (
        <p className="type-kicker-centered text-[var(--color-humanity)]">Atuação institucional</p>
      ) : (
        <div className="section-kicker-inline">
          <p className="section-kicker-inline-label">Atuação institucional</p>
        </div>
      )}

      <h2 className="type-section-title mt-5 text-[var(--color-trust)]">{presenceTitle}</h2>

      <p className="type-section-body mt-6 text-[rgba(36,68,62,0.74)]">
        {presenceDescription}
      </p>
    </div>
  );
}

function PresenceImageCard({
  item,
  className = "",
  imageClassName = "",
  label = false,
  sizes,
}: Readonly<{
  item: PresenceItem;
  className?: string;
  imageClassName?: string;
  label?: boolean;
  sizes: string;
}>) {
  return (
    <article className={`card-surface-warm overflow-hidden ${className}`.trim()}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={sizes}
          className={`object-cover ${imageClassName}`.trim()}
        />
      </div>

      {label ? (
        <div className="border-t border-[rgba(36,68,62,0.08)] px-4 py-3">
          <p className="type-action-label text-[var(--color-elegance)]">{item.label}</p>
        </div>
      ) : null}
    </article>
  );
}

function V1EditorialFilmstrip() {
  return (
    <>
      <SectionIntro />

      <div className="about-presence-viewport group relative mt-14 overflow-hidden">
        <div className="about-presence-edge about-presence-edge-left" />
        <div className="about-presence-edge about-presence-edge-right" />

        <div
          className="about-marquee-track flex gap-4"
          style={{ ["--about-marquee-duration" as string]: "42s" }}
        >
          {repeatedPresenceItems.map((item, index) => (
            <PresenceImageCard
              key={`${item.src}-${index}`}
              item={item}
              className={`w-[270px] shrink-0 ${index % 3 === 0 ? "md:w-[340px]" : "md:w-[300px]"}`}
              sizes="(max-width: 768px) 72vw, 320px"
            />
          ))}
        </div>
      </div>
    </>
  );
}

function V2DualParallaxGallery() {
  return (
    <>
      <SectionIntro />

      <div className="mt-14 space-y-4">
        <div className="about-presence-viewport group relative overflow-hidden">
          <div className="about-presence-edge about-presence-edge-left" />
          <div className="about-presence-edge about-presence-edge-right" />

          <div
            className="about-marquee-track flex gap-4"
            style={{ ["--about-marquee-duration" as string]: "44s" }}
          >
            {repeatedPresenceItems.map((item, index) => (
              <PresenceImageCard
                key={`top-${item.src}-${index}`}
                item={item}
                className={`w-[250px] shrink-0 md:w-[320px] ${index % 2 === 0 ? "mt-0" : "mt-8"}`}
                sizes="(max-width: 768px) 68vw, 300px"
              />
            ))}
          </div>
        </div>

        <div className="about-presence-viewport group relative overflow-hidden">
          <div className="about-presence-edge about-presence-edge-left" />
          <div className="about-presence-edge about-presence-edge-right" />

          <div
            className="about-marquee-track-reverse flex gap-4"
            style={{ ["--about-marquee-duration" as string]: "50s" }}
          >
            {repeatedPresenceItems.map((item, index) => (
              <PresenceImageCard
                key={`bottom-${item.src}-${index}`}
                item={item}
                className={`w-[220px] shrink-0 md:w-[280px] ${index % 2 === 0 ? "mt-6" : "mt-0"}`}
                sizes="(max-width: 768px) 62vw, 260px"
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function V3SplitVerticalGallery() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.92fr)] lg:items-center">
      <SectionIntro centered={false} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="about-presence-viewport-y group relative h-[560px] overflow-hidden">
          <div className="about-presence-edge-y about-presence-edge-top" />
          <div className="about-presence-edge-y about-presence-edge-bottom" />

          <div
            className="about-marquee-track-y grid gap-4"
            style={{ ["--about-marquee-duration" as string]: "34s" }}
          >
            {repeatedPresenceItems.map((item, index) => (
              <PresenceImageCard
                key={`vertical-left-${item.src}-${index}`}
                item={item}
                className={`w-full ${index % 2 === 0 ? "translate-y-0" : "translate-y-4"}`}
                sizes="(max-width: 768px) 88vw, (max-width: 1280px) 32vw, 24vw"
              />
            ))}
          </div>
        </div>

        <div className="about-presence-viewport-y group relative hidden h-[560px] overflow-hidden sm:block">
          <div className="about-presence-edge-y about-presence-edge-top" />
          <div className="about-presence-edge-y about-presence-edge-bottom" />

          <div
            className="about-marquee-track-y-reverse grid gap-4"
            style={{ ["--about-marquee-duration" as string]: "39s" }}
          >
            {repeatedPresenceItems.map((item, index) => (
              <PresenceImageCard
                key={`vertical-right-${item.src}-${index}`}
                item={item}
                className={`w-full ${index % 2 === 0 ? "translate-y-6" : "translate-y-0"}`}
                sizes="(max-width: 1280px) 32vw, 24vw"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function V4EditorialMosaic() {
  return (
    <>
      <SectionIntro />

      <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <PresenceImageCard
            item={presenceItems[0]}
            className="about-float-a"
            sizes="(max-width: 1280px) 100vw, 38vw"
          />
        </div>
        <div className="xl:col-span-3">
          <PresenceImageCard
            item={presenceItems[1]}
            className="about-float-b"
            sizes="(max-width: 1280px) 100vw, 24vw"
          />
        </div>
        <div className="xl:col-span-4">
          <PresenceImageCard
            item={presenceItems[2]}
            className="about-float-c"
            sizes="(max-width: 1280px) 100vw, 30vw"
          />
        </div>
        <div className="xl:col-span-4">
          <PresenceImageCard
            item={presenceItems[3]}
            className="about-float-c"
            sizes="(max-width: 1280px) 100vw, 30vw"
          />
        </div>
        <div className="xl:col-span-5">
          <PresenceImageCard
            item={presenceItems[4]}
            className="about-float-a"
            sizes="(max-width: 1280px) 100vw, 38vw"
          />
        </div>
        <div className="xl:col-span-3">
          <PresenceImageCard
            item={presenceItems[5]}
            className="about-float-b"
            sizes="(max-width: 1280px) 100vw, 24vw"
          />
        </div>
      </div>
    </>
  );
}

function V5InstitutionalTimeline() {
  return (
    <>
      <SectionIntro />

      <div className="about-presence-viewport group relative mt-14 overflow-hidden">
        <div className="pointer-events-none absolute left-0 right-0 top-[7.25rem] z-0 hidden h-px bg-[rgba(160,128,93,0.32)] md:block" />
        <div className="about-presence-edge about-presence-edge-left" />
        <div className="about-presence-edge about-presence-edge-right" />

        <div
          className="about-marquee-track relative z-10 flex gap-5"
          style={{ ["--about-marquee-duration" as string]: "46s" }}
        >
          {repeatedPresenceItems.map((item, index) => (
            <div key={`timeline-${item.src}-${index}`} className="w-[270px] shrink-0 md:w-[300px]">
              <div className="mb-4 hidden h-3 w-3 rounded-full border border-[rgba(160,128,93,0.44)] bg-[var(--color-background)] md:block" />
              <PresenceImageCard
                item={item}
                label
                sizes="(max-width: 768px) 70vw, 300px"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default function AboutPresenceSection({
  backgroundStyle = "none",
  variant = "default",
}: Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
  variant?: StyleSectionVariant;
}>) {
  return (
    <ConfigurableSection
      configSection="about-presence"
      configLabel="Atuacao para alem do processo"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      data-layout-variant={variant}
      className="border-y border-[rgba(160,128,93,0.16)] bg-[rgba(247,241,232,0.72)] py-18 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        {(variant === "default" || variant === "v1") && <V1EditorialFilmstrip />}
        {variant === "v2" && <V2DualParallaxGallery />}
        {variant === "v3" && <V3SplitVerticalGallery />}
        {variant === "v4" && <V4EditorialMosaic />}
        {variant === "v5" && <V5InstitutionalTimeline />}
      </div>
    </ConfigurableSection>
  );
}
