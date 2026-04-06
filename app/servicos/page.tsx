import type { Metadata } from "next";
import ServicesPageRenderer from "../components/services-page-renderer";

export const metadata: Metadata = {
  title: "Serviços | Nathália Valadares",
  description:
    "Conheça os serviços jurídicos em família e sucessões, com detalhamento centralizado em uma única página.",
};

export default function ServicesPage() {
  return <ServicesPageRenderer />;
}
