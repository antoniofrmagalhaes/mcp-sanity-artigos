import {Buffer} from 'node:buffer'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

import {errorResult, jsonResult, textResult} from '../_shared/result.mjs'
import {findRepoRoot, readDotEnv, readEnv} from '../_shared/dotenv.mjs'
import {assertAllowedUrl, requireNumber, requireString} from '../_shared/validate.mjs'

export const serverInfo = {name: 'jira-mcp', version: '0.3.0'}

const USER_AGENT = `${serverInfo.name}/${serverInfo.version}`

export const tools = [
  {
    name: 'jira.task.create',
    description: 'Cria uma Task no Jira (IssueType fixo).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['summary'],
      properties: {
        summary: {type: 'string', description: 'Resumo/título da Task.'},
        description: {type: 'string', description: 'Descrição (texto simples).'},
        projectKey: {
          type: 'string',
          description: 'Project key (default: JIRA_DEFAULT_PROJECT_KEY).',
        },
        labels: {type: 'array', items: {type: 'string'}},
        assigneeAccountId: {type: 'string', description: 'accountId do assignee.'},
        priorityName: {type: 'string', description: 'Nome da prioridade (ex.: High).'},
      },
    },
  },
  {
    name: 'jira.bug.create',
    description: 'Cria um Bug no Jira (IssueType fixo).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['summary'],
      properties: {
        summary: {type: 'string', description: 'Resumo/título do Bug.'},
        description: {type: 'string', description: 'Descrição (texto simples).'},
        projectKey: {
          type: 'string',
          description: 'Project key (default: JIRA_DEFAULT_PROJECT_KEY).',
        },
        labels: {type: 'array', items: {type: 'string'}},
        assigneeAccountId: {type: 'string', description: 'accountId do assignee.'},
        priorityName: {type: 'string', description: 'Nome da prioridade (ex.: High).'},
      },
    },
  },
  {
    name: 'jira.bug.get',
    description: 'Busca um Bug por issue key (valida IssueType).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['issueKey'],
      properties: {
        issueKey: {type: 'string', description: 'Ex.: <ISSUE_KEY>-123.'},
        fields: {type: 'array', items: {type: 'string'}},
      },
    },
  },
  {
    name: 'jira.bug.update',
    description: 'Atualiza campos de um Bug (valida IssueType).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['issueKey'],
      properties: {
        issueKey: {type: 'string'},
        summary: {type: 'string'},
        description: {type: 'string'},
        labels: {type: 'array', items: {type: 'string'}},
        assigneeAccountId: {type: 'string'},
        priorityName: {type: 'string'},
      },
    },
  },
  {
    name: 'jira.bug.addComment',
    description: 'Adiciona comentário ao Bug (valida IssueType).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['issueKey', 'body'],
      properties: {
        issueKey: {type: 'string'},
        body: {type: 'string', description: 'Texto simples; convertido para ADF mínimo.'},
      },
    },
  },
  {
    name: 'jira.bug.getTransitions',
    description: 'Lista transições disponíveis para o Bug (valida IssueType).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['issueKey'],
      properties: {
        issueKey: {type: 'string'},
      },
    },
  },
  {
    name: 'jira.bug.transition',
    description: 'Executa uma transição no Bug (valida IssueType).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['issueKey', 'transitionId'],
      properties: {
        issueKey: {type: 'string'},
        transitionId: {type: 'string'},
      },
    },
  },
  {
    name: 'jira.bug.search',
    description: 'Busca Bugs via JQL (força issuetype = Bug).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['jql'],
      properties: {
        jql: {type: 'string', description: 'JQL do usuário (sem o filtro de issuetype).'},
        maxResults: {type: 'number', description: '1–100 (default: 25).'},
        fields: {type: 'array', items: {type: 'string'}},
      },
    },
  },
  {
    name: 'jira.task.get',
    description: 'Busca uma Task por issue key (valida IssueType).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['issueKey'],
      properties: {
        issueKey: {type: 'string', description: 'Ex.: <ISSUE_KEY>-123.'},
        fields: {type: 'array', items: {type: 'string'}},
      },
    },
  },
  {
    name: 'jira.task.search',
    description: 'Busca Tasks via JQL (força issuetype = Task).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['jql'],
      properties: {
        jql: {type: 'string', description: 'JQL do usuário (sem o filtro de issuetype).'},
        maxResults: {type: 'number', description: '1–100 (default: 25).'},
        fields: {type: 'array', items: {type: 'string'}},
      },
    },
  },
  {
    name: 'jira.task.update',
    description: 'Atualiza campos de uma Task (valida IssueType).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['issueKey'],
      properties: {
        issueKey: {type: 'string'},
        summary: {type: 'string'},
        description: {type: 'string'},
        labels: {type: 'array', items: {type: 'string'}},
        assigneeAccountId: {type: 'string'},
        priorityName: {type: 'string'},
      },
    },
  },
  {
    name: 'jira.task.addComment',
    description: 'Adiciona comentário em uma Task (valida IssueType).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['issueKey', 'body'],
      properties: {
        issueKey: {type: 'string'},
        body: {type: 'string', description: 'Texto do comentário.'},
      },
    },
  },
  {
    name: 'jira.task.getTransitions',
    description: 'Lista transições disponíveis de uma Task (valida IssueType).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['issueKey'],
      properties: {issueKey: {type: 'string'}},
    },
  },
  {
    name: 'jira.task.transition',
    description: 'Executa uma transição de status em uma Task (valida IssueType).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['issueKey', 'transitionId'],
      properties: {
        issueKey: {type: 'string'},
        transitionId: {type: 'string'},
      },
    },
  },
  {
    name: 'jira.task.link',
    description:
      'Cria um link entre duas Tasks no Jira (valida IssueType em ambos).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['inwardIssueKey', 'outwardIssueKey'],
      properties: {
        inwardIssueKey: {type: 'string', description: 'Issue key do lado inward.'},
        outwardIssueKey: {type: 'string', description: 'Issue key do lado outward.'},
        linkTypeName: {
          type: 'string',
          description:
            'Nome do tipo de link (default: Relates). Depende da configuração do Jira.',
        },
      },
    },
  },
]

export async function callTool(name, args) {
  try {
    if (name === 'jira.task.create') return await createTask(args)
    if (name === 'jira.bug.create') return await createBug(args)
    if (name === 'jira.bug.get') return await getBug(args)
    if (name === 'jira.bug.update') return await updateBug(args)
    if (name === 'jira.bug.addComment') return await addBugComment(args)
    if (name === 'jira.bug.getTransitions') return await getBugTransitions(args)
    if (name === 'jira.bug.transition') return await transitionBug(args)
    if (name === 'jira.bug.search') return await searchBugs(args)
    if (name === 'jira.task.get') return await getTask(args)
    if (name === 'jira.task.search') return await searchTasks(args)
    if (name === 'jira.task.update') return await updateTask(args)
    if (name === 'jira.task.addComment') return await addComment(args)
    if (name === 'jira.task.getTransitions') return await getTransitions(args)
    if (name === 'jira.task.transition') return await transitionTask(args)
    if (name === 'jira.task.link') return await linkTasks(args)

    throw new Error(`Unknown tool: ${name}`)
  } catch (err) {
    return errorResult(err)
  }
}

function getJiraConfig() {
  const moduleDir = path.dirname(fileURLToPath(import.meta.url))
  const repoRoot = findRepoRoot(moduleDir) || path.resolve(moduleDir, '..', '..', '..')
  const dotenv = readDotEnv({repoRoot})

  const baseUrl = readEnv('JIRA_BASE_URL', dotenv)
  const authMode = readEnv('JIRA_AUTH_MODE', dotenv) || 'cloud'
  const email = readEnv('JIRA_EMAIL', dotenv)
  const apiToken = readEnv('JIRA_API_TOKEN', dotenv)
  const defaultProjectKey = readEnv('JIRA_DEFAULT_PROJECT_KEY', dotenv)
  const taskIssueTypeName = readEnv('JIRA_TASK_ISSUETYPE_NAME', dotenv) || 'Task'
  const bugIssueTypeName = readEnv('JIRA_BUG_ISSUETYPE_NAME', dotenv) || 'Bug'

  if (!baseUrl) throw new Error('Missing env var: JIRA_BASE_URL')
  if (authMode !== 'cloud') {
    throw new Error(`Unsupported JIRA_AUTH_MODE=${authMode}. Only "cloud" is supported.`)
  }
  if (!email) throw new Error('Missing env var: JIRA_EMAIL')
  if (!apiToken) throw new Error('Missing env var: JIRA_API_TOKEN')
  if (!defaultProjectKey) throw new Error('Missing env var: JIRA_DEFAULT_PROJECT_KEY')

  const safeBaseUrl = assertAllowedJiraBaseUrl(baseUrl)

  return {
    baseUrl: safeBaseUrl,
    email,
    apiToken,
    defaultProjectKey,
    taskIssueTypeName,
    bugIssueTypeName,
  }
}

function assertAllowedJiraBaseUrl(baseUrl) {
  // Permite http(s) e mantém o host declarado pelo usuário (sem allowlist fixa),
  // mas valida formato/protocolo. O agente pode rodar este MCP em instâncias diferentes.
  return assertAllowedUrl(baseUrl, {allowedHosts: undefined})
}

function basicAuthHeader(email, token) {
  const raw = `${email}:${token}`
  return `Basic ${Buffer.from(raw, 'utf8').toString('base64')}`
}

async function jiraRequest({method, baseUrl, email, apiToken, path: apiPath, body, qs}) {
  const url = new URL(apiPath, baseUrl)
  if (qs && typeof qs === 'object') {
    Object.entries(qs).forEach(([k, v]) => {
      if (v === undefined || v === null) return
      url.searchParams.set(k, String(v))
    })
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15_000)

  try {
    const res = await fetch(url.toString(), {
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

    const text = await res.text()
    const json = text ? safeJsonParse(text) : undefined

    if (!res.ok) {
      const msg = json?.errorMessages?.join(' | ') || json?.message || text || '(no body)'
      throw new Error(`Jira API error (${res.status}): ${String(msg).slice(0, 2000)}`)
    }

    return json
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

function textToAdf(text) {
  const lines = String(text ?? '').split('\n')
  const content = []

  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i].trimEnd()

    // Markdown headings: # ... to ###### ...
    const headingMatch = raw.match(/^(#{1,6})\s+(.+)$/)
    if (headingMatch) {
      const level = headingMatch[1].length
      const headingText = headingMatch[2].trim()
      content.push({
        type: 'heading',
        attrs: {level},
        content: parseInlineMarkdown(headingText),
      })
      continue
    }

    // Markdown bullet lists: - item
    if (/^-\s+/.test(raw)) {
      const items = []
      while (i < lines.length && /^-\s+/.test(lines[i].trimEnd())) {
        const itemText = lines[i].trimEnd().replace(/^-\s+/, '')
        items.push({
          type: 'listItem',
          content: [
            {
              type: 'paragraph',
              content: parseInlineMarkdown(itemText),
            },
          ],
        })
        i += 1
      }
      i -= 1
      content.push({type: 'bulletList', content: items})
      continue
    }

    if (raw === '') {
      content.push({type: 'paragraph', content: []})
      continue
    }

    content.push({
      type: 'paragraph',
      content: parseInlineMarkdown(raw),
    })
  }

  return {type: 'doc', version: 1, content: content.length > 0 ? content : [{type: 'paragraph', content: []}]}
}

function parseInlineMarkdown(text) {
  const source = String(text ?? '')
  const out = []
  const re = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g
  let lastIndex = 0
  let match

  while ((match = re.exec(source)) !== null) {
    const [fullMatch, label, href] = match
    const start = match.index

    if (start > lastIndex) {
      out.push({type: 'text', text: source.slice(lastIndex, start)})
    }

    out.push({
      type: 'text',
      text: label,
      marks: [{type: 'link', attrs: {href}}],
    })

    lastIndex = start + fullMatch.length
  }

  if (lastIndex < source.length) {
    out.push({type: 'text', text: source.slice(lastIndex)})
  }

  return out.length > 0 ? out : [{type: 'text', text: source}]
}

function ensureTaskIssueType(issue, taskIssueTypeName) {
  const actual = issue?.fields?.issuetype?.name
  if (actual !== taskIssueTypeName) {
    const key = issue?.key || '(unknown key)'
    throw new Error(
      `Issue ${key} is not a Task. Expected issuetype.name="${taskIssueTypeName}", got "${actual ?? '—'}".`,
    )
  }
}

function ensureBugIssueType(issue, bugIssueTypeName) {
  const actual = issue?.fields?.issuetype?.name
  if (actual !== bugIssueTypeName) {
    const key = issue?.key || '(unknown key)'
    throw new Error(
      `Issue ${key} is not a Bug. Expected issuetype.name="${bugIssueTypeName}", got "${actual ?? '—'}".`,
    )
  }
}

async function getIssueMinimal(issueKey) {
  const {baseUrl, email, apiToken} = getJiraConfig()
  const issue = await jiraRequest({
    method: 'GET',
    baseUrl,
    email,
    apiToken,
    path: `/rest/api/3/issue/${encodeURIComponent(issueKey)}`,
    qs: {fields: 'issuetype'},
  })
  return issue
}

async function assertIsTask(issueKey) {
  const {taskIssueTypeName} = getJiraConfig()
  const issue = await getIssueMinimal(issueKey)
  ensureTaskIssueType(issue, taskIssueTypeName)
  return true
}

async function assertIsBug(issueKey) {
  const {bugIssueTypeName} = getJiraConfig()
  const issue = await getIssueMinimal(issueKey)
  ensureBugIssueType(issue, bugIssueTypeName)
  return true
}

function normalizeFieldsArg(fields, required = []) {
  const list = Array.isArray(fields) ? fields.filter((f) => typeof f === 'string' && f.trim()) : []
  const out = new Set(list)
  required.forEach((f) => out.add(f))
  return Array.from(out)
}

function clampMaxResults(n, fallback = 25) {
  if (n === undefined || n === null) return fallback
  requireNumber(n, 'maxResults')
  const v = Math.floor(n)
  return Math.max(1, Math.min(100, v))
}

function buildUserJql(userJql) {
  const raw = requireString(userJql, 'jql')
  const t = raw.trim()
  if (!t) throw new Error('jql must be a non-empty string')
  return `(${t})`
}

async function createTask(args) {
  const {baseUrl, email, apiToken, defaultProjectKey, taskIssueTypeName} = getJiraConfig()

  const summary = requireString(args?.summary, 'summary')
  const description = typeof args?.description === 'string' ? args.description : undefined
  const projectKey = typeof args?.projectKey === 'string' ? args.projectKey : defaultProjectKey
  const labels = Array.isArray(args?.labels) ? args.labels.filter((s) => typeof s === 'string') : undefined
  const assigneeAccountId =
    typeof args?.assigneeAccountId === 'string' ? args.assigneeAccountId : undefined
  const priorityName = typeof args?.priorityName === 'string' ? args.priorityName : undefined

  const fields = {
    project: {key: projectKey},
    summary,
    issuetype: {name: taskIssueTypeName},
    ...(description ? {description: textToAdf(description)} : {}),
    ...(labels ? {labels} : {}),
    ...(assigneeAccountId ? {assignee: {accountId: assigneeAccountId}} : {}),
    ...(priorityName ? {priority: {name: priorityName}} : {}),
  }

  const created = await jiraRequest({
    method: 'POST',
    baseUrl,
    email,
    apiToken,
    path: '/rest/api/3/issue',
    body: {fields},
  })

  return jsonResult({ok: true, key: created?.key, id: created?.id, self: created?.self})
}

async function createBug(args) {
  const {baseUrl, email, apiToken, defaultProjectKey, bugIssueTypeName} = getJiraConfig()

  const summary = requireString(args?.summary, 'summary')
  const description = typeof args?.description === 'string' ? args.description : undefined
  const projectKey = typeof args?.projectKey === 'string' ? args.projectKey : defaultProjectKey
  const labels = Array.isArray(args?.labels) ? args.labels.filter((s) => typeof s === 'string') : undefined
  const assigneeAccountId =
    typeof args?.assigneeAccountId === 'string' ? args.assigneeAccountId : undefined
  const priorityName = typeof args?.priorityName === 'string' ? args.priorityName : undefined

  const fields = {
    project: {key: projectKey},
    summary,
    issuetype: {name: bugIssueTypeName},
    ...(description ? {description: textToAdf(description)} : {}),
    ...(labels ? {labels} : {}),
    ...(assigneeAccountId ? {assignee: {accountId: assigneeAccountId}} : {}),
    ...(priorityName ? {priority: {name: priorityName}} : {}),
  }

  const created = await jiraRequest({
    method: 'POST',
    baseUrl,
    email,
    apiToken,
    path: '/rest/api/3/issue',
    body: {fields},
  })

  return jsonResult({ok: true, key: created?.key, id: created?.id, self: created?.self})
}

async function getBug(args) {
  const {baseUrl, email, apiToken, bugIssueTypeName} = getJiraConfig()

  const issueKey = requireString(args?.issueKey, 'issueKey')
  const fields = normalizeFieldsArg(args?.fields, ['issuetype'])

  const issue = await jiraRequest({
    method: 'GET',
    baseUrl,
    email,
    apiToken,
    path: `/rest/api/3/issue/${encodeURIComponent(issueKey)}`,
    qs: {fields: fields.join(',')},
  })

  ensureBugIssueType(issue, bugIssueTypeName)

  return jsonResult({ok: true, issue})
}

async function searchBugs(args) {
  const {baseUrl, email, apiToken, bugIssueTypeName} = getJiraConfig()

  const jql = buildUserJql(args?.jql)
  const maxResults = clampMaxResults(args?.maxResults, 25)
  const fields = normalizeFieldsArg(args?.fields, ['issuetype', 'summary', 'status'])

  const result = await jiraRequest({
    method: 'POST',
    baseUrl,
    email,
    apiToken,
    path: '/rest/api/3/search/jql',
    body: {jql, maxResults, fields},
  })

  const issues = Array.isArray(result?.issues) ? result.issues : []
  const filtered = issues.filter((it) => it?.fields?.issuetype?.name === bugIssueTypeName)

  return jsonResult({
    ok: true,
    total: filtered.length,
    rawTotal: result?.total ?? issues.length,
    maxResults: result?.maxResults ?? maxResults,
    issues: filtered,
  })
}

async function updateBug(args) {
  const {baseUrl, email, apiToken} = getJiraConfig()

  const issueKey = requireString(args?.issueKey, 'issueKey')
  await assertIsBug(issueKey)

  const summary = typeof args?.summary === 'string' ? args.summary : undefined
  const description = typeof args?.description === 'string' ? args.description : undefined
  const labels = Array.isArray(args?.labels) ? args.labels.filter((s) => typeof s === 'string') : undefined
  const assigneeAccountId =
    typeof args?.assigneeAccountId === 'string' ? args.assigneeAccountId : undefined
  const priorityName = typeof args?.priorityName === 'string' ? args.priorityName : undefined

  const fields = {
    ...(summary ? {summary} : {}),
    ...(description ? {description: textToAdf(description)} : {}),
    ...(labels ? {labels} : {}),
    ...(assigneeAccountId ? {assignee: {accountId: assigneeAccountId}} : {}),
    ...(priorityName ? {priority: {name: priorityName}} : {}),
  }

  if (Object.keys(fields).length === 0) {
    throw new Error(
      'No fields to update. Provide at least one of: summary, description, labels, assigneeAccountId, priorityName.',
    )
  }

  await jiraRequest({
    method: 'PUT',
    baseUrl,
    email,
    apiToken,
    path: `/rest/api/3/issue/${encodeURIComponent(issueKey)}`,
    body: {fields},
  })

  return jsonResult({ok: true})
}

async function addBugComment(args) {
  const {baseUrl, email, apiToken} = getJiraConfig()

  const issueKey = requireString(args?.issueKey, 'issueKey')
  const bodyText = requireString(args?.body, 'body')

  await assertIsBug(issueKey)

  const created = await jiraRequest({
    method: 'POST',
    baseUrl,
    email,
    apiToken,
    path: `/rest/api/3/issue/${encodeURIComponent(issueKey)}/comment`,
    body: {body: textToAdf(bodyText)},
  })

  return jsonResult({ok: true, id: created?.id, self: created?.self})
}

async function getBugTransitions(args) {
  const {baseUrl, email, apiToken} = getJiraConfig()
  const issueKey = requireString(args?.issueKey, 'issueKey')

  await assertIsBug(issueKey)

  const result = await jiraRequest({
    method: 'GET',
    baseUrl,
    email,
    apiToken,
    path: `/rest/api/3/issue/${encodeURIComponent(issueKey)}/transitions`,
  })

  const transitions = Array.isArray(result?.transitions) ? result.transitions : []
  const normalized = transitions.map((t) => ({id: t?.id, name: t?.name}))

  return jsonResult({ok: true, transitions: normalized})
}

async function transitionBug(args) {
  const {baseUrl, email, apiToken} = getJiraConfig()

  const issueKey = requireString(args?.issueKey, 'issueKey')
  const transitionId = requireString(args?.transitionId, 'transitionId')

  await assertIsBug(issueKey)

  await jiraRequest({
    method: 'POST',
    baseUrl,
    email,
    apiToken,
    path: `/rest/api/3/issue/${encodeURIComponent(issueKey)}/transitions`,
    body: {transition: {id: transitionId}},
  })

  return jsonResult({ok: true})
}

async function getTask(args) {
  const {baseUrl, email, apiToken, taskIssueTypeName} = getJiraConfig()

  const issueKey = requireString(args?.issueKey, 'issueKey')
  const fields = normalizeFieldsArg(args?.fields, ['issuetype'])

  const issue = await jiraRequest({
    method: 'GET',
    baseUrl,
    email,
    apiToken,
    path: `/rest/api/3/issue/${encodeURIComponent(issueKey)}`,
    qs: {fields: fields.join(',')},
  })

  ensureTaskIssueType(issue, taskIssueTypeName)

  return jsonResult({ok: true, issue})
}

async function searchTasks(args) {
  const {baseUrl, email, apiToken, taskIssueTypeName} = getJiraConfig()

  const jql = buildUserJql(args?.jql)
  const maxResults = clampMaxResults(args?.maxResults, 25)
  const fields = normalizeFieldsArg(args?.fields, ['issuetype', 'summary', 'status'])

  const result = await jiraRequest({
    method: 'POST',
    baseUrl,
    email,
    apiToken,
    path: '/rest/api/3/search/jql',
    body: {jql, maxResults, fields},
  })

  const issues = Array.isArray(result?.issues) ? result.issues : []
  const filtered = issues.filter((it) => it?.fields?.issuetype?.name === taskIssueTypeName)

  return jsonResult({
    ok: true,
    total: filtered.length,
    rawTotal: result?.total ?? issues.length,
    maxResults: result?.maxResults ?? maxResults,
    issues: filtered,
  })
}

async function updateTask(args) {
  const {baseUrl, email, apiToken} = getJiraConfig()

  const issueKey = requireString(args?.issueKey, 'issueKey')
  await assertIsTask(issueKey)

  const summary = typeof args?.summary === 'string' ? args.summary : undefined
  const description = typeof args?.description === 'string' ? args.description : undefined
  const labels = Array.isArray(args?.labels) ? args.labels.filter((s) => typeof s === 'string') : undefined
  const assigneeAccountId =
    typeof args?.assigneeAccountId === 'string' ? args.assigneeAccountId : undefined
  const priorityName = typeof args?.priorityName === 'string' ? args.priorityName : undefined

  const fields = {
    ...(summary ? {summary} : {}),
    ...(description ? {description: textToAdf(description)} : {}),
    ...(labels ? {labels} : {}),
    ...(assigneeAccountId ? {assignee: {accountId: assigneeAccountId}} : {}),
    ...(priorityName ? {priority: {name: priorityName}} : {}),
  }

  if (Object.keys(fields).length === 0) {
    throw new Error('No fields to update. Provide at least one of: summary, description, labels, assigneeAccountId, priorityName.')
  }

  await jiraRequest({
    method: 'PUT',
    baseUrl,
    email,
    apiToken,
    path: `/rest/api/3/issue/${encodeURIComponent(issueKey)}`,
    body: {fields},
  })

  return jsonResult({ok: true})
}

async function addComment(args) {
  const {baseUrl, email, apiToken} = getJiraConfig()

  const issueKey = requireString(args?.issueKey, 'issueKey')
  const bodyText = requireString(args?.body, 'body')

  await assertIsTask(issueKey)

  const created = await jiraRequest({
    method: 'POST',
    baseUrl,
    email,
    apiToken,
    path: `/rest/api/3/issue/${encodeURIComponent(issueKey)}/comment`,
    body: {body: textToAdf(bodyText)},
  })

  return jsonResult({ok: true, id: created?.id, self: created?.self})
}

async function getTransitions(args) {
  const {baseUrl, email, apiToken} = getJiraConfig()
  const issueKey = requireString(args?.issueKey, 'issueKey')

  await assertIsTask(issueKey)

  const result = await jiraRequest({
    method: 'GET',
    baseUrl,
    email,
    apiToken,
    path: `/rest/api/3/issue/${encodeURIComponent(issueKey)}/transitions`,
  })

  const transitions = Array.isArray(result?.transitions) ? result.transitions : []
  const normalized = transitions.map((t) => ({id: t?.id, name: t?.name}))

  return jsonResult({ok: true, transitions: normalized})
}

async function transitionTask(args) {
  const {baseUrl, email, apiToken} = getJiraConfig()

  const issueKey = requireString(args?.issueKey, 'issueKey')
  const transitionId = requireString(args?.transitionId, 'transitionId')

  await assertIsTask(issueKey)

  await jiraRequest({
    method: 'POST',
    baseUrl,
    email,
    apiToken,
    path: `/rest/api/3/issue/${encodeURIComponent(issueKey)}/transitions`,
    body: {transition: {id: transitionId}},
  })

  return jsonResult({ok: true})
}

async function linkTasks(args) {
  const {baseUrl, email, apiToken} = getJiraConfig()

  const inwardIssueKey = requireString(args?.inwardIssueKey, 'inwardIssueKey')
  const outwardIssueKey = requireString(args?.outwardIssueKey, 'outwardIssueKey')
  const linkTypeName = typeof args?.linkTypeName === 'string' ? args.linkTypeName : 'Relates'

  await assertIsTask(inwardIssueKey)
  await assertIsTask(outwardIssueKey)

  await jiraRequest({
    method: 'POST',
    baseUrl,
    email,
    apiToken,
    path: '/rest/api/3/issueLink',
    body: {
      type: {name: linkTypeName},
      inwardIssue: {key: inwardIssueKey},
      outwardIssue: {key: outwardIssueKey},
    },
  })

  return jsonResult({ok: true})
}
