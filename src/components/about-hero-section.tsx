'use client';

import Image from 'next/image';
import { ArrowUpRight, BookOpenText } from 'lucide-react';
import type {
  SectionBackgroundStyle,
  SiteSectionVariant,
} from './site-style';
import { siteContent } from "@/content/site-content";
import { getSectionBackgroundClassName } from './site-style';

const aboutHeroTitle = 'Atuação qualificada em Direito de Família e Sucessões';

const aboutHeroSummary =
  'É autora do livro Famílias Coparentais, Pós Graduada e Mestra em Direito, além de presença recorrente na mídia em temas jurídicos relacionados à família, patrimônio e sucessão. Integra a Comissão Nacional de Agronegócio e a Comissão de Direito e Tecnologia do Instituto Brasileiro de Direito de Família (IBDFAM), sendo coordenadora desta última no núcleo de Minas Gerais. Foi coordenadora de pós-graduação em Direito de Família e Sucessões no CEDIN e atua como professora em cursos de pós-graduação.';

const bookPublisherUrl = 'https://www.jurua.com.br/shop_item.asp?id=29706';
const linkedinUrl = 'https://www.linkedin.com/in/nath%C3%A1lia-de-campos-valadares-124462113/';
const lattesUrl = 'http://lattes.cnpq.br/2654924105669407';

type AboutHeroVariant = 'default' | 'v1';

function normalizeAboutHeroVariant(variant: SiteSectionVariant): AboutHeroVariant {
  if (variant === 'default' || variant === 'v1') {
    return variant;
  }

  return 'default';
}

export default function AboutHeroSection({
  backgroundStyle = 'none',
  variant = 'default',
}: Readonly<{
  backgroundStyle?: SectionBackgroundStyle;
  variant?: SiteSectionVariant;
}>) {
  const safeVariant = normalizeAboutHeroVariant(variant);
  const profile = siteContent.pages.home.profileSplit;

  return (
    <section
      data-layout-variant={safeVariant}
      className={`${getSectionBackgroundClassName(backgroundStyle)} relative overflow-hidden border-b border-[rgba(160,128,93,0.18)] bg-[linear-gradient(180deg,#f6f0e7_0%,#fbf8f2_100%)]`.trim()}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(255,255,255,0.38),rgba(255,255,255,0))]" />
      <div className="pointer-events-none absolute right-[-6rem] top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(203,170,139,0.2),rgba(203,170,139,0))] blur-3xl" />

      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-14 px-6 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.8fr)] lg:px-10 lg:py-24">
        <div className="relative z-10 max-w-[720px]">
          <div className="section-kicker-inline">
            <p className="section-kicker-inline-label">Sobre a advogada</p>
          </div>

          <h1 className="type-section-title mt-6 max-w-[760px] text-[var(--color-trust)]">
            {aboutHeroTitle}
          </h1>

          <p className="type-section-body mt-6 max-w-[620px] text-[rgba(36,68,62,0.76)]">
            {aboutHeroSummary}
          </p>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="action-base type-action-label action-text-warm group justify-start"
            >
              LinkedIn
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.8}
              />
            </a>
            <a
              href={lattesUrl}
              target="_blank"
              rel="noreferrer"
              className="action-base type-action-label action-text-warm group justify-start"
            >
              Currículo Lattes
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.8}
              />
            </a>
          </div>
        </div>

        <div className="relative z-10 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[420px]">
            <div className="absolute -left-6 top-10 hidden h-[72%] w-px bg-[linear-gradient(180deg,rgba(160,128,93,0),rgba(160,128,93,0.5),rgba(160,128,93,0))] lg:block" />
            <div className="absolute right-[-2rem] top-[-2rem] hidden h-32 w-32 rounded-full border border-[rgba(160,128,93,0.22)] lg:block" />

            <div className="relative overflow-hidden border border-[rgba(36,68,62,0.08)] bg-[linear-gradient(180deg,#efe4d8_0%,#f7f4ef_100%)] p-5 shadow-[0_22px_50px_rgba(36,68,62,0.14)]">
              <div className="absolute inset-x-12 top-0 h-28 bg-[radial-gradient(circle,rgba(255,255,255,0.52),rgba(255,255,255,0))] blur-2xl" />

              <div className="relative overflow-hidden bg-[#d7dde1]">
                <div className="absolute inset-x-0 top-0 z-10 h-16 bg-[linear-gradient(180deg,rgba(255,255,255,0.22),rgba(255,255,255,0))]" />
                <div className="absolute bottom-0 left-1/2 z-10 h-24 w-3/4 -translate-x-1/2 bg-[radial-gradient(circle,rgba(36,68,62,0.14),rgba(36,68,62,0))]" />

                <Image
                  src="/about_pic_2.jpg"
                  alt={profile.imageAlt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 768px) 92vw, (max-width: 1280px) 34vw, 420px"
                  className="relative z-0 h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="card-surface-warm relative -mt-10 ml-auto max-w-[320px] px-5 py-5">
              <div className="flex items-start gap-4">
                <div className="card-accent-frame flex h-13 w-13 shrink-0 items-center justify-center self-start">
                  <BookOpenText
                    className="h-6 w-6 text-[var(--color-elegance)]"
                    strokeWidth={1.7}
                  />
                </div>

                <div>
                  <p className="text-[16px] leading-[1.6] text-[var(--color-trust)]">
                    Autora do livro{' '}
                    <span className="font-medium">Famílias Coparentais</span>,
                    que pode ser adquirido no link da editora.
                  </p>
                  <a
                    href={bookPublisherUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="action-base type-action-label action-text-warm group mt-3 justify-start"
                  >
                    Link da editora
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      strokeWidth={1.8}
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
