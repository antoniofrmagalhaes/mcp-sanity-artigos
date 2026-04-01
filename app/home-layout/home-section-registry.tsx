import BackgroundCtaSection from "@/app/components/background-cta-section";
import ArticlePreviewCarouselSection from "@/app/components/article-preview-carousel-section";
import AsymmetricServiceGridSection from "@/app/components/asymmetric-service-grid-section";
import ContactSection from "@/app/components/contact-section";
import FeatureCardsSection from "@/app/components/feature-cards-section";
import FaqSection from "@/app/components/faq-section";
import Hero from "@/app/components/hero";
import ProfileSplitSection from "@/app/components/profile-split-section";
import TestimonialCarouselSection from "@/app/components/testimonial-carousel-section";
import TexturedMessageBand from "@/app/components/textured-message-band";
import type { HomeSectionVariant } from "./config";

export const homeSectionRegistry = {
  hero: {
    render: (variant: HomeSectionVariant) => <Hero variant={variant} />,
  },
  featureCards: {
    render: () => <FeatureCardsSection />,
  },
  profileSplit: {
    render: (variant: HomeSectionVariant) => (
      <ProfileSplitSection variant={variant} />
    ),
  },
  services: {
    render: (variant: HomeSectionVariant) => (
      <AsymmetricServiceGridSection variant={variant} />
    ),
  },
  messageBand: {
    render: () => <TexturedMessageBand />,
  },
  testimonials: {
    render: (variant: HomeSectionVariant) => (
      <TestimonialCarouselSection variant={variant} />
    ),
  },
  articles: {
    render: () => <ArticlePreviewCarouselSection />,
  },
  backgroundCta: {
    render: (variant: HomeSectionVariant) => (
      <BackgroundCtaSection variant={variant} />
    ),
  },
  contact: {
    render: () => <ContactSection />,
  },
  faq: {
    render: (variant: HomeSectionVariant) => <FaqSection variant={variant} />,
  },
};
