"use client";

import { useState, type CSSProperties } from "react";
import { siteContent } from "@/content/site-content";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

type TestimonialItem = (typeof siteContent.pages.home.testimonials.items)[number];
const MIN_CHARACTERS_FOR_TRUNCATION_TOGGLE = 170;

function renderWarmTestimonialCard(
  testimonial: TestimonialItem,
  ui: typeof siteContent.pages.home.testimonials.ui,
  quoteConfig: {
    isTruncationEnabled: boolean;
    isExpanded: boolean;
    onToggle: () => void;
  },
) {
  const hasName = Boolean(testimonial.name?.trim());
  const hasRole = Boolean(testimonial.role?.trim());
  const quoteClassName = "text-[18px] leading-[1.85] text-[rgba(12,10,8,0.78)]";
  const nameClassName = "text-[15px] font-semibold leading-none text-[var(--color-noir)]";
  const roleClassName = `mt-2 text-[12px] uppercase tracking-[0.18em] text-[rgba(12,10,8,0.48)]${
    quoteConfig.isTruncationEnabled ? " h-[36px] overflow-hidden" : ""
  }`;
  const canToggleQuote =
    quoteConfig.isTruncationEnabled &&
    testimonial.content.trim().length > MIN_CHARACTERS_FOR_TRUNCATION_TOGGLE;
  const shouldTruncateQuote = canToggleQuote && !quoteConfig.isExpanded;
  const truncatedQuoteStyle: CSSProperties | undefined = shouldTruncateQuote
    ? {
        display: "-webkit-box",
        WebkitLineClamp: 4,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
      }
    : undefined;

  const renderQuote = (extraClassName?: string) => (
    <div
      className={
        quoteConfig.isTruncationEnabled
          ? "flex min-h-[165.43px] flex-col justify-between"
          : undefined
      }
    >
      <p
        className={`${quoteClassName}${extraClassName ? ` ${extraClassName}` : ""}`}
        style={truncatedQuoteStyle}
      >
        “{testimonial.content}”
      </p>

      {canToggleQuote ? (
        <button
          type="button"
          aria-expanded={quoteConfig.isExpanded}
          onClick={quoteConfig.onToggle}
          className={`testimonial-no-swipe type-action-label w-fit cursor-pointer self-end text-right text-[10px] leading-none text-[var(--color-muted-gold)] transition-opacity hover:opacity-80 ${
            quoteConfig.isExpanded ? "mt-5 pt-1" : "mt-3"
          }`}
        >
          {quoteConfig.isExpanded ? ui.collapseLabel : ui.expandLabel}
        </button>
      ) : null}
    </div>
  );

  const footer = (hasName || hasRole) && (
    <div className="relative z-[1] mt-8 border-t border-[rgba(12,10,8,0.10)] pt-5">
      {hasName && <p className={nameClassName}>{testimonial.name}</p>}
      {hasRole && <p className={roleClassName}>{testimonial.role}</p>}
    </div>
  );

  return (
    <>
      <div className="relative z-[1] mb-6 space-y-2">
        <div className="h-px w-full bg-[rgba(160,128,93,0.18)]" />
        <div className="h-px w-[78%] bg-[rgba(160,128,93,0.28)]" />
        <div className="h-px w-[56%] bg-[rgba(160,128,93,0.38)]" />
      </div>

      <div className="relative z-[1] flex-1">{renderQuote()}</div>

      {footer}
    </>
  );
}

const HOME_ENABLE_FIXED_HEIGHT_TRUNCATION = true;

export default function HomeTestimonialCarouselSection() {
  const content = siteContent.pages.home.testimonials;
  const testimonialUi = content.ui;
  const [expandedTestimonials, setExpandedTestimonials] = useState<Record<number, boolean>>({});

  return (
    <section className="py-16 sm:py-18 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
        <div className="mx-auto max-w-[760px] text-center">
          <div>
            <p className="type-kicker-centered text-[var(--color-kicker-contrast)]">
              {content.eyebrow}
            </p>

            <h2 className="type-section-title mt-4 text-[var(--color-noir)]">{content.title}</h2>

            <p className="type-section-body mx-auto mt-5 max-w-[680px] text-[rgba(12,10,8,0.7)]">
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
            grabCursor={!HOME_ENABLE_FIXED_HEIGHT_TRUNCATION}
            noSwiping={HOME_ENABLE_FIXED_HEIGHT_TRUNCATION}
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
              <SwiperSlide key={`${testimonial.name ?? "testimonial"}-${index}`}>
                <article className="relative h-full pt-2 pr-2 pb-8">
                  <div className="card-surface-document card-shadow-md relative flex h-full min-h-[280px] flex-col justify-between px-7 py-6 text-[var(--color-noir)]">
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-[13px] right-8 h-7 w-7 rotate-45 rounded-[8px] border border-[var(--card-border-soft)] bg-[var(--color-document)]"
                    />

                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-6 h-8 w-12 bg-[var(--color-document)]"
                    />

                    <div className="relative z-[1] flex h-full flex-1 flex-col">
                      {renderWarmTestimonialCard(testimonial, testimonialUi, {
                        isTruncationEnabled: HOME_ENABLE_FIXED_HEIGHT_TRUNCATION,
                        isExpanded: Boolean(expandedTestimonials[index]),
                        onToggle: () =>
                          setExpandedTestimonials((currentState) => ({
                            ...currentState,
                            [index]: !currentState[index],
                          })),
                      })}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
