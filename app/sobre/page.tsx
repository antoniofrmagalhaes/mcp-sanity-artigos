import type { Metadata } from "next";
import AboutBookSection from "@/components/about-book-section";
import AboutCtaSection from "@/components/about-cta-section";
import AboutPresenceSection from "@/components/about-presence-section";
import HomeSectionDivider from "@/components/home-section-divider";
import SeoJsonLd from "@/components/seo-json-ld";
import SharedProfileIntroSection from "@/components/shared-profile-intro-section";
import { siteContent } from "@/content/site-content";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

const aboutMetadata = siteContent.pages.about.metadata;

export const metadata: Metadata = buildPageMetadata({
  path: "/sobre",
  title: aboutMetadata.title,
  description: aboutMetadata.description,
});

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Início", path: "/" },
    { name: "Sobre", path: "/sobre" },
  ]);

  return (
    <div className="overflow-hidden pt-[84px]">
      <SeoJsonLd data={breadcrumbSchema} />
      <SharedProfileIntroSection />
      <AboutBookSection />
      <AboutPresenceSection />
      <div className="-mt-px bg-[linear-gradient(180deg,rgba(247,241,232,0.72)_0%,var(--color-background)_100%)] py-8">
        <HomeSectionDivider />
      </div>
      <AboutCtaSection />
    </div>
  );
}
