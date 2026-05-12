"use client";

import { useCallback, useEffect, useState } from "react";
import type { ArticleListItem } from "@/content/articles-content";
import { DEFAULT_ARTICLES_PAGE_SIZE } from "@/lib/articles-server";

export type ArticlesResponse = {
  featuredArticles: ArticleListItem[];
  items: ArticleListItem[];
  source: "sanity";
  configured: boolean;
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
  empty?: boolean;
  error?: string;
};

type UseArticlesResult = {
  featuredArticles: ArticleListItem[];
  articles: ArticleListItem[];
  total: number;
  isLoading: boolean;
  isLoadingMore: boolean;
  isEmpty: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => Promise<void>;
};

function mergeUniqueArticlesBySlug(currentItems: ArticleListItem[], nextItems: ArticleListItem[]) {
  const existingSlugs = new Set(currentItems.map((item) => item.slug));
  const uniqueNextItems = nextItems.filter((item) => {
    if (existingSlugs.has(item.slug)) {
      return false;
    }

    existingSlugs.add(item.slug);
    return true;
  });

  return [...currentItems, ...uniqueNextItems];
}

export function useArticles(query: string, initialData?: ArticlesResponse): UseArticlesResult {
  const [featuredArticles, setFeaturedArticles] = useState<ArticleListItem[]>(
    initialData?.featuredArticles ?? [],
  );
  const [articles, setArticles] = useState<ArticleListItem[]>(initialData?.items ?? []);
  const [total, setTotal] = useState(initialData?.total ?? 0);
  const [isLoading, setIsLoading] = useState(!initialData);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isEmpty, setIsEmpty] = useState(Boolean(initialData?.empty));
  const [hasMore, setHasMore] = useState(Boolean(initialData?.hasMore));
  const [currentPage, setCurrentPage] = useState(initialData?.page ?? 0);
  const [error, setError] = useState<string | null>(initialData?.error ?? null);

  const fetchArticles = useCallback(
    async (page: number) => {
      const params = new URLSearchParams({
        page: String(page),
        pageSize: String(DEFAULT_ARTICLES_PAGE_SIZE),
      });

      if (query.trim()) {
        params.set("query", query.trim());
      }

      const response = await fetch(`/api/articles?${params.toString()}`, {
        cache: "no-store",
      });
      const data = (await response.json()) as ArticlesResponse;

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch articles");
      }

      return data;
    },
    [query],
  );

  useEffect(() => {
    let isActive = true;
    const isBlankQuery = query.trim().length === 0;

    if (isBlankQuery && initialData) {
      setFeaturedArticles(initialData.featuredArticles ?? []);
      setArticles(initialData.items ?? []);
      setTotal(initialData.total ?? 0);
      setHasMore(Boolean(initialData.hasMore));
      setCurrentPage(initialData.page ?? 1);
      setIsEmpty(Boolean(initialData.empty));
      setError(initialData.error ?? null);
      setIsLoading(false);
      return () => {
        isActive = false;
      };
    }

    async function loadInitialPage() {
      setIsLoading(true);

      try {
        const data = await fetchArticles(1);

        if (!isActive) {
          return;
        }

        setFeaturedArticles(data.featuredArticles ?? []);
        setArticles(data.items);
        setTotal(data.total);
        setHasMore(data.hasMore);
        setCurrentPage(data.page);
        setIsEmpty(Boolean(data.empty));
        setError(null);
      } catch (caughtError) {
        if (!isActive) {
          return;
        }

        setFeaturedArticles([]);
        setArticles([]);
        setTotal(0);
        setHasMore(false);
        setCurrentPage(0);
        setIsEmpty(false);
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Não foi possível carregar os artigos.",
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
  }, [fetchArticles, initialData, query]);

  async function loadMore() {
    if (isLoading || isLoadingMore || !hasMore) {
      return;
    }

    setIsLoadingMore(true);

    try {
      const data = await fetchArticles(currentPage + 1);
      setArticles((currentItems) => mergeUniqueArticlesBySlug(currentItems, data.items));
      setTotal(data.total);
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
    featuredArticles,
    articles,
    total,
    isLoading,
    isLoadingMore,
    isEmpty,
    error,
    hasMore,
    loadMore,
  };
}
