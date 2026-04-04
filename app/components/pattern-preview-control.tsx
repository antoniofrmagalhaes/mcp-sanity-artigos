"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type PatternPreview =
  | "none"
  | "editorial-grid"
  | "dot-pattern"
  | "soft-grain"
  | "fine-lines"
  | "contour-lines"
  | "identidade-visual";

const STORAGE_KEY = "pattern-preview-mode";
const PARALLAX_STORAGE_KEY = "pattern-preview-parallax";
const HEADER_TYPES_STORAGE_KEY = "header-type-config";
const HERO_STYLES_STORAGE_KEY = "hero-style-config";
const HERO_BACKGROUND_STYLES_STORAGE_KEY = "hero-background-style-config";
const HERO_BACKGROUND_COLORS_STORAGE_KEY = "hero-background-colors-config";
const HERO_VISIBILITY_STORAGE_KEY = "hero-visibility-config";
const BOTTOM_STYLES_STORAGE_KEY = "bottom-style-config";
const BOTTOM_BACKGROUND_STYLES_STORAGE_KEY = "bottom-background-style-config";
const BOTTOM_BACKGROUND_COLORS_STORAGE_KEY = "bottom-background-colors-config";
const SECTION_STYLES_STORAGE_KEY = "section-style-config";
const SECTION_VISIBILITY_STORAGE_KEY = "section-visibility-config";
const FAQ_ORIENTATION_STORAGE_KEY = "faq-orientation-config";
const SECTION_DIVIDER_VISIBILITY_STORAGE_KEY = "section-divider-visibility-config";
const GLOBAL_DIVIDER_STYLE_STORAGE_KEY = "global-divider-style-config";

type HeroStyle = "padrao" | "estilo_1" | "estilo_2";
type HeroBackgroundStyle = "none" | "foco" | "fill";
type BackgroundColorConfig = {
  fillHex: string;
  focoHex: string;
  noneAlpha: number;
  noneHex: string;
};
type HeaderType = "normal" | "sticky";
type ConfigurableHeader = {
  defaultType: HeaderType;
  key: string;
  label: string;
};
type ConfigurableHero = {
  defaultBackgroundStyle: HeroBackgroundStyle;
  defaultStyle: HeroStyle;
  key: string;
  label: string;
};
type BottomStyle = "default";
type BottomBackgroundStyle = "none" | "foco" | "fill";
type ConfigurableBottom = {
  defaultBackgroundStyle: BottomBackgroundStyle;
  defaultStyle: BottomStyle;
  key: string;
  label: string;
};
type SectionBackgroundStyle = "none" | "foco";
type ConfigurableSection = {
  defaultBackgroundStyle: SectionBackgroundStyle;
  defaultDividerVisible: boolean;
  defaultOrientation?: "padrao" | "centralizado";
  layoutVariant?: string;
  key: string;
  label: string;
};
type DividerStyle = "padrao" | "largo";

const PATTERN_OPTIONS: Array<{ label: string; value: PatternPreview }> = [
  { label: "Sem padrao", value: "none" },
  { label: "Grade editorial", value: "editorial-grid" },
  { label: "Pontilhado", value: "dot-pattern" },
  { label: "Grao suave", value: "soft-grain" },
  { label: "Linhas finas", value: "fine-lines" },
  { label: "Linhas de contorno", value: "contour-lines" },
  { label: "Identidade visual", value: "identidade-visual" },
];

const DEFAULT_BACKGROUND_COLORS: BackgroundColorConfig = {
  fillHex: "#24443e",
  focoHex: "#f7f1e8",
  noneAlpha: 0,
  noneHex: "#f7f1e8",
};

export default function PatternPreviewControl() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [value, setValue] = useState<PatternPreview>(() => {
    if (typeof window === "undefined") {
      return "none";
    }

    const storedValue = window.localStorage.getItem(STORAGE_KEY) as PatternPreview | null;
    return PATTERN_OPTIONS.some((option) => option.value === storedValue)
      ? (storedValue ?? "none")
      : "none";
  });
  const [isParallaxEnabled, setIsParallaxEnabled] = useState<boolean>(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.localStorage.getItem(PARALLAX_STORAGE_KEY) === "true";
  });
  const [headers, setHeaders] = useState<ConfigurableHeader[]>([]);
  const [heroes, setHeroes] = useState<ConfigurableHero[]>([]);
  const [bottoms, setBottoms] = useState<ConfigurableBottom[]>([]);
  const [sections, setSections] = useState<ConfigurableSection[]>([]);
  const [headerTypes, setHeaderTypes] = useState<Record<string, HeaderType>>(() => {
    if (typeof window === "undefined") {
      return {};
    }

    const storedValue = window.localStorage.getItem(HEADER_TYPES_STORAGE_KEY);
    if (!storedValue) {
      return {};
    }

    try {
      return JSON.parse(storedValue) as Record<string, HeaderType>;
    } catch {
      return {};
    }
  });
  const [heroStyles, setHeroStyles] = useState<Record<string, HeroStyle>>(() => {
    if (typeof window === "undefined") {
      return {};
    }

    const storedValue = window.localStorage.getItem(HERO_STYLES_STORAGE_KEY);
    if (!storedValue) {
      return {};
    }

    try {
      return JSON.parse(storedValue) as Record<string, HeroStyle>;
    } catch {
      return {};
    }
  });
  const [heroBackgroundStyles, setHeroBackgroundStyles] = useState<
    Record<string, HeroBackgroundStyle>
  >(() => {
    if (typeof window === "undefined") {
      return {};
    }

    const storedValue = window.localStorage.getItem(HERO_BACKGROUND_STYLES_STORAGE_KEY);
    if (!storedValue) {
      return {};
    }

    try {
      return JSON.parse(storedValue) as Record<string, HeroBackgroundStyle>;
    } catch {
      return {};
    }
  });
  const [heroBackgroundColors, setHeroBackgroundColors] = useState<
    Record<string, BackgroundColorConfig>
  >(() => {
    if (typeof window === "undefined") {
      return {};
    }

    const storedValue = window.localStorage.getItem(HERO_BACKGROUND_COLORS_STORAGE_KEY);
    if (!storedValue) {
      return {};
    }

    try {
      return JSON.parse(storedValue) as Record<string, BackgroundColorConfig>;
    } catch {
      return {};
    }
  });
  const [bottomStyles, setBottomStyles] = useState<Record<string, BottomStyle>>(() => {
    if (typeof window === "undefined") {
      return {};
    }

    const storedValue = window.localStorage.getItem(BOTTOM_STYLES_STORAGE_KEY);
    if (!storedValue) {
      return {};
    }

    try {
      return JSON.parse(storedValue) as Record<string, BottomStyle>;
    } catch {
      return {};
    }
  });
  const [bottomBackgroundStyles, setBottomBackgroundStyles] = useState<
    Record<string, BottomBackgroundStyle>
  >(() => {
    if (typeof window === "undefined") {
      return {};
    }

    const storedValue = window.localStorage.getItem(BOTTOM_BACKGROUND_STYLES_STORAGE_KEY);
    if (!storedValue) {
      return {};
    }

    try {
      return JSON.parse(storedValue) as Record<string, BottomBackgroundStyle>;
    } catch {
      return {};
    }
  });
  const [bottomBackgroundColors, setBottomBackgroundColors] = useState<
    Record<string, BackgroundColorConfig>
  >(() => {
    if (typeof window === "undefined") {
      return {};
    }

    const storedValue = window.localStorage.getItem(BOTTOM_BACKGROUND_COLORS_STORAGE_KEY);
    if (!storedValue) {
      return {};
    }

    try {
      return JSON.parse(storedValue) as Record<string, BackgroundColorConfig>;
    } catch {
      return {};
    }
  });
  const [heroVisibility, setHeroVisibility] = useState<Record<string, boolean>>(() => {
    if (typeof window === "undefined") {
      return {};
    }

    const storedValue = window.localStorage.getItem(HERO_VISIBILITY_STORAGE_KEY);
    if (!storedValue) {
      return {};
    }

    try {
      return JSON.parse(storedValue) as Record<string, boolean>;
    } catch {
      return {};
    }
  });
  const [sectionStyles, setSectionStyles] = useState<Record<string, SectionBackgroundStyle>>(() => {
    if (typeof window === "undefined") {
      return {};
    }

    const storedValue = window.localStorage.getItem(SECTION_STYLES_STORAGE_KEY);
    if (!storedValue) {
      return {};
    }

    try {
      return JSON.parse(storedValue) as Record<string, SectionBackgroundStyle>;
    } catch {
      return {};
    }
  });
  const [sectionVisibility, setSectionVisibility] = useState<Record<string, boolean>>(() => {
    if (typeof window === "undefined") {
      return {};
    }

    const storedValue = window.localStorage.getItem(SECTION_VISIBILITY_STORAGE_KEY);
    if (!storedValue) {
      return {};
    }

    try {
      return JSON.parse(storedValue) as Record<string, boolean>;
    } catch {
      return {};
    }
  });
  const [faqOrientation, setFaqOrientation] = useState<"padrao" | "centralizado">(() => {
    if (typeof window === "undefined") {
      return "padrao";
    }

    const storedValue = window.localStorage.getItem(FAQ_ORIENTATION_STORAGE_KEY);
    return storedValue === "centralizado" ? "centralizado" : "padrao";
  });
  const [sectionDividerVisibility, setSectionDividerVisibility] = useState<Record<string, boolean>>(
    () => {
      if (typeof window === "undefined") {
        return {};
      }

      const storedValue = window.localStorage.getItem(SECTION_DIVIDER_VISIBILITY_STORAGE_KEY);
      if (!storedValue) {
        return {};
      }

      try {
        return JSON.parse(storedValue) as Record<string, boolean>;
      } catch {
        return {};
      }
    }
  );
  const [globalDividerStyle, setGlobalDividerStyle] = useState<DividerStyle>(() => {
    if (typeof window === "undefined") {
      return "padrao";
    }

    const storedValue = window.localStorage.getItem(GLOBAL_DIVIDER_STYLE_STORAGE_KEY);
    if (!storedValue) {
      return "padrao";
    }

    return storedValue === "largo" ? "largo" : "padrao";
  });

  useEffect(() => {
    document.documentElement.dataset.patternPreview = value;
  }, [value]);

  useEffect(() => {
    document.documentElement.dataset.patternParallax = isParallaxEnabled ? "true" : "false";
  }, [isParallaxEnabled]);

  useEffect(() => {
    const syncSections = () => {
      const nextHeaders = Array.from(
        document.querySelectorAll<HTMLElement>("[data-config-header]")
      ).map((element) => ({
        defaultType: (element.dataset.defaultHeaderType as HeaderType | undefined) ?? "normal",
        key: element.dataset.configHeader ?? "",
        label: element.dataset.configLabel ?? element.dataset.configHeader ?? "Header",
      }));

      setHeaders(nextHeaders.filter((header) => header.key));

      const nextHeroes = Array.from(
        document.querySelectorAll<HTMLElement>("[data-config-hero]")
      ).map((element) => ({
        defaultBackgroundStyle:
          (element.dataset.defaultHeroBackgroundStyle as HeroBackgroundStyle | undefined) ??
          "none",
        defaultStyle: (element.dataset.defaultHeroStyle as HeroStyle | undefined) ?? "padrao",
        key: element.dataset.configHero ?? "",
        label: element.dataset.configLabel ?? element.dataset.configHero ?? "Hero",
      }));

      setHeroes(nextHeroes.filter((hero) => hero.key));

      const nextBottoms = Array.from(
        document.querySelectorAll<HTMLElement>("[data-config-bottom]")
      ).map((element) => ({
        defaultBackgroundStyle:
          (element.dataset.defaultBottomBackgroundStyle as BottomBackgroundStyle | undefined) ??
          "fill",
        defaultStyle: (element.dataset.defaultBottomStyle as BottomStyle | undefined) ?? "default",
        key: element.dataset.configBottom ?? "",
        label: element.dataset.configLabel ?? element.dataset.configBottom ?? "Bottom",
      }));

      setBottoms(nextBottoms.filter((bottom) => bottom.key));

      const nextSections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-config-section]")
      ).map((element) => ({
        defaultBackgroundStyle:
          (element.dataset.defaultBackgroundStyle as SectionBackgroundStyle | undefined) ?? "none",
        defaultDividerVisible:
          document.querySelector<HTMLElement>(
            `[data-divider-for="${element.dataset.configSection ?? ""}"]`
          )?.dataset.defaultDividerVisible === "true",
        defaultOrientation:
          (element.dataset.defaultOrientation as "padrao" | "centralizado" | undefined) ??
          "padrao",
        layoutVariant: element.dataset.layoutVariant ?? "default",
        key: element.dataset.configSection ?? "",
        label: element.dataset.configLabel ?? element.dataset.configSection ?? "Section",
      }));

      setSections(nextSections.filter((section) => section.key));
    };

    const frameId = window.requestAnimationFrame(syncSections);
    const observer = new MutationObserver(syncSections);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    headers.forEach((header) => {
      const element = document.querySelector<HTMLElement>(
        `[data-config-header="${header.key}"]`
      );

      if (!element) {
        return;
      }

      element.dataset.headerType = headerTypes[header.key] ?? header.defaultType;
    });
  }, [headerTypes, headers]);

  useEffect(() => {
    heroes.forEach((hero) => {
      const element = document.querySelector<HTMLElement>(`[data-config-hero="${hero.key}"]`);

      if (!element) {
        return;
      }

      element.dataset.heroStyle = heroStyles[hero.key] ?? hero.defaultStyle;
      const appliedBackgroundStyle =
        heroBackgroundStyles[hero.key] ?? hero.defaultBackgroundStyle;
      const appliedBackgroundColors =
        heroBackgroundColors[hero.key] ?? DEFAULT_BACKGROUND_COLORS;
      element.dataset.heroBackgroundStyle = appliedBackgroundStyle;
      element.style.setProperty("--hero-background-fill", appliedBackgroundColors.fillHex);
      element.style.setProperty(
        "--hero-background-fill-rgb",
        hexToRgbTriplet(appliedBackgroundColors.fillHex)
      );
      element.style.setProperty("--hero-background-focus", appliedBackgroundColors.focoHex);
      element.style.setProperty(
        "--hero-background-focus-rgb",
        hexToRgbTriplet(appliedBackgroundColors.focoHex)
      );
      element.style.setProperty(
        "--hero-background-none",
        toRgbaString(appliedBackgroundColors.noneHex, appliedBackgroundColors.noneAlpha)
      );

      const isVisible = heroVisibility[hero.key] ?? true;
      element.hidden = !isVisible;
    });
  }, [heroStyles, heroBackgroundStyles, heroBackgroundColors, heroVisibility, heroes]);

  useEffect(() => {
    bottoms.forEach((bottom) => {
      const element = document.querySelector<HTMLElement>(
        `[data-config-bottom="${bottom.key}"]`
      );

      if (!element) {
        return;
      }

      element.dataset.bottomStyle = bottomStyles[bottom.key] ?? bottom.defaultStyle;
      element.dataset.bottomBackgroundStyle =
        bottomBackgroundStyles[bottom.key] ?? bottom.defaultBackgroundStyle;

      const appliedBackgroundColors =
        bottomBackgroundColors[bottom.key] ?? DEFAULT_BACKGROUND_COLORS;
      element.style.setProperty("--bottom-background-fill", appliedBackgroundColors.fillHex);
      element.style.setProperty(
        "--bottom-background-fill-rgb",
        hexToRgbTriplet(appliedBackgroundColors.fillHex)
      );
      element.style.setProperty("--bottom-background-focus", appliedBackgroundColors.focoHex);
      element.style.setProperty(
        "--bottom-background-focus-rgb",
        hexToRgbTriplet(appliedBackgroundColors.focoHex)
      );
      element.style.setProperty(
        "--bottom-background-none",
        toRgbaString(appliedBackgroundColors.noneHex, appliedBackgroundColors.noneAlpha)
      );
    });
  }, [bottomStyles, bottomBackgroundStyles, bottomBackgroundColors, bottoms]);

  useEffect(() => {
    sections.forEach((section) => {
      const element = document.querySelector<HTMLElement>(
        `[data-config-section="${section.key}"]`
      );

      if (!element) {
        return;
      }

      const appliedStyle = sectionStyles[section.key] ?? section.defaultBackgroundStyle;

      if (appliedStyle === "none") {
        delete element.dataset.sectionBackgroundStyle;
      } else {
        element.dataset.sectionBackgroundStyle = appliedStyle;
      }

      const isVisible = sectionVisibility[section.key] ?? true;
      element.hidden = !isVisible;

      if (section.key === "home-faq") {
        element.dataset.orientation = faqOrientation;
      }

      const dividerElement = document.querySelector<HTMLElement>(
        `[data-divider-for="${section.key}"]`
      );
      if (dividerElement) {
        dividerElement.dataset.dividerStyle = globalDividerStyle;
        dividerElement.hidden = !(sectionDividerVisibility[section.key] ?? section.defaultDividerVisible);
      }
    });
    document.documentElement.dataset.globalDividerStyle = globalDividerStyle;
  }, [
    sectionStyles,
    sectionVisibility,
    sectionDividerVisibility,
    globalDividerStyle,
    faqOrientation,
    sections,
  ]);

  const handleChange = (nextValue: PatternPreview) => {
    setValue(nextValue);
    document.documentElement.dataset.patternPreview = nextValue;
    window.localStorage.setItem(STORAGE_KEY, nextValue);
  };

  const handleParallaxChange = (nextValue: boolean) => {
    setIsParallaxEnabled(nextValue);
    document.documentElement.dataset.patternParallax = nextValue ? "true" : "false";
    window.localStorage.setItem(PARALLAX_STORAGE_KEY, String(nextValue));
  };

  const handleHeroStyleChange = (heroKey: string, nextValue: HeroStyle) => {
    setHeroStyles((currentValue) => {
      const nextState = {
        ...currentValue,
        [heroKey]: nextValue,
      };

      window.localStorage.setItem(HERO_STYLES_STORAGE_KEY, JSON.stringify(nextState));
      return nextState;
    });
  };

  const handleHeaderTypeChange = (headerKey: string, nextValue: HeaderType) => {
    setHeaderTypes((currentValue) => {
      const nextState = {
        ...currentValue,
        [headerKey]: nextValue,
      };

      window.localStorage.setItem(HEADER_TYPES_STORAGE_KEY, JSON.stringify(nextState));
      return nextState;
    });
  };

  const handleHeroVisibilityChange = (heroKey: string, nextValue: boolean) => {
    setHeroVisibility((currentValue) => {
      const nextState = {
        ...currentValue,
        [heroKey]: nextValue,
      };

      window.localStorage.setItem(HERO_VISIBILITY_STORAGE_KEY, JSON.stringify(nextState));
      return nextState;
    });
  };

  const handleHeroBackgroundStyleChange = (
    heroKey: string,
    nextValue: HeroBackgroundStyle
  ) => {
    setHeroBackgroundStyles((currentValue) => {
      const nextState = {
        ...currentValue,
        [heroKey]: nextValue,
      };

      window.localStorage.setItem(
        HERO_BACKGROUND_STYLES_STORAGE_KEY,
        JSON.stringify(nextState)
      );
      return nextState;
    });
  };

  const updateHeroBackgroundColors = (
    heroKey: string,
    recipe: (currentValue: BackgroundColorConfig) => BackgroundColorConfig
  ) => {
    setHeroBackgroundColors((currentValue) => {
      const nextConfig = recipe(currentValue[heroKey] ?? DEFAULT_BACKGROUND_COLORS);
      const nextState = {
        ...currentValue,
        [heroKey]: nextConfig,
      };

      window.localStorage.setItem(
        HERO_BACKGROUND_COLORS_STORAGE_KEY,
        JSON.stringify(nextState)
      );
      return nextState;
    });
  };

  const handleBottomStyleChange = (bottomKey: string, nextValue: BottomStyle) => {
    setBottomStyles((currentValue) => {
      const nextState = {
        ...currentValue,
        [bottomKey]: nextValue,
      };

      window.localStorage.setItem(BOTTOM_STYLES_STORAGE_KEY, JSON.stringify(nextState));
      return nextState;
    });
  };

  const handleBottomBackgroundStyleChange = (
    bottomKey: string,
    nextValue: BottomBackgroundStyle
  ) => {
    setBottomBackgroundStyles((currentValue) => {
      const nextState = {
        ...currentValue,
        [bottomKey]: nextValue,
      };

      window.localStorage.setItem(
        BOTTOM_BACKGROUND_STYLES_STORAGE_KEY,
        JSON.stringify(nextState)
      );
      return nextState;
    });
  };

  const updateBottomBackgroundColors = (
    bottomKey: string,
    recipe: (currentValue: BackgroundColorConfig) => BackgroundColorConfig
  ) => {
    setBottomBackgroundColors((currentValue) => {
      const nextConfig = recipe(currentValue[bottomKey] ?? DEFAULT_BACKGROUND_COLORS);
      const nextState = {
        ...currentValue,
        [bottomKey]: nextConfig,
      };

      window.localStorage.setItem(
        BOTTOM_BACKGROUND_COLORS_STORAGE_KEY,
        JSON.stringify(nextState)
      );
      return nextState;
    });
  };

  const handleSectionBackgroundStyleChange = (
    sectionKey: string,
    nextValue: SectionBackgroundStyle
  ) => {
    setSectionStyles((currentValue) => {
      const nextState = {
        ...currentValue,
        [sectionKey]: nextValue,
      };

      window.localStorage.setItem(SECTION_STYLES_STORAGE_KEY, JSON.stringify(nextState));
      return nextState;
    });
  };

  const handleSectionVisibilityChange = (sectionKey: string, nextValue: boolean) => {
    setSectionVisibility((currentValue) => {
      const nextState = {
        ...currentValue,
        [sectionKey]: nextValue,
      };

      window.localStorage.setItem(SECTION_VISIBILITY_STORAGE_KEY, JSON.stringify(nextState));
      return nextState;
    });
  };

  const handleFaqOrientationChange = (nextValue: "padrao" | "centralizado") => {
    setFaqOrientation(nextValue);
    window.localStorage.setItem(FAQ_ORIENTATION_STORAGE_KEY, nextValue);
  };

  const handleGlobalDividerStyleChange = (nextValue: DividerStyle) => {
    setGlobalDividerStyle(nextValue);
    window.localStorage.setItem(GLOBAL_DIVIDER_STYLE_STORAGE_KEY, nextValue);
  };

  const handleSectionDividerVisibilityChange = (sectionKey: string, nextValue: boolean) => {
    setSectionDividerVisibility((currentValue) => {
      const nextState = {
        ...currentValue,
        [sectionKey]: nextValue,
      };

      window.localStorage.setItem(
        SECTION_DIVIDER_VISIBILITY_STORAGE_KEY,
        JSON.stringify(nextState)
      );
      return nextState;
    });
  };

  return (
    <>
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed right-5 top-5 z-50 inline-flex h-14 min-w-14 items-center justify-center border border-[rgba(36,68,62,0.14)] bg-[rgba(247,241,232,0.96)] px-4 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-trust)] shadow-[0_18px_40px_rgba(15,23,42,0.16)] backdrop-blur-md transition-opacity hover:opacity-90"
        >
          Configs
        </button>
      ) : null}

      {isOpen ? (
        <div className="fixed right-5 top-5 z-50 flex h-[min(calc(100dvh-40px),calc(720px+380px))] w-[min(88vw,400px)] flex-col overflow-hidden border border-[rgba(36,68,62,0.14)] bg-[rgba(247,241,232,0.96)] shadow-[0_24px_54px_rgba(15,23,42,0.16)] backdrop-blur-md">
          <div className="flex items-start justify-between gap-4 border-b border-[rgba(36,68,62,0.1)] px-4 py-4">
            <div>
              <p className="type-action-label text-[11px] text-[var(--color-lightness)]">
                Configuracoes
              </p>
              <h1 className="mt-2 text-[15px] font-medium leading-[1.35] text-[var(--color-trust)]">
                Preview de patterns e estilos de secao
              </h1>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="shrink-0 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-opacity hover:opacity-70"
            >
              Fechar
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4">
            <section className="pb-4">
              <h2 className="type-action-label text-[11px] text-[var(--color-lightness)]">
                Padroes
              </h2>

              <label className="mt-3 grid gap-2">
                <span className="text-[13px] font-medium text-[var(--color-trust)]">
                  Visualizacao
                </span>
                <select
                  value={value}
                  onChange={(event) => handleChange(event.target.value as PatternPreview)}
                  className="w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 py-3 text-[14px] text-[var(--color-trust)] outline-none"
                >
                  {PATTERN_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="mt-4 flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={isParallaxEnabled}
                  onChange={(event) => handleParallaxChange(event.target.checked)}
                  className="h-4 w-4 accent-[var(--color-trust)]"
                />
                <span className="text-[13px] font-medium text-[var(--color-trust)]">
                  Ativar parallax
                </span>
              </label>
            </section>

            <section className="border-t border-[rgba(36,68,62,0.1)] pt-4">
              <h2 className="type-action-label text-[11px] text-[var(--color-lightness)]">
                Header
              </h2>

              <div className="mt-3 grid gap-3">
                {headers.map((header) => (
                  <div
                    key={header.key}
                    className="grid gap-2 border-b border-[rgba(36,68,62,0.08)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <span className="text-[13px] font-medium text-[var(--color-trust)]">
                      {header.label}
                    </span>
                    <span className="text-[12px] text-[rgba(36,68,62,0.62)]">Tipo do header</span>
                    <select
                      value={headerTypes[header.key] ?? header.defaultType}
                      onChange={(event) =>
                        handleHeaderTypeChange(header.key, event.target.value as HeaderType)
                      }
                      className="w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 py-3 text-[14px] text-[var(--color-trust)] outline-none"
                    >
                      <option value="normal">Normal</option>
                      <option value="sticky">Sticky</option>
                    </select>
                  </div>
                ))}
              </div>
            </section>

            <section className="border-t border-[rgba(36,68,62,0.1)] pt-4">
              <h2 className="type-action-label text-[11px] text-[var(--color-lightness)]">
                Hero
              </h2>

              <div className="mt-3 grid gap-3">
                {heroes.map((hero) => (
                  <div
                    key={hero.key}
                    className="grid gap-2 border-b border-[rgba(36,68,62,0.08)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <span className="text-[13px] font-medium text-[var(--color-trust)]">
                      {hero.label}
                    </span>
                    <span className="text-[12px] text-[rgba(36,68,62,0.62)]">
                      Estilo
                    </span>
                    <select
                      value={heroStyles[hero.key] ?? hero.defaultStyle}
                      onChange={(event) =>
                        handleHeroStyleChange(hero.key, event.target.value as HeroStyle)
                      }
                      className="w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 py-3 text-[14px] text-[var(--color-trust)] outline-none"
                    >
                      <option value="padrao">Padrao</option>
                      <option value="estilo_1">Estilo 1</option>
                      <option value="estilo_2">Estilo 2</option>
                    </select>

                    <span className="text-[12px] text-[rgba(36,68,62,0.62)]">
                      Configuracao de background
                    </span>
                    <select
                      value={heroBackgroundStyles[hero.key] ?? hero.defaultBackgroundStyle}
                      onChange={(event) =>
                        handleHeroBackgroundStyleChange(
                          hero.key,
                          event.target.value as HeroBackgroundStyle
                        )
                      }
                      className="w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 py-3 text-[14px] text-[var(--color-trust)] outline-none"
                    >
                      <option value="none">Opaco</option>
                      <option value="foco">Foco</option>
                      <option value="fill">Fill</option>
                    </select>

                    {renderHeroBackgroundControls({
                      backgroundColors:
                        heroBackgroundColors[hero.key] ?? DEFAULT_BACKGROUND_COLORS,
                      backgroundStyle:
                        heroBackgroundStyles[hero.key] ?? hero.defaultBackgroundStyle,
                      onChange: (nextValue) =>
                        updateHeroBackgroundColors(hero.key, (currentValue) => ({
                          ...currentValue,
                          ...nextValue,
                        })),
                    })}

                    <label className="mt-1 flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={heroVisibility[hero.key] ?? true}
                        onChange={(event) =>
                          handleHeroVisibilityChange(hero.key, event.target.checked)
                        }
                        className="h-4 w-4 accent-[var(--color-trust)]"
                      />
                      <span className="text-[12px] text-[var(--color-trust)]">
                        Mostrar na view
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            </section>

            <section className="border-t border-[rgba(36,68,62,0.1)] pt-4">
              <h2 className="type-action-label text-[11px] text-[var(--color-lightness)]">
                Bottom
              </h2>

              <div className="mt-3 grid gap-3">
                {bottoms.map((bottom) => (
                  <div
                    key={bottom.key}
                    className="grid gap-2 border-b border-[rgba(36,68,62,0.08)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <span className="text-[13px] font-medium text-[var(--color-trust)]">
                      {bottom.label}
                    </span>
                    <span className="text-[12px] text-[rgba(36,68,62,0.62)]">Estilo</span>
                    <select
                      value={bottomStyles[bottom.key] ?? bottom.defaultStyle}
                      onChange={(event) =>
                        handleBottomStyleChange(bottom.key, event.target.value as BottomStyle)
                      }
                      className="w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 py-3 text-[14px] text-[var(--color-trust)] outline-none"
                    >
                      <option value="default">Default</option>
                    </select>

                    <span className="text-[12px] text-[rgba(36,68,62,0.62)]">
                      Configuracao de background
                    </span>
                    <select
                      value={bottomBackgroundStyles[bottom.key] ?? bottom.defaultBackgroundStyle}
                      onChange={(event) =>
                        handleBottomBackgroundStyleChange(
                          bottom.key,
                          event.target.value as BottomBackgroundStyle
                        )
                      }
                      className="w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 py-3 text-[14px] text-[var(--color-trust)] outline-none"
                    >
                      <option value="none">Sem</option>
                      <option value="foco">Foco</option>
                      <option value="fill">Fill</option>
                    </select>

                    {renderHeroBackgroundControls({
                      backgroundColors:
                        bottomBackgroundColors[bottom.key] ?? DEFAULT_BACKGROUND_COLORS,
                      backgroundStyle:
                        bottomBackgroundStyles[bottom.key] ?? bottom.defaultBackgroundStyle,
                      onChange: (nextValue) =>
                        updateBottomBackgroundColors(bottom.key, (currentValue) => ({
                          ...currentValue,
                          ...nextValue,
                        })),
                    })}
                  </div>
                ))}
              </div>
            </section>

            <section className="border-t border-[rgba(36,68,62,0.1)] pt-4">
              <h2 className="type-action-label text-[11px] text-[var(--color-lightness)]">
                Secoes
              </h2>

              <div className="mt-3 grid gap-3">
                {sections.map((section) => (
                  <label
                    key={section.key}
                    className="grid gap-2 border-b border-[rgba(36,68,62,0.08)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <span className="text-[13px] font-medium text-[var(--color-trust)]">
                      {section.label}
                    </span>
                    <span className="text-[12px] text-[rgba(36,68,62,0.62)]">
                      Configuracao de background
                    </span>
                    <select
                      value={sectionStyles[section.key] ?? section.defaultBackgroundStyle}
                      onChange={(event) =>
                        handleSectionBackgroundStyleChange(
                          section.key,
                          event.target.value as SectionBackgroundStyle
                        )
                      }
                      className="w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 py-3 text-[14px] text-[var(--color-trust)] outline-none"
                    >
                      <option value="none">Sem</option>
                      <option value="foco">Foco</option>
                    </select>

                    <label className="mt-1 flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={sectionVisibility[section.key] ?? true}
                        onChange={(event) =>
                          handleSectionVisibilityChange(section.key, event.target.checked)
                        }
                        className="h-4 w-4 accent-[var(--color-trust)]"
                      />
                      <span className="text-[12px] text-[var(--color-trust)]">
                        Mostrar na view
                      </span>
                    </label>

                    <label className="mt-1 flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={
                          sectionDividerVisibility[section.key] ?? section.defaultDividerVisible
                        }
                        onChange={(event) =>
                          handleSectionDividerVisibilityChange(section.key, event.target.checked)
                        }
                        className="h-4 w-4 accent-[var(--color-trust)]"
                      />
                      <span className="text-[12px] text-[var(--color-trust)]">
                        Adicionar divisor
                      </span>
                    </label>

                    {section.key === "home-faq" && section.layoutVariant === "default" ? (
                      <>
                        <span className="text-[12px] text-[rgba(36,68,62,0.62)]">
                          Orientacao
                        </span>
                        <select
                          value={faqOrientation}
                          onChange={(event) =>
                            handleFaqOrientationChange(
                              event.target.value as "padrao" | "centralizado"
                            )
                          }
                          className="w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 py-3 text-[14px] text-[var(--color-trust)] outline-none"
                        >
                          <option value="padrao">Padrao</option>
                          <option value="centralizado">Centralizado</option>
                        </select>
                      </>
                    ) : null}
                  </label>
                ))}
              </div>
            </section>

            <section className="border-t border-[rgba(36,68,62,0.1)] pt-4">
              <h2 className="type-action-label text-[11px] text-[var(--color-lightness)]">
                Divisores
              </h2>

              <label className="mt-3 grid gap-2">
                <span className="text-[12px] text-[rgba(36,68,62,0.62)]">Estilo</span>
                <select
                  value={globalDividerStyle}
                  onChange={(event) =>
                    handleGlobalDividerStyleChange(event.target.value as DividerStyle)
                  }
                  className="w-full border border-[rgba(36,68,62,0.12)] bg-white px-3 py-3 text-[14px] text-[var(--color-trust)] outline-none"
                >
                  <option value="padrao">Padrao</option>
                  <option value="largo">Largo</option>
                </select>
              </label>
            </section>
          </div>
        </div>
      ) : null}
    </>
  );
}

function renderHeroBackgroundControls({
  backgroundColors,
  backgroundStyle,
  onChange,
}: Readonly<{
  backgroundColors: BackgroundColorConfig;
  backgroundStyle: HeroBackgroundStyle;
  onChange: (nextValue: Partial<BackgroundColorConfig>) => void;
}>) {
  if (backgroundStyle === "fill") {
    return (
      <div className="grid gap-2">
        <span className="text-[12px] text-[rgba(36,68,62,0.62)]">Hex do background</span>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={backgroundColors.fillHex}
            onChange={(event) => onChange({ fillHex: event.target.value })}
            className="h-11 w-11 border border-[rgba(36,68,62,0.12)] bg-white p-1"
          />
          <input
            type="text"
            value={backgroundColors.fillHex}
            onChange={(event) =>
              handleHexTextInputChange(event.target.value, (nextValue) =>
                onChange({ fillHex: nextValue })
              )
            }
            className="min-w-0 flex-1 border border-[rgba(36,68,62,0.12)] bg-white px-3 py-3 text-[14px] uppercase text-[var(--color-trust)] outline-none"
          />
        </div>
      </div>
    );
  }

  if (backgroundStyle === "foco") {
    return (
      <div className="grid gap-2">
        <span className="text-[12px] text-[rgba(36,68,62,0.62)]">Hex do background</span>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={backgroundColors.focoHex}
            onChange={(event) => onChange({ focoHex: event.target.value })}
            className="h-11 w-11 border border-[rgba(36,68,62,0.12)] bg-white p-1"
          />
          <input
            type="text"
            value={backgroundColors.focoHex}
            onChange={(event) =>
              handleHexTextInputChange(event.target.value, (nextValue) =>
                onChange({ focoHex: nextValue })
              )
            }
            className="min-w-0 flex-1 border border-[rgba(36,68,62,0.12)] bg-white px-3 py-3 text-[14px] uppercase text-[var(--color-trust)] outline-none"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-2">
      <span className="text-[12px] text-[rgba(36,68,62,0.62)]">Cor transparente</span>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={backgroundColors.noneHex}
          onChange={(event) => onChange({ noneHex: event.target.value })}
          className="h-11 w-11 border border-[rgba(36,68,62,0.12)] bg-white p-1"
        />
        <input
          type="text"
          value={backgroundColors.noneHex}
          onChange={(event) =>
            handleHexTextInputChange(event.target.value, (nextValue) =>
              onChange({ noneHex: nextValue })
            )
          }
          className="min-w-0 flex-1 border border-[rgba(36,68,62,0.12)] bg-white px-3 py-3 text-[14px] uppercase text-[var(--color-trust)] outline-none"
        />
      </div>
      <label className="grid gap-2">
        <span className="text-[12px] text-[rgba(36,68,62,0.62)]">
          Opacidade: {Math.round(backgroundColors.noneAlpha * 100)}%
        </span>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={Math.round(backgroundColors.noneAlpha * 100)}
          onChange={(event) =>
            onChange({ noneAlpha: Number(event.target.value) / 100 })
          }
          className="w-full accent-[var(--color-trust)]"
        />
      </label>
      <div className="border border-[rgba(36,68,62,0.12)] bg-white px-3 py-2 text-[12px] text-[var(--color-trust)]">
        {toRgbaString(backgroundColors.noneHex, backgroundColors.noneAlpha)}
      </div>
    </div>
  );
}

function handleHexTextInputChange(value: string, onValidValue: (nextValue: string) => void) {
  const normalizedValue = value.trim().toUpperCase();
  if (/^#[0-9A-F]{6}$/.test(normalizedValue)) {
    onValidValue(normalizedValue);
  }
}

function hexToRgbTriplet(hex: string) {
  const normalizedHex = hex.replace("#", "");
  if (!/^[0-9A-Fa-f]{6}$/.test(normalizedHex)) {
    return "36 68 62";
  }

  const red = Number.parseInt(normalizedHex.slice(0, 2), 16);
  const green = Number.parseInt(normalizedHex.slice(2, 4), 16);
  const blue = Number.parseInt(normalizedHex.slice(4, 6), 16);
  return `${red} ${green} ${blue}`;
}

function toRgbaString(hex: string, alpha: number) {
  const normalizedHex = hex.replace("#", "");
  if (!/^[0-9A-Fa-f]{6}$/.test(normalizedHex)) {
    return "rgba(247, 241, 232, 0)";
  }

  const red = Number.parseInt(normalizedHex.slice(0, 2), 16);
  const green = Number.parseInt(normalizedHex.slice(2, 4), 16);
  const blue = Number.parseInt(normalizedHex.slice(4, 6), 16);
  const normalizedAlpha = Math.max(0, Math.min(1, alpha));
  return `rgba(${red}, ${green}, ${blue}, ${normalizedAlpha})`;
}
