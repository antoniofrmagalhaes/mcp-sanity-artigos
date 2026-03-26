'use client';

import { useEffect, useState } from "react";
import type { MediaAppearanceItem } from "../content/site-content";

type MediaAppearancesResponse = {
  items: MediaAppearanceItem[];
  source: "sanity";
  configured: boolean;
  empty?: boolean;
  error?: string;
};

type UseMediaAppearancesResult = {
  items: MediaAppearanceItem[];
  isLoading: boolean;
  source: "sanity";
  configured: boolean;
  isEmpty: boolean;
  error: string | null;
};

export function useMediaAppearances(): UseMediaAppearancesResult {
  const [items, setItems] = useState<MediaAppearanceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [source, setSource] = useState<"sanity">("sanity");
  const [configured, setConfigured] = useState(false);
  const [isEmpty, setIsEmpty] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadMediaAppearances() {
      try {
        const response = await fetch("/api/media-appearances", {
          cache: "no-store",
        });
        const data = (await response.json()) as MediaAppearancesResponse;

        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch media appearances");
        }

        if (!isActive) {
          return;
        }

        setItems(data.items);
        setSource(data.source);
        setConfigured(data.configured);
        setIsEmpty(Boolean(data.empty || data.items.length === 0));
        setError(null);
      } catch (caughtError) {
        if (!isActive) {
          return;
        }

        setItems([]);
        setIsEmpty(false);
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Não foi possível carregar a lista de publicações.",
        );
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
  }, []);

  return {
    items,
    isLoading,
    source,
    configured,
    isEmpty,
    error,
  };
}
