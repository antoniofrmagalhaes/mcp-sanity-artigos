"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { siteContent } from "../content/site-content";

function getSelectedService(slug: string) {
  const services = siteContent.pages.home.asymmetricServiceGrid.bottomCards;

  return (
    services.find((service) => service.slug === slug) ??
    siteContent.pages.home.asymmetricServiceGrid.bottomCards[0]
  );
}

export default function ServicesPageContent() {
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
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}#${slug}`
    );

    if (window.innerWidth < 1024) {
      document
        .getElementById("detalhes-servico")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <section className="bg-[linear-gradient(180deg,#f7f4ef_0%,#ffffff_100%)] py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-[860px]">
            <p className="text-[14px] font-medium uppercase tracking-[0.3em] text-[var(--color-humanity)]">
              {content.eyebrow}
            </p>

            <h1 className="mt-4 font-serif text-[52px] leading-[0.94] tracking-[-0.05em] text-[var(--color-trust)] lg:text-[72px]">
              {content.title}
            </h1>

            <p className="mt-6 max-w-[760px] text-[18px] leading-[1.68] text-[rgba(36,68,62,0.72)]">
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
                            isActive
                              ? "text-[#d6b287]"
                              : "text-[var(--color-elegance)]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </p>

                        <h2 className="mt-4 font-serif text-[34px] leading-[0.98] tracking-[-0.04em]">
                          {service.title}
                        </h2>

                        <p
                          className={`mt-4 max-w-[460px] text-[16px] leading-[1.55] ${
                            isActive
                              ? "text-[rgba(247,244,239,0.82)]"
                              : "text-[rgba(36,68,62,0.72)]"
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

                <h2 className="mt-3 max-w-[680px] font-serif text-[44px] leading-[0.96] tracking-[-0.05em] lg:text-[58px]">
                  {selectedService?.title ?? content.detailFallbackLabel}
                </h2>

                <h3 className="mt-8 max-w-[640px] text-[24px] leading-[1.12] tracking-[-0.03em] text-[#f2e7d8]">
                  {selectedService.detailTitle}
                </h3>

                <p className="mt-6 max-w-[700px] text-[18px] leading-[1.7] text-[rgba(247,244,239,0.82)]">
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
                    className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.16em] text-[#d6b287] transition-opacity duration-200 hover:opacity-80"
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

      <section className="bg-[#f7f1ea] py-16 lg:py-20">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div className="max-w-[700px]">
            <p className="text-[13px] font-medium uppercase tracking-[0.26em] text-[var(--color-humanity)]">
              Direcionamento inicial
            </p>

            <h2 className="mt-4 font-serif text-[42px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)] lg:text-[58px]">
              {content.ctaTitle}
            </h2>

            <p className="mt-5 text-[18px] leading-[1.65] text-[rgba(36,68,62,0.72)]">
              {content.ctaDescription}
            </p>
          </div>

          <Link
            href="/#contato"
            className="inline-flex items-center gap-2 self-start bg-[var(--color-trust)] px-8 py-4 text-[13px] font-medium uppercase tracking-[0.16em] text-[#f7f4ef] transition-opacity duration-200 hover:opacity-90"
          >
            Agendar uma conversa
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.8} />
          </Link>
        </div>
      </section>
    </>
  );
}
