# Guia de Publicação de Artigos no Sanity Studio

Este guia orienta a cliente a publicar artigos do blog pela interface do Sanity Studio, sem mexer no código.

## 1. Acessar o Studio

Abra o painel em:

```text
https://seudominio.com/studio
```

Em ambiente local, use:

```text
http://localhost:3000/studio
```

![Acesso ao Studio](./assets/studio-publishing-guide/01-acesso-studio.svg)

No menu lateral, clique em **Artigo**. Depois clique em **Novo artigo**.

## 2. Identidade do Artigo

![Identidade do artigo](./assets/studio-publishing-guide/02-identidade.svg)

Preencha:

- **Titulo**: título completo do artigo. Deve ter entre 12 e 140 caracteres.
- **Slug**: endereço do artigo no site. Gere a partir do título e revise se ficou legível.
- **CID**: identificador técnico. Não precisa preencher manualmente; o Studio gera.

Exemplo:

```text
Titulo: O que é Inventário e Por que Contar com um Advogado Especialista Faz Toda a Diferença
Slug: o-que-e-inventario-e-por-que-contar-com-um-advogado-especialista-faz-toda-a-diferenca
```

## 3. Taxonomia, Publicação e SEO

![Taxonomia, publicação e SEO](./assets/studio-publishing-guide/03-taxonomia-publicacao-seo.svg)

### Taxonomia

Preencha **Temas** com até 6 assuntos do artigo.

Use nomes consistentes, por exemplo:

- Direito de Família
- Divórcio
- Inventário e sucessões
- Partilha de bens
- Planejamento sucessório
- Guarda de filhos

O site exige pelo menos um tema válido para exibir o artigo.

### Publicação

Preencha:

- **Publicado em**: data e horário de publicação. Esse campo ordena os artigos na listagem.
- **Publicação original**: use quando o artigo veio de revista, evento, entrevista, periódico ou outro canal.
- **Publicação > Titulo e Link**: use quando houver link externo para a publicação original.
- **Edição, Volume e Páginas**: use quando o artigo tiver origem acadêmica/editorial.

Se o artigo for exclusivo do blog, use:

```text
Publicação original: Blog
```

### SEO

Preencha:

- **Resumo**: chamada curta do artigo. Aparece nos cards e nos resultados de busca.
- **Destaque**: marque apenas quando o artigo deve aparecer no carrossel de destaque da página `/artigos`.

O resumo não deve ser o artigo inteiro. Escreva uma síntese clara, com 60 a 260 caracteres.

## 4. Hero, Autoria e Abertura

![Hero, autoria e abertura](./assets/studio-publishing-guide/04-hero-autoria-abertura.svg)

### Hero

Preencha:

- **Imagem de capa**: opcional.
- **Texto alternativo da capa**: obrigatório se houver imagem.
- **Modo de exibição**:
  - `Cabecalho editorial`: padrão recomendado para artigos sem imagem.
  - `Capa`: use quando a imagem for parte importante da apresentação.
  - `Minimal`: use para textos mais simples.

### Autor

Preencha:

- **Nome**: nome de quem assina o artigo.
- **Descrição editorial**: mini bio do autor. O site exige esse campo.

Exemplo:

```text
Nome: Nathália de Campos Valadares
Descrição editorial: Mestra cum laude em Direito Privado. Pós-Graduada em Direito Civil. Autora do livro Famílias Coparentais. Professora. Advogada Especialista em Direito de Família, Sucessões e Infância e Juventude.
```

### Coautores

Use somente se o artigo tiver coautoria. O schema aceita até 4 coautores.

### Abertura

Preencha:

- **Kicker**: linha curta acima do título, se houver.
- **Subtitulo**: complemento do título.
- **Resumo academico**: resumo mais detalhado do conteúdo.
- **Nota de titulo**: observação editorial vinculada ao título.
- **Itens de sumario**: 2 a 6 itens que orientam a leitura.
- **Lead**: parágrafo de abertura do artigo.

Esses campos não devem ser inventados. Se o texto enviado pelo cliente não trouxer esses dados, peça complementação.

## 5. Seções do Conteúdo

![Conteúdo e publicação](./assets/studio-publishing-guide/05-conteudo-publicar.svg)

Cada artigo precisa ter pelo menos uma seção.

Em **Secoes**, adicione uma seção com:

- **ID**: identificador curto, sem espaços. Exemplo: `o-que-e-inventario`.
- **Numero**: número da seção. Exemplo: `1`.
- **Titulo**: título da seção.
- **Conteudo**: blocos internos da seção.

Tipos de bloco disponíveis:

- **Bloco de texto**: texto corrido normal.
- **Pull quote**: citação destacada.
- **Trecho legal**: artigo de lei, ementa ou transcrição jurídica.
- **Callout**: aviso, nota editorial ou ponto de atenção.

Recomendação prática:

1. Use cada intertítulo do texto como uma nova seção.
2. Cole os parágrafos abaixo desse intertítulo dentro de **Bloco de texto**.
3. Não coloque título de seção dentro do corpo do parágrafo.

## 6. Notas

Use **Notas** quando houver nota de rodapé real.

Cada nota tem:

- **Identificador**: por exemplo `1`, `2`, `a` ou `nota-1`.
- **Conteúdo**: texto da nota.

Se o artigo não tiver notas, deixe vazio.

## 7. Referências

Use **Referencias** para fontes, leis, decisões, livros, artigos, notícias ou links citados.

Cada referência tem:

- **Rotulo**: opcional. Exemplo: `REF-01`.
- **Texto**: referência completa.
- **Matches**: opcional; serve para transformar um trecho específico em link.

Para artigos jurídicos, peça à cliente pelo menos:

- leis citadas;
- decisões judiciais citadas;
- links oficiais;
- bibliografia usada;
- data de acesso, quando houver fonte online.

## 8. Revisar e Publicar

Antes de publicar, confira:

- título e slug;
- data de publicação;
- resumo SEO;
- temas;
- autor e bio;
- seções do texto;
- imagem e texto alternativo, se houver;
- referências e notas, quando existirem;
- se o artigo deve ou não ser destaque.

Depois clique em **Publicar** no topo direito do Studio.

## Checklist Para Solicitar ao Cliente

Peça estes dados junto com cada novo artigo:

- título;
- subtítulo;
- data desejada de publicação;
- nome do autor;
- bio do autor;
- temas/categorias;
- resumo SEO;
- lead;
- itens de sumário;
- imagem de capa;
- texto alternativo da imagem;
- referências/fontes;
- notas de rodapé;
- indicação se o artigo deve ser destaque.

## Observações Técnicas

- A página pública de listagem é `/artigos`.
- A página pública do artigo é `/artigos/[slug]`.
- Artigos sem campos mínimos podem ser salvos no Studio, mas podem não aparecer no site.
- O site descarta artigos sem `_id`, `slug`, `title`, `excerpt`, `publishedAt`, tema válido e autor com nome e descrição.
- O detalhe do artigo também exige `frontMatter`, `sections`, `footnotes` e `references`.
