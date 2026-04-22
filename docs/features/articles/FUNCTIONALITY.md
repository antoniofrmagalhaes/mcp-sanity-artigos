# Articles - Functional Flow

## 1. Objective
Entregar um acervo editorial com:
- descoberta rápida (busca + paginação)
- leitura em duas camadas (listagem e detalhe)
- curadoria de destaque para artigos marcados como `featured`

## 2. Entry Points

### 2.1 Listing route
- URL: `/artigos`
- Server entry: [`app/artigos/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/page.tsx)
- Client orchestration: [`src/components/articles-index-client.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/articles-index-client.tsx)

### 2.2 Detail route
- URL: `/artigos/[slug]`
- Page: [`app/artigos/[slug]/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/%5Bslug%5D/page.tsx)
- Loading state: [`app/artigos/[slug]/loading.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/%5Bslug%5D/loading.tsx)

### 2.3 Home shortcut (non-authoritative source)
- Componente: [`src/components/home-article-preview-carousel-section.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/home-article-preview-carousel-section.tsx)
- Fonte atual: conteúdo estático em [`src/content/site-content.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/content/site-content.ts)
- Observação: esse carrossel não consulta a API de artigos.

## 3. Data Source and Contracts

### 3.1 CMS source
- Provider: Sanity
- Client/config: [`sanity/lib/client.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/sanity/lib/client.ts), [`sanity/env.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/sanity/env.ts)
- Requisito mínimo: `projectId` configurado para `sanityClient` existir.

### 3.2 Schema model (Sanity)
- Documento principal: [`sanity/schemaTypes/articleType.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/sanity/schemaTypes/articleType.ts)
- Tipos de apoio: [`sanity/schemaTypes/articleSupportingTypes.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/sanity/schemaTypes/articleSupportingTypes.ts)

Campos centrais do documento `article`:
- identidade: `title`, `slug`, `cid`
- taxonomia: `taxonomy.topics`
- publicação: `publication.publishedAt`, `publication.publicationLink`
- SEO: `seo.excerpt`, `seo.featured`
- autoria: `authors[]` com `isPrimary`
- estrutura editorial: `frontMatter`, `sections[]`, `footnotes[]`, `references[]`

## 4. Query Layer
- Arquivo: [`sanity/lib/queries.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/sanity/lib/queries.ts)

Consultas usadas no fluxo:
- `featuredArticlesQuery`: artigos com `seo.featured == true`
- `articlesListQuery`: lista paginada excluindo IDs já usados como destaque
- `articlesCountQuery`: total para paginação da lista
- `articleBySlugQuery`: detalhe completo do artigo

Busca textual (`$search`) considera:
- `title`
- `seo.excerpt`
- tópicos
- serialização de `sections` e `footnotes`
- nomes de autores
- título/link de publicação

## 5. API Layer (`/api/articles`)
- Handler: [`app/api/articles/route.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/api/articles/route.ts)
- Modo: `force-dynamic`

### 5.1 Input params
- `page` (default `1`)
- `pageSize` (default `6`, máximo `24`)
- `query` (busca textual; normalizada para padrão `*termo*`)

### 5.2 Processing
1. validação de configuração Sanity
2. cálculo de paginação (`start`, `end`)
3. busca de destaques (`featuredArticlesQuery`)
4. exclusão de destaques da listagem regular
5. fetch paralelo de lista + contagem
6. normalização dos itens com validação de campos obrigatórios

### 5.3 Response contract
- `featuredArticles`: destaque(s) da primeira seção
- `items`: itens da listagem paginada
- `total`: `featuredArticles.length + listTotal`
- `hasMore`: baseado na lista regular (não conta os destaques)
- `configured`, `source`, `empty`, `error`

### 5.4 Failure modes
- sem Sanity configurado: `503` e mensagem de configuração
- erro de consulta: `500` e mensagem genérica de falha

## 6. Client List Flow (`useArticles`)
- Hook: [`src/hooks/use-articles.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/hooks/use-articles.ts)

Estado exposto:
- `featuredArticles`
- `articles`
- `total`
- `isLoading`
- `isLoadingMore`
- `isEmpty`
- `error`
- `hasMore`
- `loadMore()`

Comportamento:
1. toda alteração de `query` dispara novo carregamento inicial (`page=1`)
2. `loadMore` adiciona próxima página mantendo itens anteriores
3. erro inicial limpa dados e popula `error`
4. erro de paginação adicional desativa `hasMore`

## 7. Listing UI Flow (`articles-index-client`)
- Componente: [`src/components/articles-index-client.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/articles-index-client.tsx)

### 7.1 Busca
- campo de busca usa `useDeferredValue`
- `query` normalizada para minúsculas e `trim`
- bifurcação de layout:
  - `view-1`: sem termo de busca
  - `view-2`: com termo de busca

### 7.2 View sem busca (`view-1`)
- bloco de destaque em carrossel (`Swiper`) com artigos `featuredArticles`
- seção “Todos os artigos” com alternância:
  - `cards`
  - `list`
- card mode permite expandir tópicos (`+N`) por slug

### 7.3 View com busca (`view-2`)
- remove bloco de destaque e alternador cards/list
- apresenta resultados no layout em lista
- mantém paginação incremental (`Mostrar mais`)

### 7.4 Estados visuais
- skeleton no carregamento inicial
- empty state para `isEmpty || error`
- botão `Mostrar mais` com estado `Carregando...`
- encerramento com “Fim dos artigos” ou “Fim dos resultados”

## 8. Detail Page Flow (`/artigos/[slug]`)
- Arquivo: [`app/artigos/[slug]/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/%5Bslug%5D/page.tsx)

Processamento:
1. busca por slug (`articleBySlugQuery`)
2. normalização para `ArticlePageData`
3. `notFound()` se dados mínimos não existirem
4. geração de sumário ancorado por seção
5. render de blocos editoriais achatados:
  - `sectionTitle`
  - `paragraph`
  - `citation`
6. render de notas consolidadas (`footnotes`)
7. render de referências com auto-link e `matches` custom

Navegação auxiliar:
- componente lateral: [`src/components/test-article-nav-slider.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/test-article-nav-slider.tsx)
- aparece após scroll (`window.scrollY > 280`) em telas largas

## 9. Shared Domain Types
- Tipos e helpers: [`src/content/articles-content.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/content/articles-content.ts)

Pontos importantes:
- `ArticleListItem` é o contrato base de listagem
- `ArticleDetail` estende o contrato para detalhe
- `getPrimaryAuthor()` escolhe autor principal (`isPrimary`) com fallback para primeiro autor
- `formatArticleDate()` padroniza data em `pt-BR`

## 10. Current Constraints / Notes
- Home preview de artigos usa `siteContent` estático e pode divergir do acervo real.
- `total` inclui destaque + lista, enquanto `hasMore` é calculado apenas sobre a lista.
- Componentes e API usam normalização defensiva; itens incompletos no Sanity são descartados.
