import fs from 'node:fs'
import path from 'node:path'

export function findRepoRoot(startDir, maxHops = 10) {
  let current = startDir
  for (let i = 0; i <= maxHops; i += 1) {
    if (
      fs.existsSync(path.join(current, 'package.json')) ||
      fs.existsSync(path.join(current, '.git'))
    ) {
      return current
    }
    const parent = path.dirname(current)
    if (parent === current) break
    current = parent
  }
  return undefined
}

export function parseDotEnv(content) {
  const out = {}
  const lines = String(content ?? '').split('\n')

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const eq = line.indexOf('=')
    if (eq <= 0) continue

    const key = line.slice(0, eq).trim()
    let value = line.slice(eq + 1).trim()

    const hash = value.indexOf(' #')
    if (hash !== -1) value = value.slice(0, hash).trim()

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    if (key) out[key] = value
  }

  return out
}

export function readDotEnvFromDir(dir) {
  const candidates = ['.env.local', '.env']
  const out = {}

  for (const file of candidates) {
    const fullPath = path.join(dir, file)
    if (!fs.existsSync(fullPath)) continue
    try {
      const content = fs.readFileSync(fullPath, 'utf8')
      Object.assign(out, parseDotEnv(content))
    } catch {
      // ignore
    }
  }

  return out
}

export function readDotEnvUpwards(startDir, maxHops = 6) {
  const out = {}
  let current = startDir

  for (let i = 0; i <= maxHops; i += 1) {
    Object.assign(out, readDotEnvFromDir(current))
    const parent = path.dirname(current)
    if (parent === current) break
    current = parent
  }

  return out
}

export function readDotEnv({repoRoot, cwd = process.cwd()} = {}) {
  const merged = {}
  if (repoRoot) Object.assign(merged, readDotEnvFromDir(repoRoot))
  Object.assign(merged, readDotEnvUpwards(cwd, 6))
  return merged
}

export function readEnv(key, dotenv = undefined) {
  const v = process.env?.[key] ?? dotenv?.[key]
  if (typeof v !== 'string') return undefined
  const trimmed = v.trim()
  if (trimmed === '') return undefined
  return trimmed.replace(/^"(.*)"$/, '$1')
}

