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

export const HOME_SECTION_VARIANTS = ["default", "v1", "v2", "v3", "v4"] as const;
export const HOME_LAYOUT_PATTERNS = [
  "none",
  "editorial-grid",
  "dot-pattern",
  "soft-grain",
  "fine-lines",
  "contour-lines",
  "identidade-visual",
] as const;
export const HOME_LAYOUT_COLOR_TOKENS = [
  "trust",
  "lightness",
  "elegance",
  "humanity",
  "transparency",
  "background",
  "cardWarm",
] as const;

export type HomeSectionKey = (typeof HOME_SECTION_KEYS)[number];
export type HomeSectionVariant = (typeof HOME_SECTION_VARIANTS)[number];
export type HomeLayoutPattern = (typeof HOME_LAYOUT_PATTERNS)[number];
export type HomeLayoutColorToken = (typeof HOME_LAYOUT_COLOR_TOKENS)[number];
export type HomeLayoutPalette = Record<HomeLayoutColorToken, string>;

export type HomeSectionLayoutConfig = {
  backgroundStyle: "none" | "foco";
  key: HomeSectionKey;
  enabled: boolean;
  order: number;
  variant: HomeSectionVariant;
  showDivider: boolean;
};

export type HomeLayoutPreset = {
  version: 1;
  page: "home";
  pattern: HomeLayoutPattern;
  parallaxEnabled: boolean;
  colorPalette: HomeLayoutPalette;
  hero: {
    backgroundStyle: "none" | "foco" | "fill";
    backgroundToken: HomeLayoutColorToken;
  };
  header: {
    type: "normal" | "sticky";
  };
  bottom: {
    style: "default";
    backgroundStyle: "none" | "foco" | "fill";
  };
  sections: HomeSectionLayoutConfig[];
};

export const HOME_LAYOUT_PATTERN_OPTIONS: Array<{
  label: string;
  value: HomeLayoutPattern;
}> = [
  { label: "Sem padrao", value: "none" },
  { label: "Grade editorial", value: "editorial-grid" },
  { label: "Pontilhado", value: "dot-pattern" },
  { label: "Grao suave", value: "soft-grain" },
  { label: "Linhas finas", value: "fine-lines" },
  { label: "Linhas de contorno", value: "contour-lines" },
  { label: "Identidade visual", value: "identidade-visual" },
];

export const HOME_LAYOUT_COLOR_TOKEN_OPTIONS: Array<{
  description: string;
  defaultHex: string;
  label: string;
  value: HomeLayoutColorToken;
}> = [
  {
    value: "trust",
    label: "Authority",
    defaultHex: "#24443e",
    description: "Header, footer, dark panels",
  },
  {
    value: "lightness",
    label: "Secondary dark",
    defaultHex: "#365650",
    description: "Secondary dark text and support",
  },
  {
    value: "elegance",
    label: "Gold accent",
    defaultHex: "#a0805d",
    description: "Labels, icons and secondary actions",
  },
  {
    value: "humanity",
    label: "Sand accent",
    defaultHex: "#cbaa8b",
    description: "Dividers, soft accents and borders",
  },
  {
    value: "transparency",
    label: "Light text",
    defaultHex: "#f7f4ef",
    description: "Text on dark surfaces",
  },
  {
    value: "background",
    label: "Page background",
    defaultHex: "#f7f1e8",
    description: "Main page background",
  },
  {
    value: "cardWarm",
    label: "Standard card",
    defaultHex: "#e8dccb",
    description: "Default light cards and framed panels",
  },
];

export const DEFAULT_HOME_LAYOUT_PALETTE: HomeLayoutPalette = {
  trust: "#24443e",
  lightness: "#365650",
  elegance: "#a0805d",
  humanity: "#cbaa8b",
  transparency: "#f7f4ef",
  background: "#f7f1e8",
  cardWarm: "#e8dccb",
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
      { value: "v2", label: "Editorial com imagem em destaque" },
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
      { value: "v1", label: "Cartoes quentes" },
      { value: "v2", label: "Painel escuro" },
      { value: "v3", label: "Editorial numerado" },
      { value: "v4", label: "Grade premium" },
    ],
  },
];
