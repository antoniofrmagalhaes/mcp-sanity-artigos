import { NextRequest, NextResponse } from "next/server";
import type { ArticleAuthor, ArticleListItem } from "@/content/articles-content";
import { formatArticleDate, getPrimaryAuthor } from "@/content/articles-content";
import { sanityClient } from "@/sanity/lib/client";
import {
  articlesCountQuery,
  articlesListQuery,
  featuredArticlesQuery,
} from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

const DEFAULT_PAGE_SIZE = 6;
const MAX_PAGE_SIZE = 24;

type ArticleQueryItem = {
  _id?: string;
  cid?: string;
  slug?: string;
  title?: string;
  excerpt?: string;
  publishedAt?: string;
  featured?: boolean;
  topics?: string[];
  authors?: ArticleAuthor[];
  publicationLink?: {
    title?: string;
    href?: string;
  };
  displayMode?: ArticleListItem["displayMode"];
  coverImage?: string;
  coverImageAlt?: string;
};

const FEATURED_ARTICLES_LIMIT = 7;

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
  const normalizedTopics = Array.isArray(item?.topics)
    ? item.topics.filter((topic): topic is string => typeof topic === "string" && topic.trim().length > 0)
    : [];

  const normalizedPublicationLink =
    item?.publicationLink?.title && item.publicationLink.href
      ? {
          title: item.publicationLink.title,
          href: item.publicationLink.href,
        }
      : undefined;

  if (
    !item?._id ||
    !item.slug ||
    !item.title ||
    !item.excerpt ||
    !item.publishedAt ||
    normalizedTopics.length === 0 ||
    !Array.isArray(item.authors) ||
    item.authors.length === 0
  ) {
    return null;
  }

  const primaryAuthor = getPrimaryAuthor(item.authors);

  if (!primaryAuthor) {
    return null;
  }

  return {
    id: item._id,
    cid: item.cid,
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt,
    publishedAt: formatArticleDate(item.publishedAt),
    featured: item.featured ?? false,
    topics: normalizedTopics,
    authors: item.authors,
    primaryAuthor,
    publicationLink: normalizedPublicationLink,
    displayMode: item.displayMode ?? "editorial-header",
    coverImage: item.coverImage,
    coverImageAlt: item.coverImageAlt,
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
        featuredArticles: [],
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

  try {
    const featuredResult = await sanityClient.fetch<ArticleQueryItem[]>(
      featuredArticlesQuery,
      { search },
    );
    const featuredArticles = (Array.isArray(featuredResult) ? featuredResult : [])
      .map((item) => normalizeArticle(item))
      .filter((item): item is ArticleListItem => item !== null)
      .slice(0, FEATURED_ARTICLES_LIMIT);
    const featuredArticleIds = featuredArticles.map((item) => item.id);

    const [listResult, listTotal] = await Promise.all([
      sanityClient.fetch<ArticleQueryItem[]>(articlesListQuery, {
        search,
        start,
        end,
        featuredArticleIds,
      }),
      sanityClient.fetch<number>(articlesCountQuery, {
        search,
        featuredArticleIds,
      }),
    ]);

    const items = (Array.isArray(listResult) ? listResult : [])
      .map((item) => normalizeArticle(item))
      .filter((item): item is ArticleListItem => item !== null);
    const total = listTotal + featuredArticles.length;
    const loadedCount = start + items.length;

    return NextResponse.json({
      featuredArticles,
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
        featuredArticles: [],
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
