import { groq } from "next-sanity";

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
