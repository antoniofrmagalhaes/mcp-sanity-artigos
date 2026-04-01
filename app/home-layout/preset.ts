import { z } from "zod";
import defaultHomeLayoutPresetJson from "./default-home-layout-preset.json";
import {
  HOME_LAYOUT_COLOR_TOKENS,
  HOME_LAYOUT_PATTERNS,
  HOME_SECTION_DEFINITIONS,
  HOME_SECTION_KEYS,
  HOME_SECTION_VARIANTS,
  type HomeLayoutPreset,
  type HomeSectionKey,
  type HomeSectionLayoutConfig,
  type HomeSectionVariant,
} from "./config";

const homeSectionLayoutConfigSchema = z.object({
  key: z.enum(HOME_SECTION_KEYS),
  enabled: z.boolean(),
  order: z.number().int(),
  variant: z.enum(HOME_SECTION_VARIANTS),
  showDivider: z.boolean().optional(),
});

const homeLayoutPresetSchema = z.object({
  version: z.literal(1),
  page: z.literal("home"),
  pattern: z.enum(HOME_LAYOUT_PATTERNS),
  parallaxEnabled: z.boolean(),
  hero: z.object({
    backgroundStyle: z.enum(["none", "foco", "fill"]),
    backgroundToken: z.enum(HOME_LAYOUT_COLOR_TOKENS),
  }),
  header: z.object({
    type: z.enum(["normal", "sticky"]),
  }),
  bottom: z.object({
    style: z.literal("default"),
    backgroundStyle: z.enum(["none", "foco", "fill"]),
  }),
  sections: z.array(homeSectionLayoutConfigSchema),
});

const defaultSectionsByKey = new Map<HomeSectionKey, HomeSectionLayoutConfig>(
  defaultHomeLayoutPresetJson.sections.map((section) => [
    section.key as HomeSectionKey,
    {
      key: section.key as HomeSectionKey,
      enabled: section.enabled,
      order: section.order,
      variant: section.variant as HomeSectionVariant,
      showDivider: Boolean(section.showDivider),
    },
  ]),
);

const sectionDefinitionByKey = new Map(
  HOME_SECTION_DEFINITIONS.map((sectionDefinition) => [
    sectionDefinition.key,
    sectionDefinition,
  ]),
);

export const defaultHomeLayoutPreset: HomeLayoutPreset =
  defaultHomeLayoutPresetJson as HomeLayoutPreset;

export function normalizeHomeLayoutPreset(
  preset: HomeLayoutPreset,
): HomeLayoutPreset {
  const sectionsMap = new Map<HomeSectionKey, HomeSectionLayoutConfig>();

  for (const section of preset.sections) {
    const defaultSection = defaultSectionsByKey.get(section.key);
    const sectionDefinition = sectionDefinitionByKey.get(section.key);

    if (!defaultSection || !sectionDefinition) {
      continue;
    }

    const isVariantSupported = sectionDefinition.variants.some(
      (variant) => variant.value === section.variant,
    );

    sectionsMap.set(section.key, {
      key: section.key,
      enabled: section.enabled,
      order: Number.isFinite(section.order) ? section.order : defaultSection.order,
      variant: isVariantSupported ? section.variant : defaultSection.variant,
      showDivider:
        typeof section.showDivider === "boolean"
          ? section.showDivider
          : defaultSection.showDivider,
    });
  }

  const normalizedSections = HOME_SECTION_KEYS.map((key) => {
    const defaultSection = defaultSectionsByKey.get(key);
    const section = sectionsMap.get(key);

    if (!defaultSection) {
      throw new Error(`Missing default section for key: ${key}`);
    }

    return section ?? defaultSection;
  }).sort((left, right) => left.order - right.order);

  return {
    version: 1,
    page: "home",
    pattern: preset.pattern,
    parallaxEnabled: preset.parallaxEnabled,
    hero: preset.hero,
    header: preset.header,
    bottom: preset.bottom,
    sections: normalizedSections,
  };
}

export function parseHomeLayoutPreset(
  input: unknown,
): { success: true; preset: HomeLayoutPreset } | { success: false; error: string } {
  const parsed = homeLayoutPresetSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      error: "JSON invalido para preset da home.",
    };
  }

  return {
    success: true,
    preset: normalizeHomeLayoutPreset(parsed.data),
  };
}

export function parseHomeLayoutPresetJson(
  value: string,
): { success: true; preset: HomeLayoutPreset } | { success: false; error: string } {
  try {
    const parsedJson = JSON.parse(value) as unknown;
    return parseHomeLayoutPreset(parsedJson);
  } catch {
    return {
      success: false,
      error: "Nao foi possivel ler o JSON informado.",
    };
  }
}

export function stringifyHomeLayoutPreset(preset: HomeLayoutPreset) {
  return JSON.stringify(normalizeHomeLayoutPreset(preset), null, 2);
}
