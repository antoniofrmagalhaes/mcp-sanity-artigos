import {Server} from '@modelcontextprotocol/sdk/server/index.js'
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js'
import {CallToolRequestSchema, ListToolsRequestSchema} from '@modelcontextprotocol/sdk/types.js'

import {errorResult} from '../_shared/result.mjs'
import {serverInfo, tools, callTool} from './tools.mjs'

const server = new Server(serverInfo, {capabilities: {tools: {}}})

server.setRequestHandler(ListToolsRequestSchema, async () => ({tools}))

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    const {name, arguments: args} = request.params
    return await callTool(name, args)
  } catch (err) {
    return errorResult(err)
  }
})

await server.connect(new StdioServerTransport())

