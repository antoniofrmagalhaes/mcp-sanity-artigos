export type NavItem = {
  href: string;
  label: string;
};

export type ContactInfoItem = {
  label: string;
  value: string;
};

export type FeatureItem = {
  title: string;
  description: string;
};

export type ServiceItem = {
  slug: string;
  title: string;
  description: string;
  detailTitle: string;
  detailDescription: string;
  highlights: string[];
  cta: {
    label: string;
    message: string;
    href: string;
  };
};

export type TestimonialItem = {
  name: string;
  role: string;
  content: string;
};

export type FaqItem = {
  answer: string;
  question: string;
};

export type ArticlePreviewItem = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
};

export type ContentLinkItem = {
  label: string;
  href: string;
};

export type MetadataContent = {
  title: string;
  description: string;
};

export type MediaAppearanceItem = {
  category: "news" | "video";
  title: string;
  description: string;
  source: string;
  thumbnail: string;
  href: string;
  ctaLabel: string;
};

export type AboutPresenceItem = {
  alt: string;
  height: number;
  label: string;
  src: string;
  width: number;
};

export type BookingInfoItem = {
  label: string;
  value: string;
};

export type BookingFieldLabels = {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
};

export type BookingFormDefaults = {
  fullName: string;
  email: string;
  phone: string;
  preferredTime: string;
  notes: string;
};

export type PrivacyPolicyFactItem = {
  label: string;
  value: string;
};

export type PrivacyPolicySection = {
  id: string;
  title: string;
  paragraphs: string[];
  listItems?: string[];
};

export type SiteContent = {
  layout: {
    metadata: {
      title: string;
      description: string;
    };
    announcementBar: {
      phone: string;
      email: string;
    };
    header: {
      logoAlt: string;
      navItems: NavItem[];
      cta: {
        label: string;
        href: string;
      };
    };
    footer: {
      logoAlt: string;
      description: string;
      socialItems: string[];
      columns: {
        services: string[];
        explore: string[];
      };
      contactItems: ContactInfoItem[];
    };
  };
  pages: {
    home: {
      hero: {
        eyebrow: string;
        title: string;
        description: string;
        brandName: string;
        brandSubtitle: string;
        kicker: string;
        titleLines: [string, string];
        emphasizedTitle: string;
        descriptionLines: [string, string];
        primaryCta: {
          label: string;
          message: string;
          href: string;
        };
        secondaryCta: {
          label: string;
          href: string;
        };
        credentials: {
          label: string;
          value: string;
        }[];
        slideTexts: {
          context: string;
          caption: string;
        }[];
        cta: {
          label: string;
          href: string;
        };
        highlights: string[];
        media: {
          videoSrc: string;
        };
      };
      featureCards: {
        eyebrow: string;
        title: string;
        items: FeatureItem[];
        cta: {
          label: string;
          href: string;
          ariaLabelPrefix: string;
        };
      };
      profileSplit: {
        name: string;
        role: string;
        summary: string;
        paragraphs: string[];
        imageSrc: string;
        imageAlt: string;
        intro: {
          eyebrow: string;
          title: string;
          summary: string;
          extendedSummary: string;
          links: ContentLinkItem[];
        };
      };
      asymmetricServiceGrid: {
        topLeft: FeatureItem;
        topRight: {
          eyebrow: string;
          title: string;
        };
        bottomCards: ServiceItem[];
        viewAllLabel: string;
      };
      services: {
        eyebrow: string;
        title: string;
        description: string;
        detailEyebrow: string;
        detailTitlePrefix: string;
        detailFallbackLabel: string;
        ctaTitle: string;
        ctaDescription: string;
      };
      texturedMessageBand: {
        eyebrow: string;
        title: string;
        description: string;
        cta: {
          label: string;
          href: string;
        };
      };
      testimonials: {
        eyebrow: string;
        title: string;
        description: string;
        items: TestimonialItem[];
        ui: {
          expandLabel: string;
          collapseLabel: string;
          editorialBadgeLabel: string;
          accentColumnLabel: string;
          quotePanelLabel: string;
          statementBandLabel: string;
          signatureFooterLabel: string;
          eyebrowChipLabel: string;
          sideKickerLabel: string;
          framedQuoteLabel: string;
          metaCardTitle: string;
          metaCardDescription: string;
          metaCardLabel: string;
          cornerEmphasisLabel: string;
          floatingSealLabel: string;
          serviceRibbonTitle: string;
          serviceRibbonLabel: string;
          minimalArchiveTitle: string;
          minimalArchiveLabel: string;
        };
      };
      faq: {
        eyebrow: string;
        title: string;
        description: string;
        items: FaqItem[];
      };
      articlePreviewCarousel: {
        eyebrow: string;
        title: string;
        description: string;
        viewAll: {
          label: string;
          href: string;
        };
        readMoreLabel: string;
        items: ArticlePreviewItem[];
      };
      backgroundCta: {
        eyebrow: string;
        title: string;
        description: string;
        backgroundImageSrc: string;
        cta: {
          label: string;
          href: string;
        };
      };
      contact: {
        eyebrow: string;
        title: string;
        description: string;
        infoItems: ContactInfoItem[];
        form: {
          fields: {
            fullName: string;
            phone: string;
            email: string;
            subject: string;
            message: string;
          };
          placeholders: {
            fullName: string;
            phone: string;
            email: string;
            subject: string;
            message: string;
          };
          submitLabel: string;
        };
      };
    };
    about: {
      metadata: {
        title: string;
        description: string;
      };
      intro: {
        eyebrow: string;
        title: string;
        summary: string;
        extendedSummary: string;
        links: ContentLinkItem[];
      };
      book: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        purchaseLink: {
          label: string;
          href: string;
        };
        image: {
          src: string;
          alt: string;
          badgeLabel: string;
          supportingLabel: string;
        };
      };
      presence: {
        eyebrow: string;
        title: string;
        description: string;
        items: AboutPresenceItem[];
        overlayCloseLabel: string;
      };
      cta: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        primaryCta: {
          label: string;
          href: string;
        };
        secondaryCta: {
          label: string;
          href: string;
        };
      };
    };
    article: {
      dummy: {
        eyebrow: string;
        title: string;
        descriptionPrefix: string;
        backLabel: string;
        backHref: string;
      };
    };
    services: {
      metadata: MetadataContent;
      items: ServiceItem[];
      structuredApproach: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        steps: Array<{
          eyebrow: string;
          title: string;
          description: string;
        }>;
      };
      cta: {
        eyebrow: string;
        title: string;
        description: string;
        buttonLabel: string;
        href: string;
      };
    };
    consultationBooking: {
      metadata: MetadataContent;
      eyebrow: string;
      title: string;
      description: string;
      infoItems: BookingInfoItem[];
      timeSlots: string[];
      form: {
        fields: BookingFieldLabels;
        placeholders: BookingFieldLabels;
        summaryTitle: string;
        summaryPrefix: string;
        summaryFallback: string;
        submitLabel: string;
        submittingLabel: string;
        defaultValues: BookingFormDefaults;
      };
    };
    privacyPolicy: {
      metadata: MetadataContent;
      hero: {
        eyebrow: string;
        title: string;
        description: string;
      };
      facts: PrivacyPolicyFactItem[];
      indexTitle: string;
      contactCard: {
        eyebrow: string;
        description: string;
        primaryValue: string;
        secondaryValue: string;
        ctaLabel: string;
        ctaHref: string;
      };
      sections: PrivacyPolicySection[];
      lastUpdatedLabel: string;
      lastUpdatedText: string;
    };
    termsOfUse: {
      metadata: MetadataContent;
      hero: {
        eyebrow: string;
        title: string;
        description: string;
      };
      facts: PrivacyPolicyFactItem[];
      indexTitle: string;
      contactCard: {
        eyebrow: string;
        description: string;
        primaryValue: string;
        secondaryValue: string;
        ctaLabel: string;
        ctaHref: string;
      };
      sections: PrivacyPolicySection[];
      lastUpdatedLabel: string;
      lastUpdatedText: string;
    };
    mediaAppearances: {
      eyebrow: string;
      title: string;
      description: string;
      listTitle: string;
      items: MediaAppearanceItem[];
    };
  };
};

const officePhone = "+55 31 97224-1802";

function buildWhatsAppHref(phone: string, message: string) {
  const sanitizedPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
}

const serviceItems: ServiceItem[] = [
  {
    slug: "conducao-de-conflitos-familiares",
    title: "Condução de conflitos familiares",
    description:
      "Atuação técnica e sensível para enfrentar disputas familiares com firmeza e responsabilidade.",
    detailTitle: "Estratégia jurídica para conflitos que exigem direção segura",
    detailDescription:
      "Atuação voltada à organização do caso, definição da melhor via de solução e condução firme de disputas familiares sem perder a clareza na comunicação. O foco está em reduzir desgaste desnecessário, preservar direitos e sustentar decisões juridicamente consistentes.",
    highlights: [
      "Análise inicial do conflito e do contexto familiar para definir a estratégia adequada.",
      "Condução de negociações, acordos ou medidas judiciais com comunicação objetiva.",
      "Atuação em situações delicadas envolvendo dissolução, guarda, convivência e alimentos.",
    ],
    cta: {
      label: "Solicitar orientação sobre este serviço",
      message: "Olá, gostaria de solicitar orientação sobre condução de conflitos familiares.",
      href: buildWhatsAppHref(
        officePhone,
        "Olá, gostaria de solicitar orientação sobre condução de conflitos familiares.",
      ),
    },
  },
  {
    slug: "planejamento-sucessorio",
    title: "Planejamento sucessório",
    description:
      "Estruturamos medidas preventivas para organizar patrimônio e sucessão com mais clareza.",
    detailTitle: "Organização patrimonial para proteger vontades e reduzir conflitos",
    detailDescription:
      "Planejamento sucessório pensado para famílias que desejam previsibilidade, proteção patrimonial e decisões alinhadas ao futuro. O trabalho envolve avaliação do cenário atual, escolha dos instrumentos jurídicos adequados e construção de uma estratégia compreensível para todos os envolvidos.",
    highlights: [
      "Mapeamento de riscos e oportunidades na sucessão patrimonial da família.",
      "Definição de instrumentos compatíveis com os objetivos, bens e dinâmica familiar.",
      "Estruturação preventiva para evitar litígios e facilitar a transição patrimonial.",
    ],
    cta: {
      label: "Conversar sobre planejamento sucessório",
      message: "Olá, gostaria de conversar sobre planejamento sucessório.",
      href: buildWhatsAppHref(
        officePhone,
        "Olá, gostaria de conversar sobre planejamento sucessório.",
      ),
    },
  },
  {
    slug: "acompanhamento-integral",
    title: "Acompanhamento integral",
    description:
      "Do diagnóstico inicial à execução das medidas necessárias, o atendimento acompanha cada etapa com consistência.",
    detailTitle: "Presença contínua do início ao desdobramento das medidas necessárias",
    detailDescription:
      "Atendimento próximo para quem precisa de acompanhamento consistente ao longo de todo o caso. A proposta é oferecer continuidade: diagnóstico, priorização de medidas, esclarecimento das etapas e condução coordenada das decisões que surgem durante o processo.",
    highlights: [
      "Leitura completa do cenário para definir prioridades jurídicas e práticas.",
      "Acompanhamento das etapas com alinhamento constante sobre riscos e próximos passos.",
      "Atuação integrada para dar continuidade ao caso com previsibilidade e organização.",
    ],
    cta: {
      label: "Falar sobre acompanhamento integral",
      message: "Olá, gostaria de falar sobre acompanhamento integral.",
      href: buildWhatsAppHref(officePhone, "Olá, gostaria de falar sobre acompanhamento integral."),
    },
  },
];

const servicesPageItems: ServiceItem[] = [
  {
    slug: "direito-de-familia-e-resolucao-de-conflito",
    title: "Direito de Família e Resolução de Conflito",
    description:
      "Atuação técnica e sensível em disputas familiares. Clique e conheça nossas frentes de atuação.",
    detailTitle: "Frentes de atuação em Direito de Família",
    detailDescription:
      "Atuação técnica e sensível em disputas familiares, com análise individualizada para definir o caminho jurídico adequado em cada cenário.",
    highlights: [
      "Adoção: habilitação, destituição do poder familiar e condução do processo judicial de adoção.",
      "Alienação Parental: preservação do direito à convivência familiar saudável e intervenção em casos de manipulação ou afastamento injustificado de um dos genitores.",
      "Alteração de Regime de Bens: consultoria para mudança de regras patrimoniais durante o casamento ou união estável.",
      "Atuação Extrajudicial em Cartórios: pacto antenupcial, contrato de namoro, contrato de convivência e reconhecimento de socioafetividade.",
      "Autorização de Viagem Internacional: solicitação judicial para que menores de idade possam se ausentar do país.",
      "Coparentalidade: elaboração de contratos para geração de filhos e assessoria jurídica em projetos parentais.",
      "Curatela: representação jurídica e suporte estratégico para a proteção de pessoas vulneráveis e preservação de seus interesses pessoais e patrimoniais.",
      "Direito Digital: proteção no ambiente online em casos de ghosting, exposição e fraude emocional.",
      "Divisão Patrimonial: gestão técnica da partilha de bens em divórcios e uniões estáveis.",
      "Divórcio e Dissolução de União Estável: condução consensual ou litigiosa.",
      "Homologação de sentença estrangeira: atuação para fazer valer sentença de outro país no Brasil.",
      "Guarda e Convivência Familiar: definição jurídica do modelo de guarda e formato de convivência com os filhos.",
      "Multiparentalidade: reconhecimento jurídico de vínculos biológicos e socioafetivos simultâneos.",
      "Negociação e Acordos: atuação focada na solução consensual para evitar o desgaste do litígio judicial.",
      "Pareceres e Consultas: análise técnica de riscos para embasar grandes decisões financeiras ou familiares.",
      "Pensão Alimentícia: pedidos iniciais, revisões de valores e cobranças de alimentos.",
      "Reconhecimento de Paternidade e Maternidade: exame de DNA, filiação biológica e reconhecimento de vínculos socioafetivos.",
    ],
    cta: {
      label: "Falar com a especialista",
      message: "Olá, gostaria de falar com a especialista sobre Direito de Família.",
      href: buildWhatsAppHref(
        officePhone,
        "Olá, gostaria de falar com a especialista sobre Direito de Família.",
      ),
    },
  },
  {
    slug: "direito-sucessorio-e-inventarios",
    title: "Direito Sucessório e Inventários",
    description:
      "Segurança jurídica na organização da sucessão e preservação do patrimônio. Saiba como podemos atuar no seu caso.",
    detailTitle: "Frentes de atuação em Direito Sucessório",
    detailDescription:
      "Segurança jurídica na organização da sucessão e preservação do patrimônio, com condução técnica de inventários, testamentos e conflitos hereditários.",
    highlights: [
      "Anulação de Partilha e Testamentos: atuação jurídica para questionar ou invalidar divisões de bens e disposições testamentárias.",
      "Cessão de Herança: assessoria na transferência de direitos hereditários de forma segura e legal.",
      "Composição entre Herdeiros: mediação estratégica para alcançar soluções amigáveis e evitar o desgaste do litígio.",
      "Exclusão de Herdeiro por Indignidade: atuação jurídica em casos de deserdação ou exclusão de herdeiros.",
      "Herança Digital: gestão e sucessão de ativos digitais, contas em redes sociais, criptoativos e senhas, bem como elaboração de testamento digital.",
      "Inventário, Arrolamento e Alvarás: condução completa do processo de levantamento e transferência de bens após o falecimento.",
      "Inventário Extrajudicial em Cartórios: atuação em inventários realizados diretamente em cartório.",
      "Inventário Negativo: procedimento para comprovar a inexistência de bens, evitando a responsabilização dos herdeiros por dívidas.",
      "Planejamento Sucessório: estruturação antecipada da herança para garantir a preservação do patrimônio e a vontade do titular.",
      "Petição de Herança: defesa dos direitos de herdeiros que foram omitidos ou desconhecidos no momento da partilha.",
      "Prestação de Contas: fiscalização da gestão de bens realizada pelo inventariante para garantir transparência entre herdeiros.",
      "Sobrepartilha: realização de nova partilha para bens que foram descobertos ou omitidos.",
      "Testamentos: elaboração de documentos de última vontade.",
      "Toda e qualquer matéria em Sucessões: assessoria integral em questões complexas envolvendo heranças e direitos sucessórios.",
    ],
    cta: {
      label: "Falar com a especialista",
      message: "Olá, gostaria de falar com a especialista sobre Direito Sucessório e Inventários.",
      href: buildWhatsAppHref(
        officePhone,
        "Olá, gostaria de falar com a especialista sobre Direito Sucessório e Inventários.",
      ),
    },
  },
  {
    slug: "planejamento-patrimonial-e-holding",
    title: "Planejamento Patrimonial e Holding",
    description:
      "Soluções inteligentes para organizar o patrimônio e evitar custos futuros. Saiba como podemos atuar no seu caso.",
    detailTitle: "Frentes de atuação em Planejamento Patrimonial",
    detailDescription:
      "Soluções inteligentes para organizar o patrimônio, estruturar a sucessão e reduzir riscos futuros com segurança jurídica.",
    highlights: [
      "Acordo de Sócios e Acionistas: elaboração de regras para a governança e proteção de participações societárias em empresas familiares.",
      "Cláusulas de Proteção Patrimonial: inserção estratégica de cláusulas de impenhorabilidade, inalienabilidade e incomunicabilidade em doações ou testamentos.",
      "Constituição de Holding Familiar: criação de estruturas empresariais para centralizar o patrimônio, facilitar a gestão e reduzir a carga tributária.",
      "Doação em Vida: estratégias para transferir o patrimônio aos herdeiros de forma antecipada, mantendo o controle e a renda dos bens.",
      "Governança Familiar: implementação de protocolos e conselhos de família para garantir a perenidade do patrimônio através das gerações.",
      "Organização de Ativos Digitais: planejamento e sucessão estratégica de criptoativos, contas digitais e ativos intelectuais.",
      "Proteção de Bens: medidas legais e preventivas para resguardar o patrimônio pessoal contra riscos e contingências externas.",
      "Testamentos Diversos: elaboração e registro de testamentos públicos, cerrados ou particulares para garantir validade jurídica à vontade do titular.",
    ],
    cta: {
      label: "Falar com a especialista",
      message:
        "Olá, gostaria de falar com a especialista sobre Planejamento Patrimonial e Holding.",
      href: buildWhatsAppHref(
        officePhone,
        "Olá, gostaria de falar com a especialista sobre Planejamento Patrimonial e Holding.",
      ),
    },
  },
];

const aboutPresenceItems: AboutPresenceItem[] = [
  {
    src: "/images/sobre/presenca/institucional.png",
    alt: "Participação em conteúdo institucional",
    label: "Institucional",
    width: 1080,
    height: 1920,
  },
  {
    src: "/images/sobre/presenca/academico.jpeg",
    alt: "Atuação em contexto acadêmico",
    label: "Acadêmico",
    width: 1080,
    height: 1920,
  },
  {
    src: "/images/sobre/presenca/midia.jpeg",
    alt: "Participação em mídia jurídica",
    label: "Mídia",
    width: 1080,
    height: 1920,
  },
  {
    src: "/images/sobre/presenca/eventos.jpeg",
    alt: "Contribuição em evento da área jurídica",
    label: "Eventos",
    width: 736,
    height: 1280,
  },
  {
    src: "/images/sobre/presenca/presenca-publica.jpeg",
    alt: "Presença em atividade profissional pública",
    label: "Presença pública",
    width: 1200,
    height: 1600,
  },
  {
    src: "/images/sobre/presenca/docencia.jpeg",
    alt: "Registro de atuação docente",
    label: "Docência",
    width: 810,
    height: 1080,
  },
  {
    src: "/images/sobre/presenca/ibdfam.jpeg",
    alt: "Participação institucional em direito de família",
    label: "IBDFAM",
    width: 960,
    height: 1280,
  },
  {
    src: "/images/sobre/presenca/debate-juridico.jpeg",
    alt: "Contribuição em produção e debate jurídico",
    label: "Debate jurídico",
    width: 894,
    height: 1114,
  },
  {
    src: "/images/sobre/presenca/atuacao-institucional.png",
    alt: "Participação em atividade institucional e acadêmica",
    label: "Atuação institucional",
    width: 892,
    height: 1116,
  },
];

export const siteContent = {
  layout: {
    metadata: {
      title: "Advogada de Família e Sucessões em Belo Horizonte | Nathália Valadares",
      description:
        "Advogada de Família e Sucessões em Belo Horizonte/MG, com atendimento online e nacional para divórcio, guarda, inventário e planejamento sucessório.",
    },
    announcementBar: {
      phone: officePhone,
      email: "contato@nathaliavaladares.com.br",
    },
    header: {
      logoAlt: "Nathália Valadares Advocacia",
      navItems: [
        { href: "/", label: "Início" },
        { href: "/sobre", label: "Sobre" },
        { href: "/servicos", label: "Serviços" },
        {
          href: "/imprensa",
          label: "Imprensa",
        },
        { href: "/artigos", label: "Artigos" },
        { href: "/contato", label: "Contato" },
      ],
      cta: {
        label: "Agendar Consulta",
        href: "/agendar-consulta",
      },
    },
    footer: {
      logoAlt: "Nathália Valadares Advocacia",
      description:
        "Atuação em Direito de Família e Sucessões com base em Belo Horizonte/MG, atendimento online e nacional, e condução técnica para decisões patrimoniais e familiares sensíveis.",
      socialItems: ["ig", "wa", "✉"],
      columns: {
        services: [
          "Adoção",
          "Curatela",
          "Divórcio",
          "Guarda e Convivência",
          "Holding",
          "Inventários",
          "Planejamento Patrimonial",
          "Pensão Alimentícia",
          "Tribunais",
          "União Estável",
        ],
        explore: [
          "Início",
          "Sobre",
          "Serviços",
          "Imprensa",
          "Artigos",
          "Contato",
          "Política de Privacidade",
          "Política de Cookies",
          "Termos de Uso",
        ],
      },
      contactItems: [
        { label: "Horário", value: "Seg-Sex 09:00 - 18:00" },
        { label: "Telefone", value: officePhone },
        { label: "Email", value: "contato@nathaliavaladares.com.br" },
        { label: "Localização", value: "Belo Horizonte/MG" },
        { label: "Atendimento", value: "Presencial e online em todo o Brasil" },
      ],
    },
  },
  pages: {
    home: {
      hero: {
        eyebrow: "Advocacia em família e sucessões",
        title: "Família e sucessões tratadas com firmeza, cuidado e clareza.",
        description:
          "Atuação em Belo Horizonte/MG, com atuação online e nacional para decisões estratégicas em Direito de Família, inventário, partilha e planejamento sucessório.",
        brandName: "Nathália Valadares",
        brandSubtitle: "Advocacia · Família & Sucessões",
        kicker: "Direito de Família e Sucessões · Belo Horizonte",
        titleLines: ["Firmeza.", "Cuidado."],
        emphasizedTitle: "Clareza jurídica.",
        descriptionLines: [
          "Advocacia especializada em Direito de Família, Sucessões e Planejamento Patrimonial.",
          "Sede em Belo Horizonte com atuação em todo o país.",
        ],
        primaryCta: {
          label: "conversar sobre meu caso",
          message: "Olá, gostaria de conversar sobre meu caso em Direito de Família e Sucessões.",
          href: buildWhatsAppHref(
            officePhone,
            "Olá, gostaria de conversar sobre meu caso em Direito de Família e Sucessões.",
          ),
        },
        secondaryCta: {
          label: "Ver serviços",
          href: "/servicos",
        },
        credentials: [
          { label: "Formação", value: "Mestra em Direito" },
          { label: "Associação", value: "IBDFAM" },
          { label: "Publicação", value: "Autora · Docente" },
          { label: "Atuação", value: "Nacional" },
        ],
        slideTexts: [
          { context: "Mídia", caption: "TV Globo — Bom Dia Minas" },
          { context: "Mídia", caption: "Canal Via Justiça — AMAGIS" },
          { context: "Mídia", caption: "Rádio América FM 107.1" },
          { context: "Televisão", caption: "Programa Ei Gente! — TV" },
          { context: "Palestras", caption: "Palestra — Pompéu é Agro" },
          { context: "Docência", caption: "CEDIN — Pós em Direito de Família" },
        ],
        cta: {
          label: "Agendar Consulta",
          href: "/agendar-consulta",
        },
        highlights: ["Belo Horizonte/MG", "Atuação nacional", "Estratégia patrimonial"],
        media: {
          videoSrc: "/media/home/hero-background.mp4",
        },
      },
      featureCards: {
        eyebrow: "Como podemos ajudar",
        title: "Direito de Família e Sucessões com atuação ampla e qualificada",
        items: [
          {
            title: "Medo de perder os filhos ou o que construiu no casamento?",
            description:
              "Divórcio, guarda e pensão conduzidos com firmeza para você não perder o que é seu.",
          },
          {
            title: "A herança virou briga entre irmãos?",
            description:
              "Inventário e sucessão organizados para preservar o patrimônio e o legado da família.",
          },
          {
            title: "Seu caso é complicado e você já ouviu que não tem saída?",
            description:
              "Casos difíceis são a especialidade. Quanto mais complexo, mais estratégia e menos improvisação.",
          },
          {
            title: "Quer proteger o que tem antes que um conflito decida por você?",
            description:
              "Planejamento patrimonial e holding para quem quer segurança agora, não remédio depois.",
          },
        ],
        cta: {
          label: "Saiba mais",
          href: "/servicos",
          ariaLabelPrefix: "Saiba mais sobre",
        },
      },
      profileSplit: {
        name: "Nathália de Campos Valadares",
        role: "Advogada | Professora | MESTRA EM DIREITO",
        summary:
          "Com atuação dedicada ao Direito de Família e Sucessões, possui formação pela Pontifícia Universidade Católica de Minas Gerais, onde também concluiu especialização em Direito Civil e mestrado em Direito Privado, obtido com nota máxima e distinção.",
        paragraphs: [
          "A atuação em Direito de Família, Sucessões e Planejamento Patrimonial é conduzida a partir de uma leitura cuidadosa de cada cenário, com foco na identificação dos pontos sensíveis, dos riscos envolvidos e das prioridades jurídicas de cada caso.",
          "A partir desse diagnóstico, a estratégia é definida de forma técnica e individualizada, considerando as alternativas possíveis,  negociação, organização preventiva ou atuação judicial, alinhada à realidade da família e à estrutura patrimonial envolvida.",
          "A condução do caso ocorre com acompanhamento próximo ao longo de todas as etapas, garantindo clareza nas decisões, previsibilidade nos próximos passos e proteção dos interesses envolvidos, seja em demandas como divórcio, guarda, pensão alimentícia, inventário, partilha de bens ou planejamento sucessório.",
          "A atuação também se estende ao planejamento patrimonial, com estruturação de soluções jurídicas voltadas à organização (como holdings), proteção e continuidade do patrimônio, especialmente em contextos que exigem definição estratégica e segurança jurídica.",
        ],
        imageSrc: "/images/sobre/retrato-profissional.jpg",
        imageAlt: "Retrato profissional de Nathália Valadares",
        intro: {
          eyebrow: "Sobre a advogada",
          title: "Atuação qualificada em Direito de Família e Sucessões",
          summary:
            "Autora do livro Famílias Coparentais, pós-graduada e mestra em Direito, Nathália Valadares é presença recorrente na mídia em temas jurídicos ligados à família, ao patrimônio e à sucessão. " +
            "Integra a Comissão Nacional de Agronegócio e a Comissão de Direito e Tecnologia do Instituto Brasileiro de Direito de Família (IBDFAM), sendo coordenadora desta última no núcleo de Minas Gerais. " +
            "Coordenou a pós-graduação em Direito de Família e Sucessões do CEDIN e atua como professora em cursos de pós-graduação em todo o país.",
          extendedSummary:
            "Com atuação dedicada ao Direito de Família e Sucessões, atende clientes de Belo Horizonte e de outras regiões do país, com formação pela Pontifícia Universidade Católica de Minas Gerais, onde também concluiu especialização em Direito Civil e mestrado em Direito Privado, obtido com nota máxima e distinção.",
          links: [
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/nath%C3%A1lia-de-campos-valadares-124462113/",
            },
            {
              label: "Currículo Lattes",
              href: "http://lattes.cnpq.br/2654924105669407",
            },
          ],
        },
      },
      asymmetricServiceGrid: {
        topLeft: {
          title: "Disponibilidade e escuta atenta",
          description:
            "Atendimento personalizado, com análise cuidadosa do contexto familiar e orientação jurídica compatível com a urgência e a sensibilidade do caso.",
        },
        topRight: {
          eyebrow: "O que oferecemos?",
          title: "Serviços jurídicos em família e sucessões pensados para decisões seguras",
        },
        bottomCards: serviceItems,
        viewAllLabel: "Ver todos os serviços",
      },
      services: {
        eyebrow: "Atuação",
        title:
          "Gestão jurídica especializada em Direito de Família, Sucessões e Planejamento Patrimonial.",
        description:
          "Sediado em Belo Horizonte/MG e com atuação em todo o território nacional, nosso escritório realiza atendimentos presenciais ou por videoconferência. Agende sua consulta de forma ágil e segura através do nosso WhatsApp ou contato telefônico.",
        detailEyebrow: "Detalhamento do serviço",
        detailTitlePrefix: "Serviço selecionado",
        detailFallbackLabel: "Selecione um serviço",
        ctaTitle: "Deseja um direcionamento estratégico para o seu caso?",
        ctaDescription:
          "Agende uma consulta para analisarmos os pontos sensíveis do seu cenário e definirmos a melhor estratégia de proteção familiar ou patrimonial.",
      },
      texturedMessageBand: {
        eyebrow: "Cada caso exige estratégia.",
        title: "Agende uma conversa inicial para compreender o seu cenário.",
        description: "",
        cta: {
          label: "Fale conosco",
          href: "/contato",
        },
      },
      testimonials: {
        eyebrow: "Depoimentos",
        title: "Confiança construída por quem já foi atendido",
        description:
          "Relatos de clientes que confiaram na condução jurídica de seus casos em Direito de Família, Sucessões e Planejamento Patrimonial.",
        items: [
          {
            name: "Paula V.",
            role: "Direito de Família",
            content:
              "A Natália é excelente advogada de família! Confio e recomendo de olhos fechados!",
          },
          {
            name: "Cliente atendida",
            role: "Inventário",
            content:
              "Gostaria de te agradecer demais e falar que fui muitíssimo bem recomendada. Parabéns pelo profissionalismo!!",
          },
          {
            name: "Cliente atendida",
            role: "Curatela e dissolução de união estável",
            content:
              "Bom!!! Que vc tenha muito sucesso e vai ter! Comprometimento com que se faz! Ética, etc, etc... parabéns!!! Sempre precisamos de pessoas competentes como você!!!!",
          },
          {
            name: "Cliente atendida",
            role: "Inventário, anulatória de testamento, exigir contas e curatela",
            content:
              "Bom dia Dra Nathalia. Gostaria de dizer que sou muito agradecida a Deus por ter tido você na condução dos processos todos que enfrentei com minhas irmãs, e gostaria de te agradecer todo seu empenho, sabedoria e diligência. Para mim você é um exemplo de excelente profissional.",
          },
          {
            name: "Cliente atendida",
            role: "Planejamento sucessório",
            content:
              "Boa noite Nathalia!! Muito obrigada pelas felicitações e pelo carinho. Obrigada por todo o cuidado em nossa parceria e pela sensibilidade com a minha história. Sou muito grata pelas conversas sinceras que tivemos e pela escuta atenta que sempre me dedicaram. São em espaços assim que me sinto mais forte para continuar nos meus propósitos.",
          },
          {
            name: "Cliente atendida",
            role: "Pensão alimentícia, guarda e convivência",
            content:
              "Nathália, muitíssimo obrigada por tudo. Foram três anos de caminhada e vocês sempre firmes no nosso propósito. Conseguimos questões difíceis de obter, como a guarda unilateral, por exemplo, entre outras tantas.",
          },
          {
            name: "Cliente atendida",
            role: "Negociação de acordo",
            content:
              "Aproveito pra agradecer vc e toda sua equipe pelo bom trabalho e porque não dizer, pela paciência em conduzir as negociações.",
          },
          {
            name: "Cliente atendida",
            role: "Revisão de pensão alimentícia",
            content:
              "Boa tarde, Doutora! Que notícia boa! Deus é maravilhoso! Vou conseguir pagar tranquilamente a faculdade e custear minhas outras necessidades.",
          },
          {
            name: "Cliente atendido",
            role: "Divórcio, partilha de bens, guarda e pensão alimentícia",
            content: "Dra Nathalia, muito obrigado por tudo.",
          },
          {
            name: "Cliente atendida",
            role: "Inventário",
            content: "Da minha parte, ficou perfeito Dra Nathalia. Abraços e uma boa noite!!",
          },
        ],
        ui: {
          expandLabel: "Ver mais",
          collapseLabel: "Ver menos",
          editorialBadgeLabel: "Relato",
          accentColumnLabel: "Confiança",
          quotePanelLabel: "Depoimento",
          statementBandLabel: "Atendimento",
          signatureFooterLabel: "Cliente atendido",
          eyebrowChipLabel: "Caso conduzido",
          sideKickerLabel: "Escuta",
          framedQuoteLabel: "Confiança",
          metaCardTitle: "Registro",
          metaCardDescription: "Atendimento jurídico com foco em clareza e condução segura.",
          metaCardLabel: "Relato real",
          cornerEmphasisLabel: "Análise",
          floatingSealLabel: "Validado",
          serviceRibbonTitle: "Atuação",
          serviceRibbonLabel: "Família e patrimônio",
          minimalArchiveTitle: "Arquivo",
          minimalArchiveLabel: "Testemunho selecionado",
        },
      },
      faq: {
        eyebrow: "Perguntas frequentes",
        title: "Esclarecimentos iniciais.",
        description: "Respostas objetivas para dúvidas recorrentes antes do primeiro atendimento.",
        items: [
          {
            question: "O atendimento pode ser feito de forma online?",
            answer:
              "Sim, as consultas e reuniões podem acontecer remotamente ou presencial na cidade de Belo Horizonte/MG.",
          },
          {
            question: "A atuação jurídica do escritório abrange todo o território nacional?",
            answer:
              "Sim. O escritório possui atuação em diferentes estados do país, inclusive de forma digital, com experiência perante tribunais como TJMG, TJSP, TJRJ, TJSC, TJAP, TJMS, TJPE e também junto aos Tribunais Superiores, como STJ e STF, permitindo atendimento próximo, estratégico e eficiente independentemente da localização do cliente e do processo.",
          },
          {
            question: "É possível agendar uma conversa inicial para entender o cenário?",
            answer:
              "Sim. A consulta inicial é primordial para compreender o contexto, identificar os pontos mais sensíveis e indicar os próximos passos com clareza, segurança e direção prática, permitindo uma análise técnica adequada desde o início.",
          },
          {
            question: "O atendimento serve apenas para processos judiciais?",
            answer:
              "O atendimento envolve análise estratégica, organização preventiva, negociação e definição da melhor forma de conduzir o caso antes de eventual judicialização.\n\nTambém abrange a elaboração de instrumentos como pactos antenupciais e testamentos, bem como a organização do patrimônio por meio de planejamento patrimonial e sucessório, incluindo a estruturação de holdings, sempre com foco na proteção das relações familiares e de bens e negócios.",
          },
          {
            question: "Como é a comunicação durante o caso?",
            answer:
              "A comunicação é próxima e contínua, com acompanhamento cuidadoso nas etapas do caso. As atualizações são feitas de forma clara e objetiva, e o cliente tem acesso direto para tratar dos pontos relevantes sempre que necessário, garantindo alinhamento ao longo de todo o processo.",
          },
          {
            question: "A atuação pode ser direcionada apenas às instâncias superiores?",
            answer:
              "Sim. A atuação pode ser voltada exclusivamente para os tribunais, incluindo a realização de sustentações orais, despachos com Desembargadores e Ministros, bem como o acompanhamento estratégico de recursos, quando essa for a necessidade do caso.",
          },
        ],
      },
      articlePreviewCarousel: {
        eyebrow: "Artigos",
        title: "Conteúdos para orientar decisões em família e sucessões",
        description:
          "Leituras objetivas sobre divórcio, curatela, inventário, testamento e planejamento patrimonial.",
        viewAll: {
          label: "Ver todos",
          href: "/artigos",
        },
        readMoreLabel: "Leia mais",
        items: [
          {
            slug: "inventario-judicial-ou-extrajudicial",
            category: "Inventário",
            title: "Inventário judicial ou extrajudicial: quando cada caminho é indicado",
            excerpt:
              "Entenda os fatores que influenciam a escolha do procedimento e como reduzir desgaste na regularização da sucessão.",
          },
          {
            slug: "como-funciona-a-guarda-dos-filhos",
            category: "Guarda e convivência",
            title: "Como funciona a guarda dos filhos e o que o Judiciário observa",
            excerpt:
              "Aspectos práticos sobre guarda, convivência e os critérios usados para proteger o melhor interesse da criança.",
          },
          {
            slug: "planejamento-sucessorio-para-familias",
            category: "Planejamento sucessório",
            title: "Planejamento sucessório para famílias que desejam mais previsibilidade",
            excerpt:
              "Estratégias jurídicas que ajudam a organizar patrimônio, reduzir conflitos e dar segurança às próximas gerações.",
          },
          {
            slug: "partilha-de-bens-no-divorcio",
            category: "Divórcio",
            title: "Partilha de bens no divórcio: o que precisa ser analisado",
            excerpt:
              "Regime de bens, patrimônio comum e particular e os principais pontos que influenciam a divisão patrimonial.",
          },
          {
            slug: "pensao-alimenticia-como-e-definida",
            category: "Alimentos",
            title: "Pensão alimentícia: como é definida e o que pode ser revisto",
            excerpt:
              "Entenda os critérios para fixação, revisão e execução de alimentos em diferentes contextos familiares.",
          },
          {
            slug: "testamento-e-organizacao-da-sucessao",
            category: "Sucessões",
            title: "Testamento e organização da sucessão: quando vale a pena planejar",
            excerpt:
              "Planejar com antecedência pode evitar disputas, preservar vontade e facilitar a transição patrimonial.",
          },
        ],
      },
      backgroundCta: {
        eyebrow: "Cada caso exige estratégia",
        title: "Uma decisão bem conduzida começa com orientação jurídica precisa",
        description:
          "Casos que envolvem família, patrimônio e sucessão exigem análise cuidadosa e definição estratégica desde o início.",
        backgroundImageSrc: "/images/home/cta-background.png",
        cta: {
          label: "como proteger meus direitos",
          href: buildWhatsAppHref(
            officePhone,
            "Olá, gostaria de saber como proteger meus direitos em Direito de Família e Sucessões.",
          ),
        },
      },
      contact: {
        eyebrow: "Entre em contato",
        title: "Receba orientação jurídica em família e sucessões com clareza e estratégia",
        description:
          "Conte seu caso com tranquilidade. O atendimento é realizado com clareza, sensibilidade e estratégia desde o primeiro contato, presencialmente em Belo Horizonte/MG ou de forma online, para todo o Brasil.",
        infoItems: [
          { label: "Telefone", value: officePhone },
          { label: "E-mail", value: "contato@nathaliavaladares.com.br" },
          { label: "Localização", value: "Belo Horizonte/MG" },
          { label: "Abrangência", value: "Atendimento nacional" },
          { label: "Atendimento", value: "Segunda a sexta, 09:00 - 18:00" },
          { label: "Resposta", value: "Retorno inicial em até 1 dia útil" },
        ],
        form: {
          fields: {
            fullName: "Nome completo",
            phone: "Telefone",
            email: "E-mail",
            subject: "Assunto",
            message: "Mensagem",
          },
          placeholders: {
            fullName: "Seu nome",
            phone: "(00) 00000-0000",
            email: "voce@exemplo.com",
            subject: "Como podemos ajudar?",
            message: "Descreva brevemente sua necessidade.",
          },
          submitLabel: "Enviar mensagem",
        },
      },
    },
    about: {
      metadata: {
        title: "Sobre Nathália Valadares | Advogada de Família e Sucessões em Belo Horizonte",
        description:
          "Conheça a trajetória de Nathália Valadares, advogada de Família e Sucessões em Belo Horizonte/MG, com atuação acadêmica, institucional e nacional.",
      },
      intro: {
        eyebrow: "Sobre a advogada",
        title: "Especialização não é detalhe, é o que muda o resultado do seu caso",
        summary:
          "Autora do livro Famílias Coparentais, pós-graduada e mestra em Direito, Nathália Valadares é presença recorrente na mídia em temas jurídicos ligados à família, ao patrimônio e à sucessão. " +
          "Integra a Comissão Nacional de Agronegócio e a Comissão de Direito e Tecnologia do Instituto Brasileiro de Direito de Família (IBDFAM), sendo coordenadora desta última no núcleo de Minas Gerais. " +
          "Coordenou a pós-graduação em Direito de Família e Sucessões do CEDIN e atua como professora em cursos de pós-graduação em todo o país.",
        extendedSummary:
          "Com atuação dedicada ao Direito de Família e Sucessões, atende famílias e estruturas patrimoniais em Belo Horizonte e em outras regiões do país, com formação pela Pontifícia Universidade Católica de Minas Gerais, onde também concluiu especialização em Direito Civil e mestrado em Direito Privado, obtido com nota máxima e distinção.",
        links: [
          {
            label: "LinkedIn",
            href: "https://www.linkedin.com/in/nath%C3%A1lia-de-campos-valadares-124462113/",
          },
          {
            label: "Currículo Lattes",
            href: "http://lattes.cnpq.br/2654924105669407",
          },
        ],
      },
      book: {
        eyebrow: "Produção jurídica",
        title: "Produção jurídica de destaque",
        paragraphs: [
          "A obra Famílias Coparentais conta com prefácio de Rodrigo da Cunha Pereira, Presidente Nacional do IBDFAM e uma das principais referências do Direito de Família no país, com quem mantém atuação profissional.",
          "No prefácio, o autor destaca o caráter inovador e inédito da obra no cenário jurídico brasileiro, ressaltando a relevância de um trabalho que se propõe a enfrentar paradigmas e dar visibilidade a novas configurações familiares ainda em consolidação no Direito.",
          "A apresentação evidencia não apenas a solidez da pesquisa desenvolvida, mas também a conexão direta com a prática jurídica, reconhecendo a contribuição para a construção de novas perspectivas no Direito de Família contemporâneo. Trata-se de um reconhecimento qualificado, vindo de uma das vozes mais influentes da área, que reforça o compromisso com a evolução do pensamento jurídico e com a abertura de novos caminhos na compreensão das relações familiares.",
        ],
        purchaseLink: {
          label: "Adquirir o livro",
          href: "https://www.jurua.com.br/shop_item.asp?id=29706&srsltid=AfmBOoqXHpfHVGwnZ75tilfWklttcLUOk6SJBeVSMLan5RFN1jCPGIYa",
        },
        image: {
          src: "/images/sobre/livro-familias-coparentais.png",
          alt: "Retrato de Nathália Valadares para seção sobre o livro Famílias Coparentais",
          badgeLabel: "Famílias Coparentais",
          supportingLabel: "Prefácio de Rodrigo da Cunha Pereira",
        },
      },
      presence: {
        eyebrow: "Atuação institucional",
        title: "Atuação para além do processo",
        description: "Presença e contribuição no cenário jurídico, acadêmico e institucional",
        items: aboutPresenceItems,
        overlayCloseLabel: "Fechar imagem ampliada",
      },
      cta: {
        eyebrow: "Próximo passo",
        title: "Uma decisão bem conduzida começa com orientação jurídica precisa",
        paragraphs: [
          "Demandas envolvendo família, patrimônio e sucessão exigem análise técnica cuidadosa e estratégia jurídica individualizada desde o início.",
          "Sede em Belo Horizonte/MG e atuação em todo o Brasil.",
        ],
        primaryCta: {
          label: "Agendar Consulta",
          href: "/agendar-consulta",
        },
        secondaryCta: {
          label: "Falar sobre meu caso",
          href: buildWhatsAppHref(
            officePhone,
            "Olá, gostaria de falar com o escritório para receber orientação jurídica sobre meu caso.",
          ),
        },
      },
    },
    article: {
      dummy: {
        eyebrow: "Artigo",
        title: "Conteúdo em preparação",
        descriptionPrefix: "Esta é uma rota dummy para o artigo",
        backLabel: "Voltar para a home",
        backHref: "/",
      },
    },
    services: {
      metadata: {
        title: "Serviços de Direito de Família e Sucessões | Nathália Valadares",
        description:
          "Conheça os serviços jurídicos em Direito de Família e Sucessões, com atendimento a clientes de Belo Horizonte/MG e de todo o Brasil.",
      },
      items: servicesPageItems,
      structuredApproach: {
        eyebrow: "Como o trabalho acontece",
        title: "Atrás de cada processo, há uma história que merece atenção",
        paragraphs: [
          "Tem quem chegue aqui no meio de um divórcio que não esperava. Quem está com medo de perder o acesso aos filhos e não sabe quais são seus direitos. Quem viu uma herança virar motivo de briga entre irmãos. Quem construiu um patrimônio a vida inteira e agora precisa protegê-lo.",
          "Cada um desses casos é diferente. Cada família carrega sua própria história.",
          "O meu trabalho é entender a sua realidade, com profundidade técnica e sem julgamento, para que você tome as melhores decisões no momento mais difícil.",
        ],
        steps: [
          {
            eyebrow: "01 · DIAGNÓSTICO",
            title: "Mapeamento minucioso de fatos, riscos e ativos",
            description:
              "O primeiro contato visa entender o que está em jogo, identificar os riscos reais e organizar uma direção juridicamente segura.",
          },
          {
            eyebrow: "02 · ESTRATÉGIA",
            title: "Definição do caminho mais consistente",
            description:
              "Negociação extrajudicial, organização preventiva ou medida judicial. O caminho escolhido é o que melhor protege você, não o mais fácil.",
          },
          {
            eyebrow: "03 · CONDUÇÃO",
            title: "Acompanhamento próximo e transparente",
            description:
              "Você não fica no escuro. Em cada fase do processo, sabe o que está acontecendo, o por quê, e o que vem a seguir.",
          },
        ],
      },
      cta: {
        eyebrow: "Direcionamento inicial",
        title: "Deseja um direcionamento estratégico para o seu caso?",
        description:
          "Agende uma consulta para analisarmos os pontos sensíveis do seu cenário e definirmos a melhor estratégia de proteção familiar ou patrimonial.",
        buttonLabel: "Planejar com segurança",
        href: buildWhatsAppHref(
          officePhone,
          "Olá, gostaria de falar com a especialista para receber um direcionamento estratégico sobre meu caso.",
        ),
      },
    },
    consultationBooking: {
      metadata: {
        title: "Agendar Consulta | Nathália Valadares",
        description:
          "Solicite seu agendamento de consulta com data e horário preferenciais e continue pelo WhatsApp.",
      },
      eyebrow: "Agendamento",
      title: "Solicite seu agendamento com data e horario preferenciais.",
      description: "Preencha seus dados, escolha a melhor data e o horario desejado.",
      infoItems: [
        {
          label: "Atendimento",
          value: "Consultas entre 09:00 - 18:00, de segunda a sexta.",
        },
        {
          label: "Canal",
          value: "Solicitação enviada diretamente pelo WhatsApp.",
        },
        {
          label: "Resposta",
          value: "Retorno inicial em até 1 dia útil.",
        },
        {
          label: "Telefone",
          value: officePhone,
        },
      ],
      timeSlots: [
        "09:00",
        "10:00",
        "11:00",
        "12:00",
        "13:00",
        "14:00",
        "15:00",
        "16:00",
        "17:00",
        "18:00",
      ],
      form: {
        fields: {
          fullName: "Nome completo",
          email: "E-mail",
          phone: "Telefone",
          preferredDate: "Data preferencial",
          preferredTime: "Horário preferencial",
          notes: "Observações",
        },
        placeholders: {
          fullName: "Seu nome",
          email: "voce@exemplo.com",
          phone: "(00) 00000-0000",
          preferredDate: "",
          preferredTime: "",
          notes: "Se desejar, informe brevemente o contexto do atendimento.",
        },
        summaryTitle: "Resumo",
        summaryPrefix: "Data selecionada:",
        summaryFallback: "Escolha uma data para montar a mensagem de agendamento.",
        submitLabel: "AGENDAR CONSULTA",
        submittingLabel: "Preparando...",
        defaultValues: {
          fullName: "",
          email: "",
          phone: "",
          preferredTime: "",
          notes: "",
        },
      },
    },
    privacyPolicy: {
      metadata: {
        title: "Política de Privacidade | Nathália Valadares",
        description:
          "Entenda como os dados pessoais são coletados, utilizados, compartilhados e protegidos neste site, com base na LGPD.",
      },
      hero: {
        eyebrow: "Transparência e proteção de dados",
        title: "Política de Privacidade",
        description:
          "Esta política descreve, de forma clara e objetiva, como tratamos dados pessoais em nosso site e nos canais de contato vinculados a ele.",
      },
      facts: [
        { label: "Controlador dos dados", value: "Nathália Valadares Advocacia" },
        {
          label: "Canal para direitos do titular",
          value: "contato@nathaliavaladares.com.br",
        },
        { label: "Site de referência", value: "nathaliavaladares.com.br" },
        { label: "Atendimento", value: "Presencial e online em todo o Brasil" },
      ],
      indexTitle: "Índice da política",
      contactCard: {
        eyebrow: "Canal de contato",
        description:
          "Para dúvidas sobre dados pessoais ou para exercer seus direitos de titular, utilize:",
        primaryValue: "contato@nathaliavaladares.com.br",
        secondaryValue: "Atendimento presencial e online em todo o Brasil",
        ctaLabel: "Ir para página de contato",
        ctaHref: "/contato",
      },
      sections: [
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
            "O controlador dos dados pessoais tratados neste site é Nathália Valadares Advocacia.",
            "Para assuntos relacionados a dados pessoais, solicitações de titulares ou dúvidas sobre esta política, utilize o canal:",
          ],
          listItems: [
            "E-mail: contato@nathaliavaladares.com.br",
            "Site: nathaliavaladares.com.br",
            "Atendimento: presencial e online em todo o Brasil.",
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
            "Dados de cookies e tecnologias correlatas quando necessários para funcionamento, medição de desempenho, campanhas, remarketing e melhoria da experiência, sempre observada a escolha de consentimento aplicável.",
          ],
        },
        {
          id: "finalidades",
          title: "4. Finalidades do tratamento",
          paragraphs: [
            "Tratamos dados pessoais para finalidades legítimas e específicas, como responder solicitações, prestar atendimento, aprimorar segurança e cumprir obrigações legais.",
          ],
          listItems: [
            "Responder mensagens, pedidos de contato e solicitações de agendamento.",
            "Manter segurança, prevenção a abuso e funcionamento adequado do site.",
            "Mensurar navegação e desempenho quando você aceitar cookies não essenciais.",
            "Apoiar campanhas, segmentação e remarketing por meio de Google Tag Manager, Google Ads e Meta Pixel quando você aceitar cookies não essenciais.",
          ],
        },
        {
          id: "compartilhamento",
          title: "5. Compartilhamento e operadores",
          paragraphs: [
            "Podemos compartilhar dados com fornecedores técnicos necessários para hospedagem, segurança, formulários, mensuração e campanhas digitais, sempre conforme a finalidade informada e as configurações de consentimento.",
            "Quando você aceita cookies não essenciais, ferramentas como Google Tag Manager, Google Ads e Meta Pixel podem receber dados técnicos de navegação para medição, análise de campanhas e remarketing.",
          ],
        },
        {
          id: "direitos",
          title: "6. Direitos do titular",
          paragraphs: [
            "Nos termos da LGPD, você pode solicitar, quando cabível, confirmação da existência de tratamento, acesso, correção, anonimização, bloqueio, eliminação, portabilidade e informações sobre compartilhamento.",
            "Você também pode revogar consentimentos dados anteriormente, inclusive mantendo apenas cookies essenciais por meio das escolhas disponíveis no site e das configurações do seu navegador.",
          ],
        },
        {
          id: "alteracoes",
          title: "7. Alterações desta política",
          paragraphs: [
            "Esta política pode ser atualizada para refletir melhorias de processo, mudanças legais ou evoluções operacionais.",
            "A versão vigente estará sempre disponível nesta página, com a indicação da data da última atualização.",
          ],
        },
      ],
      lastUpdatedLabel: "Data da última atualização",
      lastUpdatedText: "Esta política foi atualizada em 11 de maio de 2026.",
    },
    termsOfUse: {
      metadata: {
        title: "Termos de Uso | Nathália Valadares",
        description:
          "Conheça as condições de acesso e uso do site Nathália Valadares Advocacia, incluindo conteúdo informativo, canais de contato e tecnologias de terceiros.",
      },
      hero: {
        eyebrow: "Condições de navegação",
        title: "Termos de Uso",
        description:
          "Estes termos orientam o acesso ao site, o uso dos conteúdos publicados e a interação com formulários, canais de contato e tecnologias vinculadas ao ambiente digital.",
      },
      facts: [
        { label: "Aplicação", value: "Site institucional Nathália Valadares Advocacia." },
        { label: "Conteúdo", value: "Informativo e editorial, sem substituir consulta jurídica." },
        { label: "Contato", value: "Formulários, WhatsApp, e-mail e páginas de agendamento." },
        {
          label: "Tecnologias",
          value: "Cookies essenciais e ferramentas de terceiros com consentimento.",
        },
      ],
      indexTitle: "Índice dos termos",
      contactCard: {
        eyebrow: "Canal de contato",
        description:
          "Para dúvidas sobre estes termos, uso do site ou solicitações relacionadas aos canais digitais, utilize:",
        primaryValue: "contato@nathaliavaladares.com.br",
        secondaryValue: "Atendimento presencial e online em todo o Brasil",
        ctaLabel: "Ir para página de contato",
        ctaHref: "/contato",
      },
      sections: [
        {
          id: "aceitacao",
          title: "1. Aceitação dos termos",
          paragraphs: [
            "Ao acessar este site, você declara estar ciente destes Termos de Uso e das políticas de privacidade e cookies vinculadas ao ambiente digital.",
            "Se você não concordar com estas condições, recomenda-se interromper a navegação e não enviar dados por formulários ou canais digitais do site.",
          ],
        },
        {
          id: "finalidade",
          title: "2. Finalidade do site",
          paragraphs: [
            "O site tem finalidade institucional, informativa e de contato, apresentando áreas de atuação, conteúdos editoriais, participação na imprensa e canais para solicitação de atendimento.",
            "As informações publicadas não substituem consulta jurídica individualizada, análise documental ou contratação formal de serviços advocatícios.",
          ],
        },
        {
          id: "uso-conteudo",
          title: "3. Uso adequado do conteúdo",
          paragraphs: [
            "O usuário deve utilizar o site de forma lícita, respeitosa e compatível com sua finalidade institucional.",
            "É vedado empregar conteúdos, formulários ou canais de contato para fins abusivos, fraudulentos, automatizados, ofensivos ou incompatíveis com a legislação aplicável.",
          ],
          listItems: [
            "Não reproduzir conteúdos autorais sem autorização ou indicação adequada de fonte.",
            "Não tentar comprometer segurança, disponibilidade ou integridade do site.",
            "Não enviar dados de terceiros sem base legítima ou autorização cabível.",
          ],
        },
        {
          id: "contato-atendimento",
          title: "4. Formulários, mensagens e atendimento",
          paragraphs: [
            "O envio de mensagens por formulários, WhatsApp, e-mail ou página de agendamento não gera, por si só, relação advogado-cliente, obrigação de atendimento ou contratação automática.",
            "A prestação de serviços jurídicos depende de análise do caso, verificação de disponibilidade, ausência de conflitos de interesse e formalização de contratação quando aplicável.",
          ],
        },
        {
          id: "cookies-terceiros",
          title: "5. Cookies e tecnologias de terceiros",
          paragraphs: [
            "O site utiliza cookies essenciais para funcionamento e pode utilizar tecnologias de medição e marketing, como Google Tag Manager, Google Ads e Meta Pixel, somente após consentimento para cookies não essenciais.",
            "As preferências de cookies podem ser gerenciadas pelo banner do site e pelas configurações do navegador. Mais detalhes estão disponíveis na Política de Cookies e na Política de Privacidade.",
          ],
        },
        {
          id: "responsabilidades",
          title: "6. Responsabilidades e limitações",
          paragraphs: [
            "Empregamos esforços razoáveis para manter as informações atualizadas, acessíveis e seguras, mas o site pode passar por indisponibilidades, ajustes técnicos ou atualizações de conteúdo.",
            "Links externos, plataformas de terceiros e ferramentas integradas estão sujeitos às suas próprias regras, políticas e condições de funcionamento.",
          ],
        },
        {
          id: "alteracoes",
          title: "7. Alterações dos termos",
          paragraphs: [
            "Estes termos podem ser atualizados para refletir mudanças técnicas, operacionais, legais ou de conteúdo.",
            "A versão vigente estará sempre disponível nesta página, com indicação da data da última atualização.",
          ],
        },
      ],
      lastUpdatedLabel: "Data da última atualização",
      lastUpdatedText: "Estes termos foram atualizados em 11 de maio de 2026.",
    },
    mediaAppearances: {
      eyebrow: "Imprensa",
      title: "Presença na mídia como referência em temas jurídicos",
      description:
        "Entrevistas, reportagens e conteúdos em vídeo com análises qualificadas sobre questões relevantes do Direito de Família, Sucessório e Patrimonial.",
      listTitle: "Publicações e participações",
      items: [
        {
          category: "news",
          title: "Violência patrimonial nas relações familiares",
          description:
            "Entrevista concedida à Rede Globo sobre violência patrimonial nas relações familiares.",
          source: "Globoplay",
          thumbnail: "/images/imprensa/multirao-de-orientacao-para-mulheres.png",
          href: "https://globoplay.globo.com/v/14422533/",
          ctaLabel: "Acessar publicação",
        },
        {
          category: "video",
          title: "ECA Digital e proteção infantojuvenil no ambiente digital",
          description:
            "Entrevista na TV Assembleia sobre o ECA Digital, ao lado de Desembargadora do Tribunal de Justiça de Minas Gerais, abordando os desafios contemporâneos da proteção infantojuvenil no ambiente digital.",
          source: "TV Assembleia",
          thumbnail: "/images/imprensa/eca-digital-protecao-infantojuvenil-tv-assembleia.png",
          href: "https://www.youtube.com/watch?si=syi4nclYx-jNuMnz&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnI7MzPFZT8SNF9OJ8H1Y22wbevgq5Tq4EdmZ8Fce46M9BYqOMaG3gduWm1jM_aem_WmKeV6l5CZX50AN4iKSpAA&v=JBURXhzUzdo&feature=youtu.be",
          ctaLabel: "Assistir entrevista",
        },
        {
          category: "video",
          title: "Abandono afetivo e deveres parentais",
          description:
            "Participação em reportagem da TV TJMG sobre abandono afetivo, com análise das implicações jurídicas decorrentes da violação dos deveres parentais.",
          source: "TV TJMG",
          thumbnail: "/images/imprensa/abandono-afetivo-deveres-parentais-tv-tjmg.png",
          href: "https://www.youtube.com/watch?v=jBkNNcx6PCM",
          ctaLabel: "Assistir reportagem",
        },
        {
          category: "news",
          title: "Negativa judicial no registro de nome",
          description:
            "Participação em entrevista à Rede Globo cujo tema inspirou artigo científico publicado em revista jurídica de circulação nacional.",
          source: "G1",
          thumbnail: "/images/imprensa/negativa-judicial-registro-nome-g1.png",
          href: "https://g1.globo.com/mg/minas-gerais/noticia/2025/09/30/tumi-mboup-justica-nega-parte-de-nome-africano-escolhido-por-pais-para-registro-de-filha.ghtml",
          ctaLabel: "Acessar publicação",
        },
        {
          category: "video",
          title: "Inventário, testamento e herança",
          description:
            "Presença no programa Tribuna Livre para falar sobre inventário, testamento e herança.",
          source: "Tribuna Livre",
          thumbnail: "/images/imprensa/inventario-testamento-heranca-tribuna-livre.png",
          href: "https://www.youtube.com/watch?v=v35N622SZVg",
          ctaLabel: "Assistir participação",
        },
        {
          category: "video",
          title: "Direito de Família sob uma perspectiva prática",
          description:
            "Participação em podcast do SINDPOL, abordando o Direito de Família sob uma perspectiva prática.",
          source: "SINDPOL",
          thumbnail: "/images/imprensa/direito-familia-perspectiva-pratica-sindipol-2.png",
          href: "https://www.youtube.com/watch?v=JmIa0fZ9OoA",
          ctaLabel: "Assistir podcast",
        },
        // {
        //   category: "video",
        //   title: "Inventário, testamento e herança",
        //   description:
        //     "Participação no programa Tribuna Livre sobre inventário, testamento e herança.",
        //   source: "Tribuna Livre",
        //   thumbnail: "/images/imprensa/inventario-testamento-heranca-tribuna-livre-2.png",
        //   href: "https://www.youtube.com/watch?v=v35N622SZVg",
        //   ctaLabel: "Assistir participação",
        // },
        {
          category: "news",
          title: "Ghosting e estelionato emocional nas relações afetivas",
          description:
            "Entrevista concedida ao Estado de Minas sobre ghosting e estelionato emocional nas relações afetivas.",
          source: "Estado de Minas",
          thumbnail: "/images/imprensa/ghosting-estelionato-emocional-estado-de-minas.png",
          href: "https://www.em.com.br/saude/2025/10/7277995-ghosting-e-violencia-saiba-como-a-justica-brasileira-lida-com-o-tema.html?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnghXSiTDNLj8TsZFb2tJ2m4f7bXbf1qWQKREYj_V7ctEVdE5Zob1njA8I9Vw_aem_OsErfk6UWVpvf8nYyHXUyg",
          ctaLabel: "Acessar publicação",
        },
        // {
        //   category: "video",
        //   title: "Direito de Família sob uma perspectiva prática",
        //   description:
        //     "Participação em podcast do SINDPOL, abordando o Direito de Família sob uma perspectiva prática.",
        //   source: "SINDPOL",
        //   thumbnail: "/images/imprensa/direito-familia-perspectiva-pratica-sindipol-2.png",
        //   href: "https://www.youtube.com/watch?v=JmIa0fZ9OoA",
        //   ctaLabel: "Assistir podcast",
        // },
        {
          category: "news",
          title: "Pensão alimentícia vinculada ao salário mínimo",
          description:
            "Entrevista abordando o reajuste da pensão alimentícia diante da alteração do salário mínimo e seus reflexos nas obrigações alimentares.",
          source: "Hoje em Dia",
          thumbnail: "/images/imprensa/pensao-alimenticia-salario-minimo-hoje-em-dia.png",
          href: "https://www.hojeemdia.com.br/economiaefinancas/e-imediato-pens-o-alimenticia-vinculada-a-salario-minimo-tem-que-ser-paga-com-novo-valor-em-janeiro-1.1098585?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnKyzmnBkayy3e8k3AtyMCi_SI4CKHhIctD1IRMIdKAFitfE2shg3OxjLkylo_aem_WQFJBiXD7ltx1oLhwOja7g",
          ctaLabel: "Acessar publicação",
        },
        {
          category: "news",
          title: "Abandono afetivo de crianças e adolescentes autistas",
          description:
            "Entrevista ao Estado de Minas, no Dia Mundial de Conscientização sobre o Autismo, a respeito do abandono afetivo de crianças e adolescentes.",
          source: "Estado de Minas",
          thumbnail: "/images/imprensa/abandono-efetivo-de-crianas-autistas.png",
          href: "https://www.em.com.br/gerais/2026/04/7389246-os-desafios-de-quem-vive-para-cuidar.html",
          ctaLabel: "Acessar publicação",
        },
        {
          category: "news",
          title: "Guarda compartilhada nas decisões judiciais",
          description: "Entrevista para o jornal Edição do Brasil sobre guarda compartilhada.",
          source: "Edição do Brasil",
          thumbnail:
            "/images/imprensa/guarda-compartilhada-decisoes-judiciais-edicao-do-brasil.png",
          href: "https://edicaodobrasil.com.br/destaques/guarda-compartilhada-se-torna-maioria-nas-decisoes-judiciais/",
          ctaLabel: "Acessar publicação",
        },
        // {
        //   category: "news",
        //   title: "Mutirão de orientações para mulheres na Defensoria Pública de MG",
        //   description: "Defensoria Pública de Minas realiza hoje ação a partir das 9 horas.",
        //   source: "Globoplay",
        //   thumbnail:
        //     "/images/imprensa/mutirao-orientacoes-mulheres-defensoria-publica-mg-globoplay.png",
        //   href: "https://globoplay.globo.com/v/14422533/",
        //   ctaLabel: "Acessar publicação",
        // },
      ],
    },
  },
} satisfies SiteContent;
