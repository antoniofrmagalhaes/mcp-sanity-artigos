import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "next-sanity";

import { errorResult, jsonResult } from "../_shared/result.mjs";
import { findRepoRoot, readDotEnv, readEnv } from "../_shared/dotenv.mjs";
import { requireString } from "../_shared/validate.mjs";

export const serverInfo = { name: "sanity-mcp", version: "0.1.0" };

const USER_AGENT = `${serverInfo.name}/${serverInfo.version}`;

export const tools = [
  {
    name: "sanity.media.seed",
    description:
      "Faz seed da colecao de imprensa no Sanity usando o arquivo local mcp/sanity/seeds/media-appearances.json.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        replaceExisting: {
          type: "boolean",
          description: "Se true, usa IDs estaveis com createOrReplace (default: true).",
        },
        uploadImages: {
          type: "boolean",
          description: "Se true, faz upload/reuso das thumbnails locais (default: true).",
        },
        seedFile: {
          type: "string",
          description: "Caminho alternativo para o arquivo de seed JSON, relativo ao repo root.",
        },
      },
    },
  },
  {
    name: "sanity.articles.seed",
    description:
      "Faz seed da colecao de artigos no Sanity usando o arquivo local mcp/sanity/seeds/articles-hybrid.json.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        replaceExisting: {
          type: "boolean",
          description: "Se true, usa IDs estaveis com createOrReplace (default: true).",
        },
        uploadImages: {
          type: "boolean",
          description: "Se true, faz upload/reuso das capas locais (default: true).",
        },
        seedFile: {
          type: "string",
          description: "Caminho alternativo para o arquivo de seed JSON, relativo ao repo root.",
        },
      },
    },
  },
  {
    name: "sanity.articles.delete",
    description: "Exclui todos os documentos da colecao article no Sanity.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        dryRun: {
          type: "boolean",
          description: "Se true, apenas lista quantos artigos seriam excluidos.",
        },
      },
    },
  },
  {
    name: "sanity.document.query",
    description: "Consulta documentos no Sanity via GROQ.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["query"],
      properties: {
        query: {
          type: "string",
          description: "Consulta GROQ.",
        },
        params: {
          type: "object",
          description: "Parametros simples da query.",
        },
      },
    },
  },
  {
    name: "sanity.document.get",
    description: "Busca um documento do Sanity por ID.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["id"],
      properties: {
        id: {
          type: "string",
          description: "ID do documento.",
        },
      },
    },
  },
];

export async function callTool(name, args) {
  try {
    if (name === "sanity.media.seed") return await seedMediaAppearances(args);
    if (name === "sanity.articles.seed") return await seedArticles(args);
    if (name === "sanity.articles.delete") return await deleteArticles(args);
    if (name === "sanity.document.query") return await queryDocuments(args);
    if (name === "sanity.document.get") return await getDocument(args);

    throw new Error(`Unknown tool: ${name}`);
  } catch (err) {
    return errorResult(err);
  }
}

function getRepoRoot() {
  const moduleDir = path.dirname(fileURLToPath(import.meta.url));
  const detectedRoot = findRepoRoot(moduleDir);

  if (detectedRoot && path.basename(detectedRoot) === "mcp") {
    return path.dirname(detectedRoot);
  }

  return detectedRoot || path.resolve(moduleDir, "..", "..");
}

function getSanityConfig() {
  const repoRoot = getRepoRoot();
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

  return {
    repoRoot,
    projectId,
    dataset,
    apiVersion,
    token,
    apiBaseUrl: `https://${projectId}.api.sanity.io/v${apiVersion}`,
  };
}

function getSanityClient({ projectId, dataset, apiVersion, token }) {
  return createClient({
    projectId,
    dataset,
    apiVersion,
    token,
    useCdn: false,
  });
}

async function sanityRequest({
  method = "GET",
  apiBaseUrl,
  apiPath,
  token,
  query,
  json,
  body,
  contentType,
}) {
  const normalizedBase = apiBaseUrl.endsWith("/") ? apiBaseUrl : `${apiBaseUrl}/`;
  const normalizedPath = String(apiPath ?? "").replace(/^\/+/, "");
  const url = new URL(normalizedPath, normalizedBase);

  if (query && typeof query === "object") {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null) continue;
      url.searchParams.set(key, String(value));
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);

  try {
    const response = await fetch(url.toString(), {
      method,
      signal: controller.signal,
      headers: {
        accept: "application/json",
        "user-agent": USER_AGENT,
        ...(token ? { authorization: `Bearer ${token}` } : {}),
        ...(contentType
          ? { "content-type": contentType }
          : json !== undefined
            ? { "content-type": "application/json" }
            : {}),
      },
      body: body !== undefined ? body : json !== undefined ? JSON.stringify(json) : undefined,
    });

    const text = await response.text();
    const data = safeJsonParse(text);

    if (!response.ok) {
      const message =
        data?.message || data?.error?.description || data?.error || text || "(no body)";
      throw new Error(`Sanity API error (${response.status}): ${String(message).slice(0, 2000)}`);
    }

    return data;
  } finally {
    clearTimeout(timeout);
  }
}

function safeJsonParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function requireSanityToken(token) {
  if (!token) {
    throw new Error("Missing env var: SANITY_API_TOKEN, SANITY_TOKEN or SANITY_API_READ_TOKEN");
  }

  return token;
}

function countWords(value) {
  const text = String(value ?? "").trim();
  if (!text) return 0;
  const tokens = text.split(/\s+/).filter(Boolean);
  return tokens.length;
}

function countWordsInPortableBlocks(blocks) {
  if (!Array.isArray(blocks)) return 0;
  let total = 0;
  for (const block of blocks) {
    if (!block || typeof block !== "object") continue;
    if (Array.isArray(block.children)) {
      for (const child of block.children) {
        total += countWords(child?.text);
      }
    }
  }
  return total;
}

function countWordsInArticleSeed(item) {
  let total = 0;
  total += countWords(item?.title);
  total += countWords(item?.seo?.excerpt);
  total += countWords(item?.frontMatter?.abstract);
  total += countWords(item?.frontMatter?.lead);
  total += countWords(item?.frontMatter?.titleNote);

  if (item?.author && typeof item.author === "object") {
    total += countWords(item.author?.name);
    total += countWords(item.author?.description);
  }

  if (Array.isArray(item?.coAuthors)) {
    for (const coAuthor of item.coAuthors) {
      total += countWords(coAuthor?.name);
      total += countWords(coAuthor?.description);
    }
  }

  if (Array.isArray(item?.sections)) {
    for (const section of item.sections) {
      total += countWords(section?.title);
      if (!Array.isArray(section?.content)) continue;

      for (const block of section.content) {
        if (!block || typeof block !== "object") continue;

        if (block._type === "articleRichTextBlock") {
          total += countWordsInPortableBlocks(block.content);
          continue;
        }

        if (block._type === "articleCalloutBlock") {
          total += countWordsInPortableBlocks(block.body);
          continue;
        }

        total += countWords(block.quote);
        total += countWords(block.attribution);
        total += countWords(block.excerpt);
        total += countWords(block.citation);
        total += countWords(block.source);
      }
    }
  }

  if (Array.isArray(item?.footnotes)) {
    for (const footnote of item.footnotes) {
      total += countWords(footnote?.label);
      total += countWordsInPortableBlocks(footnote?.content);
    }
  }

  if (Array.isArray(item?.references)) {
    for (const reference of item.references) {
      total += countWords(reference?.label);
      total += countWords(reference?.text);
    }
  }

  return total;
}

function readJsonFile(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function toFilename(filePath) {
  return path.basename(filePath);
}

async function findExistingImageAsset({ apiBaseUrl, dataset, token, filename }) {
  const query =
    '*[_type == "sanity.imageAsset" && originalFilename == $filename][0]{_id, url, originalFilename}';
  const result = await sanityRequest({
    method: "GET",
    apiBaseUrl,
    apiPath: `/data/query/${dataset}`,
    token,
    query: {
      query,
      $filename: JSON.stringify(filename),
    },
  });

  return result?.result ?? null;
}

async function uploadImageAsset({ apiBaseUrl, dataset, token, absolutePath, client }) {
  const filename = toFilename(absolutePath);
  const existing = await findExistingImageAsset({ apiBaseUrl, dataset, token, filename });

  if (existing?._id) {
    return { assetId: existing._id, reused: true, filename };
  }

  const fileStream = fs.createReadStream(absolutePath);
  const uploaded = await client.assets.upload("image", fileStream, { filename });

  if (!uploaded?._id) {
    throw new Error(`Failed to upload image asset: ${filename}`);
  }

  return { assetId: uploaded._id, reused: false, filename };
}

function normalizeSeedItem(raw, index) {
  const id = typeof raw?.id === "string" ? raw.id : `media-appearance-${index + 1}`;
  const category = raw?.category === "video" ? "video" : "news";

  return {
    id,
    category,
    title: requireString(raw?.title, `items[${index}].title`),
    description: requireString(raw?.description, `items[${index}].description`),
    source: requireString(raw?.source, `items[${index}].source`),
    href: requireString(raw?.href, `items[${index}].href`),
    ctaLabel: requireString(raw?.ctaLabel, `items[${index}].ctaLabel`),
    thumbnailPath: requireString(raw?.thumbnailPath, `items[${index}].thumbnailPath`),
    publishedAt: requireString(raw?.publishedAt, `items[${index}].publishedAt`),
  };
}

function normalizeArticleSeedItem(raw, index) {
  const slug = requireString(raw?.slug, `items[${index}].slug`);
  if (!raw?.author || typeof raw.author !== "object") {
    throw new Error(`items[${index}].author must be an object`);
  }

  if (!Array.isArray(raw?.sections) || raw.sections.length === 0) {
    throw new Error(`items[${index}].sections must be a non-empty array`);
  }

  const author = {
    name: requireString(raw.author?.name, `items[${index}].author.name`),
    description: requireString(raw.author?.description, `items[${index}].author.description`),
  };

  const coAuthors = Array.isArray(raw?.coAuthors)
    ? raw.coAuthors.map((coAuthor, coAuthorIndex) => ({
        name: requireString(coAuthor?.name, `items[${index}].coAuthors[${coAuthorIndex}].name`),
        description: requireString(
          coAuthor?.description,
          `items[${index}].coAuthors[${coAuthorIndex}].description`,
        ),
      }))
    : [];

  const references = Array.isArray(raw?.references)
    ? raw.references.map((reference, referenceIndex) => {
        const textSource =
          typeof reference?.text === "string" && reference.text.trim()
            ? reference.text
            : reference?.citation;

        const text = requireString(
          textSource,
          `items[${index}].references[${referenceIndex}].text`,
        );

        const matchesFromRaw = Array.isArray(reference?.matches)
          ? reference.matches
              .map((matchItem, matchIndex) => {
                if (!matchItem || typeof matchItem !== "object") {
                  return null;
                }

                return {
                  pattern: requireString(
                    matchItem.pattern,
                    `items[${index}].references[${referenceIndex}].matches[${matchIndex}].pattern`,
                  ),
                  url: requireString(
                    matchItem.url,
                    `items[${index}].references[${referenceIndex}].matches[${matchIndex}].url`,
                  ),
                  isRegex: matchItem.isRegex === true,
                };
              })
              .filter(Boolean)
          : [];

        const matches =
          matchesFromRaw.length > 0
            ? matchesFromRaw
            : typeof reference?.href === "string" && reference.href.trim()
              ? [
                  {
                    pattern: reference.href.trim(),
                    url: reference.href.trim(),
                    isRegex: false,
                  },
                ]
              : [];

        return {
          ...(typeof reference?.label === "string" && reference.label.trim()
            ? { label: reference.label.trim() }
            : {}),
          text,
          ...(matches.length > 0 ? { matches } : {}),
        };
      })
    : [];

  return {
    id: typeof raw?.id === "string" ? raw.id : `article-${slug}`,
    ...(typeof raw?.cid === "string" && raw.cid.trim() ? { cid: raw.cid.trim() } : {}),
    slug,
    title: requireString(raw?.title, `items[${index}].title`),
    taxonomy: {
      primaryTopic: requireString(
        raw?.taxonomy?.primaryTopic,
        `items[${index}].taxonomy.primaryTopic`,
      ),
      secondaryTopics: Array.isArray(raw?.taxonomy?.secondaryTopics)
        ? raw.taxonomy.secondaryTopics.map((topic, topicIndex) =>
            requireString(topic, `items[${index}].taxonomy.secondaryTopics[${topicIndex}]`),
          )
        : [],
    },
    publication: {
      publishedAt: requireString(
        raw?.publication?.publishedAt,
        `items[${index}].publication.publishedAt`,
      ),
      ...(typeof raw?.publication?.originalPublication === "string" &&
      raw.publication.originalPublication.trim()
        ? { originalPublication: raw.publication.originalPublication.trim() }
        : {}),
      ...(typeof raw?.publication?.journalOrSource === "string" &&
      raw.publication.journalOrSource.trim()
        ? { journalOrSource: raw.publication.journalOrSource.trim() }
        : {}),
      ...(typeof raw?.publication?.edition === "string" && raw.publication.edition.trim()
        ? { edition: raw.publication.edition.trim() }
        : {}),
      ...(typeof raw?.publication?.volume === "string" && raw.publication.volume.trim()
        ? { volume: raw.publication.volume.trim() }
        : {}),
      ...(typeof raw?.publication?.pages === "string" && raw.publication.pages.trim()
        ? { pages: raw.publication.pages.trim() }
        : {}),
    },
    seo: {
      excerpt: requireString(raw?.seo?.excerpt, `items[${index}].seo.excerpt`),
      featured: raw?.seo?.featured === true,
    },
    hero: {
      ...(typeof raw?.hero?.coverImagePath === "string" && raw.hero.coverImagePath.trim()
        ? { coverImagePath: raw.hero.coverImagePath.trim() }
        : {}),
      ...(typeof raw?.hero?.coverImageAlt === "string" && raw.hero.coverImageAlt.trim()
        ? { coverImageAlt: raw.hero.coverImageAlt.trim() }
        : {}),
      displayMode:
        raw?.hero?.displayMode === "cover" ||
        raw?.hero?.displayMode === "minimal" ||
        raw?.hero?.displayMode === "editorial-header"
          ? raw.hero.displayMode
          : "editorial-header",
    },
    author,
    coAuthors,
    frontMatter: {
      ...(typeof raw?.frontMatter?.kicker === "string" && raw.frontMatter.kicker.trim()
        ? { kicker: raw.frontMatter.kicker.trim() }
        : {}),
      ...(typeof raw?.frontMatter?.subtitle === "string" && raw.frontMatter.subtitle.trim()
        ? { subtitle: raw.frontMatter.subtitle.trim() }
        : {}),
      abstract: requireString(raw?.frontMatter?.abstract, `items[${index}].frontMatter.abstract`),
      titleNote: requireString(
        raw?.frontMatter?.titleNote,
        `items[${index}].frontMatter.titleNote`,
      ),
      summaryItems: Array.isArray(raw?.frontMatter?.summaryItems)
        ? raw.frontMatter.summaryItems.map((item, summaryIndex) =>
            requireString(item, `items[${index}].frontMatter.summaryItems[${summaryIndex}]`),
          )
        : [],
      lead: requireString(raw?.frontMatter?.lead, `items[${index}].frontMatter.lead`),
    },
    sections: raw.sections,
    footnotes: Array.isArray(raw?.footnotes) ? raw.footnotes : [],
    references,
  };
}

async function seedMediaAppearances(args) {
  const { repoRoot, projectId, apiVersion, apiBaseUrl, dataset, token } = getSanityConfig();
  const writeToken = requireSanityToken(token);
  const client = getSanityClient({ projectId, dataset, apiVersion, token: writeToken });
  const replaceExisting = args?.replaceExisting !== false;
  const uploadImages = args?.uploadImages !== false;
  const seedFileRelative =
    typeof args?.seedFile === "string" && args.seedFile.trim()
      ? args.seedFile.trim()
      : "mcp/sanity/seeds/media-appearances.json";
  const seedFile = path.resolve(repoRoot, seedFileRelative);

  if (!fs.existsSync(seedFile)) {
    throw new Error(`Seed file not found: ${seedFileRelative}`);
  }

  const rawItems = readJsonFile(seedFile);
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    throw new Error("Seed file must contain a non-empty array");
  }

  const items = rawItems.map((item, index) => normalizeSeedItem(item, index));

  const uploadedAssets = [];
  const mutations = [];

  for (const item of items) {
    let thumbnail;

    if (uploadImages) {
      const absolutePath = path.resolve(repoRoot, item.thumbnailPath);
      if (!fs.existsSync(absolutePath)) {
        throw new Error(`Thumbnail not found: ${item.thumbnailPath}`);
      }

      const uploaded = await uploadImageAsset({
        apiBaseUrl,
        dataset,
        token: writeToken,
        absolutePath,
        client,
      });

      uploadedAssets.push({
        filename: uploaded.filename,
        assetId: uploaded.assetId,
        reused: uploaded.reused,
      });

      thumbnail = {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: uploaded.assetId,
        },
      };
    }

    const document = {
      _id: item.id,
      _type: "mediaAppearance",
      title: item.title,
      category: item.category,
      description: item.description,
      source: item.source,
      href: item.href,
      ctaLabel: item.ctaLabel,
      publishedAt: item.publishedAt,
      ...(thumbnail ? { thumbnail } : {}),
    };

    mutations.push(
      replaceExisting ? { createOrReplace: document } : { createIfNotExists: document },
    );
  }

  const result = await sanityRequest({
    method: "POST",
    apiBaseUrl,
    apiPath: `/data/mutate/${dataset}`,
    token: writeToken,
    json: { mutations },
  });

  return jsonResult({
    ok: true,
    seeded: items.length,
    replaceExisting,
    uploadImages,
    seedFile: seedFileRelative,
    transactionId: result?.transactionId,
    documentIds: items.map((item) => item.id),
    assets: uploadedAssets,
  });
}

async function seedArticles(args) {
  const { repoRoot, projectId, apiVersion, apiBaseUrl, dataset, token } = getSanityConfig();
  const writeToken = requireSanityToken(token);
  const client = getSanityClient({ projectId, dataset, apiVersion, token: writeToken });
  const replaceExisting = args?.replaceExisting !== false;
  const uploadImages = args?.uploadImages !== false;
  const seedFileRelative =
    typeof args?.seedFile === "string" && args.seedFile.trim()
      ? args.seedFile.trim()
      : "mcp/sanity/seeds/articles-hybrid.json";
  const seedFile = path.resolve(repoRoot, seedFileRelative);

  if (!fs.existsSync(seedFile)) {
    throw new Error(`Seed file not found: ${seedFileRelative}`);
  }

  const rawItems = readJsonFile(seedFile);
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    throw new Error("Seed file must contain a non-empty array");
  }

  const items = rawItems.map((item, index) => normalizeArticleSeedItem(item, index));

  const seenIds = new Set();
  const seenSlugs = new Set();
  for (const [index, item] of items.entries()) {
    if (seenIds.has(item.id)) {
      throw new Error(`Duplicate article id in seed at index ${index}: ${item.id}`);
    }
    if (seenSlugs.has(item.slug)) {
      throw new Error(`Duplicate article slug in seed at index ${index}: ${item.slug}`);
    }
    seenIds.add(item.id);
    seenSlugs.add(item.slug);
  }

  const uploadedAssets = [];
  const mutations = [];

  for (const item of items) {
    let coverImage;

    if (uploadImages && item.hero.coverImagePath) {
      const absolutePath = path.resolve(repoRoot, item.hero.coverImagePath);
      if (!fs.existsSync(absolutePath)) {
        throw new Error(`Cover image not found: ${item.hero.coverImagePath}`);
      }

      const uploaded = await uploadImageAsset({
        apiBaseUrl,
        dataset,
        token: writeToken,
        absolutePath,
        client,
      });

      uploadedAssets.push({
        filename: uploaded.filename,
        assetId: uploaded.assetId,
        reused: uploaded.reused,
      });

      coverImage = {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: uploaded.assetId,
        },
      };
    }

    const document = {
      _id: item.id,
      _type: "article",
      title: item.title,
      slug: {
        _type: "slug",
        current: item.slug,
      },
      ...(item.cid ? { cid: item.cid } : {}),
      taxonomy: item.taxonomy,
      publication: item.publication,
      seo: item.seo,
      hero: {
        displayMode: item.hero.displayMode,
        ...(item.hero.coverImageAlt ? { coverImageAlt: item.hero.coverImageAlt } : {}),
        ...(coverImage ? { coverImage } : {}),
      },
      author: item.author,
      coAuthors: item.coAuthors,
      frontMatter: item.frontMatter,
      sections: item.sections,
      footnotes: item.footnotes,
      references: item.references,
    };

    mutations.push(
      replaceExisting ? { createOrReplace: document } : { createIfNotExists: document },
    );
  }

  const result = await sanityRequest({
    method: "POST",
    apiBaseUrl,
    apiPath: `/data/mutate/${dataset}`,
    token: writeToken,
    json: { mutations },
  });

  return jsonResult({
    ok: true,
    seeded: items.length,
    replaceExisting,
    uploadImages,
    seedFile: seedFileRelative,
    transactionId: result?.transactionId,
    documentIds: items.map((item) => item.id),
    wordCounts: items.map((item) => ({
      id: item.id,
      slug: item.slug,
      words: countWordsInArticleSeed(item),
    })),
    assets: uploadedAssets,
  });
}

async function deleteArticles(args) {
  const { apiBaseUrl, dataset, token } = getSanityConfig();
  const writeToken = requireSanityToken(token);
  const dryRun = args?.dryRun === true;

  const queryResult = await sanityRequest({
    method: "GET",
    apiBaseUrl,
    apiPath: `/data/query/${dataset}`,
    token: writeToken,
    query: {
      query: '*[_type == "article"]._id',
    },
  });

  const documentIds = Array.isArray(queryResult?.result) ? queryResult.result : [];

  if (dryRun || documentIds.length === 0) {
    return jsonResult({
      ok: true,
      dryRun,
      deleted: 0,
      total: documentIds.length,
      documentIds,
    });
  }

  const result = await sanityRequest({
    method: "POST",
    apiBaseUrl,
    apiPath: `/data/mutate/${dataset}`,
    token: writeToken,
    json: {
      mutations: documentIds.map((id) => ({
        delete: { id },
      })),
    },
  });

  return jsonResult({
    ok: true,
    dryRun: false,
    deleted: documentIds.length,
    total: documentIds.length,
    documentIds,
    transactionId: result?.transactionId,
  });
}

async function queryDocuments(args) {
  const { apiBaseUrl, dataset, token } = getSanityConfig();
  const query = requireString(args?.query, "query");
  const params =
    args?.params && typeof args.params === "object" && !Array.isArray(args.params)
      ? args.params
      : {};

  const queryParams = { query };
  for (const [key, value] of Object.entries(params)) {
    queryParams[`$${key}`] = JSON.stringify(value);
  }

  const result = await sanityRequest({
    method: "GET",
    apiBaseUrl,
    apiPath: `/data/query/${dataset}`,
    token,
    query: queryParams,
  });

  return jsonResult({
    ok: true,
    ms: result?.ms,
    result: result?.result,
  });
}

async function getDocument(args) {
  const { apiBaseUrl, dataset, token } = getSanityConfig();
  const id = requireString(args?.id, "id");

  const result = await sanityRequest({
    method: "GET",
    apiBaseUrl,
    apiPath: `/data/doc/${dataset}/${encodeURIComponent(id)}`,
    token,
  });

  const documents = Array.isArray(result?.documents) ? result.documents : [];

  return jsonResult({
    ok: true,
    found: documents.length > 0,
    document: documents[0] ?? null,
  });
}
