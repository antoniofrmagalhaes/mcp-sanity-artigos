export const SITE_PAGE_KEYS = [
  "home",
  "services",
  "about",
  "mediaAppearances",
  "articles",
  "contact",
  "booking",
  "privacyPolicy",
] as const;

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

export const SERVICES_SECTION_KEYS = [
  "servicesMain",
  "servicesCta",
  "contact",
] as const;

export const ABOUT_SECTION_KEYS = [
  "aboutHero",
  "aboutPrinciples",
  "aboutProcess",
  "aboutPresence",
  "aboutBook",
  "aboutInstitutional",
  "aboutCta",
] as const;
export const MEDIA_APPEARANCES_SECTION_KEYS = ["mediaHero", "mediaList"] as const;
export const ARTICLES_SECTION_KEYS = ["articlesHero", "articlesList"] as const;
export const CONTACT_SECTION_KEYS = ["contact"] as const;
export const BOOKING_SECTION_KEYS = ["bookingMain"] as const;
export const PRIVACY_POLICY_SECTION_KEYS = ["privacyMain"] as const;

export const HOME_SECTION_VARIANTS = [
  "default",
  "v1",
  "v2",
  "v3",
  "v4",
  "v5",
  "v6",
  "v7",
  "v8",
  "v9",
  "v10",
  "v11",
  "v12",
  "v13",
  "v14",
  "v15",
] as const;
export const DEFAULT_SECTION_VARIANTS = ["default"] as const;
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
export const HOME_HERO_DIVIDER_STYLES = [
  "none",
  "authority-rule",
  "highlight-cards",
  "highlight-cards-split",
  "highlight-cards-outline",
  "highlight-band-dark",
  "highlight-list-minimal",
  "icon-repeat-band",
  "icon-repeat-band-dark",
  "icon-repeat-strip-thin",
  "editorial-triptych",
  "asymmetric-highlight-panel",
] as const;

export type SitePageKey = (typeof SITE_PAGE_KEYS)[number];
export type HomeSectionKey = (typeof HOME_SECTION_KEYS)[number];
export type ServicesSectionKey = (typeof SERVICES_SECTION_KEYS)[number];
export type AboutSectionKey = (typeof ABOUT_SECTION_KEYS)[number];
export type MediaAppearancesSectionKey = (typeof MEDIA_APPEARANCES_SECTION_KEYS)[number];
export type ArticlesSectionKey = (typeof ARTICLES_SECTION_KEYS)[number];
export type ContactSectionKey = (typeof CONTACT_SECTION_KEYS)[number];
export type BookingSectionKey = (typeof BOOKING_SECTION_KEYS)[number];
export type PrivacyPolicySectionKey = (typeof PRIVACY_POLICY_SECTION_KEYS)[number];
export type StyleSectionKey =
  | HomeSectionKey
  | ServicesSectionKey
  | AboutSectionKey
  | MediaAppearancesSectionKey
  | ArticlesSectionKey
  | ContactSectionKey
  | BookingSectionKey
  | PrivacyPolicySectionKey;
export type HomeSectionVariant = (typeof HOME_SECTION_VARIANTS)[number];
export type StyleSectionVariant = HomeSectionVariant | "business";
export type HomeLayoutPattern = (typeof HOME_LAYOUT_PATTERNS)[number];
export type HomeLayoutColorToken = (typeof HOME_LAYOUT_COLOR_TOKENS)[number];
export type HomeLayoutPalette = Record<HomeLayoutColorToken, string>;
export type HomeHeroDividerStyle = (typeof HOME_HERO_DIVIDER_STYLES)[number];
export type StyleSectionBackgroundStyle = "none" | "foco" | "fill" | "background";

export type StyleSectionLayoutConfig = {
  backgroundStyle: StyleSectionBackgroundStyle;
  key: StyleSectionKey;
  enabled: boolean;
  order: number;
  variant: StyleSectionVariant;
  showDivider: boolean;
  enableFixedHeightTruncation?: boolean;
};

export type HomeSectionLayoutConfig = StyleSectionLayoutConfig & {
  key: HomeSectionKey;
  variant: HomeSectionVariant;
};

export type SiteGlobalStyleConfig = {
  pattern: HomeLayoutPattern;
  parallaxEnabled: boolean;
  colorPalette: HomeLayoutPalette;
  header: {
    type: "normal" | "sticky";
    vector:
      | "logo_letras_branco_coruja_dourada.svg"
      | "logo_letras_brancas_coruja_dourado_fosco.svg"
      | "logo_letras_f7f4ef_coruja_dourada.svg"
      | "logo_letras_bege_dourado_fosco_coruja_dourado_fosco.svg"
      | "logo.svg"
      | "logo_letras_custom_coruja_custom.svg";
  };
  bottom: {
    style: "default";
    backgroundStyle: "none" | "foco" | "fill";
  };
};

export type PageHeroStyleConfig = {
  backgroundStyle: "none" | "foco" | "fill";
  backgroundToken: HomeLayoutColorToken;
  dividerStyle: HomeHeroDividerStyle;
};

export type HomePageStylePreset = {
  page: "home";
  hero: PageHeroStyleConfig;
  sections: HomeSectionLayoutConfig[];
};

export type GenericPageStylePreset = {
  page: Exclude<SitePageKey, "home">;
  sections: StyleSectionLayoutConfig[];
};

export type SiteStylePreset = {
  version: 2;
  global: SiteGlobalStyleConfig;
  pages: {
    home: HomePageStylePreset;
    services: GenericPageStylePreset & { page: "services" };
    about: GenericPageStylePreset & { page: "about" };
    mediaAppearances: GenericPageStylePreset & { page: "mediaAppearances" };
    articles: GenericPageStylePreset & { page: "articles" };
    contact: GenericPageStylePreset & { page: "contact" };
    booking: GenericPageStylePreset & { page: "booking" };
    privacyPolicy: GenericPageStylePreset & { page: "privacyPolicy" };
  };
};

export type SitePagePreset = SiteStylePreset["pages"][SitePageKey];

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

export const HOME_HERO_DIVIDER_STYLE_OPTIONS: Array<{
  label: string;
  value: HomeHeroDividerStyle;
}> = [
  { value: "none", label: "Sem" },
  { value: "authority-rule", label: "Linha authority" },
  { value: "highlight-cards", label: "Painel de destaques" },
  { value: "highlight-cards-split", label: "Cards destacados" },
  { value: "highlight-cards-outline", label: "Cards em contorno" },
  { value: "highlight-band-dark", label: "Faixa escura" },
  { value: "highlight-list-minimal", label: "Lista minimalista" },
  { value: "icon-repeat-band", label: "Faixa com icone repetido" },
  { value: "icon-repeat-band-dark", label: "Faixa escura com icone repetido" },
  { value: "icon-repeat-strip-thin", label: "Faixa ornamental fina" },
  { value: "editorial-triptych", label: "Triptico editorial" },
  { value: "asymmetric-highlight-panel", label: "Painel assimetrico" },
];

export const DEFAULT_SECTION_BACKGROUND_STYLE_OPTIONS: Array<{
  label: string;
  value: StyleSectionBackgroundStyle;
}> = [
  { value: "none", label: "Sem" },
  { value: "foco", label: "Foco" },
];

export type StyleSectionConfigDefinition = {
  key: StyleSectionKey;
  label: string;
  configKey: string;
  variants: Array<{
    value: StyleSectionVariant;
    label: string;
  }>;
  backgroundStyles?: Array<{
    label: string;
    value: StyleSectionBackgroundStyle;
  }>;
  divider?: {
    visibleByDefault: boolean;
  };
};

export type SitePageDefinition = {
  description: string;
  key: SitePageKey;
  label: string;
  pathname: string;
  title: string;
};

export const SITE_PAGE_DEFINITIONS: SitePageDefinition[] = [
  {
    key: "home",
    label: "Home",
    pathname: "/",
    title: "Preset da home",
    description:
      "Controle layout, ordem e variacoes da home em uma estrutura unica de preview.",
  },
  {
    key: "services",
    label: "Servicos",
    pathname: "/servicos",
    title: "Preset de servicos",
    description: "Controle ordem, variacoes e superfices da pagina de servicos.",
  },
  {
    key: "about",
    label: "Sobre",
    pathname: "/sobre",
    title: "Preset da pagina sobre",
    description: "Controle variacoes e superfices da pagina sobre.",
  },
  {
    key: "mediaAppearances",
    label: "Imprensa",
    pathname: "/imprensa",
    title: "Preset da imprensa",
    description: "Controle hierarquia visual e superfices da pagina de imprensa.",
  },
  {
    key: "articles",
    label: "Artigos",
    pathname: "/artigos",
    title: "Preset de artigos",
    description: "Controle hierarquia visual e superfices da listagem de artigos.",
  },
  {
    key: "contact",
    label: "Contato",
    pathname: "/contato",
    title: "Preset de contato",
    description: "Controle os estilos aplicados a pagina de contato.",
  },
  {
    key: "booking",
    label: "Agendamento",
    pathname: "/agendar-consulta",
    title: "Preset de agendamento",
    description: "Controle os estilos aplicados a pagina de agendamento.",
  },
  {
    key: "privacyPolicy",
    label: "Privacidade",
    pathname: "/politica-de-privacidade",
    title: "Preset de politica de privacidade",
    description: "Controle o estilo da pagina institucional de privacidade.",
  },
];

export const HOME_SECTION_DEFINITIONS: StyleSectionConfigDefinition[] = [
  {
    key: "hero",
    label: "Hero",
    configKey: "home-hero",
    variants: [
      { value: "default", label: "Padrao" },
      { value: "v1", label: "Editorial" },
      { value: "v2", label: "Editorial com imagem em destaque" },
      { value: "v3", label: "Editorial com video de fundo" },
      { value: "v4", label: "Editorial com video de fundo 15mb" },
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
      { value: "default", label: "Classico" },
      { value: "v1", label: "Editorial badge" },
      { value: "v2", label: "Coluna de acento" },
      { value: "v3", label: "Painel de citacao" },
      { value: "v4", label: "Faixa institucional" },
      { value: "v5", label: "Assinatura lateral" },
      { value: "v6", label: "Chip editorial" },
      { value: "v7", label: "Kicker lateral" },
      { value: "v8", label: "Moldura interna" },
      { value: "v9", label: "Regra ornamental" },
      { value: "v10", label: "Cartao de contexto" },
      { value: "v11", label: "Canto em destaque" },
      { value: "v12", label: "Selo flutuante" },
      { value: "v13", label: "Ribbon de atuacao" },
      { value: "v14", label: "Arquivo editorial" },
      { value: "v15", label: "Pilhas de divisores" },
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
      { value: "v3", label: "Lista numerada" },
      { value: "v4", label: "Grid premium" },
      { value: "v5", label: "Editorial centralizado" },
      { value: "v6", label: "Split com cards" },
      { value: "v7", label: "Grid escuro" },
      { value: "v8", label: "Cards minimalistas" },
      { value: "v9", label: "Lista alternada" },
      { value: "v10", label: "Primeiro destaque" },
      { value: "v11", label: "Faixas centralizadas" },
      { value: "v12", label: "Sidebar com cards" },
      { value: "v13", label: "Caixas segmentadas escuras" },
      { value: "v14", label: "Caixas segmentadas claras" },
      { value: "v15", label: "Caixas segmentadas claras animado" },
    ],
    divider: { visibleByDefault: false },
  },
];

const DEFAULT_SECTION_VARIANT_OPTIONS = [{ value: "default", label: "Padrao" }] as const;

export const PAGE_SECTION_DEFINITIONS: Record<SitePageKey, StyleSectionConfigDefinition[]> = {
  home: HOME_SECTION_DEFINITIONS,
  services: [
    {
      key: "servicesMain",
      label: "Servicos principal",
      configKey: "services-main",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
    {
      key: "servicesCta",
      label: "Servicos CTA",
      configKey: "services-cta",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
    {
      key: "contact",
      label: "Contato",
      configKey: "home-contact",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
  ],
  about: [
    {
      key: "aboutHero",
      label: "Sobre abertura",
      configKey: "about-hero",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
    {
      key: "aboutPrinciples",
      label: "Forma de atuacao",
      configKey: "about-principles",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
    {
      key: "aboutProcess",
      label: "Como o trabalho acontece",
      configKey: "about-process",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
    {
      key: "aboutPresence",
      label: "Atuacao para alem do processo",
      configKey: "about-presence",
      variants: [
        { value: "default", label: "Padrao" },
        { value: "v1", label: "Filmstrip editorial" },
        { value: "v2", label: "Galeria parallax dupla" },
        { value: "v3", label: "Split com galeria vertical" },
        { value: "v4", label: "Mosaico editorial" },
        { value: "v5", label: "Timeline institucional" },
      ],
      divider: { visibleByDefault: false },
    },
    {
      key: "aboutBook",
      label: "Livro destaque",
      configKey: "about-book",
      variants: [
        { value: "default", label: "Banner authority 01" },
        { value: "v1", label: "Banner authority 02" },
        { value: "v2", label: "Banner authority 03" },
        { value: "v3", label: "Banner authority 04" },
        { value: "v4", label: "Banner authority 05" },
        { value: "v5", label: "Secao padrao 01" },
        { value: "v6", label: "Secao padrao 02" },
        { value: "v7", label: "Secao padrao 03" },
        { value: "v8", label: "Secao padrao 04" },
        { value: "v9", label: "Secao padrao 05" },
      ],
      divider: { visibleByDefault: false },
    },
    {
      key: "aboutInstitutional",
      label: "Direcao institucional",
      configKey: "about-institutional",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
    {
      key: "aboutCta",
      label: "Sobre chamada final",
      configKey: "about-cta",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
  ],
  mediaAppearances: [
    {
      key: "mediaHero",
      label: "Imprensa capa",
      configKey: "media-hero",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
    {
      key: "mediaList",
      label: "Imprensa listagem",
      configKey: "media-list",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
  ],
  articles: [
    {
      key: "articlesHero",
      label: "Artigos capa",
      configKey: "articles-hero",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
    {
      key: "articlesList",
      label: "Artigos listagem",
      configKey: "articles-list",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
  ],
  contact: [
    {
      key: "contact",
      label: "Contato",
      configKey: "home-contact",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
  ],
  booking: [
    {
      key: "bookingMain",
      label: "Agendamento",
      configKey: "booking-main",
      variants: [...DEFAULT_SECTION_VARIANT_OPTIONS],
      divider: { visibleByDefault: false },
    },
  ],
  privacyPolicy: [
    {
      key: "privacyMain",
      label: "Privacidade principal",
      configKey: "privacy-main",
      variants: [
        { value: "default", label: "Padrao editorial" },
        { value: "business", label: "Business estruturado" },
        { value: "v1", label: "Editorial em colunas" },
        { value: "v2", label: "Painel institucional" },
        { value: "v3", label: "Guia lateral" },
      ],
      backgroundStyles: [
        { value: "none", label: "Sem" },
        { value: "foco", label: "Foco" },
        { value: "fill", label: "Fill" },
      ],
    },
  ],
};

const pageDefinitionByPathname = new Map(
  SITE_PAGE_DEFINITIONS.map((definition) => [definition.pathname, definition.key]),
);

export function getPageKeyFromPathname(pathname: string): SitePageKey {
  return pageDefinitionByPathname.get(pathname) ?? "home";
}

export function getPageDefinition(pageKey: SitePageKey) {
  return SITE_PAGE_DEFINITIONS.find((definition) => definition.key === pageKey);
}

export function getSectionDefinitionsForPage(pageKey: SitePageKey) {
  return PAGE_SECTION_DEFINITIONS[pageKey];
}
