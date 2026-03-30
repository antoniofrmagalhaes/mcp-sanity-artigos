import { CircleAlert, HandCoins, HousePlus, Link2 } from "lucide-react";
import { siteContent } from "../content/site-content";

const icons = [CircleAlert, Link2, HandCoins, HousePlus];

export default function FeatureCardsSection() {
  const content = siteContent.pages.home.featureCards;

  return (
    <section className="py-24">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="text-[14px] font-medium uppercase tracking-[0.28em] text-[var(--color-humanity)]">
            {content.eyebrow}
          </p>

          <h2 className="mt-4 font-serif text-[62px] leading-[0.95] tracking-[-0.04em] text-[var(--color-trust)]">
            {content.title}
          </h2>
        </div>

        <div className="mt-14 grid gap-3 lg:grid-cols-4">
          {content.items.map(({ description, title }, index) => {
            const Icon = icons[index];

            return (
              <article
                key={title}
                className="min-h-[250px] border border-[rgba(36,68,62,0.08)] bg-[#ece0d1] px-5 py-6 shadow-[0_10px_26px_rgba(15,23,42,0.08)]"
              >
                <Icon
                  className="h-11 w-11 text-[var(--color-humanity)]"
                  strokeWidth={1.5}
                />

                <h3 className="mt-9 max-w-[210px] font-sans text-[23px] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--color-trust)]">
                  {title}
                </h3>

                <p className="mt-3 max-w-[220px] text-[14px] leading-[1.35] text-[var(--color-lightness)]">
                  {description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
