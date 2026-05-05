import type { Metadata } from "next";
import { siteContent } from "@/content/site-content";
import MediaAppearancesList from "@/components/media-appearances-list";
import SeoJsonLd from "@/components/seo-json-ld";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

const content = siteContent.pages.mediaAppearances;

export const metadata: Metadata = buildPageMetadata({
  path: "/imprensa",
  title: "Imprensa | Nathália Valadares na mídia jurídica",
  description:
    "Acompanhe entrevistas, reportagens e participações na imprensa que reforçam a autoridade institucional de Nathália Valadares em Direito de Família e Sucessões.",
});

export default function MediaAppearancesPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Início", path: "/" },
    { name: "Imprensa", path: "/imprensa" },
  ]);

  return (
    <div className="bg-[#fcfaf6]">
      <SeoJsonLd data={breadcrumbSchema} />
      <section className="relative overflow-hidden bg-[var(--color-trust)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top_left,rgba(247,244,239,0.08),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.03),transparent_42%)]" />
        <div className="mx-auto w-full max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="relative max-w-[820px]">
            <div className="max-w-[820px]">
              <p className="type-kicker-centered text-[#d8b68a]">{content.eyebrow}</p>
              <h1 className="type-section-title mt-4 text-[#f7f4ef] [--type-section-title-line-height:0.94] [--type-section-title-size:clamp(2.125rem,7vw,3.625rem)]">
                {content.title}
              </h1>
              <p className="type-section-body mt-6 text-[rgba(247,244,239,0.78)] [--type-section-body-line-height:1.75]">
                {content.description}
              </p>
            </div>
          </div>
          <div className="mt-16 h-px w-full bg-[linear-gradient(90deg,rgba(216,182,138,0.95),rgba(216,182,138,0))]" />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-[760px]">
            <p className="type-kicker-centered text-[var(--color-kicker-contrast)]">
              Prova institucional
            </p>
            <h2 className="type-section-title mt-4 text-[var(--color-trust)] [--type-section-title-line-height:0.98] [--type-section-title-size:clamp(1.75rem,5.6vw,2.5rem)] [--type-section-title-tracking:-0.04em]">
              Aparições editoriais que ampliam a relevância da atuação
            </h2>
            <p className="type-section-body mt-5 text-[rgba(36,68,62,0.74)] [--type-section-body-line-height:1.8]">
              Esta página reúne entrevistas, reportagens e vídeos usados como sinais públicos de
              autoridade, recorrência temática e presença institucional.
            </p>
          </div>
          <MediaAppearancesList items={content.items} />
        </div>
      </section>
    </div>
  );
}
