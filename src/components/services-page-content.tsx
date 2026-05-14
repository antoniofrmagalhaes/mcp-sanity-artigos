"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { siteContent } from "@/content/site-content";
import { getSectionBackgroundClassName, type SectionBackgroundStyle } from "./site-style";

const SERVICES_CTA_BACKGROUND_IMAGE = "/images/servicos/cta-direcionamento-estrategico.png";
const SERVICES_INTRO_CTA_HREF =
  "https://wa.me/5531972241802?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20sobre%20meu%20caso.";

function getSelectedService(slug: string) {
  const services = siteContent.pages.services.items;

  return services.find((service) => service.slug === slug) ?? services[0];
}

type ServicesPageSectionProps = Readonly<{
  backgroundStyle?: SectionBackgroundStyle;
}>;

export function ServicesMainSection({ backgroundStyle = "none" }: ServicesPageSectionProps) {
  const content = siteContent.pages.home.services;
  const services = siteContent.pages.services.items;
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

  const sectionBackgroundClassName = getSectionBackgroundClassName(backgroundStyle);

  return (
    <>
      <section className="bg-[var(--color-dark-brown)] py-16 sm:py-18 md:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14">
            <div className="max-w-[860px]">
              <p className="type-kicker-centered text-left text-[var(--color-muted-gold)]">
                {content.eyebrow}
              </p>
              <h1 className="type-section-title mt-4 max-w-[760px] text-[var(--color-parchment)]">
                {content.title}
              </h1>
              <p className="type-section-body mt-5 max-w-[680px] text-[rgba(245,240,232,0.78)]">
                {content.description}
              </p>
            </div>

            <div className="w-full border border-[rgba(245,240,232,0.18)] bg-[rgba(245,240,232,0.04)] p-6 shadow-[var(--card-shadow-md)] backdrop-blur-sm lg:w-[480px] lg:justify-self-end">
              <p className="type-action-label text-[var(--color-muted-gold)] [--type-action-label-tracking:0.22em]">
                Atendimento
              </p>
              <Link
                href={SERVICES_INTRO_CTA_HREF}
                target="_blank"
                rel="noreferrer"
                className="action-base type-action-label cta-primary-gold mt-3 w-full justify-center whitespace-nowrap px-6 py-4"
              >
                Conversar sobre meu caso
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.8} />
              </Link>
            </div>
          </div>
          <div className="mt-12 h-px w-full bg-[linear-gradient(90deg,var(--color-muted-gold),rgba(201,169,110,0))] md:mt-14" />
        </div>
      </section>

      <section
        aria-label="Serviços disponíveis"
        className={`${sectionBackgroundClassName} pt-16 pb-16 sm:pt-18 sm:pb-18 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24`.trim()}
      >
        <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
          <div className="grid gap-5 md:gap-6 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="grid gap-5 md:gap-6">
              {services.map((service, index) => {
                const isActive = service.slug === selectedService.slug;

                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => handleSelect(service.slug)}
                    aria-pressed={isActive}
                    className={`group card-shadow-md cursor-pointer border px-6 py-6 text-left transition-all duration-200 ${
                      isActive
                        ? "border-[rgba(201,169,110,0.34)] bg-[var(--color-kicker-contrast)] text-[var(--color-parchment)]"
                        : "border-[rgba(12,10,8,0.1)] bg-[var(--color-document)] text-[var(--color-noir)] hover:border-[rgba(201,169,110,0.34)] hover:bg-[var(--color-kicker-contrast)] hover:text-[var(--color-parchment)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-6">
                      <div>
                        <p
                          className={`text-[12px] font-medium uppercase tracking-[0.24em] ${
                            isActive
                              ? "text-[var(--color-gold-highlight)]"
                              : "text-[var(--color-kicker-contrast)] transition-colors duration-200 group-hover:text-[var(--color-gold-highlight)]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </p>

                        <h2 className="type-card-title mt-4 text-[28px] leading-[0.98] tracking-[-0.04em] transition-colors duration-200">
                          {service.title}
                        </h2>

                        <p
                          className={`type-card-body mt-4 max-w-[460px] text-[16px] leading-[1.6] ${
                            isActive
                              ? "text-[rgba(245,240,232,0.86)]"
                              : "text-[rgba(12,10,8,0.7)] transition-colors duration-200 group-hover:text-[rgba(245,240,232,0.86)]"
                          }`}
                        >
                          {service.description}
                        </p>
                      </div>

                      <ArrowRight
                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                          isActive
                            ? "translate-x-1 text-[var(--color-gold-highlight)]"
                            : "text-[var(--color-kicker-contrast)] group-hover:translate-x-1 group-hover:text-[var(--color-gold-highlight)]"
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
              className="card-shadow-md relative overflow-hidden border border-[rgba(245,240,232,0.16)] bg-[var(--color-dark-brown)] px-6 py-8 text-[var(--color-parchment)] lg:px-10 lg:py-10"
            >
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(245,240,232,0.04),rgba(12,10,8,0.18))]" />

              <div className="relative">
                <p className="type-kicker-centered text-left text-[var(--color-muted-gold)]">
                  {content.detailEyebrow}
                </p>

                <h2 className="type-section-title mt-4 max-w-[680px] text-[var(--color-parchment)]">
                  {selectedService?.title ?? content.detailFallbackLabel}
                </h2>

                <h3 className="mt-8 max-w-[640px] text-[24px] leading-[1.12] tracking-[-0.03em] text-[var(--color-gold-highlight)]">
                  {selectedService.detailTitle}
                </h3>

                <p className="type-section-body mt-5 max-w-[700px] text-[rgba(245,240,232,0.82)]">
                  {selectedService.detailDescription}
                </p>

                <div className="mt-10 grid gap-4">
                  {selectedService.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="border-l border-[rgba(201,169,110,0.52)] pl-4 text-[15px] leading-[1.55] text-[rgba(245,240,232,0.88)]"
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
    </>
  );
}

export function ServicesCtaSection({ backgroundStyle = "none" }: ServicesPageSectionProps) {
  const pageContent = siteContent.pages.services;

  return (
    <section
      className={`${getSectionBackgroundClassName(backgroundStyle)} relative isolate overflow-hidden bg-[var(--color-noir)] py-16 sm:py-18 md:py-20 lg:py-24`.trim()}
      style={{
        backgroundImage: `url('${SERVICES_CTA_BACKGROUND_IMAGE}')`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(12,10,8,0.92)_0%,rgba(12,10,8,0.76)_48%,rgba(12,10,8,0.5)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[rgba(12,10,8,0.16)]" />

      <div className="mx-auto flex w-full max-w-[1336px] flex-col gap-8 px-4 sm:px-5 md:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="max-w-[720px]">
          <p className="type-kicker-centered text-left text-[var(--color-muted-gold)]">
            {pageContent.cta.eyebrow}
          </p>

          <h2 className="type-section-title mt-4 text-[var(--color-parchment)]">
            {pageContent.cta.title}
          </h2>

          <p className="type-section-body mt-5 max-w-[680px] text-[rgba(245,240,232,0.84)]">
            {pageContent.cta.description}
          </p>
        </div>

        <Link
          href={pageContent.cta.href}
          target="_blank"
          rel="noreferrer"
          className="action-base type-action-label cta-outline-dark-surface button-shadow-pressable px-8 py-4 transition-[background-color,border-color,color,box-shadow] duration-200 ease-in-out"
        >
          {pageContent.cta.buttonLabel}
          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.8} />
        </Link>
      </div>
    </section>
  );
}

export function ServicesStructuredApproachSection({
  backgroundStyle = "none",
}: ServicesPageSectionProps) {
  const content = siteContent.pages.services.structuredApproach;

  return (
    <section
      className={`${getSectionBackgroundClassName(backgroundStyle)} py-16 sm:py-18 md:py-20 lg:py-24`.trim()}
    >
      <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <article className="lg:self-center">
            <div>
              <p className="type-kicker-centered text-left text-[var(--color-kicker-contrast)]">
                {content.eyebrow}
              </p>
            </div>

            <h2 className="type-section-title mt-4 max-w-[640px] text-[var(--color-noir)]">
              {content.title}
            </h2>

            <div className="mt-5 space-y-5 text-[16px] leading-[1.6] text-[rgba(12,10,8,0.74)] lg:text-[17px]">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>

          <div className="grid gap-4">
            {content.steps.map((step) => (
              <article
                key={step.eyebrow}
                className="card-surface-document card-shadow-md px-6 py-7 lg:px-7 lg:py-8"
              >
                <p className="type-kicker-centered text-left text-[var(--color-kicker-contrast)]">
                  {step.eyebrow}
                </p>

                <h3 className="type-card-title mt-4 text-[var(--color-noir)] [--type-card-title-size:clamp(1.375rem,2.8vw,1.5rem)]">
                  {step.title}
                </h3>

                <p className="type-card-body mt-4 text-[rgba(12,10,8,0.72)]">{step.description}</p>
              </article>
            ))}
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
      <ServicesCtaSection />
      <ServicesStructuredApproachSection />
    </>
  );
}
