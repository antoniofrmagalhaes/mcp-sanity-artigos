import process from 'node:process'

import {JSONRPCMessageSchema} from '@modelcontextprotocol/sdk/types.js'

function parseJsonRpc(jsonText) {
  return JSONRPCMessageSchema.parse(JSON.parse(jsonText))
}

export class CompatStdioServerTransport {
  constructor(stdin = process.stdin, stdout = process.stdout) {
    this.stdin = stdin
    this.stdout = stdout
    this.buffer = Buffer.alloc(0)
    this.started = false
    this.mode = null // 'content-length' | 'newline'

    this._onData = (chunk) => {
      this.buffer = Buffer.concat([this.buffer, chunk])
      this._drain()
    }
    this._onError = (error) => {
      this.onerror?.(error)
    }
  }

  async start() {
    if (this.started) {
      throw new Error('CompatStdioServerTransport already started')
    }
    this.started = true
    this.stdin.on('data', this._onData)
    this.stdin.on('error', this._onError)
    this.stdin.resume()
  }

  async close() {
    this.stdin.off('data', this._onData)
    this.stdin.off('error', this._onError)
    this.stdin.pause()
    this.buffer = Buffer.alloc(0)
    this.onclose?.()
  }

  send(message) {
    const json = JSON.stringify(message)
    const payload =
      this.mode === 'newline'
        ? `${json}\n`
        : `Content-Length: ${Buffer.byteLength(json, 'utf8')}\r\n\r\n${json}`
    return new Promise((resolve) => {
      if (this.stdout.write(payload)) {
        resolve()
      } else {
        this.stdout.once('drain', resolve)
      }
    })
  }

  _drain() {
    while (true) {
      const msg = this._readMessage()
      if (msg === null) break
      this.onmessage?.(msg)
    }
  }

  _readMessage() {
    if (this.buffer.length === 0) return null

    while (this.buffer.length > 0 && (this.buffer[0] === 0x0a || this.buffer[0] === 0x0d)) {
      this.buffer = this.buffer.subarray(1)
    }
    if (this.buffer.length === 0) return null

    const firstNewline = this.buffer.indexOf('\n')
    if (firstNewline === -1) return null

    const firstLine = this.buffer.toString('utf8', 0, firstNewline).replace(/\r$/, '')
    if (/^content-length\s*:/i.test(firstLine) || this.mode === 'content-length') {
      this.mode = 'content-length'
      return this._readContentLengthFrame()
    }

    this.mode = this.mode ?? 'newline'
    return this._readNewlineFrame()
  }

  _readContentLengthFrame() {
    const sep = this.buffer.indexOf('\r\n\r\n')
    const altSep = this.buffer.indexOf('\n\n')
    let headerEnd = sep
    let headerSize = 4
    if (headerEnd === -1 && altSep !== -1) {
      headerEnd = altSep
      headerSize = 2
    }
    if (headerEnd === -1) return null

    const headerText = this.buffer.toString('utf8', 0, headerEnd)
    const match = /Content-Length:\s*(\d+)/i.exec(headerText)
    if (!match) {
      throw new Error('Invalid MCP frame: missing Content-Length')
    }

    const bodyLength = Number(match[1])
    const bodyStart = headerEnd + headerSize
    const bodyEnd = bodyStart + bodyLength
    if (this.buffer.length < bodyEnd) return null

    const jsonText = this.buffer.toString('utf8', bodyStart, bodyEnd)
    this.buffer = this.buffer.subarray(bodyEnd)
    return parseJsonRpc(jsonText)
  }

  _readNewlineFrame() {
    while (true) {
      const index = this.buffer.indexOf('\n')
      if (index === -1) return null
      const line = this.buffer.toString('utf8', 0, index).replace(/\r$/, '')
      this.buffer = this.buffer.subarray(index + 1)
      if (!line.trim()) continue
      return parseJsonRpc(line)
    }
  }
}

