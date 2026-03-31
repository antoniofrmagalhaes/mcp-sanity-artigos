"use client";

import { useEffect, useState } from "react";

type PatternPreview =
  | "none"
  | "editorial-grid"
  | "dot-pattern"
  | "soft-grain"
  | "fine-lines"
  | "contour-lines"
  | "identidade-visual";

const STORAGE_KEY = "pattern-preview-mode";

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
  const [value, setValue] = useState<PatternPreview>(() => {
    if (typeof window === "undefined") {
      return "none";
    }

    const storedValue = window.localStorage.getItem(STORAGE_KEY) as PatternPreview | null;
    return PATTERN_OPTIONS.some((option) => option.value === storedValue) ? storedValue : "none";
  });

  useEffect(() => {
    document.documentElement.dataset.patternPreview = value;
  }, [value]);

  const handleChange = (nextValue: PatternPreview) => {
    setValue(nextValue);
    document.documentElement.dataset.patternPreview = nextValue;
    window.localStorage.setItem(STORAGE_KEY, nextValue);
  };

  return (
    <div className="fixed right-5 bottom-24 z-50 w-[min(88vw,240px)] border border-[rgba(36,68,62,0.12)] bg-[rgba(247,241,232,0.96)] p-4 shadow-[0_18px_40px_rgba(15,23,42,0.12)] backdrop-blur-sm">
      <label className="grid gap-2">
        <span className="type-action-label text-[11px] text-[var(--color-lightness)]">
          Visualizacao de padrao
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
    </div>
  );
}
