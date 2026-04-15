'use client';

import { siteContent } from '../content/site-content';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import type {
  HomeSectionVariant,
  StyleSectionLayoutConfig,
} from '@/app/home-layout/config';
import ConfigurableSection from './configurable-section';

type TestimonialCarouselSectionProps = Readonly<{
  variant?: HomeSectionVariant;
  backgroundStyle?: StyleSectionLayoutConfig['backgroundStyle'];
}>;

export default function TestimonialCarouselSection({
  variant = 'default',
  backgroundStyle = 'none',
}: TestimonialCarouselSectionProps) {
  const content = siteContent.pages.home.testimonials;
  const isSplitVariant = variant === 'v1';

  return (
    <ConfigurableSection
      configSection="home-testimonials"
      configLabel="Depoimentos"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      data-layout-variant={variant}
      className="py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div
          className={`${
            isSplitVariant
              ? 'grid gap-10 lg:grid-cols-[minmax(280px,0.48fr)_minmax(0,1fr)] lg:items-end'
              : 'mx-auto max-w-[760px] text-center'
          }`}
        >
          <div className={isSplitVariant ? 'max-w-[420px]' : ''}>
            <p className="type-kicker-centered text-[var(--color-humanity)]">
              {content.eyebrow}
            </p>

            <h2 className="type-section-title mt-4 text-[var(--color-trust)]">
              {content.title}
            </h2>

            <p
              className={`type-section-body mt-5 text-[rgba(36,68,62,0.72)] ${
                isSplitVariant ? 'max-w-[420px]' : 'mx-auto max-w-[680px]'
              }`}
            >
              {content.description}
            </p>
          </div>
        </div>

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1.08}
            allowTouchMove
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            grabCursor
            pagination={{ clickable: true }}
            simulateTouch
            touchStartPreventDefault={false}
            breakpoints={{
              768: {
                slidesPerView: isSplitVariant ? 1.35 : 2.05,
                spaceBetween: 24,
              },
              1200: {
                slidesPerView: isSplitVariant ? 1.7 : 2.2,
                spaceBetween: 24,
              },
            }}
            className="testimonial-swiper !pb-14"
          >
            {content.items.map((testimonial, index) => {
              const hasName = Boolean(testimonial.name?.trim());
              const hasRole = Boolean(testimonial.role?.trim());

              return (
                <SwiperSlide
                  key={`${testimonial.name ?? 'testimonial'}-${index}`}
                >
                  <article className="relative h-full pt-2 pr-2 pb-8">
                    <div
                      className={`relative flex min-h-[280px] h-full flex-col justify-between rounded-[28px] px-7 py-6 ${
                        isSplitVariant
                          ? 'bg-[var(--color-trust)] text-[#d6b287] border-[#d6b287]'
                          : 'card-surface-warm text-[var(--color-trust)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-[13px] right-8 h-7 w-7 rotate-45 rounded-[8px] border ${
                          isSplitVariant
                            ? 'bg-[var(--color-trust)] border-[#d6b287]'
                            : 'bg-[var(--card-bg-warm)] border-[var(--card-border-soft)]'
                        }`}
                      />

                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0 right-6 h-8 w-12 ${
                          isSplitVariant
                            ? 'bg-[var(--color-trust)]'
                            : 'bg-[var(--card-bg-warm)]'
                        }`}
                      />

                      <div className="relative z-[1]">
                        <p
                          className={`text-[18px] leading-[1.85] ${
                            isSplitVariant
                              ? 'text-[#d6b287]'
                              : 'text-[rgba(36,68,62,0.82)]'
                          }`}
                        >
                          “{testimonial.content}”
                        </p>
                      </div>

                      {(hasName || hasRole) && (
                        <div
                          className={`relative z-[1] mt-8 border-t pt-5 ${
                            isSplitVariant
                              ? 'border-[#d6b287]'
                              : 'border-[rgba(36,68,62,0.10)]'
                          }`}
                        >
                          {hasName && (
                            <p
                              className={
                                isSplitVariant
                                  ? 'text-[15px] font-semibold leading-none text-[#d6b287]'
                                  : 'text-[15px] font-semibold leading-none'
                              }
                            >
                              {testimonial.name}
                            </p>
                          )}

                          {hasRole && (
                            <p
                              className={`mt-2 text-[12px] uppercase tracking-[0.18em] ${
                                isSplitVariant
                                  ? 'text-[#d6b287]'
                                  : 'text-[rgba(36,68,62,0.48)]'
                              }`}
                            >
                              {testimonial.role}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </ConfigurableSection>
  );
}
