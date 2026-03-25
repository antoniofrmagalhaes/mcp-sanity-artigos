export function requireString(value, field) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`Invalid input: ${field} must be a non-empty string`)
  }
  return value
}

export function optionalNumber(value) {
  if (value === undefined || value === null) return undefined
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined
  return value
}

export function requireNumber(value, field) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`Invalid input: ${field} must be a number`)
  }
  return value
}

export function assertAllowedUrl(
  rawUrl,
  {allowedHosts, allowedProtocols = ['https:', 'http:']} = {},
) {
  let parsed
  try {
    parsed = new URL(rawUrl)
  } catch {
    throw new Error('Invalid url')
  }

  if (Array.isArray(allowedProtocols) && !allowedProtocols.includes(parsed.protocol)) {
    throw new Error('Invalid protocol')
  }

  if (allowedHosts instanceof Set && !allowedHosts.has(parsed.host)) {
    throw new Error(`Blocked host. Allowed: ${Array.from(allowedHosts).sort().join(', ')}`)
  }

  if (Array.isArray(allowedHosts) && !allowedHosts.includes(parsed.host)) {
    throw new Error(`Blocked host. Allowed: ${Array.from(allowedHosts).sort().join(', ')}`)
  }

  return parsed.toString()
}

