const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2025-03-01";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const studioBasePath = "/studio";

export const sanityEnv = {
  apiVersion,
  dataset,
  projectId,
  studioBasePath,
  hasRequiredConfig: Boolean(projectId),
} as const;
