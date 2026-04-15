import { z } from "zod";
import defaultHomeLayoutPresetJson from "./default-home-layout-preset.json";
import defaultSiteStylePresetJson from "./default-site-style-preset.json";
import {
  DEFAULT_SECTION_BACKGROUND_STYLE_OPTIONS,
  DEFAULT_HOME_LAYOUT_PALETTE,
  HOME_HERO_DIVIDER_STYLES,
  HOME_LAYOUT_COLOR_TOKENS,
  HOME_LAYOUT_PATTERNS,
  HOME_SECTION_KEYS,
  HOME_SECTION_VARIANTS,
  PAGE_SECTION_DEFINITIONS,
  SITE_PAGE_KEYS,
  type HomePageStylePreset,
  type HomeSectionKey,
  type HomeSectionLayoutConfig,
  type HomeSectionVariant,
  type SitePageKey,
  type SitePagePreset,
  type SiteStylePreset,
  type StyleSectionConfigDefinition,
  type StyleSectionBackgroundStyle,
  type StyleSectionKey,
  type StyleSectionLayoutConfig,
  type StyleSectionVariant,
} from "./config";

const siteSectionLayoutConfigSchema = z.object({
  backgroundStyle: z.enum(["none", "foco", "fill", "background"]).optional(),
  key: z.string(),
  enabled: z.boolean(),
  order: z.number().int(),
  variant: z.string(),
  showDivider: z.boolean().optional(),
  enableFixedHeightTruncation: z.boolean().optional(),
});

const heroSchema = z.object({
  backgroundStyle: z.enum(["none", "foco", "fill"]),
  backgroundToken: z.enum(HOME_LAYOUT_COLOR_TOKENS),
  dividerStyle: z.enum(HOME_HERO_DIVIDER_STYLES).optional(),
});

const pagePresetSchema = z.object({
  page: z.enum(SITE_PAGE_KEYS),
  sections: z.array(siteSectionLayoutConfigSchema),
});

const siteStylePresetSchema = z.object({
  version: z.literal(2),
  global: z.object({
    pattern: z.enum(HOME_LAYOUT_PATTERNS),
    parallaxEnabled: z.boolean(),
    colorPalette: z.record(z.enum(HOME_LAYOUT_COLOR_TOKENS), z.string()),
    header: z.object({
      type: z.enum(["normal", "sticky"]),
      vector: z
        .enum([
          "logo_letras_branco_coruja_dourada.svg",
          "logo_letras_brancas_coruja_dourado_fosco.svg",
          "logo_letras_f7f4ef_coruja_dourada.svg",
          "logo_letras_bege_dourado_fosco_coruja_dourado_fosco.svg",
          "logo.svg",
          "logo_letras_custom_coruja_custom.svg",
        ])
        .optional(),
    }),
    bottom: z.object({
      style: z.literal("default"),
      backgroundStyle: z.enum(["none", "foco", "fill"]),
    }),
  }),
  pages: z.object({
    home: pagePresetSchema.extend({
      page: z.literal("home"),
      hero: heroSchema,
    }),
    services: pagePresetSchema.extend({
      page: z.literal("services"),
    }),
    about: pagePresetSchema
      .extend({
        page: z.literal("about"),
      })
      .optional(),
    mediaAppearances: pagePresetSchema.extend({
      page: z.literal("mediaAppearances"),
    }),
    articles: pagePresetSchema.extend({
      page: z.literal("articles"),
    }),
    contact: pagePresetSchema.extend({
      page: z.literal("contact"),
    }),
    booking: pagePresetSchema.extend({
      page: z.literal("booking"),
    }),
    privacyPolicy: pagePresetSchema.extend({
      page: z.literal("privacyPolicy"),
    }),
  }),
});

const legacyHomeSectionLayoutConfigSchema = z.object({
  backgroundStyle: z.enum(["none", "foco"]).optional(),
  key: z.enum(HOME_SECTION_KEYS),
  enabled: z.boolean(),
  order: z.number().int(),
  variant: z.enum(HOME_SECTION_VARIANTS),
  showDivider: z.boolean().optional(),
  enableFixedHeightTruncation: z.boolean().optional(),
});

const legacyHomeLayoutPresetSchema = z.object({
  version: z.literal(1),
  page: z.literal("home"),
  pattern: z.enum(HOME_LAYOUT_PATTERNS),
  parallaxEnabled: z.boolean(),
  colorPalette: z.record(z.enum(HOME_LAYOUT_COLOR_TOKENS), z.string()),
  hero: heroSchema,
  header: z.object({
    type: z.enum(["normal", "sticky"]),
    vector: z
      .enum([
        "logo_letras_branco_coruja_dourada.svg",
        "logo_letras_brancas_coruja_dourado_fosco.svg",
        "logo_letras_f7f4ef_coruja_dourada.svg",
        "logo_letras_bege_dourado_fosco_coruja_dourado_fosco.svg",
        "logo.svg",
        "logo_letras_custom_coruja_custom.svg",
      ])
      .optional(),
  }),
  bottom: z.object({
    style: z.literal("default"),
    backgroundStyle: z.enum(["none", "foco", "fill"]),
  }),
  sections: z.array(legacyHomeSectionLayoutConfigSchema),
});

type SiteStylePresetInput = z.infer<typeof siteStylePresetSchema>;
type LegacyHomeLayoutPresetInput = z.infer<typeof legacyHomeLayoutPresetSchema>;

const defaultSiteStylePresetParsed = defaultSiteStylePresetJson as SiteStylePreset;
const defaultHomeStylePresetParsed = defaultHomeLayoutPresetJson as LegacyHomeLayoutPresetInput;

const defaultPageSectionsByPage = new Map<
  SitePageKey,
  Map<StyleSectionKey, StyleSectionLayoutConfig>
>(
  SITE_PAGE_KEYS.map((pageKey) => [
    pageKey,
    new Map(
      defaultSiteStylePresetParsed.pages[pageKey].sections.map((section) => [
        section.key,
        {
          backgroundStyle: section.backgroundStyle,
          key: section.key,
          enabled: section.enabled,
          order: section.order,
          variant: section.variant,
          showDivider: Boolean(section.showDivider),
          enableFixedHeightTruncation: Boolean(section.enableFixedHeightTruncation),
        },
      ]),
    ),
  ]),
);

const sectionDefinitionsByPage = new Map<SitePageKey, Map<StyleSectionKey, StyleSectionConfigDefinition>>(
  SITE_PAGE_KEYS.map((pageKey) => [
    pageKey,
    new Map(
      PAGE_SECTION_DEFINITIONS[pageKey].map((sectionDefinition) => [
        sectionDefinition.key,
        sectionDefinition,
      ]),
    ),
  ]),
);

export const defaultSiteStylePreset: SiteStylePreset = defaultSiteStylePresetParsed;

function normalizeHex(value: string, fallback: string) {
  const normalized = value.trim();
  return /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.test(normalized) ? normalized : fallback;
}

function normalizeSections(
  pageKey: SitePageKey,
  sections: Array<{
    backgroundStyle?: "none" | "foco" | "fill" | "background";
    key: string;
    enabled: boolean;
    order: number;
    variant: string;
    showDivider?: boolean;
    enableFixedHeightTruncation?: boolean;
  }>,
): StyleSectionLayoutConfig[] {
  const defaultSections = defaultPageSectionsByPage.get(pageKey);
  const pageDefinitions = sectionDefinitionsByPage.get(pageKey);

  if (!defaultSections || !pageDefinitions) {
    throw new Error(`Missing default section registry for page: ${pageKey}`);
  }

  const sectionsMap = new Map<StyleSectionKey, StyleSectionLayoutConfig>();

  for (const section of sections) {
    const sectionKey = section.key as StyleSectionKey;
    const defaultSection = defaultSections.get(sectionKey);
    const sectionDefinition = pageDefinitions.get(sectionKey);

    if (!defaultSection || !sectionDefinition) {
      continue;
    }

    const isVariantSupported = sectionDefinition.variants.some(
      (variant) => variant.value === section.variant,
    );
    const normalizedIncomingBackgroundStyle =
      pageKey === "privacyPolicy" && section.backgroundStyle === "background"
        ? "fill"
        : section.backgroundStyle;
    const supportedBackgroundStyles =
      sectionDefinition.backgroundStyles ?? DEFAULT_SECTION_BACKGROUND_STYLE_OPTIONS;
    const isBackgroundStyleSupported = supportedBackgroundStyles.some(
      (backgroundStyleOption) => backgroundStyleOption.value === normalizedIncomingBackgroundStyle,
    );

    sectionsMap.set(sectionKey, {
      backgroundStyle:
        normalizedIncomingBackgroundStyle && isBackgroundStyleSupported
          ? (normalizedIncomingBackgroundStyle as StyleSectionBackgroundStyle)
          : defaultSection.backgroundStyle,
      key: sectionKey,
      enabled: section.enabled,
      order: Number.isFinite(section.order) ? section.order : defaultSection.order,
      variant: isVariantSupported ? (section.variant as StyleSectionVariant) : defaultSection.variant,
      showDivider:
        typeof section.showDivider === "boolean"
          ? section.showDivider
          : defaultSection.showDivider,
      enableFixedHeightTruncation:
        typeof section.enableFixedHeightTruncation === "boolean"
          ? section.enableFixedHeightTruncation
          : Boolean(defaultSection.enableFixedHeightTruncation),
    });
  }

  return Array.from(defaultSections.values())
    .map((defaultSection) => sectionsMap.get(defaultSection.key) ?? defaultSection)
    .sort((left, right) => left.order - right.order);
}

function normalizePagePreset(
  pageKey: SitePageKey,
  pagePreset: SiteStylePresetInput["pages"][SitePageKey] | undefined,
): SitePagePreset {
  const fallbackPagePreset = defaultSiteStylePresetParsed.pages[pageKey];
  const resolvedPagePreset = pagePreset ?? fallbackPagePreset;
  const normalizedSections = normalizeSections(pageKey, resolvedPagePreset.sections);

  if (pageKey === "home") {
    const homePagePreset =
      resolvedPagePreset.page === "home" ? resolvedPagePreset : defaultSiteStylePresetParsed.pages.home;

    return {
      page: "home",
      hero: {
        ...homePagePreset.hero,
        dividerStyle: homePagePreset.hero.dividerStyle ?? "highlight-cards",
      },
      sections: normalizedSections as HomeSectionLayoutConfig[],
    };
  }

  return {
    page: pageKey,
    sections: normalizedSections,
  } as SitePagePreset;
}

export function normalizeSiteStylePreset(preset: SiteStylePresetInput): SiteStylePreset {
  return {
    version: 2,
    global: {
      pattern: preset.global.pattern,
      parallaxEnabled: preset.global.parallaxEnabled,
      colorPalette: {
        trust: normalizeHex(
          preset.global.colorPalette?.trust ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.trust,
        ),
        lightness: normalizeHex(
          preset.global.colorPalette?.lightness ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.lightness,
        ),
        elegance: normalizeHex(
          preset.global.colorPalette?.elegance ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.elegance,
        ),
        humanity: normalizeHex(
          preset.global.colorPalette?.humanity ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.humanity,
        ),
        transparency: normalizeHex(
          preset.global.colorPalette?.transparency ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.transparency,
        ),
        background: normalizeHex(
          preset.global.colorPalette?.background ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.background,
        ),
        cardWarm: normalizeHex(
          preset.global.colorPalette?.cardWarm ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.cardWarm,
        ),
      },
      header: {
        ...preset.global.header,
        vector:
          preset.global.header.vector ??
          defaultSiteStylePresetParsed.global.header.vector,
      },
      bottom: preset.global.bottom,
    },
    pages: {
      home: normalizePagePreset("home", preset.pages.home) as HomePageStylePreset,
      services: normalizePagePreset("services", preset.pages.services) as SiteStylePreset["pages"]["services"],
      about: normalizePagePreset(
        "about",
        preset.pages.about ?? defaultSiteStylePresetParsed.pages.about,
      ) as SiteStylePreset["pages"]["about"],
      mediaAppearances: normalizePagePreset(
        "mediaAppearances",
        preset.pages.mediaAppearances,
      ) as SiteStylePreset["pages"]["mediaAppearances"],
      articles: normalizePagePreset("articles", preset.pages.articles) as SiteStylePreset["pages"]["articles"],
      contact: normalizePagePreset("contact", preset.pages.contact) as SiteStylePreset["pages"]["contact"],
      booking: normalizePagePreset("booking", preset.pages.booking) as SiteStylePreset["pages"]["booking"],
      privacyPolicy: normalizePagePreset(
        "privacyPolicy",
        preset.pages.privacyPolicy,
      ) as SiteStylePreset["pages"]["privacyPolicy"],
    },
  };
}

function migrateLegacyHomeLayoutPreset(
  legacyPreset: LegacyHomeLayoutPresetInput,
): SiteStylePreset {
  const normalizedHomeSections = normalizeSections("home", legacyPreset.sections).map((section) => ({
    ...section,
    key: section.key as HomeSectionKey,
    variant: section.variant as HomeSectionVariant,
  })) as HomeSectionLayoutConfig[];

  return {
    version: 2,
    global: {
      pattern: legacyPreset.pattern,
      parallaxEnabled: legacyPreset.parallaxEnabled,
      colorPalette: {
        trust: normalizeHex(legacyPreset.colorPalette?.trust ?? "", DEFAULT_HOME_LAYOUT_PALETTE.trust),
        lightness: normalizeHex(
          legacyPreset.colorPalette?.lightness ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.lightness,
        ),
        elegance: normalizeHex(
          legacyPreset.colorPalette?.elegance ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.elegance,
        ),
        humanity: normalizeHex(
          legacyPreset.colorPalette?.humanity ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.humanity,
        ),
        transparency: normalizeHex(
          legacyPreset.colorPalette?.transparency ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.transparency,
        ),
        background: normalizeHex(
          legacyPreset.colorPalette?.background ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.background,
        ),
        cardWarm: normalizeHex(
          legacyPreset.colorPalette?.cardWarm ?? "",
          DEFAULT_HOME_LAYOUT_PALETTE.cardWarm,
        ),
      },
      header: {
        ...legacyPreset.header,
        vector:
          legacyPreset.header.vector ??
          defaultSiteStylePresetParsed.global.header.vector,
      },
      bottom: legacyPreset.bottom,
    },
    pages: {
      ...defaultSiteStylePresetParsed.pages,
      home: {
        page: "home",
        hero: {
          ...legacyPreset.hero,
          dividerStyle: legacyPreset.hero.dividerStyle ?? "highlight-cards",
        },
        sections: normalizedHomeSections,
      },
    },
  };
}

export function parseSiteStylePreset(
  input: unknown,
): { success: true; preset: SiteStylePreset } | { success: false; error: string } {
  const parsedSitePreset = siteStylePresetSchema.safeParse(input);

  if (parsedSitePreset.success) {
    return {
      success: true,
      preset: normalizeSiteStylePreset(parsedSitePreset.data),
    };
  }

  const parsedLegacyPreset = legacyHomeLayoutPresetSchema.safeParse(input);

  if (parsedLegacyPreset.success) {
    return {
      success: true,
      preset: migrateLegacyHomeLayoutPreset(parsedLegacyPreset.data),
    };
  }

  return {
    success: false,
    error: "JSON invalido para preset de estilos do site.",
  };
}

export function parseSiteStylePresetJson(
  value: string,
): { success: true; preset: SiteStylePreset } | { success: false; error: string } {
  try {
    const parsedJson = JSON.parse(value) as unknown;
    return parseSiteStylePreset(parsedJson);
  } catch {
    return {
      success: false,
      error: "Nao foi possivel ler o JSON informado.",
    };
  }
}

export function stringifySiteStylePreset(preset: SiteStylePreset) {
  return JSON.stringify(normalizeSiteStylePreset(preset), null, 2);
}

export const defaultHomeLayoutPreset = migrateLegacyHomeLayoutPreset(defaultHomeStylePresetParsed);
export const parseHomeLayoutPresetJson = parseSiteStylePresetJson;
export const stringifyHomeLayoutPreset = stringifySiteStylePreset;
