import { groq } from "next-sanity";

export const mediaAppearancesQuery = groq`
  *[_type == "mediaAppearance"] | order(publishedAt desc, _createdAt desc) {
    _id,
    category,
    title,
    description,
    source,
    href,
    ctaLabel,
    "thumbnail": thumbnail.asset->url
  }
`;
