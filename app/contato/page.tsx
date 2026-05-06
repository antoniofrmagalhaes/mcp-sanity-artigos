import type { Metadata } from "next";
import ContactSection from "@/components/contact-section";
import SeoJsonLd from "@/components/seo-json-ld";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

const contactMetadata = {
  title: "Contato | Advogada de Família e Sucessões em Belo Horizonte",
  description:
    "Entre em contato com Nathália Valadares para atendimento em Direito de Família e Sucessões, com base em Belo Horizonte/MG e atuação nacional.",
};

export const metadata: Metadata = buildPageMetadata({
  path: "/contato",
  title: contactMetadata.title,
  description: contactMetadata.description,
});

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Início", path: "/" },
    { name: "Contato", path: "/contato" },
  ]);

  return (
    <div className="bg-[var(--color-background)] pt-[84px]">
      <SeoJsonLd data={breadcrumbSchema} />
      <ContactSection />
    </div>
  );
}
