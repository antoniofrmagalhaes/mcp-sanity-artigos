import PolicyPageLayout from "./policy-page-layout";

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

  return <PolicyPageLayout content={content} />;
}
