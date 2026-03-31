import BackgroundCtaSection from "./components/background-cta-section";
import ArticlePreviewCarouselSection from "./components/article-preview-carousel-section";
import AsymmetricServiceGridSection from "./components/asymmetric-service-grid-section";
import ContactSection from "./components/contact-section";
import ProfileSplitSection from "./components/profile-split-section";
import SectionDivider from "./components/section-divider";
import TestimonialCarouselSection from "./components/testimonial-carousel-section";
import TexturedMessageBand from "./components/textured-message-band";
import Hero from "./components/hero";
import FeatureCardsSection from "./components/feature-cards-section";
import FaqSection from "./components/faq-section";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureCardsSection />
      <SectionDivider parentSectionKey="home-feature-cards" visibleByDefault />
      <ProfileSplitSection />
      <SectionDivider parentSectionKey="home-profile" visibleByDefault />
      <AsymmetricServiceGridSection />
      <SectionDivider parentSectionKey="home-services" />
      <TexturedMessageBand />
      <SectionDivider parentSectionKey="home-message-band" />
      <TestimonialCarouselSection />
      <SectionDivider parentSectionKey="home-testimonials" visibleByDefault />
      <ArticlePreviewCarouselSection />
      <SectionDivider parentSectionKey="home-article-preview" />
      <BackgroundCtaSection />
      <SectionDivider parentSectionKey="home-background-cta" />
      <ContactSection />
      <SectionDivider parentSectionKey="home-contact" />
      <FaqSection />
    </>
  );
}
