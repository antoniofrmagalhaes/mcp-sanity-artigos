"use client";

import { ChevronUp } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import type { ArticleAuthor } from "@/content/articles-content";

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

type ArticlePageClientProps = {
  article: {
    title: string;
    publishedAt: string;
    topics: string[];
    author: ArticleAuthor;
    coAuthors: ArticleAuthor[];
    blocks: ArticleBlock[];
    legends: string[];
    referencesNormalized: Array<{
      text: string;
      matches?: ReferenceMatch[];
    }>;
    sectionsCount: number;
  };
  summaryItems: SummaryItem[];
};

type FontLevelStyles = {
  section: string;
  paragraph: string;
  citation: string;
  reference: string;
};

const FONT_LEVEL_STYLES: FontLevelStyles[] = [
  {
    section: "text-[20px] leading-[1.2]",
    paragraph: "text-[15px] leading-[1.52]",
    citation: "text-[14px] leading-[1.48]",
    reference: "text-[15px] leading-[1.45]",
  },
  {
    section: "text-[22px] leading-[1.2]",
    paragraph: "text-[16px] leading-[1.45]",
    citation: "text-[15px] leading-[1.45]",
    reference: "text-[16px] leading-[1.4]",
  },
  {
    section: "text-[24px] leading-[1.2]",
    paragraph: "text-[18px] leading-[1.52]",
    citation: "text-[17px] leading-[1.5]",
    reference: "text-[18px] leading-[1.48]",
  },
];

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
          className="break-all font-bold text-[var(--color-elegance)] underline-offset-4 transition-colors duration-200 hover:underline"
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
          className="break-words [overflow-wrap:anywhere] font-bold text-[var(--color-elegance)] underline-offset-4 transition-colors duration-200 hover:underline"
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

export default function ArticlePageClient({
  article,
  summaryItems,
}: Readonly<ArticlePageClientProps>) {
  const [isHeaderExpanded, setIsHeaderExpanded] = useState(true);
  const [fontLevel, setFontLevel] = useState(1);

  const fontStyles = useMemo(() => FONT_LEVEL_STYLES[fontLevel], [fontLevel]);

  return (
    <article className="mx-auto w-full max-w-[860px] border border-[rgba(36,68,62,0.12)] bg-[#f2f0ed] px-8 py-12 shadow-[0_14px_30px_rgba(15,23,42,0.08)] lg:px-14 lg:py-16">
      <div className="sticky top-[84px] z-20 mb-4 flex justify-end lg:top-[92px]">
        <button
          type="button"
          onClick={() => setIsHeaderExpanded((current) => !current)}
          aria-expanded={isHeaderExpanded}
          aria-label={
            isHeaderExpanded ? "Recolher informações do artigo" : "Expandir informações do artigo"
          }
          className="inline-flex h-11 w-11 items-center justify-center border border-[rgba(36,68,62,0.18)] bg-[var(--color-document)] text-[var(--color-trust)] shadow-[0_8px_16px_rgba(15,23,42,0.08)] transition-colors duration-200 hover:bg-[rgba(232,220,203,0.8)]"
        >
          <ChevronUp
            className={`h-5 w-5 transition-transform duration-300 ${isHeaderExpanded ? "" : "rotate-180"}`}
            strokeWidth={1.8}
          />
        </button>
      </div>

      <header className="border border-[rgba(247,244,239,0.16)] bg-[var(--color-trust)] p-6 text-[var(--color-transparency)] shadow-[0_12px_26px_rgba(15,23,42,0.18)] lg:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-[640px]">
            <p className="type-kicker-centered text-left text-[var(--color-humanity)]">
              Artigo jurídico
            </p>
            <h1 className="mt-3 font-serif text-[34px] leading-[0.98] tracking-[-0.04em] text-[var(--color-transparency)] lg:text-[42px]">
              {article.title}
            </h1>
            <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
              Publicado em {article.publishedAt}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            <div className="inline-flex items-center border border-[rgba(247,244,239,0.24)] bg-[rgba(247,244,239,0.06)]">
              <button
                type="button"
                onClick={() => setFontLevel((current) => Math.max(0, current - 1))}
                disabled={fontLevel === 0}
                className="px-4 py-2 text-[15px] font-medium transition-opacity duration-200 hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-35"
                aria-label="Diminuir fonte"
              >
                -
              </button>
              <span className="border-x border-[rgba(247,244,239,0.24)] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-humanity)]">
                Fonte {fontLevel + 1}/3
              </span>
              <button
                type="button"
                onClick={() => setFontLevel((current) => Math.min(2, current + 1))}
                disabled={fontLevel === 2}
                className="px-4 py-2 text-[15px] font-medium transition-opacity duration-200 hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-35"
                aria-label="Aumentar fonte"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div
          className={`grid transition-[grid-template-rows,opacity,margin-top] duration-300 ease-out ${
            isHeaderExpanded ? "mt-8 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="grid gap-6 border-t border-[rgba(247,244,239,0.16)] pt-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-5 text-[15px] leading-[1.6] text-[rgba(247,244,239,0.9)]">
                <p>
                  <span className="block text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                    Autoria principal
                  </span>
                  <span className="mt-1 block font-serif text-[21px] leading-[1.2] text-[var(--color-transparency)]">
                    {article.author.name}
                  </span>
                  <span className="mt-2 block">{article.author.description}</span>
                </p>

                {article.coAuthors.map((coAuthor) => (
                  <p key={coAuthor.name}>
                    <span className="block text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                      Coautoria
                    </span>
                    <span className="mt-1 block font-serif text-[21px] leading-[1.2] text-[var(--color-transparency)]">
                      {coAuthor.name}
                    </span>
                    <span className="mt-2 block">{coAuthor.description}</span>
                  </p>
                ))}
              </div>

              <div className="space-y-5 text-[15px] leading-[1.55] text-[rgba(247,244,239,0.9)]">
                {article.topics.length > 0 ? (
                  <p>
                    <span className="block text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                      Temas
                    </span>
                    <span className="mt-2 block">{article.topics.join(" • ")}</span>
                  </p>
                ) : null}

                <section>
                  <h2 className="text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                    Sumário
                  </h2>
                  <p className="mt-2 text-[15px] leading-[1.5]">
                    {summaryItems.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="mr-1 font-medium text-[var(--color-humanity)] underline decoration-[rgba(203,170,139,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
                      >
                        {item.label}
                      </a>
                    ))}
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto mt-14 h-px w-full max-w-[720px] bg-[rgba(36,68,62,0.62)]" />

      <div className="mt-14 space-y-9">
        {article.blocks.map((block, index) => {
          if (block.type === "sectionTitle") {
            return (
              <h2
                key={`${block.id}-${block.number}-${block.title}`}
                id={block.id}
                className={`font-serif uppercase tracking-[0.01em] text-[var(--color-trust)] ${fontStyles.section}`}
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
                className={`border-l border-[rgba(36,68,62,0.38)] pl-4 font-serif text-[rgba(36,68,62,0.92)] md:ml-[120px] lg:ml-[250px] ${fontStyles.citation}`}
              >
                {renderTextWithFootnoteIndices(block.text)}
              </blockquote>
            );
          }

          return (
            <p
              key={`paragraph-${index}`}
              className={`font-serif text-[rgba(36,68,62,0.95)] ${fontStyles.paragraph}`}
            >
              {renderTextWithFootnoteIndices(block.text)}
            </p>
          );
        })}
      </div>

      {article.legends.length > 0 ? (
        <section className="mt-14 border-t border-[rgba(36,68,62,0.25)] pt-8">
          <h3
            className={`font-serif uppercase tracking-[0.02em] text-[var(--color-trust)] ${fontStyles.section}`}
          >
            Legendas e Menções Consolidadas
          </h3>
          <div className="mt-5 space-y-4">
            {article.legends.map((item) => (
              <p
                key={item}
                className={`font-serif text-[rgba(36,68,62,0.88)] ${fontStyles.reference}`}
              >
                {item}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      <section id="sec-referencias" className="mt-14 border-t border-[rgba(36,68,62,0.25)] pt-8">
        <h3
          className={`font-serif uppercase tracking-[0.02em] text-[var(--color-trust)] ${fontStyles.section}`}
        >
          {article.sectionsCount + 1} REFERÊNCIAS
        </h3>
        <div className="mt-5 space-y-5">
          {article.referencesNormalized.map((item) => (
            <p
              key={item.text}
              className={`break-words [overflow-wrap:anywhere] font-serif text-[rgba(36,68,62,0.88)] ${fontStyles.reference}`}
            >
              {renderTextWithMatches(item.text, item.matches)}
            </p>
          ))}
        </div>
      </section>
    </article>
  );
}
