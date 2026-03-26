import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { siteContent } from "../content/site-content";

export default function MediaAppearancesPage() {
  const content = siteContent.pages.mediaAppearances;

  return (
    <div className="bg-[#fcfaf6] pb-24">
      <section className="bg-[var(--color-trust)]">
        <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:px-10">
          <div className="max-w-[760px]">
            <p className="text-[14px] font-medium uppercase tracking-[0.32em] text-[#d8b68a]">
              {content.eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-[48px] leading-[0.94] tracking-[-0.05em] text-[#f7f4ef] sm:text-[60px] lg:text-[68px]">
              {content.title}
            </h1>
            <p className="mt-6 max-w-[640px] text-[18px] leading-[1.75] text-[rgba(247,244,239,0.78)]">
              {content.description}
            </p>
          </div>

          <div className="border border-white/10 bg-[rgba(247,244,239,0.06)] p-7 backdrop-blur-sm">
            <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[#d8b68a]">
              {content.featured.label}
            </p>
            <h2 className="mt-4 font-serif text-[34px] leading-[1] tracking-[-0.04em] text-[#f7f4ef]">
              {content.featured.title}
            </h2>
            <p className="mt-5 text-[16px] leading-[1.75] text-[rgba(247,244,239,0.72)]">
              {content.featured.description}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-[14px] font-medium uppercase tracking-[0.3em] text-[var(--color-humanity)]">
                Acervo
              </p>
              <h2 className="mt-3 font-serif text-[42px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)] sm:text-[52px]">
                {content.listTitle}
              </h2>
            </div>
          </div>

          <div className="mt-10 border-t border-[rgba(36,68,62,0.08)]">
            {content.items.map((item, index) => {
              const isVideo = item.type === "video";

              return (
                <article
                  key={`${item.type}-${item.title}`}
                  className="grid gap-8 border-b border-[rgba(36,68,62,0.08)] py-10 lg:grid-cols-[380px_minmax(0,1fr)] lg:items-center lg:gap-10"
                >
                  <div className="relative overflow-hidden bg-[var(--color-surface)]">
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,68,62,0.02),rgba(36,68,62,0.12))]" />
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      width={920}
                      height={640}
                      sizes="(max-width: 1024px) 100vw, 380px"
                      className="h-[240px] w-full object-cover sm:h-[300px] lg:h-[320px]"
                    />
                  </div>

                  <div className="max-w-[720px]">
                    <div className="flex flex-wrap items-center gap-3 text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                      <span>{item.category}</span>
                      <span className="h-1 w-1 rounded-full bg-[var(--color-humanity)]" />
                      <span>{item.source}</span>
                      <span className="h-1 w-1 rounded-full bg-[var(--color-humanity)]" />
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>

                    <h3 className="mt-5 font-serif text-[36px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)] lg:text-[44px]">
                      {item.title}
                    </h3>

                    <p className="mt-5 max-w-[620px] text-[17px] leading-[1.8] text-[rgba(36,68,62,0.72)]">
                      {item.description}
                    </p>

                    <Link
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-8 inline-flex items-center gap-2 self-start border border-[rgba(160,128,93,0.44)] px-5 py-3 text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-colors duration-200 hover:bg-[rgba(203,170,139,0.12)]"
                    >
                      {isVideo ? (
                        <Play
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0"
                          strokeWidth={1.8}
                        />
                      ) : (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0"
                          strokeWidth={1.8}
                        />
                      )}
                      {item.ctaLabel}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
