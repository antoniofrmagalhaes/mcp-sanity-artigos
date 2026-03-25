import { ExternalLink } from "lucide-react";
import { siteContent } from "../content/site-content";

export default function BackgroundCtaSection() {
  const content = siteContent.pages.home.backgroundCta;

  return (
    <section className="relative overflow-hidden">
      <div
        className="relative min-h-[530px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/image_3.png')",
          backgroundPosition: "center 80%",
        }}
      >
        <div className="absolute inset-0 bg-[rgba(14,52,58,0.78)]" />

        <div className="relative mx-auto flex min-h-[440px] w-full max-w-[1280px] items-center justify-center px-6 py-16 text-center lg:px-10">
          <div className="max-w-[860px]">
            <h2 className="font-serif text-[58px] leading-[0.98] tracking-[-0.04em] text-[#f7f4ef] [text-shadow:0_2px_12px_rgba(0,0,0,0.18)]">
              {content.title}
            </h2>

            <p className="mx-auto mt-6 max-w-[720px] text-[18px] leading-[1.6] text-[#f1ebe2]">
              {content.description}
            </p>

            <div className="mt-10 flex justify-center">
              <a
                href={content.cta.href}
                className="inline-flex min-w-[258px] items-center justify-center gap-2 rounded-[6px] bg-[linear-gradient(180deg,#f0c688_0%,#dfac66_100%)] px-8 py-4 text-[15px] font-semibold uppercase tracking-[0.05em] text-[var(--color-trust)] shadow-[0_18px_36px_rgba(223,172,102,0.3)] transition-transform duration-200 hover:translate-y-[-1px]"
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
    </section>
  );
}
