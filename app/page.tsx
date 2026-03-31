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
      <SectionDivider />
      <ProfileSplitSection />
      <SectionDivider />
      <AsymmetricServiceGridSection />
      <TexturedMessageBand />
      <TestimonialCarouselSection />
      <SectionDivider />
      <ArticlePreviewCarouselSection />
      <BackgroundCtaSection />
      <ContactSection />
      <FaqSection />
    </>
  );
}
