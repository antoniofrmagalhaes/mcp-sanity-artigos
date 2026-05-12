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
    { label: "Medição e marketing", value: "Ativos somente com seu consentimento." },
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
    primaryValue: "contato@nathaliavaladares.adv.br",
    secondaryValue: "Atendimento presencial e online em todo o Brasil",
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
        "Medição e desempenho: coletam dados técnicos sobre navegação para análise, desempenho e melhoria contínua.",
        "Marketing e campanhas: apoiam mensuração de campanhas, segmentação e remarketing por ferramentas como Google Tag Manager, Google Ads e Meta Pixel.",
      ],
    },
    {
      id: "ferramentas-terceiros",
      title: "3. Ferramentas de terceiros",
      paragraphs: [
        "Quando você aceita cookies não essenciais, o site pode carregar Google Tag Manager, Meta Pixel e, quando configurado, Google Ads.",
        "Essas ferramentas podem tratar dados técnicos como páginas visitadas, data e hora de acesso, identificadores online, dispositivo, navegador e eventos de navegação, conforme suas próprias políticas e configurações.",
      ],
      listItems: [
        "Google Tag Manager: gerencia scripts e tags de mensuração/campanhas.",
        "Meta Pixel: apoia medição de PageView, campanhas e remarketing em plataformas Meta.",
        "Google Ads: pode apoiar mensuração e campanhas quando houver ID configurado no ambiente.",
      ],
    },
    {
      id: "base-legal",
      title: "4. Base legal para tratamento",
      paragraphs: [
        "Cookies essenciais são tratados com base na execução adequada do serviço e no legítimo interesse de manter a segurança e a funcionalidade do ambiente digital.",
        "Cookies de medição, desempenho e marketing dependem do seu consentimento, que pode ser concedido, recusado ou alterado a qualquer momento.",
      ],
    },
    {
      id: "gestao-preferencias",
      title: "5. Como gerenciar preferências",
      paragraphs: [
        "Ao acessar o site, você pode escolher entre aceitar cookies não essenciais ou manter apenas os cookies essenciais.",
        "A escolha é registrada no cookie e no armazenamento local do navegador sob a chave nv_cookie_consent, com duração aproximada de 12 meses para o cookie.",
        "Você também pode revisar configurações no navegador para bloquear ou remover cookies já armazenados.",
      ],
    },
    {
      id: "retencao",
      title: "6. Prazo de retenção",
      paragraphs: [
        "Os prazos de retenção variam conforme a natureza do cookie e sua finalidade técnica ou analítica.",
        "Sempre que aplicável, os dados são tratados pelo período estritamente necessário para a finalidade declarada.",
      ],
    },
    {
      id: "atualizacoes",
      title: "7. Atualizações desta política",
      paragraphs: [
        "Esta política pode ser revisada para refletir mudanças técnicas, operacionais ou regulatórias.",
        "A versão vigente estará sempre disponível nesta página com indicação da data de atualização.",
      ],
    },
  ],
  lastUpdatedLabel: "Data da última atualização",
  lastUpdatedText: "Esta política foi atualizada em 11 de maio de 2026.",
};

export default function CookiePolicyPageContent() {
  const content = cookiePolicyContent;

  return <PolicyPageLayout content={content} />;
}
