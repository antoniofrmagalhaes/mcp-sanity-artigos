import CtaButton from "./cta-button";
import { siteContent } from "../content/site-content";

export default function Hero() {
  const content = siteContent.pages.home.hero;

  return (
    <section
      data-config-hero="home-hero"
      data-config-label="Hero"
      data-default-hero-style="padrao"
      data-default-hero-background-style="fill"
      className="hero-root relative"
    >
      <div className="hero-stage relative overflow-hidden">
        <div className="hero-content-shell mx-auto flex min-h-[680px] w-full max-w-[1280px] items-center px-6 pb-32 pt-18 lg:px-10 lg:pb-32 lg:pt-24">
          <div className="hero-content relative z-10 max-w-[840px]">
            <div className="hero-kicker section-kicker-inline">
              <p className="section-kicker-inline-label">
                Advocacia em fami&#769;lia e sucess&#245;es
              </p>
            </div>

            <h1 className="hero-title type-section-title mt-5 max-w-[880px] text-[var(--color-trust)]">
              {content.title}
            </h1>

            <p className="hero-description type-section-body mt-6 max-w-[580px] text-[rgba(36,68,62,0.74)]">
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

          <div className="hero-visual relative z-10 hidden shrink-0 lg:flex">
            <div className="hero-visual-frame relative">
              <img
                src="/hero_no_bg.png"
                alt=""
                aria-hidden="true"
                className="hero-visual-image h-full w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="card-surface-warm absolute bottom-0 left-1/2 z-20 grid w-[calc(100%-32px)] max-w-[920px] -translate-x-1/2 translate-y-1/2 overflow-hidden sm:w-[min(100%-48px,920px)] md:grid-cols-3">
        {content.highlights.map((highlight) => (
          <div
            key={highlight}
            className="relative flex min-h-[108px] flex-col justify-center border-b border-[rgba(36,68,62,0.08)] px-7 py-6 text-center last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
          >
            <p className="type-hero-highlight text-[var(--color-trust)]">
              {highlight}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
