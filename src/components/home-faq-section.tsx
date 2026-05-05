import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { siteContent } from "@/content/site-content";

type FaqItemProps = Readonly<{
  answerClassName: string;
  answerWrapperClassName?: string;
  iconClassName: string;
  item: (typeof siteContent.pages.home.faq.items)[number];
  questionClassName: string;
  summaryClassName: string;
  summaryOverlay?: ReactNode;
}>;

const FAQ_ICON_BASE_CLASSNAME =
  "flex h-10 w-10 flex-shrink-0 items-center justify-center border transition-transform duration-200 group-open:rotate-180";

type AnimatedFaqBorderProps = Readonly<{
  trigger?: "hover" | "open";
}>;

function AnimatedFaqBorder({ trigger = "hover" }: AnimatedFaqBorderProps) {
  if (trigger === "open") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        <span className="absolute left-0 top-0 h-px w-0 bg-[var(--color-kicker-contrast)] transition-[width] duration-300 ease-out group-open:w-full" />
        <span className="absolute right-0 top-0 h-0 w-px bg-[var(--color-kicker-contrast)] transition-[height] duration-300 ease-out group-open:h-full" />
        <span className="absolute bottom-0 right-0 h-px w-0 bg-[var(--color-kicker-contrast)] transition-[width] duration-300 ease-out group-open:w-full" />
        <span className="absolute bottom-0 left-0 h-0 w-px bg-[var(--color-kicker-contrast)] transition-[height] duration-300 ease-out group-open:h-full" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
      <span className="absolute left-0 top-0 h-px w-0 bg-[var(--color-kicker-contrast)] transition-[width] duration-300 ease-out group-hover:w-full" />
      <span className="absolute right-0 top-0 h-0 w-px bg-[var(--color-kicker-contrast)] transition-[height] duration-300 ease-out group-hover:h-full" />
      <span className="absolute bottom-0 right-0 h-px w-0 bg-[var(--color-kicker-contrast)] transition-[width] duration-300 ease-out group-hover:w-full" />
      <span className="absolute bottom-0 left-0 h-0 w-px bg-[var(--color-kicker-contrast)] transition-[height] duration-300 ease-out group-hover:h-full" />
    </div>
  );
}

function FaqItem({
  item,
  answerClassName,
  answerWrapperClassName = "",
  iconClassName,
  questionClassName,
  summaryClassName,
  summaryOverlay,
}: FaqItemProps) {
  return (
    <>
      <summary className={summaryClassName}>
        {summaryOverlay}

        <h3 className={questionClassName}>{item.question}</h3>

        <span className={`${FAQ_ICON_BASE_CLASSNAME} ${iconClassName}`}>
          <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
        </span>
      </summary>

      <div className={answerWrapperClassName}>
        <p className={`${answerClassName} whitespace-pre-line`}>{item.answer}</p>
      </div>
    </>
  );
}

export default function HomeFaqSection() {
  const content = siteContent.pages.home.faq;

  return (
    <section className="faq-root py-16 sm:py-18 md:py-20 lg:py-24">
      <div className="faq-shell mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
        <div className="bg-[rgba(245,240,232,0.72)] px-5 py-14 text-[var(--color-noir)] md:px-8 lg:px-2 lg:py-6">
          <div className="mx-auto max-w-[860px] text-center">
            <p className="type-kicker-centered text-[var(--color-kicker-contrast)]">
              {content.eyebrow}
            </p>
            <h2 className="type-section-title mt-4 text-[var(--color-noir)]">{content.title}</h2>
            <p className="type-section-body mx-auto mt-5 max-w-[680px] text-[rgba(12,10,8,0.7)]">
              {content.description}
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-[980px] gap-5">
            {content.items.map((item, index) => {
              const isLastItem = index === content.items.length - 1;

              return (
                <details
                  key={item.question}
                  className="card-shadow-md group relative isolate overflow-hidden border border-[rgba(12,10,8,0.12)] bg-[var(--color-document)]"
                >
                  <div className={isLastItem ? "block" : "hidden group-open:block"}>
                    <AnimatedFaqBorder trigger={isLastItem ? "open" : "hover"} />
                  </div>
                  <FaqItem
                    item={item}
                    summaryClassName="relative z-10 flex min-h-[92px] cursor-pointer list-none items-center justify-between gap-5 px-5 py-7 group-open:static md:px-8"
                    summaryOverlay={
                      <div className="absolute inset-0 group-open:hidden">
                        <AnimatedFaqBorder />
                      </div>
                    }
                    questionClassName="max-w-[760px] text-[18px] font-medium uppercase leading-[1.45] tracking-[0.02em] text-[var(--color-noir)] transition-colors duration-200 group-hover:text-[var(--color-kicker-contrast)]"
                    iconClassName="h-8 w-8 border-transparent text-[var(--color-kicker-contrast)] transition-colors duration-200 group-hover:text-[var(--color-noir)]"
                    answerWrapperClassName="relative z-10 border-t border-[rgba(12,10,8,0.08)] px-5 py-6 md:px-8"
                    answerClassName="text-[16px] leading-[1.9] text-[rgba(12,10,8,0.7)]"
                  />
                </details>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
