'use client';

import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpenText,
  Landmark,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {
  getSectionDefinitionsForPage,
  type StyleSectionLayoutConfig,
  type StyleSectionVariant,
} from '@/app/home-layout/config';
import { useHomeLayout } from '@/app/home-layout/context';
import AboutPresenceSection from './about-presence-section';
import ConfigurableSection from './configurable-section';
import CtaButton from './cta-button';
import SectionDivider from './section-divider';
import { siteContent } from '../content/site-content';

const credentials = [
  'Atuação especializada em Direito de Família e Sucessões',
  'Condução estratégica em demandas complexas',
  'Experiência em estruturação e proteção patrimonial',
  'Autora de obra jurídica de referência nacional',
] as const;

const aboutHeroTitle = 'Atuação qualificada em Direito de Família e Sucessões';

const aboutHeroSummary =
  'É autora do livro Famílias Coparentais, Pós Graduada e Mestra em Direito, além de presença recorrente na mídia em temas jurídicos relacionados à família, patrimônio e sucessão. Integra a Comissão Nacional de Agronegócio e a Comissão de Direito e Tecnologia do Instituto Brasileiro de Direito de Família (IBDFAM), sendo coordenadora desta última no núcleo de Minas Gerais. Foi coordenadora de pós-graduação em Direito de Família e Sucessões no CEDIN e atua como professora em cursos de pós-graduação.';

const bookPublisherUrl = 'https://www.jurua.com.br/shop_item.asp?id=29706';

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

const aboutBookTopicTitle = 'Produção jurídica de destaque';

const aboutBookTopicParagraphs = [
  'A obra Famílias Coparentais conta com prefácio de Rodrigo da Cunha Pereira, Presidente Nacional do IBDFAM e uma das principais referências do Direito de Família no país, com quem mantém atuação profissional.',
  'No prefácio, o autor destaca o caráter inovador e inédito da obra no cenário jurídico brasileiro, ressaltando a relevância de um trabalho que se propõe a enfrentar paradigmas e dar visibilidade a novas configurações familiares ainda em consolidação no Direito.',
  'A apresentação evidencia não apenas a solidez da pesquisa desenvolvida, mas também a conexão direta com a prática jurídica, reconhecendo a contribuição para a construção de novas perspectivas no Direito de Família contemporâneo. Trata-se de um reconhecimento qualificado, vindo de uma das vozes mais influentes da área, que reforça o compromisso com a evolução do pensamento jurídico e com a abertura de novos caminhos na compreensão das relações familiares.',
] as const;

type AboutBookVariant =
  | 'default'
  | 'v1'
  | 'v2'
  | 'v3'
  | 'v4'
  | 'v5'
  | 'v6'
  | 'v7'
  | 'v8'
  | 'v9';

function normalizeAboutBookVariant(variant: StyleSectionVariant): AboutBookVariant {
  if (
    variant === 'default' ||
    variant === 'v1' ||
    variant === 'v2' ||
    variant === 'v3' ||
    variant === 'v4' ||
    variant === 'v5' ||
    variant === 'v6' ||
    variant === 'v7' ||
    variant === 'v8' ||
    variant === 'v9'
  ) {
    return variant;
  }

  return 'default';
}

const aboutSectionDefinitionByKey = new Map(
  getSectionDefinitionsForPage('about').map((sectionDefinition) => [
    sectionDefinition.key,
    sectionDefinition,
  ]),
);

function AboutHeroSection({
  backgroundStyle = 'none',
}: Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig['backgroundStyle'];
}>) {
  const profile = siteContent.pages.home.profileSplit;

  return (
    <ConfigurableSection
      configSection="about-hero"
      configLabel="Sobre abertura"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className="relative overflow-hidden border-b border-[rgba(160,128,93,0.18)] bg-[linear-gradient(180deg,#f6f0e7_0%,#fbf8f2_100%)]"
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

          <div className="mt-10 flex flex-wrap gap-4">
            <CtaButton href="/agendar-consulta">Agendar consulta</CtaButton>
            <Link
              href="/servicos"
              className="action-base type-action-label cta-outline-light px-6"
            >
              Ver serviços
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {credentials.map((credential) => (
              <div key={credential} className="card-surface-warm px-5 py-5">
                <p className="text-[15px] leading-[1.7] text-[var(--color-trust)]">
                  {credential}
                </p>
              </div>
            ))}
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
    </ConfigurableSection>
  );
}

function AboutPrinciplesSection({
  backgroundStyle = 'none',
}: Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig['backgroundStyle'];
}>) {
  return (
    <ConfigurableSection
      configSection="about-principles"
      configLabel="Forma de atuacao"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className="bg-[var(--color-trust)] py-18 text-[var(--color-transparency)] lg:py-24"
    >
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
    </ConfigurableSection>
  );
}

function AboutProcessSection({
  backgroundStyle = 'none',
}: Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig['backgroundStyle'];
}>) {
  const profile = siteContent.pages.home.profileSplit;

  return (
    <ConfigurableSection
      configSection="about-process"
      configLabel="Como o trabalho acontece"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className="py-18 lg:py-24"
    >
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
    </ConfigurableSection>
  );
}

function AboutInstitutionalSection({
  backgroundStyle = 'none',
}: Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig['backgroundStyle'];
}>) {
  const profile = siteContent.pages.home.profileSplit;

  return (
    <ConfigurableSection
      configSection="about-institutional"
      configLabel="Direcao institucional"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className="py-18 lg:py-24"
    >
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
    </ConfigurableSection>
  );
}

function AboutBookSection({
  backgroundStyle = 'none',
  variant = 'default',
}: Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig['backgroundStyle'];
  variant?: StyleSectionVariant;
}>) {
  const safeVariant = normalizeAboutBookVariant(variant);
  const isAuthorityBanner =
    safeVariant === 'default' ||
    safeVariant === 'v1' ||
    safeVariant === 'v2' ||
    safeVariant === 'v3' ||
    safeVariant === 'v4';
  const bookImageAlt =
    'Retrato de Nathália Valadares para seção sobre o livro Famílias Coparentais';
  const bookImageSrc = '/about_pic_2.jpg';

  if (isAuthorityBanner) {
    return (
      <ConfigurableSection
        configSection="about-book"
        configLabel="Livro destaque"
        defaultBackgroundStyle="none"
        backgroundStyle={backgroundStyle}
        data-layout-variant={safeVariant}
        className="bg-[var(--color-trust)] py-18 text-[var(--color-transparency)] lg:py-24"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          {safeVariant === 'default' ? (
            <div className="grid gap-8 border border-[rgba(247,244,239,0.2)] px-7 py-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(300px,0.52fr)] lg:px-10 lg:py-10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-humanity)]">
                  Produção jurídica
                </p>
                <h2 className="type-section-title mt-5 max-w-[760px] text-[var(--color-transparency)]">
                  {aboutBookTopicTitle}
                </h2>
                <div className="type-paragraph-body mt-8 space-y-5 text-[rgba(247,244,239,0.82)]">
                  {aboutBookTopicParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden border border-[rgba(247,244,239,0.24)] bg-[rgba(247,244,239,0.04)] p-3">
                <Image
                  src={bookImageSrc}
                  alt={bookImageAlt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="h-full w-full object-cover"
                />
                <p className="absolute bottom-3 left-3 border border-[rgba(247,244,239,0.26)] bg-[rgba(36,68,62,0.64)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-transparency)]">
                  Famílias Coparentais
                </p>
              </div>
            </div>
          ) : null}

          {safeVariant === 'v1' ? (
            <div className="grid gap-6 border-y border-[rgba(247,244,239,0.24)] py-8 lg:grid-cols-[minmax(280px,0.52fr)_minmax(0,0.95fr)] lg:py-10">
              <div className="relative overflow-hidden border border-[rgba(247,244,239,0.24)]">
                <Image
                  src={bookImageSrc}
                  alt={bookImageAlt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(36,68,62,0),rgba(36,68,62,0.86))]" />
              </div>

              <div className="px-1 lg:px-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-humanity)]">
                  Produção jurídica
                </p>
                <h2 className="mt-4 text-[42px] leading-[0.92] tracking-[-0.045em] text-[var(--color-transparency)] lg:text-[48px]">
                  {aboutBookTopicTitle}
                </h2>
                <div className="type-paragraph-body mt-8 space-y-5 text-[rgba(247,244,239,0.82)]">
                  {aboutBookTopicParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {safeVariant === 'v2' ? (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <article className="relative overflow-hidden border border-[rgba(247,244,239,0.22)] bg-[rgba(247,244,239,0.04)] p-3">
                <Image
                  src={bookImageSrc}
                  alt={bookImageAlt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="h-full w-full object-cover"
                />
              </article>
              <article className="border border-[rgba(247,244,239,0.22)] px-7 py-8 lg:px-9 lg:py-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-humanity)]">
                  Produção jurídica
                </p>
                <h2 className="type-section-title mt-6 text-[var(--color-transparency)]">
                  {aboutBookTopicTitle}
                </h2>
                <div className="mt-8 space-y-5 border-l border-[rgba(247,244,239,0.2)] pl-6 text-[16px] leading-[1.82] text-[rgba(247,244,239,0.82)]">
                  {aboutBookTopicParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            </div>
          ) : null}

          {safeVariant === 'v3' ? (
            <div className="relative overflow-hidden border border-[rgba(247,244,239,0.22)]">
              <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(320px,0.5fr)]">
                <div className="px-7 py-8 lg:px-10 lg:py-10">
                  <p className="type-kicker-centered text-left text-[var(--color-humanity)]">
                    Produção jurídica
                  </p>
                  <h2 className="type-section-title mt-5 text-[var(--color-transparency)]">
                    {aboutBookTopicTitle}
                  </h2>
                  <div className="type-paragraph-body mt-8 space-y-5 text-[rgba(247,244,239,0.82)]">
                    {aboutBookTopicParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
                <div className="relative min-h-[300px] border-t border-[rgba(247,244,239,0.22)] lg:border-l lg:border-t-0">
                  <Image
                    src={bookImageSrc}
                    alt={bookImageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,68,62,0.08),rgba(36,68,62,0.55))]" />
                  <p className="absolute bottom-4 left-4 max-w-[240px] text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-transparency)]">
                    Prefácio de Rodrigo da Cunha Pereira
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {safeVariant === 'v4' ? (
            <div className="grid gap-6 lg:grid-cols-[minmax(240px,0.35fr)_minmax(0,1fr)]">
              <article className="relative overflow-hidden border border-[rgba(247,244,239,0.22)] p-3">
                <Image
                  src={bookImageSrc}
                  alt={bookImageAlt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="h-full w-full object-cover"
                />
              </article>
              <article className="border border-[rgba(247,244,239,0.22)] px-7 py-8 lg:px-9 lg:py-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-humanity)]">
                  Produção jurídica
                </p>
                <h2 className="mt-5 text-[40px] leading-[0.92] tracking-[-0.045em] text-[var(--color-transparency)]">
                  {aboutBookTopicTitle}
                </h2>
                <div className="mt-8 grid gap-4 lg:grid-cols-3">
                  {aboutBookTopicParagraphs.map((paragraph, index) => (
                    <article
                      key={paragraph}
                      className="border border-[rgba(247,244,239,0.18)] bg-[rgba(247,244,239,0.02)] px-4 py-4"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
                        0{index + 1}
                      </p>
                      <p className="mt-3 text-[14px] leading-[1.7] text-[rgba(247,244,239,0.82)]">
                        {paragraph}
                      </p>
                    </article>
                  ))}
                </div>
              </article>
            </div>
          ) : null}
        </div>
      </ConfigurableSection>
    );
  }

  return (
    <ConfigurableSection
      configSection="about-book"
      configLabel="Livro destaque"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      data-layout-variant={safeVariant}
      className="py-18 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        {safeVariant === 'v5' ? (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(280px,0.48fr)]">
            <article className="card-surface-warm px-7 py-8 lg:px-10 lg:py-10">
              <div className="section-kicker-inline">
                <p className="section-kicker-inline-label">Produção jurídica</p>
              </div>
              <h2 className="type-section-title mt-6 text-[var(--color-trust)]">
                {aboutBookTopicTitle}
              </h2>
              <div className="type-paragraph-body mt-8 space-y-5 text-[rgba(36,68,62,0.76)]">
                {aboutBookTopicParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
            <article className="card-surface-warm overflow-hidden p-3">
              <Image
                src={bookImageSrc}
                alt={bookImageAlt}
                width={1042}
                height={1600}
                sizes="(max-width: 1024px) 100vw, 340px"
                className="h-full w-full object-cover"
              />
            </article>
          </div>
        ) : null}

        {safeVariant === 'v6' ? (
          <div className="grid gap-6 lg:grid-cols-[minmax(240px,0.38fr)_minmax(0,1fr)_minmax(280px,0.42fr)]">
            <article className="card-surface-warm px-6 py-7 lg:px-7">
              <p className="type-kicker-centered text-left text-[var(--color-humanity)]">
                Livro jurídico
              </p>
              <h2 className="mt-4 text-[34px] leading-[0.94] tracking-[-0.045em] text-[var(--color-trust)]">
                {aboutBookTopicTitle}
              </h2>
            </article>
            <article className="card-surface-warm px-6 py-7 lg:px-8 lg:py-8">
              <div className="type-paragraph-body space-y-5 text-[rgba(36,68,62,0.76)]">
                {aboutBookTopicParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
            <article className="card-surface-warm overflow-hidden p-3">
              <Image
                src={bookImageSrc}
                alt={bookImageAlt}
                width={1042}
                height={1600}
                sizes="(max-width: 1024px) 100vw, 320px"
                className="h-full w-full object-cover"
              />
            </article>
          </div>
        ) : null}

        {safeVariant === 'v7' ? (
          <div className="border border-[rgba(160,128,93,0.2)] bg-[linear-gradient(180deg,#fbf8f2_0%,#f7f1e8_100%)] px-7 py-8 lg:px-10 lg:py-10">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.45fr)]">
              <div>
                <h2 className="type-section-title text-[var(--color-trust)]">
                  {aboutBookTopicTitle}
                </h2>
                <div className="mt-8 grid gap-4 lg:grid-cols-3">
                  {aboutBookTopicParagraphs.map((paragraph, index) => (
                    <article key={paragraph} className="card-surface-warm px-5 py-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-humanity)]">
                        Bloco 0{index + 1}
                      </p>
                      <p className="mt-3 text-[14px] leading-[1.75] text-[rgba(36,68,62,0.76)]">
                        {paragraph}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
              <article className="card-surface-warm overflow-hidden p-3">
                <Image
                  src={bookImageSrc}
                  alt={bookImageAlt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="h-full w-full object-cover"
                />
              </article>
            </div>
          </div>
        ) : null}

        {safeVariant === 'v8' ? (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <article className="card-surface-warm px-7 py-8 lg:px-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-humanity)]">
                Produção jurídica
              </p>
              <h2 className="mt-5 text-[38px] leading-[0.93] tracking-[-0.045em] text-[var(--color-trust)]">
                {aboutBookTopicTitle}
              </h2>
              <p className="mt-7 text-[16px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
                {aboutBookTopicParagraphs[0]}
              </p>
              <p className="mt-5 text-[16px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
                {aboutBookTopicParagraphs[1]}
              </p>
            </article>
            <div className="grid gap-6">
              <article className="card-surface-warm overflow-hidden p-3">
                <Image
                  src={bookImageSrc}
                  alt={bookImageAlt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="h-[260px] w-full object-cover lg:h-[300px]"
                />
              </article>
              <article className="card-surface-warm px-7 py-7">
                <p className="text-[15px] leading-[1.8] text-[rgba(36,68,62,0.76)]">
                  {aboutBookTopicParagraphs[2]}
                </p>
              </article>
            </div>
          </div>
        ) : null}

        {safeVariant === 'v9' ? (
          <div className="border border-[rgba(36,68,62,0.1)] bg-[#f9f4ec]">
            <div className="h-2 w-full bg-[var(--color-trust)]" />
            <div className="grid gap-6 px-7 py-8 lg:grid-cols-[minmax(280px,0.42fr)_minmax(0,1fr)] lg:px-10 lg:py-10">
              <article className="card-surface-warm overflow-hidden p-3">
                <Image
                  src={bookImageSrc}
                  alt={bookImageAlt}
                  width={1042}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="h-full w-full object-cover"
                />
              </article>
              <article>
                <p className="type-kicker-centered text-left text-[var(--color-humanity)]">
                  Produção jurídica
                </p>
                <h2 className="type-section-title mt-5 text-[var(--color-trust)]">
                  {aboutBookTopicTitle}
                </h2>
                <div className="mt-8 space-y-5 text-[16px] leading-[1.82] text-[rgba(36,68,62,0.76)]">
                  {aboutBookTopicParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            </div>
          </div>
        ) : null}
      </div>
    </ConfigurableSection>
  );
}

function AboutCtaSection({
  backgroundStyle = 'none',
}: Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig['backgroundStyle'];
}>) {
  const cta = siteContent.pages.home.backgroundCta;

  return (
    <ConfigurableSection
      configSection="about-cta"
      configLabel="Sobre chamada final"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className="pb-18 lg:pb-24"
    >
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
    </ConfigurableSection>
  );
}

export default function AboutPageContent() {
  const { preset } = useHomeLayout();
  const activeSections = [...preset.pages.about.sections]
    .sort((left, right) => left.order - right.order)
    .filter((section) => section.enabled);

  return (
    <div className="overflow-hidden">
      {activeSections.map((section, index) => {
        const sectionDefinition = aboutSectionDefinitionByKey.get(section.key);
        const hasNextSection = index < activeSections.length - 1;

        if (!sectionDefinition) {
          return null;
        }

        return (
          <Fragment key={section.key}>
            {section.key === 'aboutHero' ? (
              <AboutHeroSection backgroundStyle={section.backgroundStyle} />
            ) : null}
            {section.key === 'aboutPrinciples' ? (
              <AboutPrinciplesSection
                backgroundStyle={section.backgroundStyle}
              />
            ) : null}
            {section.key === 'aboutProcess' ? (
              <AboutProcessSection backgroundStyle={section.backgroundStyle} />
            ) : null}
            {section.key === 'aboutPresence' ? (
              <AboutPresenceSection
                backgroundStyle={section.backgroundStyle}
                variant={section.variant}
              />
            ) : null}
            {section.key === 'aboutBook' ? (
              <AboutBookSection
                backgroundStyle={section.backgroundStyle}
                variant={section.variant}
              />
            ) : null}
            {section.key === 'aboutInstitutional' ? (
              <AboutInstitutionalSection
                backgroundStyle={section.backgroundStyle}
              />
            ) : null}
            {section.key === 'aboutCta' ? (
              <AboutCtaSection backgroundStyle={section.backgroundStyle} />
            ) : null}
            {sectionDefinition.divider &&
            section.showDivider &&
            hasNextSection ? (
              <SectionDivider
                parentSectionKey={sectionDefinition.configKey}
                visibleByDefault={section.showDivider}
              />
            ) : null}
          </Fragment>
        );
      })}
    </div>
  );
}
