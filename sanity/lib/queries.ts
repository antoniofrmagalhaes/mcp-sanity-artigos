import { groq } from "next-sanity";

const articleAuthorProjection = groq`
  name,
  description
`;

const portableTextProjection = groq`
  ...,
  markDefs[]{
    ...,
    _type == "link" => {
      ...,
      href
    }
  }
`;

const articleListProjection = groq`
  _id,
  cid,
  title,
  "slug": slug.current,
  "excerpt": seo.excerpt,
  "featured": seo.featured,
  "publishedAt": publication.publishedAt,
  "topics": array::compact(
    coalesce(
      taxonomy.topics,
      [taxonomy.primaryTopic] + coalesce(taxonomy.secondaryTopics, []),
      []
    )
  ),
  "displayMode": hero.displayMode,
  "coverImage": hero.coverImage.asset->url,
  "coverImageAlt": hero.coverImageAlt,
  "publicationLink": publication.publicationLink,
  "author": author{
    ${articleAuthorProjection}
  },
  "coAuthors": coAuthors[]{
    ${articleAuthorProjection}
  }
`;

const articleSectionProjection = groq`
  ...,
  content[]{
    ...,
    _type == "articleRichTextBlock" => {
      ...,
      content[]{
        ${portableTextProjection}
      }
    },
    _type == "articleCalloutBlock" => {
      ...,
      body[]{
        ${portableTextProjection}
      }
    }
  }
`;

const articleDetailProjection = groq`
  ${articleListProjection},
  frontMatter,
  publication{
    originalPublication,
    publicationLink,
    edition,
    volume,
    pages
  },
  sections[]{
    ${articleSectionProjection}
  },
  footnotes[]{
    ...,
    content[]{
      ${portableTextProjection}
    }
  },
  references[]{
    label,
    text,
    matches[]{
      pattern,
      url,
      isRegex
    }
  }
`;

const articleSearchFilter = `
  _type == "article" &&
  ($search == "" ||
    lower(title) match $search ||
    lower(seo.excerpt) match $search ||
    lower(array::join(coalesce(taxonomy.topics, [taxonomy.primaryTopic] + coalesce(taxonomy.secondaryTopics, []), []), " ")) match $search ||
    lower(string(coalesce(sections, []))) match $search ||
    lower(string(coalesce(footnotes, []))) match $search ||
    lower(string(coalesce(references, []))) match $search ||
    lower(coalesce(author.name, "")) match $search ||
    lower(array::join(coalesce(coAuthors[].name, []), " ")) match $search ||
    lower(coalesce(publication.publicationLink.title, publication.journalOrSource, "")) match $search ||
    lower(string(coalesce(publication.originalPublication, ""))) match $search ||
    lower(string(coalesce(publication.edition, ""))) match $search ||
    lower(string(coalesce(publication.volume, ""))) match $search ||
    lower(string(coalesce(publication.pages, ""))) match $search)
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

export const featuredArticlesQuery = groq`
  *[
    ${articleSearchFilter} &&
    seo.featured == true
  ] | order(publication.publishedAt desc, _createdAt desc)[0...7] {
    ${articleListProjection}
  }
`;

export const articlesListQuery = groq`
  *[
    ${articleSearchFilter} &&
    (!defined($featuredArticleIds) || !(_id in $featuredArticleIds))
  ] | order(publication.publishedAt desc, _createdAt desc)[$start...$end] {
    ${articleListProjection}
  }
`;

export const articlesCountQuery = groq`
  count(*[
    ${articleSearchFilter} &&
    (!defined($featuredArticleIds) || !(_id in $featuredArticleIds))
  ])
`;

export const articleBySlugQuery = groq`
  *[_type == "article" && slug.current == $slug][0] {
    ${articleDetailProjection}
  }
`;

export const articleSlugsQuery = groq`
  *[_type == "article" && defined(slug.current)] | order(publication.publishedAt desc, _createdAt desc) {
    "slug": slug.current,
    "publishedAt": publication.publishedAt
  }
`;

export const relatedArticlesQuery = groq`
  *[
    _type == "article" &&
    slug.current != $slug &&
    (
      $primaryTopic in coalesce(taxonomy.topics, [taxonomy.primaryTopic] + coalesce(taxonomy.secondaryTopics, []), []) ||
      $primaryTopic == ""
    )
  ] | order(publication.publishedAt desc, _createdAt desc)[0...3] {
    ${articleListProjection}
  }
`;
