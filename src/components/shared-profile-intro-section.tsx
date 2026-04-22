"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IoLogoLinkedin } from "react-icons/io5";
import type { SectionBackgroundStyle, SiteSectionVariant } from "./site-style";
import { siteContent } from "@/content/site-content";
import { getSectionBackgroundClassName } from "./site-style";

type ProfileIntroVariant = "default" | "v1";

function normalizeProfileIntroVariant(variant: SiteSectionVariant): ProfileIntroVariant {
  if (variant === "default" || variant === "v1") {
    return variant;
  }

  return "default";
}

function ProfileExternalLinkIcon({ href, label }: Readonly<{ href: string; label: string }>) {
  if (href.includes("linkedin.com")) {
    return <IoLogoLinkedin aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />;
  }

  if (href.includes("lattes.cnpq.br") || label.toLowerCase().includes("lattes")) {
    return (
      <span
        aria-hidden="true"
        className="h-[18px] w-[18px] shrink-0 bg-current [mask-image:url('/lattes.svg')] [mask-repeat:no-repeat] [mask-position:center] [mask-size:contain] [-webkit-mask-image:url('/lattes.svg')] [-webkit-mask-repeat:no-repeat] [-webkit-mask-position:center] [-webkit-mask-size:contain]"
      />
    );
  }

  return null;
}

export default function SharedProfileIntroSection({
  backgroundStyle = "none",
  simplified = false,
  variant = "default",
}: Readonly<{
  backgroundStyle?: SectionBackgroundStyle;
  simplified?: boolean;
  variant?: SiteSectionVariant;
}>) {
  const safeVariant = normalizeProfileIntroVariant(variant);
  const profile = siteContent.pages.home.profileSplit;
  const profileIntro = simplified
    ? siteContent.pages.home.profileSplit.intro
    : siteContent.pages.about.intro;
  const profileImageSrc = simplified ? "/about_pic_1.jpeg" : profile.imageSrc;
  const institutionalLinks = simplified
    ? []
    : [
        { href: "/servicos", label: "Ver serviços" },
        { href: "/imprensa", label: "Aparições na mídia" },
        { href: "/contato", label: "Entrar em contato" },
      ];
  const sectionClassName = simplified
    ? `${getSectionBackgroundClassName(backgroundStyle)} relative overflow-hidden bg-[linear-gradient(180deg,rgba(246,240,231,0.82)_0%,rgba(251,248,242,0.68)_95%,rgba(251,248,242,0)_100%)] backdrop-blur-[1px]`
    : `${getSectionBackgroundClassName(backgroundStyle)} relative overflow-hidden border-b border-[rgba(160,128,93,0.18)] bg-[linear-gradient(180deg,rgba(246,240,231,0.82)_0%,rgba(251,248,242,0.68)_100%)] backdrop-blur-[1px]`;

  return (
    <section data-layout-variant={safeVariant} className={sectionClassName}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(255,255,255,0.26),rgba(255,255,255,0))]" />
      <div className="pointer-events-none absolute right-[-6rem] top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(203,170,139,0.2),rgba(203,170,139,0))] blur-3xl" />

      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-14 px-6 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.8fr)] lg:px-10 lg:py-28">
        <div className="relative z-10 max-w-[720px]">
          <div className="section-kicker-inline">
            <p className="section-kicker-inline-label">{profileIntro.eyebrow}</p>
          </div>

          <h1 className="type-section-title mt-6 max-w-[760px] text-[var(--color-trust)]">
            {profileIntro.title}
          </h1>

          <p className="type-section-body mt-6 max-w-[620px] text-[rgba(36,68,62,0.76)]">
            {profileIntro.summary}
          </p>

          {!simplified ? (
            <p className="type-section-body mt-5 max-w-[620px] text-[rgba(36,68,62,0.76)]">
              {profileIntro.extendedSummary}
            </p>
          ) : null}

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            {profileIntro.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="action-base type-action-label action-text-warm group justify-start"
              >
                <span className="inline-flex items-center gap-2">
                  <ProfileExternalLinkIcon href={link.href} label={link.label} />
                  <span>{link.label}</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={1.8}
                />
              </a>
            ))}
          </div>

          {institutionalLinks.length > 0 ? (
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-[rgba(160,128,93,0.18)] pt-6">
              {institutionalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="action-base type-action-label action-text-warm group justify-start"
                >
                  {link.label}
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                    strokeWidth={1.8}
                  />
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        <div className="relative z-10 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[420px]">
            <div className="absolute -left-6 top-10 hidden h-[72%] w-px bg-[linear-gradient(180deg,rgba(160,128,93,0),rgba(160,128,93,0.5),rgba(160,128,93,0))] lg:block" />
            <div className="absolute right-[-2rem] top-[-2rem] hidden h-32 w-32 rounded-full border border-[rgba(160,128,93,0.22)] lg:block" />

            <div className="relative overflow-hidden border border-[rgba(36,68,62,0.08)] bg-[linear-gradient(180deg,rgba(239,228,216,0.92)_0%,rgba(247,244,239,0.82)_100%)] p-5 shadow-[0_22px_50px_rgba(36,68,62,0.14)] backdrop-blur-[2px]">
              <div className="absolute inset-x-12 top-0 h-28 bg-[radial-gradient(circle,rgba(255,255,255,0.52),rgba(255,255,255,0))] blur-2xl" />

              <div className="relative overflow-hidden bg-[#d7dde1]">
                <div className="absolute inset-x-0 top-0 z-10 h-16 bg-[linear-gradient(180deg,rgba(255,255,255,0.22),rgba(255,255,255,0))]" />
                <div className="absolute bottom-0 left-1/2 z-10 h-24 w-3/4 -translate-x-1/2 bg-[radial-gradient(circle,rgba(36,68,62,0.14),rgba(36,68,62,0))]" />

                <Image
                  src={profileImageSrc}
                  alt={profile.imageAlt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 768px) 92vw, (max-width: 1280px) 34vw, 420px"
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
