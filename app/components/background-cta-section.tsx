import CtaButton from "./cta-button";
import { siteContent } from "../content/site-content";

export default function BackgroundCtaSection() {
  const content = siteContent.pages.home.backgroundCta;

  return (
    <section
      data-config-section="home-background-cta"
      data-config-label="Chamada final"
      data-default-background-style="none"
      className="relative overflow-hidden"
    >
      <div
        className="relative min-h-[530px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/image_3.png')",
          backgroundPosition: "center 80%",
        }}
      >
        <div className="absolute inset-0 bg-[rgba(14,52,58,0.78)]" />

        <div className="relative mx-auto flex min-h-[440px] w-full max-w-[1280px] items-center justify-center px-6 py-16 text-center lg:px-10">
          <div className="max-w-[860px]">
            <h2 className="type-section-title text-[#f7f4ef] [text-shadow:0_2px_12px_rgba(0,0,0,0.18)]">
              {content.title}
            </h2>

            <p className="type-section-body mx-auto mt-6 max-w-[720px] text-[#f1ebe2]">
              {content.description}
            </p>

            <div className="mt-10 flex justify-center">
              <CtaButton href={content.cta.href}>
                {content.cta.label}
              </CtaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
