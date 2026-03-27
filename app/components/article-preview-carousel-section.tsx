'use client';

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteContent } from "../content/site-content";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

export default function ArticlePreviewCarouselSection() {
  const content = siteContent.pages.home.articlePreviewCarousel;

  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[760px]">
            <p className="text-[14px] font-medium uppercase tracking-[0.32em] text-[var(--color-humanity)]">
              {content.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-[62px] leading-[0.94] tracking-[-0.05em] text-[var(--color-trust)]">
              {content.title}
            </h2>
            <p className="mt-5 max-w-[640px] text-[18px] leading-[1.65] text-[rgba(36,68,62,0.72)]">
              {content.description}
            </p>
          </div>

          <Link
            href={content.viewAll.href}
            className="inline-flex items-center gap-2 self-start border border-[rgba(160,128,93,0.44)] px-5 py-3 text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-colors duration-200 hover:bg-[rgba(203,170,139,0.12)]"
          >
            {content.viewAll.label}
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </div>

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1.1}
            allowTouchMove
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            grabCursor
            pagination={{ clickable: true }}
            simulateTouch
            touchStartPreventDefault={false}
            breakpoints={{
              768: { slidesPerView: 2.1, spaceBetween: 24 },
              1200: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="article-swiper !pb-14"
          >
            {content.items.map((article) => (
              <SwiperSlide key={article.slug}>
                <article className="flex h-full min-h-[368px] flex-col border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] p-7 shadow-[0_16px_36px_rgba(15,23,42,0.06)]">
                  <div className="flex flex-1 flex-col">
                    <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--color-humanity)]">
                      {article.category}
                    </p>

                    <h3 className="mt-4 font-serif text-[34px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)]">
                      {article.title}
                    </h3>

                    <p className="mt-5 flex-1 text-[16px] leading-[1.7] text-[rgba(36,68,62,0.72)]">
                      {article.excerpt}
                    </p>

                    <Link
                      href={`/artigos/${article.slug}`}
                      className="group mt-6 inline-flex items-center gap-2 self-end text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-opacity duration-200 hover:opacity-80"
                    >
                      {content.readMoreLabel}
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                        strokeWidth={1.8}
                      />
                    </Link>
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
