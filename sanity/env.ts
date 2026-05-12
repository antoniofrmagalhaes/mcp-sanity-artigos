const readEnv = (...names: string[]) => {
  for (const name of names) {
    const value = process.env[name]?.trim();

    if (value) {
      return value;
    }
  }

  return undefined;
};

const datasetPattern = /^~?[a-z0-9_-]{1,64}$/;

const apiVersion = readEnv("NEXT_PUBLIC_SANITY_API_VERSION", "SANITY_API_VERSION") ?? "2025-03-01";
const rawDataset =
  readEnv("NEXT_PUBLIC_SANITY_DATASET", "SANITY_DATASET", "SANITY_STUDIO_DATASET") ?? "production";
const dataset = datasetPattern.test(rawDataset) ? rawDataset : "production";
const projectId = readEnv(
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
  "SANITY_PROJECT_ID",
  "SANITY_STUDIO_PROJECT_ID",
);
const token = readEnv("SANITY_API_TOKEN", "SANITY_TOKEN", "SANITY_API_READ_TOKEN");
const studioBasePath = "/studio";

export const sanityEnv = {
  apiVersion,
  dataset,
  projectId,
  token,
  studioBasePath,
  hasRequiredConfig: Boolean(projectId),
} as const;
