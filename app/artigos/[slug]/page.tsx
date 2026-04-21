import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";
import type {
  ArticleAuthor,
  ArticleCalloutBlock,
  ArticleDetail,
  ArticleFootnote,
  ArticleLegalExcerptBlock,
  ArticleListItem,
  ArticlePortableTextBlock,
  ArticlePullQuoteBlock,
  ArticleReference,
  ArticleRichTextBlock,
  ArticleSection,
} from "@/content/articles-content";
import { formatArticleDate, getPrimaryAuthor } from "@/content/articles-content";
import { sanityClient } from "@/sanity/lib/client";
import { articleBySlugQuery, relatedArticlesQuery } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

type ArticlePageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

type SanityArticle = {
  _id?: string;
  cid?: string;
  slug?: string;
  title?: string;
  excerpt?: string;
  publishedAt?: string;
  featured?: boolean;
  primaryTopic?: string;
  secondaryTopics?: string[];
  authors?: ArticleAuthor[];
  journalOrSource?: string;
  displayMode?: ArticleListItem["displayMode"];
  coverImage?: string;
  coverImageAlt?: string;
  frontMatter?: ArticleDetail["frontMatter"];
  publication?: ArticleDetail["publication"];
  sections?: ArticleSection[];
  footnotes?: ArticleFootnote[];
  references?: ArticleReference[];
};

function normalizeArticleListItem(
  item: SanityArticle | null | undefined,
): ArticleListItem | null {
  if (
    !item?._id ||
    !item.slug ||
    !item.title ||
    !item.excerpt ||
    !item.publishedAt ||
    !item.primaryTopic ||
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
    primaryTopic: item.primaryTopic,
    secondaryTopics: Array.isArray(item.secondaryTopics) ? item.secondaryTopics : [],
    primaryAuthor,
    authors: item.authors,
    journalOrSource: item.journalOrSource,
    displayMode: item.displayMode ?? "editorial-header",
    coverImage: item.coverImage,
    coverImageAlt: item.coverImageAlt,
  };
}

function normalizeArticle(item: SanityArticle | null | undefined): ArticleDetail | null {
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

  return {
    ...listItem,
    frontMatter: item.frontMatter,
    publication: item.publication ?? {},
    sections: item.sections,
    footnotes: item.footnotes,
    references: item.references,
  };
}

function renderPortableText(value: ArticlePortableTextBlock[]) {
  return (
    <PortableText
      value={value}
      components={{
        block: {
          normal: ({ children }) => (
            <p className="mt-6 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              {children}
            </p>
          ),
          h2: ({ children }) => (
            <h2 className="mt-12 font-serif text-[42px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)]">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-10 font-serif text-[30px] leading-[1.02] tracking-[-0.03em] text-[var(--color-trust)]">
              {children}
            </h3>
          ),
          blockquote: ({ children }) => (
            <blockquote className="mt-8 border-l border-[rgba(203,170,139,0.65)] pl-6 font-serif text-[24px] leading-[1.5] tracking-[-0.02em] text-[var(--color-trust)]">
              {children}
            </blockquote>
          ),
        },
        marks: {
          strong: ({ children }) => (
            <strong className="font-semibold text-[var(--color-trust)]">{children}</strong>
          ),
          em: ({ children }) => <em className="italic">{children}</em>,
          link: ({ children, value }) => (
            <Link
              href={value?.href ?? "#"}
              className="font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
            >
              {children}
            </Link>
          ),
        },
      }}
    />
  );
}

function RichTextSectionBlock({ block }: Readonly<{ block: ArticleRichTextBlock }>) {
  return <div>{renderPortableText(block.content)}</div>;
}

function PullQuoteSectionBlock({ block }: Readonly<{ block: ArticlePullQuoteBlock }>) {
  return (
    <div className="mt-8 border-y border-[rgba(203,170,139,0.45)] py-8">
      <blockquote className="font-serif text-[32px] leading-[1.3] tracking-[-0.03em] text-[var(--color-trust)]">
        “{block.quote}”
      </blockquote>
      {block.attribution ? (
        <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
          {block.attribution}
        </p>
      ) : null}
    </div>
  );
}

function LegalExcerptSectionBlock({
  block,
}: Readonly<{
  block: ArticleLegalExcerptBlock;
}>) {
  return (
    <div className="mt-8 border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] p-7 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
      <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
        Trecho de apoio
      </p>
      <p className="mt-4 font-serif text-[28px] leading-[1.35] tracking-[-0.03em] text-[var(--color-trust)]">
        {block.source}
      </p>
      {block.citation ? (
        <p className="mt-2 text-[14px] leading-[1.6] text-[rgba(36,68,62,0.64)]">
          {block.citation}
        </p>
      ) : null}
      <p className="mt-5 whitespace-pre-line text-[17px] leading-[1.8] text-[rgba(36,68,62,0.78)]">
        {block.excerpt}
      </p>
    </div>
  );
}

function CalloutSectionBlock({ block }: Readonly<{ block: ArticleCalloutBlock }>) {
  const toneClass =
    block.tone === "warning"
      ? "border-[rgba(160,128,93,0.42)] bg-[rgba(232,220,203,0.52)]"
      : "border-[rgba(36,68,62,0.08)] bg-white";

  return (
    <div className={`mt-8 border p-7 shadow-[0_12px_30px_rgba(15,23,42,0.05)] ${toneClass}`}>
      {block.title ? (
        <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
          {block.title}
        </p>
      ) : null}
      <div className={block.title ? "mt-4" : ""}>{renderPortableText(block.body)}</div>
    </div>
  );
}

function SectionBlock({
  block,
}: Readonly<{
  block: ArticleSection["content"][number];
}>) {
  if (block._type === "articleRichTextBlock") {
    return <RichTextSectionBlock block={block} />;
  }

  if (block._type === "articlePullQuoteBlock") {
    return <PullQuoteSectionBlock block={block} />;
  }

  if (block._type === "articleLegalExcerptBlock") {
    return <LegalExcerptSectionBlock block={block} />;
  }

  return <CalloutSectionBlock block={block} />;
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

  const relatedResult = await sanityClient.fetch<SanityArticle[]>(relatedArticlesQuery, {
    slug,
    primaryTopic: article.primaryTopic,
  });
  const relatedArticles = relatedResult
    .map((item) => normalizeArticleListItem(item))
    .filter((item): item is ArticleListItem => item !== null)
    .slice(0, 3);

  return (
    <div className="bg-white pb-24">
      <section className="bg-[var(--color-trust)]">
        <div className="mx-auto w-full max-w-[1280px] px-6 py-18 lg:px-10 lg:py-20">
          <Link
            href="/artigos"
            className="inline-flex items-center text-[13px] font-medium uppercase tracking-[0.14em] text-[#d8b68a] transition-opacity duration-200 hover:opacity-80"
          >
            Voltar para artigos
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div className="max-w-[720px]">
              {article.frontMatter.kicker ? (
                <p className="type-kicker-centered text-left text-[#d8b68a]">
                  {article.frontMatter.kicker}
                </p>
              ) : null}
              <h1 className="mt-4 font-serif text-[62px] leading-[0.92] tracking-[-0.05em] text-[#f7f4ef]">
                {article.title}
              </h1>
              {article.frontMatter.subtitle ? (
                <p className="mt-5 text-[20px] leading-[1.65] text-[rgba(247,244,239,0.78)]">
                  {article.frontMatter.subtitle}
                </p>
              ) : null}
            </div>

            <div className="grid gap-5 border border-white/10 bg-[rgba(247,244,239,0.06)] p-6 text-[#f7f4ef] backdrop-blur-sm sm:grid-cols-3">
              <MetaItem label="Tema central" value={article.primaryTopic} />
              <MetaItem label="Publicação" value={article.publishedAt} />
              <MetaItem label="Autoria" value={article.primaryAuthor.name} />
            </div>
          </div>

          {article.secondaryTopics.length > 0 ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {article.secondaryTopics.map((topic) => (
                <span
                  key={topic}
                  className="border border-white/12 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[rgba(247,244,239,0.78)]"
                >
                  {topic}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 py-16 lg:grid-cols-[minmax(0,760px)_320px] lg:px-10">
        <article className="min-w-0">
          {article.displayMode === "cover" && article.coverImage ? (
            <div className="mb-12 overflow-hidden border border-[rgba(36,68,62,0.08)] shadow-[0_18px_44px_rgba(15,23,42,0.08)]">
              <Image
                src={article.coverImage}
                alt={article.coverImageAlt ?? article.title}
                width={1600}
                height={900}
                sizes="(max-width: 1024px) 100vw, 760px"
                className="h-auto w-full object-cover"
              />
            </div>
          ) : null}

          <div className="border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] p-7 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
            <div className="section-kicker-inline">
              <p className="section-kicker-inline-label">Resumo</p>
            </div>
            <p className="mt-6 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              {article.frontMatter.abstract}
            </p>
            <p className="mt-6 text-[15px] leading-[1.7] text-[rgba(36,68,62,0.58)]">
              {article.frontMatter.titleNote}
            </p>
          </div>

          <div className="mt-10 border border-[rgba(36,68,62,0.08)] bg-white p-7 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
              Abertura
            </p>
            <p className="mt-5 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              {article.frontMatter.lead}
            </p>
          </div>

          {article.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="mt-14 border-t border-[rgba(36,68,62,0.08)] pt-10"
            >
              <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
                Seção {section.number}
              </p>
              <h2 className="mt-3 font-serif text-[46px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)]">
                {section.title}
              </h2>
              {section.content.map((block) => (
                <SectionBlock key={block._key} block={block} />
              ))}
            </section>
          ))}

          <section className="mt-16 border-t border-[rgba(36,68,62,0.08)] pt-10">
            <h2 className="font-serif text-[40px] leading-[1] tracking-[-0.04em] text-[var(--color-trust)]">
              Fechamento editorial
            </h2>

            {article.footnotes.length > 0 ? (
              <div className="mt-8">
                <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
                  Notas
                </p>
                <div className="mt-5 space-y-6">
                  {article.footnotes.map((footnote) => (
                    <div key={footnote.label} className="border-l border-[rgba(36,68,62,0.08)] pl-5">
                      <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-[var(--color-elegance)]">
                        Nota {footnote.label}
                      </p>
                      <div className="mt-3">{renderPortableText(footnote.content)}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {article.references.length > 0 ? (
              <div className="mt-10">
                <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
                  Referências
                </p>
                <div className="mt-5 space-y-4">
                  {article.references.map((reference) => (
                    <div
                      key={`${reference.label ?? "ref"}-${reference.text}`}
                      className="border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] p-5"
                    >
                      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--color-elegance)]">
                        {reference.label ?? "Referência"}
                      </p>
                      <p className="mt-3 text-[16px] leading-[1.7] text-[rgba(36,68,62,0.76)]">
                        {reference.text}
                      </p>
                      {reference.matches?.[0]?.url ? (
                        <Link
                          href={reference.matches[0].url}
                          className="mt-3 inline-flex text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-opacity duration-200 hover:opacity-80"
                        >
                          Consultar fonte
                        </Link>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </section>
        </article>

        <aside className="space-y-6">
          <div className="border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] p-6 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
              Neste artigo
            </p>
            <ul className="mt-5 space-y-4 text-[16px] leading-[1.5] text-[var(--color-trust)]">
              {article.frontMatter.summaryItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="border border-[rgba(36,68,62,0.08)] bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
              Estrutura
            </p>
            <ul className="mt-5 space-y-4 text-[16px] leading-[1.5] text-[var(--color-trust)]">
              {article.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="transition-opacity duration-200 hover:opacity-80"
                  >
                    {section.number}. {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[rgba(36,68,62,0.08)] bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
              Autoria
            </p>
            <div className="mt-5 space-y-5">
              {article.authors.map((author) => (
                <div
                  key={`${author.name}-${author.role}`}
                  className="border-t border-[rgba(36,68,62,0.08)] pt-5 first:border-t-0 first:pt-0"
                >
                  <p className="font-serif text-[26px] leading-[1.02] tracking-[-0.03em] text-[var(--color-trust)]">
                    {author.name}
                  </p>
                  <p className="mt-2 text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--color-elegance)]">
                    {author.role}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[rgba(36,68,62,0.72)]">
                    {author.credentials}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[rgba(36,68,62,0.72)]">
                    {author.bio}
                  </p>
                  {author.location ? (
                    <p className="mt-3 text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--color-humanity)]">
                      {author.location}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          {relatedArticles.length > 0 ? (
            <div className="border border-[rgba(36,68,62,0.08)] bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
              <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
                Artigos relacionados
              </p>
              <div className="mt-5 space-y-5">
                {relatedArticles.map((relatedArticle) => (
                  <div
                    key={relatedArticle.slug}
                    className="border-t border-[rgba(36,68,62,0.08)] pt-5 first:border-t-0 first:pt-0"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                      {relatedArticle.primaryTopic}
                    </p>
                    <Link
                      href={`/artigos/${relatedArticle.slug}`}
                      className="mt-2 block font-serif text-[27px] leading-[1.02] tracking-[-0.03em] text-[var(--color-trust)] transition-opacity duration-200 hover:opacity-80"
                    >
                      {relatedArticle.title}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </aside>
      </section>
    </div>
  );
}

function MetaItem({
  label,
  value,
}: Readonly<{
  label: string;
  value: string;
}>) {
  return (
    <div>
      <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#d8b68a]">
        {label}
      </p>
      <p className="mt-2 text-[16px] leading-[1.55] text-[#f7f4ef]">{value}</p>
    </div>
  );
}
