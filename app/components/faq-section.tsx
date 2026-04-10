import { ChevronDown } from "lucide-react";
import { siteContent } from "../content/site-content";
import type {
  HomeSectionVariant,
  StyleSectionLayoutConfig,
} from "@/app/home-layout/config";
import ConfigurableSection from "./configurable-section";

type FaqSectionProps = Readonly<{
  variant?: HomeSectionVariant;
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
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
        <p className={`${answerClassName} whitespace-pre-line`}>{item.answer}</p>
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
          <details key={item.question} className="group card-surface-warm p-7 md:p-8">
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
    <div className="faq-panel mt-4 bg-[var(--color-trust)] px-6 py-8 text-[var(--color-transparency)] shadow-[0_28px_60px_rgba(25,42,38,0.16)] md:px-8 lg:px-12 lg:py-12">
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
            <summary className="grid cursor-pointer list-none gap-4 lg:grid-cols-[56px_minmax(0,1fr)_56px] lg:items-start lg:gap-6">
              <span className="type-action-label flex h-10 items-center text-[var(--color-elegance)]">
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

            <div className="pt-5 lg:pl-[80px]">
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
              className={`group overflow-hidden ${
                isFeatured
                  ? "lg:col-span-2 bg-[var(--color-trust)] px-7 py-8 text-[var(--color-transparency)] shadow-[0_28px_60px_rgba(25,42,38,0.14)] md:px-8"
                  : "card-surface-warm p-7 md:p-8"
              }`}
            >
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

function CenteredEditorialFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <>
      <div className="faq-intro mx-auto max-w-[860px] text-center">
        <p className="type-kicker-centered text-[var(--color-humanity)]">{content.eyebrow}</p>
        <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{content.title}</h2>
        <p className="type-section-body mx-auto mt-5 max-w-[700px] text-[rgba(36,68,62,0.72)]">
          {content.description}
        </p>
      </div>

      <div className="faq-list mx-auto mt-14 max-w-[980px] border-t border-[rgba(36,68,62,0.08)]">
        {content.items.map((item) => (
          <details key={item.question} className="group border-b border-[rgba(36,68,62,0.08)] py-7">
            <FaqItem
              item={item}
              summaryClassName="flex cursor-pointer list-none items-start justify-between gap-6"
              questionClassName="type-card-title max-w-[760px] text-[25px] leading-[1.06] text-[var(--color-trust)]"
              iconClassName="border-[rgba(160,128,93,0.24)] bg-[rgba(247,241,232,0.56)] text-[var(--color-elegance)]"
              answerWrapperClassName="max-w-[780px] pt-5"
              answerClassName="type-card-body text-[rgba(36,68,62,0.72)]"
            />
          </details>
        ))}
      </div>
    </>
  );
}

function SplitWarmFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(280px,0.42fr)_minmax(0,1fr)] lg:gap-10">
      <div className="max-w-[420px]">
        <div className="section-kicker-inline">
          <p className="section-kicker-inline-label">{content.eyebrow}</p>
        </div>
        <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{content.title}</h2>
        <p className="type-section-body mt-5 text-[rgba(36,68,62,0.72)]">{content.description}</p>
      </div>

      <div className="faq-list grid gap-5 md:grid-cols-2">
        {content.items.map((item) => (
          <details key={item.question} className="group card-surface-warm p-7">
            <FaqItem
              item={item}
              summaryClassName="flex cursor-pointer list-none items-start justify-between gap-5"
              questionClassName="type-card-title max-w-[340px] text-[24px] leading-[1.08] text-[var(--color-trust)]"
              iconClassName="border-[rgba(160,128,93,0.22)] bg-[rgba(247,241,232,0.48)] text-[var(--color-elegance)]"
              answerWrapperClassName="mt-5 border-t border-[rgba(36,68,62,0.08)] pt-5"
              answerClassName="type-card-body text-[rgba(36,68,62,0.74)]"
            />
          </details>
        ))}
      </div>
    </div>
  );
}

function DarkGridFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <div className="overflow-hidden bg-[var(--color-trust)] px-6 py-8 text-[var(--color-transparency)] shadow-[0_28px_60px_rgba(25,42,38,0.16)] md:px-8 lg:px-12 lg:py-12">
      <div className="mx-auto max-w-[820px] text-center">
        <p className="type-kicker-centered text-[var(--color-humanity)]">{content.eyebrow}</p>
        <h2 className="type-section-title mt-4 text-[var(--color-transparency)]">{content.title}</h2>
        <p className="type-section-body mx-auto mt-5 max-w-[680px] text-[rgba(247,244,239,0.74)]">
          {content.description}
        </p>
      </div>

      <div className="faq-list mt-12 grid gap-4 lg:grid-cols-2">
        {content.items.map((item) => (
          <details
            key={item.question}
            className="group border border-[rgba(247,244,239,0.12)] bg-[rgba(15,26,24,0.28)] px-6 py-6"
          >
            <FaqItem
              item={item}
              summaryClassName="flex cursor-pointer list-none items-start justify-between gap-5"
              questionClassName="type-card-title max-w-[420px] text-[24px] leading-[1.06] text-[var(--color-transparency)]"
              iconClassName="border-[rgba(247,244,239,0.24)] text-[var(--color-humanity)]"
              answerWrapperClassName="mt-5 border-t border-[rgba(247,244,239,0.12)] pt-5"
              answerClassName="type-card-body text-[rgba(247,244,239,0.72)]"
            />
          </details>
        ))}
      </div>
    </div>
  );
}

function MinimalCenteredCardsFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <>
      <div className="faq-intro mx-auto max-w-[760px] text-center">
        <p className="type-kicker-centered text-[var(--color-humanity)]">{content.eyebrow}</p>
        <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{content.title}</h2>
      </div>

      <div className="faq-list mt-12 grid gap-4 lg:grid-cols-3">
        {content.items.map((item, index) => (
          <details
            key={item.question}
            className={`group border px-6 py-6 ${
              index % 3 === 0
                ? "border-[rgba(160,128,93,0.22)] bg-[rgba(247,241,232,0.78)]"
                : "border-[rgba(36,68,62,0.08)] bg-white/40"
            }`}
          >
            <FaqItem
              item={item}
              summaryClassName="flex cursor-pointer list-none items-start justify-between gap-4"
              questionClassName="type-card-title max-w-[280px] text-[22px] leading-[1.08] text-[var(--color-trust)]"
              iconClassName="border-[rgba(160,128,93,0.22)] text-[var(--color-elegance)]"
              answerWrapperClassName="mt-5 border-t border-[rgba(36,68,62,0.08)] pt-5"
              answerClassName="type-card-body text-[rgba(36,68,62,0.72)]"
            />
          </details>
        ))}
      </div>
    </>
  );
}

function OffsetListFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <>
      <div className="faq-intro max-w-[760px]">
        <div className="section-kicker-inline">
          <p className="section-kicker-inline-label">{content.eyebrow}</p>
        </div>
        <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{content.title}</h2>
        <p className="type-section-body mt-5 max-w-[680px] text-[rgba(36,68,62,0.72)]">
          {content.description}
        </p>
      </div>

      <div className="faq-list mt-14 space-y-4">
        {content.items.map((item, index) => (
          <details
            key={item.question}
            className={`group grid gap-4 border px-6 py-6 lg:grid-cols-[64px_minmax(0,1fr)] lg:gap-6 ${
              index % 2 === 0
                ? "border-[rgba(36,68,62,0.08)] bg-[rgba(255,255,255,0.42)]"
                : "border-[rgba(160,128,93,0.2)] bg-[rgba(247,241,232,0.78)]"
            }`}
          >
            <span className="type-action-label flex h-10 items-center text-[var(--color-elegance)]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <FaqItem
              item={item}
              summaryClassName="flex cursor-pointer list-none items-start justify-between gap-5"
              questionClassName="type-card-title max-w-[760px] text-[24px] leading-[1.08] text-[var(--color-trust)]"
              iconClassName="border-[rgba(160,128,93,0.24)] text-[var(--color-elegance)]"
              answerWrapperClassName="pt-5"
              answerClassName="type-card-body text-[rgba(36,68,62,0.72)]"
            />
          </details>
        ))}
      </div>
    </>
  );
}

function FeatureFirstFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <>
      <div className="faq-intro mx-auto max-w-[820px] text-center">
        <p className="type-kicker-centered text-[var(--color-humanity)]">{content.eyebrow}</p>
        <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{content.title}</h2>
        <p className="type-section-body mx-auto mt-5 max-w-[700px] text-[rgba(36,68,62,0.72)]">
          {content.description}
        </p>
      </div>

      <div className="faq-list mt-12 grid gap-5 lg:grid-cols-2">
        {content.items.map((item, index) => {
          const isFeatured = index === 0;

          return (
            <details
              key={item.question}
              className={`group ${
                isFeatured
                  ? "lg:col-span-2 bg-[var(--color-trust)] px-7 py-8 text-[var(--color-transparency)] shadow-[0_24px_50px_rgba(25,42,38,0.14)] md:px-8"
                  : "card-surface-warm px-7 py-7"
              }`}
            >
              <FaqItem
                item={item}
                summaryClassName="flex cursor-pointer list-none items-start justify-between gap-5"
                questionClassName={`type-card-title max-w-[780px] text-[25px] leading-[1.06] ${
                  isFeatured ? "text-[var(--color-transparency)]" : "text-[var(--color-trust)]"
                }`}
                iconClassName={
                  isFeatured
                    ? "border-[rgba(247,244,239,0.24)] text-[var(--color-humanity)]"
                    : "border-[rgba(160,128,93,0.24)] text-[var(--color-elegance)]"
                }
                answerWrapperClassName={`mt-5 border-t pt-5 ${
                  isFeatured
                    ? "border-[rgba(247,244,239,0.14)]"
                    : "border-[rgba(36,68,62,0.08)]"
                }`}
                answerClassName={`type-card-body ${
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

function StripedCenterFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <>
      <div className="faq-intro mx-auto max-w-[760px] text-center">
        <p className="type-kicker-centered text-[var(--color-humanity)]">{content.eyebrow}</p>
        <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{content.title}</h2>
      </div>

      <div className="faq-list mx-auto mt-12 max-w-[1040px]">
        {content.items.map((item, index) => (
          <details
            key={item.question}
            className={`group border-b border-[rgba(36,68,62,0.08)] px-5 py-7 ${
              index % 2 === 0 ? "bg-[rgba(247,241,232,0.52)]" : "bg-transparent"
            }`}
          >
            <FaqItem
              item={item}
              summaryClassName="flex cursor-pointer list-none items-start justify-between gap-5"
              questionClassName="type-card-title max-w-[760px] text-[24px] leading-[1.08] text-[var(--color-trust)]"
              iconClassName="border-[rgba(160,128,93,0.24)] bg-[rgba(247,241,232,0.52)] text-[var(--color-elegance)]"
              answerWrapperClassName="max-w-[780px] pt-5"
              answerClassName="type-card-body text-[rgba(36,68,62,0.72)]"
            />
          </details>
        ))}
      </div>
    </>
  );
}

function SidebarCardsFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(300px,0.38fr)_minmax(0,1fr)] lg:gap-8">
      <div className="bg-[var(--color-trust)] px-7 py-8 text-[var(--color-transparency)] lg:px-8 lg:py-10">
        <p className="type-kicker-centered text-left text-[var(--color-humanity)]">
          {content.eyebrow}
        </p>
        <h2 className="type-section-title mt-4 text-[var(--color-transparency)]">{content.title}</h2>
        <p className="type-section-body mt-5 text-[rgba(247,244,239,0.74)]">
          {content.description}
        </p>
      </div>

      <div className="faq-list grid gap-4 md:grid-cols-2">
        {content.items.map((item) => (
          <details key={item.question} className="group border border-[rgba(36,68,62,0.08)] bg-white/44 px-6 py-6">
            <FaqItem
              item={item}
              summaryClassName="flex cursor-pointer list-none items-start justify-between gap-4"
              questionClassName="type-card-title max-w-[320px] text-[23px] leading-[1.08] text-[var(--color-trust)]"
              iconClassName="border-[rgba(160,128,93,0.24)] text-[var(--color-elegance)]"
              answerWrapperClassName="mt-5 border-t border-[rgba(36,68,62,0.08)] pt-5"
              answerClassName="type-card-body text-[rgba(36,68,62,0.72)]"
            />
          </details>
        ))}
      </div>
    </div>
  );
}

function SegmentedDarkFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <div className="bg-[var(--color-trust)] px-5 py-14 text-[var(--color-transparency)] shadow-[0_28px_60px_rgba(25,42,38,0.16)] md:px-8 lg:px-12 lg:py-18">
      <div className="mx-auto max-w-[860px] text-center">
        <p className="type-kicker-centered text-[var(--color-humanity)]">{content.eyebrow}</p>
        <h2 className="type-section-title mt-4 text-[var(--color-transparency)]">
          {content.title}
        </h2>
        <p className="type-section-body mx-auto mt-5 max-w-[680px] text-[rgba(247,244,239,0.72)]">
          {content.description}
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-[980px] gap-5">
        {content.items.map((item, index) => (
          <details
            key={item.question}
            className="group overflow-hidden border border-[rgba(247,244,239,0.14)] bg-[rgba(15,26,24,0.18)]"
          >
            <FaqItem
              item={item}
              summaryClassName="flex min-h-[92px] cursor-pointer list-none items-center justify-between gap-5 px-5 py-7 md:px-8"
              questionClassName="max-w-[760px] text-[18px] font-medium uppercase leading-[1.45] tracking-[0.02em] text-[rgba(247,244,239,0.94)]"
              iconClassName="h-8 w-8 border-transparent text-[var(--color-humanity)]"
              answerWrapperClassName="border-t border-[rgba(247,244,239,0.12)] px-5 py-6 md:px-8"
              answerClassName="text-[16px] leading-[1.9] text-[rgba(247,244,239,0.72)]"
            />
          </details>
        ))}
      </div>
    </div>
  );
}

function SegmentedLightFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <div className="bg-[rgba(247,241,232,0.72)] px-5 py-14 text-[var(--color-trust)] md:px-8 lg:px-12 lg:py-18">
      <div className="mx-auto max-w-[860px] text-center">
        <p className="type-kicker-centered text-[var(--color-humanity)]">{content.eyebrow}</p>
        <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{content.title}</h2>
        <p className="type-section-body mx-auto mt-5 max-w-[680px] text-[rgba(36,68,62,0.72)]">
          {content.description}
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-[980px] gap-5">
        {content.items.map((item) => (
          <details
            key={item.question}
            className="group overflow-hidden border border-[rgba(36,68,62,0.12)] bg-[var(--color-surface)]"
          >
            <FaqItem
              item={item}
              summaryClassName="flex min-h-[92px] cursor-pointer list-none items-center justify-between gap-5 px-5 py-7 md:px-8"
              questionClassName="max-w-[760px] text-[18px] font-medium uppercase leading-[1.45] tracking-[0.02em] text-[var(--color-trust)]"
              iconClassName="h-8 w-8 border-transparent text-[var(--color-elegance)]"
              answerWrapperClassName="border-t border-[rgba(36,68,62,0.08)] px-5 py-6 md:px-8"
              answerClassName="text-[16px] leading-[1.9] text-[rgba(36,68,62,0.74)]"
            />
          </details>
        ))}
      </div>
    </div>
  );
}

function SegmentedLightAnimatedFaq() {
  const content = siteContent.pages.home.faq;

  return (
    <div className="bg-[rgba(247,241,232,0.72)] px-5 py-14 text-[var(--color-trust)] md:px-8 lg:px-12 lg:py-18">
      <div className="mx-auto max-w-[860px] text-center">
        <p className="type-kicker-centered text-[var(--color-humanity)]">{content.eyebrow}</p>
        <h2 className="type-section-title mt-4 text-[var(--color-trust)]">{content.title}</h2>
        <p className="type-section-body mx-auto mt-5 max-w-[680px] text-[rgba(36,68,62,0.72)]">
          {content.description}
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-[980px] gap-5">
        {content.items.map((item) => (
          <details
            key={item.question}
            className="group relative overflow-hidden border border-[rgba(36,68,62,0.12)] bg-[var(--color-surface)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 z-20 h-px w-0 bg-[rgba(160,128,93,0.85)] transition-[width] duration-300 ease-out group-hover:w-[calc(100%-24px)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 z-20 h-0 w-px bg-[rgba(160,128,93,0.85)] transition-[height] duration-300 ease-out group-hover:h-[calc(100%-24px)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 z-20 h-px w-0 bg-[rgba(160,128,93,0.85)] transition-[width] duration-300 ease-out group-hover:w-[calc(100%-24px)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 z-20 h-0 w-px bg-[rgba(160,128,93,0.85)] transition-[height] duration-300 ease-out group-hover:h-[calc(100%-24px)]"
            />
            <FaqItem
              item={item}
              summaryClassName="relative z-10 flex min-h-[92px] cursor-pointer list-none items-center justify-between gap-5 px-5 py-7 md:px-8"
              questionClassName="max-w-[760px] text-[18px] font-medium uppercase leading-[1.45] tracking-[0.02em] text-[var(--color-trust)] transition-colors duration-200 group-hover:text-[var(--color-lightness)]"
              iconClassName="h-8 w-8 border-transparent text-[var(--color-elegance)] transition-colors duration-200 group-hover:text-[var(--color-trust)]"
              answerWrapperClassName="relative z-10 border-t border-[rgba(36,68,62,0.08)] px-5 py-6 md:px-8"
              answerClassName="text-[16px] leading-[1.9] text-[rgba(36,68,62,0.74)]"
            />
          </details>
        ))}
      </div>
    </div>
  );
}

export default function FaqSection({
  variant = "default",
  backgroundStyle = "none",
}: FaqSectionProps) {
  const isDefaultVariant = variant === "default";

  return (
    <ConfigurableSection
      configSection="home-faq"
      configLabel="FAQ"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      data-default-orientation="padrao"
      data-layout-variant={variant}
      className="py-24"
    >
      <div className="faq-shell mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        {variant === "v1" ? <WarmCardFaq /> : null}
        {variant === "v2" ? <DarkPanelFaq /> : null}
        {variant === "v3" ? <EditorialNumberedFaq /> : null}
        {variant === "v4" ? <PremiumGridFaq /> : null}
        {variant === "v5" ? <CenteredEditorialFaq /> : null}
        {variant === "v6" ? <SplitWarmFaq /> : null}
        {variant === "v7" ? <DarkGridFaq /> : null}
        {variant === "v8" ? <MinimalCenteredCardsFaq /> : null}
        {variant === "v9" ? <OffsetListFaq /> : null}
        {variant === "v10" ? <FeatureFirstFaq /> : null}
        {variant === "v11" ? <StripedCenterFaq /> : null}
        {variant === "v12" ? <SidebarCardsFaq /> : null}
        {variant === "v13" ? <SegmentedDarkFaq /> : null}
        {variant === "v14" ? <SegmentedLightFaq /> : null}
        {variant === "v15" ? <SegmentedLightAnimatedFaq /> : null}
        {isDefaultVariant ? <DefaultFaq /> : null}
      </div>
    </ConfigurableSection>
  );
}
