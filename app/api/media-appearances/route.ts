import { NextResponse } from "next/server";
import { siteContent } from "@/app/content/site-content";
import type { MediaAppearanceItem } from "@/app/content/site-content";
import { sanityClient } from "@/sanity/lib/client";
import { mediaAppearancesQuery } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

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

export async function GET() {
  const fallbackItems = siteContent.pages.mediaAppearances.items;

  if (!sanityClient) {
    return NextResponse.json({
      items: fallbackItems,
      source: "fallback",
      configured: false,
    });
  }

  try {
    const items = await sanityClient.fetch<Partial<MediaAppearanceItem>[]>(
      mediaAppearancesQuery,
    );
    const normalizedItems = items
      .map((item) => normalizeMediaAppearance(item))
      .filter((item): item is MediaAppearanceItem => item !== null);

    return NextResponse.json({
      items: normalizedItems.length > 0 ? normalizedItems : fallbackItems,
      source: normalizedItems.length > 0 ? "sanity" : "fallback",
      configured: true,
    });
  } catch {
    return NextResponse.json({
      items: fallbackItems,
      source: "fallback",
      configured: true,
    });
  }
}
