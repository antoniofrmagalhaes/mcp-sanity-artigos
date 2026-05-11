# Plano de Reestruturacao dos Artigos para Formato Editorial Academico

## Objetivo

Reestruturar o modelo de `article` para representar o formato editorial-academico real da cliente, substituindo o contrato atual de blog institucional por um contrato orientado a autoria expandida, abertura editorial, secoes semanticas, notas e referencias.

## Resultado Esperado

- O projeto passa a adotar um unico formato de artigo como referencia: editorial-academico.
- O novo plano deixa explicitos escopo, dependencias, contratos afetados, fases, validacoes, riscos, assuncoes e rastreabilidade.
- A implementacao posterior pode ser executada sem decisoes estruturais em aberto.

## Escopo

### Dentro do escopo

- Reescrita completa do schema `article` no Sanity.
- Redefinicao das queries, tipos TypeScript, seeds e importador de seeds de artigos.
- Refatoracao da pagina de detalhe `/artigos/[slug]`.
- Revisao da listagem `/artigos` e da resposta de `/api/articles` para o novo modelo.

### Fora do escopo

- Compatibilidade temporaria com o formato legado.
- Preservacao dos artigos atuais.
- Automacao avancada de sumario.
- `appendices` complexos e variacoes excessivas de layout.
- Mudancas de build, deploy ou operacao fora do fluxo de artigos.

## Estado Atual Observado

- `sanity/schemaTypes/articleType.ts` define `article` como post simples com `category`, `excerpt`, `readTime`, `author`, `coverImage` obrigatoria e `body` unico em `Portable Text`.
- `sanity/lib/queries.ts` projeta o formato legado tanto para listagem quanto para detalhe.
- `src/content/articles-content.ts` modela `ArticleListItem` e `ArticleDetail` em torno de `category`, `readTime`, `author`, `coverImage` e `body`.
- `app/artigos/[slug]/page.tsx` exige imagem de capa, autor unico e `body` monolitico para renderizar a pagina.
- `app/api/articles/route.ts`, `src/hooks/use-articles.ts` e `src/components/articles-index-client.tsx` assumem o mesmo contrato de listagem do formato atual.
- `mcp/sanity/seeds/articles.json` e `mcp/sanity/tools.mjs` estao acoplados aos campos legados e ao fluxo de upload de uma unica capa por artigo.

## Decisoes Ja Fechadas

- A ruptura com o modelo atual e deliberada e definitiva.
- O formato antigo deixa de ser referencia para schema, queries, tipos, seeds e renderizacao.
- Nao havera compatibilidade com `category`, `readTime`, `author` unico, `coverImage` obrigatoria nem `body` monolitico como contrato central.
- Os artigos atuais podem ser descartados antes da nova implantacao do modelo.
- O documento continua arquivado em `docs/archive/todo/` nesta etapa; a implementacao sera feita depois.

## Estrategia Tecnica

O novo `article` passa a ser organizado por camadas editoriais:

### Topo Editorial

- `title`
- `slug`
- `taxonomy`
  - `primaryTopic`
  - `secondaryTopics[]`
- `publication`
  - `publishedAt`
  - `originalPublication`
  - `journalOrSource`
  - `edition`
  - `volume`
  - `pages`
- `seo`
  - `excerpt`
  - `featured`
- `hero`
  - `coverImage` opcional
  - `coverImageAlt`
  - `displayMode` com valores `cover`, `editorial-header` e `minimal`

### Autoria

- `authors[]`
  - `name`
  - `role`
  - `credentials`
  - `bio`
  - `location` opcional
  - `isPrimary`

### Abertura

- `frontMatter`
  - `kicker` opcional
  - `subtitle` opcional
  - `abstract`
  - `titleNote`
  - `summaryItems[]`
  - `lead`

### Corpo Editorial

- `sections[]`
  - `id`
  - `number`
  - `title`
  - `content[]`

Blocos permitidos no v1:

- `richTextBlock`
- `pullQuoteBlock`
- `legalExcerptBlock`
- `calloutBlock`

### Fechamento

- `footnotes[]`
- `references[]`

## Impactos em Contratos e Interfaces

- `sanity/schemaTypes/articleType.ts` deixa de expor o contrato de blog e passa a expor o contrato editorial-academico.
- `sanity/lib/queries.ts` precisa projetar separadamente listagem editorial e detalhe editorial.
- `src/content/articles-content.ts` precisa substituir `ArticleListItem` e `ArticleDetail` baseados no legado por tipos alinhados a `authors[]`, `frontMatter`, `sections[]`, `footnotes[]` e `references[]`.
- `/api/articles` deixa de depender de `readTime` e `category` como eixos centrais do payload.
- `app/artigos/[slug]/page.tsx` deixa de depender de `body` unico e passa a renderizar cabecalho editorial, abertura, secoes e fechamento estruturado.
- `mcp/sanity/tools.mjs` e `mcp/sanity/seeds/articles.json` precisam aceitar o novo formato de seed e o fato de a capa nao ser obrigatoria.

## Fases de Implementacao

### Fase 1 - Schema e Tipos Reutilizaveis no Sanity

1. Remover do modelo `article` os campos centrais do contrato legado.
2. Extrair tipos reutilizaveis para autoria, blocos editoriais, secao, nota e referencia.
3. Reescrever `sanity/schemaTypes/articleType.ts` para refletir o novo contrato.
4. Ajustar preview do Studio para titulo, autoria principal e modo de exibicao.

Validacao:

- O schema aceita coautoria.
- O schema aceita artigo sem imagem de capa.
- O schema aceita `frontMatter`, `sections[]`, `footnotes[]` e `references[]` sem depender de `body`.

### Fase 2 - Importacao, Seed e Ferramenta de Seed

1. Substituir `mcp/sanity/seeds/articles.json` por seeds no novo formato.
2. Adaptar `mcp/sanity/tools.mjs` para validar e importar o novo contrato de artigo.
3. Garantir que a capa seja opcional no fluxo de seed.
4. Criar ao menos um seed-modelo representando um artigo editorial-academico real.

Validacao:

- O novo seed entra sem campos legados.
- O importador aceita artigos com multiplos autores.
- O importador nao falha quando `coverImage` estiver ausente.

### Fase 3 - Queries e Tipos TypeScript

1. Reescrever `sanity/lib/queries.ts` para o novo formato de listagem e detalhe.
2. Redefinir os contratos em `src/content/articles-content.ts`.
3. Remover normalizacao baseada em `author` unico, `readTime` e `body` monolitico.
4. Garantir que listagem e detalhe compartilhem somente os campos necessarios de cada contexto.

Validacao:

- A query de detalhe retorna `authors[]`, `frontMatter`, `sections[]`, `footnotes[]` e `references[]`.
- A query de listagem nao depende de `readTime`.
- Os tipos de detalhe e listagem deixam de carregar obrigatoriedades herdadas do schema antigo.

### Fase 4 - API e Hooks de Listagem

1. Ajustar `app/api/articles/route.ts` para responder no novo contrato de listagem.
2. Ajustar `src/hooks/use-articles.ts` ao novo payload.
3. Garantir que a busca nao dependa apenas de `category`.
4. Revisar a logica de artigo em destaque sob o novo modelo.

Validacao:

- `/api/articles` responde sem `readTime`.
- A busca continua funcional com o novo contrato.
- A listagem nao quebra quando um artigo nao tiver imagem de capa.

### Fase 5 - Pagina de Detalhe Editorial

1. Refatorar `app/artigos/[slug]/page.tsx` para renderizar o novo cabecalho editorial.
2. Renderizar autoria expandida, `frontMatter`, sumario, secoes e fechamento.
3. Criar componentes dedicados para blocos editoriais em vez de concentrar toda a logica no `PortableText`.
4. Manter a direcao visual formal e editorial do site.

Validacao:

- A pagina renderiza artigo com multiplos autores.
- A pagina renderiza artigo sem capa.
- A pagina renderiza `pullQuoteBlock` e `legalExcerptBlock` sem depender de `blockquote` generico.
- A pagina renderiza notas e referencias no fechamento.

### Fase 6 - Revisao da Listagem `/artigos`

1. Ajustar `src/components/articles-index-client.tsx` para o novo conjunto de metadados.
2. Revisar destaque, cards e lista para o posicionamento editorial-academico.
3. Garantir que o layout nao dependa de `readTime` nem de `category` como unico eixo de classificacao.

Validacao:

- `/artigos` funciona sem `readTime`.
- A listagem usa metadados coerentes com o novo posicionamento editorial.
- O destaque continua funcional sob o novo contrato.

### Fase 7 - Validacao com Novo Acervo

1. Validar o fluxo completo com o novo seed editorial.
2. Remover qualquer resquicio de compatibilidade temporaria.
3. Confirmar que a base opera somente com o novo formato de artigo.

Validacao:

- O projeto funciona apenas com o novo acervo editorial.
- Nao restam normalizadores nem suposicoes centrais do formato legado.

## Criterios de Validacao

- Artigo com multiplos autores e sem imagem de capa.
- Artigo com sumario e secoes numeradas.
- Artigo com `pullQuoteBlock` e `legalExcerptBlock`.
- Artigo com notas e referencias no fechamento.
- Listagem `/artigos` funcionando sem `readTime` e sem depender de `category` como unico eixo de classificacao.
- Seed novo importado com sucesso pelo fluxo adaptado de `mcp/sanity/tools.mjs`.

## Riscos e Mitigacao

- Risco: o schema ficar complexo demais para operacao cotidiana.
  Mitigacao: separar blocos obrigatorios de opcionais e manter o Studio previsivel.

- Risco: a listagem quebrar por dependencia implícita de metadados legados.
  Mitigacao: tratar listagem e detalhe como contratos distintos e validar ausencias de capa e `readTime`.

- Risco: a pagina de detalhe virar apenas uma adaptacao cosmetica do `body` antigo.
  Mitigacao: criar blocos editoriais dedicados e remover a dependencia estrutural do renderer monolitico.

## Assuncoes

- O site ainda nao exige preservacao do acervo atual de artigos.
- A ruptura total com o legado ja esta aprovada.
- O v1 obrigatorio inclui `authors[]`, `frontMatter`, `sections[]`, `footnotes[]`, `references[]`, `richTextBlock`, `pullQuoteBlock`, `legalExcerptBlock` e `calloutBlock`.
- Itens fora do v1 permanecem fora ate nova decisao: automacao avancada de sumario, `appendices` complexos, variacoes excessivas de layout e compatibilidade temporaria.

## Traceabilidade

- Solicitacao do usuario em 2026-04-20 para transformar o rascunho atual em um plano executavel.
- Estado atual verificado em `sanity/schemaTypes/articleType.ts`, `sanity/lib/queries.ts`, `src/content/articles-content.ts`, `app/artigos/[slug]/page.tsx`, `app/api/articles/route.ts`, `src/hooks/use-articles.ts`, `src/components/articles-index-client.tsx`, `mcp/sanity/seeds/articles.json` e `mcp/sanity/tools.mjs`.
- Este documento existe para orientar a implementacao posterior sem manter decisoes estruturais em aberto.
