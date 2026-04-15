"use client";

import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  getSectionDefinitionsForPage,
  type StyleSectionLayoutConfig,
  type StyleSectionVariant,
} from "@/app/home-layout/config";
import { useHomeLayout } from "@/app/home-layout/context";
import ConfigurableSection from "./configurable-section";
import SectionDivider from "./section-divider";

const placeholders = {
  companyName: "[NOME DA EMPRESA]",
  contactEmail: "[EMAIL DE CONTATO]",
  websiteUrl: "[URL DO SITE]",
  supportChannel: "[CANAL DE ATENDIMENTO]",
} as const;

const quickFacts = [
  {
    label: "Controlador dos dados",
    value: placeholders.companyName,
  },
  {
    label: "Canal para direitos do titular",
    value: placeholders.contactEmail,
  },
  {
    label: "Site de referência",
    value: placeholders.websiteUrl,
  },
  {
    label: "Atendimento",
    value: placeholders.supportChannel,
  },
] as const;

type PrivacyPolicySection = {
  id: string;
  title: string;
  paragraphs: readonly string[];
  listItems?: readonly string[];
};

const policySections: readonly PrivacyPolicySection[] = [
  {
    id: "introducao",
    title: "1. Introdução",
    paragraphs: [
      "Esta Política de Privacidade explica como tratamos dados pessoais de quem acessa e utiliza este site, inclusive em contatos feitos por formulários e canais digitais.",
      "Nosso compromisso é conduzir esse tratamento com transparência, finalidade definida e respeito aos direitos previstos na Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018).",
    ],
  },
  {
    id: "controlador",
    title: "2. Quem somos e quem é o controlador",
    paragraphs: [
      `O controlador dos dados pessoais tratados neste site é ${placeholders.companyName}.`,
      "Para assuntos relacionados a dados pessoais, solicitações de titulares ou dúvidas sobre esta política, utilize o canal:",
    ],
    listItems: [
      `E-mail: ${placeholders.contactEmail}`,
      `Site: ${placeholders.websiteUrl}`,
      `Atendimento: ${placeholders.supportChannel}`,
    ],
  },
  {
    id: "dados-coletados",
    title: "3. Quais dados coletamos",
    paragraphs: [
      "Podemos tratar dados fornecidos diretamente por você e dados coletados de forma automática durante a navegação.",
    ],
    listItems: [
      "Dados informados em formulários: nome, e-mail, telefone e conteúdo de mensagens enviadas.",
      "Dados de navegação: endereço IP, tipo de dispositivo, navegador, páginas acessadas, data e hora de acesso e dados técnicos semelhantes.",
      "Dados de cookies e tecnologias correlatas quando necessários para funcionamento, medição de desempenho e melhoria da experiência.",
    ],
  },
  {
    id: "coleta",
    title: "4. Como os dados são coletados",
    paragraphs: [
      "A coleta pode ocorrer pelos seguintes meios:",
    ],
    listItems: [
      "Formulários de contato e atendimento disponíveis no site.",
      "Interações de navegação e recursos técnicos do navegador.",
      "Ferramentas de suporte operacional, hospedagem e mensuração de uso, quando aplicáveis.",
    ],
  },
  {
    id: "finalidades",
    title: "5. Finalidades do tratamento",
    paragraphs: [
      "Tratamos dados pessoais para finalidades legítimas e específicas, como:",
    ],
    listItems: [
      "Responder solicitações, mensagens e pedidos de contato.",
      "Prestar atendimento e continuidade de relacionamento profissional.",
      "Enviar comunicações relacionadas ao serviço solicitado ou ao seu acompanhamento.",
      "Aprimorar desempenho, segurança e experiência de navegação no site.",
      "Cumprir obrigações legais, regulatórias ou determinações de autoridades competentes.",
      "Resguardar direitos, prevenir fraudes e reduzir riscos operacionais quando necessário.",
    ],
  },
  {
    id: "base-legal",
    title: "6. Base legal",
    paragraphs: [
      "O tratamento pode ocorrer com base em diferentes fundamentos legais previstos na LGPD, conforme cada situação concreta.",
      "Entre eles estão consentimento, execução de contrato ou de procedimentos preliminares, cumprimento de obrigação legal/regulatória e legítimo interesse, sempre com avaliação de necessidade e proporcionalidade.",
    ],
  },
  {
    id: "compartilhamento",
    title: "7. Compartilhamento de dados",
    paragraphs: [
      "Podemos compartilhar dados pessoais apenas quando necessário para viabilizar as finalidades descritas nesta política.",
      "Esse compartilhamento pode envolver operadores e fornecedores que apoiam a operação do site e do atendimento, como infraestrutura de hospedagem, ferramentas de e-mail, CRM, analytics e suporte técnico.",
      "Também poderá ocorrer compartilhamento com autoridades e órgãos competentes em caso de obrigação legal, regulatória ou ordem válida.",
    ],
  },
  {
    id: "retencao",
    title: "8. Armazenamento e retenção",
    paragraphs: [
      "Os dados pessoais são armazenados pelo tempo necessário para cumprir as finalidades informadas nesta política.",
      "O período de retenção pode considerar obrigações legais, exigências regulatórias, exercício regular de direitos e prevenção de litígios.",
    ],
  },
  {
    id: "seguranca",
    title: "9. Segurança da informação",
    paragraphs: [
      "Adotamos medidas técnicas e administrativas razoáveis para proteger os dados pessoais contra acessos não autorizados, uso indevido, alteração, perda ou destruição.",
      "Mesmo com boas práticas de segurança, nenhum ambiente digital é totalmente livre de riscos. Por isso, mantemos rotinas de prevenção e monitoramento compatíveis com a natureza das operações.",
    ],
  },
  {
    id: "cookies",
    title: "10. Cookies e tecnologias semelhantes",
    paragraphs: [
      "Este site pode utilizar cookies para funcionamento essencial, análise de uso e melhoria da experiência de navegação.",
      "Sempre que aplicável, os cookies são utilizados de forma proporcional e alinhada às finalidades desta política. Você pode gerenciar parte dessas preferências no próprio navegador.",
    ],
  },
  {
    id: "direitos",
    title: "11. Direitos do titular",
    paragraphs: [
      "Nos termos da LGPD, você pode solicitar, quando cabível:",
    ],
    listItems: [
      "Confirmação da existência de tratamento e acesso aos dados.",
      "Correção de dados incompletos, inexatos ou desatualizados.",
      "Anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade.",
      "Portabilidade e informações sobre compartilhamento, observados segredos comercial e industrial.",
      "Revogação do consentimento e informação sobre suas consequências, quando essa for a base legal aplicável.",
      "Revisão de decisões tomadas unicamente com base em tratamento automatizado, quando aplicável.",
    ],
  },
  {
    id: "exercicio-direitos",
    title: "12. Como exercer seus direitos",
    paragraphs: [
      `Para exercer seus direitos como titular ou solicitar esclarecimentos sobre tratamento de dados pessoais, entre em contato por ${placeholders.contactEmail}.`,
      `Também é possível solicitar atendimento por ${placeholders.supportChannel}. Para sua segurança, poderemos solicitar informações adicionais para confirmar identidade e legitimidade do pedido.`,
    ],
  },
  {
    id: "transferencia-internacional",
    title: "13. Transferência internacional de dados",
    paragraphs: [
      "Alguns provedores de tecnologia utilizados na operação do site podem processar dados em servidores localizados fora do Brasil.",
      "Quando isso ocorrer, adotaremos salvaguardas contratuais e medidas adequadas para manter o nível de proteção de dados pessoais exigido pela legislação aplicável.",
    ],
  },
  {
    id: "alteracoes",
    title: "14. Alterações desta política",
    paragraphs: [
      "Esta política pode ser atualizada para refletir melhorias de processo, mudanças legais ou evoluções operacionais.",
      "A versão vigente estará sempre disponível nesta página, com a indicação da data da última atualização.",
    ],
  },
];

const lastUpdated = "15 de abril de 2026";

type PrivacyPolicyVariant = "default" | "business" | "v1" | "v2" | "v3";

function normalizePrivacyPolicyVariant(variant: StyleSectionVariant): PrivacyPolicyVariant {
  if (variant === "business" || variant === "v1" || variant === "v2" || variant === "v3") {
    return variant;
  }

  return "default";
}

const privacySectionDefinitionByKey = new Map(
  getSectionDefinitionsForPage("privacyPolicy").map((sectionDefinition) => [
    sectionDefinition.key,
    sectionDefinition,
  ]),
);

function PrivacyPolicyDefaultLayout({
  backgroundStyle = "none",
}: Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
}>) {
  const isFillBackground = backgroundStyle === "fill";
  const isFocusBackground = backgroundStyle === "foco";
  const introSectionClassName = isFillBackground
    ? "relative overflow-hidden bg-[var(--color-trust)]"
    : "relative overflow-hidden bg-[var(--color-trust)]";
  const introBodyClassName = isFillBackground
    ? "type-section-body mt-6 max-w-[760px] text-[rgba(247,244,239,0.82)]"
    : "type-section-body mt-6 max-w-[760px] text-[rgba(247,244,239,0.82)]";
  const indexPanelClassName = isFillBackground
    ? "border border-[rgba(247,244,239,0.14)] bg-[rgba(247,244,239,0.04)] px-6 py-7"
    : "card-surface-warm px-6 py-7 lg:px-8";
  const sidePanelClassName = isFillBackground
    ? "border border-[rgba(247,244,239,0.14)] bg-[rgba(247,244,239,0.04)] px-6 py-7"
    : "border border-[rgba(36,68,62,0.12)] bg-[rgba(255,255,255,0.62)] px-6 py-7";
  const sectionCardClassName = isFillBackground
    ? "border border-[rgba(247,244,239,0.12)] bg-[rgba(247,244,239,0.03)] px-6 py-8 lg:px-8"
    : "border border-[rgba(36,68,62,0.08)] bg-[#f9f5ee] px-6 py-8 lg:px-8";
  const sectionTitleClassName = isFillBackground
    ? "text-[32px] leading-[1.02] tracking-[-0.04em] text-[var(--color-transparency)] lg:text-[36px]"
    : "text-[32px] leading-[1.02] tracking-[-0.04em] text-[var(--color-trust)] lg:text-[36px]";
  const paragraphClassName = isFillBackground
    ? "type-paragraph-body mt-5 space-y-4 text-[rgba(247,244,239,0.82)]"
    : "type-paragraph-body mt-5 space-y-4 text-[rgba(36,68,62,0.8)]";
  const listClassName = isFillBackground
    ? "mt-5 space-y-3 border-l border-[rgba(203,170,139,0.42)] pl-5 text-[15px] leading-[1.75] text-[rgba(247,244,239,0.8)]"
    : "mt-5 space-y-3 border-l border-[rgba(160,128,93,0.32)] pl-5 text-[15px] leading-[1.75] text-[rgba(36,68,62,0.82)]";
  const dateTitleClassName = isFillBackground
    ? "text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-humanity)]"
    : "text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-humanity)]";
  const dateBodyClassName = isFillBackground
    ? "mt-3 text-[16px] leading-[1.65] text-[rgba(247,244,239,0.82)]"
    : "mt-3 text-[16px] leading-[1.65] text-[rgba(36,68,62,0.82)]";
  const rootClassName = isFillBackground
    ? "bg-[var(--color-trust)] text-[var(--color-transparency)]"
    : undefined;

  return (
    <ConfigurableSection
      configSection="privacy-main"
      configLabel="Privacidade principal"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className={rootClassName}
    >
      <section className={introSectionClassName}>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top_left,rgba(247,244,239,0.08),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.03),transparent_42%)]" />
        <div className="mx-auto w-full max-w-[1280px] px-6 py-18 lg:px-10 lg:py-22">
          <div className="max-w-[860px]">
            <div className="section-kicker-inline">
              <p className="section-kicker-inline-label text-[var(--color-humanity)]">
                Transparência e proteção de dados
              </p>
            </div>
            <h1 className="type-section-title mt-6 text-[var(--color-transparency)]">
              Política de Privacidade
            </h1>
            <p className={introBodyClassName}>
              Esta política descreve, de forma clara e objetiva, como tratamos
              dados pessoais em nosso site e nos canais de contato vinculados a
              ele.
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden border border-[rgba(247,244,239,0.14)] bg-[rgba(247,244,239,0.1)] sm:grid-cols-2 lg:grid-cols-4">
            {quickFacts.map((item) => (
              <article
                key={item.label}
                className="bg-[rgba(12,30,28,0.36)] px-5 py-6"
              >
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

      <div
        className={
          isFocusBackground
            ? "privacy-focus-shell mx-auto w-full max-w-[1320px] bg-[var(--color-background)]"
            : ""
        }
      >
        <section className="py-16 lg:py-20">
          <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10 lg:px-10">
            <div className={indexPanelClassName}>
              <h2 className="type-card-title text-[var(--color-trust)]">
                Índice da política
              </h2>
              <ul className="mt-5 grid gap-3 text-[15px] leading-[1.65] text-[rgba(36,68,62,0.8)] md:grid-cols-2">
                {policySections.map((section) => (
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

            <div className={sidePanelClassName}>
              <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-humanity)]">
                Canal de contato
              </p>
              <p className="mt-4 text-[16px] leading-[1.7] text-[rgba(36,68,62,0.78)]">
                Para dúvidas sobre dados pessoais ou para exercer seus direitos
                de titular, utilize:
              </p>
              <p className="mt-5 text-[15px] font-medium leading-[1.6] text-[var(--color-trust)]">
                {placeholders.contactEmail}
              </p>
              <p className="mt-2 text-[15px] font-medium leading-[1.6] text-[var(--color-trust)]">
                {placeholders.supportChannel}
              </p>
              <Link
                href="/contato"
                className="action-base type-action-label action-text-dark group mt-6 justify-start"
              >
                Ir para página de contato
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
              {policySections.map((section) => (
                <article id={section.id} key={section.id} className={sectionCardClassName}>
                  <h2 className={sectionTitleClassName}>
                    {section.title}
                  </h2>

                  <div className={paragraphClassName}>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {section.listItems ? (
                    <ul className={listClassName}>
                      {section.listItems.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>

            <div className="mx-auto mt-10 max-w-[860px] border-t border-[rgba(36,68,62,0.12)] pt-6">
              <p className={dateTitleClassName}>
                15. Data da última atualização
              </p>
              <p className={dateBodyClassName}>
                Esta política foi atualizada em {lastUpdated}.
              </p>
            </div>
          </div>
        </section>
      </div>
    </ConfigurableSection>
  );
}

function PrivacyPolicyColumnLayout({
  backgroundStyle = "none",
}: Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
}>) {
  const isFillBackground = backgroundStyle === "fill";
  const isFocusBackground = backgroundStyle === "foco";

  const content = (
    <>
      <section
        className={`relative border-b ${
          isFillBackground
            ? "border-[rgba(247,244,239,0.14)] bg-[var(--color-trust)]"
            : "border-[rgba(36,68,62,0.12)] bg-[var(--color-background)]"
        }`}
      >
        <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-6 py-16 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-10 lg:py-20">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-humanity)]">
              Privacidade e transparência
            </p>
            <h1
              className={`mt-5 max-w-[900px] text-[46px] leading-[0.94] tracking-[-0.04em] lg:text-[60px] ${
                isFillBackground ? "text-[var(--color-transparency)]" : "text-[var(--color-trust)]"
              }`}
            >
              Política de Privacidade
            </h1>
            <p
              className={`mt-6 max-w-[840px] text-[17px] leading-[1.8] ${
                isFillBackground ? "text-[rgba(247,244,239,0.8)]" : "text-[rgba(36,68,62,0.8)]"
              }`}
            >
              As diretrizes abaixo detalham como coletamos, utilizamos,
              armazenamos e protegemos dados pessoais ao longo da navegação e
              dos canais de contato deste site.
            </p>
          </div>

          <div
            className={`border px-6 py-7 ${
              isFillBackground
                ? "border-[rgba(247,244,239,0.14)] bg-[rgba(247,244,239,0.04)]"
                : "border-[rgba(36,68,62,0.12)] bg-[rgba(255,255,255,0.62)]"
            }`}
          >
            <p className="text-[12px] uppercase tracking-[0.24em] text-[var(--color-humanity)]">
              Informações rápidas
            </p>
            <div className="mt-5 space-y-4">
              {quickFacts.map((item) => (
                <div key={item.label}>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                    {item.label}
                  </p>
                  <p
                    className={`mt-1 text-[15px] leading-[1.65] ${
                      isFillBackground ? "text-[rgba(247,244,239,0.86)]" : "text-[var(--color-trust)]"
                    }`}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-18">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-2">
            {policySections.map((section) => (
              <article
                id={section.id}
                key={section.id}
                className={`border p-6 lg:p-7 ${
                  isFillBackground
                    ? "border-[rgba(247,244,239,0.12)] bg-[rgba(247,244,239,0.03)]"
                    : "border-[rgba(36,68,62,0.1)] bg-[#f9f5ee]"
                }`}
              >
                <h2
                  className={`text-[30px] leading-[1.02] tracking-[-0.03em] lg:text-[34px] ${
                    isFillBackground ? "text-[var(--color-transparency)]" : "text-[var(--color-trust)]"
                  }`}
                >
                  {section.title}
                </h2>
                <div
                  className={`mt-5 space-y-4 text-[15px] leading-[1.78] ${
                    isFillBackground ? "text-[rgba(247,244,239,0.8)]" : "text-[rgba(36,68,62,0.8)]"
                  }`}
                >
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.listItems ? (
                  <ul
                    className={`mt-5 space-y-2 pl-5 text-[15px] leading-[1.7] ${
                      isFillBackground
                        ? "list-disc text-[rgba(247,244,239,0.8)]"
                        : "list-disc text-[rgba(36,68,62,0.82)]"
                    }`}
                  >
                    {section.listItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  return (
    <ConfigurableSection
      configSection="privacy-main"
      configLabel="Privacidade principal"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className={isFillBackground ? "bg-[var(--color-trust)]" : undefined}
    >
      {isFocusBackground ? (
        <div className="privacy-focus-shell mx-auto w-full max-w-[1320px] bg-[var(--color-background)]">
          {content}
        </div>
      ) : (
        content
      )}
    </ConfigurableSection>
  );
}

function PrivacyPolicyBusinessLayout({
  backgroundStyle = "none",
}: Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
}>) {
  const isFillBackground = backgroundStyle === "fill";
  const isFocusBackground = backgroundStyle === "foco";
  const rootClassName = isFillBackground
    ? "bg-[var(--color-trust)] text-[var(--color-transparency)]"
    : "text-[var(--color-trust)]";

  const businessContent = (
    <>
      <section
        className={`relative border-b ${
          isFillBackground
            ? "border-[rgba(247,244,239,0.14)]"
            : "border-[rgba(36,68,62,0.12)]"
        }`}
      >
        {isFillBackground ? (
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(247,244,239,0.08),transparent_34%)]" />
        ) : null}
        <div className="mx-auto w-full max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-humanity)]">
            Termos e privacidade
          </p>
          <h1
            className={`mt-5 max-w-[960px] text-[46px] leading-[0.94] tracking-[-0.04em] lg:text-[60px] ${
              isFillBackground ? "text-[var(--color-transparency)]" : "text-[var(--color-trust)]"
            }`}
          >
            Política de privacidade e tratamento de dados
          </h1>
          <p
            className={`mt-6 max-w-[900px] text-[17px] leading-[1.78] ${
              isFillBackground ? "text-[rgba(247,244,239,0.78)]" : "text-[rgba(36,68,62,0.82)]"
            }`}
          >
            Este documento descreve, de forma direta e transparente, como dados
            pessoais são coletados e utilizados em {placeholders.websiteUrl},
            incluindo interações de formulários, comunicações de atendimento e
            uso técnico do site.
          </p>
          <p
            className={`mt-4 text-[12px] uppercase tracking-[0.16em] ${
              isFillBackground ? "text-[rgba(247,244,239,0.56)]" : "text-[rgba(36,68,62,0.62)]"
            }`}
          >
            Última atualização: {lastUpdated}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-18">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-[1040px] space-y-10">
            {policySections.map((section) => (
              <article
                id={section.id}
                key={section.id}
                className={`pb-10 last:border-b-0 last:pb-0 ${
                  isFillBackground
                    ? "border-b border-[rgba(247,244,239,0.1)]"
                    : "border-b border-[rgba(36,68,62,0.1)]"
                }`}
              >
                <h2
                  className={`text-[34px] leading-[1.02] tracking-[-0.03em] lg:text-[40px] ${
                    isFillBackground ? "text-[var(--color-transparency)]" : "text-[var(--color-trust)]"
                  }`}
                >
                  {section.title}
                </h2>

                <div
                  className={`mt-5 space-y-4 text-[16px] leading-[1.9] ${
                    isFillBackground ? "text-[rgba(247,244,239,0.8)]" : "text-[rgba(36,68,62,0.82)]"
                  }`}
                >
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.listItems ? (
                  <ul
                    className={`mt-6 space-y-3 text-[15px] leading-[1.9] ${
                      isFillBackground
                        ? "text-[rgba(247,244,239,0.76)]"
                        : "text-[rgba(36,68,62,0.82)]"
                    }`}
                  >
                    {section.listItems.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>

          <div
            className={`mt-14 border px-6 py-6 lg:px-7 ${
              isFillBackground
                ? "border-[rgba(247,244,239,0.12)] bg-[rgba(247,244,239,0.04)]"
                : "border-[rgba(36,68,62,0.12)] bg-[rgba(255,255,255,0.62)]"
            }`}
          >
            <p className="text-[12px] uppercase tracking-[0.22em] text-[var(--color-humanity)]">
              Canal para direitos do titular
            </p>
            <p
              className={`mt-4 text-[16px] leading-[1.75] ${
                isFillBackground ? "text-[rgba(247,244,239,0.82)]" : "text-[rgba(36,68,62,0.82)]"
              }`}
            >
              Solicitações relacionadas a dados pessoais podem ser enviadas para{" "}
              <span
                className={`font-medium ${
                  isFillBackground ? "text-[var(--color-transparency)]" : "text-[var(--color-trust)]"
                }`}
              >
                {placeholders.contactEmail}
              </span>{" "}
              ou pelo canal{" "}
              <span
                className={`font-medium ${
                  isFillBackground ? "text-[var(--color-transparency)]" : "text-[var(--color-trust)]"
                }`}
              >
                {placeholders.supportChannel}
              </span>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );

  return (
    <ConfigurableSection
      configSection="privacy-main"
      configLabel="Privacidade principal"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className={rootClassName}
    >
      {isFocusBackground ? (
        <div className="privacy-focus-shell mx-auto w-full max-w-[1320px] bg-[var(--color-background)]">
          {businessContent}
        </div>
      ) : (
        businessContent
      )}
    </ConfigurableSection>
  );
}

function PrivacyPolicyInstitutionalLayout({
  backgroundStyle = "none",
}: Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
}>) {
  const isFillBackground = backgroundStyle === "fill";
  const isFocusBackground = backgroundStyle === "foco";

  const content = (
    <>
      <section
        className={`relative border-b ${
          isFillBackground
            ? "border-[rgba(247,244,239,0.14)] bg-[var(--color-trust)]"
            : "border-[rgba(36,68,62,0.12)] bg-[var(--color-trust)]"
        }`}
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-humanity)]">
            Governança de dados
          </p>
          <h1 className="mt-5 max-w-[900px] text-[46px] leading-[0.94] tracking-[-0.04em] text-[var(--color-transparency)] lg:text-[58px]">
            Política de Privacidade e proteção de dados pessoais
          </h1>
          <p className="mt-6 max-w-[860px] text-[17px] leading-[1.8] text-[rgba(247,244,239,0.82)]">
            Documento institucional com diretrizes de coleta, uso,
            compartilhamento e retenção de dados pessoais em conformidade com a
            LGPD e com os fluxos operacionais adotados no site.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-18">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
            <aside
              className={`h-fit border px-5 py-6 ${
                isFillBackground
                  ? "border-[rgba(247,244,239,0.14)] bg-[rgba(247,244,239,0.04)]"
                  : "border-[rgba(36,68,62,0.12)] bg-[rgba(255,255,255,0.62)]"
              }`}
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-humanity)]">
                Índice
              </p>
              <ul className="mt-4 space-y-3 text-[14px] leading-[1.6]">
                {policySections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={`transition-opacity duration-200 hover:opacity-80 ${
                        isFillBackground
                          ? "text-[rgba(247,244,239,0.85)]"
                          : "text-[rgba(36,68,62,0.82)]"
                      }`}
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="space-y-5">
              {policySections.map((section) => (
                <article
                  id={section.id}
                  key={section.id}
                  className={`border px-6 py-7 lg:px-7 ${
                    isFillBackground
                      ? "border-[rgba(247,244,239,0.12)] bg-[rgba(247,244,239,0.03)]"
                      : "border-[rgba(36,68,62,0.08)] bg-[#f9f5ee]"
                  }`}
                >
                  <h2
                    className={`text-[31px] leading-[1.02] tracking-[-0.03em] lg:text-[36px] ${
                      isFillBackground ? "text-[var(--color-transparency)]" : "text-[var(--color-trust)]"
                    }`}
                  >
                    {section.title}
                  </h2>
                  <div
                    className={`mt-5 space-y-4 text-[16px] leading-[1.82] ${
                      isFillBackground ? "text-[rgba(247,244,239,0.82)]" : "text-[rgba(36,68,62,0.82)]"
                    }`}
                  >
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.listItems ? (
                    <ul
                      className={`mt-5 space-y-2 border-l pl-5 text-[15px] leading-[1.75] ${
                        isFillBackground
                          ? "border-[rgba(203,170,139,0.42)] text-[rgba(247,244,239,0.8)]"
                          : "border-[rgba(160,128,93,0.32)] text-[rgba(36,68,62,0.82)]"
                      }`}
                    >
                      {section.listItems.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );

  return (
    <ConfigurableSection
      configSection="privacy-main"
      configLabel="Privacidade principal"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className={
        isFillBackground ? "bg-[var(--color-trust)] text-[var(--color-transparency)]" : undefined
      }
    >
      {isFocusBackground ? (
        <div className="privacy-focus-shell mx-auto w-full max-w-[1320px] bg-[var(--color-background)]">
          {content}
        </div>
      ) : (
        content
      )}
    </ConfigurableSection>
  );
}

function PrivacyPolicyGuideLayout({
  backgroundStyle = "none",
}: Readonly<{
  backgroundStyle?: StyleSectionLayoutConfig["backgroundStyle"];
}>) {
  const isFillBackground = backgroundStyle === "fill";
  const isFocusBackground = backgroundStyle === "foco";

  const content = (
    <>
      <section
        className={`relative border-b ${
          isFillBackground
            ? "border-[rgba(247,244,239,0.14)] bg-[var(--color-trust)]"
            : "border-[rgba(36,68,62,0.12)] bg-[var(--color-background)]"
        }`}
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <p className="text-[12px] uppercase tracking-[0.24em] text-[var(--color-humanity)]">
            Guia de privacidade
          </p>
          <h1
            className={`mt-5 max-w-[900px] text-[48px] leading-[0.94] tracking-[-0.04em] lg:text-[62px] ${
              isFillBackground ? "text-[var(--color-transparency)]" : "text-[var(--color-trust)]"
            }`}
          >
            Política de Privacidade
          </h1>
          <p
            className={`mt-6 max-w-[860px] text-[17px] leading-[1.8] ${
              isFillBackground ? "text-[rgba(247,244,239,0.8)]" : "text-[rgba(36,68,62,0.8)]"
            }`}
          >
            Este guia organiza os principais pontos de tratamento de dados em
            uma leitura sequencial para facilitar consulta rápida e referência.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-18">
        <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-10">
          <div className="space-y-4">
            {policySections.map((section, index) => (
              <article
                id={section.id}
                key={section.id}
                className={`border px-6 py-7 lg:px-7 ${
                  isFillBackground
                    ? "border-[rgba(247,244,239,0.12)] bg-[rgba(247,244,239,0.03)]"
                    : "border-[rgba(36,68,62,0.09)] bg-[#f9f5ee]"
                }`}
              >
                <p className="text-[12px] uppercase tracking-[0.22em] text-[var(--color-humanity)]">
                  Seção {index + 1}
                </p>
                <h2
                  className={`mt-3 text-[30px] leading-[1.04] tracking-[-0.03em] lg:text-[34px] ${
                    isFillBackground ? "text-[var(--color-transparency)]" : "text-[var(--color-trust)]"
                  }`}
                >
                  {section.title}
                </h2>
                <div
                  className={`mt-5 space-y-4 text-[15px] leading-[1.78] ${
                    isFillBackground ? "text-[rgba(247,244,239,0.82)]" : "text-[rgba(36,68,62,0.82)]"
                  }`}
                >
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.listItems ? (
                  <ul
                    className={`mt-5 space-y-2 text-[15px] leading-[1.72] ${
                      isFillBackground
                        ? "text-[rgba(247,244,239,0.8)]"
                        : "text-[rgba(36,68,62,0.82)]"
                    }`}
                  >
                    {section.listItems.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>

          <aside
            className={`h-fit border px-6 py-7 ${
              isFillBackground
                ? "border-[rgba(247,244,239,0.14)] bg-[rgba(247,244,239,0.04)]"
                : "border-[rgba(36,68,62,0.12)] bg-[rgba(255,255,255,0.62)]"
            }`}
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-humanity)]">
              Navegação rápida
            </p>
            <ul className="mt-4 space-y-2 text-[14px] leading-[1.6]">
              {policySections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className={`transition-opacity duration-200 hover:opacity-80 ${
                      isFillBackground
                        ? "text-[rgba(247,244,239,0.84)]"
                        : "text-[rgba(36,68,62,0.82)]"
                    }`}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>

            <div
              className={`mt-7 border-t pt-5 ${
                isFillBackground ? "border-[rgba(247,244,239,0.12)]" : "border-[rgba(36,68,62,0.12)]"
              }`}
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-humanity)]">
                Última atualização
              </p>
              <p
                className={`mt-3 text-[15px] leading-[1.65] ${
                  isFillBackground ? "text-[rgba(247,244,239,0.84)]" : "text-[rgba(36,68,62,0.82)]"
                }`}
              >
                {lastUpdated}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );

  return (
    <ConfigurableSection
      configSection="privacy-main"
      configLabel="Privacidade principal"
      defaultBackgroundStyle="none"
      backgroundStyle={backgroundStyle}
      className={isFillBackground ? "bg-[var(--color-trust)]" : undefined}
    >
      {isFocusBackground ? (
        <div className="privacy-focus-shell mx-auto w-full max-w-[1320px] bg-[var(--color-background)]">
          {content}
        </div>
      ) : (
        content
      )}
    </ConfigurableSection>
  );
}

function renderPrivacyVariant(
  variant: PrivacyPolicyVariant,
  backgroundStyle: StyleSectionLayoutConfig["backgroundStyle"] | undefined,
): ReactNode {
  if (variant === "business") {
    return <PrivacyPolicyBusinessLayout backgroundStyle={backgroundStyle} />;
  }

  if (variant === "v1") {
    return <PrivacyPolicyColumnLayout backgroundStyle={backgroundStyle} />;
  }

  if (variant === "v2") {
    return <PrivacyPolicyInstitutionalLayout backgroundStyle={backgroundStyle} />;
  }

  if (variant === "v3") {
    return <PrivacyPolicyGuideLayout backgroundStyle={backgroundStyle} />;
  }

  return <PrivacyPolicyDefaultLayout backgroundStyle={backgroundStyle} />;
}

export default function PrivacyPolicyPageContent() {
  const { preset } = useHomeLayout();
  const activeSections = [...preset.pages.privacyPolicy.sections]
    .sort((left, right) => left.order - right.order)
    .filter((section) => section.enabled);

  return (
    <>
      {activeSections.map((section, index) => {
        const sectionDefinition = privacySectionDefinitionByKey.get(section.key);
        const hasNextSection = index < activeSections.length - 1;
        const variant = normalizePrivacyPolicyVariant(section.variant);

        if (!sectionDefinition) {
          return null;
        }

        return (
          <Fragment key={section.key}>
            {section.key === "privacyMain"
              ? renderPrivacyVariant(variant, section.backgroundStyle)
              : null}
            {sectionDefinition.divider && section.showDivider && hasNextSection ? (
              <SectionDivider
                parentSectionKey={sectionDefinition.configKey}
                visibleByDefault={section.showDivider}
              />
            ) : null}
          </Fragment>
        );
      })}
    </>
  );
}
