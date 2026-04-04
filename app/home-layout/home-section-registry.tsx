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
import type {
  HomePageStylePreset,
  HomeSectionLayoutConfig,
  SiteGlobalStyleConfig,
} from "./config";

export const homeSectionRegistry = {
  hero: {
    render: (
      section: HomeSectionLayoutConfig,
      pagePreset: HomePageStylePreset,
      globalPreset: SiteGlobalStyleConfig,
    ) => (
      <Hero
        variant={section.variant}
        backgroundStyle={pagePreset.hero.backgroundStyle}
        backgroundToken={pagePreset.hero.backgroundToken}
        colorPalette={globalPreset.colorPalette}
      />
    ),
  },
  featureCards: {
    render: () => <FeatureCardsSection />,
  },
  profileSplit: {
    render: (section: HomeSectionLayoutConfig) => (
      <ProfileSplitSection variant={section.variant} />
    ),
  },
  services: {
    render: (section: HomeSectionLayoutConfig) => (
      <AsymmetricServiceGridSection variant={section.variant} />
    ),
  },
  backgroundCta: {
    render: (section: HomeSectionLayoutConfig) => (
      <BackgroundCtaSection variant={section.variant} />
    ),
  },
  messageBand: {
    render: () => <TexturedMessageBand />,
  },
  testimonials: {
    render: (section: HomeSectionLayoutConfig) => (
      <TestimonialCarouselSection variant={section.variant} />
    ),
  },
  articles: {
    render: () => <ArticlePreviewCarouselSection />,
  },
  contact: {
    render: () => <ContactSection />,
  },
  faq: {
    render: (section: HomeSectionLayoutConfig) => <FaqSection variant={section.variant} />,
  },
};
