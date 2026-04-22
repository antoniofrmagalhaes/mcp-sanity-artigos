import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import TestArticleNavSlider from "@/components/test-article-nav-slider";
import type {
  ArticleAuthor,
  ArticleDetail,
  ArticleFootnote,
  ArticleListItem,
  ArticlePortableTextBlock,
  ArticleReference,
  ArticleSection,
} from "@/content/articles-content";
import { formatArticleDate } from "@/content/articles-content";
import { sanityClient } from "@/sanity/lib/client";
import { articleBySlugQuery } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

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

type SanityArticle = {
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
  frontMatter?: ArticleDetail["frontMatter"];
  publication?: ArticleDetail["publication"];
  sections?: ArticleSection[];
  footnotes?: ArticleFootnote[];
  references?: ArticleReference[];
};

type ArticlePageData = ArticleDetail & {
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

function normalizeArticleListItem(item: SanityArticle | null | undefined): ArticleListItem | null {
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

function normalizeArticle(item: SanityArticle | null | undefined): ArticlePageData | null {
  const listItem = normalizeArticleListItem(item);

  if (
    !listItem ||
    !item?.frontMatter ||
    !Array.isArray(item.sections) ||
    !Array.isArray(item.footnotes) ||
    !Array.isArray(item.references)
  ) {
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
    ...listItem,
    frontMatter: item.frontMatter,
    publication: item.publication ?? {},
    sections: item.sections,
    footnotes: item.footnotes,
    references: item.references,
    blocks: flattenSectionBlocks(item.sections),
    legends,
    referencesNormalized: normalizeReferenceMatches(item.references),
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
          className="break-all font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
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
          className="break-words [overflow-wrap:anywhere] font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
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
  if (!sanityClient) {
    notFound();
  }

  const { slug } = await params;
  const articleResult = await sanityClient.fetch<SanityArticle | null>(articleBySlugQuery, {
    slug,
  });
  const article = normalizeArticle(articleResult);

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

  return (
    <div className="min-h-screen bg-[var(--color-background)] py-12 lg:py-16">
      <TestArticleNavSlider items={sideNavItems} />
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <article className="mx-auto w-full max-w-[860px] border border-[rgba(36,68,62,0.12)] bg-[#f2f0ed] px-8 py-12 shadow-[0_14px_30px_rgba(15,23,42,0.08)] lg:px-14 lg:py-16">
          <div className="mx-auto h-px w-full max-w-[720px] bg-[rgba(36,68,62,0.62)]" />

          <header className="flex min-h-[72vh] flex-col justify-between pt-12 text-right lg:min-h-[78vh] lg:pt-14">
            <h1 className="mx-auto max-w-[650px] pt-24 text-center font-sans text-[22px] font-medium uppercase leading-[1.35] tracking-[0.01em] text-[var(--color-trust)] lg:pt-28">
              {article.title}
            </h1>
            <p className="mx-auto mt-5 max-w-[650px] text-center font-mono text-[12px] uppercase tracking-[0.08em] text-[rgba(36,68,62,0.6)]">
              CID {article.cid ?? "sem-cid"}
            </p>

            <div className="ml-auto mt-14 max-w-[720px] space-y-12 text-[var(--color-trust)]">
              <div>
                <p className="font-serif text-[22px] font-semibold leading-[1.15]">
                  {article.author.name}
                </p>
                <p className="ml-auto mt-4 max-w-[680px] font-serif text-[16px] leading-[1.45] text-[rgba(36,68,62,0.92)]">
                  {article.author.description}
                </p>
              </div>

              {article.coAuthors.map((coAuthor) => (
                <div key={coAuthor.name}>
                  <p className="font-serif text-[22px] font-semibold leading-[1.15]">
                    {coAuthor.name}
                  </p>
                  <p className="ml-auto mt-4 max-w-[680px] font-serif text-[16px] leading-[1.45] text-[rgba(36,68,62,0.92)]">
                    {coAuthor.description}
                  </p>
                </div>
              ))}
            </div>

            <section className="mx-auto mt-14 w-full max-w-[720px] text-center">
              <h2 className="font-serif text-[22px] uppercase leading-[1.1] tracking-[0.03em] text-[var(--color-trust)]">
                Sumário
              </h2>
              <div className="mx-auto mt-3 h-px w-full bg-[rgba(36,68,62,0.62)]" />
              <p className="mx-auto mt-5 max-w-[690px] text-left font-serif text-[16px] leading-[1.35] text-[rgba(36,68,62,0.95)]">
                {summaryItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="mr-1 font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
                  >
                    {item.label}
                  </a>
                ))}
              </p>
              <div className="mx-auto mt-4 h-px w-full bg-[rgba(36,68,62,0.62)]" />
            </section>
          </header>

          <div className="mt-14 space-y-9">
            {article.blocks.map((block, index) => {
              if (block.type === "sectionTitle") {
                return (
                  <h2
                    key={`${block.id}-${block.number}-${block.title}`}
                    id={block.id}
                    className="font-serif text-[22px] uppercase leading-[1.2] tracking-[0.01em] text-[var(--color-trust)]"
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
                    className="ml-[250px] border-l border-[rgba(36,68,62,0.38)] pl-4 font-serif text-[0.875rem] leading-[1.45] text-[rgba(36,68,62,0.92)]"
                  >
                    {renderTextWithFootnoteIndices(block.text)}
                  </blockquote>
                );
              }

              return (
                <p
                  key={`paragraph-${index}`}
                  className="font-serif text-[16px] leading-[1.45] text-[rgba(36,68,62,0.95)]"
                >
                  {renderTextWithFootnoteIndices(block.text)}
                </p>
              );
            })}
          </div>

          {article.legends.length > 0 ? (
            <section className="mt-14 border-t border-[rgba(36,68,62,0.25)] pt-8">
              <h3 className="font-serif text-[22px] uppercase leading-[1.2] tracking-[0.02em] text-[var(--color-trust)]">
                Legendas e Menções Consolidadas
              </h3>
              <div className="mt-5 space-y-4">
                {article.legends.map((item) => (
                  <p
                    key={item}
                    className="font-serif text-[16px] leading-[1.4] text-[rgba(36,68,62,0.88)]"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </section>
          ) : null}

          <section
            id="sec-referencias"
            className="mt-14 border-t border-[rgba(36,68,62,0.25)] pt-8"
          >
            <h3 className="font-serif text-[22px] uppercase leading-[1.2] tracking-[0.02em] text-[var(--color-trust)]">
              {article.sections.length + 1} REFERÊNCIAS
            </h3>
            <div className="mt-5 space-y-5">
              {article.referencesNormalized.map((item) => (
                <p
                  key={item.text}
                  className="break-words [overflow-wrap:anywhere] font-serif text-[16px] leading-[1.4] text-[rgba(36,68,62,0.88)]"
                >
                  {renderTextWithMatches(item.text, item.matches)}
                </p>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
