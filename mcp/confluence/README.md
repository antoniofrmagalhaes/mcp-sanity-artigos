# MCP Confluence - Paginas

Servidor MCP do Confluence para operacoes de paginas via stdio.

## Arquivos

- `mcp/confluence/index.mjs`
- `mcp/confluence/server.mjs`
- `mcp/confluence/tools.mjs`
- `mcp/confluence/examples/tool-calls.json`
- `mcp/confluence/examples/tool-results.json`

## Configuracao (Codex/MCP)

- `command`: `node`
- `args`: `[/caminho/absoluto/para/mcp/confluence/server.mjs]`
- `cwd`: raiz do repositorio

## Variaveis de ambiente

```env
CONFLUENCE_BASE_URL="https://seu-dominio.atlassian.net"
CONFLUENCE_AUTH_MODE="cloud"
CONFLUENCE_EMAIL="EMAIL_DA_CONTA_ATLASSIAN"
CONFLUENCE_API_TOKEN="API_TOKEN_GERADO"
CONFLUENCE_DEFAULT_SPACE_KEY="KAN"
```

Notas:

- `CONFLUENCE_AUTH_MODE` suporta somente `cloud`.
- base URL deve apontar para a instancia Atlassian (sem endpoint final).
- retorno de erro segue o padrao MCP com `isError: true`.

## Tools

- `confluence.page.create`
- `confluence.page.get`
- `confluence.page.search`
- `confluence.page.update`
- `confluence.page.addComment`

## Contrato de retorno

Sucesso:

```json
{
  "content": [{"type": "text", "text": "..."}]
}
```

Erro:

```json
{
  "isError": true,
  "content": [{"type": "text", "text": "Erro: ..."}]
}
```

## Exemplos

- `mcp/confluence/examples/tool-calls.json`
- `mcp/confluence/examples/tool-results.json`
