import type { Metadata } from "next";
import ContactSection from "../components/contact-section";
import ServicesPageContent from "../components/services-page-content";

export const metadata: Metadata = {
  title: "Serviços | Nathália Valadares",
  description:
    "Conheça os serviços jurídicos em família e sucessões, com detalhamento centralizado em uma única página.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesPageContent />
      <ContactSection />
    </>
  );
}
