# Plano de Reestruturacao dos Artigos para Formato Editorial Academico

## Objetivo
Adequar o schema de `article` ao tipo de conteudo que a cliente efetivamente produz: textos longos, autorais, com estrutura proxima de artigo cientifico e necessidade de hierarquia editorial mais precisa do que o modelo atual permite.

## Decisao Atual de Escopo
Este plano passa a assumir ruptura deliberada com o modelo atual.

Premissas atualizadas:
- o site ainda nao foi para producao;
- os artigos atuais nao precisam ser preservados;
- nao ha necessidade de compatibilidade com seeds, schema, queries ou renderizacao legados;
- a unica linha editorial que importa daqui para frente e o tipo de conteudo efetivamente escrito pela cliente.

Consequencia pratica:
- antes da nova implementacao, os artigos atuais devem ser excluidos;
- o novo schema deve nascer limpo, sem carregar compromissos herdados de um formato de blog que nao representa o acervo real.

## Problema Atual
Hoje o documento `article` foi desenhado para um post institucional simples:
- metadados minimos (`category`, `excerpt`, `readTime`, um unico `author`);
- uma unica imagem de capa obrigatoria;
- um unico campo `body` com poucos estilos (`normal`, `h2`, `h3`, `blockquote`);
- ausencia de blocos semanticos para autoria expandida, sumario, notas, referencias e destaques editoriais.

Esse formato atende artigos curtos de blog, mas nao acomoda bem o material mostrado pela cliente, que tem caracteristicas recorrentes de publicacao academica:
- titulo longo e formal;
- nota de rodape vinculada ao titulo;
- multipla autoria com minibio;
- sumario explicito;
- secoes numeradas;
- transcricoes legais ou trechos de decisao destacados;
- citacoes mais longas deslocadas visualmente;
- notas e referencias bibliograficas.

## Leitura da Estrutura Entregue pela Cliente
Pelos exemplos visuais enviados, o artigo segue uma logica editorial mais proxima de revista juridica do que de blog:
- abertura centrada com titulo, autoria e credenciais;
- bloco de sumario antes do corpo;
- corpo principal com ritmo tipografico denso e paragrafos longos;
- intercalacao de trechos citados com deslocamento lateral;
- notas de rodape e referencias como parte da estrutura intelectual do texto, nao apenas decoracao.

O ponto mais importante e que o conteudo nao e apenas "rich text livre". Ele combina partes semanticas diferentes que precisam existir como blocos intencionais no schema.

## Direcao Proposta
Migrar de um `article.body` monolitico para uma composicao editorial em blocos semanticos, preservando `Portable Text` onde ele faz sentido, mas deixando de depender apenas de estilos de paragrafo.

## Proposta de Modelagem
### 1. Metadados editoriais do documento
Manter o documento `article`, mas reorganizar os campos de topo:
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
  - `displayMode` (`cover`, `editorial-header`, `minimal`)

Motivo:
- `category` isolada fica estreita para textos juridicos mais densos;
- `excerpt` continua util para SEO e cards, mas nao deve ser confundido com resumo academico;
- a capa nao deve ser obrigatoria para todo artigo, porque parte desse acervo pode funcionar melhor com abertura tipografica.

### 2. Autoria expandida
Substituir `author` unico por `authors[]`:
- `name`
- `role`
- `credentials`
- `bio`
- `location` opcional
- `isPrimary`

Motivo:
- o material entregue usa coautoria;
- a credencial academica precisa existir separada do cargo resumido;
- a bio curta faz parte da abertura do artigo.

### 3. Estrutura de abertura
Adicionar um campo `frontMatter` para os elementos que aparecem antes do corpo principal:
- `kicker` opcional
- `subtitle` opcional
- `abstract` em `Portable Text`
- `titleNote` para nota vinculada ao titulo
- `summaryItems[]` para o bloco "Sumario"
- `lead` em `Portable Text`

Motivo:
- o modelo atual empurra tudo para `body`, mas essas partes tem funcao editorial propria;
- `summaryItems[]` permite montar sumario navegavel e nao depender de parser heuristico do corpo;
- `abstract` e `lead` podem coexistir com `excerpt`, cada um com finalidade diferente.

### 4. Corpo em secoes editoriais
Trocar o `body` atual por `sections[]`, cada secao com estrutura definida:
- `id`
- `number`
- `title`
- `content[]`

Cada `content[]` deve aceitar blocos semanticos distintos:
- `richTextBlock`
  - `body` em `Portable Text`
- `pullQuoteBlock`
  - `quote`
  - `citation`
  - `alignment` (`left`, `center`, `right`)
- `legalExcerptBlock`
  - `body`
  - `source`
  - `alignment` padrao `right`
- `calloutBlock`
  - `title`
  - `body`
  - `tone` (`neutral`, `emphasis`, `warning`)
- `footnoteAnchorBlock`
  - `label`
  - `body`

Motivo:
- alinhamento a direita nao deve ser um truque visual solto; ele precisa nascer de um tipo de bloco;
- trechos normativos ou transcricoes de decisoes possuem comportamento diferente de uma citacao poetica ou opinativa;
- secoes explicitas melhoram navegacao, sumario, ancoragem e futuras variacoes de layout.

### 5. Portable Text enriquecido
Dentro dos blocos de texto, ampliar o `Portable Text`:
- estilos: `normal`, `h2`, `h3`, `h4`, `blockquote`;
- listas: `bullet`, `number`;
- marks:
  - `strong`
  - `em`
  - `underline`
  - `link`
  - `footnoteReference`
  - `citationReference`

Motivo:
- o texto academico precisa de referencias e notas inline;
- listas numeradas ajudam em enumeracoes juridicas e sumarios internos;
- `Portable Text` continua sendo a base, mas agora dentro de blocos com responsabilidade editorial clara.

### 6. Notas e referencias no fechamento
Adicionar campos de encerramento:
- `footnotes[]`
  - `id`
  - `content`
- `references[]`
  - `label`
  - `authors`
  - `title`
  - `source`
  - `year`
  - `href`
  - `accessedAt`
- `appendices[]` opcional

Motivo:
- notas e referencias nao devem depender de texto manual sem estrutura;
- isso facilita renderizacao consistente, ancoragem, indexacao futura e possivel reutilizacao em outros formatos.

## Impacto Esperado na Interface
Com essa modelagem, a pagina de artigo pode migrar de um layout "hero de blog + corpo unico" para um layout editorial:
- cabecalho tipografico com ou sem imagem;
- bloco de autores com credenciais;
- sumario real e navegavel;
- secoes numeradas;
- blocos destacados alinhados a direita para transcricoes e citacoes longas;
- fechamento com notas e referencias.

Isso fica mais coerente com o material da cliente e reduz a gambiarra de tentar representar tudo apenas com `blockquote`.

## Reflexao de Produto e Escopo
Manter compatibilidade com o formato atual seria um erro de direcao.

Razoes:
- o schema vigente nasceu para post institucional curto, nao para artigo juridico autoral;
- qualquer tentativa de compatibilizacao manteria campos, validacoes e fluxos que ja estao conceitualmente errados para o uso real;
- como nao existe obrigacao de preservar producao, o custo de carregar legado e maior do que o beneficio;
- modelar do zero deixa o Studio, os seeds e a renderizacao mais coerentes e mais simples de operar.

Portanto, a recomendacao deixa de ser migracao progressiva. A recomendacao correta passa a ser substituicao integral do modelo.

## Descontinuidade do Modelo Atual
Antes da nova implementacao, remover:
- seeds atuais em `mcp/sanity/seeds/articles.json`;
- campos legados do schema atual de `article`;
- normalizadores, tipos e suposicoes de UI pensados para `category + excerpt + readTime + coverImage obrigatoria + body unico`;
- qualquer logica de compatibilidade temporaria.

O projeto deve passar a considerar apenas um tipo de artigo: o editorial-academico da cliente.

## Plano de Implementacao
### Fase 1 - Fundacao do schema no Sanity
1. Excluir o modelo operacional atual de artigos, inclusive seeds e pressupostos de preenchimento.
2. Extrair tipos reutilizaveis para `authorProfile`, `articleSection`, `richTextBlock`, `pullQuoteBlock`, `legalExcerptBlock`, `referenceEntry` e `footnoteEntry`.
3. Reescrever `sanity/schemaTypes/articleType.ts` para:
   - trocar `author` por `authors[]`;
   - tornar `coverImage` opcional e movida para um grupo editorial mais claro;
   - adicionar `frontMatter`;
   - adicionar `sections[]`;
   - adicionar `footnotes[]` e `references[]`.
4. Configurar previews do Studio para exibir titulo, autoria principal e modo de exibicao.

### Fase 2 - Queries, tipos e contratos novos
1. Revisar `sanity/lib/queries.ts` para projetar apenas o novo formato.
2. Atualizar `src/content/articles-content.ts` com novos tipos:
   - `ArticleAuthorProfile`
   - `ArticleFrontMatter`
   - `ArticleSection`
   - `ArticleContentBlock`
   - `ArticleFootnote`
   - `ArticleReference`
3. Remover normalizadores e tipos de compatibilidade que so existem por causa do legado.
4. Redefinir os contratos de listagem e detalhe com base no novo schema.

### Fase 3 - Renderizacao editorial
1. Refatorar `app/artigos/[slug]/page.tsx` para renderizar:
   - cabecalho editorial sem depender sempre de imagem;
   - bloco de autores;
   - sumario da abertura;
   - secoes numeradas;
   - blocos alinhados a direita;
   - referencias e notas ao final.
2. Criar componentes dedicados para os blocos editoriais em vez de concentrar toda a logica dentro do `PortableText`.
3. Preservar o visual do site usando a direcao do guia:
   - tom formal e editorial;
   - enfase em tipografia;
   - superficies discretas e quinas retas;
   - destaque com dourado/areia apenas como suporte.

### Fase 4 - Seeds e conteudo
1. Excluir os artigos atuais e substituir `mcp/sanity/seeds/articles.json` por seeds no novo formato.
2. Criar pelo menos um seed-modelo baseado no tipo de artigo entregue pela cliente.
3. Definir regra editorial minima para preenchimento:
   - quando usar `abstract`;
   - quando usar `summaryItems`;
   - quando usar `legalExcerptBlock`;
   - como registrar notas e referencias.

### Fase 5 - Fechamento da substituicao
1. Validar o comportamento apenas com o novo acervo editorial.
2. Remover qualquer resquicio de estrutura herdada do formato anterior.
3. Revisar se a listagem `/artigos` precisa exibir metadados diferentes para esse novo posicionamento editorial.

## Riscos
- Risco: schema ficar complexo demais para operacao cotidiana.
  Mitigacao: separar bem blocos obrigatorios de opcionais e manter interface do Studio previsivel.

- Risco: excesso de liberdade visual dentro do `Portable Text`.
  Mitigacao: restringir estilos e deslocar variacoes para blocos semanticos dedicados.

- Risco: migracao quebrar a rota atual de artigo.
  Mitigacao: assumir ruptura controlada e alinhar todo o fluxo ao novo schema desde o inicio.

## Recomendacao Final
A melhor mudanca nao e apenas "adicionar mais estilos no rich text". Isso continuaria tratando um artigo academico como se fosse um post de blog com mais adornos.

A mudanca correta e:
- manter `Portable Text` como base textual;
- cercar esse texto por blocos editoriais semanticos;
- promover autoria, sumario, citacoes destacadas, notas e referencias ao nivel de schema.

Como o site ainda nao entrou em producao, a decisao mais correta e nao migrar o modelo atual, e sim descartá-lo.

Essa abordagem respeita o tipo de escrita da cliente e deixa o projeto preparado para um acervo juridico autoral mais serio e consistente, sem carregar um legado conceitualmente errado.
