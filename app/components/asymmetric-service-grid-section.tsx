import { siteContent } from "../content/site-content";

export default function AsymmetricServiceGridSection() {
  const content = siteContent.pages.home.asymmetricServiceGrid;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-3 lg:grid-cols-[40%_60%]">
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
            <article
              key={card.title}
              className="min-h-[242px] border border-[rgba(36,68,62,0.08)] bg-[#eff8fb] px-5 py-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] lg:px-6 lg:py-8"
            >
              <div className="flex h-full max-w-[290px] flex-col justify-end">
                <h3 className="font-serif text-[35px] leading-[0.95] tracking-[-0.04em] text-[var(--color-trust)]">
                  {card.title}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.28] text-[rgba(36,68,62,0.74)]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
