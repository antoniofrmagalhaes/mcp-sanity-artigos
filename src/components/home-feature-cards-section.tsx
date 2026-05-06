import Link from "next/link";
import { ArrowUpRight, CircleAlert, HandCoins, HousePlus, Link2 } from "lucide-react";
import { siteContent } from "@/content/site-content";

const icons = [CircleAlert, Link2, HandCoins, HousePlus];
export default function HomeFeatureCardsSection() {
  const content = siteContent.pages.home.featureCards;

  return (
    <section className="py-16 sm:py-18 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
        <div className="mx-auto max-w-[740px] text-center">
          <p className="type-kicker-centered text-[var(--color-kicker-contrast)]">
            {content.eyebrow}
          </p>

          <h2 className="type-section-title mt-4 text-[var(--color-noir)]">{content.title}</h2>
        </div>

        <div className="mt-14 grid gap-3 lg:grid-cols-4">
          {content.items.map(({ description, title }, index) => {
            const Icon = icons[index];

            return (
              <Link
                key={title}
                href={content.cta.href}
                aria-label={`${content.cta.ariaLabelPrefix} ${title}`}
                className="card-surface-document-interactive card-shadow-md group min-h-[250px] px-5 py-6"
              >
                <div className="flex h-full flex-col">
                  <Icon
                    className="h-11 w-11 text-[var(--color-kicker-contrast)]"
                    strokeWidth={1.5}
                  />

                  <h3 className="type-card-title mt-9 max-w-[210px] text-[var(--color-noir)] [--type-card-title-size:24px]">
                    {title}
                  </h3>

                  <p className="type-card-body mt-3 max-w-[220px] flex-1 text-[14px] leading-[1.45] text-[rgba(12,10,8,0.68)]">
                    {description}
                  </p>

                  <span className="action-base type-action-label action-text-contrast mt-6 self-end">
                    {content.cta.label}
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      strokeWidth={1.8}
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
