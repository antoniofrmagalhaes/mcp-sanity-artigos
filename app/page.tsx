import AboutHeroSection from '@/components/about-hero-section';
import HomeArticlePreviewCarouselSection from '@/components/home-article-preview-carousel-section';
import HomeBackgroundCtaSection from '@/components/home-background-cta-section';
import HomeFaqSection from '@/components/home-faq-section';
import HomeFeatureCardsSection from '@/components/home-feature-cards-section';
import HomeHero from '@/components/home-hero';
 import HomeProfileSplitSection from '@/components/home-profile-split-section';
import HomeSectionDivider from '@/components/home-section-divider';
import HomeTestimonialCarouselSection from '@/components/home-testimonial-carousel-section';
import HomeTexturedMessageBand from '@/components/home-textured-message-band';

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeProfileSplitSection />
      <AboutHeroSection simplified />
      <HomeSectionDivider />
      <HomeFeatureCardsSection />
      <HomeBackgroundCtaSection />
      <HomeTestimonialCarouselSection />
      <HomeSectionDivider />
      <HomeArticlePreviewCarouselSection />
      <HomeTexturedMessageBand />
      <HomeFaqSection />
    </>
  );
}
