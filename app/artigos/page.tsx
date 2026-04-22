import type { Metadata } from "next";
import ArticlesIndexClient from "@/components/articles-index-client";
import { DEFAULT_ARTICLES_PAGE_SIZE, getArticlesListFromSanity } from "@/lib/articles-server";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/artigos",
  title: "Artigos jurídicos sobre família, sucessões e patrimônio",
  description:
    "Acesse artigos autorais de Nathália Valadares sobre direito de família, sucessões, inventário e organização patrimonial.",
});

export default async function ArticlesPage() {
  const initialData = await getArticlesListFromSanity({
    page: 1,
    pageSize: DEFAULT_ARTICLES_PAGE_SIZE,
  });

  return <ArticlesIndexClient initialData={initialData} />;
}
