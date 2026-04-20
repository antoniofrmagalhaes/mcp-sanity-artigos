'use client';

import Link from 'next/link';
import { ArrowUpRight, Landmark, Scale, ShieldCheck } from 'lucide-react';
import {
  getSectionBackgroundClassName,
  type SectionBackgroundStyle,
} from './site-style';
import AboutBookSection from './about-book-section';
import AboutPresenceSection from './about-presence-section';
import CtaButton from './cta-button';
import AboutHeroSection from './about-hero-section';
import { siteContent } from '../content/site-content';

const principles = [
  {
    icon: ShieldCheck,
    title: 'Clareza para decidir',
    description:
      'Cada caso é conduzido com leitura estratégica, comunicação objetiva e orientação compatível com a sensibilidade do contexto.',
  },
  {
    icon: Scale,
    title: 'Firmeza técnica',
    description:
      'A atuação combina rigor jurídico, organização do caso e definição criteriosa das medidas mais adequadas para cada etapa.',
  },
  {
    icon: Landmark,
    title: 'Proteção do que importa',
    description:
      'Atuação orientada à preservação de vínculos quando possível, à redução de desgastes e à proteção do patrimônio, da autonomia e da segurança jurídica.',
  },
] as const;

const processSteps = [
  {
    label: 'Diagnóstico',
    title: 'Leitura cuidadosa do cenário e definição das prioridades',
    description:
      'O primeiro passo é entender os fatos, os pontos sensíveis e os riscos envolvidos para organizar uma direção juridicamente segura.',
  },
  {
    label: 'Estratégia',
    title: 'Escolha do caminho mais consistente para o caso',
    description:
      'Negociação, organização preventiva ou medida judicial: a estratégia é construída de acordo com o contexto real da família e do patrimônio.',
  },
  {
    label: 'Condução',
    title: 'Acompanhamento próximo durante as decisões relevantes',
    description:
      'Cada etapa é tratada com alinhamento claro sobre próximos passos, implicações práticas e proteção dos interesses envolvidos.',
  },
] as const;

function AboutPrinciplesSection({
  backgroundStyle = 'none',
}: Readonly<{
  backgroundStyle?: SectionBackgroundStyle;
}>) {
  return (
    <section className={`${getSectionBackgroundClassName(backgroundStyle)} bg-[var(--color-trust)] py-18 text-[var(--color-transparency)] lg:py-24`.trim()}>
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="max-w-[760px]">
          <p className="type-kicker-centered text-[var(--color-humanity)]">
            Forma de atuação
          </p>
          <h2 className="type-section-title mt-6 max-w-[760px] text-[var(--color-transparency)]">
            Condução segura para momentos que exigem lucidez, estratégia e
            cuidado.
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden border border-[rgba(247,244,239,0.12)] bg-[rgba(247,244,239,0.1)] lg:grid-cols-3">
          {principles.map((principle) => {
            const Icon = principle.icon;

            return (
              <article
                key={principle.title}
                className="bg-[rgba(15,26,24,0.24)] px-7 py-8 lg:px-8 lg:py-10"
              >
                <div className="card-accent-frame flex h-12 w-12 items-center justify-center bg-[rgba(247,244,239,0.08)]">
                  <Icon
                    className="h-5 w-5 text-[var(--color-humanity)]"
                    strokeWidth={1.8}
                  />
                </div>

                <h3 className="mt-6 text-[28px] leading-[1.02] tracking-[-0.04em] text-[var(--color-transparency)]">
                  {principle.title}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.8] text-[rgba(247,244,239,0.76)]">
                  {principle.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AboutProcessSection({
  backgroundStyle = 'none',
}: Readonly<{
  backgroundStyle?: SectionBackgroundStyle;
}>) {
  const profile = siteContent.pages.home.profileSplit;

  return (
    <section className={`${getSectionBackgroundClassName(backgroundStyle)} py-18 lg:py-24`.trim()}>
      <div className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.9fr)] lg:px-10">
        <div className="max-w-[640px]">
          <div className="section-kicker-inline">
            <p className="section-kicker-inline-label">
              Como o trabalho acontece
            </p>
          </div>

          <h2 className="type-section-title mt-6 text-[var(--color-trust)]">
            Atendimento estruturado para reduzir ruído e aumentar segurança.
          </h2>

          <div className="type-paragraph-body mt-8 space-y-5 text-[rgba(36,68,62,0.72)]">
            {profile.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          {processSteps.map((step, index) => (
            <article
              key={step.title}
              className="card-surface-warm px-6 py-6 lg:px-7"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-humanity)]">
                {String(index + 1).padStart(2, '0')} · {step.label}
              </p>
              <h3 className="mt-3 text-[26px] leading-[1.04] tracking-[-0.04em] text-[var(--color-trust)]">
                {step.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.8] text-[rgba(36,68,62,0.72)]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutInstitutionalSection({
  backgroundStyle = 'none',
}: Readonly<{
  backgroundStyle?: SectionBackgroundStyle;
}>) {
  const profile = siteContent.pages.home.profileSplit;

  return (
    <section className={`${getSectionBackgroundClassName(backgroundStyle)} py-18 lg:py-24`.trim()}>
      <div className="mx-auto grid w-full max-w-[1280px] gap-6 px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.72fr)] lg:px-10">
        <div className="bg-[var(--color-trust)] px-8 py-10 text-[var(--color-transparency)] lg:px-10 lg:py-12">
          <p className="type-kicker-centered text-left text-[var(--color-humanity)]">
            Direção institucional
          </p>
          <h2 className="type-section-title mt-6 max-w-[620px] text-[var(--color-transparency)]">
            “Decisões familiares e patrimoniais pedem estratégia sem perder
            humanidade.”
          </h2>
          <p className="mt-6 max-w-[620px] text-[16px] leading-[1.9] text-[rgba(247,244,239,0.76)]">
            A proposta da atuação é oferecer clareza para situações complexas,
            reduzir desgaste desnecessário e sustentar escolhas juridicamente
            consistentes desde o primeiro movimento do caso.
          </p>
        </div>

        <div className="card-surface-warm px-6 py-8 lg:px-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-humanity)]">
            Perfil profissional
          </p>
          <h3 className="mt-4 text-[30px] leading-[1.02] tracking-[-0.04em] text-[var(--color-trust)]">
            {profile.name}
          </h3>
          <p className="mt-3 text-[13px] uppercase tracking-[0.26em] text-[rgba(36,68,62,0.54)]">
            {profile.role}
          </p>
          <p className="mt-6 text-[15px] leading-[1.8] text-[rgba(36,68,62,0.74)]">
            Atendimento próximo para orientar decisões delicadas com leitura
            jurídica aprofundada, organização prática e comunicação clara ao
            longo de toda a condução.
          </p>

          <div className="mt-8 space-y-3 border-t border-[rgba(160,128,93,0.18)] pt-5">
            <a
              href="https://www.linkedin.com/in/nath%C3%A1lia-de-campos-valadares-124462113/"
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
              href="http://lattes.cnpq.br/2654924105669407"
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
      </div>
    </section>
  );
}

export function AboutCtaSection({
  backgroundStyle = 'none',
}: Readonly<{
  backgroundStyle?: SectionBackgroundStyle;
}>) {
  const cta = siteContent.pages.home.backgroundCta;

  return (
    <section className={`${getSectionBackgroundClassName(backgroundStyle)} pb-18 lg:pb-24`.trim()}>
      <div className="mx-auto w-full max-w-[1180px] px-6 lg:px-10">
        <div className="card-surface-warm px-7 py-10 text-center lg:px-12 lg:py-12">
          <p className="type-kicker-centered text-[var(--color-humanity)]">
            Próximo passo
          </p>
          <h2 className="type-section-title mt-6 text-[var(--color-trust)]">
            {cta.title}
          </h2>
          <p className="type-section-body mx-auto mt-6 max-w-[720px] text-[rgba(36,68,62,0.74)]">
            {cta.description}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <CtaButton href={cta.cta.href}>{cta.cta.label}</CtaButton>
            <Link
              href="/contato"
              className="action-base type-action-label cta-outline-light px-6"
            >
              Entrar em contato
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPageContent() {
  return (
    <div className="overflow-hidden">
      <AboutHeroSection />
      <AboutBookSection />
      <AboutPresenceSection />
      <AboutCtaSection />
    </div>
  );
}
