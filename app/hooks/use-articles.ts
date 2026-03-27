'use client';

import { useEffect, useState } from "react";
import type { ArticleListItem } from "../content/articles-content";

const DEFAULT_PAGE_SIZE = 6;

type ArticlesResponse = {
  featuredArticle: ArticleListItem | null;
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
  featuredArticle: ArticleListItem | null;
  articles: ArticleListItem[];
  total: number;
  isLoading: boolean;
  isLoadingMore: boolean;
  isEmpty: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => Promise<void>;
};

export function useArticles(query: string): UseArticlesResult {
  const [featuredArticle, setFeaturedArticle] = useState<ArticleListItem | null>(null);
  const [articles, setArticles] = useState<ArticleListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isEmpty, setIsEmpty] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [error, setError] = useState<string | null>(null);

  async function fetchArticles(page: number) {
    const params = new URLSearchParams({
      page: String(page),
      pageSize: String(DEFAULT_PAGE_SIZE),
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
  }

  useEffect(() => {
    let isActive = true;

    async function loadInitialPage() {
      setIsLoading(true);

      try {
        const data = await fetchArticles(1);

        if (!isActive) {
          return;
        }

        setFeaturedArticle(data.featuredArticle);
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

        setFeaturedArticle(null);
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
  }, [query]);

  async function loadMore() {
    if (isLoading || isLoadingMore || !hasMore) {
      return;
    }

    setIsLoadingMore(true);

    try {
      const data = await fetchArticles(currentPage + 1);
      setArticles((currentItems) => [...currentItems, ...data.items]);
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
    featuredArticle,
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
