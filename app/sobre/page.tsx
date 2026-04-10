import type { Metadata } from "next";
import AboutPageContent from "../components/about-page-content";

export const metadata: Metadata = {
  title: "Sobre | Nathália Valadares",
  description:
    "Conheça a atuação de Nathália Valadares em Direito de Família e Sucessões, com abordagem estratégica, humana e tecnicamente rigorosa.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
