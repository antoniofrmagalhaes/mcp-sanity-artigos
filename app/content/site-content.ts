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

export type TestimonialItem = {
  name: string;
  role: string;
  content: string;
};

export type ArticlePreviewItem = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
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
        title: string;
        description: string;
        cta: {
          label: string;
          href: string;
        };
        highlights: string[];
      };
      featureCards: {
        eyebrow: string;
        title: string;
        items: FeatureItem[];
      };
      profileSplit: {
        name: string;
        role: string;
        summary: string;
        paragraphs: string[];
        imageAlt: string;
      };
      asymmetricServiceGrid: {
        topLeft: FeatureItem;
        topRight: {
          eyebrow: string;
          title: string;
        };
        bottomCards: FeatureItem[];
      };
      texturedMessageBand: {
        eyebrow: string;
        title: string;
        description: string;
      };
      testimonials: {
        eyebrow: string;
        title: string;
        description: string;
        items: TestimonialItem[];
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
        title: string;
        description: string;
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
    article: {
      dummy: {
        eyebrow: string;
        title: string;
        descriptionPrefix: string;
        backLabel: string;
        backHref: string;
      };
    };
  };
};

export const siteContent = {
  layout: {
    metadata: {
      title: "Nathalia | Registro de Marca",
      description: "Landing page para atendimento jurídico em registro de marcas.",
    },
    announcementBar: {
      phone: "+55 11 99411-6666",
      email: "carloseduardo@carlosgonzalez.com.br",
    },
    header: {
      logoAlt: "Nathalia Advocacia",
      navItems: [
        { href: "#", label: "Início" },
        { href: "#", label: "Serviços" },
        { href: "#", label: "Sobre Nós" },
        { href: "#", label: "Contato" },
      ],
      cta: {
        label: "Agendar Consulta",
        href: "#",
      },
    },
    footer: {
      logoAlt: "Nathalia Advocacia",
      description:
        "Soluções jurídicas de excelência, focadas em proteger seus interesses e garantir um futuro seguro e tranquilo.",
      socialItems: ["ig", "wa", "✉"],
      columns: {
        services: [
          "Direito Civil",
          "Direito do Trabalho",
          "Direito do Consumidor",
          "Regularização de Imóveis",
          "Direito de Família",
          "Direito Empresarial",
        ],
        explore: ["Sobre nós", "Por que nos escolher?", "Blog", "Contato"],
      },
      contactItems: [
        { label: "Horário", value: "Seg-Sex 08:00-18:00" },
        { label: "Telefone", value: "+55 12 98829-7625" },
        { label: "Email", value: "Bruna-larissa2@hotmail.com" },
      ],
    },
  },
  pages: {
    home: {
      hero: {
        title: "Soluções jurídicas sem fronteiras.",
        description: "Atendimento jurídico claro, humano e eficiente.",
        cta: {
          label: "Entre em contato",
          href: "#",
        },
        highlights: [
          "Soluções Personalizadas",
          "Compromisso com a Ética",
          "Experiência Comprovada",
        ],
      },
      featureCards: {
        eyebrow: "Afaste-se dos riscos do Brasil",
        title: "Vantagens de ter estruturas internacionais",
        items: [
          {
            title: "Afaste-se dos riscos do Brasil",
            description: "Esteja exposto a uma economia forte.",
          },
          {
            title: "Liberdade para organizar a sucessão",
            description:
              "Não precisa seguir a regra da legítima e disponível do Brasil.",
          },
          {
            title: "Esteja exposto à economia e moeda forte",
            description:
              "Estabilidade econômica e investimentos em moeda forte aumentam a rentabilidade e seu patrimônio",
          },
          {
            title: "Proteja seu núcleo familiar",
            description:
              "De novos casamentos ou divórcios de qualquer membros da família",
          },
        ],
      },
      profileSplit: {
        name: "Carlos Gonzalez",
        role: "Trusted Advisor | Advogado",
        summary:
          "Advogado especialista em Planejamento Patrimonial e Sucessório. Graduado em Direito e Pósgraduado em Direito Tributário. Membro efetivo da Comissão Internacional Planejamento Patrimonial da ABA - Associação Brasileira de Advogados.",
        paragraphs: [
          "Criação estratégica de estruturas offshore (Trusts, Foundation Companies e Offshores) para proteção e sucessão patrimonial envolvendo alto valor em diversas jurisdições.",
          "Experiência com planejamento e estruturação jurídica patrimonial nacional e internacional, bem como assessoramento de operações no mercado financeiro e de investimentos, incluindo renda fixa, ações, derivativos câmbio, Cessão de Uso (royalties)",
          "Elaboração de contratos empresariais, bem como contratos societários para constituição, alteração e extinção de empresas, reorganização societária, acordo de sócios/acionistas, governança e sucessão familiar.",
        ],
        imageAlt: "Retrato profissional",
      },
      asymmetricServiceGrid: {
        topLeft: {
          title: "Disponibilidade para contato",
          description:
            "Atendimento personalizado, adaptado às suas demandas específicas. Atendimento flexível para casos de urgências e imprevistos.",
        },
        topRight: {
          eyebrow: "O que oferecemos?",
          title:
            "Conveniência e disponibilidade: Serviços jurídicos sob medida para você",
        },
        bottomCards: [
          {
            title: "Prioridade na Resolução de Demandas",
            description:
              "Entendemos a sua necessidade e temos o compromisso de atender à sua solicitação, prezando a qualidade e eficiência",
          },
          {
            title: "Centralização de Serviços",
            description:
              "Elaboramos o plano estratégico e conduzimos todas as etapas de execução para entregar resultado",
          },
          {
            title: "Economia de Tempo",
            description:
              "Equipe cuida de todas as etapas jurídicas, desde o planejamento até a execução. Você não gasta seu tempo, fazemos por você.",
          },
        ],
      },
      texturedMessageBand: {
        eyebrow: "Lembre-se",
        title: "Seu tempo é importante.",
        description:
          "Preparamos e executamos todas as etapas para que você não precise se preocupar.",
      },
      testimonials: {
        eyebrow: "Depoimentos",
        title: "Confiança construída em cada atendimento",
        description:
          "Experiências reais de clientes que buscaram condução jurídica com clareza, estratégia e atenção aos detalhes.",
        items: [
          {
            name: "Mariana T.",
            role: "Empresária",
            content:
              "Recebi um atendimento extremamente cuidadoso e estratégico. O processo foi conduzido com clareza do início ao fim, e isso trouxe tranquilidade para tomar decisões importantes.",
          },
          {
            name: "Renato A.",
            role: "Investidor",
            content:
              "A assessoria foi objetiva, sofisticada e muito bem estruturada. Minha demanda exigia precisão técnica e senti segurança em cada etapa do trabalho.",
          },
          {
            name: "Patrícia S.",
            role: "Executiva",
            content:
              "O diferencial está na disponibilidade e na forma como tudo é explicado. Não foi apenas um serviço jurídico, foi uma condução estratégica de confiança.",
          },
          {
            name: "Fernando M.",
            role: "Empresário",
            content:
              "A equipe conseguiu organizar um cenário complexo de forma simples para mim. O atendimento foi ágil, elegante e sempre muito atento aos detalhes.",
          },
          {
            name: "Camila R.",
            role: "Médica",
            content:
              "Fiquei impressionada com o padrão de comunicação e com a sensação de acompanhamento próximo. Tudo foi tratado com seriedade e muita sensibilidade.",
          },
          {
            name: "Gustavo L.",
            role: "Diretor financeiro",
            content:
              "Precisávamos de uma condução jurídica que unisse técnica e agilidade. O resultado foi excelente, com organização impecável e respostas muito rápidas.",
          },
        ],
      },
      articlePreviewCarousel: {
        eyebrow: "Artigos",
        title: "Conteúdos para orientar decisões com mais clareza",
        description:
          "Uma seleção de leituras objetivas sobre patrimônio, sucessão, estrutura jurídica e prevenção de riscos.",
        viewAll: {
          label: "Ver todos",
          href: "/artigos/artigo-exemplo",
        },
        readMoreLabel: "Leia mais",
        items: [
          {
            slug: "planejamento-patrimonial-internacional",
            category: "Planejamento patrimonial",
            title:
              "Como estruturar a proteção patrimonial com visão internacional",
            excerpt:
              "Entenda os principais critérios para organizar patrimônio com segurança jurídica, previsibilidade e estratégia de longo prazo.",
          },
          {
            slug: "sucessao-familiar-sem-conflitos",
            category: "Sucessão familiar",
            title:
              "Caminhos para uma sucessão familiar mais clara e menos conflituosa",
            excerpt:
              "Uma boa estrutura sucessória reduz atritos, preserva patrimônio e dá clareza para decisões relevantes da família.",
          },
          {
            slug: "holdings-e-governanca",
            category: "Estrutura societária",
            title:
              "Holdings, governança e organização jurídica para decisões mais seguras",
            excerpt:
              "Veja como alinhar governança, contratos e estratégia patrimonial em uma estrutura mais eficiente e controlada.",
          },
          {
            slug: "protecao-patrimonial-empresarial",
            category: "Empresarial",
            title:
              "Proteção patrimonial empresarial: o que revisar antes de crescer",
            excerpt:
              "Expandir com segurança exige olhar para riscos societários, instrumentos contratuais e desenho patrimonial adequado.",
          },
          {
            slug: "contratos-que-previnem-litigos",
            category: "Contratos",
            title:
              "Contratos bem estruturados como ferramenta real de prevenção de litígios",
            excerpt:
              "Mais do que formalidade, contratos consistentes reduzem ruído operacional e fortalecem relações negociais.",
          },
          {
            slug: "atendimento-juridico-estrategico",
            category: "Estratégia jurídica",
            title:
              "O valor de um atendimento jurídico estratégico desde o primeiro contato",
            excerpt:
              "Clareza, disponibilidade e visão de negócio mudam a qualidade da condução jurídica e o resultado para o cliente.",
          },
        ],
      },
      backgroundCta: {
        title: "Você merece uma defesa que entende o valor do seu tempo",
        description:
          "Atendimento humanizado focado em encerrar conflitos de forma definitiva e equilibrada.",
        cta: {
          label: "Marcar Consulta",
          href: "#",
        },
      },
      contact: {
        eyebrow: "Entre em contato",
        title: "Fale com nossa equipe e receba orientação jurídica sob medida",
        description:
          "Estruturamos seu atendimento com clareza, agilidade e atenção aos detalhes para que você tenha segurança desde o primeiro contato.",
        infoItems: [
          { label: "Telefone", value: "+55 11 99411-6666" },
          { label: "E-mail", value: "carloseduardo@carlosgonzalez.com.br" },
          { label: "Atendimento", value: "Segunda a sexta, 08h às 18h" },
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
    article: {
      dummy: {
        eyebrow: "Artigo",
        title: "Conteúdo em preparação",
        descriptionPrefix: "Esta é uma rota dummy para o artigo",
        backLabel: "Voltar para a home",
        backHref: "/",
      },
    },
  },
} satisfies SiteContent;
