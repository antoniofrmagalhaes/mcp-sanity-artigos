import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";
import type {
  ArticleBodyBlock,
  ArticleDetail,
  ArticleListItem,
} from "../../content/articles-content";
import { formatArticleDate } from "../../content/articles-content";
import { sanityClient } from "@/sanity/lib/client";
import { articleBySlugQuery, relatedArticlesQuery } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

type ArticlePageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

type SanityArticle = {
  slug?: string;
  category?: string;
  title?: string;
  excerpt?: string;
  readTime?: string;
  publishedAt?: string;
  featured?: boolean;
  coverImage?: string;
  coverImageAlt?: string;
  author?: {
    name?: string;
    role?: string;
  };
  body?: ArticleBodyBlock[];
};

function normalizeArticle(item: SanityArticle | null | undefined): ArticleDetail | null {
  if (
    !item?.slug ||
    !item.category ||
    !item.title ||
    !item.excerpt ||
    !item.readTime ||
    !item.publishedAt ||
    !item.coverImage ||
    !item.coverImageAlt ||
    !item.author?.name ||
    !item.author.role ||
    !Array.isArray(item.body)
  ) {
    return null;
  }

  return {
    slug: item.slug,
    category: item.category,
    title: item.title,
    excerpt: item.excerpt,
    readTime: item.readTime,
    publishedAt: formatArticleDate(item.publishedAt),
    featured: item.featured ?? false,
    coverImage: item.coverImage,
    coverImageAlt: item.coverImageAlt,
    author: {
      name: item.author.name,
      role: item.author.role,
    },
    body: item.body,
  };
}

function normalizeArticleListItem(item: SanityArticle | null | undefined): ArticleListItem | null {
  if (
    !item?.slug ||
    !item.category ||
    !item.title ||
    !item.excerpt ||
    !item.readTime ||
    !item.publishedAt
  ) {
    return null;
  }

  return {
    slug: item.slug,
    category: item.category,
    title: item.title,
    excerpt: item.excerpt,
    readTime: item.readTime,
    publishedAt: formatArticleDate(item.publishedAt),
    featured: item.featured ?? false,
    coverImage: item.coverImage,
    coverImageAlt: item.coverImageAlt,
    author:
      item.author?.name && item.author.role
        ? { name: item.author.name, role: item.author.role }
        : undefined,
  };
}

function getHeadings(body: ArticleBodyBlock[]) {
  return body
    .filter(
      (block) =>
        block._type === "block" &&
        (block.style === "h2" || block.style === "h3") &&
        Array.isArray(block.children),
    )
    .map((block) => ({
      key: block._key,
      text: block.children.map((child) => child.text).join(""),
    }))
    .filter((item) => item.text.trim().length > 0);
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  if (!sanityClient) {
    notFound();
  }

  const { slug } = await params;
  const [articleResult, relatedResult] = await Promise.all([
    sanityClient.fetch<SanityArticle | null>(articleBySlugQuery, { slug }),
    sanityClient.fetch<SanityArticle[]>(relatedArticlesQuery, { slug }),
  ]);

  const article = normalizeArticle(articleResult);

  if (!article) {
    notFound();
  }

  const relatedArticles = relatedResult
    .map((item) => normalizeArticleListItem(item))
    .filter((item): item is ArticleListItem => item !== null)
    .slice(0, 3);
  const headings = getHeadings(article.body);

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

          <div className="mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div className="max-w-[620px]">
              <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-[#d8b68a]">
                {article.category}
              </p>
              <h1 className="mt-4 font-serif text-[66px] leading-[0.92] tracking-[-0.05em] text-[#f7f4ef]">
                {article.title}
              </h1>
              <p className="mt-6 text-[19px] leading-[1.7] text-[rgba(247,244,239,0.78)]">
                {article.excerpt}
              </p>
            </div>

            <div className="grid gap-5 border border-white/10 bg-[rgba(247,244,239,0.06)] p-6 text-[#f7f4ef] backdrop-blur-sm sm:grid-cols-3">
              <MetaItem label="Autoria" value={article.author.name} />
              <MetaItem label="Publicação" value={article.publishedAt} />
              <MetaItem label="Leitura" value={article.readTime} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 py-16 lg:grid-cols-[minmax(0,760px)_320px] lg:px-10">
        <article className="min-w-0">
          <div className="mb-12 overflow-hidden border border-[rgba(36,68,62,0.08)] shadow-[0_18px_44px_rgba(15,23,42,0.08)]">
            <Image
              src={article.coverImage}
              alt={article.coverImageAlt}
              width={1600}
              height={900}
              sizes="(max-width: 1024px) 100vw, 760px"
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="prose prose-neutral max-w-none">
            <PortableText
              value={article.body}
              components={{
                block: {
                  normal: ({ children }) => (
                    <p className="mt-7 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
                      {children}
                    </p>
                  ),
                  h2: ({ children, value }) => (
                    <h2
                      id={value?._key}
                      className="mt-14 font-serif text-[46px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)]"
                    >
                      {children}
                    </h2>
                  ),
                  h3: ({ children, value }) => (
                    <h3
                      id={value?._key}
                      className="mt-10 font-serif text-[34px] leading-[1.02] tracking-[-0.03em] text-[var(--color-trust)]"
                    >
                      {children}
                    </h3>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="mt-10 border-l border-[rgba(203,170,139,0.65)] pl-6 font-serif text-[24px] leading-[1.45] tracking-[-0.02em] text-[var(--color-trust)]">
                      {children}
                    </blockquote>
                  ),
                },
                marks: {
                  strong: ({ children }) => (
                    <strong className="font-semibold text-[var(--color-trust)]">
                      {children}
                    </strong>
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
          </div>
        </article>

        <aside className="space-y-6">
          {headings.length > 0 ? (
            <div className="border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] p-6 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
              <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
                Neste artigo
              </p>
              <ul className="mt-5 space-y-4 text-[16px] leading-[1.5] text-[var(--color-trust)]">
                {headings.map((heading) => (
                  <li key={heading.key}>
                    <a
                      href={`#${heading.key}`}
                      className="transition-opacity duration-200 hover:opacity-80"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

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
                      {relatedArticle.category}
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
