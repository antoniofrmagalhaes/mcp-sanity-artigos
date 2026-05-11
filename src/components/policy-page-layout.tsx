import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type PolicyFact = {
  label: string;
  value: string;
};

type PolicySection = {
  id: string;
  title: string;
  paragraphs: string[];
  listItems?: string[];
};

export type PolicyPageContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  facts: PolicyFact[];
  indexTitle: string;
  contactCard: {
    eyebrow: string;
    description: string;
    primaryValue: string;
    secondaryValue: string;
    ctaLabel: string;
    ctaHref: string;
  };
  sections: PolicySection[];
  lastUpdatedLabel: string;
  lastUpdatedText: string;
};

type PolicyPageLayoutProps = Readonly<{
  content: PolicyPageContent;
}>;

export default function PolicyPageLayout({ content }: PolicyPageLayoutProps) {
  return (
    <div className="bg-[var(--color-background)] pb-24 pt-[84px]">
      <section className="bg-[var(--color-dark-brown)] py-16 sm:py-18 md:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
          <div className="max-w-[760px]">
            <p className="type-kicker-centered text-left text-[var(--color-muted-gold)]">
              {content.hero.eyebrow}
            </p>

            <h1 className="type-section-title mt-4 text-[var(--color-parchment)]">
              {content.hero.title}
            </h1>

            <p className="type-section-body mt-5 max-w-[680px] text-[rgba(245,240,232,0.78)]">
              {content.hero.description}
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.facts.map((item) => (
              <article
                key={item.label}
                className="border border-[rgba(245,240,232,0.16)] bg-[rgba(245,240,232,0.05)] px-5 py-6"
              >
                <p className="type-action-label text-[var(--color-muted-gold)] [--type-action-label-size:0.6875rem] [--type-action-label-tracking:0.18em]">
                  {item.label}
                </p>
                <p className="type-card-body mt-3 text-[rgba(245,240,232,0.84)]">{item.value}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-18 md:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
          <div className="max-w-[860px] space-y-12 md:space-y-14">
            {content.sections.map((section) => (
              <article
                id={section.id}
                key={section.id}
                className="scroll-mt-28 border-b border-[rgba(12,10,8,0.12)] pb-12 last:border-b-0 last:pb-0 md:pb-14"
              >
                <h2 className="type-card-title text-[var(--color-noir)] [--type-card-title-size:clamp(1.625rem,2.3vw,2.1875rem)]">
                  {section.title}
                </h2>

                <div className="type-paragraph-body mt-5 space-y-4 text-[rgba(12,10,8,0.74)]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.listItems ? (
                  <ul className="type-paragraph-body mt-5 space-y-3 border-l border-[rgba(160,128,93,0.32)] pl-5 text-[rgba(12,10,8,0.76)]">
                    {section.listItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>

          <div className="mt-12 max-w-[860px] border-t border-[rgba(12,10,8,0.12)] pt-6">
            <p className="type-kicker-centered text-left text-[var(--color-kicker-contrast)]">
              {content.lastUpdatedLabel}
            </p>
            <p className="type-paragraph-body mt-3 text-[rgba(12,10,8,0.74)]">
              {content.lastUpdatedText}
            </p>
          </div>

          <aside className="mt-12 max-w-[860px] bg-[var(--color-dark-brown)] px-6 py-8 text-[var(--color-parchment)] lg:px-10 lg:py-10">
            <p className="type-kicker-centered text-left text-[var(--color-muted-gold)]">
              {content.contactCard.eyebrow}
            </p>
            <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
              <div>
                <p className="type-section-body max-w-[680px] text-[rgba(245,240,232,0.8)]">
                  {content.contactCard.description}
                </p>
                <p className="mt-6 text-[15px] font-medium leading-[1.6] text-[var(--color-parchment)]">
                  {content.contactCard.primaryValue}
                </p>
                <p className="mt-2 text-[15px] font-medium leading-[1.6] text-[rgba(245,240,232,0.82)]">
                  {content.contactCard.secondaryValue}
                </p>
              </div>
              <Link
                href={content.contactCard.ctaHref}
                className="action-base type-action-label cta-outline-dark-surface group justify-center"
              >
                {content.contactCard.ctaLabel}
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={1.8}
                />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
