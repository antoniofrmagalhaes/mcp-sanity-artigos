# AGENTS.md

## Missao

Este repositorio contem apenas o MCP Sanity usado para publicar artigos no Sanity via stdio.

O agente deve atuar somente no fluxo de publicacao de artigos. Nao implemente site, UI, rotas, GitHub, Jira, Confluence ou qualquer automacao fora de `mcp/`.

## Escopo Permitido

- Receber um documento Word (`.docx`) com o conteudo do artigo.
- Extrair e estruturar o artigo em JSON compativel com `sanity.articles.seed`.
- Validar campos obrigatorios antes de publicar.
- Publicar no Sanity por stdio usando o MCP local `mcp/sanity/server.mjs`.
- Usar token apenas via variaveis de ambiente ou arquivo `.env` local.
- Consultar documentos publicados quando necessario para conferir resultado.

## Variaveis Necessarias

Configure no ambiente ou em `mcp/.env`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-03-01
SANITY_API_TOKEN=
```

## Fluxo Obrigatorio Para Artigos

1. Ler o documento Word fornecido pelo piloto.
2. Converter o conteudo para o formato esperado pelo seed de artigos.
3. Salvar o JSON temporario dentro de `mcp/sanity/seeds/`.
4. Chamar a tool `sanity.articles.seed` com `seedFile` apontando para esse JSON.
5. Conferir a publicacao com `sanity.document.query` ou `sanity.document.get`.
6. Informar somente o resultado operacional da publicacao.

## Regras De Publicacao

- Nunca publicar sem `SANITY_API_TOKEN`.
- Nunca expor token em logs, respostas ou arquivos versionados.
- Nao usar `build`.
- Nao criar integracoes com GitHub, Jira ou Confluence.
- Nao alterar arquivos fora de `mcp/` e `AGENTS.md`.
- Se o Word estiver ambiguo ou incompleto, pedir os campos faltantes antes de publicar.
- Se houver imagem de capa, usar caminho local referenciado no JSON e habilitar upload de imagens.

## Campos Minimos Do Artigo

O JSON deve conter uma lista de artigos. Cada item precisa incluir:

- `slug`
- `title`
- `taxonomy.primaryTopic`
- `publication.publishedAt`
- `seo.excerpt`
- `author.name`
- `author.description`
- `frontMatter.abstract`
- `frontMatter.titleNote`
- `frontMatter.lead`
- `sections`

Use os arquivos em `mcp/sanity/seeds/` como exemplos de shape.
