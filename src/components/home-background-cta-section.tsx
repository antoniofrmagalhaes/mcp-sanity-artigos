import Link from "next/link";
import { siteContent } from "@/content/site-content";

export default function HomeBackgroundCtaSection() {
  const content = siteContent.pages.home.backgroundCta;
  const isCardVariant = false;

  return (
    <section data-layout-variant="home-default" className="relative overflow-hidden">
      <div
        className="relative min-h-[440px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${content.backgroundImageSrc}')`,
          backgroundPosition: "center 80%",
        }}
      >
        <div className="absolute inset-0 bg-[rgba(12,10,8,0.78)]" />

        <div
          className={`relative mx-auto flex min-h-[440px] w-full max-w-[1336px] items-center px-4 py-12 sm:px-5 md:px-6 lg:px-10 ${
            isCardVariant ? "justify-start text-left" : "justify-center text-center"
          }`}
        >
          <div
            className={`${
              isCardVariant
                ? "max-w-[520px] border border-[rgba(245,240,232,0.14)] bg-[rgba(12,10,8,0.52)] p-8 backdrop-blur-[2px] sm:p-10"
                : "max-w-[860px]"
            }`}
          >
            <h2 className="type-section-title text-[var(--color-parchment)] [text-shadow:0_2px_12px_rgba(0,0,0,0.18)]">
              {content.title}
            </h2>

            <div className={`mt-10 flex ${isCardVariant ? "justify-start" : "justify-center"}`}>
              <Link
                href={content.cta.href}
                className="action-base type-action-label cta-outline-dark-surface px-6"
              >
                {content.cta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
