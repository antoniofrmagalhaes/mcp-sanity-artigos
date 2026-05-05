import type { Metadata } from "next";
import HomeHero from "@/components/home-hero";
import { siteContent } from "@/content/site-content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  title: siteContent.layout.metadata.title,
  description: siteContent.layout.metadata.description,
});

export default function Home() {
  return (
    <>
      <HomeHero />
      <div
        className="pattern-surface pattern-surface-dark min-h-[200vh]"
        data-pattern-preview="identidade-visual"
        data-pattern-parallax="true"
        aria-hidden="true"
      />
    </>
  );
}
