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

type TestimonialItem = (typeof siteContent.pages.home.testimonials.items)[number];
type WarmTestimonialLayout =
  | 'editorial-badge'
  | 'accent-column'
  | 'quote-panel'
  | 'statement-band'
  | 'signature-footer';

const warmLayouts: WarmTestimonialLayout[] = [
  'editorial-badge',
  'accent-column',
  'quote-panel',
  'statement-band',
  'signature-footer',
];

function renderWarmTestimonialCard(
  testimonial: TestimonialItem,
  layout: WarmTestimonialLayout,
) {
  const hasName = Boolean(testimonial.name?.trim());
  const hasRole = Boolean(testimonial.role?.trim());
  const quoteClassName =
    'text-[18px] leading-[1.85] text-[rgba(36,68,62,0.84)]';
  const nameClassName =
    'text-[15px] font-semibold leading-none text-[var(--color-trust)]';
  const roleClassName =
    'mt-2 text-[12px] uppercase tracking-[0.18em] text-[rgba(36,68,62,0.48)]';

  const footer = (extraClassName?: string) =>
    (hasName || hasRole) && (
      <div
        className={`relative z-[1] mt-8 border-t border-[rgba(36,68,62,0.10)] pt-5 ${extraClassName ?? ''}`}
      >
        {hasName && <p className={nameClassName}>{testimonial.name}</p>}
        {hasRole && <p className={roleClassName}>{testimonial.role}</p>}
      </div>
    );

  switch (layout) {
    case 'editorial-badge':
      return (
        <>
          <div className="relative z-[1] flex items-start justify-between gap-5">
            <span className="type-kicker-centered text-[12px] text-[var(--color-elegance)]">
              Relato
            </span>

            <div className="flex h-12 w-12 items-center justify-center rounded-[14px] border border-[rgba(160,128,93,0.28)] bg-[rgba(160,128,93,0.08)] text-[26px] leading-none text-[var(--color-elegance)]">
              ”
            </div>
          </div>

          <div className="relative z-[1] mt-6 flex-1">
            <p className={quoteClassName}>“{testimonial.content}”</p>
          </div>

          {footer()}
        </>
      );

    case 'accent-column':
      return (
        <div className="relative z-[1] grid h-full grid-cols-[56px_minmax(0,1fr)] gap-5">
          <div className="flex flex-col justify-between py-1">
            <div className="h-14 w-px bg-[rgba(160,128,93,0.32)]" />
            <div className="type-kicker-centered rotate-180 text-[11px] text-[var(--color-humanity)] [writing-mode:vertical-rl]">
              Confiança
            </div>
            <div className="h-14 w-px bg-[rgba(160,128,93,0.32)]" />
          </div>

          <div className="flex min-h-0 flex-col justify-between">
            <p className={quoteClassName}>“{testimonial.content}”</p>
            {footer()}
          </div>
        </div>
      );

    case 'quote-panel':
      return (
        <>
          <div className="relative z-[1] flex-1 rounded-[22px] border border-[rgba(160,128,93,0.22)] bg-[rgba(247,244,239,0.38)] px-5 py-5">
            <span className="type-kicker-centered text-[12px] text-[var(--color-humanity)]">
              Depoimento
            </span>

            <p className={`${quoteClassName} mt-4`}>“{testimonial.content}”</p>
          </div>

          {footer('mt-5')}
        </>
      );

    case 'statement-band':
      return (
        <>
          <div className="relative z-[1] flex items-center gap-3">
            <div className="h-px flex-1 bg-[rgba(160,128,93,0.34)]" />
            <span className="type-kicker-centered text-[12px] text-[var(--color-elegance)]">
              Atendimento
            </span>
            <div className="h-px flex-1 bg-[rgba(160,128,93,0.34)]" />
          </div>

          <div className="relative z-[1] mt-6 flex-1">
            <p className={quoteClassName}>“{testimonial.content}”</p>
          </div>

          {footer()}
        </>
      );

    case 'signature-footer':
      return (
        <>
          <div className="relative z-[1] flex-1">
            <p className={quoteClassName}>“{testimonial.content}”</p>
          </div>

          {(hasName || hasRole) && (
            <div className="relative z-[1] mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[rgba(36,68,62,0.10)] pt-5">
              <div>
                {hasName && <p className={nameClassName}>{testimonial.name}</p>}
                {hasRole && <p className={roleClassName}>{testimonial.role}</p>}
              </div>

              <div className="rounded-full border border-[rgba(160,128,93,0.24)] bg-[rgba(160,128,93,0.08)] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-elegance)]">
                Cliente atendido
              </div>
            </div>
          )}
        </>
      );
  }
}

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
              const warmLayout = warmLayouts[index % warmLayouts.length];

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

                      <div className="relative z-[1] flex h-full flex-1 flex-col">
                        {isSplitVariant ? (
                          <p className="text-[18px] leading-[1.85] text-[#d6b287]">
                            “{testimonial.content}”
                          </p>
                        ) : (
                          renderWarmTestimonialCard(testimonial, warmLayout)
                        )}
                      </div>

                      {isSplitVariant && (hasName || hasRole) && (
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
