import { ChevronDown } from "lucide-react";
import { siteContent } from "../content/site-content";
import type { HomeSectionVariant } from "@/app/home-layout/config";

type FaqSectionProps = Readonly<{
  variant?: HomeSectionVariant;
}>;

type FaqItemProps = Readonly<{
  answerClassName: string;
  answerWrapperClassName?: string;
  iconClassName: string;
  questionClassName: string;
  summaryClassName: string;
}>;

const FAQ_ICON_BASE_CLASSNAME =
  "flex h-10 w-10 flex-shrink-0 items-center justify-center border transition-transform duration-200 group-open:rotate-180";

function FaqItem({
  item,
  answerClassName,
  answerWrapperClassName = "",
  iconClassName,
  questionClassName,
  summaryClassName,
}: FaqItemProps & { item: (typeof siteContent.pages.home.faq.items)[number] }) {
  return (
    <>
      <summary className={summaryClassName}>
        <h3 className={questionClassName}>{item.question}</h3>

        <span className={`${FAQ_ICON_BASE_CLASSNAME} ${iconClassName}`}>
          <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
        </span>
      </summary>

      <div className={answerWrapperClassName}>
        <p className={answerClassName}>{item.answer}</p>
      </div>
    </>
  );
}

function DefaultFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <>
      <div className="faq-intro max-w-[760px]">
        <div className="section-kicker-inline">
          <p className="section-kicker-inline-label">{content.eyebrow}</p>
        </div>

        <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{content.title}</h2>

        <p className="type-section-body mt-5 max-w-[700px] text-[rgba(36,68,62,0.72)]">
          {content.description}
        </p>
      </div>

      <div className="faq-list mt-12 border-t border-[rgba(36,68,62,0.08)]">
        {content.items.map((item) => (
          <details key={item.question} className="group border-b border-[rgba(36,68,62,0.08)] py-6">
            <FaqItem
              item={item}
              summaryClassName="flex cursor-pointer list-none items-start justify-between gap-6"
              questionClassName="type-card-title max-w-[860px] text-[24px] leading-[1.04] tracking-[-0.03em] text-[var(--color-trust)]"
              iconClassName="mt-1 border-[rgba(160,128,93,0.28)] text-[var(--color-elegance)]"
              answerWrapperClassName="faq-answer max-w-[840px] pt-5"
              answerClassName="type-card-body text-[rgba(36,68,62,0.72)]"
            />
          </details>
        ))}
      </div>
    </>
  );
}

function WarmCardFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <>
      <div className="faq-intro max-w-[780px]">
        <div className="section-kicker-inline">
          <p className="section-kicker-inline-label">{content.eyebrow}</p>
        </div>

        <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="type-section-title max-w-[560px] text-[var(--color-trust)]">
            {content.title}
          </h2>
          <p className="type-section-body max-w-[520px] text-[rgba(36,68,62,0.72)]">
            {content.description}
          </p>
        </div>
      </div>

      <div className="faq-list mt-12 grid gap-5 md:grid-cols-2">
        {content.items.map((item) => (
          <details
            key={item.question}
            className="group card-surface-warm rounded-[30px] p-7 md:p-8"
          >
            <FaqItem
              item={item}
              summaryClassName="flex cursor-pointer list-none items-start justify-between gap-5"
              questionClassName="type-card-title max-w-[420px] text-[26px] leading-[1.06] text-[var(--color-trust)]"
              iconClassName="border-[rgba(160,128,93,0.22)] bg-[rgba(247,241,232,0.45)] text-[var(--color-elegance)]"
              answerWrapperClassName="mt-6 border-t border-[rgba(36,68,62,0.08)] pt-5"
              answerClassName="type-card-body text-[rgba(36,68,62,0.74)]"
            />
          </details>
        ))}
      </div>
    </>
  );
}

function DarkPanelFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <div className="faq-panel mt-4 rounded-[36px] bg-[var(--color-trust)] px-6 py-8 text-[var(--color-transparency)] shadow-[0_28px_60px_rgba(25,42,38,0.16)] md:px-8 lg:px-12 lg:py-12">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <div className="faq-intro max-w-[520px]">
          <div className="section-kicker-inline text-[var(--color-humanity)] before:bg-[var(--color-humanity)]">
            <p className="section-kicker-inline-label text-[var(--color-humanity)]">
              {content.eyebrow}
            </p>
          </div>

          <h2 className="type-section-title mt-4 text-[var(--color-transparency)]">
            {content.title}
          </h2>

          <p className="type-section-body mt-5 text-[rgba(247,244,239,0.74)]">
            {content.description}
          </p>
        </div>

        <div className="faq-list border-t border-[rgba(247,244,239,0.14)]">
          {content.items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-[rgba(247,244,239,0.14)] py-6"
            >
              <FaqItem
                item={item}
                summaryClassName="flex cursor-pointer list-none items-start justify-between gap-5"
                questionClassName="type-card-title max-w-[760px] text-[25px] leading-[1.08] text-[var(--color-transparency)]"
                iconClassName="border-[rgba(247,244,239,0.24)] text-[var(--color-humanity)]"
                answerWrapperClassName="max-w-[780px] pt-5"
                answerClassName="type-card-body text-[rgba(247,244,239,0.72)]"
              />
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}

function EditorialNumberedFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <>
      <div className="faq-intro grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end">
        <div className="max-w-[560px]">
          <div className="section-kicker-inline">
            <p className="section-kicker-inline-label">{content.eyebrow}</p>
          </div>

          <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{content.title}</h2>
        </div>

        <p className="type-section-body max-w-[620px] text-[rgba(36,68,62,0.72)]">
          {content.description}
        </p>
      </div>

      <div className="faq-list mt-14 border-t border-[rgba(36,68,62,0.08)]">
        {content.items.map((item, index) => (
          <details key={item.question} className="group border-b border-[rgba(36,68,62,0.08)] py-8">
            <summary className="grid cursor-pointer list-none gap-5 lg:grid-cols-[72px_minmax(0,1fr)_56px] lg:items-start">
              <span className="type-action-label pt-1 text-[var(--color-elegance)]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="type-card-title max-w-[840px] text-[26px] leading-[1.08] text-[var(--color-trust)]">
                {item.question}
              </h3>

              <span
                className={`${FAQ_ICON_BASE_CLASSNAME} mt-0 border-[rgba(160,128,93,0.28)] text-[var(--color-elegance)]`}
              >
                <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
              </span>
            </summary>

            <div className="pt-5 lg:pl-[72px]">
              <p className="type-card-body max-w-[760px] text-[rgba(36,68,62,0.72)]">
                {item.answer}
              </p>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}

function PremiumGridFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <>
      <div className="faq-intro max-w-[820px]">
        <div className="section-kicker-inline">
          <p className="section-kicker-inline-label">{content.eyebrow}</p>
        </div>

        <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{content.title}</h2>

        <p className="type-section-body mt-5 max-w-[720px] text-[rgba(36,68,62,0.72)]">
          {content.description}
        </p>
      </div>

      <div className="faq-list mt-12 grid gap-5 lg:grid-cols-2">
        {content.items.map((item, index) => {
          const isFeatured = index === 0;

          return (
            <details
              key={item.question}
              className={`group overflow-hidden rounded-[32px] ${
                isFeatured
                  ? "lg:col-span-2 bg-[var(--color-trust)] px-7 py-8 text-[var(--color-transparency)] shadow-[0_28px_60px_rgba(25,42,38,0.14)] md:px-8"
                  : "card-surface-warm p-7 md:p-8"
              }`}
            >
              <div
                className={`mb-5 flex items-center gap-3 ${
                  isFeatured ? "text-[var(--color-humanity)]" : "text-[var(--color-elegance)]"
                }`}
              >
                <span
                  className={`type-action-label ${isFeatured ? "border-[rgba(247,244,239,0.18)]" : "border-[rgba(160,128,93,0.22)]"} rounded-full border px-3 py-2`}
                >
                  Pergunta {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <FaqItem
                item={item}
                summaryClassName="flex cursor-pointer list-none items-start justify-between gap-5"
                questionClassName={`type-card-title max-w-[820px] text-[26px] leading-[1.06] ${
                  isFeatured ? "text-[var(--color-transparency)]" : "text-[var(--color-trust)]"
                }`}
                iconClassName={
                  isFeatured
                    ? "border-[rgba(247,244,239,0.24)] text-[var(--color-humanity)]"
                    : "border-[rgba(160,128,93,0.24)] bg-[rgba(247,241,232,0.48)] text-[var(--color-elegance)]"
                }
                answerWrapperClassName={`mt-6 border-t pt-5 ${
                  isFeatured
                    ? "border-[rgba(247,244,239,0.14)]"
                    : "border-[rgba(36,68,62,0.08)]"
                }`}
                answerClassName={`type-card-body max-w-[760px] ${
                  isFeatured ? "text-[rgba(247,244,239,0.74)]" : "text-[rgba(36,68,62,0.72)]"
                }`}
              />
            </details>
          );
        })}
      </div>
    </>
  );
}

export default function FaqSection({ variant = "default" }: FaqSectionProps) {
  const isDefaultVariant = variant === "default";

  return (
    <section
      data-config-section="home-faq"
      data-config-label="FAQ"
      data-default-background-style="none"
      data-default-orientation="padrao"
      data-layout-variant={variant}
      className="py-24"
    >
      <div className="faq-shell mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        {variant === "v1" ? <WarmCardFaq /> : null}
        {variant === "v2" ? <DarkPanelFaq /> : null}
        {variant === "v3" ? <EditorialNumberedFaq /> : null}
        {variant === "v4" ? <PremiumGridFaq /> : null}
        {isDefaultVariant ? <DefaultFaq /> : null}
      </div>
    </section>
  );
}
