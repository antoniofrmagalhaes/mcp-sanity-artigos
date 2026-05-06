"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteContent } from "@/content/site-content";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

export default function HomeArticlePreviewCarouselSection() {
  const content = siteContent.pages.home.articlePreviewCarousel;

  return (
    <section className="py-16 sm:py-18 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[760px]">
            <p className="type-kicker-centered text-left text-[var(--color-kicker-contrast)]">
              {content.eyebrow}
            </p>
            <h2 className="type-section-title mt-4 text-[var(--color-noir)]">{content.title}</h2>
            <p className="type-section-body mt-5 max-w-[640px] text-[rgba(12,10,8,0.7)]">
              {content.description}
            </p>
          </div>

          <Link
            href={content.viewAll.href}
            className="action-base type-action-label cta-outline-contrast button-shadow-pressable self-start"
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
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2.1, spaceBetween: 24 },
              1200: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="article-swiper !pb-14"
          >
            {content.items.map((article) => (
              <SwiperSlide key={article.slug}>
                <Link
                  href={`/artigos/${article.slug}`}
                  className="card-surface-document-interactive card-shadow-md group flex h-full min-h-[368px] flex-col p-7"
                >
                  <div className="flex flex-1 flex-col">
                    <p className="type-action-label text-[var(--color-kicker-contrast)]">
                      {article.category}
                    </p>

                    <h3 className="type-card-title mt-4 text-[var(--color-noir)]">
                      {article.title}
                    </h3>

                    <p className="type-card-body mt-5 flex-1 text-[rgba(12,10,8,0.68)]">
                      {article.excerpt}
                    </p>

                    <span className="action-base type-action-label action-text-contrast mt-6 self-end">
                      {content.readMoreLabel}
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                        strokeWidth={1.8}
                      />
                    </span>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
