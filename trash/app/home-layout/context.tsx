"use client";

import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_HOME_LAYOUT_PALETTE,
  HOME_LAYOUT_PATTERN_OPTIONS,
  getPageDefinition,
  type HomeHeroDividerStyle,
  type HomeLayoutColorToken,
  type HomeLayoutPattern,
  type SitePageKey,
  type SitePagePreset,
  type SiteStylePreset,
  type StyleSectionKey,
  type StyleSectionLayoutConfig,
  type StyleSectionVariant,
} from "./config";
import {
  defaultSiteStylePreset,
  normalizeSiteStylePreset,
  parseSiteStylePresetJson,
} from "./preset";

const STORAGE_KEY = "site-style-preset-draft";
const STORAGE_VERSION_KEY = "site-style-preset-draft-version";
const STORAGE_VERSION = "1";
const LEGACY_STORAGE_KEY = "home-layout-preset-draft";
const LEGACY_PATTERN_STORAGE_KEY = "pattern-preview-mode";
const LEGACY_PARALLAX_STORAGE_KEY = "pattern-preview-parallax";
const LEGACY_SECTION_DIVIDER_STORAGE_KEY = "section-divider-visibility-config";
const LEGACY_HERO_BACKGROUND_STYLE_STORAGE_KEY = "hero-background-style-config";
const LEGACY_HEADER_TYPE_STORAGE_KEY = "header-type-config";
const LEGACY_BOTTOM_STYLE_STORAGE_KEY = "bottom-style-config";
const LEGACY_BOTTOM_BACKGROUND_STYLE_STORAGE_KEY = "bottom-background-style-config";

type HomeLayoutContextValue = {
  preset: SiteStylePreset;
  activePageKey: SitePageKey;
  activePagePreset: SitePagePreset;
  editingPageKey: SitePageKey;
  editingPagePreset: SitePagePreset;
  setEditingPageKey: (pageKey: SitePageKey) => void;
  setPattern: (pattern: HomeLayoutPattern) => void;
  setParallaxEnabled: (enabled: boolean) => void;
  setColorPaletteValue: (token: HomeLayoutColorToken, hex: string) => void;
  setHeroBackgroundStyle: (backgroundStyle: "none" | "foco" | "fill") => void;
  setHeroBackgroundToken: (backgroundToken: HomeLayoutColorToken) => void;
  setHeroDividerStyle: (dividerStyle: HomeHeroDividerStyle) => void;
  setHeaderType: (type: SiteStylePreset["global"]["header"]["type"]) => void;
  setHeaderVector: (vector: SiteStylePreset["global"]["header"]["vector"]) => void;
  setBottomBackgroundStyle: (
    backgroundStyle: SiteStylePreset["global"]["bottom"]["backgroundStyle"],
  ) => void;
  setSectionBackgroundStyle: (
    key: StyleSectionKey,
    backgroundStyle: StyleSectionLayoutConfig["backgroundStyle"],
  ) => void;
  setSectionEnabled: (key: StyleSectionKey, enabled: boolean) => void;
  setSectionVariant: (key: StyleSectionKey, variant: StyleSectionVariant) => void;
  setSectionDividerVisibility: (key: StyleSectionKey, showDivider: boolean) => void;
  setSectionFixedHeightTruncation: (key: StyleSectionKey, enabled: boolean) => void;
  moveSection: (key: StyleSectionKey, direction: "up" | "down") => void;
  reorderSections: (activeKey: StyleSectionKey, overKey: StyleSectionKey) => void;
  importPresetFromJson: (value: string) => { success: true } | { success: false; error: string };
  resetToDefaultPreset: () => void;
};

const HomeLayoutContext = createContext<HomeLayoutContextValue | null>(null);

function buildPresetFromLegacyStorage(currentPreset: SiteStylePreset) {
  const legacyPattern = window.localStorage.getItem(LEGACY_PATTERN_STORAGE_KEY);
  const legacyParallax = window.localStorage.getItem(LEGACY_PARALLAX_STORAGE_KEY) === "true";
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
    !nextPattern &&
    !parsedLegacyDividerVisibility &&
    !parsedLegacyHeroBackgroundStyle &&
    !parsedLegacyHeaderType &&
    !parsedLegacyBottomStyle &&
    !parsedLegacyBottomBackgroundStyle
  ) {
    return null;
  }

  return normalizeSiteStylePreset({
    ...currentPreset,
    global: {
      ...currentPreset.global,
      pattern:
        currentPreset.global.pattern === "none"
          ? (nextPattern ?? currentPreset.global.pattern)
          : currentPreset.global.pattern,
      parallaxEnabled: legacyParallax,
      colorPalette: currentPreset.global.colorPalette ?? DEFAULT_HOME_LAYOUT_PALETTE,
      header: {
        type: parsedLegacyHeaderType ?? currentPreset.global.header.type,
        vector: currentPreset.global.header.vector,
      },
      bottom: {
        style: parsedLegacyBottomStyle ?? currentPreset.global.bottom.style,
        backgroundStyle:
          parsedLegacyBottomBackgroundStyle ?? currentPreset.global.bottom.backgroundStyle,
      },
    },
    pages: {
      ...currentPreset.pages,
      home: {
        ...currentPreset.pages.home,
        hero: {
          ...currentPreset.pages.home.hero,
          backgroundStyle:
            parsedLegacyHeroBackgroundStyle ?? currentPreset.pages.home.hero.backgroundStyle,
          dividerStyle: currentPreset.pages.home.hero.dividerStyle ?? "highlight-cards",
        },
        sections: currentPreset.pages.home.sections.map((section) => ({
          ...section,
          showDivider: parsedLegacyDividerVisibility?.[section.key] ?? section.showDivider,
        })),
      },
    },
  });
}

export function HomeLayoutProvider({
  activePageKey,
  children,
}: Readonly<{
  activePageKey: SitePageKey;
  children: React.ReactNode;
}>) {
  const [preset, setPreset] = useState<SiteStylePreset>(() => defaultSiteStylePreset);
  const [editingPageKey, setEditingPageKey] = useState<SitePageKey>("home");

  useEffect(() => {
    const storedVersion = window.localStorage.getItem(STORAGE_VERSION_KEY);

    if (storedVersion !== STORAGE_VERSION) {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
    }

    const storedValue =
      window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);

    if (storedValue) {
      const parsedResult = parseSiteStylePresetJson(storedValue);

      if (!parsedResult.success) {
        window.localStorage.removeItem(STORAGE_KEY);
        window.localStorage.removeItem(LEGACY_STORAGE_KEY);
        return;
      }

      startTransition(() => {
        setPreset(parsedResult.preset);
      });
      return;
    }

    const migratedPreset = buildPresetFromLegacyStorage(defaultSiteStylePreset);

    if (!migratedPreset) {
      return;
    }

    startTransition(() => {
      setPreset(migratedPreset);
    });
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preset));
    window.localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
  }, [preset]);

  useEffect(() => {
    document.documentElement.dataset.patternPreview = preset.global.pattern;
    document.documentElement.dataset.patternParallax = preset.global.parallaxEnabled
      ? "true"
      : "false";
  }, [preset.global.parallaxEnabled, preset.global.pattern]);

  const activePagePreset = useMemo(() => preset.pages[activePageKey], [activePageKey, preset.pages]);
  const editingPagePreset = useMemo(
    () => preset.pages[editingPageKey],
    [editingPageKey, preset.pages],
  );

  const setPattern = (pattern: HomeLayoutPattern) => {
    setPreset((currentPreset) => ({
      ...currentPreset,
      global: {
        ...currentPreset.global,
        pattern,
      },
    }));
  };

  const setParallaxEnabled = (enabled: boolean) => {
    setPreset((currentPreset) => ({
      ...currentPreset,
      global: {
        ...currentPreset.global,
        parallaxEnabled: enabled,
      },
    }));
  };

  const setColorPaletteValue = (token: HomeLayoutColorToken, hex: string) => {
    setPreset((currentPreset) =>
      normalizeSiteStylePreset({
        ...currentPreset,
        global: {
          ...currentPreset.global,
          colorPalette: {
            ...currentPreset.global.colorPalette,
            [token]: hex,
          },
        },
      }),
    );
  };

  const setHeroBackgroundStyle = (backgroundStyle: "none" | "foco" | "fill") => {
    if (editingPageKey !== "home") {
      return;
    }

    setPreset((currentPreset) => ({
      ...currentPreset,
      pages: {
        ...currentPreset.pages,
        home: {
          ...currentPreset.pages.home,
          hero: {
            ...currentPreset.pages.home.hero,
            backgroundStyle,
          },
        },
      },
    }));
  };

  const setHeroBackgroundToken = (backgroundToken: HomeLayoutColorToken) => {
    if (editingPageKey !== "home") {
      return;
    }

    setPreset((currentPreset) => ({
      ...currentPreset,
      pages: {
        ...currentPreset.pages,
        home: {
          ...currentPreset.pages.home,
          hero: {
            ...currentPreset.pages.home.hero,
            backgroundToken,
          },
        },
      },
    }));
  };

  const setHeroDividerStyle = (dividerStyle: HomeHeroDividerStyle) => {
    if (editingPageKey !== "home") {
      return;
    }

    setPreset((currentPreset) => ({
      ...currentPreset,
      pages: {
        ...currentPreset.pages,
        home: {
          ...currentPreset.pages.home,
          hero: {
            ...currentPreset.pages.home.hero,
            dividerStyle,
          },
        },
      },
    }));
  };

  const setHeaderType = (type: SiteStylePreset["global"]["header"]["type"]) => {
    setPreset((currentPreset) => ({
      ...currentPreset,
      global: {
        ...currentPreset.global,
        header: {
          ...currentPreset.global.header,
          type,
        },
      },
    }));
  };

  const setHeaderVector = (vector: SiteStylePreset["global"]["header"]["vector"]) => {
    setPreset((currentPreset) => ({
      ...currentPreset,
      global: {
        ...currentPreset.global,
        header: {
          ...currentPreset.global.header,
          vector,
        },
      },
    }));
  };

  const setBottomBackgroundStyle = (
    backgroundStyle: SiteStylePreset["global"]["bottom"]["backgroundStyle"],
  ) => {
    setPreset((currentPreset) => ({
      ...currentPreset,
      global: {
        ...currentPreset.global,
        bottom: {
          ...currentPreset.global.bottom,
          backgroundStyle,
        },
      },
    }));
  };

  const updateActivePageSections = (
    updater: (sections: SitePagePreset["sections"]) => SitePagePreset["sections"],
  ) => {
    setPreset((currentPreset) =>
      normalizeSiteStylePreset({
        ...currentPreset,
        pages: {
          ...currentPreset.pages,
          [editingPageKey]: {
            ...currentPreset.pages[editingPageKey],
            sections: updater(currentPreset.pages[editingPageKey].sections),
          },
        },
      }),
    );
  };

  const setSectionBackgroundStyle = (
    key: StyleSectionKey,
    backgroundStyle: StyleSectionLayoutConfig["backgroundStyle"],
  ) => {
    updateActivePageSections((sections) =>
      sections.map((section) =>
        section.key === key ? { ...section, backgroundStyle } : section,
      ),
    );
  };

  const setSectionEnabled = (key: StyleSectionKey, enabled: boolean) => {
    updateActivePageSections((sections) =>
      sections.map((section) => (section.key === key ? { ...section, enabled } : section)),
    );
  };

  const setSectionVariant = (key: StyleSectionKey, variant: StyleSectionVariant) => {
    updateActivePageSections((sections) =>
      sections.map((section) => (section.key === key ? { ...section, variant } : section)),
    );
  };

  const setSectionDividerVisibility = (key: StyleSectionKey, showDivider: boolean) => {
    updateActivePageSections((sections) =>
      sections.map((section) =>
        section.key === key ? { ...section, showDivider } : section,
      ),
    );
  };

  const setSectionFixedHeightTruncation = (key: StyleSectionKey, enabled: boolean) => {
    updateActivePageSections((sections) =>
      sections.map((section) =>
        section.key === key
          ? { ...section, enableFixedHeightTruncation: enabled }
          : section,
      ),
    );
  };

  const moveSection = (key: StyleSectionKey, direction: "up" | "down") => {
    updateActivePageSections((sections) => {
      const sortedSections = [...sections].sort((left, right) => left.order - right.order);
      const currentIndex = sortedSections.findIndex((section) => section.key === key);

      if (currentIndex === -1) {
        return sections;
      }

      const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;

      if (targetIndex < 0 || targetIndex >= sortedSections.length) {
        return sections;
      }

      const nextSections = [...sortedSections];
      const currentSection = nextSections[currentIndex];
      const targetSection = nextSections[targetIndex];

      nextSections[currentIndex] = { ...targetSection, order: currentSection.order };
      nextSections[targetIndex] = { ...currentSection, order: targetSection.order };

      return nextSections;
    });
  };

  const reorderSections = (activeKey: StyleSectionKey, overKey: StyleSectionKey) => {
    if (activeKey === overKey) {
      return;
    }

    updateActivePageSections((sections) => {
      const sortedSections = [...sections].sort((left, right) => left.order - right.order);
      const activeIndex = sortedSections.findIndex((section) => section.key === activeKey);
      const overIndex = sortedSections.findIndex((section) => section.key === overKey);

      if (activeIndex < 0 || overIndex < 0) {
        return sections;
      }

      const reorderedSections = [...sortedSections];
      const [movedSection] = reorderedSections.splice(activeIndex, 1);
      reorderedSections.splice(overIndex, 0, movedSection);

      return reorderedSections.map((section, index) => ({
        ...section,
        order: index,
      }));
    });
  };

  const importPresetFromJson = (value: string) => {
    const parsedResult = parseSiteStylePresetJson(value);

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
      setPreset(defaultSiteStylePreset);
    });
  };

  const value: HomeLayoutContextValue = {
    preset,
    activePageKey,
    activePagePreset,
    editingPageKey,
    editingPagePreset,
    setEditingPageKey,
    setPattern,
    setParallaxEnabled,
    setColorPaletteValue,
    setHeroBackgroundStyle,
    setHeroBackgroundToken,
    setHeroDividerStyle,
    setHeaderType,
    setHeaderVector,
    setBottomBackgroundStyle,
    setSectionBackgroundStyle,
    setSectionEnabled,
    setSectionVariant,
    setSectionDividerVisibility,
    setSectionFixedHeightTruncation,
    moveSection,
    reorderSections,
    importPresetFromJson,
    resetToDefaultPreset,
  };

  return <HomeLayoutContext.Provider value={value}>{children}</HomeLayoutContext.Provider>;
}

export function useHomeLayout() {
  const context = useContext(HomeLayoutContext);

  if (!context) {
    throw new Error("useHomeLayout must be used within HomeLayoutProvider");
  }

  return context;
}

export function useCurrentPageDefinition() {
  const { activePageKey } = useHomeLayout();
  return getPageDefinition(activePageKey);
}
