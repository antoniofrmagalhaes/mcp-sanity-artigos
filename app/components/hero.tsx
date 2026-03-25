import { ExternalLink } from "lucide-react";
import { siteContent } from "../content/site-content";

export default function Hero() {
  const content = siteContent.pages.home.hero;

  return (
    <section className="relative">
      <div
        className="relative"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 34%, rgba(255,255,255,0.985) 42%, rgba(255,255,255,0.96) 48%, rgba(255,255,255,0.86) 54%, rgba(255,255,255,0.62) 59%, rgba(255,255,255,0.28) 63%, rgba(255,255,255,0.08) 66%, rgba(255,255,255,0) 69%, rgba(255,255,255,0) 100%)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <div className="mx-auto flex min-h-[720px] w-full max-w-[1280px] items-center px-6 py-20 lg:px-10">
          <div className="max-w-[550px]">
          <h1 className="max-w-[550px] text-[56px] font-semibold leading-[0.95] tracking-[-0.04em] text-[var(--color-trust)]">
            {content.title}
          </h1>

          <p className="mt-5 max-w-[420px] text-[18px] leading-[1.6] text-[rgba(36,68,62,0.72)]">
            {content.description}
          </p>

          <div className="mt-10 flex gap-4">
            <a
              href={content.cta.href}
              className="inline-flex min-w-[258px] items-center justify-center gap-2 bg-[linear-gradient(180deg,#f0c688_0%,#dfac66_100%)] px-8 py-4 text-[15px] font-medium uppercase tracking-[0.05em] text-[var(--color-trust)] shadow-[0_18px_36px_rgba(223,172,102,0.18)] transition-transform duration-200 hover:translate-y-[-1px]"
            >
              {content.cta.label}
              <ExternalLink
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
                strokeWidth={1.8}
              />
            </a>
          </div>
        </div>
      </div>
      </div>

      <div className="absolute bottom-[-30px] left-1/2 flex h-[120px] w-[min(100%,780px)] -translate-x-1/2 items-center justify-between border border-[rgba(36,68,62,0.08)] bg-[#f9f9f9] shadow-[0_18px_40px_rgba(36,68,62,0.08)]">
        <div className="flex flex-1 items-center justify-center px-6 text-center font-serif text-[17px] leading-none whitespace-nowrap text-[var(--color-trust)]">
          {content.highlights[0]}
        </div>
        <div className="h-[54px] w-px bg-[rgba(36,68,62,0.12)]" />
        <div className="flex flex-1 items-center justify-center px-6 text-center font-serif text-[17px] leading-none whitespace-nowrap text-[var(--color-trust)]">
          {content.highlights[1]}
        </div>
        <div className="h-[54px] w-px bg-[rgba(36,68,62,0.12)]" />
        <div className="flex flex-1 items-center justify-center px-6 text-center font-serif text-[17px] leading-none whitespace-nowrap text-[var(--color-trust)]">
          {content.highlights[2]}
        </div>
      </div>
    </section>
  );
}
