const cleanEnv = (...values: Array<string | undefined>) => {
  for (const rawValue of values) {
    const value = rawValue?.trim();

    if (value) {
      return value;
    }
  }

  return undefined;
};

const datasetPattern = /^~?[a-z0-9_-]{1,64}$/;

const apiVersion =
  cleanEnv(process.env.NEXT_PUBLIC_SANITY_API_VERSION, process.env.SANITY_API_VERSION) ??
  "2025-03-01";
const rawDataset =
  cleanEnv(
    process.env.NEXT_PUBLIC_SANITY_DATASET,
    process.env.SANITY_DATASET,
    process.env.SANITY_STUDIO_DATASET,
  ) ?? "production";
const dataset = datasetPattern.test(rawDataset) ? rawDataset : "production";
const projectId = cleanEnv(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  process.env.SANITY_PROJECT_ID,
  process.env.SANITY_STUDIO_PROJECT_ID,
);
const token = cleanEnv(
  process.env.SANITY_API_TOKEN,
  process.env.SANITY_TOKEN,
  process.env.SANITY_API_READ_TOKEN,
);
const studioBasePath = "/studio";

export const sanityEnv = {
  apiVersion,
  dataset,
  projectId,
  token,
  studioBasePath,
  hasRequiredConfig: Boolean(projectId),
} as const;
