import { siteContent } from "../content/site-content";

export default function TexturedMessageBand() {
  const content = siteContent.pages.home.texturedMessageBand;

  return (
    <section className="relative overflow-hidden bg-[var(--color-trust)] py-28">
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

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,40,45,0.18)_0%,rgba(3,40,45,0.1)_100%)]" />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 text-center lg:px-10">
        <p className="text-[14px] font-medium uppercase tracking-[0.34em] text-[#d8b68a]">
          {content.eyebrow}
        </p>

        <h2 className="mt-4 font-serif text-[64px] leading-[0.95] tracking-[-0.05em] text-[#f7f4ef]">
          {content.title}
        </h2>

        <p className="mx-auto mt-5 max-w-[760px] text-[18px] leading-[1.55] text-[#f1ebe2]">
          {content.description}
        </p>
      </div>
    </section>
  );
}
