import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_ARTICLES_PAGE_SIZE, getArticlesListFromSanity } from "@/lib/articles-server";

export const dynamic = "force-dynamic";

function parsePositiveInteger(value: string | null, fallback: number) {
  const parsed = Number.parseInt(value ?? "", 10);

  if (!Number.isFinite(parsed) || parsed < 1) {
    return fallback;
  }

  return parsed;
}

export async function GET(request: NextRequest) {
  const page = parsePositiveInteger(request.nextUrl.searchParams.get("page"), 1);
  const pageSize = parsePositiveInteger(
    request.nextUrl.searchParams.get("pageSize"),
    DEFAULT_ARTICLES_PAGE_SIZE,
  );
  const data = await getArticlesListFromSanity({
    page,
    pageSize,
    query: request.nextUrl.searchParams.get("query") ?? "",
  });

  if (!data.configured) {
    return NextResponse.json(data, { status: 503 });
  }

  if (data.error) {
    return NextResponse.json(data, { status: 500 });
  }

  return NextResponse.json(data);
}
