import type { Metadata } from "next";
import HomeArticlePreviewCarouselSection from "@/components/home-article-preview-carousel-section";
import HomeBackgroundCtaSection from "@/components/home-background-cta-section";
import HomeFaqSection from "@/components/home-faq-section";
import HomeFeatureCardsSection from "@/components/home-feature-cards-section";
import HomeHero from "@/components/home-hero";
// import HomeHeroV2 from "@/components/home-hero-v2";
import SharedProfileIntroSection from "@/components/shared-profile-intro-section";
import HomeSectionDivider from "@/components/home-section-divider";
import HomeTestimonialCarouselSection from "@/components/home-testimonial-carousel-section";
import HomeTexturedMessageBand from "@/components/home-textured-message-band";
import SeoJsonLd from "@/components/seo-json-ld";
import { siteContent } from "@/content/site-content";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  title: siteContent.layout.metadata.title,
  description: siteContent.layout.metadata.description,
});

export default function Home() {
  const faqSchema = buildFaqSchema(siteContent.pages.home.faq.items);

  return (
    <>
      <SeoJsonLd data={faqSchema} />
      <HomeHero />
      <div
        className="pattern-surface pattern-surface-dark"
        data-pattern-preview="identidade-visual"
        data-pattern-parallax="true"
      >
        {/* <HomeHeroV2 /> */}
        <SharedProfileIntroSection simplified />
        <HomeSectionDivider />
        <HomeFeatureCardsSection />
        <HomeBackgroundCtaSection />
        <HomeTestimonialCarouselSection />
        <HomeSectionDivider />
        <HomeArticlePreviewCarouselSection />
        <HomeTexturedMessageBand />
        <HomeFaqSection />
      </div>
    </>
  );
}
