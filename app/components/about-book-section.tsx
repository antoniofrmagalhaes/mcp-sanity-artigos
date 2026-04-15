'use client';

import Image from 'next/image';
import type {
  StyleSectionLayoutConfig,
  StyleSectionVariant,
} from '@/app/home-layout/config';
import ConfigurableSection from './configurable-section';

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

export default function AboutBookSection({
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
