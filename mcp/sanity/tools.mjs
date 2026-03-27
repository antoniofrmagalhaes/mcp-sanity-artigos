import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createClient} from 'next-sanity'

import {errorResult, jsonResult} from '../_shared/result.mjs'
import {findRepoRoot, readDotEnv, readEnv} from '../_shared/dotenv.mjs'
import {requireString} from '../_shared/validate.mjs'

export const serverInfo = {name: 'sanity-mcp', version: '0.1.0'}

const USER_AGENT = `${serverInfo.name}/${serverInfo.version}`

export const tools = [
  {
    name: 'sanity.media.seed',
    description:
      'Faz seed da colecao de imprensa no Sanity usando o arquivo local mcp/sanity/seeds/media-appearances.json.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        replaceExisting: {
          type: 'boolean',
          description: 'Se true, usa IDs estaveis com createOrReplace (default: true).',
        },
        uploadImages: {
          type: 'boolean',
          description: 'Se true, faz upload/reuso das thumbnails locais (default: true).',
        },
        seedFile: {
          type: 'string',
          description: 'Caminho alternativo para o arquivo de seed JSON, relativo ao repo root.',
        },
      },
    },
  },
  {
    name: 'sanity.articles.seed',
    description:
      'Faz seed da colecao de artigos no Sanity usando o arquivo local mcp/sanity/seeds/articles.json.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        replaceExisting: {
          type: 'boolean',
          description: 'Se true, usa IDs estaveis com createOrReplace (default: true).',
        },
        uploadImages: {
          type: 'boolean',
          description: 'Se true, faz upload/reuso das capas locais (default: true).',
        },
        seedFile: {
          type: 'string',
          description: 'Caminho alternativo para o arquivo de seed JSON, relativo ao repo root.',
        },
      },
    },
  },
  {
    name: 'sanity.document.query',
    description: 'Consulta documentos no Sanity via GROQ.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['query'],
      properties: {
        query: {
          type: 'string',
          description: 'Consulta GROQ.',
        },
        params: {
          type: 'object',
          description: 'Parametros simples da query.',
        },
      },
    },
  },
  {
    name: 'sanity.document.get',
    description: 'Busca um documento do Sanity por ID.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['id'],
      properties: {
        id: {
          type: 'string',
          description: 'ID do documento.',
        },
      },
    },
  },
]

export async function callTool(name, args) {
  try {
    if (name === 'sanity.media.seed') return await seedMediaAppearances(args)
    if (name === 'sanity.articles.seed') return await seedArticles(args)
    if (name === 'sanity.document.query') return await queryDocuments(args)
    if (name === 'sanity.document.get') return await getDocument(args)

    throw new Error(`Unknown tool: ${name}`)
  } catch (err) {
    return errorResult(err)
  }
}

function getRepoRoot() {
  const moduleDir = path.dirname(fileURLToPath(import.meta.url))
  const detectedRoot = findRepoRoot(moduleDir)

  if (detectedRoot && path.basename(detectedRoot) === 'mcp') {
    return path.dirname(detectedRoot)
  }

  return detectedRoot || path.resolve(moduleDir, '..', '..')
}

function getSanityConfig() {
  const repoRoot = getRepoRoot()
  const dotenv = readDotEnv({repoRoot})

  const projectId =
    readEnv('NEXT_PUBLIC_SANITY_PROJECT_ID', dotenv) ||
    readEnv('SANITY_PROJECT_ID', dotenv) ||
    readEnv('SANITY_STUDIO_PROJECT_ID', dotenv)
  const dataset =
    readEnv('NEXT_PUBLIC_SANITY_DATASET', dotenv) ||
    readEnv('SANITY_DATASET', dotenv) ||
    readEnv('SANITY_STUDIO_DATASET', dotenv) ||
    'production'
  const apiVersion =
    readEnv('NEXT_PUBLIC_SANITY_API_VERSION', dotenv) ||
    readEnv('SANITY_API_VERSION', dotenv) ||
    '2025-03-01'
  const token =
    readEnv('SANITY_API_TOKEN', dotenv) ||
    readEnv('SANITY_TOKEN', dotenv) ||
    readEnv('SANITY_API_READ_TOKEN', dotenv)

  if (!projectId) {
    throw new Error(
      'Missing env var: NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_PROJECT_ID',
    )
  }

  return {
    repoRoot,
    projectId,
    dataset,
    apiVersion,
    token,
    apiBaseUrl: `https://${projectId}.api.sanity.io/v${apiVersion}`,
  }
}

function getSanityClient({projectId, dataset, apiVersion, token}) {
  return createClient({
    projectId,
    dataset,
    apiVersion,
    token,
    useCdn: false,
  })
}

async function sanityRequest({
  method = 'GET',
  apiBaseUrl,
  apiPath,
  token,
  query,
  json,
  body,
  contentType,
}) {
  const normalizedBase = apiBaseUrl.endsWith('/') ? apiBaseUrl : `${apiBaseUrl}/`
  const normalizedPath = String(apiPath ?? '').replace(/^\/+/, '')
  const url = new URL(normalizedPath, normalizedBase)

  if (query && typeof query === 'object') {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null) continue
      url.searchParams.set(key, String(value))
    }
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 20_000)

  try {
    const response = await fetch(url.toString(), {
      method,
      signal: controller.signal,
      headers: {
        accept: 'application/json',
        'user-agent': USER_AGENT,
        ...(token ? {authorization: `Bearer ${token}`} : {}),
        ...(contentType
          ? {'content-type': contentType}
          : json !== undefined
            ? {'content-type': 'application/json'}
            : {}),
      },
      body:
        body !== undefined
          ? body
          : json !== undefined
            ? JSON.stringify(json)
            : undefined,
    })

    const text = await response.text()
    const data = safeJsonParse(text)

    if (!response.ok) {
      const message =
        data?.message ||
        data?.error?.description ||
        data?.error ||
        text ||
        '(no body)'
      throw new Error(`Sanity API error (${response.status}): ${String(message).slice(0, 2000)}`)
    }

    return data
  } finally {
    clearTimeout(timeout)
  }
}

function safeJsonParse(text) {
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

function requireSanityToken(token) {
  if (!token) {
    throw new Error(
      'Missing env var: SANITY_API_TOKEN, SANITY_TOKEN or SANITY_API_READ_TOKEN',
    )
  }

  return token
}

function readJsonFile(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

function toFilename(filePath) {
  return path.basename(filePath)
}

async function findExistingImageAsset({apiBaseUrl, dataset, token, filename}) {
  const query = '*[_type == "sanity.imageAsset" && originalFilename == $filename][0]{_id, url, originalFilename}'
  const result = await sanityRequest({
    method: 'GET',
    apiBaseUrl,
    apiPath: `/data/query/${dataset}`,
    token,
    query: {
      query,
      '$filename': JSON.stringify(filename),
    },
  })

  return result?.result ?? null
}

async function uploadImageAsset({apiBaseUrl, dataset, token, absolutePath, client}) {
  const filename = toFilename(absolutePath)
  const existing = await findExistingImageAsset({apiBaseUrl, dataset, token, filename})

  if (existing?._id) {
    return {assetId: existing._id, reused: true, filename}
  }

  const fileStream = fs.createReadStream(absolutePath)
  const uploaded = await client.assets.upload('image', fileStream, {filename})

  if (!uploaded?._id) {
    throw new Error(`Failed to upload image asset: ${filename}`)
  }

  return {assetId: uploaded._id, reused: false, filename}
}

function normalizeSeedItem(raw, index) {
  const id = typeof raw?.id === 'string' ? raw.id : `media-appearance-${index + 1}`
  const category = raw?.category === 'video' ? 'video' : 'news'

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
  }
}

function normalizeArticleSeedItem(raw, index) {
  const slug = requireString(raw?.slug, `items[${index}].slug`)
  const authorName = requireString(raw?.author?.name, `items[${index}].author.name`)
  const authorRole = requireString(raw?.author?.role, `items[${index}].author.role`)
  const coverImagePath = requireString(
    raw?.coverImagePath,
    `items[${index}].coverImagePath`,
  )

  if (!Array.isArray(raw?.body) || raw.body.length === 0) {
    throw new Error(`items[${index}].body must be a non-empty array`)
  }

  return {
    id: typeof raw?.id === 'string' ? raw.id : `article-${slug}`,
    slug,
    category: requireString(raw?.category, `items[${index}].category`),
    title: requireString(raw?.title, `items[${index}].title`),
    excerpt: requireString(raw?.excerpt, `items[${index}].excerpt`),
    readTime: requireString(raw?.readTime, `items[${index}].readTime`),
    publishedAt: requireString(raw?.publishedAt, `items[${index}].publishedAt`),
    coverImagePath,
    coverImageAlt: requireString(raw?.coverImageAlt, `items[${index}].coverImageAlt`),
    featured: raw?.featured === true,
    author: {
      name: authorName,
      role: authorRole,
    },
    body: raw.body,
  }
}

async function seedMediaAppearances(args) {
  const {repoRoot, projectId, apiVersion, apiBaseUrl, dataset, token} = getSanityConfig()
  const writeToken = requireSanityToken(token)
  const client = getSanityClient({projectId, dataset, apiVersion, token: writeToken})
  const replaceExisting = args?.replaceExisting !== false
  const uploadImages = args?.uploadImages !== false
  const seedFileRelative =
    typeof args?.seedFile === 'string' && args.seedFile.trim()
      ? args.seedFile.trim()
      : 'mcp/sanity/seeds/media-appearances.json'
  const seedFile = path.resolve(repoRoot, seedFileRelative)

  if (!fs.existsSync(seedFile)) {
    throw new Error(`Seed file not found: ${seedFileRelative}`)
  }

  const rawItems = readJsonFile(seedFile)
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    throw new Error('Seed file must contain a non-empty array')
  }

  const items = rawItems.map((item, index) => normalizeSeedItem(item, index))

  const uploadedAssets = []
  const mutations = []

  for (const item of items) {
    let thumbnail

    if (uploadImages) {
      const absolutePath = path.resolve(repoRoot, item.thumbnailPath)
      if (!fs.existsSync(absolutePath)) {
        throw new Error(`Thumbnail not found: ${item.thumbnailPath}`)
      }

      const uploaded = await uploadImageAsset({
        apiBaseUrl,
        dataset,
        token: writeToken,
        absolutePath,
        client,
      })

      uploadedAssets.push({
        filename: uploaded.filename,
        assetId: uploaded.assetId,
        reused: uploaded.reused,
      })

      thumbnail = {
        _type: 'image',
        asset: {
          _type: 'reference',
          _ref: uploaded.assetId,
        },
      }
    }

    const document = {
      _id: item.id,
      _type: 'mediaAppearance',
      title: item.title,
      category: item.category,
      description: item.description,
      source: item.source,
      href: item.href,
      ctaLabel: item.ctaLabel,
      publishedAt: item.publishedAt,
      ...(thumbnail ? {thumbnail} : {}),
    }

    mutations.push(
      replaceExisting ? {createOrReplace: document} : {createIfNotExists: document},
    )
  }

  const result = await sanityRequest({
    method: 'POST',
    apiBaseUrl,
    apiPath: `/data/mutate/${dataset}`,
    token: writeToken,
    json: {mutations},
  })

  return jsonResult({
    ok: true,
    seeded: items.length,
    replaceExisting,
    uploadImages,
    seedFile: seedFileRelative,
    transactionId: result?.transactionId,
    documentIds: items.map((item) => item.id),
    assets: uploadedAssets,
  })
}

async function seedArticles(args) {
  const {repoRoot, projectId, apiVersion, apiBaseUrl, dataset, token} = getSanityConfig()
  const writeToken = requireSanityToken(token)
  const client = getSanityClient({projectId, dataset, apiVersion, token: writeToken})
  const replaceExisting = args?.replaceExisting !== false
  const uploadImages = args?.uploadImages !== false
  const seedFileRelative =
    typeof args?.seedFile === 'string' && args.seedFile.trim()
      ? args.seedFile.trim()
      : 'mcp/sanity/seeds/articles.json'
  const seedFile = path.resolve(repoRoot, seedFileRelative)

  if (!fs.existsSync(seedFile)) {
    throw new Error(`Seed file not found: ${seedFileRelative}`)
  }

  const rawItems = readJsonFile(seedFile)
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    throw new Error('Seed file must contain a non-empty array')
  }

  const items = rawItems.map((item, index) => normalizeArticleSeedItem(item, index))

  const uploadedAssets = []
  const mutations = []

  for (const item of items) {
    let coverImage

    if (uploadImages) {
      const absolutePath = path.resolve(repoRoot, item.coverImagePath)
      if (!fs.existsSync(absolutePath)) {
        throw new Error(`Cover image not found: ${item.coverImagePath}`)
      }

      const uploaded = await uploadImageAsset({
        apiBaseUrl,
        dataset,
        token: writeToken,
        absolutePath,
        client,
      })

      uploadedAssets.push({
        filename: uploaded.filename,
        assetId: uploaded.assetId,
        reused: uploaded.reused,
      })

      coverImage = {
        _type: 'image',
        alt: item.coverImageAlt,
        asset: {
          _type: 'reference',
          _ref: uploaded.assetId,
        },
      }
    }

    const document = {
      _id: item.id,
      _type: 'article',
      title: item.title,
      slug: {
        _type: 'slug',
        current: item.slug,
      },
      category: item.category,
      excerpt: item.excerpt,
      readTime: item.readTime,
      publishedAt: item.publishedAt,
      featured: item.featured,
      author: item.author,
      body: item.body,
      ...(coverImage ? {coverImage} : {}),
    }

    mutations.push(
      replaceExisting ? {createOrReplace: document} : {createIfNotExists: document},
    )
  }

  const result = await sanityRequest({
    method: 'POST',
    apiBaseUrl,
    apiPath: `/data/mutate/${dataset}`,
    token: writeToken,
    json: {mutations},
  })

  return jsonResult({
    ok: true,
    seeded: items.length,
    replaceExisting,
    uploadImages,
    seedFile: seedFileRelative,
    transactionId: result?.transactionId,
    documentIds: items.map((item) => item.id),
    assets: uploadedAssets,
  })
}

async function queryDocuments(args) {
  const {apiBaseUrl, dataset, token} = getSanityConfig()
  const query = requireString(args?.query, 'query')
  const params =
    args?.params && typeof args.params === 'object' && !Array.isArray(args.params)
      ? args.params
      : {}

  const queryParams = {query}
  for (const [key, value] of Object.entries(params)) {
    queryParams[`$${key}`] =
      JSON.stringify(value)
  }

  const result = await sanityRequest({
    method: 'GET',
    apiBaseUrl,
    apiPath: `/data/query/${dataset}`,
    token,
    query: queryParams,
  })

  return jsonResult({
    ok: true,
    ms: result?.ms,
    result: result?.result,
  })
}

async function getDocument(args) {
  const {apiBaseUrl, dataset, token} = getSanityConfig()
  const id = requireString(args?.id, 'id')

  const result = await sanityRequest({
    method: 'GET',
    apiBaseUrl,
    apiPath: `/data/doc/${dataset}/${encodeURIComponent(id)}`,
    token,
  })

  const documents = Array.isArray(result?.documents) ? result.documents : []

  return jsonResult({
    ok: true,
    found: documents.length > 0,
    document: documents[0] ?? null,
  })
}
