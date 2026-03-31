import { ChevronDown } from "lucide-react";
import { siteContent } from "../content/site-content";

export default function FaqSection() {
  const content = siteContent.pages.home.faq;

  return (
    <section
      data-config-section="home-faq"
      data-config-label="FAQ"
      data-default-background-style="none"
      data-default-orientation="padrao"
      className="py-24"
    >
      <div className="faq-shell mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="faq-intro max-w-[760px]">
          <div className="section-kicker-inline">
            <p className="section-kicker-inline-label">{content.eyebrow}</p>
          </div>

          <h2 className="type-section-title mt-4 text-[var(--color-trust)]">
            {content.title}
          </h2>

          <p className="type-section-body mt-5 max-w-[700px] text-[rgba(36,68,62,0.72)]">
            {content.description}
          </p>
        </div>

        <div className="faq-list mt-12 border-t border-[rgba(36,68,62,0.08)]">
          {content.items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-[rgba(36,68,62,0.08)] py-6"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                <h3 className="type-card-title max-w-[860px] text-[24px] leading-[1.04] tracking-[-0.03em] text-[var(--color-trust)]">
                  {item.question}
                </h3>

                <span className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center border border-[rgba(160,128,93,0.28)] text-[var(--color-elegance)] transition-transform duration-200 group-open:rotate-180">
                  <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
                </span>
              </summary>

              <div className="faq-answer max-w-[840px] pt-5">
                <p className="type-card-body text-[rgba(36,68,62,0.72)]">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
