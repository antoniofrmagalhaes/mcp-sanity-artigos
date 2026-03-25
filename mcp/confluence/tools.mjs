import {Buffer} from 'node:buffer'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

import {errorResult, jsonResult} from '../_shared/result.mjs'
import {findRepoRoot, readDotEnv, readEnv} from '../_shared/dotenv.mjs'
import {assertAllowedUrl, requireString} from '../_shared/validate.mjs'

export const serverInfo = {name: 'confluence-mcp', version: '0.1.0'}

const USER_AGENT = `${serverInfo.name}/${serverInfo.version}`

export const tools = [
  {
    name: 'confluence.page.create',
    description: 'Cria uma pagina no Confluence.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['title', 'bodyStorage'],
      properties: {
        title: {type: 'string', description: 'Titulo da pagina.'},
        bodyStorage: {type: 'string', description: 'Conteudo em formato storage (HTML do Confluence).'},
        spaceKey: {type: 'string', description: 'Space key de destino (default: CONFLUENCE_DEFAULT_SPACE_KEY).'},
        parentId: {type: 'string', description: 'ID da pagina pai (opcional).'},
        status: {type: 'string', description: 'Status da pagina (default: current).'},
      },
    },
  },
  {
    name: 'confluence.page.get',
    description: 'Busca uma pagina por ID no Confluence.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['pageId'],
      properties: {
        pageId: {type: 'string', description: 'ID da pagina.'},
        expand: {
          type: 'array',
          description: 'Campos para expand (ex.: ["version","body.storage"]).',
          items: {type: 'string'},
        },
      },
    },
  },
  {
    name: 'confluence.page.search',
    description: 'Pesquisa paginas via CQL no Confluence.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['cql'],
      properties: {
        cql: {type: 'string', description: 'Query CQL.'},
        limit: {type: 'number', description: 'Limite de resultados (1-100, default: 25).'},
        start: {type: 'number', description: 'Offset inicial (>=0, default: 0).'},
        expand: {
          type: 'array',
          description: 'Campos para expand no search.',
          items: {type: 'string'},
        },
      },
    },
  },
  {
    name: 'confluence.page.update',
    description: 'Atualiza uma pagina existente no Confluence.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['pageId'],
      properties: {
        pageId: {type: 'string', description: 'ID da pagina.'},
        title: {type: 'string', description: 'Novo titulo (opcional).'},
        bodyStorage: {type: 'string', description: 'Novo conteudo storage (opcional).'},
        versionMessage: {type: 'string', description: 'Mensagem da versao.'},
        minorEdit: {type: 'boolean', description: 'Marca como minor edit (default: false).'},
        status: {type: 'string', description: 'Status da pagina (default: current).'},
      },
    },
  },
  {
    name: 'confluence.page.addComment',
    description: 'Adiciona comentario em uma pagina do Confluence.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['pageId', 'bodyStorage'],
      properties: {
        pageId: {type: 'string', description: 'ID da pagina alvo.'},
        bodyStorage: {type: 'string', description: 'Comentario em formato storage.'},
      },
    },
  },
]

export async function callTool(name, args) {
  try {
    if (name === 'confluence.page.create') return await createPage(args)
    if (name === 'confluence.page.get') return await getPage(args)
    if (name === 'confluence.page.search') return await searchPages(args)
    if (name === 'confluence.page.update') return await updatePage(args)
    if (name === 'confluence.page.addComment') return await addComment(args)

    throw new Error(`Unknown tool: ${name}`)
  } catch (err) {
    return errorResult(err)
  }
}

function getConfluenceConfig() {
  const moduleDir = path.dirname(fileURLToPath(import.meta.url))
  const repoRoot = findRepoRoot(moduleDir) || path.resolve(moduleDir, '..', '..', '..')
  const dotenv = readDotEnv({repoRoot})

  const baseUrl = readEnv('CONFLUENCE_BASE_URL', dotenv)
  const authMode = readEnv('CONFLUENCE_AUTH_MODE', dotenv) || 'cloud'
  const email = readEnv('CONFLUENCE_EMAIL', dotenv)
  const apiToken = readEnv('CONFLUENCE_API_TOKEN', dotenv)
  const defaultSpaceKey = readEnv('CONFLUENCE_DEFAULT_SPACE_KEY', dotenv)

  if (!baseUrl) throw new Error('Missing env var: CONFLUENCE_BASE_URL')
  if (authMode !== 'cloud') {
    throw new Error(
      `Unsupported CONFLUENCE_AUTH_MODE=${authMode}. Only "cloud" is supported.`,
    )
  }
  if (!email) throw new Error('Missing env var: CONFLUENCE_EMAIL')
  if (!apiToken) throw new Error('Missing env var: CONFLUENCE_API_TOKEN')

  return {
    baseUrl: assertAllowedUrl(baseUrl, {allowedHosts: undefined}),
    email,
    apiToken,
    defaultSpaceKey,
  }
}

function basicAuthHeader(email, token) {
  const raw = `${email}:${token}`
  return `Basic ${Buffer.from(raw, 'utf8').toString('base64')}`
}

function safeJsonParse(text) {
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

function normalizeId(value, fieldName) {
  if (typeof value === 'number' && Number.isFinite(value)) return String(Math.trunc(value))
  return requireString(value, fieldName)
}

function clampInt(value, {field, fallback, min, max}) {
  if (value === undefined || value === null) return fallback
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`Invalid input: ${field} must be a number`)
  }
  const intValue = Math.trunc(value)
  return Math.max(min, Math.min(max, intValue))
}

function normalizeExpandArray(value) {
  if (!Array.isArray(value)) return undefined
  const cleaned = value
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter((item) => item.length > 0)
  if (cleaned.length === 0) return undefined
  return cleaned.join(',')
}

async function confluenceRequest({method, baseUrl, email, apiToken, apiPath, qs, body}) {
  const url = new URL(apiPath, baseUrl)
  if (qs && typeof qs === 'object') {
    for (const [key, value] of Object.entries(qs)) {
      if (value === undefined || value === null) continue
      url.searchParams.set(key, String(value))
    }
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15_000)

  try {
    const response = await fetch(url.toString(), {
      method,
      signal: controller.signal,
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'user-agent': USER_AGENT,
        authorization: basicAuthHeader(email, apiToken),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    })

    const text = await response.text()
    const json = text ? safeJsonParse(text) : undefined

    if (!response.ok) {
      const errorMessage =
        json?.message ||
        json?.data?.errors?.join?.(' | ') ||
        json?.errorMessage ||
        text ||
        '(no body)'
      throw new Error(`Confluence API error (${response.status}): ${String(errorMessage).slice(0, 2000)}`)
    }

    return json
  } finally {
    clearTimeout(timeout)
  }
}

async function createPage(args) {
  const {baseUrl, email, apiToken, defaultSpaceKey} = getConfluenceConfig()

  const title = requireString(args?.title, 'title')
  const bodyStorage = requireString(args?.bodyStorage, 'bodyStorage')
  const spaceKey = typeof args?.spaceKey === 'string' ? args.spaceKey : defaultSpaceKey
  const parentId = args?.parentId !== undefined ? normalizeId(args?.parentId, 'parentId') : undefined
  const status = typeof args?.status === 'string' ? args.status : 'current'

  if (!spaceKey) {
    throw new Error(
      'Missing target space. Provide spaceKey in input or set CONFLUENCE_DEFAULT_SPACE_KEY.',
    )
  }

  const payload = {
    type: 'page',
    title,
    space: {key: spaceKey},
    status,
    body: {
      storage: {
        value: bodyStorage,
        representation: 'storage',
      },
    },
    ...(parentId ? {ancestors: [{id: parentId}]} : {}),
  }

  const created = await confluenceRequest({
    method: 'POST',
    baseUrl,
    email,
    apiToken,
    apiPath: '/wiki/rest/api/content',
    body: payload,
  })

  return jsonResult({
    ok: true,
    id: created?.id,
    title: created?.title,
    status: created?.status,
    type: created?.type,
    spaceKey: created?.space?.key,
    webui: created?._links?.webui,
  })
}

async function getPage(args) {
  const {baseUrl, email, apiToken} = getConfluenceConfig()

  const pageId = normalizeId(args?.pageId, 'pageId')
  const expand = normalizeExpandArray(args?.expand)

  const page = await confluenceRequest({
    method: 'GET',
    baseUrl,
    email,
    apiToken,
    apiPath: `/wiki/rest/api/content/${encodeURIComponent(pageId)}`,
    qs: {expand},
  })

  return jsonResult({ok: true, page})
}

async function searchPages(args) {
  const {baseUrl, email, apiToken} = getConfluenceConfig()

  const cql = requireString(args?.cql, 'cql')
  const limit = clampInt(args?.limit, {field: 'limit', fallback: 25, min: 1, max: 100})
  const start = clampInt(args?.start, {field: 'start', fallback: 0, min: 0, max: 100000})
  const expand = normalizeExpandArray(args?.expand)

  const result = await confluenceRequest({
    method: 'GET',
    baseUrl,
    email,
    apiToken,
    apiPath: '/wiki/rest/api/content/search',
    qs: {cql, limit, start, expand},
  })

  const results = Array.isArray(result?.results) ? result.results : []

  return jsonResult({
    ok: true,
    start: result?.start ?? start,
    limit: result?.limit ?? limit,
    size: result?.size ?? results.length,
    totalSize: result?.totalSize,
    results,
  })
}

async function updatePage(args) {
  const {baseUrl, email, apiToken} = getConfluenceConfig()

  const pageId = normalizeId(args?.pageId, 'pageId')
  const title = typeof args?.title === 'string' ? args.title : undefined
  const bodyStorage = typeof args?.bodyStorage === 'string' ? args.bodyStorage : undefined
  const versionMessage = typeof args?.versionMessage === 'string' ? args.versionMessage : undefined
  const minorEdit = Boolean(args?.minorEdit)
  const status = typeof args?.status === 'string' ? args.status : 'current'

  if (!title && !bodyStorage) {
    throw new Error('Provide at least one field to update: title or bodyStorage.')
  }

  const current = await confluenceRequest({
    method: 'GET',
    baseUrl,
    email,
    apiToken,
    apiPath: `/wiki/rest/api/content/${encodeURIComponent(pageId)}`,
    qs: {expand: 'version,space,body.storage'},
  })

  const currentVersion = Number(current?.version?.number)
  if (!Number.isFinite(currentVersion)) {
    throw new Error('Unable to read current page version.')
  }

  const nextVersion = currentVersion + 1

  const payload = {
    id: pageId,
    type: 'page',
    status,
    title: title ?? current?.title,
    version: {
      number: nextVersion,
      ...(versionMessage ? {message: versionMessage} : {}),
      ...(minorEdit ? {minorEdit: true} : {}),
    },
    ...(current?.space?.key ? {space: {key: current.space.key}} : {}),
    body: {
      storage: {
        value: bodyStorage ?? current?.body?.storage?.value ?? '',
        representation: 'storage',
      },
    },
  }

  const updated = await confluenceRequest({
    method: 'PUT',
    baseUrl,
    email,
    apiToken,
    apiPath: `/wiki/rest/api/content/${encodeURIComponent(pageId)}`,
    body: payload,
  })

  return jsonResult({
    ok: true,
    id: updated?.id,
    title: updated?.title,
    version: updated?.version?.number,
    status: updated?.status,
    type: updated?.type,
  })
}

async function addComment(args) {
  const {baseUrl, email, apiToken} = getConfluenceConfig()

  const pageId = normalizeId(args?.pageId, 'pageId')
  const bodyStorage = requireString(args?.bodyStorage, 'bodyStorage')

  const created = await confluenceRequest({
    method: 'POST',
    baseUrl,
    email,
    apiToken,
    apiPath: `/wiki/rest/api/content/${encodeURIComponent(pageId)}/child/comment`,
    body: {
      type: 'comment',
      container: {type: 'page', id: pageId},
      body: {
        storage: {
          value: bodyStorage,
          representation: 'storage',
        },
      },
    },
  })

  return jsonResult({
    ok: true,
    id: created?.id,
    type: created?.type,
    status: created?.status,
    webui: created?._links?.webui,
  })
}
