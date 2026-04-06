'use client';

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteContent } from "../content/site-content";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import type { StyleSectionLayoutConfig } from "@/app/home-layout/config";
import ConfigurableSection from "./configurable-section";

type ArticlePreviewCarouselSectionProps = Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
}>;

export default function ArticlePreviewCarouselSection({
  backgroundStyle = "none",
}: ArticlePreviewCarouselSectionProps) {
  const content = siteContent.pages.home.articlePreviewCarousel;

  return (
    <ConfigurableSection
      configSection="home-article-preview"
      configLabel="Artigos"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className="py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[760px]">
            <div className="section-kicker-inline">
              <p className="section-kicker-inline-label">{content.eyebrow}</p>
            </div>
            <h2 className="type-section-title mt-4 text-[var(--color-trust)]">
              {content.title}
            </h2>
            <p className="type-section-body mt-5 max-w-[640px] text-[rgba(36,68,62,0.72)]">
              {content.description}
            </p>
          </div>

          <Link
            href={content.viewAll.href}
            className="action-base type-action-label cta-outline-light self-start"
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
                  className="card-surface-warm-interactive group flex h-full min-h-[368px] flex-col p-7"
                >
                  <div className="flex flex-1 flex-col">
                    <p className="type-action-label text-[var(--color-elegance)]">
                      {article.category}
                    </p>

                    <h3 className="type-card-title mt-4 text-[var(--color-trust)]">
                      {article.title}
                    </h3>

                    <p className="type-card-body mt-5 flex-1 text-[rgba(36,68,62,0.72)]">
                      {article.excerpt}
                    </p>

                    <span className="action-base type-action-label action-text-warm mt-6 self-end">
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
    </ConfigurableSection>
  );
}
