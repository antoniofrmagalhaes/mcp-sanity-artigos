import { NextRequest, NextResponse } from "next/server";
import type { MediaAppearanceItem } from "@/app/content/site-content";
import { sanityClient } from "@/sanity/lib/client";
import { mediaAppearancesPageQuery } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";
const DEFAULT_PAGE_SIZE = 6;
const MAX_PAGE_SIZE = 24;

type MediaAppearancesQueryResult = {
  items: Partial<MediaAppearanceItem>[];
  total: number;
};

function normalizeMediaAppearance(
  item: Partial<MediaAppearanceItem>,
): MediaAppearanceItem | null {
  if (
    !item.title ||
    !item.description ||
    !item.source ||
    !item.href ||
    !item.ctaLabel ||
    !item.thumbnail
  ) {
    return null;
  }

  return {
    category: item.category === "video" ? "video" : "news",
    title: item.title,
    description: item.description,
    source: item.source,
    href: item.href,
    ctaLabel: item.ctaLabel,
    thumbnail: item.thumbnail,
  };
}

function parsePositiveInteger(value: string | null, fallback: number) {
  const parsed = Number.parseInt(value ?? "", 10);

  if (!Number.isFinite(parsed) || parsed < 1) {
    return fallback;
  }

  return parsed;
}

export async function GET(request: NextRequest) {
  if (!sanityClient) {
    return NextResponse.json(
      {
        items: [],
        source: "sanity",
        configured: false,
        page: 1,
        pageSize: DEFAULT_PAGE_SIZE,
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
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  try {
    const result = await sanityClient.fetch<MediaAppearancesQueryResult>(
      mediaAppearancesPageQuery,
      { start, end },
    );
    const items = Array.isArray(result?.items) ? result.items : [];
    const total = typeof result?.total === "number" ? result.total : 0;
    const normalizedItems = items
      .map((item) => normalizeMediaAppearance(item))
      .filter((item): item is MediaAppearanceItem => item !== null);
    const loadedItemsCount = start + normalizedItems.length;

    return NextResponse.json({
      items: normalizedItems,
      empty: total === 0,
      source: "sanity",
      configured: true,
      page,
      pageSize,
      hasMore: loadedItemsCount < total,
      total,
    });
  } catch {
    return NextResponse.json(
      {
        items: [],
        source: "sanity",
        configured: true,
        page,
        pageSize,
        hasMore: false,
        error: "Não foi possível carregar as publicações no Sanity.",
      },
      { status: 500 },
    );
  }
}
