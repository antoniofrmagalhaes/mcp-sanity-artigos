import Link from "next/link";
import { siteContent } from "@/content/site-content";

export default function HomeTexturedMessageBand() {
  const content = siteContent.pages.home.texturedMessageBand;

  return (
    <section className="relative overflow-hidden bg-[rgba(12,10,8,0.92)] py-22 backdrop-blur-[1px]">
      <div className="absolute inset-0 opacity-35">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundPosition: "0 0, 18px 18px",
            backgroundSize: "36px 36px",
          }}
        />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,10,8,0.28)_0%,rgba(12,10,8,0.16)_100%)]" />

      <div className="relative mx-auto w-full max-w-[860px] px-4 text-center sm:px-5 md:px-6 lg:px-10">
        <p className="type-kicker-centered text-[var(--color-muted-gold)]">{content.eyebrow}</p>

        <h2 className="type-section-title mt-4 text-[var(--color-parchment)]">{content.title}</h2>

        {content.description ? (
          <p className="type-section-body mx-auto mt-5 max-w-[760px] text-[rgba(245,240,232,0.76)]">
            {content.description}
          </p>
        ) : null}

        <div className="mt-8 flex justify-center">
          <Link
            href={content.cta.href}
            className="action-base type-action-label cta-outline-dark-surface"
          >
            {content.cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
