import {textResult} from '../_shared/result.mjs'

export const serverInfo = {name: 'template-mcp', version: '0.1.0'}

export const tools = [
  {
    name: 'template_ping',
    description: 'Exemplo de ferramenta: responde com pong.',
    inputSchema: {type: 'object', additionalProperties: false, properties: {}},
  },
]

export async function callTool(name, _args) {
  if (name === 'template_ping') return textResult('pong')
  throw new Error(`Unknown tool: ${name}`)
}

