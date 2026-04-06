'use client';

import { Quote, Star } from "lucide-react";
import { siteContent } from "../content/site-content";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import type {
  HomeSectionVariant,
  StyleSectionLayoutConfig,
} from "@/app/home-layout/config";
import ConfigurableSection from "./configurable-section";

type TestimonialCarouselSectionProps = Readonly<{
  variant?: HomeSectionVariant;
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
}>;

export default function TestimonialCarouselSection({
  variant = "default",
  backgroundStyle = "none",
}: TestimonialCarouselSectionProps) {
  const content = siteContent.pages.home.testimonials;
  const isSplitVariant = variant === "v1";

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
              ? "grid gap-10 lg:grid-cols-[minmax(280px,0.48fr)_minmax(0,1fr)] lg:items-end"
              : "mx-auto max-w-[760px] text-center"
          }`}
        >
          <div className={isSplitVariant ? "max-w-[420px]" : ""}>
            <p className="type-kicker-centered text-[var(--color-humanity)]">
              {content.eyebrow}
            </p>
            <h2 className="type-section-title mt-4 text-[var(--color-trust)]">
              {content.title}
            </h2>
            <p
              className={`type-section-body mt-5 text-[rgba(36,68,62,0.72)] ${
                isSplitVariant ? "max-w-[420px]" : "mx-auto max-w-[680px]"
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
            slidesPerView={1.1}
            allowTouchMove
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            grabCursor
            pagination={{ clickable: true }}
            simulateTouch
            touchStartPreventDefault={false}
            breakpoints={{
              768: { slidesPerView: isSplitVariant ? 1.4 : 2.1, spaceBetween: 24 },
              1200: { slidesPerView: isSplitVariant ? 1.7 : 2, spaceBetween: 24 },
            }}
            className="testimonial-swiper !pb-14"
          >
            {content.items.map((testimonial) => (
              <SwiperSlide key={testimonial.name}>
                <article
                  className={`flex h-full min-h-[360px] flex-col p-8 ${
                    isSplitVariant ? "bg-[var(--color-trust)] text-[#f7f4ef]" : "card-surface-warm"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p
                        className={`text-[24px] font-semibold leading-none tracking-[-0.03em] ${
                          isSplitVariant ? "text-[#f7f4ef]" : "text-[var(--color-trust)]"
                        }`}
                      >
                        {testimonial.name}
                      </p>

                      <p
                        className={`mt-3 text-[12px] uppercase tracking-[0.22em] ${
                          isSplitVariant ? "text-[#d6b287]" : "text-[var(--color-elegance)]"
                        }`}
                      >
                        {testimonial.role}
                      </p>
                    </div>

                    <div
                      className={`flex h-11 w-11 items-center justify-center ${
                        isSplitVariant
                          ? "border border-[rgba(214,178,135,0.34)] text-[#d6b287]"
                          : "card-accent-frame text-[var(--color-elegance)]"
                      }`}
                    >
                      <Quote className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                  </div>

                  <div
                    className={`mt-8 pt-8 ${
                      isSplitVariant
                        ? "border-t border-[rgba(214,178,135,0.2)]"
                        : "border-t border-[rgba(36,68,62,0.08)]"
                    }`}
                  >
                    <p
                      className={`flex-1 text-[18px] leading-[1.85] ${
                        isSplitVariant
                          ? "text-[rgba(247,244,239,0.82)]"
                          : "text-[rgba(36,68,62,0.74)]"
                      }`}
                    >
                      “{testimonial.content}”
                    </p>

                    <div className="mt-8 flex items-center justify-end gap-3">
                      <div
                        className={`flex items-center gap-1.5 ${
                          isSplitVariant ? "text-[#d6b287]" : "text-[var(--color-elegance)]"
                        }`}
                      >
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star
                            key={index}
                            className="h-4.5 w-4.5 fill-current"
                            strokeWidth={1.7}
                          />
                        ))}
                      </div>

                      <span
                        className={`text-[13px] font-medium tracking-[0.08em] ${
                          isSplitVariant ? "text-[rgba(247,244,239,0.62)]" : "text-[var(--color-lightness)]"
                        }`}
                      >
                        5/5
                      </span>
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
