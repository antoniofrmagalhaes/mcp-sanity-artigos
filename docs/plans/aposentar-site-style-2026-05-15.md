# Plano Para Aposentar `site-style.ts`

## Objetivo

Remover o resquicio do antigo sistema de estilo dinamico de secoes, especialmente a API `backgroundStyle`, e deixar os backgrounds fixos diretamente nos componentes que realmente precisam deles.

O resultado esperado e que `src/components/site-style.ts` deixe de existir ou deixe de ser necessario, sem alterar layout, comportamento ou hierarquia visual aprovada.

## Contexto

`site-style.ts` nasceu para apoiar escolhas visuais feitas com o cliente, incluindo variantes de secao e opcoes de background como `none`, `foco`, `fill` e `background`.

Hoje esse fluxo nao e mais necessario:

- As variantes visuais ja foram promovidas para componentes fixos.
- A maior parte das secoes usa fundo padrao da pagina.
- O FAQ mantem seu fundo diferenciado localmente no proprio componente.
- A secao de presenca/atuacao mantem efeito de fade/background por necessidade visual do carrossel, tambem local ao componente.

## Estado Atual

`src/components/site-style.ts` ainda exporta:

- `DEFAULT_SITE_PALETTE`
- `SitePaletteToken`
- `SitePalette`
- `HomeSectionVariant`
- `SiteSectionVariant`
- `HeroDividerStyle`
- `SectionBackgroundStyle`
- `getSectionBackgroundClassName`

Na pratica, os consumidores ativos usam apenas:

- `SectionBackgroundStyle`
- `getSectionBackgroundClassName`

Consumidores atuais:

- `src/components/about-book-section.tsx`
- `src/components/about-presence-section.tsx`
- `src/components/shared-profile-intro-section.tsx`
- `src/components/services-page-content.tsx`
- `src/components/contact-section.tsx`

## Principio Da Refatoracao

Nao trocar design. Nao reinterpretar estilos.

A refatoracao deve apenas transformar:

```tsx
className={`${getSectionBackgroundClassName(backgroundStyle)} ...`.trim()}
```

em classes fixas equivalentes ao uso atual.

Como os componentes sao chamados sem `backgroundStyle`, o valor efetivo hoje e `none`, portanto `getSectionBackgroundClassName("none")` retorna string vazia. Na maioria dos casos, a classe final deve simplesmente remover essa composicao dinamica.

## Plano De Acao

### 1. Confirmar chamadas externas

Antes de editar, rodar:

```bash
rg -n "backgroundStyle=|backgroundStyle\\?:|getSectionBackgroundClassName|SectionBackgroundStyle|from \"\\./site-style\"|from \"@/components/site-style\"" src app
```

Critério:

- Se nenhum uso passar `backgroundStyle` explicitamente, promover o default atual.
- Se algum uso explicito aparecer, avaliar se representa uma excecao visual real ou sobra antiga.

### 2. Remover `backgroundStyle` de `about-book-section.tsx`

Estado atual:

- O componente recebe `backgroundStyle = "none"`.
- A secao ja tem background fixo proprio: `bg-[var(--color-dark-brown)]`.

Ação:

- Remover import de `SectionBackgroundStyle`.
- Remover import de `getSectionBackgroundClassName`.
- Remover prop `backgroundStyle`.
- Trocar o `className` da secao para string fixa com as classes atuais, sem interpolacao dinamica.

Resultado esperado:

- O card/livro continua com o mesmo fundo escuro.
- Nenhuma API de background dinamico permanece nesse componente.

### 3. Remover `backgroundStyle` de `about-presence-section.tsx`

Estado atual:

- O componente recebe `backgroundStyle = "none"`.
- O fade visual necessario ja esta implementado localmente com overlay absoluto:
  `bg-[linear-gradient(...)]`.

Ação:

- Remover import de `SectionBackgroundStyle`.
- Remover import de `getSectionBackgroundClassName`.
- Remover prop `backgroundStyle`.
- Manter o overlay/fade atual.
- Trocar o `className` da secao para string fixa.

Resultado esperado:

- O carrossel/fade de presenca continua igual.
- A antiga opcao dinamica de background sai do componente.

### 4. Remover `backgroundStyle` de `shared-profile-intro-section.tsx`

Estado atual:

- O componente e compartilhado entre Sobre e Home.
- A diferenca real deve continuar sendo `simplified`.
- `backgroundStyle` cai em `"none"` e nao adiciona classe.

Ação:

- Remover import de `SectionBackgroundStyle`.
- Remover import de `getSectionBackgroundClassName`.
- Remover prop `backgroundStyle`.
- Manter `simplified`.
- Manter os dois `sectionClassName` fixos:
  - Home simplificada: `relative overflow-hidden`
  - Sobre default: `relative overflow-hidden border-b border-[rgba(201,169,110,0.18)]`

Resultado esperado:

- A Home continua usando a versao simplificada.
- O Sobre continua usando a versao completa.
- Nenhuma variante ou background dinamico volta ao componente.

### 5. Remover `backgroundStyle` de `services-page-content.tsx`

Estado atual:

- `ServicesMainSection`, `ServicesCtaSection` e `ServicesStructuredApproachSection` aceitam `backgroundStyle`, mas `ServicesPageContent` chama todas sem parametro.
- `ServicesCtaSection` ja tem background proprio fixo com imagem e `bg-[var(--color-noir)]`.
- As demais secoes usam o fundo padrao da pagina.

Ação:

- Remover `ServicesPageSectionProps` se ele ficar sem uso.
- Remover prop `backgroundStyle` das tres secoes.
- Remover `sectionBackgroundClassName`.
- Remover import de `site-style`.
- Fixar classes equivalentes:
  - Lista de servicos: sem classe extra de background.
  - CTA: manter `relative isolate overflow-hidden bg-[var(--color-noir)] ...`.
  - Abordagem estruturada: sem classe extra de background.

Resultado esperado:

- Pagina de servicos permanece visualmente igual.
- Background da CTA continua fixo porque e parte do design final.

### 6. Remover `backgroundStyle` de `contact-section.tsx`

Estado atual:

- `ContactSection` recebe `backgroundStyle = "none"`.
- Nenhum uso conhecido passa valor explicito.

Ação:

- Remover import de `SectionBackgroundStyle`.
- Remover import de `getSectionBackgroundClassName`.
- Remover prop `backgroundStyle`.
- Fixar `className="py-16 sm:py-18 md:py-20 lg:py-24"`.

Resultado esperado:

- Secao de contato continua no fundo padrao da pagina.

### 7. Remover `site-style.ts`

Depois que nenhum componente importar `site-style.ts`, rodar:

```bash
rg -n "site-style|SectionBackgroundStyle|getSectionBackgroundClassName|HomeSectionVariant|SiteSectionVariant|HeroDividerStyle|DEFAULT_SITE_PALETTE" src app
```

Se nao houver consumidores:

- Remover `src/components/site-style.ts`.

Se sobrar algum consumidor real:

- Avaliar se deve receber estilo fixo local ou se precisa de um helper mais especifico.

## Ordem Recomendada

1. `about-book-section.tsx`
2. `about-presence-section.tsx`
3. `shared-profile-intro-section.tsx`
4. `services-page-content.tsx`
5. `contact-section.tsx`
6. `site-style.ts`

Essa ordem reduz risco porque comeca pelos componentes ja limpos de variantes e deixa os componentes maiores por ultimo.

## Verificacao

Nao rodar `build` sem pedido explicito.

Verificacoes recomendadas:

```bash
rg -n "backgroundStyle|SectionBackgroundStyle|getSectionBackgroundClassName|from \"\\./site-style\"|site-style" src app
npm run lint
npm run typecheck
```

Critérios de aceite:

- Nenhum componente recebe `backgroundStyle`.
- Nenhum componente importa `site-style.ts`.
- `site-style.ts` foi removido ou ficou sem necessidade.
- FAQ continua com background local proprio.
- Presenca/atuacao continua com fade/background local proprio.
- Lint e typecheck passam sem erros.

## Riscos E Mitigacoes

- Risco: remover um background que ainda era visualmente necessario.
  Mitigacao: preservar backgrounds locais ja fixos, especialmente FAQ, CTA de servicos e fade da presenca.

- Risco: alterar classes por limpar interpolacoes.
  Mitigacao: trocar apenas a parte dinamica que hoje retorna string vazia; manter o restante da classe literalmente igual.

- Risco: remover uma API ainda usada por alguma pagina.
  Mitigacao: rodar busca por `backgroundStyle=` antes da edicao e de novo antes de remover `site-style.ts`.

- Risco: confundir `backgroundStyle` antigo com estilos fixos aprovados.
  Mitigacao: remover somente a API dinamica; nao remover `bg-*`, overlays ou gradients que estao diretamente no componente como parte do design final.
