"use client";

import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  type HomeLayoutPreset,
  type HomeSectionKey,
  type HomeSectionVariant,
} from "./config";
import {
  defaultHomeLayoutPreset,
  normalizeHomeLayoutPreset,
  parseHomeLayoutPresetJson,
} from "./preset";

const STORAGE_KEY = "home-layout-preset-draft";

type HomeLayoutContextValue = {
  preset: HomeLayoutPreset;
  setSectionEnabled: (key: HomeSectionKey, enabled: boolean) => void;
  setSectionVariant: (key: HomeSectionKey, variant: HomeSectionVariant) => void;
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
    const storedValue = window.localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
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
  }, [preset]);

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
        setSectionEnabled,
        setSectionVariant,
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
