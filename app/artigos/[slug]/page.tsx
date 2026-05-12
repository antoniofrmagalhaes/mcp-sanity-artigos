import { cache, type ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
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

  return references.flatMap((reference) => {
    const text = reference.text?.trim();

    if (!text) {
      return [];
    }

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

  if (!detail || !item || !Array.isArray(item.footnotes)) {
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

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderTextWithMatches(text: string, matches?: ReferenceMatch[]) {
  const urlRegex = /https?:\/\/[^\s)]+/g;
  const renderAutoLinkedText = () => {
    const nodes: ReactNode[] = [];
    let cursor = 0;
    let occurrence = 0;
    let found = urlRegex.exec(text);

    while (found) {
      const matchedText = found[0];
      const start = found.index;
      const end = start + matchedText.length;

      if (start > cursor) {
        nodes.push(text.slice(cursor, start));
      }

      nodes.push(
        <a
          key={`auto-match-${occurrence}-${start}`}
          href={matchedText}
          target="_blank"
          rel="noreferrer noopener"
          className="break-all font-bold text-[var(--color-kicker-contrast)] underline-offset-4 transition-colors duration-200 hover:underline"
        >
          {matchedText}
        </a>,
      );

      cursor = end;
      occurrence += 1;
      found = urlRegex.exec(text);
    }

    if (cursor < text.length) {
      nodes.push(text.slice(cursor));
    }

    return nodes.length > 0 ? nodes : text;
  };

  if (!Array.isArray(matches) || matches.length === 0) {
    return renderAutoLinkedText();
  }

  const validMatches = matches.filter((item) => item.pattern && item.url);
  if (validMatches.length === 0) {
    return renderAutoLinkedText();
  }

  const sortedMatches = [...validMatches].sort((a, b) => b.pattern.length - a.pattern.length);
  const matchByText = new Map(sortedMatches.map((item) => [item.pattern, item.url]));
  const pattern = sortedMatches
    .map((item) => (item.isRegex ? item.pattern : escapeRegex(item.pattern)))
    .join("|");

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, "g");
  } catch {
    return renderAutoLinkedText();
  }

  const nodes: ReactNode[] = [];

  let cursor = 0;
  let occurrence = 0;
  let found = regex.exec(text);

  while (found) {
    const matchedText = found[0];
    const start = found.index;
    const end = start + matchedText.length;

    if (start > cursor) {
      nodes.push(text.slice(cursor, start));
    }

    const href = matchByText.get(matchedText);
    if (href) {
      nodes.push(
        <a
          key={`match-${occurrence}-${start}`}
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          className="break-words [overflow-wrap:anywhere] font-bold text-[var(--color-kicker-contrast)] underline-offset-4 transition-colors duration-200 hover:underline"
        >
          {matchedText}
        </a>,
      );
    } else {
      nodes.push(matchedText);
    }

    cursor = end;
    occurrence += 1;
    found = regex.exec(text);
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }

  return nodes;
}

function renderTextWithFootnoteIndices(text: string) {
  const markerRegex = /([)\]”"'.])(\d{1,2})(?=$|[\s,.;:])/g;
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let occurrence = 0;
  let found = markerRegex.exec(text);

  while (found) {
    const fullMatch = found[0];
    const prefix = found[1];
    const marker = found[2];
    const start = found.index;
    const end = start + fullMatch.length;

    if (start > cursor) {
      nodes.push(text.slice(cursor, start));
    }

    nodes.push(prefix);
    nodes.push(
      <sup key={`footnote-marker-${occurrence}-${start}`} className="align-super text-[0.7em]">
        {marker}
      </sup>,
    );

    cursor = end;
    occurrence += 1;
    found = markerRegex.exec(text);
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }

  return nodes.length > 0 ? nodes : text;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticlePageData(slug);

  if (!article) {
    notFound();
  }

  const hasReferences = article.referencesNormalized.length > 0;
  const sectionSummaryItems: SummaryItem[] = article.sections.map((section) => ({
    label: `${section.number}. ${section.title.toLowerCase()}.`,
    href: `#${section.id}`,
  }));
  const summaryItems: SummaryItem[] = hasReferences
    ? sectionSummaryItems.concat({
        label: `${article.sections.length + 1}. referências.`,
        href: "#sec-referencias",
      })
    : sectionSummaryItems;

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
    <div
      className="pattern-surface min-h-screen pt-[84px]"
      data-pattern-preview="identidade-visual"
    >
      <SeoJsonLd data={articleJsonLd} />
      <TestArticleNavSlider items={sideNavItems} />
      <section className="relative z-10 py-4 sm:py-5 md:py-6 lg:py-24">
        <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
          <article className="mx-auto w-full max-w-[860px] border border-[rgba(12,10,8,0.12)] bg-[var(--color-background)] px-6 py-8 card-shadow-md lg:px-10 lg:py-12">
            <div className="mx-auto h-px w-full max-w-[720px] bg-[rgba(12,10,8,0.62)]" />

            <header className="flex min-h-[72vh] flex-col justify-between pt-12 text-right lg:min-h-[78vh] lg:pt-14">
              <h1 className="type-card-title mx-auto max-w-[650px] break-words py-24 text-center uppercase text-[var(--color-noir)] [--type-card-title-line-height:1.35] [--type-card-title-size:clamp(1.125rem,3.2vw,1.375rem)] [--type-card-title-tracking:0.01em] lg:pt-28 [overflow-wrap:anywhere]">
                {article.title}
              </h1>
              <div className="ml-auto mt-14 max-w-[720px] space-y-12 text-[var(--color-noir)]">
                <div>
                  <p className="type-card-title [--type-card-title-line-height:1.15] [--type-card-title-size:clamp(1.125rem,2.6vw,1.375rem)]">
                    {article.author.name}
                  </p>
                  <p className="type-paragraph-body ml-auto mt-4 max-w-[680px] text-[var(--color-noir)] [--type-paragraph-body-line-height:1.45]">
                    {article.author.description}
                  </p>
                </div>

                {article.coAuthors.map((coAuthor) => (
                  <div key={coAuthor.name}>
                    <p className="type-card-title [--type-card-title-line-height:1.15] [--type-card-title-size:clamp(1.125rem,2.6vw,1.375rem)]">
                      {coAuthor.name}
                    </p>
                    <p className="type-paragraph-body ml-auto mt-4 max-w-[680px] text-[var(--color-noir)] [--type-paragraph-body-line-height:1.45]">
                      {coAuthor.description}
                    </p>
                  </div>
                ))}
              </div>

              <section className="mx-auto mt-14 w-full max-w-[720px] text-center">
                <h2 className="type-card-title uppercase text-[var(--color-noir)] [--type-card-title-line-height:1.1] [--type-card-title-size:clamp(1.125rem,2.4vw,1.375rem)] [--type-card-title-tracking:0.03em]">
                  Sumário
                </h2>
                <div className="mx-auto mt-3 h-px w-full bg-[rgba(12,10,8,0.62)]" />
                <p className="type-paragraph-body mx-auto mt-5 max-w-[690px] text-left text-[var(--color-noir)] [--type-paragraph-body-line-height:1.35]">
                  {summaryItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="mr-1 font-medium text-[var(--color-kicker-contrast)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
                    >
                      {item.label}
                    </a>
                  ))}
                </p>
                <div className="mx-auto mt-4 h-px w-full bg-[rgba(12,10,8,0.62)]" />
              </section>
            </header>

            <div className="mt-14 space-y-9">
              {article.blocks.map((block, index) => {
                if (block.type === "sectionTitle") {
                  return (
                    <h2
                      key={`${block.id}-${block.number}-${block.title}`}
                      id={block.id}
                      className="type-card-title break-words uppercase text-[var(--color-noir)] [--type-card-title-line-height:1.2] [--type-card-title-size:clamp(1.125rem,2.4vw,1.375rem)] [--type-card-title-tracking:0.01em] [overflow-wrap:anywhere]"
                    >
                      <span className="mr-3">{block.number}</span>
                      {block.title}
                    </h2>
                  );
                }

                if (block.type === "citation") {
                  return (
                    <blockquote
                      key={`citation-${index}`}
                      className="type-paragraph-body ml-[22%] border-l border-[rgba(160,128,93,0.24)] pl-4 text-[var(--color-noir)] [--type-paragraph-body-line-height:1.45] [--type-paragraph-body-size:clamp(0.8125rem,1.4vw,0.875rem)] sm:ml-[26%] lg:ml-[250px]"
                    >
                      {renderTextWithFootnoteIndices(block.text)}
                    </blockquote>
                  );
                }

                return (
                  <p
                    key={`paragraph-${index}`}
                    className="type-paragraph-body text-[var(--color-noir)] [--type-paragraph-body-line-height:1.45]"
                  >
                    {renderTextWithFootnoteIndices(block.text)}
                  </p>
                );
              })}
            </div>

            {article.legends.length > 0 ? (
              <section className="mt-14 border-t border-[rgba(12,10,8,0.14)] pt-8">
                <h3 className="type-card-title uppercase text-[var(--color-noir)] [--type-card-title-line-height:1.2] [--type-card-title-size:clamp(1.125rem,2.4vw,1.375rem)] [--type-card-title-tracking:0.02em]">
                  Legendas e Menções Consolidadas
                </h3>
                <div className="mt-5 space-y-4">
                  {article.legends.map((item) => (
                    <p
                      key={item}
                      className="type-paragraph-body text-[var(--color-noir)] [--type-paragraph-body-line-height:1.4]"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </section>
            ) : null}

            {hasReferences ? (
              <section
                id="sec-referencias"
                className="mt-14 border-t border-[rgba(12,10,8,0.14)] pt-8"
              >
                <h3 className="type-card-title uppercase text-[var(--color-noir)] [--type-card-title-line-height:1.2] [--type-card-title-size:clamp(1.125rem,2.4vw,1.375rem)] [--type-card-title-tracking:0.02em]">
                  {article.sections.length + 1} REFERÊNCIAS
                </h3>
                <div className="mt-5 space-y-5">
                  {article.referencesNormalized.map((item) => (
                    <p
                      key={item.text}
                      className="type-paragraph-body break-words text-[var(--color-noir)] [--type-paragraph-body-line-height:1.4] [overflow-wrap:anywhere]"
                    >
                      {renderTextWithMatches(item.text, item.matches)}
                    </p>
                  ))}
                </div>
              </section>
            ) : null}
          </article>
        </div>
      </section>
    </div>
  );
}
