'use client';

import { useEffect, useState } from "react";
import type { MediaAppearanceItem } from "../content/site-content";

const DEFAULT_PAGE_SIZE = 6;

type MediaAppearancesResponse = {
  items: MediaAppearanceItem[];
  source: "sanity";
  configured: boolean;
  page: number;
  pageSize: number;
  hasMore: boolean;
  total?: number;
  empty?: boolean;
  error?: string;
};

type UseMediaAppearancesResult = {
  items: MediaAppearanceItem[];
  isLoading: boolean;
  isLoadingMore: boolean;
  source: "sanity";
  configured: boolean;
  isEmpty: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => Promise<void>;
};

export function useMediaAppearances(): UseMediaAppearancesResult {
  const [items, setItems] = useState<MediaAppearanceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [source, setSource] = useState<"sanity">("sanity");
  const [configured, setConfigured] = useState(false);
  const [isEmpty, setIsEmpty] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [error, setError] = useState<string | null>(null);

  async function fetchMediaAppearances(page: number) {
    const response = await fetch(
      `/api/media-appearances?page=${page}&pageSize=${DEFAULT_PAGE_SIZE}`,
      {
        cache: "no-store",
      },
    );
    const data = (await response.json()) as MediaAppearancesResponse;

    if (!response.ok) {
      throw new Error(data.error || "Failed to fetch media appearances");
    }

    return data;
  }

  useEffect(() => {
    let isActive = true;

    async function loadInitialPage() {
      try {
        const data = await fetchMediaAppearances(1);

        if (!isActive) {
          return;
        }

        setItems(data.items);
        setSource(data.source);
        setConfigured(data.configured);
        setHasMore(data.hasMore);
        setCurrentPage(data.page);
        setIsEmpty(Boolean(data.empty));
        setError(null);
      } catch (caughtError) {
        if (!isActive) {
          return;
        }

        setItems([]);
        setHasMore(false);
        setCurrentPage(0);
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

    loadInitialPage();

    return () => {
      isActive = false;
    };
  }, []);

  async function loadMore() {
    if (isLoading || isLoadingMore || !hasMore) {
      return;
    }

    setIsLoadingMore(true);

    try {
      const data = await fetchMediaAppearances(currentPage + 1);

      setItems((currentItems) => [...currentItems, ...data.items]);
      setSource(data.source);
      setConfigured(data.configured);
      setHasMore(data.hasMore);
      setCurrentPage(data.page);
      setError(null);
    } catch {
      setHasMore(false);
    } finally {
      setIsLoadingMore(false);
    }
  }

  return {
    items,
    isLoading,
    isLoadingMore,
    source,
    configured,
    isEmpty,
    error,
    hasMore,
    loadMore,
  };
}
