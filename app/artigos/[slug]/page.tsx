import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePageClient from "@/components/article-page-client";
import SeoJsonLd from "@/components/seo-json-ld";
import TestArticleNavSlider from "@/components/test-article-nav-slider";
import type {
  ArticleDetail,
  ArticlePortableTextBlock,
  ArticleReference,
  ArticleSection,
} from "@/content/articles-content";
import { getArticleBySlugFromSanity, normalizeArticleDetail } from "@/lib/articles-server";
import { defaultOgImage, siteName, siteUrl } from "@/lib/seo";

type ArticlePageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "citation"; text: string }
  | { type: "sectionTitle"; id: string; number: string; title: string };

type ReferenceMatch = {
  pattern: string;
  url: string;
  isRegex?: boolean;
};

type SummaryItem = {
  label: string;
  href: string;
};

type SanityArticle = Awaited<ReturnType<typeof getArticleBySlugFromSanity>>;

type ArticlePageData = ArticleDetail & {
  publishedAtRaw?: string;
  blocks: ArticleBlock[];
  legends: string[];
  referencesNormalized: Array<{
    text: string;
    matches?: ReferenceMatch[];
  }>;
};

function getPortableTextPlain(blocks: ArticlePortableTextBlock[]) {
  return blocks
    .map(
      (block) =>
        block.children
          ?.map((child) => child.text)
          .join("")
          ?.trim() ?? "",
    )
    .filter(Boolean)
    .join("\n\n");
}

function normalizeReferenceMatches(references: ArticleReference[]) {
  const urlRegex = /https?:\/\/[^\s)]+/g;

  return references.map((reference) => {
    const text = reference.text;
    const autoMatches = text.match(urlRegex) ?? [];
    const matches = Array.isArray(reference.matches)
      ? reference.matches
          .filter((item) => item?.pattern && item?.url)
          .map((item) => ({
            pattern: item.pattern,
            url: item.url,
            isRegex: item.isRegex,
          }))
      : autoMatches.map((url) => {
          const normalizedUrl = url.replace(/[.]+$/, "");
          return {
            pattern: normalizedUrl,
            url: normalizedUrl,
            isRegex: false,
          };
        });

    return {
      text,
      matches,
    };
  });
}

function flattenSectionBlocks(sections: ArticleSection[]) {
  const blocks: ArticleBlock[] = [];

  for (const section of sections) {
    blocks.push({
      type: "sectionTitle",
      id: section.id,
      number: section.number,
      title: section.title,
    });

    for (const contentBlock of section.content) {
      if (contentBlock._type === "articleRichTextBlock") {
        for (const richBlock of contentBlock.content) {
          const text = richBlock.children
            .map((child) => child.text)
            .join("")
            .trim();
          if (!text) {
            continue;
          }

          blocks.push({
            type: richBlock.style === "blockquote" ? "citation" : "paragraph",
            text,
          });
        }
        continue;
      }

      if (contentBlock._type === "articlePullQuoteBlock") {
        const text = contentBlock.attribution
          ? `${contentBlock.quote} (${contentBlock.attribution})`
          : contentBlock.quote;

        if (text.trim()) {
          blocks.push({ type: "citation", text });
        }
        continue;
      }

      if (contentBlock._type === "articleLegalExcerptBlock") {
        const text =
          contentBlock.citation && contentBlock.citation.trim()
            ? `${contentBlock.excerpt} (${contentBlock.citation})`
            : contentBlock.excerpt;

        if (text.trim()) {
          blocks.push({ type: "citation", text });
        }
        continue;
      }

      const calloutText = getPortableTextPlain(contentBlock.body).trim();
      if (calloutText) {
        blocks.push({ type: "paragraph", text: calloutText });
      }
    }
  }

  return blocks;
}

function normalizeArticle(item: SanityArticle | null | undefined): ArticlePageData | null {
  const detail = normalizeArticleDetail(item ?? null);

  if (!detail || !item || !Array.isArray(item.footnotes) || !Array.isArray(item.references)) {
    return null;
  }

  const legends = item.footnotes
    .map((footnote) => {
      const content = getPortableTextPlain(footnote.content).trim();
      if (!content) {
        return "";
      }

      return `${footnote.label}. ${content}`;
    })
    .filter(Boolean);

  return {
    ...detail,
    publishedAtRaw: item.publishedAt,
    blocks: flattenSectionBlocks(detail.sections),
    legends,
    referencesNormalized: normalizeReferenceMatches(detail.references),
  };
}

const getArticlePageData = cache(async (slug: string) => {
  const articleResult = await getArticleBySlugFromSanity(slug);
  return normalizeArticle(articleResult);
});

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticlePageData(slug);

  if (!article) {
    return {
      title: "Artigo não encontrado",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const articleUrl = `${siteUrl}/artigos/${article.slug}`;
  const imageUrl = article.coverImage ?? defaultOgImage;

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: articleUrl,
    },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: articleUrl,
      siteName,
      title: article.title,
      description: article.excerpt,
      images: [
        {
          url: imageUrl,
          alt: article.coverImageAlt ?? article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticlePageData(slug);

  if (!article) {
    notFound();
  }

  const summaryItems: SummaryItem[] = article.sections
    .map((section) => ({
      label: `${section.number}. ${section.title.toLowerCase()}.`,
      href: `#${section.id}`,
    }))
    .concat({
      label: `${article.sections.length + 1}. referências.`,
      href: "#sec-referencias",
    });

  const sideNavItems = summaryItems.map((item) => ({ href: item.href, label: item.label }));
  const articleUrl = `${siteUrl}/artigos/${article.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${articleUrl}#article`,
    mainEntityOfPage: articleUrl,
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAtRaw,
    author: [article.author, ...article.coAuthors].map((person) => ({
      "@type": "Person",
      name: person.name,
      description: person.description,
    })),
    publisher: {
      "@type": "Organization",
      name: siteName,
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: defaultOgImage,
      },
    },
    image: article.coverImage ? [article.coverImage] : [defaultOgImage],
    articleSection: article.topics,
    inLanguage: "pt-BR",
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] py-12 lg:py-16">
      <SeoJsonLd data={articleJsonLd} />
      <TestArticleNavSlider items={sideNavItems} />
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <ArticlePageClient
          article={{
            title: article.title,
            publishedAt: article.publishedAt,
            topics: article.topics,
            author: article.author,
            coAuthors: article.coAuthors,
            blocks: article.blocks,
            legends: article.legends,
            referencesNormalized: article.referencesNormalized,
            sectionsCount: article.sections.length,
          }}
          summaryItems={summaryItems}
        />
      </div>
    </div>
  );
}
