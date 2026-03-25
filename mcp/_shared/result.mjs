export function textResult(text) {
  return {content: [{type: 'text', text: String(text ?? '')}]}
}

export function jsonResult(value) {
  return textResult(JSON.stringify(value, null, 2))
}

export function errorResult(error, {prefix = 'Erro', includeStack = false} = {}) {
  const err = error instanceof Error ? error : new Error(String(error ?? 'Unknown error'))
  const lines = [`${prefix}: ${err.message || 'Unknown error'}`]

  if (includeStack && typeof err.stack === 'string') {
    lines.push('', err.stack)
  }

  return {isError: true, content: [{type: 'text', text: lines.join('\n')}]}
}

