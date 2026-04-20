import type { Metadata } from "next";
import { siteContent } from "@/content/site-content";
import MediaAppearancesList from "@/components/media-appearances-list";
import { buildPageMetadata } from "@/lib/seo";

const content = siteContent.pages.mediaAppearances;

export const metadata: Metadata = buildPageMetadata({
  path: "/imprensa",
  title: "Imprensa | Nathália Valadares",
  description: content.description,
});

export default function MediaAppearancesPage() {
  return (
    <div className="bg-[#fcfaf6]">
      <section className="relative overflow-hidden bg-[var(--color-trust)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top_left,rgba(247,244,239,0.08),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.03),transparent_42%)]" />
        <div className="mx-auto w-full max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="relative max-w-[820px]">
            <p className="text-[14px] font-medium uppercase tracking-[0.32em] text-[#d8b68a]">
              {content.eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-[46px] leading-[0.94] tracking-[-0.05em] text-[#f7f4ef] sm:text-[58px] lg:text-[48px]">
              {content.title}
            </h1>
            <p className="mt-6 text-[18px] leading-[1.75] text-[rgba(247,244,239,0.78)]">
              {content.description}
            </p>
          </div>
          <div className="mt-16 h-px w-full bg-[linear-gradient(90deg,rgba(216,182,138,0.95),rgba(216,182,138,0))]" />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <MediaAppearancesList />
        </div>
      </section>
    </div>
  );
}
