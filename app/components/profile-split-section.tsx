import Image from "next/image";
import { siteContent } from "../content/site-content";

export default function ProfileSplitSection() {
  const content = siteContent.pages.home.profileSplit;

  return (
    <section id="sobre" className="bg-white py-20">
      <div className="mx-auto grid w-full max-w-[1280px] items-start gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10">
        <div className="max-w-[560px]">
          <h2 className="font-serif text-[64px] leading-[0.92] tracking-[-0.05em] text-black">
            {content.name}
          </h2>

          <p className="mt-1 text-[13px] uppercase tracking-[0.28em] text-[var(--color-humanity)]">
            {content.role}
          </p>

          <p className="mt-4 max-w-[560px] text-[21px] leading-[1.35] text-[rgba(0,0,0,0.88)]">
            {content.summary}
          </p>

          <div className="mt-8 space-y-5 text-[15px] leading-[1.35] text-[rgba(0,0,0,0.6)]">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[460px] overflow-hidden bg-[#d7dde1]">
            <Image
              src="/placeholder-square.svg"
              alt={content.imageAlt}
              width={920}
              height={1108}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
