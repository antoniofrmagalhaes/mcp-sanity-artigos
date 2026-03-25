import {callTool, tools} from '../tools.mjs'

function fail(message) {
  throw new Error(message)
}

function expect(condition, message) {
  if (!condition) fail(message)
}

function toolByName(name) {
  return tools.find((tool) => tool.name === name)
}

function getErrorText(result) {
  if (!result?.isError) return ''
  return String(result?.content?.[0]?.text || '')
}

function parseJsonResult(result) {
  const text = String(result?.content?.[0]?.text || '{}')
  return JSON.parse(text)
}

async function expectToolError({name, args, includes}) {
  const result = await callTool(name, args)
  expect(result?.isError === true, `Expected error result for ${name}`)
  const text = getErrorText(result)
  for (const expectedPart of includes) {
    expect(text.includes(expectedPart), `Expected error from ${name} to include "${expectedPart}". Got: ${text}`)
  }
}

function jsonResponse(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {'content-type': 'application/json'},
  })
}

function createMockFetch() {
  let issueNumber = 10
  const issues = new Map()

  return async function mockFetch(url, options = {}) {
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
        {name: 'risk:medium'},
      ])
    }

    if (path === '/repos/org/repo/issues' && method === 'POST') {
      const body = JSON.parse(String(options.body || '{}'))
      const created = {
        number: issueNumber++,
        title: body.title,
        body: body.body,
        state: 'open',
        state_reason: null,
        html_url: `https://github.com/org/repo/issues/${issueNumber - 1}`,
        url: `https://api.github.com/repos/org/repo/issues/${issueNumber - 1}`,
        labels: (body.labels || []).map((name) => ({name})),
        assignees: [],
      }
      issues.set(created.number, created)
      return jsonResponse(201, created)
    }

    const issueMatch = path.match(/^\/repos\/org\/repo\/issues\/(\d+)$/)
    if (issueMatch && method === 'GET') {
      const number = Number(issueMatch[1])
      const found = issues.get(number)
      if (!found) return jsonResponse(404, {message: 'Not Found'})
      return jsonResponse(200, found)
    }

    return jsonResponse(200, [])
  }
}

function validateToolRegistry() {
  const requiredIssueTools = [
    'github.issue.create',
    'github.issue.get',
    'github.issue.search',
    'github.issue.update',
    'github.issue.comment',
    'github.issue.close',
    'github.issue.reopen',
    'github.issue.listComments',
    'github.issue.listEvents',
  ]

  for (const name of requiredIssueTools) {
    expect(Boolean(toolByName(name)), `Missing tool in registry: ${name}`)
  }
}

async function validateRules() {
  const oldEnv = {
    GITHUB_TOKEN: process.env.GITHUB_TOKEN,
    GITHUB_OWNER: process.env.GITHUB_OWNER,
    GITHUB_REPO: process.env.GITHUB_REPO,
  }
  const oldFetch = globalThis.fetch

  process.env.GITHUB_TOKEN = 'test-token'
  process.env.GITHUB_OWNER = 'org'
  process.env.GITHUB_REPO = 'repo'
  globalThis.fetch = createMockFetch()

  try {
    await expectToolError({
      name: 'github.issue.create',
      args: {
        title: 'Sample issue',
        body: 'Context\n\nImpact\n\nScope in\n\nScope out\n\nAcceptance criteria\n\nValidation\n\nTraceability',
      },
      includes: ['Label policy blocked'],
    })

    const incomplete = await callTool('github.issue.create', {
      title: 'Sample issue incomplete',
      body: 'Only plain text body',
      labels: ['prio:p1'],
    })
    expect(!incomplete?.isError, 'Expected create with incomplete body to succeed as triage')
    const incompletePayload = parseJsonResult(incomplete)
    expect(incompletePayload?.compliance?.passed === false, 'Expected compliance passed=false for incomplete body')
    expect(incompletePayload?.compliance?.enforcedStatus === 'status:triage', 'Expected enforced status triage')

    const complete = await callTool('github.issue.create', {
      title: 'Sample issue complete',
      body:
        '## Context\nA\n\n## Impact\nA\n\n## Scope in\nA\n\n## Scope out\nA\n\n## Acceptance criteria\nA\n\n## Validation\nA\n\n## Traceability\nA',
      labels: ['prio:p1', 'status:triage'],
    })
    expect(!complete?.isError, 'Expected create with complete body to succeed')
    const completePayload = parseJsonResult(complete)
    expect(completePayload?.compliance?.passed === true, 'Expected compliance passed=true for complete body')
    expect(completePayload?.compliance?.enforcedStatus === 'status:ready', 'Expected enforced status ready')

    const bugWithoutMermaid = await callTool('github.issue.create', {
      title: 'BUG (api-cache): stale cache in ranking',
      body:
        '## Context\nA\n\n## Impact\nA\n\n## Scope in\nA\n\n## Scope out\nA\n\n## Bug reproduction\nA\n\n## Current behavior\nA\n\n## Expected behavior\nA\n\n## Temporary workaround\nA\n\n## Acceptance criteria\nA\n\n## Validation\nA\n\n## Traceability\nA',
      labels: ['prio:p1'],
    })
    expect(!bugWithoutMermaid?.isError, 'Expected create bug issue without mermaid to succeed')
    const bugWithoutMermaidPayload = parseJsonResult(bugWithoutMermaid)
    expect(
      bugWithoutMermaidPayload?.compliance?.enforcedStatus === 'status:ready',
      'Expected bug issue without mermaid to enforce status:ready with current policy',
    )

    await expectToolError({
      name: 'github.issue.search',
      args: {state: 'invalid-state'},
      includes: ['Invalid state. Allowed: open, closed, all'],
    })

    await expectToolError({
      name: 'github.issue.update',
      args: {number: 12, labels: 'not-an-array'},
      includes: ['labels must be an array of strings'],
    })

    process.env.GITHUB_TOKEN = ''
    await expectToolError({
      name: 'github.issue.get',
      args: {number: 1},
      includes: ['GH_PREFLIGHT_TOKEN_MISSING'],
    })
  } finally {
    process.env.GITHUB_TOKEN = oldEnv.GITHUB_TOKEN
    process.env.GITHUB_OWNER = oldEnv.GITHUB_OWNER
    process.env.GITHUB_REPO = oldEnv.GITHUB_REPO
    globalThis.fetch = oldFetch
  }
}

async function main() {
  validateToolRegistry()
  await validateRules()
  console.log('github issue contract smoke test: OK')
}

main().catch((err) => {
  console.error(`github issue contract smoke test: FAIL - ${err.message || err}`)
  process.exit(1)
})
