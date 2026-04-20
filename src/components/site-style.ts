export const DEFAULT_SITE_PALETTE = {
  trust: "#24443e",
  lightness: "#365650",
  elegance: "#a0805d",
  humanity: "#cbaa8b",
  transparency: "#f7f4ef",
  background: "#f7f1e8",
  cardWarm: "#e8dccb",
} as const;

export type SitePaletteToken = keyof typeof DEFAULT_SITE_PALETTE;
export type SitePalette = typeof DEFAULT_SITE_PALETTE;

export type HomeSectionVariant =
  | "default"
  | "v1"
  | "v2"
  | "v3"
  | "v4"
  | "v5"
  | "v6"
  | "v7"
  | "v8"
  | "v9"
  | "v10"
  | "v11"
  | "v12"
  | "v13"
  | "v14"
  | "v15";

export type SiteSectionVariant = HomeSectionVariant | "business";

export type HeroDividerStyle =
  | "none"
  | "authority-rule"
  | "highlight-cards"
  | "highlight-cards-split"
  | "highlight-cards-outline"
  | "highlight-band-dark"
  | "highlight-list-minimal"
  | "icon-repeat-band"
  | "icon-repeat-band-dark"
  | "icon-repeat-strip-thin"
  | "editorial-triptych"
  | "asymmetric-highlight-panel";

export type SectionBackgroundStyle = "none" | "foco" | "fill" | "background";

export function getSectionBackgroundClassName(backgroundStyle: SectionBackgroundStyle = "none") {
  switch (backgroundStyle) {
    case "foco":
    case "fill":
    case "background":
      return "bg-[var(--color-background)]";
    case "none":
    default:
      return "";
  }
}
