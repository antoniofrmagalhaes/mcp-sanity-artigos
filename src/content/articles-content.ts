export type ArticleAuthor = {
  name: string;
  role: string;
};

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

export type ArticleBodyBlock = {
  _key: string;
  _type: "block";
  style?: "normal" | "h2" | "h3" | "blockquote";
  children: ArticleTextSpan[];
  markDefs?: ArticleLinkMark[];
};

export type ArticleListItem = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  featured?: boolean;
  coverImage?: string;
  coverImageAlt?: string;
  author?: ArticleAuthor;
};

export type ArticleDetail = ArticleListItem & {
  author: ArticleAuthor;
  coverImage: string;
  coverImageAlt: string;
  body: ArticleBodyBlock[];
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
