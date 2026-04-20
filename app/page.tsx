import ArticlePreviewCarouselSection from "./components/article-preview-carousel-section";
import BackgroundCtaSection from "./components/background-cta-section";
import FaqSection from "./components/faq-section";
import FeatureCardsSection from "./components/feature-cards-section";
import Hero from "./components/hero";
import ProfileSplitSection from "./components/profile-split-section";
import SectionDivider from "./components/section-divider";
import TestimonialCarouselSection from "./components/testimonial-carousel-section";
import TexturedMessageBand from "./components/textured-message-band";
import { DEFAULT_SITE_PALETTE } from "./components/site-style";

export default function Home() {
  return (
    <>
      <Hero
        variant="v5"
        backgroundStyle="fill"
        backgroundToken="background"
        dividerStyle="editorial-triptych"
        colorPalette={DEFAULT_SITE_PALETTE}
      />
      <FeatureCardsSection />
      <SectionDivider parentSectionKey="home-feature-cards" visibleByDefault className="my-6" />
      <ProfileSplitSection backgroundStyle="foco" />
      <SectionDivider parentSectionKey="home-profile" visibleByDefault className="my-6" />
      <BackgroundCtaSection />
      <TestimonialCarouselSection variant="v15" enableFixedHeightTruncation />
      <SectionDivider parentSectionKey="home-testimonials" visibleByDefault className="my-6" />
      <ArticlePreviewCarouselSection />
      <TexturedMessageBand />
      <FaqSection variant="v15" />
    </>
  );
}
