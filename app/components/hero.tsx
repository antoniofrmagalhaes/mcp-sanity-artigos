import CtaButton from "./cta-button";
import { siteContent } from "../content/site-content";

export default function Hero() {
  const content = siteContent.pages.home.hero;

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f9f4ed_0%,#fffdf9_58%,#ffffff_100%)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(circle_at_top_right,rgba(203,170,139,0.24),transparent_40%),radial-gradient(circle_at_top_left,rgba(160,128,93,0.12),transparent_34%)]" />

      <div
        className="relative overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(circle_at_top_right, rgba(203,170,139,0.12), rgba(203,170,139,0) 32%), linear-gradient(180deg, rgba(255,253,249,1) 0%, rgba(255,253,249,0.96) 100%)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <div className="mx-auto flex min-h-[680px] w-full max-w-[1280px] items-center px-6 pb-28 pt-18 lg:px-10 lg:pb-28 lg:pt-24">
          <div className="relative z-10 max-w-[640px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.32em] text-[var(--color-elegance)]">
              Advocacia em fami&#769;lia e sucess&#245;es
            </p>

            <h1 className="mt-5 max-w-[620px] text-[46px] font-semibold leading-[0.94] tracking-[-0.05em] text-[var(--color-trust)] sm:text-[56px] lg:text-[72px]">
              {content.title}
            </h1>

            <p className="mt-6 max-w-[520px] text-[18px] leading-[1.7] text-[rgba(36,68,62,0.74)] sm:text-[19px]">
              {content.description}
            </p>

            <div className="mt-10 flex gap-4">
              <CtaButton
                href={content.cta.href}
                className="shadow-[0_18px_36px_rgba(223,172,102,0.18)]"
              >
                {content.cta.label}
              </CtaButton>
            </div>

            <div className="mt-10 h-px w-28 bg-[linear-gradient(90deg,var(--color-humanity),rgba(203,170,139,0))]" />
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto -mt-16 grid w-[calc(100%-32px)] max-w-[920px] overflow-hidden border border-[rgba(36,68,62,0.1)] bg-[#fcfbf8] shadow-[0_18px_40px_rgba(36,68,62,0.08)] sm:w-[min(100%-48px,920px)] md:grid-cols-3">
        {content.highlights.map((highlight, index) => (
          <div
            key={highlight}
            className="relative flex min-h-[108px] flex-col justify-center border-b border-[rgba(36,68,62,0.08)] px-7 py-6 text-center last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
          >
            <span className="mx-auto h-px w-10 bg-[linear-gradient(90deg,rgba(203,170,139,0),var(--color-humanity),rgba(203,170,139,0))]" />
            <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-[var(--color-elegance)]">
              0{index + 1}
            </p>
            <p className="mt-2 font-serif text-[18px] leading-[1.15] text-[var(--color-trust)]">
              {highlight}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
