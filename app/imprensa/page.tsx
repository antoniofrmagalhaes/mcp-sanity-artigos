import MediaAppearancesList from "../components/media-appearances-list";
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

          <MediaAppearancesList fallbackItems={content.items} />
        </div>
      </section>
    </div>
  );
}
