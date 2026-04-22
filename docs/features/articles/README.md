# Articles Feature

Documento de referência rápida da feature de artigos.

## Objetivo

Entregar acervo editorial com descoberta rápida (busca + paginação), destaque de conteúdo e leitura detalhada por artigo.

## Rotas

- listagem: `/artigos`
- detalhe: `/artigos/[slug]`
- API de listagem: `/api/articles`

## Contrato Atual de Autoria

- `author`: objeto único com `name` e `description`
- `coAuthors`: array com objetos `{ name, description }`
- regra de exibição: `author` aparece primeiro; `coAuthors` abaixo, mantendo o mesmo espaçamento entre blocos de autoria

## Regra de CID

- `cid` segue o formato `cidv1-<hash-hex>`
- o `cid` é gerado automaticamente na criação do documento `article` via schema do Sanity
- o preenchimento manual de `cid` não é responsabilidade do cliente/editor

## Fonte de Dados

- CMS: Sanity (`article`)
- projeções e filtros: [`sanity/lib/queries.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/sanity/lib/queries.ts)
- schema: [`sanity/schemaTypes/articleType.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/sanity/schemaTypes/articleType.ts)
- seed híbrido: [`mcp/sanity/seeds/articles-hybrid.json`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/mcp/sanity/seeds/articles-hybrid.json)
- seed 10 destaques: [`mcp/sanity/seeds/articles-featured-10.json`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/mcp/sanity/seeds/articles-featured-10.json)
- seed 10 não destaques: [`mcp/sanity/seeds/articles-non-featured-10.json`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/mcp/sanity/seeds/articles-non-featured-10.json)

## Camadas Principais

- página de listagem: [`app/artigos/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/page.tsx)
- client da listagem: [`src/components/articles-index-client.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/articles-index-client.tsx)
- página de detalhe: [`app/artigos/[slug]/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/%5Bslug%5D/page.tsx)
- endpoint: [`app/api/articles/route.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/api/articles/route.ts)

## Documento Detalhado

- fluxo funcional completo: [`FUNCTIONALITY.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/features/articles/FUNCTIONALITY.md)
