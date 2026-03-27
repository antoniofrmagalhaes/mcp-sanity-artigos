import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteContent } from "../content/site-content";

export default function AsymmetricServiceGridSection() {
  const content = siteContent.pages.home.asymmetricServiceGrid;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-3 lg:grid-cols-[2fr_3fr]">
          <article className="min-h-[274px] border border-[rgba(36,68,62,0.08)] bg-[#eff8fb] px-5 py-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] lg:px-6 lg:py-8">
            <div className="flex h-full max-w-[290px] flex-col justify-end">
              <h2 className="font-serif text-[36px] leading-[0.95] tracking-[-0.04em] text-[var(--color-trust)]">
                {content.topLeft.title}
              </h2>

              <p className="mt-4 text-[15px] leading-[1.28] text-[rgba(36,68,62,0.74)]">
                {content.topLeft.description}
              </p>
            </div>
          </article>

          <article className="relative min-h-[274px] overflow-hidden bg-[var(--color-trust)] px-5 py-6 lg:px-9 lg:py-7">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_36%),linear-gradient(180deg,rgba(5,33,38,0.1),rgba(5,33,38,0.1))]" />
            <div className="relative max-w-[560px]">
              <p className="text-[14px] font-medium uppercase tracking-[0.28em] text-[#d6b287]">
                {content.topRight.eyebrow}
              </p>

              <h2 className="mt-3 max-w-[560px] font-serif text-[62px] leading-[0.9] tracking-[-0.05em] text-[#f7f4ef]">
                {content.topRight.title}
              </h2>
            </div>
          </article>
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          {content.bottomCards.map((card) => (
            <Link
              key={card.title}
              href={`/servicos#${card.slug}`}
              className="group min-h-[242px] border border-[rgba(36,68,62,0.08)] bg-[#eff8fb] px-5 py-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-colors duration-200 hover:bg-[#e8f3f8] lg:px-6 lg:py-8"
            >
              <div className="flex h-full flex-col pt-6">
                <h3 className="font-serif text-[35px] leading-[0.95] tracking-[-0.04em] text-[var(--color-trust)]">
                  {card.title}
                </h3>

                <p className="mt-4 flex-1 text-[15px] leading-[1.28] text-[rgba(36,68,62,0.74)]">
                  {card.description}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 self-end text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-opacity duration-200 group-hover:opacity-80">
                  Saiba mais
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.8}
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            href="/servicos"
            className="group inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-opacity duration-200 hover:opacity-80"
          >
            {content.viewAllLabel}
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.8}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
