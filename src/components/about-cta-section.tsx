import Image from "next/image";
import Link from "next/link";
import CtaButton from "./cta-button";
import { siteContent } from "@/content/site-content";

const ABOUT_CTA_IMAGE_SRC = "/images/sobre/cta-balanca-direito.png";

export default function AboutCtaSection() {
  const cta = siteContent.pages.about.cta;

  return (
    <section className="py-16 sm:py-18 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
        <div className="relative min-h-[420px] overflow-hidden bg-[var(--color-dark-brown)] shadow-[0_10px_24px_rgba(12,10,8,0.24),0_2px_6px_rgba(12,10,8,0.16)]">
          <Image
            src={ABOUT_CTA_IMAGE_SRC}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 1336px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,10,8,0.9)_0%,rgba(12,10,8,0.76)_42%,rgba(12,10,8,0.34)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,10,8,0.12)_0%,rgba(12,10,8,0.46)_100%)]" />

          <div className="relative flex min-h-[420px] items-center px-6 py-10 lg:px-10 lg:py-12">
            <div className="max-w-[720px]">
              <p className="type-kicker-centered text-left text-[var(--color-muted-gold)]">
                {cta.eyebrow}
              </p>
              <h2 className="type-section-title mt-4 text-[var(--color-parchment)]">{cta.title}</h2>
              <div className="mt-5 max-w-[680px] space-y-4">
                {cta.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="type-section-body text-[rgba(245,240,232,0.78)]">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <CtaButton
                  href={cta.primaryCta.href}
                  variant="primary-gold"
                  withIcon={false}
                  className="px-6"
                >
                  {cta.primaryCta.label}
                </CtaButton>
                <Link
                  href={cta.secondaryCta.href}
                  className="action-base type-action-label cta-outline-dark-surface px-6"
                >
                  {cta.secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
