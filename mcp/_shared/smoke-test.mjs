import path from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'

import {findRepoRoot, readDotEnv, readEnv} from './dotenv.mjs'

function toBool(value) {
  return Boolean(value && String(value).trim())
}

function hasEnv(dotenv, key) {
  return toBool(readEnv(key, dotenv))
}

function makeCheck(name, ok, detail) {
  return {name, ok, detail}
}

function isCallToolResult(value) {
  return Boolean(
    value &&
      typeof value === 'object' &&
      Array.isArray(value.content) &&
      value.content.length > 0 &&
      value.content[0] &&
      value.content[0].type === 'text' &&
      typeof value.content[0].text === 'string',
  )
}

function validateToolsShape(tools, namespace) {
  if (!Array.isArray(tools) || tools.length === 0) {
    return makeCheck(`${namespace}.tools.shape`, false, 'tools must be a non-empty array')
  }

  for (const tool of tools) {
    if (!tool || typeof tool !== 'object') {
      return makeCheck(`${namespace}.tools.shape`, false, 'tool entry must be an object')
    }
    if (typeof tool.name !== 'string' || !tool.name.trim()) {
      return makeCheck(`${namespace}.tools.shape`, false, 'tool.name must be a non-empty string')
    }
    if (typeof tool.description !== 'string' || !tool.description.trim()) {
      return makeCheck(
        `${namespace}.tools.shape`,
        false,
        `tool.description missing for "${tool.name}"`,
      )
    }
    if (!tool.inputSchema || typeof tool.inputSchema !== 'object') {
      return makeCheck(
        `${namespace}.tools.shape`,
        false,
        `tool.inputSchema missing for "${tool.name}"`,
      )
    }
    if (tool.inputSchema.additionalProperties !== false) {
      return makeCheck(
        `${namespace}.tools.shape`,
        false,
        `tool.inputSchema.additionalProperties must be false for "${tool.name}"`,
      )
    }
  }

  return makeCheck(`${namespace}.tools.shape`, true, `validated ${tools.length} tools`)
}

async function main() {
  const moduleDir = path.dirname(fileURLToPath(import.meta.url))
  const workspaceRoot = findRepoRoot(moduleDir) || path.resolve(moduleDir, '..', '..', '..')
  const mcpRoot = path.resolve(moduleDir, '..')
  const dotenv = readDotEnv({repoRoot: workspaceRoot, cwd: workspaceRoot})

  const confluenceModule = await import(pathToFileURL(path.join(mcpRoot, 'confluence/tools.mjs')).href)
  const jiraModule = await import(pathToFileURL(path.join(mcpRoot, 'jira/tools.mjs')).href)
  const githubModule = await import(pathToFileURL(path.join(mcpRoot, 'github/tools.mjs')).href)

  const checks = []

  checks.push(
    makeCheck(
      'env.confluence.required',
      hasEnv(dotenv, 'CONFLUENCE_BASE_URL') &&
        hasEnv(dotenv, 'CONFLUENCE_EMAIL') &&
        hasEnv(dotenv, 'CONFLUENCE_API_TOKEN'),
      'required: CONFLUENCE_BASE_URL, CONFLUENCE_EMAIL, CONFLUENCE_API_TOKEN',
    ),
  )
  checks.push(
    makeCheck(
      'env.confluence.space',
      true,
      'optional: CONFLUENCE_DEFAULT_SPACE_KEY (can be passed as tool argument)',
    ),
  )

  checks.push(
    makeCheck(
      'env.jira.required',
      hasEnv(dotenv, 'JIRA_BASE_URL') &&
        hasEnv(dotenv, 'JIRA_EMAIL') &&
        hasEnv(dotenv, 'JIRA_API_TOKEN') &&
        hasEnv(dotenv, 'JIRA_DEFAULT_PROJECT_KEY'),
      'required: JIRA_BASE_URL, JIRA_EMAIL, JIRA_API_TOKEN, JIRA_DEFAULT_PROJECT_KEY',
    ),
  )
  checks.push(
    makeCheck(
      'env.jira.issuetype',
      true,
      'optional: JIRA_TASK_ISSUETYPE_NAME, JIRA_BUG_ISSUETYPE_NAME (defaults: Task/Bug)',
    ),
  )

  checks.push(
    makeCheck(
      'env.github.required',
      hasEnv(dotenv, 'GITHUB_TOKEN'),
      'required for PR/token push: GITHUB_TOKEN',
    ),
  )

  checks.push(validateToolsShape(confluenceModule.tools, 'confluence'))
  checks.push(validateToolsShape(jiraModule.tools, 'jira'))
  checks.push(validateToolsShape(githubModule.tools, 'github'))

  const confluenceCall = await confluenceModule.callTool('confluence.page.search', {})
  checks.push(
    makeCheck(
      'confluence.callTool.contract',
      isCallToolResult(confluenceCall),
      'callTool should always return CallToolResult shape',
    ),
  )

  const jiraCall = await jiraModule.callTool('jira.task.search', {})
  checks.push(
    makeCheck(
      'jira.callTool.contract',
      isCallToolResult(jiraCall),
      'callTool should always return CallToolResult shape',
    ),
  )

  const githubCall = await githubModule.callTool('github.pr.create', {})
  checks.push(
    makeCheck(
      'github.callTool.contract',
      isCallToolResult(githubCall),
      'callTool should return CallToolResult shape on validation error',
    ),
  )

  const failed = checks.filter((c) => !c.ok)
  const summary = {
    ok: failed.length === 0,
    totalChecks: checks.length,
    failedChecks: failed.length,
    checks,
  }

  console.log(JSON.stringify(summary, null, 2))

  if (failed.length > 0) {
    process.exitCode = 1
  }
}

await main()
