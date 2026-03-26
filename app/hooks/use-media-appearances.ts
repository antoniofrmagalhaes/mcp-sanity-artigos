'use client';

import { useEffect, useState } from "react";
import type { MediaAppearanceItem } from "../content/site-content";

type MediaAppearancesResponse = {
  items: MediaAppearanceItem[];
  source: "sanity" | "fallback";
  configured: boolean;
};

type UseMediaAppearancesResult = {
  items: MediaAppearanceItem[];
  isLoading: boolean;
  source: "sanity" | "fallback";
  configured: boolean;
};

export function useMediaAppearances(
  fallbackItems: MediaAppearanceItem[],
): UseMediaAppearancesResult {
  const [items, setItems] = useState<MediaAppearanceItem[]>(fallbackItems);
  const [isLoading, setIsLoading] = useState(true);
  const [source, setSource] = useState<"sanity" | "fallback">("fallback");
  const [configured, setConfigured] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function loadMediaAppearances() {
      try {
        const response = await fetch("/api/media-appearances", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch media appearances");
        }

        const data = (await response.json()) as MediaAppearancesResponse;

        if (!isActive) {
          return;
        }

        setItems(data.items);
        setSource(data.source);
        setConfigured(data.configured);
      } catch {
        if (!isActive) {
          return;
        }

        setItems(fallbackItems);
        setSource("fallback");
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadMediaAppearances();

    return () => {
      isActive = false;
    };
  }, [fallbackItems]);

  return {
    items,
    isLoading,
    source,
    configured,
  };
}
