export const HOME_SECTION_KEYS = [
  "hero",
  "featureCards",
  "profileSplit",
  "services",
  "messageBand",
  "testimonials",
  "articles",
  "backgroundCta",
  "contact",
  "faq",
] as const;

export const HOME_SECTION_VARIANTS = ["default", "v1", "v2", "v3"] as const;

export type HomeSectionKey = (typeof HOME_SECTION_KEYS)[number];
export type HomeSectionVariant = (typeof HOME_SECTION_VARIANTS)[number];

export type HomeSectionLayoutConfig = {
  key: HomeSectionKey;
  enabled: boolean;
  order: number;
  variant: HomeSectionVariant;
};

export type HomeLayoutPreset = {
  version: 1;
  page: "home";
  sections: HomeSectionLayoutConfig[];
};

export type HomeSectionConfigDefinition = {
  key: HomeSectionKey;
  label: string;
  configKey: string;
  variants: Array<{
    value: HomeSectionVariant;
    label: string;
  }>;
  divider?: {
    visibleByDefault: boolean;
  };
};

export const HOME_SECTION_DEFINITIONS: HomeSectionConfigDefinition[] = [
  {
    key: "hero",
    label: "Hero",
    configKey: "home-hero",
    variants: [
      { value: "default", label: "Padrao" },
      { value: "v1", label: "Editorial" },
      { value: "v2", label: "Imagem em destaque" },
    ],
  },
  {
    key: "featureCards",
    label: "Cards de destaque",
    configKey: "home-feature-cards",
    variants: [{ value: "default", label: "Padrao" }],
    divider: { visibleByDefault: true },
  },
  {
    key: "profileSplit",
    label: "Sobre",
    configKey: "home-profile",
    variants: [
      { value: "default", label: "Padrao" },
      { value: "v1", label: "Imagem primeiro" },
    ],
    divider: { visibleByDefault: true },
  },
  {
    key: "services",
    label: "Servicos",
    configKey: "home-services",
    variants: [
      { value: "default", label: "Assimetricos" },
      { value: "v1", label: "Stacked" },
    ],
    divider: { visibleByDefault: false },
  },
  {
    key: "messageBand",
    label: "Faixa institucional",
    configKey: "home-message-band",
    variants: [{ value: "default", label: "Padrao" }],
    divider: { visibleByDefault: false },
  },
  {
    key: "testimonials",
    label: "Depoimentos",
    configKey: "home-testimonials",
    variants: [
      { value: "default", label: "Carousel" },
      { value: "v1", label: "Split" },
    ],
    divider: { visibleByDefault: true },
  },
  {
    key: "articles",
    label: "Artigos",
    configKey: "home-article-preview",
    variants: [{ value: "default", label: "Padrao" }],
    divider: { visibleByDefault: false },
  },
  {
    key: "backgroundCta",
    label: "Chamada final",
    configKey: "home-background-cta",
    variants: [
      { value: "default", label: "Centralizado" },
      { value: "v1", label: "Card lateral" },
    ],
    divider: { visibleByDefault: false },
  },
  {
    key: "contact",
    label: "Contato",
    configKey: "home-contact",
    variants: [{ value: "default", label: "Padrao" }],
    divider: { visibleByDefault: false },
  },
  {
    key: "faq",
    label: "FAQ",
    configKey: "home-faq",
    variants: [
      { value: "default", label: "Lista" },
      { value: "v1", label: "Centralizado" },
    ],
  },
];
