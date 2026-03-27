import Image from 'next/image';
import { siteContent } from '../content/site-content';

export default function ProfileSplitSection() {
  const content = siteContent.pages.home.profileSplit;

  return (
    <section
      id="sobre"
      className="overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#fbf7f2_100%)] py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1280px] items-start gap-12 px-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(420px,0.92fr)] lg:gap-14 lg:px-10">
        <div className="relative max-w-[680px]">
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-14 bg-[linear-gradient(90deg,var(--color-elegance),rgba(160,128,93,0))]" />
            <p className="text-[12px] font-medium uppercase tracking-[0.32em] text-[var(--color-elegance)]">
              Sobre
            </p>
          </div>

          <h2 className="max-w-[560px] font-serif text-[52px] leading-[0.9] tracking-[-0.05em] text-[var(--color-trust)] sm:text-[60px] lg:text-[68px]">
            {content.name}
          </h2>

          <p className="mt-3 text-[12px] uppercase tracking-[0.34em] text-[var(--color-humanity)] sm:text-[13px]">
            {content.role}
          </p>

          <div className="mt-8 max-w-[620px] border-l border-[rgba(160,128,93,0.28)] pl-5">
            <p className="text-[22px] leading-[1.42] text-[rgba(36,68,62,0.88)] sm:text-[25px]">
              {content.summary}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {content.paragraphs.map((paragraph, index) => (
              <article
                key={paragraph}
                className="min-h-[180px] border border-[rgba(36,68,62,0.08)] bg-white/88 px-5 py-5 shadow-[0_12px_30px_rgba(36,68,62,0.06)] backdrop-blur-sm"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--color-elegance)]">
                  0{index + 1}
                </p>

                <p className="mt-6 text-[15px] leading-[1.55] text-[rgba(36,68,62,0.72)]">
                  {paragraph}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="pointer-events-none absolute left-[6%] top-[4%] hidden h-32 w-32 rounded-full border border-[rgba(160,128,93,0.2)] lg:block" />
          <div className="pointer-events-none absolute bottom-[8%] left-0 hidden h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(203,170,139,0.2),rgba(203,170,139,0))] blur-2xl lg:block" />

          <div className="relative w-full max-w-[520px]">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[28px] bg-[rgba(36,68,62,0.08)]" />
            <div className="absolute -left-5 top-8 hidden h-[72%] w-px bg-[linear-gradient(180deg,rgba(160,128,93,0),rgba(160,128,93,0.5),rgba(160,128,93,0))] lg:block" />

            <div className="relative overflow-hidden rounded-[28px] border border-[rgba(36,68,62,0.08)] bg-[linear-gradient(180deg,#efe4d8_0%,#f7f4ef_100%)] p-4 shadow-[0_22px_50px_rgba(36,68,62,0.14)] sm:p-5">
              <div className="absolute inset-x-10 top-0 h-28 bg-[radial-gradient(circle,rgba(255,255,255,0.55),rgba(255,255,255,0))] blur-2xl" />

              <div className="relative overflow-hidden rounded-[22px] bg-[#d7dde1]">
                <div className="absolute inset-x-0 top-0 z-10 h-16 bg-[linear-gradient(180deg,rgba(255,255,255,0.22),rgba(255,255,255,0))]" />
                <div className="absolute bottom-0 left-1/2 z-10 h-24 w-3/4 -translate-x-1/2 bg-[radial-gradient(circle,rgba(36,68,62,0.14),rgba(36,68,62,0))]" />

                <Image
                  src="/image_13.png"
                  alt={content.imageAlt}
                  width={920}
                  height={1108}
                  sizes="(max-width: 768px) 92vw, (max-width: 1280px) 40vw, 520px"
                  className="relative z-0 h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
