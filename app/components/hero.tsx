import Image from "next/image";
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
            "linear-gradient(90deg, rgba(255,253,249,1) 0%, rgba(255,253,249,0.98) 38%, rgba(255,253,249,0.95) 48%, rgba(255,253,249,0.8) 58%, rgba(255,253,249,0.35) 68%, rgba(255,253,249,0) 78%)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <div className="mx-auto grid min-h-[760px] w-full max-w-[1280px] items-center gap-10 px-6 pb-40 pt-18 lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-4 lg:px-10 lg:pb-36 lg:pt-24">
          <div className="relative z-10 max-w-[560px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.32em] text-[var(--color-elegance)]">
              Advocacia em fami&#769;lia e sucess&#245;es
            </p>

            <h1 className="mt-5 max-w-[550px] text-[46px] font-semibold leading-[0.94] tracking-[-0.05em] text-[var(--color-trust)] sm:text-[56px] lg:text-[68px]">
              {content.title}
            </h1>

            <p className="mt-6 max-w-[440px] text-[18px] leading-[1.7] text-[rgba(36,68,62,0.74)] sm:text-[19px]">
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

          <div className="relative flex min-h-[420px] items-end justify-center self-end lg:min-h-[640px] lg:justify-end">
            <div className="absolute right-[8%] top-[8%] hidden h-[160px] w-[160px] rounded-full border border-[rgba(160,128,93,0.22)] lg:block" />
            <div className="absolute bottom-[8%] left-[2%] hidden h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle,rgba(36,68,62,0.09),rgba(36,68,62,0))] blur-2xl lg:block" />

            <div className="relative w-full max-w-[540px] lg:max-w-[620px]">
              <div className="absolute inset-x-[10%] bottom-0 h-[80%] rounded-t-[220px] bg-[linear-gradient(180deg,rgba(255,255,255,0.4),rgba(239,230,220,0.95))] shadow-[0_50px_80px_rgba(36,68,62,0.12)]" />
              <div className="absolute inset-x-[18%] top-[8%] h-[72%] rounded-full bg-[radial-gradient(circle,rgba(203,170,139,0.28),rgba(203,170,139,0))] blur-3xl" />

              <div className="relative mx-auto flex justify-center">
                <Image
                  src="/image_10.png"
                  alt="Retrato da advogada Nathalia"
                  width={1048}
                  height={1392}
                  priority
                  sizes="(max-width: 768px) 88vw, (max-width: 1280px) 46vw, 620px"
                  className="relative z-10 h-auto w-[86%] object-contain drop-shadow-[0_34px_50px_rgba(36,68,62,0.18)] lg:w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 z-20 grid w-[calc(100%-32px)] max-w-[860px] -translate-x-1/2 translate-y-1/2 gap-px overflow-hidden border border-[rgba(36,68,62,0.08)] bg-[rgba(36,68,62,0.08)] shadow-[0_18px_40px_rgba(36,68,62,0.08)] sm:w-[min(100%-48px,860px)] md:grid-cols-3">
        <div className="flex min-h-[88px] items-center justify-center bg-[#f9f9f9] px-6 text-center font-serif text-[17px] leading-none whitespace-nowrap text-[var(--color-trust)]">
          {content.highlights[0]}
        </div>
        <div className="flex min-h-[88px] items-center justify-center bg-[#f9f9f9] px-6 text-center font-serif text-[17px] leading-none whitespace-nowrap text-[var(--color-trust)]">
          {content.highlights[1]}
        </div>
        <div className="flex min-h-[88px] items-center justify-center bg-[#f9f9f9] px-6 text-center font-serif text-[17px] leading-none whitespace-nowrap text-[var(--color-trust)]">
          {content.highlights[2]}
        </div>
      </div>
    </section>
  );
}
