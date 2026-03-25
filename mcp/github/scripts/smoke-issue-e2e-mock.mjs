import {callTool} from '../tools.mjs'

function fail(message) {
  throw new Error(message)
}

function expect(condition, message) {
  if (!condition) fail(message)
}

function text(result) {
  return String(result?.content?.[0]?.text || '')
}

function parse(result) {
  return JSON.parse(text(result) || '{}')
}

function jsonResponse(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {'content-type': 'application/json'},
  })
}

function createMockFetch() {
  let issueSeq = 20
  let commentSeq = 500
  const issues = new Map()
  const comments = new Map()
  let forcedIssueGetStatus = null

  const fetchImpl = async (url, options = {}) => {
    const method = String(options.method || 'GET').toUpperCase()
    const u = new URL(url)
    const path = u.pathname

    if (path === '/repos/org/repo' && method === 'GET') {
      return jsonResponse(200, {id: 1, full_name: 'org/repo'})
    }

    if (path === '/repos/org/repo/labels' && method === 'GET') {
      return jsonResponse(200, [
        {name: 'prio:p0'},
        {name: 'prio:p1'},
        {name: 'prio:p2'},
        {name: 'prio:p3'},
        {name: 'status:triage'},
        {name: 'status:ready'},
        {name: 'risk:low'},
        {name: 'risk:medium'},
        {name: 'risk:high'},
      ])
    }

    if (path === '/repos/org/repo/issues' && method === 'POST') {
      const body = JSON.parse(String(options.body || '{}'))
      const created = {
        number: issueSeq++,
        title: body.title,
        body: body.body,
        state: 'open',
        state_reason: null,
        html_url: `https://github.com/org/repo/issues/${issueSeq - 1}`,
        url: `https://api.github.com/repos/org/repo/issues/${issueSeq - 1}`,
        labels: (body.labels || []).map((name) => ({name})),
        assignees: (body.assignees || []).map((login) => ({login})),
      }
      issues.set(created.number, created)
      comments.set(created.number, [])
      return jsonResponse(201, created)
    }

    if (path === '/repos/org/repo/issues' && method === 'GET') {
      return jsonResponse(200, [...issues.values()])
    }

    const issueMatch = path.match(/^\/repos\/org\/repo\/issues\/(\d+)$/)
    if (issueMatch && method === 'GET') {
      const number = Number(issueMatch[1])
      if (number === 999 && forcedIssueGetStatus) {
        return jsonResponse(forcedIssueGetStatus, {message: `forced-${forcedIssueGetStatus}`})
      }
      const found = issues.get(number)
      if (!found) return jsonResponse(404, {message: 'Not Found'})
      return jsonResponse(200, found)
    }

    if (issueMatch && method === 'PATCH') {
      const number = Number(issueMatch[1])
      const found = issues.get(number)
      if (!found) return jsonResponse(404, {message: 'Not Found'})
      const patch = JSON.parse(String(options.body || '{}'))
      const next = {
        ...found,
        ...('title' in patch ? {title: patch.title} : {}),
        ...('body' in patch ? {body: patch.body} : {}),
        ...('state' in patch ? {state: patch.state} : {}),
        ...('state_reason' in patch ? {state_reason: patch.state_reason} : {}),
        ...('labels' in patch ? {labels: (patch.labels || []).map((name) => ({name}))} : {}),
        ...('assignees' in patch
          ? {assignees: (patch.assignees || []).map((login) => ({login}))}
          : {}),
      }
      issues.set(number, next)
      return jsonResponse(200, next)
    }

    const commentMatch = path.match(/^\/repos\/org\/repo\/issues\/(\d+)\/comments$/)
    if (commentMatch && method === 'POST') {
      const number = Number(commentMatch[1])
      const payload = JSON.parse(String(options.body || '{}'))
      const item = {
        id: commentSeq++,
        body: String(payload.body || ''),
        user: {login: 'bot'},
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        html_url: `https://github.com/org/repo/issues/${number}#issuecomment-${commentSeq - 1}`,
        url: `https://api.github.com/repos/org/repo/issues/comments/${commentSeq - 1}`,
      }
      const list = comments.get(number) || []
      list.push(item)
      comments.set(number, list)
      return jsonResponse(201, item)
    }

    if (commentMatch && method === 'GET') {
      const number = Number(commentMatch[1])
      return jsonResponse(200, comments.get(number) || [])
    }

    const eventsMatch = path.match(/^\/repos\/org\/repo\/issues\/(\d+)\/events$/)
    if (eventsMatch && method === 'GET') {
      return jsonResponse(200, [])
    }

    if (path === '/search/issues' && method === 'GET') {
      return jsonResponse(200, {total_count: 0, items: []})
    }

    return jsonResponse(500, {message: `Unhandled route ${method} ${path}`})
  }

  return {
    fetchImpl,
    setForcedIssueGetStatus(status) {
      forcedIssueGetStatus = status
    },
  }
}

async function main() {
  const oldEnv = {
    GITHUB_TOKEN: process.env.GITHUB_TOKEN,
    GITHUB_OWNER: process.env.GITHUB_OWNER,
    GITHUB_REPO: process.env.GITHUB_REPO,
  }
  const oldFetch = globalThis.fetch

  process.env.GITHUB_TOKEN = 'test-token'
  process.env.GITHUB_OWNER = 'org'
  process.env.GITHUB_REPO = 'repo'

  const mock = createMockFetch()
  globalThis.fetch = mock.fetchImpl

  try {
    const created = await callTool('github.issue.create', {
      title: 'BUG (api-cache): stale flag value after deploy',
      body:
        '## Context\nA\n\n## Impact\nA\n\n## Scope in\nA\n\n## Scope out\nA\n\n## Bug reproduction\nA\n\n## Current behavior\nA\n\n## Expected behavior\nA\n\n## Temporary workaround\nA\n\n## End-to-end flow (Mermaid)\n```mermaid\nflowchart LR\n  A[\"Flow start\"] --> B[\"Step - break\"]\n```\n\n## Acceptance criteria\nA\n\n## Validation\nA\n\n## Traceability\nA',
      labels: ['prio:p1', 'risk:medium'],
    })
    expect(!created?.isError, `create failed: ${text(created)}`)
    const createdPayload = parse(created)
    const issueNumber = createdPayload?.issue?.number
    expect(Number.isInteger(issueNumber), 'create should return issue number')
    expect(createdPayload?.compliance?.enforcedStatus === 'status:ready', 'create should enforce status:ready')

    const commented = await callTool('github.issue.comment', {
      number: issueNumber,
      body: 'E2E mock comment',
    })
    expect(!commented?.isError, `comment failed: ${text(commented)}`)

    const updated = await callTool('github.issue.update', {
      number: issueNumber,
      body: 'short body without template',
      labels: ['prio:p1', 'risk:medium', 'status:ready'],
    })
    expect(!updated?.isError, `update failed: ${text(updated)}`)
    const updatedPayload = parse(updated)
    expect(updatedPayload?.compliance?.enforcedStatus === 'status:triage', 'update should enforce status:triage')

    const closed = await callTool('github.issue.close', {
      number: issueNumber,
      stateReason: 'completed',
      comment: 'closing in e2e mock',
    })
    expect(!closed?.isError, `close failed: ${text(closed)}`)

    const reopened = await callTool('github.issue.reopen', {
      number: issueNumber,
      comment: 'reopening in e2e mock',
    })
    expect(!reopened?.isError, `reopen failed: ${text(reopened)}`)

    for (const status of [401, 403, 422, 500]) {
      mock.setForcedIssueGetStatus(status)
      const result = await callTool('github.issue.get', {number: 999})
      expect(result?.isError === true, `expected error for status ${status}`)
      const errText = text(result)
      expect(
        errText.includes(`GH_API_HTTP_${status}`),
        `expected deterministic HTTP code for ${status}, got: ${errText}`,
      )
    }

    globalThis.fetch = async () => {
      throw new Error('simulated-network-down')
    }
    const networkDown = await callTool('github.issue.get', {number: 1})
    expect(networkDown?.isError === true, 'expected network error in fetch down scenario')
    expect(text(networkDown).includes('GH_API_FETCH_FAILED'), 'expected deterministic fetch failure code')

    console.log('github issue e2e mock smoke test: OK')
  } finally {
    process.env.GITHUB_TOKEN = oldEnv.GITHUB_TOKEN
    process.env.GITHUB_OWNER = oldEnv.GITHUB_OWNER
    process.env.GITHUB_REPO = oldEnv.GITHUB_REPO
    globalThis.fetch = oldFetch
  }
}

main().catch((err) => {
  console.error(`github issue e2e mock smoke test: FAIL - ${err.message || err}`)
  process.exit(1)
})
