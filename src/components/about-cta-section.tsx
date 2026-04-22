import CtaButton from "./cta-button";
import { siteContent } from "@/content/site-content";

export default function AboutCtaSection() {
  const cta = siteContent.pages.about.cta;

  return (
    <section className="py-18 lg:py-24">
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-10">
        <div className="card-surface-warm px-7 py-10 text-center lg:px-12 lg:py-12">
          <p className="type-kicker-centered text-[var(--color-humanity)]">{cta.eyebrow}</p>
          <h2 className="type-section-title mt-6 text-[var(--color-trust)]">{cta.title}</h2>
          <p className="type-section-body mx-auto mt-6 max-w-[720px] text-[rgba(36,68,62,0.74)]">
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
