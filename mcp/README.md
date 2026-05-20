# MCP Sanity

Este diretorio contem somente o servidor MCP Sanity usado para publicar artigos no Sanity via stdio.

## Estrutura

```text
mcp/
  _shared/
  sanity/
  package.json
  package-lock.json
  README.md
```

## Configuracao MCP

- `command`: `node`
- `args`: `[/caminho/absoluto/para/mcp/sanity/server.mjs]`
- `cwd`: raiz deste repositorio

## Variaveis De Ambiente

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-03-01
SANITY_API_TOKEN=
```

## Tools

- `sanity.articles.seed`
- `sanity.articles.delete`
- `sanity.document.query`
- `sanity.document.get`

## Publicacao De Artigos

O agente recebe um documento Word, transforma o conteudo em um JSON compativel com os exemplos em `mcp/sanity/seeds/` e chama `sanity.articles.seed` informando o caminho relativo em `seedFile`.

O token deve vir de variavel de ambiente ou de `mcp/.env`. Nao grave tokens em arquivos versionados.
