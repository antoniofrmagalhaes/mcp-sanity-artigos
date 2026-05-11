# Relatório Técnico - Investigação Lighthouse (Home)

Data: 22/04/2026  
Escopo: rota `/` (home)  
Formato: diagnóstico técnico com plano de ação

## 1) Objetivo

Identificar as causas principais do score de Performance 82 no Lighthouse (com destaque para `LCP 4.2s` e `TBT 240ms`) e propor ações priorizadas para elevar o desempenho da home.

## 2) Escopo

- Página inicial (`/`), incluindo layout global aplicado na rota.
- Componentes e assets com potencial impacto em LCP/TBT.
- Sem alteração de código nesta etapa (apenas investigação e relatório).

## 3) Método e fontes de evidência

- Métricas de referência informadas no print do Lighthouse:
  - Performance: 82
  - FCP: 1.1s
  - LCP: 4.2s
  - TBT: 240ms
  - CLS: 0
  - Speed Index: 1.7s
- Inspeção estática de código e estrutura do projeto.
- Levantamento de peso de assets locais.
- Rastreabilidade via arquivos/linhas e comandos usados.

## 4) Achados

<table>
  <thead>
    <tr>
      <th>Severidade</th>
      <th>Achado</th>
      <th>Evidência</th>
      <th>Impacto esperado</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Alta</td>
      <td>Hero da home usa vídeo de fundo (`/C0113_compressed.mp4`) com arquivo grande (~41MB).</td>
      <td><code>src/content/site-content.ts:626</code> + <code>public/C0113_compressed.mp4</code> (~41MB)</td>
      <td>Aumenta custo de mídia na dobra inicial e pode atrasar pintura do maior elemento em cenários reais (principalmente conexões médias/CPU limitada).</td>
    </tr>
    <tr>
      <td>Alta</td>
      <td>Múltiplos componentes client-side pesados e interativos renderizados na home (incluindo 2 carrosséis com Swiper).</td>
      <td><code>src/components/home-testimonial-carousel-section.tsx:1-8</code>, <code>src/components/home-article-preview-carousel-section.tsx:1-9</code></td>
      <td>Mais JS para parse/execute/hidratação, elevando TBT (240ms no relatório).</td>
    </tr>
    <tr>
      <td>Alta</td>
      <td>Elementos globais client-side no layout carregam em toda rota, inclusive home (header interativo, botão WhatsApp, tracking).</td>
      <td><code>app/layout.tsx:112-122</code></td>
      <td>Eleva trabalho no main-thread logo após interação inicial, pressionando TBT/TTI.</td>
    </tr>
    <tr>
      <td>Média</td>
      <td>Tracking de terceiros (GTM/Ads/Meta Pixel) é injetado no layout global.</td>
      <td><code>src/components/tracking-loader.client.tsx:45-109</code></td>
      <td>Pode adicionar tarefas longas e contenção de CPU em dispositivos móveis, piorando TBT e estabilidade de performance entre execuções.</td>
    </tr>
    <tr>
      <td>Média</td>
      <td>Componente de WhatsApp contém múltiplos efeitos, listeners de scroll e <code>console.log</code> em runtime.</td>
      <td><code>src/components/whatsapp-floating-button.tsx:35</code>, <code>:41</code>, <code>:44</code>, <code>:50</code>, <code>:55</code>, <code>:60-71</code></td>
      <td>Contribui para custo contínuo no thread principal; logs e listeners aumentam ruído de execução.</td>
    </tr>
    <tr>
      <td>Média</td>
      <td>LCP alto com FCP bom sugere gargalo no elemento principal da dobra (não no início da pintura).</td>
      <td>Métricas: FCP 1.1s vs LCP 4.2s</td>
      <td>Indicativo de atraso no conteúdo mais relevante da hero (render completo/estilização/decodificação/competição de CPU).</td>
    </tr>
  </tbody>
</table>

## 5) Leitura técnica do problema

- O cenário mostra **início rápido** (`FCP 1.1s`) e **finalização da dobra lenta** (`LCP 4.2s`).
- Isso é compatível com:
  - carga visual pesada na hero (vídeo de fundo grande);
  - competição do main-thread com JS de hidratação e scripts terceiros;
  - custo extra de componentes interativos client-side logo no primeiro viewport.
- `CLS 0` confirma que o problema principal **não** é instabilidade de layout.

## 6) Riscos e mitigação

<table>
  <thead>
    <tr>
      <th>Risco</th>
      <th>Probabilidade</th>
      <th>Impacto</th>
      <th>Mitigação</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Alterar hero pode reduzir percepção premium da marca.</td>
      <td>Média</td>
      <td>Alto</td>
      <td>Manter vídeo apenas em condições ideais e adotar fallback estático otimizado na dobra inicial.</td>
    </tr>
    <tr>
      <td>Defer/lazy de blocos pode alterar comportamento visual do carregamento.</td>
      <td>Média</td>
      <td>Médio</td>
      <td>Aplicar carregamento progressivo com placeholders e testes visuais mobile/desktop.</td>
    </tr>
    <tr>
      <td>Redução de tags de marketing impactar mensuração.</td>
      <td>Baixa</td>
      <td>Médio</td>
      <td>Manter tags, mas atrasar carga não crítica e validar eventos essenciais após ajuste.</td>
    </tr>
  </tbody>
</table>

## 7) Recomendações priorizadas

### Prioridade P0 (maior retorno imediato)

1. Reduzir custo da hero inicial:
   - usar imagem estática otimizada como estado inicial da dobra (AVIF/WebP),
   - manter vídeo como enhancement tardio (após idle/interação ou abaixo da dobra).
2. Diminuir JS crítico na home:
   - lazy-load dos carrosséis (`Swiper`) fora da dobra,
   - manter HTML estático inicial para conteúdo não essencial.
3. Limpar runtime do botão WhatsApp:
   - remover `console.log`,
   - adiar montagem até `requestIdleCallback`/interação do usuário.

### Prioridade P1

1. Revisar estratégia de tracking para reduzir custo no carregamento inicial (manter `afterInteractive`, mas postergar inicializações não essenciais).
2. Avaliar split de componentes do layout para que interatividade global não concorra com o LCP da home.

### Prioridade P2

1. Rodar bateria comparativa (antes/depois) com 3 execuções mobile e 3 desktop para medir variância real.
2. Definir budget de performance para impedir regressão (LCP, TBT e JS transferido).

## 8) Meta de melhoria (alvo)

- LCP: de 4.2s para <= 2.5s
- TBT: de 240ms para <= 150ms
- Score de Performance: de 82 para >= 90

## 9) Rastreabilidade

- `app/layout.tsx:112-122` (carga global de componentes client-side)
- `src/components/home-hero.tsx:214-220` (hero com mídia de fundo)
- `src/components/home-hero-background-media.tsx:46-56` (vídeo no componente client)
- `src/content/site-content.ts:626` (fonte do vídeo `/C0113_compressed.mp4`)
- `src/components/home-testimonial-carousel-section.tsx:1-8` (Swiper + CSS)
- `src/components/home-article-preview-carousel-section.tsx:1-9` (Swiper + CSS)
- `src/components/tracking-loader.client.tsx:45-109` (scripts terceiros)
- `src/components/whatsapp-floating-button.tsx:35-71` (logs + effects + listener)
- `public/C0113_compressed.mp4` (~41MB)
