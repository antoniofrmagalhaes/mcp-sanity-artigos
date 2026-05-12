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
    <div className="bg-[var(--color-background)] pt-[84px]">
      <SeoJsonLd data={breadcrumbSchema} />
      <section className="relative overflow-hidden bg-[var(--color-dark-brown)] py-16 sm:py-18 md:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
          <div className="max-w-[860px]">
            <div>
              <p className="type-kicker-centered text-left text-[var(--color-muted-gold)]">
                {content.eyebrow}
              </p>
              <h1 className="type-section-title mt-4 max-w-[760px] text-[var(--color-parchment)]">
                {content.title}
              </h1>
              <p className="type-section-body mt-5 max-w-[680px] text-[rgba(245,240,232,0.78)]">
                {content.description}
              </p>
            </div>
          </div>
          <div className="mt-12 h-px w-full bg-[linear-gradient(90deg,var(--color-muted-gold),rgba(201,169,110,0))] md:mt-14" />
        </div>
      </section>

      <section className="py-16 sm:py-18 md:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
          <div className="max-w-[760px]">
            <p className="type-kicker-centered text-[var(--color-kicker-contrast)]">
              Prova institucional
            </p>
            <h2 className="type-section-title mt-4 text-[var(--color-noir)]">
              Quando o assunto é família e sucessões, a mídia chama o escritório Campos Valadares
            </h2>
            <p className="type-section-body mt-5 max-w-[680px] text-[rgba(12,10,8,0.7)]">
              Acompanhe as participações da Dra. Nathália de Campos Valadares em entrevistas e
              reportagens sobre inventário, divórcio, herança e muito mais.
            </p>
          </div>
          <MediaAppearancesList items={content.items} />
        </div>
      </section>
    </div>
  );
}
