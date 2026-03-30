'use client';

import { Quote, Star } from "lucide-react";
import { siteContent } from "../content/site-content";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

export default function TestimonialCarouselSection() {
  const content = siteContent.pages.home.testimonials;

  return (
    <section className="py-24">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-[14px] font-medium uppercase tracking-[0.32em] text-[var(--color-humanity)]">
            {content.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-[62px] leading-[0.94] tracking-[-0.05em] text-[var(--color-trust)]">
            {content.title}
          </h2>
          <p className="mx-auto mt-5 max-w-[680px] text-[18px] leading-[1.65] text-[rgba(36,68,62,0.72)]">
            {content.description}
          </p>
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
              768: { slidesPerView: 2.1, spaceBetween: 24 },
              1200: { slidesPerView: 2, spaceBetween: 24 },
            }}
            className="testimonial-swiper !pb-14"
          >
            {content.items.map((testimonial) => (
              <SwiperSlide key={testimonial.name}>
                <article className="flex h-full min-h-[360px] flex-col border border-[rgba(36,68,62,0.08)] bg-[#e8dccb] p-8 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[24px] font-semibold leading-none tracking-[-0.03em] text-[var(--color-trust)]">
                        {testimonial.name}
                      </p>

                      <p className="mt-3 text-[12px] uppercase tracking-[0.22em] text-[var(--color-elegance)]">
                        {testimonial.role}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center border border-[rgba(160,128,93,0.24)] bg-[rgba(160,128,93,0.08)] text-[var(--color-elegance)]">
                      <Quote className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                  </div>

                  <div className="mt-8 border-t border-[rgba(36,68,62,0.08)] pt-8">
                    <p className="flex-1 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.74)]">
                      “{testimonial.content}”
                    </p>

                    <div className="mt-8 flex items-center justify-end gap-3">
                      <div className="flex items-center gap-1.5 text-[var(--color-elegance)]">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star
                            key={index}
                            className="h-4.5 w-4.5 fill-current"
                            strokeWidth={1.7}
                          />
                        ))}
                      </div>

                      <span className="text-[13px] font-medium tracking-[0.08em] text-[var(--color-lightness)]">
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
    </section>
  );
}
