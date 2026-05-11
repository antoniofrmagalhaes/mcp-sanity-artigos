# Plano de Resolucao do LCP da Home

## Objetivo

Reduzir o `Largest Contentful Paint (LCP)` da pagina inicial, atualmente em `4.2 s` no registro apresentado, preservando a qualidade visual do hero e evitando regressao perceptivel na dobra inicial.

## Resultado Esperado

- Levar o `LCP` da home para faixa verde ou, no minimo, abaixo de `2.5 s` em condicoes equivalentes de auditoria.
- Manter `CLS` em `0`.
- Evitar aumento relevante de `Total Blocking Time`.

## Escopo

### Dentro do escopo

- Analise do conteudo acima da dobra da home.
- Hero inicial e sua cadeia critica de renderizacao.
- Imagem principal, video de fundo, sobreposicoes e elementos de destaque do hero.
- Ajustes de carregamento, prioridade, dimensoes, formato e estrategia de hidratacao relacionados ao hero.

### Fora do escopo

- Refatoracao visual ampla da pagina.
- Mudancas de SEO que nao afetem performance critica de renderizacao.
- Otimizacoes profundas nas secoes abaixo da dobra, salvo se influenciam diretamente o carregamento inicial.

## Evidencias Atuais

- Score de performance: `82`.
- `LCP`: `4.2 s`.
- `FCP`: `1.1 s`.
- `Speed Index`: `1.7 s`.
- `TBT`: `240 ms`.
- `CLS`: `0`.

## Contexto Tecnico Observado

- A home monta o hero logo no inicio da pagina em `app/page.tsx`.
- O componente `src/components/home-hero.tsx` usa variante com midia de fundo em tela inicial.
- O componente `src/components/home-hero-background-media.tsx` renderiza uma imagem `priority` com `fill` e, apos hidratacao no cliente, pode habilitar um `video`.
- O hero tambem repete a mesma imagem em um bloco visual lateral com tag `<img>`, o que pode ampliar custo de bytes, decode e disputa por prioridade.

## Hipoteses Prioritarias

1. O elemento de `LCP` e a imagem principal do hero carregada em tela cheia.
2. O asset usado no hero pode estar acima do peso ideal para o viewport inicial.
3. Existe competicao entre a imagem de fundo prioritária e a imagem decorativa lateral.
4. A inicializacao do componente cliente do background pode introduzir custo adicional no caminho critico.
5. O video nao parece ser o gatilho principal do `LCP`, mas sua estrategia atual precisa ser validada para garantir que nao pressione rede, memoria ou pintura apos a hidratacao.

## Plano de Resolucao

### Fase 1 - Confirmacao do elemento de LCP

1. Rodar nova auditoria com detalhe do elemento de `LCP`.
2. Confirmar se o `LCP` e a imagem de fundo, o titulo principal ou outro elemento do hero.
3. Levantar tamanho transferido, dimensoes reais e tempo de decode do asset candidato.

### Fase 2 - Reducao do custo do hero

1. Verificar formato, peso e dimensoes da imagem usada em `content.media.imageSrc`.
2. Trocar o asset por variante mais eficiente, se necessario, com recorte especifico para desktop e mobile.
3. Revisar `sizes`, prioridade e estrategia de entrega da imagem de fundo.
4. Avaliar remocao, adiamento ou simplificacao da imagem decorativa lateral quando ela competir com o asset principal.

### Fase 3 - Simplificacao do caminho critico

1. Validar se `src/components/home-hero-background-media.tsx` precisa permanecer como componente cliente.
2. Separar a decisao de video da renderizacao critica da imagem, se isso reduzir custo de hidratacao.
3. Garantir que o primeiro paint funcional dependa apenas de markup e imagem essenciais.

### Fase 4 - Contencao de efeitos colaterais

1. Revalidar `CLS`, principalmente no hero e no divisor flutuante.
2. Revalidar `TBT`, porque parte da solucao pode mover custo de script.
3. Verificar impacto em mobile, onde a estrategia de midia pode divergir.

## Criterios de Validacao

- `LCP` abaixo de `2.5 s` ou melhora material e consistente frente ao baseline de `4.2 s`.
- Nenhuma regressao em `CLS`.
- `TBT` igual ou melhor que o baseline atual, salvo desvio pequeno e justificado.
- Hero preservado visualmente dentro do padrao atual da pagina.

## Riscos e Mitigacoes

- Risco: perda de qualidade visual no hero.
  Mitigacao: gerar variantes otimizadas com recorte controlado e comparacao visual.

- Risco: melhora em desktop sem melhora real em mobile.
  Mitigacao: medir por viewport e revisar entrega responsiva dos assets.

- Risco: mudar o fluxo do video e introduzir flicker ou troca perceptivel de camada.
  Mitigacao: manter poster/imagem base estavel e ativar video apenas fora do caminho critico.

## Assuncoes

- O screenshot representa uma medicao recente e confiavel da home atual.
- A prioridade do trabalho e performance da pagina inicial, nao uma revisao global do site.
- A implementacao sera feita em etapa posterior, a partir deste plano.

## Traceabilidade

- Requisicao do usuario em 2026-04-20 para registrar plano de resolucao em `docs/archive/todo/`.
- Evidencia visual anexada com auditoria apontando `LCP` de `4.2 s`.
- Codigo observado em `app/page.tsx`, `src/components/home-hero.tsx` e `src/components/home-hero-background-media.tsx`.
