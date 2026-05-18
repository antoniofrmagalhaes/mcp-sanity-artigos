import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { createClient } from "next-sanity";

import { findRepoRoot, readDotEnv, readEnv } from "../../_shared/dotenv.mjs";

const SEED_FILE = "mcp/sanity/seeds/articles-client-snapshot.json";

const dryRun = process.argv.includes("--dry-run");

function getRepoRoot() {
  const moduleDir = path.dirname(fileURLToPath(import.meta.url));
  const detectedRoot = findRepoRoot(moduleDir);

  if (detectedRoot && path.basename(detectedRoot) === "mcp") {
    return path.dirname(detectedRoot);
  }

  return detectedRoot || path.resolve(moduleDir, "..", "..", "..");
}

function getConfig(repoRoot) {
  const dotenv = readDotEnv({ repoRoot });
  const projectId =
    readEnv("NEXT_PUBLIC_SANITY_PROJECT_ID", dotenv) ||
    readEnv("SANITY_PROJECT_ID", dotenv) ||
    readEnv("SANITY_STUDIO_PROJECT_ID", dotenv);
  const dataset =
    readEnv("NEXT_PUBLIC_SANITY_DATASET", dotenv) ||
    readEnv("SANITY_DATASET", dotenv) ||
    readEnv("SANITY_STUDIO_DATASET", dotenv) ||
    "production";
  const apiVersion =
    readEnv("NEXT_PUBLIC_SANITY_API_VERSION", dotenv) ||
    readEnv("SANITY_API_VERSION", dotenv) ||
    "2025-03-01";
  const token =
    readEnv("SANITY_API_TOKEN", dotenv) ||
    readEnv("SANITY_TOKEN", dotenv) ||
    readEnv("SANITY_API_READ_TOKEN", dotenv);

  if (!projectId) {
    throw new Error("Missing env var: NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_PROJECT_ID");
  }

  if (!dryRun && !token) {
    throw new Error("Missing env var: SANITY_API_TOKEN");
  }

  return { projectId, dataset, apiVersion, token };
}

function readSnapshot(repoRoot) {
  const seedPath = path.resolve(repoRoot, SEED_FILE);
  const items = JSON.parse(fs.readFileSync(seedPath, "utf8"));

  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Article snapshot must contain a non-empty array");
  }

  return items;
}

function toDocument(item, index) {
  if (!item || typeof item !== "object" || Array.isArray(item)) {
    throw new Error(`items[${index}] must be an object`);
  }

  if (typeof item.id !== "string" || !item.id.trim()) {
    throw new Error(`items[${index}].id must be a non-empty string`);
  }

  const { id, _source, slug, ...fields } = item;

  return {
    _id: id,
    _type: "article",
    ...fields,
    ...(typeof slug === "string" && slug.trim()
      ? { slug: { _type: "slug", current: slug.trim() } }
      : {}),
  };
}

const repoRoot = getRepoRoot();
const config = getConfig(repoRoot);
const documents = readSnapshot(repoRoot).map(toDocument);

if (dryRun) {
  console.log(
    JSON.stringify(
      {
        ok: true,
        dryRun: true,
        wouldSeed: documents.length,
        projectId: config.projectId,
        dataset: config.dataset,
        seedFile: SEED_FILE,
        documentIds: documents.map((document) => document._id),
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

const client = createClient({
  projectId: config.projectId,
  dataset: config.dataset,
  apiVersion: config.apiVersion,
  token: config.token,
  useCdn: false,
});

let transaction = client.transaction();
for (const document of documents) {
  transaction = transaction.createOrReplace(document);
}

const result = await transaction.commit();

console.log(
  JSON.stringify(
    {
      ok: true,
      seeded: documents.length,
      projectId: config.projectId,
      dataset: config.dataset,
      transactionId: result?.transactionId,
      documentIds: documents.map((document) => document._id),
    },
    null,
    2,
  ),
);
