import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { callTool } from "../tools.mjs";

const OUTPUT_FILE = "mcp/sanity/seeds/articles-client-snapshot.json";

function getRepoRoot() {
  const moduleDir = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(moduleDir, "..", "..", "..");
}

function getToolText(result) {
  const text = result?.content?.find((item) => item?.type === "text")?.text;
  if (!text) {
    throw new Error("Unexpected MCP tool result");
  }

  return text;
}

function toSeedItem(document) {
  const { _id, _type, _createdAt, _updatedAt, _rev, slug, ...fields } = document;

  if (_type !== "article") {
    throw new Error(`Unexpected document type for ${_id}: ${_type}`);
  }

  return {
    id: _id,
    slug: slug?.current,
    ...fields,
    ...(slug ? { slug: slug.current } : {}),
    _source: {
      createdAt: _createdAt,
      updatedAt: _updatedAt,
      rev: _rev,
    },
  };
}

const result = await callTool("sanity.document.query", {
  query: '*[_type == "article"] | order(_id asc){...}',
});

const parsed = JSON.parse(getToolText(result));
if (!parsed?.ok || !Array.isArray(parsed.result)) {
  throw new Error("Sanity article query did not return an array");
}

const seedItems = parsed.result.map(toSeedItem);
const repoRoot = getRepoRoot();
const outputPath = path.resolve(repoRoot, OUTPUT_FILE);

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(seedItems, null, 2)}\n`, "utf8");

console.log(
  JSON.stringify(
    {
      ok: true,
      exported: seedItems.length,
      outputFile: OUTPUT_FILE,
      documentIds: seedItems.map((item) => item.id),
    },
    null,
    2,
  ),
);
