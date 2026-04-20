"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const placeholders = {
  companyName: "[NOME DA EMPRESA]",
  contactEmail: "[EMAIL DE CONTATO]",
  websiteUrl: "[URL DO SITE]",
  supportChannel: "[CANAL DE ATENDIMENTO]",
} as const;

const quickFacts = [
  { label: "Controlador dos dados", value: placeholders.companyName },
  { label: "Canal para direitos do titular", value: placeholders.contactEmail },
  { label: "Site de referência", value: placeholders.websiteUrl },
  { label: "Atendimento", value: placeholders.supportChannel },
] as const;

const policySections = [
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
    id: "finalidades",
    title: "4. Finalidades do tratamento",
    paragraphs: [
      "Tratamos dados pessoais para finalidades legítimas e específicas, como responder solicitações, prestar atendimento, aprimorar segurança e cumprir obrigações legais.",
    ],
  },
  {
    id: "direitos",
    title: "5. Direitos do titular",
    paragraphs: [
      "Nos termos da LGPD, você pode solicitar, quando cabível, confirmação da existência de tratamento, acesso, correção, anonimização, bloqueio, eliminação, portabilidade e informações sobre compartilhamento.",
    ],
  },
  {
    id: "alteracoes",
    title: "6. Alterações desta política",
    paragraphs: [
      "Esta política pode ser atualizada para refletir melhorias de processo, mudanças legais ou evoluções operacionais.",
      "A versão vigente estará sempre disponível nesta página, com a indicação da data da última atualização.",
    ],
  },
] as const;

const lastUpdated = "15 de abril de 2026";

export default function PrivacyPolicyPageContent() {
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--color-trust)]">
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
            <p className="type-section-body mt-6 max-w-[760px] text-[rgba(247,244,239,0.82)]">
              Esta política descreve, de forma clara e objetiva, como tratamos dados
              pessoais em nosso site e nos canais de contato vinculados a ele.
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden border border-[rgba(247,244,239,0.14)] bg-[rgba(247,244,239,0.1)] sm:grid-cols-2 lg:grid-cols-4">
            {quickFacts.map((item) => (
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
            <h2 className="type-card-title text-[var(--color-trust)]">Índice da política</h2>
            <ul className="mt-5 grid gap-3 text-[15px] leading-[1.65] text-[rgba(36,68,62,0.8)] md:grid-cols-2">
              {policySections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="transition-opacity duration-200 hover:opacity-80">
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[rgba(36,68,62,0.12)] bg-[rgba(255,255,255,0.62)] px-6 py-7">
            <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[var(--color-humanity)]">
              Canal de contato
            </p>
            <p className="mt-4 text-[16px] leading-[1.7] text-[rgba(36,68,62,0.78)]">
              Para dúvidas sobre dados pessoais ou para exercer seus direitos de titular, utilize:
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
              Data da última atualização
            </p>
            <p className="mt-3 text-[16px] leading-[1.65] text-[rgba(36,68,62,0.82)]">
              Esta política foi atualizada em {lastUpdated}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
