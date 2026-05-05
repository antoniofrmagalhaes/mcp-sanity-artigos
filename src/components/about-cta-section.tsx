import CtaButton from "./cta-button";
import { siteContent } from "@/content/site-content";

export default function AboutCtaSection() {
  const cta = siteContent.pages.about.cta;

  return (
    <section className="py-16 sm:py-18 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
        <div className="card-surface-warm px-6 py-8 text-center lg:px-10 lg:py-10">
          <p className="type-kicker-centered text-[var(--color-kicker-contrast)]">{cta.eyebrow}</p>
          <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{cta.title}</h2>
          <p className="type-section-body mx-auto mt-5 max-w-[680px] text-[rgba(36,68,62,0.74)]">
            {cta.description}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <CtaButton
              href={cta.primaryCta.href}
              variant="primary-gold"
              withIcon={false}
              className="px-6"
            >
              {cta.primaryCta.label}
            </CtaButton>
            <CtaButton
              href={cta.secondaryCta.href}
              variant="solid-dark"
              withIcon={false}
              className="px-6"
            >
              {cta.secondaryCta.label}
            </CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
