import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const cookiePolicyContent = {
  hero: {
    eyebrow: "Transparência no uso de cookies",
    title: "Política de Cookies",
    description:
      "Esta política explica quais cookies utilizamos, para quais finalidades e como você pode gerenciar suas preferências de consentimento neste site.",
  },
  facts: [
    { label: "Escopo", value: "Site institucional e páginas de contato vinculadas." },
    { label: "Cookies essenciais", value: "Sempre ativos para segurança e funcionamento." },
    { label: "Cookies de medição", value: "Ativos somente com seu consentimento." },
    {
      label: "Gestão de preferências",
      value: "Banner de consentimento e configurações do navegador.",
    },
  ],
  indexTitle: "Índice da política",
  contactCard: {
    eyebrow: "Canal de contato",
    description:
      "Para dúvidas sobre cookies, bases legais e preferências de consentimento, utilize:",
    primaryValue: "[EMAIL DE CONTATO]",
    secondaryValue: "[CANAL DE ATENDIMENTO]",
    ctaLabel: "Ir para página de contato",
    ctaHref: "/contato",
  },
  sections: [
    {
      id: "o-que-sao-cookies",
      title: "1. O que são cookies",
      paragraphs: [
        "Cookies são pequenos arquivos de texto armazenados no navegador para viabilizar funcionalidades, manter preferências e apoiar análises de uso do site.",
        "Eles podem ser definidos pelo próprio site (cookies primários) ou por serviços terceiros utilizados para medição e melhoria da experiência.",
      ],
    },
    {
      id: "categorias-utilizadas",
      title: "2. Categorias de cookies utilizadas",
      paragraphs: [
        "Utilizamos categorias de cookies com finalidades distintas, respeitando os princípios de necessidade, finalidade e transparência.",
      ],
      listItems: [
        "Essenciais: necessários para funcionamento técnico, segurança e estabilidade do site.",
        "Medição e desempenho: coletam dados agregados sobre navegação para análise e melhoria contínua.",
      ],
    },
    {
      id: "base-legal",
      title: "3. Base legal para tratamento",
      paragraphs: [
        "Cookies essenciais são tratados com base na execução adequada do serviço e no legítimo interesse de manter a segurança e a funcionalidade do ambiente digital.",
        "Cookies de medição dependem do seu consentimento, que pode ser concedido, recusado ou alterado a qualquer momento.",
      ],
    },
    {
      id: "gestao-preferencias",
      title: "4. Como gerenciar preferências",
      paragraphs: [
        "Ao acessar o site, você pode escolher entre aceitar cookies de medição ou manter apenas os cookies essenciais.",
        "Você também pode revisar configurações no navegador para bloquear ou remover cookies já armazenados.",
      ],
    },
    {
      id: "retencao",
      title: "5. Prazo de retenção",
      paragraphs: [
        "Os prazos de retenção variam conforme a natureza do cookie e sua finalidade técnica ou analítica.",
        "Sempre que aplicável, os dados são tratados pelo período estritamente necessário para a finalidade declarada.",
      ],
    },
    {
      id: "atualizacoes",
      title: "6. Atualizações desta política",
      paragraphs: [
        "Esta política pode ser revisada para refletir mudanças técnicas, operacionais ou regulatórias.",
        "A versão vigente estará sempre disponível nesta página com indicação da data de atualização.",
      ],
    },
  ],
  lastUpdatedLabel: "Data da última atualização",
  lastUpdatedText: "Esta política foi atualizada em 22 de abril de 2026.",
};

export default function CookiePolicyPageContent() {
  const content = cookiePolicyContent;

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--color-trust)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top_left,rgba(247,244,239,0.08),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.03),transparent_42%)]" />
        <div className="mx-auto w-full max-w-[1280px] px-6 py-18 lg:px-10 lg:py-22">
          <div className="max-w-[860px]">
            <div className="section-kicker-inline">
              <p className="section-kicker-inline-label text-[var(--color-humanity)]">
                {content.hero.eyebrow}
              </p>
            </div>
            <h1 className="type-section-title mt-6 text-[var(--color-transparency)]">
              {content.hero.title}
            </h1>
            <p className="type-section-body mt-6 max-w-[760px] text-[rgba(247,244,239,0.82)]">
              {content.hero.description}
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden border border-[rgba(247,244,239,0.14)] bg-[rgba(247,244,239,0.1)] sm:grid-cols-2 lg:grid-cols-4">
            {content.facts.map((item) => (
              <article key={item.label} className="bg-[rgba(12,30,28,0.36)] px-5 py-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-humanity)]">
                  {item.label}
                </p>
                <p className="mt-3 text-[15px] leading-[1.65] text-[rgba(247,244,239,0.9)]">
                  {item.value}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10 lg:px-10">
          <div className="card-surface-warm px-6 py-7 lg:px-8">
            <h2 className="type-card-title text-[var(--color-trust)]">{content.indexTitle}</h2>
            <ul className="mt-5 grid gap-3 text-[15px] leading-[1.65] text-[rgba(36,68,62,0.8)] md:grid-cols-2">
              {content.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="transition-opacity duration-200 hover:opacity-80"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[rgba(36,68,62,0.12)] bg-[rgba(255,255,255,0.62)] px-6 py-7">
            <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-humanity)]">
              {content.contactCard.eyebrow}
            </p>
            <p className="mt-4 text-[16px] leading-[1.7] text-[rgba(36,68,62,0.78)]">
              {content.contactCard.description}
            </p>
            <p className="mt-5 text-[15px] font-medium leading-[1.6] text-[var(--color-trust)]">
              {content.contactCard.primaryValue}
            </p>
            <p className="mt-2 text-[15px] font-medium leading-[1.6] text-[var(--color-trust)]">
              {content.contactCard.secondaryValue}
            </p>
            <Link
              href={content.contactCard.ctaHref}
              className="action-base type-action-label action-text-dark group mt-6 justify-start"
            >
              {content.contactCard.ctaLabel}
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.8}
              />
            </Link>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-24">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <div className="mx-auto max-w-[860px] space-y-6">
            {content.sections.map((section) => (
              <article
                id={section.id}
                key={section.id}
                className="border border-[rgba(36,68,62,0.08)] bg-[#f9f5ee] px-6 py-8 lg:px-8"
              >
                <h2 className="text-[32px] leading-[1.02] tracking-[-0.04em] text-[var(--color-trust)] lg:text-[36px]">
                  {section.title}
                </h2>

                <div className="type-paragraph-body mt-5 space-y-4 text-[rgba(36,68,62,0.8)]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {"listItems" in section && section.listItems ? (
                  <ul className="mt-5 space-y-3 border-l border-[rgba(160,128,93,0.32)] pl-5 text-[15px] leading-[1.75] text-[rgba(36,68,62,0.82)]">
                    {section.listItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-[860px] border-t border-[rgba(36,68,62,0.12)] pt-6">
            <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-humanity)]">
              {content.lastUpdatedLabel}
            </p>
            <p className="mt-3 text-[16px] leading-[1.65] text-[rgba(36,68,62,0.82)]">
              {content.lastUpdatedText}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
