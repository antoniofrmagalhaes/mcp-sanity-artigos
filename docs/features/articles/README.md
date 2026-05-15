# Articles Feature

Documento de referência rápida da feature de artigos.

## Objetivo

Entregar acervo editorial com descoberta rápida (busca + paginação incremental), destaque de conteúdo e leitura detalhada por artigo.

## Rotas

- listagem: `/artigos`
- detalhe: `/artigos/[slug]`
- API de listagem: `/api/articles`

## Contratos de Listagem (`/api/articles`)

- método: `GET`
- query params:
  - `page` (default: `1`)
  - `pageSize` (default: `6`, máximo: `24`)
  - `query` (opcional; busca textual)
- resposta:
  - `featuredArticles`: até `7` artigos marcados com `seo.featured == true`
  - `items`: artigos paginados excluindo os IDs já usados em `featuredArticles`
  - `total`: soma de `featuredArticles.length` com o total da lista não-destaque
  - `hasMore`: considera apenas a paginação da lista não-destaque
- fallback de erro:
  - `503` quando Sanity não está configurado
  - `500` quando a consulta falha

## Regra Atual de Busca

- a busca normaliza para minúsculas e usa padrão com wildcard entre termos (`*termo1*termo2*`).
- campos considerados:
  - título
  - excerpt SEO
  - tópicos (primário/secundários)
  - conteúdo de seções
  - notas de rodapé
  - autor principal e coautores
  - título de publicação / fonte

## Contrato Atual de Autoria

- `author`: objeto único com `name` e `description`
- `coAuthors`: array com objetos `{ name, description }`
- regra de exibição na página de detalhe: `author` aparece primeiro; `coAuthors` abaixo, mantendo o mesmo espaçamento entre blocos de autoria

## Regra de CID

- `cid` segue o formato `cidv1-<hash-hex>`
- o `cid` é gerado automaticamente na criação do documento `article` via schema do Sanity
- o preenchimento manual de `cid` não é responsabilidade do cliente/editor

## Comportamento Atual da UI de Listagem

- com busca vazia:
  - renderiza bloco de destaque em carrossel (`Swiper`) quando houver `featuredArticles`
  - permite alternar entre visualização em `cards` e `lista`
- com busca preenchida:
  - oculta o bloco de destaque
  - renderiza apenas lista de resultados
- paginação incremental via botão `Mostrar mais`
- estado final:
  - `Fim dos artigos` (sem busca)
  - `Fim dos resultados` (com busca)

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

## Contrato Mínimo de Normalização (runtime)

- um artigo só entra na listagem/detalhe quando possui:
  - `_id`, `slug`, `title`, `excerpt`, `publishedAt`
  - pelo menos um tópico válido
  - `author.name` e `author.description`
- na página de detalhe, além da regra acima, também são obrigatórios:
  - `frontMatter`
  - `sections` (array)
  - `footnotes` (array)
  - `references` (array)

## Documento Detalhado

- fluxo funcional completo: [`FUNCTIONALITY.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/features/articles/FUNCTIONALITY.md)
- guia de publicação no Studio: [`PUBLISHING_GUIDE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/features/articles/PUBLISHING_GUIDE.md)
- tutorial campo a campo: [`FIELD_FILLING_TUTORIAL.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/features/articles/FIELD_FILLING_TUTORIAL.md)
