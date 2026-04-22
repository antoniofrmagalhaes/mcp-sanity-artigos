export type ArticleLinkMark = {
  _key: string;
  _type: "link";
  href: string;
};

export type ArticleTextSpan = {
  _key: string;
  _type: "span";
  text: string;
  marks?: string[];
};

export type ArticlePortableTextBlock = {
  _key: string;
  _type: "block";
  style?: "normal" | "h2" | "h3" | "blockquote";
  children: ArticleTextSpan[];
  markDefs?: ArticleLinkMark[];
};

export type ArticleAuthor = {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  description?: string;
  location?: string;
  isPrimary?: boolean;
};

export type ArticlePublicationLink = {
  title: string;
  href: string;
};

export type ArticleListItem = {
  id: string;
  cid?: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  featured: boolean;
  topics: string[];
  primaryAuthor: ArticleAuthor;
  authors: ArticleAuthor[];
  publicationLink?: ArticlePublicationLink;
  displayMode: "cover" | "editorial-header" | "minimal";
  coverImage?: string;
  coverImageAlt?: string;
};

export type ArticleFrontMatter = {
  kicker?: string;
  subtitle?: string;
  abstract: string;
  titleNote: string;
  summaryItems: string[];
  lead: string;
};

export type ArticleRichTextBlock = {
  _key: string;
  _type: "articleRichTextBlock";
  content: ArticlePortableTextBlock[];
};

export type ArticlePullQuoteBlock = {
  _key: string;
  _type: "articlePullQuoteBlock";
  quote: string;
  attribution?: string;
};

export type ArticleLegalExcerptBlock = {
  _key: string;
  _type: "articleLegalExcerptBlock";
  source: string;
  citation?: string;
  excerpt: string;
};

export type ArticleCalloutBlock = {
  _key: string;
  _type: "articleCalloutBlock";
  tone: "note" | "warning";
  title?: string;
  body: ArticlePortableTextBlock[];
};

export type ArticleSectionBlock =
  | ArticleRichTextBlock
  | ArticlePullQuoteBlock
  | ArticleLegalExcerptBlock
  | ArticleCalloutBlock;

export type ArticleSection = {
  _key?: string;
  id: string;
  number: string;
  title: string;
  content: ArticleSectionBlock[];
};

export type ArticleFootnote = {
  _key?: string;
  label: string;
  content: ArticlePortableTextBlock[];
};

export type ArticleReference = {
  _key?: string;
  label?: string;
  text: string;
  matches?: Array<{
    _key?: string;
    pattern: string;
    url: string;
    isRegex?: boolean;
  }>;
};

export type ArticleDetail = ArticleListItem & {
  cid?: string;
  frontMatter: ArticleFrontMatter;
  publication: {
    originalPublication?: string;
    publicationLink?: ArticlePublicationLink;
    edition?: string;
    volume?: string;
    pages?: string;
  };
  sections: ArticleSection[];
  footnotes: ArticleFootnote[];
  references: ArticleReference[];
};

export function formatArticleDate(value: string) {
  const formatter = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  return formatter.format(new Date(value)).replace(".", "").toLowerCase();
}

export function getPrimaryAuthor(authors: ArticleAuthor[]) {
  return authors.find((author) => author.isPrimary) ?? authors[0];
}
