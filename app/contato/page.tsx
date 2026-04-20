import type { Metadata } from "next";
import ContactSection from "@/components/contact-section";
import { siteContent } from "@/content/site-content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/contato",
  title: "Contato | Nathália Valadares",
  description: siteContent.pages.home.contact.description,
});

export default function ContactPage() {
  return <ContactSection />;
}
