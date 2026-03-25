import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

function isDir(p) {
  try {
    return fs.statSync(p).isDirectory()
  } catch {
    return false
  }
}

function exists(p) {
  try {
    fs.accessSync(p)
    return true
  } catch {
    return false
  }
}

function listChildren(dir) {
  try {
    return fs.readdirSync(dir, {withFileTypes: true})
  } catch {
    return []
  }
}

const thisFile = fileURLToPath(import.meta.url)
const MCP_ROOT = path.resolve(path.dirname(thisFile), '..')

const mcpNames = listChildren(MCP_ROOT)
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .filter((name) => !name.startsWith('_'))
  .filter((name) => !name.startsWith('.'))
  .filter((name) => name !== 'node_modules')

const servers = mcpNames.map((mcpName) => {
  const baseDir = path.join(MCP_ROOT, mcpName)
  return {
    mcpName,
    dir: path.relative(process.cwd(), baseDir),
    checks: {
      hasIndex: exists(path.join(baseDir, 'index.mjs')),
      hasTools: exists(path.join(baseDir, 'tools.mjs')),
      hasReadme: exists(path.join(baseDir, 'README.md')),
      hasExamples: isDir(path.join(baseDir, 'examples')),
    },
  }
})

const invalid = servers.filter((s) => !s.checks.hasIndex || !s.checks.hasTools || !s.checks.hasReadme)

console.log(
  JSON.stringify(
    {
      ok: invalid.length === 0,
      serverCount: servers.length,
      invalidCount: invalid.length,
      invalid,
      servers,
    },
    null,
    2,
  ),
)

if (invalid.length > 0) {
  process.exitCode = 1
}
