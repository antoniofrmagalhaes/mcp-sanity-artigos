import { groq } from "next-sanity";

const articleProjection = groq`
  _id,
  featured,
  category,
  title,
  excerpt,
  readTime,
  publishedAt,
  "slug": slug.current,
  "coverImage": coverImage.asset->url,
  "coverImageAlt": coalesce(coverImage.alt, title),
  author
`;

export const mediaAppearancesPageQuery = groq`
  {
    "items": *[_type == "mediaAppearance"] | order(publishedAt desc, _createdAt desc)[$start...$end] {
      _id,
      category,
      title,
      description,
      source,
      href,
      ctaLabel,
      "thumbnail": thumbnail.asset->url
    },
    "total": count(*[_type == "mediaAppearance"])
  }
`;

export const articlesPageQuery = groq`
  {
    "featuredArticle": *[
      _type == "article" &&
      ($search == "" || lower(title) match $search || lower(excerpt) match $search || lower(category) match $search)
    ] | order(featured desc, publishedAt desc, _createdAt desc)[0] {
      ${articleProjection}
    },
    "items": *[
      _type == "article" &&
      ($search == "" || lower(title) match $search || lower(excerpt) match $search || lower(category) match $search)
    ] | order(featured desc, publishedAt desc, _createdAt desc)[$listStart...$listEnd] {
      ${articleProjection}
    },
    "total": count(*[
      _type == "article" &&
      ($search == "" || lower(title) match $search || lower(excerpt) match $search || lower(category) match $search)
    ])
  }
`;

export const articleBySlugQuery = groq`
  *[_type == "article" && slug.current == $slug][0] {
    ${articleProjection},
    body[]{
      ...,
      markDefs[]{
        ...,
        _type == "link" => {
          ...,
          href
        }
      }
    }
  }
`;

export const relatedArticlesQuery = groq`
  *[_type == "article" && slug.current != $slug] | order(publishedAt desc, _createdAt desc)[0...3] {
    ${articleProjection}
  }
`;
