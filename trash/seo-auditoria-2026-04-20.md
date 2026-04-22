# Análise de SEO do projeto

Data: 2026-04-20

## Nota final

**5.8/10**

## Resumo executivo

O projeto tem uma base boa para SEO de conteúdo: texto original, posicionamento claro de atuação, estrutura visual com títulos fortes e páginas com foco temático coerente. Isso ajuda bastante em SEO on-page.

O problema é que a camada técnica está incompleta para um site institucional que quer disputar ranking orgânico de forma consistente. Faltam vários elementos considerados básicos hoje: `robots`, `sitemap`, canonicals, Open Graph/Twitter, `metadataBase`, dados estruturados e metadados consistentes em todas as rotas públicas. Além disso, a área de artigos depende fortemente de renderização e busca no cliente, o que reduz a força de indexação do acervo.

## Como cheguei na nota

Critérios considerados:

- SEO técnico
- SEO on-page
- indexabilidade
- arquitetura de conteúdo
- sinais de autoridade e confiança
- performance com impacto em busca

Leitura baseada no código do projeto, não em medições externas de Search Console, Lighthouse ou analytics.

## Pontos fortes

### 1. Posicionamento semântico claro

O site deixa claro o nicho principal: Direito de Família e Sucessões. Isso aparece de forma consistente no conteúdo principal e nos títulos visíveis, o que é positivo para relevância temática.

Evidências:

- [app/layout.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/layout.tsx:30)
- [src/content/site-content.ts](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/content/site-content.ts:526)

### 2. Estrutura de headings visivelmente razoável

As páginas principais têm `h1` e seções subsequentes com `h2` e `h3`, o que ajuda motores de busca a entenderem hierarquia de assunto.

Evidências:

- [src/components/home-hero.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/home-hero.tsx:249)
- [src/components/shared-profile-intro-section.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/shared-profile-intro-section.tsx:55)
- [app/artigos/[slug]/page.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/[slug]/page.tsx:155)

### 3. Conteúdo com boa densidade temática

Os textos citam termos relevantes do domínio jurídico com naturalidade: divórcio, guarda, pensão, inventário, partilha, planejamento sucessório, patrimônio. Isso é bom para cobertura semântica.

Evidências:

- [src/content/site-content.ts](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/content/site-content.ts:578)
- [src/content/site-content.ts](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/content/site-content.ts:723)

### 4. Sinais de E-E-A-T no conteúdo

A presença de formação acadêmica, livro publicado, docência, mídia e vínculo com IBDFAM ajuda bastante em autoridade percebida.

Evidências:

- [src/content/site-content.ts](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/content/site-content.ts:621)
- [src/content/site-content.ts](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/content/site-content.ts:917)

### 5. Imagens com `alt` em várias áreas importantes

Há uso consistente de texto alternativo em imagens relevantes, especialmente nas seções institucionais e nos artigos.

Evidências:

- [src/components/shared-profile-intro-section.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/shared-profile-intro-section.tsx:102)
- [app/artigos/[slug]/page.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/[slug]/page.tsx:177)
- [src/components/about-presence-section.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/about-presence-section.tsx:80)

## Pontos que derrubam a nota

### 1. SEO técnico básico está incompleto

O layout global define apenas `title` e `description`. Não encontrei:

- `metadataBase`
- `alternates.canonical`
- Open Graph
- Twitter Cards
- `robots`
- `sitemap`
- dados estruturados com JSON-LD

Isso enfraquece compartilhamento, canonicalização, rastreamento e entendimento semântico mais avançado pelo Google.

Evidência principal:

- [app/layout.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/layout.tsx:30)

### 2. Rotas públicas sem metadata própria

Algumas páginas públicas não exportam `metadata`, então acabam herdando um contexto genérico demais ou menos específico do que deveriam.

Rotas encontradas sem metadata própria:

- [app/contato/page.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/contato/page.tsx:1)
- [app/imprensa/page.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/imprensa/page.tsx:1)
- [app/artigos/page.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/page.tsx:1)

Impacto:

- menor precisão para consultas específicas
- snippets menos competitivos
- pior segmentação por intenção de busca

### 3. Artigos dinâmicos sem `generateMetadata`

Os artigos individuais têm conteúdo rico, mas a rota dinâmica não define metadados por slug. Isso é uma perda grande porque justamente a área com maior potencial de ranqueamento de long-tail deixa de gerar títulos, descrições, canonical, OG e dados específicos por artigo.

Evidência:

- [app/artigos/[slug]/page.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/[slug]/page.tsx:14)

### 4. Listagem de artigos depende de carregamento no cliente

A página `/artigos` renderiza um componente client-side e busca o conteúdo via `fetch` para `/api/articles`. Isso tende a ser pior para SEO do que entregar a listagem principal diretamente no HTML do servidor.

Evidências:

- [app/artigos/page.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/page.tsx:1)
- [src/components/articles-index-client.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/articles-index-client.tsx:1)
- [src/hooks/use-articles.ts](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/hooks/use-articles.ts:1)
- [app/api/articles/route.ts](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/api/articles/route.ts:1)

Impacto:

- HTML inicial mais pobre em conteúdo indexável
- maior dependência de renderização/hidratação
- mais risco de crawl menos eficiente no acervo

### 5. Uso de `force-dynamic` em rotas que poderiam ser mais estáveis

Os artigos e a API de artigos estão marcados como `force-dynamic`. Isso não inviabiliza indexação, mas reduz oportunidades de cache, estabilidade e resposta rápida.

Evidências:

- [app/artigos/[slug]/page.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/[slug]/page.tsx:14)
- [app/api/articles/route.ts](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/api/articles/route.ts:7)
- [app/agendar-consulta/page.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/agendar-consulta/page.tsx:11)

### 6. Performance potencialmente prejudicada no hero

O hero usa vídeo de fundo com autoplay, e o arquivo referenciado hoje é grande. Isso pode afetar LCP, consumo de banda e experiência em mobile, o que indiretamente prejudica SEO.

Evidências:

- [src/components/home-hero.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/home-hero.tsx:215)
- `public/C0113_compressed.mp4` com aproximadamente `41 MB`

Observação:

Mesmo com nome "compressed", 41 MB para fundo de hero ainda é alto.

### 7. Sinais de SEO local ainda fracos

Para um escritório, SEO local importa muito. O site tem telefone, e-mail e horário, mas os sinais locais ainda estão aquém do ideal:

- não encontrei endereço completo
- não encontrei marcação `LegalService` ou `Attorney` em JSON-LD
- não encontrei integração com mapa/local business
- a localização aparece mais no texto do que em estrutura técnica

Evidências:

- [src/components/site-footer.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/site-footer.tsx:75)
- [src/content/site-content.ts](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/content/site-content.ts:723)

### 8. Link social quebrado ou placeholder

O Instagram no footer está apontando para `#`. Isso é ruim para credibilidade e desperdiça sinal de entidade/marca.

Evidência:

- [src/components/site-footer.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/site-footer.tsx:22)

### 9. Arquitetura interna de links ainda pode evoluir

Há boa navegação principal, mas ainda falta uma malha mais forte de links contextuais entre:

- serviços
- artigos
- páginas institucionais
- imprensa

Hoje, o conteúdo existe, mas o encadeamento editorial para distribuir autoridade interna ainda parece moderado, não forte.

Evidências:

- [src/components/site-header.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/site-header.tsx:24)
- [src/components/site-footer.tsx](/home/antonio/dev/projetos/aeon/site-nathalia-adv/src/components/site-footer.tsx:47)

## O que está bom para ranquear

- home com proposta de valor clara
- página sobre com reforço institucional e autoridade
- página de serviços com aderência ao nicho
- área de artigos com alto potencial de long-tail
- conteúdo compatível com intenção informacional e comercial

## O que impede uma nota mais alta

Para chegar em `8/10` ou mais, eu esperaria encontrar pelo menos:

- `robots.ts`
- `sitemap.ts`
- `generateMetadata` em todas as rotas públicas importantes
- `generateMetadata` por artigo
- canonical por página
- Open Graph e Twitter
- JSON-LD de `Person`, `Attorney` ou `LegalService`, `Article`, `BreadcrumbList`
- listagem de artigos server-rendered no HTML inicial
- mídia do hero mais leve

## Priorização recomendada

### Prioridade 1

- criar `robots` e `sitemap`
- adicionar `metadataBase`
- completar metadata global com canonical, OG e Twitter
- criar metadata própria para `contato`, `imprensa` e `artigos`
- criar `generateMetadata` para `/artigos/[slug]`

### Prioridade 2

- renderizar a listagem inicial de artigos no servidor
- reduzir peso do vídeo do hero ou trocar por imagem estática em mobile
- adicionar dados estruturados de escritório/advogada/artigo

### Prioridade 3

- reforçar linkagem interna entre artigos e páginas de serviço
- substituir links placeholder
- expandir sinais locais com endereço, cidade, mapa e entidade local

## Veredito final

**Nota: 5.8/10**

Se eu resumir em uma frase: o projeto já tem conteúdo e posicionamento para competir, mas ainda não está tecnicamente preparado para extrair o máximo de SEO orgânico, especialmente na parte que mais poderia gerar tráfego, que é o hub de artigos.
