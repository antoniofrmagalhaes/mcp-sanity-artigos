import type { Metadata } from "next";
import ContactSection from "@/components/contact-section";
import ServicesPageContent from "@/components/services-page-content";
import { siteContent } from "@/content/site-content";
import { buildPageMetadata } from "@/lib/seo";

const servicesMetadata = siteContent.pages.services.metadata;

export const metadata: Metadata = buildPageMetadata({
  path: "/servicos",
  title: servicesMetadata.title,
  description: servicesMetadata.description,
});

export default function ServicesPage() {
  return (
    <>
      <ServicesPageContent />
      <ContactSection />
    </>
  );
}
