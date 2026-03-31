import { siteContent } from '../content/site-content';
import MediaAppearancesList from '../components/media-appearances-list';

export default function MediaAppearancesPage() {
  const content = siteContent.pages.mediaAppearances;

  return (
    <div className="bg-[#fcfaf6]">
      <section
        data-config-section="media-hero"
        data-config-label="Imprensa capa"
        data-default-background-style="none"
        className="relative overflow-hidden bg-[var(--color-trust)]"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top_left,rgba(247,244,239,0.08),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.03),transparent_42%)]" />
        <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-6 py-20 lg:grid-cols-[minmax(0,1.05fr)_380px] lg:items-start lg:gap-14 lg:px-10 lg:py-24">
          <div className="relative max-w-[760px]">
            <p className="text-[14px] font-medium uppercase tracking-[0.32em] text-[#d8b68a]">
              {content.eyebrow}
            </p>
            <h1 className="mt-4 max-w-[700px] font-serif text-[46px] leading-[0.94] tracking-[-0.05em] text-[#f7f4ef] sm:text-[58px] lg:text-[64px]">
              {content.title}
            </h1>
            <p className="mt-6 max-w-[620px] text-[18px] leading-[1.75] text-[rgba(247,244,239,0.78)]">
              {content.description}
            </p>
          </div>

          <div className="relative mt-2 border-l border-[rgba(216,182,138,0.28)] pl-6 lg:pl-7">
            <h2 className="max-w-[320px] font-serif text-[30px] leading-[1.02] tracking-[-0.04em] text-[#f7f4ef] sm:text-[34px]">
              {content.featured.title}
            </h2>
            <p className="mt-5 max-w-[320px] text-[16px] leading-[1.75] text-[rgba(247,244,239,0.72)]">
              {content.featured.description}
            </p>
          </div>

          <div className="h-px w-full bg-[linear-gradient(90deg,rgba(216,182,138,0.95),rgba(216,182,138,0))] lg:col-span-2" />
        </div>
      </section>

      <section
        data-config-section="media-list"
        data-config-label="Imprensa listagem"
        data-default-background-style="none"
        className="py-20"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <MediaAppearancesList />
        </div>
      </section>
    </div>
  );
}
