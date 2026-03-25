# Template - Servidor MCP

Copie esta pasta para `mcp/<mcp-name>/` e adapte:

- `index.mjs` (entrypoint stdio)
- `tools.mjs` (tools e handlers)
- `README.md` (documentacao humana)
- `examples/` (chamadas e retornos)

Checklist minimo:

- `inputSchema` com `additionalProperties: false`
- erros retornados no formato `{isError:true, content:[...]}`
- setup e env vars documentados
- exemplos com pelo menos 1 caso OK e 1 caso de erro
