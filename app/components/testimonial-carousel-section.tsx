'use client';

import { useState, type CSSProperties } from 'react';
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
  | 'classic'
  | 'editorial-badge'
  | 'accent-column'
  | 'quote-panel'
  | 'statement-band'
  | 'signature-footer'
  | 'eyebrow-chip'
  | 'side-kicker'
  | 'framed-quote'
  | 'ornamental-rule'
  | 'meta-card'
  | 'corner-emphasis'
  | 'floating-seal'
  | 'service-ribbon'
  | 'minimal-archive'
  | 'divider-stack';

const warmLayoutByVariant: Record<HomeSectionVariant, WarmTestimonialLayout> = {
  default: 'classic',
  v1: 'editorial-badge',
  v2: 'accent-column',
  v3: 'quote-panel',
  v4: 'statement-band',
  v5: 'signature-footer',
  v6: 'eyebrow-chip',
  v7: 'side-kicker',
  v8: 'framed-quote',
  v9: 'ornamental-rule',
  v10: 'meta-card',
  v11: 'corner-emphasis',
  v12: 'floating-seal',
  v13: 'service-ribbon',
  v14: 'minimal-archive',
  v15: 'divider-stack',
};

function renderWarmTestimonialCard(
  testimonial: TestimonialItem,
  layout: WarmTestimonialLayout,
  quoteConfig: {
    isTruncationEnabled: boolean;
    isExpanded: boolean;
    onToggle: () => void;
  },
) {
  const hasName = Boolean(testimonial.name?.trim());
  const hasRole = Boolean(testimonial.role?.trim());
  const quoteClassName =
    'text-[18px] leading-[1.85] text-[rgba(36,68,62,0.84)]';
  const nameClassName =
    'text-[15px] font-semibold leading-none text-[var(--color-trust)]';
  const roleClassName =
    'mt-2 text-[12px] uppercase tracking-[0.18em] text-[rgba(36,68,62,0.48)]';
  const shouldTruncateQuote =
    quoteConfig.isTruncationEnabled && !quoteConfig.isExpanded;
  const truncatedQuoteStyle: CSSProperties | undefined = shouldTruncateQuote
    ? {
        display: '-webkit-box',
        WebkitLineClamp: 4,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }
    : undefined;

  const renderQuote = (extraClassName?: string) => (
    <div
      className={
        quoteConfig.isTruncationEnabled
          ? 'testimonial-no-swipe space-y-4'
          : undefined
      }
    >
      <p
        className={`${quoteClassName}${extraClassName ? ` ${extraClassName}` : ''}${
          quoteConfig.isTruncationEnabled ? ' cursor-pointer' : ''
        }`}
        style={truncatedQuoteStyle}
        onClick={
          quoteConfig.isTruncationEnabled ? quoteConfig.onToggle : undefined
        }
      >
        “{testimonial.content}”
      </p>

      {quoteConfig.isTruncationEnabled ? (
        <p className="type-action-label text-[11px] leading-none text-[var(--color-elegance)]">
          {quoteConfig.isExpanded ? 'Ver menos' : 'Ver mais'}
        </p>
      ) : null}
    </div>
  );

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
    case 'classic':
      return (
        <>
          <div className="relative z-[1] flex-1">
            {renderQuote()}
          </div>

          {footer()}
        </>
      );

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
            {renderQuote()}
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
            {renderQuote()}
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

            {renderQuote('mt-4')}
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
            {renderQuote()}
          </div>

          {footer()}
        </>
      );

    case 'signature-footer':
      return (
        <>
          <div className="relative z-[1] flex-1">
            {renderQuote()}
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

    case 'eyebrow-chip':
      return (
        <>
          <div className="relative z-[1] flex items-center justify-between gap-4">
            <div className="rounded-full border border-[rgba(160,128,93,0.24)] bg-[rgba(160,128,93,0.08)] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-elegance)]">
              Caso conduzido
            </div>

            <div className="h-px w-16 bg-[rgba(160,128,93,0.28)]" />
          </div>

          <div className="relative z-[1] mt-6 flex-1">
            {renderQuote()}
          </div>

          {footer()}
        </>
      );

    case 'side-kicker':
      return (
        <div className="relative z-[1] grid h-full grid-cols-[minmax(0,1fr)_92px] gap-5">
          <div className="flex min-h-0 flex-col justify-between">
            {renderQuote()}
            {footer()}
          </div>

          <div className="flex flex-col items-center justify-between rounded-[18px] border border-[rgba(160,128,93,0.2)] bg-[rgba(247,244,239,0.3)] px-3 py-4">
            <div className="h-10 w-px bg-[rgba(160,128,93,0.28)]" />
            <span className="type-kicker-centered text-[11px] text-[var(--color-humanity)] [writing-mode:vertical-rl]">
              Escuta
            </span>
            <div className="h-10 w-px bg-[rgba(160,128,93,0.28)]" />
          </div>
        </div>
      );

    case 'framed-quote':
      return (
        <>
          <div className="relative z-[1] flex-1 border border-[rgba(160,128,93,0.2)] px-6 py-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-[rgba(160,128,93,0.32)]" />
              <span className="type-kicker-centered text-[12px] text-[var(--color-humanity)]">
                Confiança
              </span>
            </div>

            {renderQuote()}
          </div>

          {footer('mt-5')}
        </>
      );

    case 'ornamental-rule':
      return (
        <>
          <div className="relative z-[1] mb-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-[rgba(160,128,93,0.34)]" />
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(160,128,93,0.22)] text-[14px] text-[var(--color-elegance)]">
              §
            </div>
            <div className="h-px flex-1 bg-[rgba(160,128,93,0.34)]" />
          </div>

          <div className="relative z-[1] flex-1">
            {renderQuote()}
          </div>

          {footer()}
        </>
      );

    case 'meta-card':
      return (
        <>
          <div className="relative z-[1] mb-6 grid grid-cols-[minmax(0,1fr)_120px] gap-4 rounded-[18px] border border-[rgba(160,128,93,0.18)] bg-[rgba(247,244,239,0.28)] px-4 py-4">
            <div>
              <p className="type-kicker-centered text-[11px] text-[var(--color-humanity)]">
                Registro
              </p>
              <p className="mt-2 text-[13px] leading-[1.5] text-[rgba(36,68,62,0.64)]">
                Atendimento juridico com foco em clareza e condução segura.
              </p>
            </div>

            <div className="border-l border-[rgba(160,128,93,0.18)] pl-4 text-right">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-elegance)]">
                Relato real
              </p>
              <p className="mt-3 text-[28px] leading-none text-[var(--color-humanity)]">
                01
              </p>
            </div>
          </div>

          <div className="relative z-[1] flex-1">
            {renderQuote()}
          </div>

          {footer()}
        </>
      );

    case 'corner-emphasis':
      return (
        <>
          <div className="relative z-[1] flex-1 border-t border-[rgba(160,128,93,0.22)] pt-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="type-kicker-centered text-[12px] text-[var(--color-elegance)]">
                Analise
              </span>
              <div className="h-12 w-12 rounded-bl-[18px] border border-[rgba(160,128,93,0.2)] bg-[rgba(160,128,93,0.08)]" />
            </div>

            {renderQuote()}
          </div>

          {footer()}
        </>
      );

    case 'floating-seal':
      return (
        <>
          <div className="relative z-[1] flex-1 pt-5">
            <div className="absolute top-0 right-0 rounded-full border border-[rgba(160,128,93,0.22)] bg-[rgba(247,244,239,0.78)] px-3 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--color-elegance)]">
              validado
            </div>

            {renderQuote('pr-[4.5rem]')}
          </div>

          {footer()}
        </>
      );

    case 'service-ribbon':
      return (
        <>
          <div className="relative z-[1] mb-6 inline-flex items-center gap-3 border-b border-[rgba(160,128,93,0.22)] pb-3 pr-8">
            <span className="type-kicker-centered text-[12px] text-[var(--color-elegance)]">
              Atuação
            </span>
            <span className="text-[13px] leading-none text-[rgba(36,68,62,0.62)]">
              Familia e Patrimonio
            </span>
          </div>

          <div className="relative z-[1] flex-1">
            {renderQuote()}
          </div>

          {footer()}
        </>
      );

    case 'minimal-archive':
      return (
        <>
          <div className="relative z-[1] mb-6 flex items-end justify-between gap-4 border-b border-[rgba(160,128,93,0.2)] pb-4">
            <div>
              <p className="type-kicker-centered text-[11px] text-[var(--color-humanity)]">
                Arquivo
              </p>
              <p className="mt-2 text-[13px] text-[rgba(36,68,62,0.62)]">
                Testemunho selecionado
              </p>
            </div>

            <p className="text-[34px] leading-none tracking-[-0.04em] text-[rgba(160,128,93,0.52)]">
              15
            </p>
          </div>

          <div className="relative z-[1] flex-1">
            {renderQuote()}
          </div>

          {footer()}
        </>
      );

    case 'divider-stack':
      return (
        <>
          <div className="relative z-[1] mb-6 space-y-2">
            <div className="h-px w-full bg-[rgba(160,128,93,0.18)]" />
            <div className="h-px w-[78%] bg-[rgba(160,128,93,0.28)]" />
            <div className="h-px w-[56%] bg-[rgba(160,128,93,0.38)]" />
          </div>

          <div className="relative z-[1] flex-1">
            {renderQuote()}
          </div>

          {footer()}
        </>
      );
  }
}

type TestimonialCarouselSectionProps = Readonly<{
  variant?: HomeSectionVariant;
  backgroundStyle?: StyleSectionLayoutConfig['backgroundStyle'];
  enableFixedHeightTruncation?: boolean;
}>;

export default function TestimonialCarouselSection({
  variant = 'default',
  backgroundStyle = 'none',
  enableFixedHeightTruncation = false,
}: TestimonialCarouselSectionProps) {
  const content = siteContent.pages.home.testimonials;
  const selectedWarmLayout = warmLayoutByVariant[variant] ?? 'classic';
  const [expandedTestimonials, setExpandedTestimonials] = useState<
    Record<number, boolean>
  >({});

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
        <div className="mx-auto max-w-[760px] text-center">
          <div>
            <p className="type-kicker-centered text-[var(--color-humanity)]">
              {content.eyebrow}
            </p>

            <h2 className="type-section-title mt-4 text-[var(--color-trust)]">
              {content.title}
            </h2>

            <p className="type-section-body mx-auto mt-5 max-w-[680px] text-[rgba(36,68,62,0.72)]">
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
            grabCursor={!enableFixedHeightTruncation}
            noSwiping={enableFixedHeightTruncation}
            noSwipingClass="testimonial-no-swipe"
            pagination={{ clickable: true }}
            simulateTouch
            touchStartPreventDefault={false}
            breakpoints={{
              768: {
                slidesPerView: 2.05,
                spaceBetween: 24,
              },
              1200: {
                slidesPerView: 2.2,
                spaceBetween: 24,
              },
            }}
            className="testimonial-swiper !pb-14"
          >
            {content.items.map((testimonial, index) => (
              <SwiperSlide key={`${testimonial.name ?? 'testimonial'}-${index}`}>
                <article className="relative h-full pt-2 pr-2 pb-8">
                  <div
                    className={`card-surface-warm relative flex h-full flex-col justify-between rounded-[28px] px-7 py-6 text-[var(--color-trust)] ${
                      enableFixedHeightTruncation
                        ? 'min-h-[380.45px]'
                        : 'min-h-[280px]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-[13px] right-8 h-7 w-7 rotate-45 rounded-[8px] border border-[var(--card-border-soft)] bg-[var(--card-bg-warm)]"
                    />

                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-6 h-8 w-12 bg-[var(--card-bg-warm)]"
                    />

                    <div
                      className={`relative z-[1] flex h-full flex-1 flex-col ${
                        enableFixedHeightTruncation
                          ? 'min-h-[465.867px]'
                          : ''
                      }`}
                    >
                      {renderWarmTestimonialCard(
                        testimonial,
                        selectedWarmLayout,
                        {
                          isTruncationEnabled: enableFixedHeightTruncation,
                          isExpanded: Boolean(expandedTestimonials[index]),
                          onToggle: () =>
                            setExpandedTestimonials((currentState) => ({
                              ...currentState,
                              [index]: !currentState[index],
                            })),
                        },
                      )}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </ConfigurableSection>
  );
}
