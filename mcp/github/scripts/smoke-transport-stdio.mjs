import {spawn} from 'node:child_process'

function fail(message) {
  throw new Error(message)
}

async function main() {
  const child = spawn('node', ['/home/antonio/dev/projetos/aida/mcp/github/server.mjs'], {
    cwd: '/home/antonio/dev/projetos/aida',
    stdio: ['pipe', 'pipe', 'inherit'],
  })

  let buffer = ''

  const readOneLine = () =>
    new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('timeout waiting newline-delimited MCP response')), 5000)
      const onData = (chunk) => {
        buffer += String(chunk)
        const idx = buffer.indexOf('\n')
        if (idx === -1) return
        clearTimeout(timeout)
        child.stdout.off('data', onData)
        const line = buffer.slice(0, idx).trim()
        buffer = buffer.slice(idx + 1)
        resolve(line)
      }
      child.stdout.on('data', onData)
    })

  try {
    const init = {
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: {
        protocolVersion: '2024-11-05',
        capabilities: {},
        clientInfo: {name: 'transport-smoke', version: '0.0.1'},
      },
    }

    child.stdin.write(`${JSON.stringify(init)}\n`)
    const initLine = await readOneLine()
    const initRes = JSON.parse(initLine)
    if (!initRes?.result?.serverInfo?.name) {
      fail('initialize response missing serverInfo')
    }

    const listTools = {jsonrpc: '2.0', id: 2, method: 'tools/list', params: {}}
    child.stdin.write(`${JSON.stringify(listTools)}\n`)
    const listLine = await readOneLine()
    const listRes = JSON.parse(listLine)
    if (!Array.isArray(listRes?.result?.tools) || listRes.result.tools.length === 0) {
      fail('tools/list response missing tools')
    }

    console.log('github stdio transport smoke test: OK')
  } finally {
    child.kill('SIGTERM')
  }
}

main().catch((err) => {
  console.error(`github stdio transport smoke test: FAIL - ${err.message || err}`)
  process.exit(1)
})
