# Nathalia Valadares Site Design

Este documento define o core visual do site Nathalia Valadares com base em um sistema de marketing dark, tipografico e editorial inspirado no canvas da Framer. Ele deve orientar escolhas de cor, tipografia, layout, componentes, estados e ritmo visual quando a interface final seguir essa direcao.

## Direcao Visual

- Superficie principal escura: o site deve partir de um canvas quase preto, sem alternancia para light mode.
- Linguagem de poster: uma afirmacao forte por faixa, com headlines grandes, brancas e muito comprimidas por letter-spacing negativo.
- Cromia contida: preto, branco, cinzas de superficie e um unico azul de acento funcional.
- Gradientes como cartoes: atmosferas magenta, violeta, laranja e coral aparecem em cards individuais, nao como fundo de secoes inteiras.
- CTAs em pill: a forma primaria de acao e sempre arredondada, com pill branco para acao principal e pill carvao para secundaria.
- Corpo com voz tecnica refinada: Inter Variable com variantes OpenType ativadas para dar personalidade sem ruido visual.

## Tokens De Cor

### Marca E Acento

| Token                 | Valor     | Uso                                                       |
| --------------------- | --------- | --------------------------------------------------------- |
| `--color-primary`     | `#ffffff` | Headlines, textos principais e superficie do CTA primario |
| `--color-accent-blue` | `#0099ff` | Links, foco, selecao e halos funcionais                   |
| `--color-on-primary`  | `#050505` | Texto sobre CTA branco                                    |

### Superficies

| Token                    | Valor                       | Uso                                                        |
| ------------------------ | --------------------------- | ---------------------------------------------------------- |
| `--color-canvas`         | `#050403`                   | Fundo padrao de hero, corpo, FAQ, pricing e footer         |
| `--color-surface-1`      | `#171717`                   | Cards, botoes secundarios, mockups e tiles                 |
| `--color-surface-2`      | `#242424`                   | Cards destacados, tabs selecionadas e superficies elevadas |
| `--color-hairline`       | `rgba(255, 255, 255, 0.14)` | Bordas de inputs, cards e tabelas                          |
| `--color-hairline-soft`  | `rgba(255, 255, 255, 0.08)` | Divisorias discretas de FAQ, footer e linhas densas        |
| `--color-inverse-canvas` | `#ffffff`                   | Superficies claras pontuais embutidas em previews          |

### Texto

| Token               | Valor     | Uso                                                |
| ------------------- | --------- | -------------------------------------------------- |
| `--color-ink`       | `#ffffff` | Titulos, chamadas e corpo enfatizado               |
| `--color-ink-muted` | `#999999` | Metadados, subtitulos, labels e textos secundarios |

### Semantica

| Token                      | Valor     | Uso                                |
| -------------------------- | --------- | ---------------------------------- |
| `--color-semantic-success` | `#22c55e` | Checkmarks e confirmacoes pontuais |

### Gradientes Assinatura

| Token                      | Valor Base | Uso                    |
| -------------------------- | ---------- | ---------------------- |
| `--color-gradient-magenta` | `#ff3fb4`  | Card spotlight magenta |
| `--color-gradient-violet`  | `#7c3cff`  | Card spotlight violeta |
| `--color-gradient-orange`  | `#ff8a1f`  | Card spotlight laranja |
| `--color-gradient-coral`   | `#ff5f6d`  | Card spotlight coral   |

Gradientes devem ser usados como superficies de cards atmosfericos. Nao aplicar gradiente como background de pagina ou secao inteira.

## Tipografia

### Familias

| Papel   | Familia                                                         | Uso                                           |
| ------- | --------------------------------------------------------------- | --------------------------------------------- |
| Display | `GT Walsheim Medium`, `Mona Sans`, `Geist`, `Inter`, sans-serif | Headlines grandes e titulos de impacto        |
| Corpo   | `Inter Variable`, `Inter`, sans-serif                           | Corpo, navegacao, formularios, metadados e UI |

Para corpo e UI, habilitar as variantes OpenType:

```css
font-feature-settings: "cv01", "cv05", "cv09", "cv11", "ss03", "ss07", "dlig";
```

Para numeros tabulares, adicionar:

```css
font-variant-numeric: tabular-nums;
```

### Escala

| Token                | Tamanho | Peso  | Line-height | Letter-spacing | Uso                                        |
| -------------------- | ------- | ----- | ----------- | -------------- | ------------------------------------------ |
| `--type-display-xxl` | `110px` | `500` | `0.85`      | `-5.5px`       | Hero principal                             |
| `--type-display-xl`  | `85px`  | `500` | `0.95`      | `-4.25px`      | Aberturas de secao                         |
| `--type-display-lg`  | `62px`  | `500` | `1`         | `-3.1px`       | Subsecao e blocos editoriais               |
| `--type-display-md`  | `32px`  | `500` | `1.13`      | `-1px`         | Titulos de cards                           |
| `--type-headline`    | `22px`  | `700` | `1.2`       | `-0.8px`       | Titulos densos, FAQ e planos               |
| `--type-subhead`     | `24px`  | `400` | `1.3`       | `-0.01px`      | Leads e cards spotlight                    |
| `--type-body-lg`     | `18px`  | `400` | `1.3`       | `-0.18px`      | Subtitulo de hero e paragrafos de destaque |
| `--type-body`        | `15px`  | `400` | `1.3`       | `-0.15px`      | Corpo padrao                               |
| `--type-body-sm`     | `14px`  | `500` | `1.4`       | `-0.14px`      | Linhas densas, tabelas e cards             |
| `--type-caption`     | `13px`  | `500` | `1.2`       | `-0.13px`      | Eyebrows, footer e metadata                |
| `--type-micro`       | `12px`  | `400` | `1.2`       | `-0.12px`      | Notas e disclaimers                        |
| `--type-button`      | `14px`  | `500` | `1`         | `-0.14px`      | Botoes pill                                |

### Regras Tipograficas

- Display sempre usa tracking negativo forte; reduzir tamanho antes de suavizar o letter-spacing.
- Hierarquia deve vir de tamanho, espacamento e contraste, nao de rampas agressivas de peso.
- Corpo permanece entre `400` e `500`, com `700` reservado para headlines pequenas e densas.
- Line-height deve ser compacto para manter cadencia editorial.

## Espacamento

| Token               | Valor  | Uso                                |
| ------------------- | ------ | ---------------------------------- |
| `--spacing-hair`    | `1px`  | Bordas e divisorias                |
| `--spacing-xxs`     | `4px`  | Ajustes finos                      |
| `--spacing-xs`      | `8px`  | Gaps internos pequenos             |
| `--spacing-sm`      | `12px` | Gaps de UI                         |
| `--spacing-md`      | `15px` | Padding de cards menores e gutters |
| `--spacing-lg`      | `20px` | Padding padrao e gaps de grid      |
| `--spacing-xl`      | `30px` | Padding de cards spotlight         |
| `--spacing-xxl`     | `40px` | Separacao de grupos grandes        |
| `--spacing-section` | `96px` | Respiro vertical de secoes         |

## Layout

- Container maximo: `1199px`.
- Gutter desktop: `30px`.
- Hero e secoes principais vivem no canvas escuro.
- Card grids usam 2 colunas no desktop e 1 coluna abaixo de `810px`.
- Secoes devem ser separadas por ritmo e troca de modulo, nao por fundos claros.
- O canvas preto e o principal espaco em branco do sistema.

## Raios

| Token           | Valor    | Uso                              |
| --------------- | -------- | -------------------------------- |
| `--radius-xs`   | `4px`    | Chips e utilidades               |
| `--radius-sm`   | `6px`    | Tags e badges                    |
| `--radius-md`   | `10px`   | Inputs e itens de lista          |
| `--radius-lg`   | `15px`   | Cards menores e thumbnails       |
| `--radius-xl`   | `20px`   | Cards principais e tiles         |
| `--radius-xxl`  | `30px`   | Spotlight cards e paineis amplos |
| `--radius-pill` | `100px`  | CTAs e tabs                      |
| `--radius-full` | `9999px` | Avatares e botoes circulares     |

## Elevacao

| Nivel | Tratamento                                    | Uso                        |
| ----- | --------------------------------------------- | -------------------------- |
| `0`   | Sem sombra e sem borda                        | Texto montado no canvas    |
| `1`   | `--color-surface-1` sobre canvas              | Cards e botoes secundarios |
| `2`   | Top edge claro + sombra preta suave           | Cards flutuantes e mockups |
| `3`   | Ring azul `rgba(0, 153, 255, 0.15) 0 0 0 1px` | Foco e selecao             |

Sombras recomendadas:

```css
--shadow-light-edge: inset 0 0.5px 0 rgba(255, 255, 255, 0.1), 0 10px 30px rgba(0, 0, 0, 0.25);
--shadow-focus-blue: 0 0 0 1px rgba(0, 153, 255, 0.15);
```

## Componentes

### `button-primary`

- Fundo: `--color-primary`.
- Texto: `--color-on-primary`.
- Tipografia: `--type-button`.
- Padding: `10px 15px`.
- Raio: `--radius-pill`.
- Altura minima: `44px`.
- Pressionado: leve reducao de escala.

### `button-secondary`

- Fundo: `--color-surface-1`.
- Texto: `--color-ink`.
- Tipografia: `--type-button`.
- Padding: `10px 15px`.
- Raio: `--radius-pill`.
- Altura minima: `44px`.

### `button-translucent`

- Fundo: `--color-surface-2`.
- Texto: `--color-ink`.
- Padding: `8px 14px`.
- Raio: `--radius-xxl`.
- Uso: superficies com gradiente ou previews visuais.

### `button-icon-circular`

- Tamanho: `40px` desktop, `44px` touch.
- Fundo: `--color-surface-1`.
- Texto: `--color-ink`.
- Raio: `--radius-full`.

### `text-input`

- Fundo: `--color-surface-1`.
- Texto: `--color-ink`.
- Borda: `1px solid --color-hairline`.
- Tipografia: `--type-body`.
- Padding: `10px 14px`.
- Raio: `--radius-md`.
- Foco: `--shadow-focus-blue`.

### `content-card`

- Fundo: `--color-surface-1`.
- Texto: `--color-ink`.
- Raio: `--radius-xl`.
- Padding: `20px` a `24px`.
- Borda opcional: `1px solid --color-hairline-soft`.

### `featured-card`

- Fundo: `--color-surface-2`.
- Texto: `--color-ink`.
- Raio: `--radius-xl`.
- Padding: `24px`.
- Uso: card com enfase por superficie, nao por cor cromatica.

### `gradient-spotlight-card`

- Fundo: gradiente baseado em `--color-gradient-violet`, `--color-gradient-magenta`, `--color-gradient-orange` ou `--color-gradient-coral`.
- Texto: `--color-ink`.
- Tipografia: `--type-subhead`.
- Raio: `--radius-xxl`.
- Padding: `32px`.
- Uso: tiles de destaque dentro de grids escuros.

## Navegacao

- Altura: `56px`.
- Fundo: `--color-canvas`.
- Texto: `--color-ink`.
- Links centrais em `--type-body-sm`.
- Acoes a direita: `button-secondary` e `button-primary`.
- Abaixo de `810px`, links colapsam para menu e o CTA primario permanece visivel.

## Footer

- Fundo: `--color-canvas`.
- Texto: `--color-ink-muted`.
- Tipografia: `--type-caption`.
- Padding: `64px 32px`.
- Estrutura: logo ou assinatura a esquerda e colunas densas de links.

## Responsivo

| Breakpoint | Largura        | Comportamento                                                            |
| ---------- | -------------- | ------------------------------------------------------------------------ |
| Desktop    | `1199px`       | Layout padrao e grids 2-up                                               |
| Tablet     | `810px`        | Nav colapsa e grids reduzem                                              |
| Mobile     | `809px` abaixo | Uma coluna, headlines reduzidas e controles com area de toque preservada |

Escala sugerida para display:

- Desktop: `110px`, `85px`, `62px`.
- Tablet: aproximar de `62px` mantendo tracking proporcional.
- Mobile: aproximar de `32px` a `44px` mantendo tracking negativo.

## Regras De Uso

### Fazer

- Usar `--color-canvas` como superficie dominante.
- Manter CTAs em pill.
- Usar azul apenas para foco, links e selecao.
- Colocar no maximo um ou dois cards spotlight em uma pagina longa.
- Preservar Inter Variable com variantes OpenType.
- Marcar hierarquia por superficie: canvas, surface-1 e surface-2.

### Evitar

- Nao criar light mode para a pagina principal.
- Nao usar azul como fundo de CTA ou bloco decorativo.
- Nao aplicar gradiente em secoes inteiras.
- Nao usar mais de um acento cromatico funcional.
- Nao suavizar demais o tracking das headlines.
- Nao criar botoes retangulares quando a acao pede pill.

## Exemplo De Tokens CSS

```css
:root {
  --color-primary: #ffffff;
  --color-on-primary: #050505;
  --color-accent-blue: #0099ff;
  --color-canvas: #050403;
  --color-surface-1: #171717;
  --color-surface-2: #242424;
  --color-hairline: rgba(255, 255, 255, 0.14);
  --color-hairline-soft: rgba(255, 255, 255, 0.08);
  --color-ink: #ffffff;
  --color-ink-muted: #999999;
  --color-semantic-success: #22c55e;
  --color-gradient-magenta: #ff3fb4;
  --color-gradient-violet: #7c3cff;
  --color-gradient-orange: #ff8a1f;
  --color-gradient-coral: #ff5f6d;

  --radius-xs: 4px;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 15px;
  --radius-xl: 20px;
  --radius-xxl: 30px;
  --radius-pill: 100px;
  --radius-full: 9999px;

  --shadow-light-edge: inset 0 0.5px 0 rgba(255, 255, 255, 0.1), 0 10px 30px rgba(0, 0, 0, 0.25);
  --shadow-focus-blue: 0 0 0 1px rgba(0, 153, 255, 0.15);
}
```
