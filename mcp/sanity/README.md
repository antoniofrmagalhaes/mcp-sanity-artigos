# MCP Sanity - Studio Content

Servidor MCP do Sanity para operacoes de seed e consulta via stdio.

## Arquivos

- `mcp/sanity/index.mjs`
- `mcp/sanity/server.mjs`
- `mcp/sanity/tools.mjs`
- `mcp/sanity/seeds/articles-hybrid.json`
- `mcp/sanity/seeds/articles-featured-10.json`
- `mcp/sanity/seeds/articles-non-featured-10.json`
- `mcp/sanity/seeds/media-appearances.json`
- `mcp/sanity/examples/tool-calls.json`
- `mcp/sanity/examples/tool-results.json`

## Configuracao (Codex/MCP)

- `command`: `node`
- `args`: `[/caminho/absoluto/para/mcp/sanity/server.mjs]`
- `cwd`: raiz do repositorio

## Variaveis de ambiente

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-03-01
SANITY_API_TOKEN=
```

Notas:

- `SANITY_API_TOKEN` e obrigatorio para `sanity.media.seed` e `sanity.articles.seed`.
- `sanity.document.query` e `sanity.document.get` podem funcionar sem token se o dataset permitir leitura.
- o seed atual popula a colecao `mediaAppearance` usada pela pagina `/imprensa`.
- o seed padrao de artigos (`articles-hybrid.json`) popula a colecao `article` usada por `/artigos` e `/artigos/[slug]`.
- seeds alternativos de artigos:
  - `articles-featured-10.json`: 10 artigos marcados como destaque.
  - `articles-non-featured-10.json`: 10 artigos sem destaque.

## Tools

- `sanity.media.seed`
- `sanity.articles.seed`
- `sanity.document.query`
- `sanity.document.get`

## Contrato de retorno

Sucesso:

```json
{
  "content": [{ "type": "text", "text": "..." }]
}
```

Erro:

```json
{
  "isError": true,
  "content": [{ "type": "text", "text": "Erro: ..." }]
}
```

## Exemplos

- `mcp/sanity/examples/tool-calls.json`
- `mcp/sanity/examples/tool-results.json`
