import type { Metadata } from "next";
import AboutBookSection from "@/components/about-book-section";
import AboutCtaSection from "@/components/about-cta-section";
import AboutPresenceSection from "@/components/about-presence-section";
import SharedProfileIntroSection from "@/components/shared-profile-intro-section";

export const metadata: Metadata = {
  title: "Sobre | Nathália Valadares",
  description:
    "Conheça a atuação de Nathália Valadares em Direito de Família e Sucessões, com abordagem estratégica, humana e tecnicamente rigorosa.",
};

export default function AboutPage() {
  return (
    <div className="overflow-hidden">
      <SharedProfileIntroSection />
      <AboutBookSection />
      <AboutPresenceSection />
      <AboutCtaSection />
    </div>
  );
}
