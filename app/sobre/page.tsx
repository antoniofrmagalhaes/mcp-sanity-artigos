import type { Metadata } from "next";
import AboutBookSection from "@/components/about-book-section";
import AboutCtaSection from "@/components/about-cta-section";
import AboutPresenceSection from "@/components/about-presence-section";
import SharedProfileIntroSection from "@/components/shared-profile-intro-section";
import { siteContent } from "@/content/site-content";
import { buildPageMetadata } from "@/lib/seo";

const aboutMetadata = siteContent.pages.about.metadata;

export const metadata: Metadata = buildPageMetadata({
  path: "/sobre",
  title: aboutMetadata.title,
  description: aboutMetadata.description,
});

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
