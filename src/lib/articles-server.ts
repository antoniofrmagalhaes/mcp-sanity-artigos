import type { ArticleAuthor, ArticleDetail, ArticleListItem } from "@/content/articles-content";
import { formatArticleDate } from "@/content/articles-content";
import { sanityClient } from "@/sanity/lib/client";
import {
  articleBySlugQuery,
  articlesCountQuery,
  articlesListQuery,
  articleSlugsQuery,
  featuredArticlesQuery,
} from "@/sanity/lib/queries";

export const DEFAULT_ARTICLES_PAGE_SIZE = 6;
export const MAX_ARTICLES_PAGE_SIZE = 24;
export const FEATURED_ARTICLES_LIMIT = 7;

type ArticleQueryItem = {
  _id?: string;
  cid?: string;
  slug?: string;
  title?: string;
  excerpt?: string;
  publishedAt?: string;
  featured?: boolean;
  topics?: string[];
  author?: ArticleAuthor;
  coAuthors?: ArticleAuthor[];
  publicationLink?: {
    title?: string;
    href?: string;
  };
  displayMode?: ArticleListItem["displayMode"];
  coverImage?: string;
  coverImageAlt?: string;
};

type SanityArticle = ArticleQueryItem & {
  frontMatter?: ArticleDetail["frontMatter"];
  publication?: ArticleDetail["publication"];
  sections?: ArticleDetail["sections"];
  footnotes?: ArticleDetail["footnotes"];
  references?: ArticleDetail["references"];
};

export type ArticlesListData = {
  featuredArticles: ArticleListItem[];
  items: ArticleListItem[];
  source: "sanity";
  configured: boolean;
  empty: boolean;
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
  error?: string;
};

export function toSearchPattern(query: string) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return "";
  }

  return `*${normalized.split(/\s+/).join("*")}*`;
}

function normalizeArticle(item: ArticleQueryItem | null | undefined): ArticleListItem | null {
  const normalizedTopics = Array.isArray(item?.topics)
    ? item.topics.filter(
        (topic): topic is string => typeof topic === "string" && topic.trim().length > 0,
      )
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
    !item.author?.name ||
    !item.author?.description
  ) {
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
    author: item.author,
    coAuthors: Array.isArray(item.coAuthors) ? item.coAuthors : [],
    publicationLink: normalizedPublicationLink,
    displayMode: item.displayMode ?? "editorial-header",
    coverImage: item.coverImage,
    coverImageAlt: item.coverImageAlt,
  };
}

function uniqueArticlesBySlug(items: ArticleListItem[]) {
  const seenSlugs = new Set<string>();

  return items.filter((item) => {
    if (seenSlugs.has(item.slug)) {
      return false;
    }

    seenSlugs.add(item.slug);
    return true;
  });
}

export function normalizeArticleDetail(
  item: SanityArticle | null | undefined,
): ArticleDetail | null {
  const listItem = normalizeArticle(item);

  if (
    !listItem ||
    !item?.frontMatter ||
    !Array.isArray(item.sections) ||
    !Array.isArray(item.footnotes)
  ) {
    return null;
  }

  return {
    ...listItem,
    frontMatter: item.frontMatter,
    publication: item.publication ?? {},
    sections: item.sections,
    footnotes: item.footnotes,
    references: Array.isArray(item.references) ? item.references : [],
  };
}

export async function getArticlesListFromSanity(input: {
  page: number;
  pageSize: number;
  query?: string;
}): Promise<ArticlesListData> {
  if (!sanityClient) {
    return {
      featuredArticles: [],
      items: [],
      source: "sanity",
      configured: false,
      empty: true,
      page: input.page,
      pageSize: input.pageSize,
      total: 0,
      hasMore: false,
      error: "Sanity não configurado.",
    };
  }

  const page = Math.max(1, input.page);
  const pageSize = Math.min(Math.max(1, input.pageSize), MAX_ARTICLES_PAGE_SIZE);
  const search = toSearchPattern(input.query ?? "");
  const hasSearch = search.length > 0;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  try {
    const featuredResult = hasSearch
      ? []
      : await sanityClient.fetch<ArticleQueryItem[]>(
          featuredArticlesQuery,
          { search },
          { next: { revalidate: 1800 } },
        );
    const featuredArticles = uniqueArticlesBySlug(
      (Array.isArray(featuredResult) ? featuredResult : [])
        .map((item) => normalizeArticle(item))
        .filter((item): item is ArticleListItem => item !== null),
    ).slice(0, FEATURED_ARTICLES_LIMIT);
    const featuredArticleIds = featuredArticles.map((item) => item.id);
    const featuredArticleSlugs = featuredArticles.map((item) => item.slug);

    const [listResult, listTotal] = await Promise.all([
      sanityClient.fetch<ArticleQueryItem[]>(
        articlesListQuery,
        { search, start, end, featuredArticleIds, featuredArticleSlugs },
        { next: { revalidate: 1800 } },
      ),
      sanityClient.fetch<number>(
        articlesCountQuery,
        { search, featuredArticleIds, featuredArticleSlugs },
        { next: { revalidate: 1800 } },
      ),
    ]);

    const items = uniqueArticlesBySlug(
      (Array.isArray(listResult) ? listResult : [])
        .map((item) => normalizeArticle(item))
        .filter((item): item is ArticleListItem => item !== null),
    );
    const total = listTotal + featuredArticles.length;
    const loadedCount = start + items.length;

    return {
      featuredArticles,
      items,
      source: "sanity",
      configured: true,
      empty: total === 0,
      page,
      pageSize,
      total,
      hasMore: loadedCount < listTotal,
    };
  } catch {
    return {
      featuredArticles: [],
      items: [],
      source: "sanity",
      configured: true,
      empty: true,
      page,
      pageSize,
      total: 0,
      hasMore: false,
      error: "Não foi possível carregar os artigos no Sanity.",
    };
  }
}

export async function getArticleBySlugFromSanity(slug: string) {
  if (!sanityClient) {
    return null;
  }

  return sanityClient.fetch<SanityArticle | null>(
    articleBySlugQuery,
    { slug },
    { next: { revalidate: 1800 } },
  );
}

type ArticleSlugItem = {
  slug?: string;
  publishedAt?: string;
};

export async function getArticleSlugsFromSanity() {
  if (!sanityClient) {
    return [] as Array<{ slug: string; publishedAt?: string }>;
  }

  const result = await sanityClient.fetch<ArticleSlugItem[]>(
    articleSlugsQuery,
    {},
    { next: { revalidate: 1800 } },
  );

  return (Array.isArray(result) ? result : [])
    .filter((item): item is { slug: string; publishedAt?: string } => Boolean(item?.slug))
    .map((item) => ({
      slug: item.slug,
      publishedAt: item.publishedAt,
    }));
}
