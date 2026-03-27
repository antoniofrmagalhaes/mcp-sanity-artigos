import { NextRequest, NextResponse } from "next/server";
import type { ArticleListItem } from "@/app/content/articles-content";
import { formatArticleDate } from "@/app/content/articles-content";
import { sanityClient } from "@/sanity/lib/client";
import { articlesPageQuery } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

const DEFAULT_PAGE_SIZE = 6;
const MAX_PAGE_SIZE = 24;

type ArticleQueryItem = {
  slug?: string;
  category?: string;
  title?: string;
  excerpt?: string;
  readTime?: string;
  publishedAt?: string;
  featured?: boolean;
  coverImage?: string;
  coverImageAlt?: string;
  author?: ArticleListItem["author"];
};

type ArticlesPageQueryResult = {
  featuredArticle: ArticleQueryItem | null;
  items: ArticleQueryItem[];
  total: number;
};

function parsePositiveInteger(value: string | null, fallback: number) {
  const parsed = Number.parseInt(value ?? "", 10);

  if (!Number.isFinite(parsed) || parsed < 1) {
    return fallback;
  }

  return parsed;
}

function normalizeArticle(
  item: ArticleQueryItem | null | undefined,
): ArticleListItem | null {
  if (
    !item?.slug ||
    !item.category ||
    !item.title ||
    !item.excerpt ||
    !item.readTime ||
    !item.publishedAt
  ) {
    return null;
  }

  return {
    slug: item.slug,
    category: item.category,
    title: item.title,
    excerpt: item.excerpt,
    readTime: item.readTime,
    publishedAt: formatArticleDate(item.publishedAt),
    featured: item.featured ?? false,
    coverImage: item.coverImage,
    coverImageAlt: item.coverImageAlt,
    author: item.author,
  };
}

function toSearchPattern(query: string) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return "";
  }

  return `*${normalized.split(/\s+/).join("*")}*`;
}

export async function GET(request: NextRequest) {
  if (!sanityClient) {
    return NextResponse.json(
      {
        featuredArticle: null,
        items: [],
        source: "sanity",
        configured: false,
        page: 1,
        pageSize: DEFAULT_PAGE_SIZE,
        total: 0,
        hasMore: false,
        error: "Sanity não configurado.",
      },
      { status: 503 },
    );
  }

  const page = parsePositiveInteger(request.nextUrl.searchParams.get("page"), 1);
  const requestedPageSize = parsePositiveInteger(
    request.nextUrl.searchParams.get("pageSize"),
    DEFAULT_PAGE_SIZE,
  );
  const pageSize = Math.min(requestedPageSize, MAX_PAGE_SIZE);
  const search = toSearchPattern(request.nextUrl.searchParams.get("query") ?? "");
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const listStart = start + 1;
  const listEnd = end + 1;

  try {
    const result = await sanityClient.fetch<ArticlesPageQueryResult>(
      articlesPageQuery,
      { search, listStart, listEnd },
    );
    const featuredArticle = normalizeArticle(result?.featuredArticle);
    const items = (Array.isArray(result?.items) ? result.items : [])
      .map((item) => normalizeArticle(item))
      .filter((item): item is ArticleListItem => item !== null);
    const total = typeof result?.total === "number" ? result.total : 0;
    const listTotal = Math.max(total - (featuredArticle ? 1 : 0), 0);
    const loadedCount = start + items.length;

    return NextResponse.json({
      featuredArticle,
      items,
      source: "sanity",
      configured: true,
      empty: total === 0,
      page,
      pageSize,
      total,
      hasMore: loadedCount < listTotal,
    });
  } catch {
    return NextResponse.json(
      {
        featuredArticle: null,
        items: [],
        source: "sanity",
        configured: true,
        page,
        pageSize,
        total: 0,
        hasMore: false,
        error: "Não foi possível carregar os artigos no Sanity.",
      },
      { status: 500 },
    );
  }
}
