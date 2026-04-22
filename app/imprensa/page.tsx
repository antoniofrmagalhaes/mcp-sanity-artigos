import type { Metadata } from "next";
import Link from "next/link";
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
          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(280px,0.6fr)] lg:items-end">
            <div className="max-w-[820px]">
              <p className="text-[14px] font-medium uppercase tracking-[0.32em] text-[#d8b68a]">
                {content.eyebrow}
              </p>
              <h1 className="mt-4 font-serif text-[46px] leading-[0.94] tracking-[-0.05em] text-[#f7f4ef] sm:text-[58px] lg:text-[48px]">
                {content.title}
              </h1>
              <p className="mt-6 text-[18px] leading-[1.75] text-[rgba(247,244,239,0.78)]">
                {content.description}
              </p>
            </div>

            <aside className="border border-[rgba(216,182,138,0.26)] bg-[rgba(247,244,239,0.06)] p-6 backdrop-blur-[2px]">
              <p className="text-[12px] font-medium uppercase tracking-[0.28em] text-[#d8b68a]">
                Autoridade institucional
              </p>
              <div className="mt-5 grid gap-4 text-[15px] leading-[1.7] text-[rgba(247,244,239,0.82)]">
                <p>Base em Belo Horizonte/MG, com atendimento online e nacional.</p>
                <p>
                  Participações em mídia, docência e atuação acadêmica reforçam contexto e
                  autoridade.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/sobre"
                  className="action-base type-action-label cta-outline-dark-surface"
                >
                  Conhecer trajetória
                </Link>
                <Link href="/contato" className="action-base type-action-label action-text-warm">
                  Entrar em contato
                </Link>
              </div>
            </aside>
          </div>
          <div className="mt-16 h-px w-full bg-[linear-gradient(90deg,rgba(216,182,138,0.95),rgba(216,182,138,0))]" />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-[760px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.26em] text-[var(--color-humanity)]">
              Prova institucional
            </p>
            <h2 className="mt-4 font-serif text-[40px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)]">
              Aparições editoriais que ampliam a relevância da atuação
            </h2>
            <p className="mt-5 text-[17px] leading-[1.8] text-[rgba(36,68,62,0.74)]">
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
