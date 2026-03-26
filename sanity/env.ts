const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ??
  process.env.SANITY_API_VERSION ??
  "2025-03-01";
const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET ??
  process.env.SANITY_DATASET ??
  process.env.SANITY_STUDIO_DATASET ??
  "production";
const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ??
  process.env.SANITY_PROJECT_ID ??
  process.env.SANITY_STUDIO_PROJECT_ID;
const token =
  process.env.SANITY_API_TOKEN ??
  process.env.SANITY_TOKEN ??
  process.env.SANITY_API_READ_TOKEN;
const studioBasePath = "/studio";

export const sanityEnv = {
  apiVersion,
  dataset,
  projectId,
  token,
  studioBasePath,
  hasRequiredConfig: Boolean(projectId),
} as const;
