import type { Metadata } from "next";
import ContactSection from "@/components/contact-section";
import SeoJsonLd from "@/components/seo-json-ld";
import ServicesPageContent from "@/components/services-page-content";
import { siteContent } from "@/content/site-content";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

const servicesMetadata = siteContent.pages.services.metadata;

export const metadata: Metadata = buildPageMetadata({
  path: "/servicos",
  title: servicesMetadata.title,
  description: servicesMetadata.description,
});

export default function ServicesPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Início", path: "/" },
    { name: "Serviços", path: "/servicos" },
  ]);

  return (
    <>
      <SeoJsonLd data={breadcrumbSchema} />
      <ServicesPageContent />
      <ContactSection />
    </>
  );
}
