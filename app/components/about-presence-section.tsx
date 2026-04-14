'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type {
  StyleSectionLayoutConfig,
  StyleSectionVariant,
} from "@/app/home-layout/config";
import ConfigurableSection from "./configurable-section";

type PresenceItem = {
  alt: string;
  height: number;
  label: string;
  src: string;
  width: number;
};

const presenceTitle = "Atuação para além do processo";
const presenceDescription =
  "Presença e contribuição no cenário jurídico, acadêmico e institucional";

const presenceItems: PresenceItem[] = [
  { src: "/imp1.png", alt: "Participação em conteúdo institucional", label: "Institucional", width: 1920, height: 1080 },
  { src: "/imp2.png", alt: "Atuação em contexto acadêmico", label: "Acadêmico", width: 1398, height: 866 },
  { src: "/imp3.png", alt: "Participação em mídia jurídica", label: "Mídia", width: 1292, height: 791 },
  { src: "/imp4.png", alt: "Contribuição em evento da área jurídica", label: "Eventos", width: 1500, height: 844 },
  { src: "/imp5.png", alt: "Presença em atividade profissional pública", label: "Presença pública", width: 1500, height: 844 },
  { src: "/imp6.png", alt: "Registro de atuação docente", label: "Docência", width: 1500, height: 844 },
  { src: "/imp7.png", alt: "Participação institucional em direito de família", label: "IBDFAM", width: 1500, height: 844 },
  { src: "/imp8.png", alt: "Contribuição em produção e debate jurídico", label: "Debate jurídico", width: 1398, height: 866 },
  { src: "/imp9.png", alt: "Atuação em publicação e imprensa", label: "Publicação", width: 1332, height: 836 },
  { src: "/imp10.png", alt: "Registro institucional da trajetória profissional", label: "Trajetória", width: 1500, height: 844 },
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
  onOpen,
  sizes,
}: Readonly<{
  item: PresenceItem;
  className?: string;
  imageClassName?: string;
  label?: boolean;
  onOpen: (item: PresenceItem) => void;
  sizes: string;
}>) {
  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className={`group block cursor-pointer overflow-hidden border border-[rgba(160,128,93,0.22)] bg-[rgba(255,255,255,0.34)] text-left shadow-[0_16px_30px_rgba(36,68,62,0.06)] ${className}`.trim()}
      aria-label={`Ampliar imagem: ${item.alt}`}
    >
      <div className="h-full overflow-hidden">
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          sizes={sizes}
          className={`block h-auto w-full transition-transform duration-300 group-hover:scale-[1.02] ${imageClassName}`.trim()}
        />
      </div>

      {label ? (
        <div className="border-t border-[rgba(160,128,93,0.18)] px-4 py-3">
          <p className="type-action-label text-[var(--color-elegance)]">{item.label}</p>
        </div>
      ) : null}
    </button>
  );
}

function V1EditorialFilmstrip({
  onOpen,
}: Readonly<{
  onOpen: (item: PresenceItem) => void;
}>) {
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
              onOpen={onOpen}
              sizes="(max-width: 768px) 72vw, 320px"
            />
          ))}
        </div>
      </div>
    </>
  );
}

function V2DualParallaxGallery({
  onOpen,
}: Readonly<{
  onOpen: (item: PresenceItem) => void;
}>) {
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
                onOpen={onOpen}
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
                onOpen={onOpen}
                sizes="(max-width: 768px) 62vw, 260px"
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function V3SplitVerticalGallery({
  onOpen,
}: Readonly<{
  onOpen: (item: PresenceItem) => void;
}>) {
  const leftColumnItems = presenceItems.slice(0, 5);
  const rightColumnItems = presenceItems.slice(5, 10);
  const repeatedLeftColumnItems = [...leftColumnItems, ...leftColumnItems];
  const repeatedRightColumnItems = [...rightColumnItems, ...rightColumnItems];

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
            {repeatedLeftColumnItems.map((item, index) => (
              <PresenceImageCard
                key={`vertical-left-${item.src}-${index}`}
                item={item}
                className="w-full"
                onOpen={onOpen}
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
            {repeatedRightColumnItems.map((item, index) => (
              <PresenceImageCard
                key={`vertical-right-${item.src}-${index}`}
                item={item}
                className="w-full"
                onOpen={onOpen}
                sizes="(max-width: 1280px) 32vw, 24vw"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function V4EditorialMosaic({
  onOpen,
}: Readonly<{
  onOpen: (item: PresenceItem) => void;
}>) {
  return (
    <>
      <SectionIntro />

      <div className="mt-14 grid auto-rows-[220px] gap-4 md:grid-cols-2 xl:grid-cols-12 xl:auto-rows-[260px]">
        <div className="xl:col-span-5 xl:row-span-2">
          <PresenceImageCard
            item={presenceItems[0]}
            className="h-full"
            imageClassName="h-full w-full object-cover"
            onOpen={onOpen}
            sizes="(max-width: 1280px) 100vw, 38vw"
          />
        </div>
        <div className="xl:col-span-3">
          <PresenceImageCard
            item={presenceItems[1]}
            className="h-full"
            imageClassName="h-full w-full object-cover"
            onOpen={onOpen}
            sizes="(max-width: 1280px) 100vw, 24vw"
          />
        </div>
        <div className="xl:col-span-4">
          <PresenceImageCard
            item={presenceItems[2]}
            className="h-full"
            imageClassName="h-full w-full object-cover"
            onOpen={onOpen}
            sizes="(max-width: 1280px) 100vw, 30vw"
          />
        </div>
        <div className="xl:col-span-4">
          <PresenceImageCard
            item={presenceItems[3]}
            className="h-full"
            imageClassName="h-full w-full object-cover"
            onOpen={onOpen}
            sizes="(max-width: 1280px) 100vw, 30vw"
          />
        </div>
        <div className="xl:col-span-5 xl:row-span-2">
          <PresenceImageCard
            item={presenceItems[4]}
            className="h-full"
            imageClassName="h-full w-full object-cover"
            onOpen={onOpen}
            sizes="(max-width: 1280px) 100vw, 38vw"
          />
        </div>
        <div className="xl:col-span-3">
          <PresenceImageCard
            item={presenceItems[5]}
            className="h-full"
            imageClassName="h-full w-full object-cover"
            onOpen={onOpen}
            sizes="(max-width: 1280px) 100vw, 24vw"
          />
        </div>
      </div>
    </>
  );
}

function V5InstitutionalTimeline({
  onOpen,
}: Readonly<{
  onOpen: (item: PresenceItem) => void;
}>) {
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
                onOpen={onOpen}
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
  const [activeItem, setActiveItem] = useState<PresenceItem | null>(null);

  useEffect(() => {
    if (!activeItem) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveItem(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeItem]);

  return (
    <>
      <ConfigurableSection
        configSection="about-presence"
        configLabel="Atuacao para alem do processo"
        defaultBackgroundStyle="none"
        backgroundStyle={backgroundStyle}
        data-layout-variant={variant}
        className="border-y border-[rgba(160,128,93,0.16)] bg-[rgba(247,241,232,0.72)] py-18 lg:py-24"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          {(variant === "default" || variant === "v1") && (
            <V1EditorialFilmstrip onOpen={setActiveItem} />
          )}
          {variant === "v2" && <V2DualParallaxGallery onOpen={setActiveItem} />}
          {variant === "v3" && <V3SplitVerticalGallery onOpen={setActiveItem} />}
          {variant === "v4" && <V4EditorialMosaic onOpen={setActiveItem} />}
          {variant === "v5" && <V5InstitutionalTimeline onOpen={setActiveItem} />}
        </div>
      </ConfigurableSection>

      {activeItem ? (
        <div
          className="fixed inset-x-0 bottom-0 top-[82px] z-[120] bg-[rgba(8,14,13,0.82)] px-6 py-8 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={() => setActiveItem(null)}
        >
          <button
            type="button"
            onClick={() => setActiveItem(null)}
            className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center border border-white/16 bg-white/8 text-white transition-colors duration-200 hover:bg-white/14"
            aria-label="Fechar imagem ampliada"
          >
            <X className="h-5 w-5" strokeWidth={1.8} />
          </button>

          <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-center">
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              width={1600}
              height={1200}
              sizes="92vw"
              className="max-h-[82vh] w-auto max-w-[92vw] object-contain shadow-[0_24px_80px_rgba(0,0,0,0.34)]"
              priority
              onClick={(event) => event.stopPropagation()}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
