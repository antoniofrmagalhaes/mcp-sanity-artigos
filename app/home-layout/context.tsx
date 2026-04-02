"use client";

import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  DEFAULT_HOME_LAYOUT_PALETTE,
  HOME_SECTION_DEFINITIONS,
  HOME_LAYOUT_PATTERN_OPTIONS,
  type HomeLayoutPreset,
  type HomeLayoutColorToken,
  type HomeLayoutPattern,
  type HomeSectionKey,
  type HomeSectionLayoutConfig,
  type HomeSectionVariant,
} from "./config";
import {
  defaultHomeLayoutPreset,
  normalizeHomeLayoutPreset,
  parseHomeLayoutPresetJson,
} from "./preset";

const STORAGE_KEY = "home-layout-preset-draft";
const STORAGE_VERSION_KEY = "home-layout-preset-draft-version";
const STORAGE_VERSION = "2";
const LEGACY_PATTERN_STORAGE_KEY = "pattern-preview-mode";
const LEGACY_PARALLAX_STORAGE_KEY = "pattern-preview-parallax";
const LEGACY_SECTION_DIVIDER_STORAGE_KEY = "section-divider-visibility-config";
const LEGACY_HERO_BACKGROUND_STYLE_STORAGE_KEY = "hero-background-style-config";
const LEGACY_HEADER_TYPE_STORAGE_KEY = "header-type-config";
const LEGACY_BOTTOM_STYLE_STORAGE_KEY = "bottom-style-config";
const LEGACY_BOTTOM_BACKGROUND_STYLE_STORAGE_KEY = "bottom-background-style-config";

type HomeLayoutContextValue = {
  preset: HomeLayoutPreset;
  setPattern: (pattern: HomeLayoutPattern) => void;
  setParallaxEnabled: (enabled: boolean) => void;
  setColorPaletteValue: (token: HomeLayoutColorToken, hex: string) => void;
  setHeroBackgroundStyle: (
    backgroundStyle: HomeLayoutPreset["hero"]["backgroundStyle"],
  ) => void;
  setHeroBackgroundToken: (
    backgroundToken: HomeLayoutPreset["hero"]["backgroundToken"],
  ) => void;
  setHeaderType: (type: HomeLayoutPreset["header"]["type"]) => void;
  setBottomBackgroundStyle: (
    backgroundStyle: HomeLayoutPreset["bottom"]["backgroundStyle"],
  ) => void;
  setSectionBackgroundStyle: (
    key: HomeSectionKey,
    backgroundStyle: HomeSectionLayoutConfig["backgroundStyle"],
  ) => void;
  setSectionEnabled: (key: HomeSectionKey, enabled: boolean) => void;
  setSectionVariant: (key: HomeSectionKey, variant: HomeSectionVariant) => void;
  setSectionDividerVisibility: (key: HomeSectionKey, showDivider: boolean) => void;
  moveSection: (key: HomeSectionKey, direction: "up" | "down") => void;
  importPresetFromJson: (value: string) => { success: true } | { success: false; error: string };
  resetToDefaultPreset: () => void;
};

const HomeLayoutContext = createContext<HomeLayoutContextValue | null>(null);

export function HomeLayoutProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [preset, setPreset] = useState<HomeLayoutPreset>(() => defaultHomeLayoutPreset);

  useEffect(() => {
    const storedVersion = window.localStorage.getItem(STORAGE_VERSION_KEY);

    if (storedVersion !== STORAGE_VERSION) {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
    }

    const storedValue = window.localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      const legacyPattern = window.localStorage.getItem(LEGACY_PATTERN_STORAGE_KEY);
      const legacyParallax =
        window.localStorage.getItem(LEGACY_PARALLAX_STORAGE_KEY) === "true";
      const legacyDividerVisibility = window.localStorage.getItem(
        LEGACY_SECTION_DIVIDER_STORAGE_KEY,
      );
      const legacyHeroBackgroundStyle = window.localStorage.getItem(
        LEGACY_HERO_BACKGROUND_STYLE_STORAGE_KEY,
      );
      const legacyHeaderType = window.localStorage.getItem(LEGACY_HEADER_TYPE_STORAGE_KEY);
      const legacyBottomStyle = window.localStorage.getItem(LEGACY_BOTTOM_STYLE_STORAGE_KEY);
      const legacyBottomBackgroundStyle = window.localStorage.getItem(
        LEGACY_BOTTOM_BACKGROUND_STYLE_STORAGE_KEY,
      );
      const nextPattern = HOME_LAYOUT_PATTERN_OPTIONS.some(
        (patternOption) => patternOption.value === legacyPattern,
      )
        ? (legacyPattern as HomeLayoutPattern)
        : null;
      let parsedLegacyDividerVisibility: Record<string, boolean> | null = null;

      if (legacyDividerVisibility) {
        try {
          parsedLegacyDividerVisibility = JSON.parse(
            legacyDividerVisibility,
          ) as Record<string, boolean>;
        } catch {
          parsedLegacyDividerVisibility = null;
        }
      }

      let parsedLegacyHeaderType: "normal" | "sticky" | null = null;
      let parsedLegacyBottomStyle: "default" | null = null;
      let parsedLegacyBottomBackgroundStyle: "none" | "foco" | "fill" | null = null;
      let parsedLegacyHeroBackgroundStyle: "none" | "foco" | "fill" | null = null;

      if (legacyHeroBackgroundStyle) {
        try {
          const parsedValue = JSON.parse(legacyHeroBackgroundStyle) as Record<string, string>;
          const nextValue = parsedValue["home-hero"];
          parsedLegacyHeroBackgroundStyle =
            nextValue === "none" || nextValue === "foco" || nextValue === "fill"
              ? nextValue
              : null;
        } catch {
          parsedLegacyHeroBackgroundStyle = null;
        }
      }

      if (legacyHeaderType) {
        try {
          const parsedValue = JSON.parse(legacyHeaderType) as Record<string, string>;
          const nextValue = parsedValue["site-header"];
          parsedLegacyHeaderType = nextValue === "sticky" ? "sticky" : "normal";
        } catch {
          parsedLegacyHeaderType = null;
        }
      }

      if (legacyBottomStyle) {
        try {
          const parsedValue = JSON.parse(legacyBottomStyle) as Record<string, string>;
          parsedLegacyBottomStyle = parsedValue["site-bottom"] === "default" ? "default" : null;
        } catch {
          parsedLegacyBottomStyle = null;
        }
      }

      if (legacyBottomBackgroundStyle) {
        try {
          const parsedValue = JSON.parse(legacyBottomBackgroundStyle) as Record<string, string>;
          const nextValue = parsedValue["site-bottom"];
          parsedLegacyBottomBackgroundStyle =
            nextValue === "none" || nextValue === "foco" || nextValue === "fill"
              ? nextValue
              : null;
        } catch {
          parsedLegacyBottomBackgroundStyle = null;
        }
      }

      if (
        nextPattern ||
        parsedLegacyDividerVisibility ||
        parsedLegacyHeroBackgroundStyle ||
        parsedLegacyHeaderType ||
        parsedLegacyBottomStyle ||
        parsedLegacyBottomBackgroundStyle
      ) {
        startTransition(() => {
          setPreset((currentPreset) => ({
            ...currentPreset,
            pattern:
              currentPreset.pattern === "none"
                ? (nextPattern ?? currentPreset.pattern)
                : currentPreset.pattern,
            parallaxEnabled: legacyParallax,
            colorPalette: currentPreset.colorPalette ?? DEFAULT_HOME_LAYOUT_PALETTE,
            hero: {
              ...currentPreset.hero,
              backgroundStyle:
                parsedLegacyHeroBackgroundStyle ?? currentPreset.hero.backgroundStyle,
            },
            header: {
              type: parsedLegacyHeaderType ?? currentPreset.header.type,
            },
            bottom: {
              style: parsedLegacyBottomStyle ?? currentPreset.bottom.style,
              backgroundStyle:
                parsedLegacyBottomBackgroundStyle ?? currentPreset.bottom.backgroundStyle,
            },
            sections: currentPreset.sections.map((section) => ({
              ...section,
              showDivider:
                parsedLegacyDividerVisibility?.[section.key] ?? section.showDivider,
            })),
          }));
        });
      }

      return;
    }

    const parsedResult = parseHomeLayoutPresetJson(storedValue);

    if (!parsedResult.success) {
      window.localStorage.removeItem(STORAGE_KEY);
      return;
    }

    startTransition(() => {
      setPreset(parsedResult.preset);
    });
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preset));
    window.localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
  }, [preset]);

  useEffect(() => {
    document.documentElement.dataset.patternPreview = preset.pattern;
    document.documentElement.dataset.patternParallax = preset.parallaxEnabled
      ? "true"
      : "false";
  }, [preset.parallaxEnabled, preset.pattern]);

  useEffect(() => {
    preset.sections.forEach((section) => {
      if (section.key === "hero") {
        return;
      }

      const configKey = HOME_SECTION_DEFINITIONS.find(
        (definition) => definition.key === section.key,
      )?.configKey;

      if (!configKey) {
        return;
      }

      const element = document.querySelector<HTMLElement>(
        `[data-config-section="${configKey}"]`,
      );

      if (!element) {
        return;
      }

      if (section.backgroundStyle === "none") {
        delete element.dataset.sectionBackgroundStyle;
      } else {
        element.dataset.sectionBackgroundStyle = section.backgroundStyle;
      }
    });
  }, [preset.sections]);

  const setPattern = (pattern: HomeLayoutPattern) => {
    setPreset((currentPreset) => ({
      ...currentPreset,
      pattern,
    }));
  };

  const setParallaxEnabled = (enabled: boolean) => {
    setPreset((currentPreset) => ({
      ...currentPreset,
      parallaxEnabled: enabled,
    }));
  };

  const setColorPaletteValue = (token: HomeLayoutColorToken, hex: string) => {
    setPreset((currentPreset) =>
      normalizeHomeLayoutPreset({
        ...currentPreset,
        colorPalette: {
          ...currentPreset.colorPalette,
          [token]: hex,
        },
      }),
    );
  };

  const setHeroBackgroundStyle = (
    backgroundStyle: HomeLayoutPreset["hero"]["backgroundStyle"],
  ) => {
    setPreset((currentPreset) => ({
      ...currentPreset,
      hero: {
        ...currentPreset.hero,
        backgroundStyle,
      },
    }));
  };

  const setHeroBackgroundToken = (
    backgroundToken: HomeLayoutPreset["hero"]["backgroundToken"],
  ) => {
    setPreset((currentPreset) => ({
      ...currentPreset,
      hero: {
        ...currentPreset.hero,
        backgroundToken,
      },
    }));
  };

  const setHeaderType = (type: HomeLayoutPreset["header"]["type"]) => {
    setPreset((currentPreset) => ({
      ...currentPreset,
      header: {
        ...currentPreset.header,
        type,
      },
    }));
  };

  const setBottomBackgroundStyle = (
    backgroundStyle: HomeLayoutPreset["bottom"]["backgroundStyle"],
  ) => {
    setPreset((currentPreset) => ({
      ...currentPreset,
      bottom: {
        ...currentPreset.bottom,
        backgroundStyle,
      },
    }));
  };

  const setSectionBackgroundStyle = (
    key: HomeSectionKey,
    backgroundStyle: HomeSectionLayoutConfig["backgroundStyle"],
  ) => {
    setPreset((currentPreset) =>
      normalizeHomeLayoutPreset({
        ...currentPreset,
        sections: currentPreset.sections.map((section) =>
          section.key === key ? { ...section, backgroundStyle } : section,
        ),
      }),
    );
  };

  const setSectionEnabled = (key: HomeSectionKey, enabled: boolean) => {
    setPreset((currentPreset) =>
      normalizeHomeLayoutPreset({
        ...currentPreset,
        sections: currentPreset.sections.map((section) =>
          section.key === key ? { ...section, enabled } : section,
        ),
      }),
    );
  };

  const setSectionVariant = (key: HomeSectionKey, variant: HomeSectionVariant) => {
    setPreset((currentPreset) =>
      normalizeHomeLayoutPreset({
        ...currentPreset,
        sections: currentPreset.sections.map((section) =>
          section.key === key ? { ...section, variant } : section,
        ),
      }),
    );
  };

  const setSectionDividerVisibility = (
    key: HomeSectionKey,
    showDivider: boolean,
  ) => {
    setPreset((currentPreset) =>
      normalizeHomeLayoutPreset({
        ...currentPreset,
        sections: currentPreset.sections.map((section) =>
          section.key === key ? { ...section, showDivider } : section,
        ),
      }),
    );
  };

  const moveSection = (key: HomeSectionKey, direction: "up" | "down") => {
    setPreset((currentPreset) => {
      const sortedSections = [...currentPreset.sections].sort(
        (left, right) => left.order - right.order,
      );
      const currentIndex = sortedSections.findIndex((section) => section.key === key);

      if (currentIndex === -1) {
        return currentPreset;
      }

      const targetIndex =
        direction === "up" ? currentIndex - 1 : currentIndex + 1;

      if (targetIndex < 0 || targetIndex >= sortedSections.length) {
        return currentPreset;
      }

      const nextSections = [...sortedSections];
      const currentSection = nextSections[currentIndex];
      const targetSection = nextSections[targetIndex];

      nextSections[currentIndex] = { ...targetSection, order: currentSection.order };
      nextSections[targetIndex] = { ...currentSection, order: targetSection.order };

      return normalizeHomeLayoutPreset({
        ...currentPreset,
        sections: nextSections,
      });
    });
  };

  const importPresetFromJson = (value: string) => {
    const parsedResult = parseHomeLayoutPresetJson(value);

    if (!parsedResult.success) {
      return parsedResult;
    }

    startTransition(() => {
      setPreset(parsedResult.preset);
    });

    return { success: true as const };
  };

  const resetToDefaultPreset = () => {
    startTransition(() => {
      setPreset(defaultHomeLayoutPreset);
    });
  };

  return (
    <HomeLayoutContext.Provider
      value={{
        preset,
        setPattern,
        setParallaxEnabled,
        setColorPaletteValue,
        setHeroBackgroundStyle,
        setHeroBackgroundToken,
        setHeaderType,
        setBottomBackgroundStyle,
        setSectionBackgroundStyle,
        setSectionEnabled,
        setSectionVariant,
        setSectionDividerVisibility,
        moveSection,
        importPresetFromJson,
        resetToDefaultPreset,
      }}
    >
      {children}
    </HomeLayoutContext.Provider>
  );
}

export function useHomeLayout() {
  const context = useContext(HomeLayoutContext);

  if (!context) {
    throw new Error("useHomeLayout must be used within HomeLayoutProvider");
  }

  return context;
}
