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
const SECTION_STYLES_STORAGE_KEY = "section-style-config";

type SectionBackgroundStyle = "none" | "foco";
type ConfigurableSection = {
  defaultBackgroundStyle: SectionBackgroundStyle;
  key: string;
  label: string;
};

const PATTERN_OPTIONS: Array<{ label: string; value: PatternPreview }> = [
  { label: "Sem padrao", value: "none" },
  { label: "Grade editorial", value: "editorial-grid" },
  { label: "Pontilhado", value: "dot-pattern" },
  { label: "Grao suave", value: "soft-grain" },
  { label: "Linhas finas", value: "fine-lines" },
  { label: "Linhas de contorno", value: "contour-lines" },
  { label: "Identidade visual", value: "identidade-visual" },
];

export default function PatternPreviewControl() {
  const pathname = usePathname();
  const [value, setValue] = useState<PatternPreview>(() => {
    if (typeof window === "undefined") {
      return "none";
    }

    const storedValue = window.localStorage.getItem(STORAGE_KEY) as PatternPreview | null;
    return PATTERN_OPTIONS.some((option) => option.value === storedValue) ? storedValue : "none";
  });
  const [isParallaxEnabled, setIsParallaxEnabled] = useState<boolean>(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.localStorage.getItem(PARALLAX_STORAGE_KEY) === "true";
  });
  const [sections, setSections] = useState<ConfigurableSection[]>([]);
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

  useEffect(() => {
    document.documentElement.dataset.patternPreview = value;
  }, [value]);

  useEffect(() => {
    document.documentElement.dataset.patternParallax = isParallaxEnabled ? "true" : "false";
  }, [isParallaxEnabled]);

  useEffect(() => {
    const nextSections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-config-section]")
    ).map((element) => ({
      defaultBackgroundStyle:
        (element.dataset.defaultBackgroundStyle as SectionBackgroundStyle | undefined) ?? "none",
      key: element.dataset.configSection ?? "",
      label: element.dataset.configLabel ?? element.dataset.configSection ?? "Section",
    }));

    setSections(nextSections.filter((section) => section.key));
  }, [pathname]);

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
        return;
      }

      element.dataset.sectionBackgroundStyle = appliedStyle;
    });
  }, [sectionStyles, sections]);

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

  return (
    <div className="fixed right-5 bottom-24 z-50 w-[min(88vw,240px)] border border-[rgba(36,68,62,0.12)] bg-[rgba(247,241,232,0.96)] p-4 shadow-[0_18px_40px_rgba(15,23,42,0.12)] backdrop-blur-sm">
      <div className="grid gap-4">
        <section className="border-b border-[rgba(36,68,62,0.1)] pb-4">
          <h2 className="type-action-label text-[11px] text-[var(--color-lightness)]">
            Padroes
          </h2>

          <label className="mt-3 grid gap-2">
            <span className="text-[13px] text-[var(--color-trust)]">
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

          <label className="mt-3 flex items-center gap-3">
            <input
              type="checkbox"
              checked={isParallaxEnabled}
              onChange={(event) => handleParallaxChange(event.target.checked)}
              className="h-4 w-4 accent-[var(--color-trust)]"
            />
            <span className="text-[13px] text-[var(--color-trust)]">
              Ativar parallax
            </span>
          </label>
        </section>

        <section>
          <h2 className="type-action-label text-[11px] text-[var(--color-lightness)]">
            Secoes
          </h2>

          <div className="mt-3 grid gap-3">
            {sections.map((section) => (
              <label key={section.key} className="grid gap-2">
                <span className="text-[13px] text-[var(--color-trust)]">
                  {section.label}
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
              </label>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
