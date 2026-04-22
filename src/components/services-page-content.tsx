"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { siteContent } from "@/content/site-content";
import { getSectionBackgroundClassName, type SectionBackgroundStyle } from "./site-style";

function getSelectedService(slug: string) {
  const services = siteContent.pages.home.asymmetricServiceGrid.bottomCards;

  return (
    services.find((service) => service.slug === slug) ??
    siteContent.pages.home.asymmetricServiceGrid.bottomCards[0]
  );
}

type ServicesPageSectionProps = Readonly<{
  backgroundStyle?: SectionBackgroundStyle;
}>;

export function ServicesMainSection({ backgroundStyle = "foco" }: ServicesPageSectionProps) {
  const content = siteContent.pages.home.services;
  const services = siteContent.pages.home.asymmetricServiceGrid.bottomCards;
  const defaultService = services[0];
  const [selectedSlug, setSelectedSlug] = useState(defaultService.slug);

  useEffect(() => {
    const syncSelectedService = () => {
      const hash = window.location.hash.replace(/^#/, "");
      const normalizedSlug = hash || defaultService.slug;

      setSelectedSlug(getSelectedService(normalizedSlug).slug);
    };

    syncSelectedService();
    window.addEventListener("hashchange", syncSelectedService);

    return () => {
      window.removeEventListener("hashchange", syncSelectedService);
    };
  }, [defaultService.slug]);

  const selectedService = getSelectedService(selectedSlug);

  const handleSelect = (slug: string) => {
    setSelectedSlug(slug);
    window.history.replaceState(window.history.state, "", `${window.location.pathname}#${slug}`);

    if (window.innerWidth < 1024) {
      document
        .getElementById("detalhes-servico")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className={`${getSectionBackgroundClassName(backgroundStyle)} py-20 lg:py-24`.trim()}>
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="max-w-[860px]">
          <div className="section-kicker-inline">
            <p className="section-kicker-inline-label">{content.eyebrow}</p>
          </div>

          <h1 className="type-section-title mt-4 text-[var(--color-trust)]">{content.title}</h1>

          <p className="type-section-body mt-6 max-w-[760px] text-[rgba(36,68,62,0.72)]">
            {content.description}
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="grid gap-4">
            {services.map((service, index) => {
              const isActive = service.slug === selectedService.slug;

              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => handleSelect(service.slug)}
                  aria-pressed={isActive}
                  className={`group border px-6 py-6 text-left transition-all duration-200 ${
                    isActive
                      ? "border-[var(--color-trust)] bg-[var(--color-trust)] text-[#f7f4ef] shadow-[0_18px_40px_rgba(36,68,62,0.16)]"
                      : "border-[rgba(36,68,62,0.08)] bg-[#eff8fb] text-[var(--color-trust)] hover:border-[rgba(36,68,62,0.2)] hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p
                        className={`text-[12px] font-medium uppercase tracking-[0.24em] ${
                          isActive ? "text-[#d6b287]" : "text-[var(--color-elegance)]"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </p>

                      <h2 className="type-card-title mt-4 text-[28px] leading-[0.98] tracking-[-0.04em]">
                        {service.title}
                      </h2>

                      <p
                        className={`type-card-body mt-4 max-w-[460px] text-[16px] leading-[1.6] ${
                          isActive ? "text-[rgba(247,244,239,0.82)]" : "text-[rgba(36,68,62,0.72)]"
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>

                    <ArrowRight
                      className={`mt-1 h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isActive
                          ? "translate-x-1 text-[#d6b287]"
                          : "text-[var(--color-elegance)] group-hover:translate-x-1"
                      }`}
                      strokeWidth={1.8}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <article
            id="detalhes-servico"
            className="relative overflow-hidden bg-[var(--color-trust)] px-6 py-8 text-[#f7f4ef] lg:px-10 lg:py-10"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_34%),linear-gradient(180deg,rgba(5,33,38,0.08),rgba(5,33,38,0.22))]" />

            <div className="relative">
              <p className="text-[13px] font-medium uppercase tracking-[0.24em] text-[#d6b287]">
                {content.detailEyebrow}
              </p>

              <p className="mt-3 text-[13px] uppercase tracking-[0.2em] text-[rgba(247,244,239,0.66)]">
                {content.detailTitlePrefix}
              </p>

              <h2 className="type-section-title mt-3 max-w-[680px] text-[#f7f4ef]">
                {selectedService?.title ?? content.detailFallbackLabel}
              </h2>

              <h3 className="mt-8 max-w-[640px] text-[24px] leading-[1.12] tracking-[-0.03em] text-[#f2e7d8]">
                {selectedService.detailTitle}
              </h3>

              <p className="type-section-body mt-6 max-w-[700px] text-[rgba(247,244,239,0.82)]">
                {selectedService.detailDescription}
              </p>

              <div className="mt-10 grid gap-4">
                {selectedService.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="border-l border-[rgba(214,178,135,0.55)] pl-4 text-[16px] leading-[1.6] text-[rgba(247,244,239,0.88)]"
                  >
                    {highlight}
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link
                  href={selectedService.cta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="action-base type-action-label action-text-warm"
                >
                  {selectedService.cta.label}
                  <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function ServicesCtaSection({ backgroundStyle = "none" }: ServicesPageSectionProps) {
  const content = siteContent.pages.home.services;
  const pageContent = siteContent.pages.services;

  return (
    <section className={`${getSectionBackgroundClassName(backgroundStyle)} py-16 lg:py-20`.trim()}>
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="max-w-[700px]">
          <p className="text-[13px] font-medium uppercase tracking-[0.26em] text-[var(--color-humanity)]">
            {pageContent.cta.eyebrow}
          </p>

          <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{content.ctaTitle}</h2>

          <p className="type-section-body mt-5 text-[rgba(36,68,62,0.72)]">
            {content.ctaDescription}
          </p>
        </div>

        <Link href="/contato" className="action-base type-action-label cta-solid-dark px-8 py-4">
          {pageContent.cta.buttonLabel}
          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.8} />
        </Link>
      </div>
    </section>
  );
}

export function ServicesStructuredApproachSection({
  backgroundStyle = "background",
}: ServicesPageSectionProps) {
  const content = siteContent.pages.services.structuredApproach;

  return (
    <section className={`${getSectionBackgroundClassName(backgroundStyle)} py-16 lg:py-20`.trim()}>
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="relative overflow-hidden border border-[rgba(160,128,93,0.18)] bg-[var(--color-background)] px-6 py-8 lg:px-10 lg:py-10">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: "url('/icon.svg')",
              backgroundPosition: "center top",
              backgroundRepeat: "repeat",
              backgroundSize: "58px auto",
            }}
          />

          <div className="relative grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
            <article>
              <div className="section-kicker-inline">
                <p className="section-kicker-inline-label">{content.eyebrow}</p>
              </div>

              <h2 className="mt-4 max-w-[640px] text-[40px] leading-[0.94] tracking-[-0.05em] text-[var(--color-trust)] lg:text-[56px]">
                {content.title}
              </h2>

              <div className="mt-8 space-y-5 text-[16px] leading-[1.48] text-[rgba(36,68,62,0.78)]">
                {content.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>

            <div className="grid gap-4">
              {content.steps.map((step) => (
                <article
                  key={step.eyebrow}
                  className="card-surface-warm border border-[rgba(160,128,93,0.2)] px-6 py-7 lg:px-7 lg:py-8"
                >
                  <p className="text-[12px] font-medium uppercase tracking-[0.26em] text-[var(--color-elegance)]">
                    {step.eyebrow}
                  </p>

                  <h3 className="mt-4 text-[42px] leading-[0.92] tracking-[-0.045em] text-[var(--color-trust)] lg:text-[50px]">
                    {step.title}
                  </h3>

                  <p className="mt-5 text-[16px] leading-[1.55] text-[rgba(36,68,62,0.78)]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ServicesPageContent() {
  return (
    <>
      <ServicesMainSection />
      <ServicesStructuredApproachSection />
      <ServicesCtaSection />
    </>
  );
}
