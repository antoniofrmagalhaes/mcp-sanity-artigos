# Auditoria de estabilidade: GTM e Meta Pixel

<section>
  <p><strong>Data:</strong> 2026-05-11</p>
  <p><strong>Escopo:</strong> validação documental da implementação atual de tracking em <code>src/components/tracking-loader.client.tsx</code>, com integração no layout raiz e consentimento local.</p>
  <p><strong>Conclusão curta:</strong> a implementação está estável para uma estratégia de <em>basic consent mode</em>, porque bloqueia GTM, Google Ads e Meta Pixel até o usuário aceitar cookies. Há dois pontos de melhoria documentados: o uso de <code>gtag('consent', 'update')</code> junto de GTM não é a abordagem preferida pelo guia de Consent Mode para templates GTM, e o Meta Pixel não possui fallback <code>noscript</code>, o que é aceitável sob bloqueio por consentimento, mas diverge do snippet base tradicional.</p>
</section>

## Objetivo

Checar se a implementação atual de Google Tag Manager e Meta Pixel está alinhada com documentação estável/recomendada dos fornecedores e com a estrutura atual do projeto.

## Escopo avaliado

- `src/components/tracking-loader.client.tsx`
- `app/layout.tsx`
- `src/lib/cookie-consent.ts`
- Documentação local do Next.js em `node_modules/next/dist/docs/01-app/03-api-reference/02-components/script.md`
- Documentação oficial Google Tag Manager / Google Consent Mode
- Documentação Meta acessível publicamente para setup do Meta Pixel

## Fontes documentais

<ul>
  <li>Next.js local docs: <code>next/script</code> permite <code>afterInteractive</code> para scripts que carregam após hidratação parcial, e cita tag managers/analytics como bons candidatos para essa estratégia.</li>
  <li>Google Tag Manager Help: o container web usa ID iniciado por <code>GTM</code>, snippet <code>gtm.js</code> e fallback <code>noscript</code> com iframe.</li>
  <li>Google Consent Mode: existem os modos basic e advanced; no basic, tags ficam bloqueadas até interação com banner e, se houver consentimento, carregam e enviam estados de consentimento.</li>
  <li>Google Consent Mode setup: para GTM, a documentação recomenda APIs específicas de template, como <code>setDefaultConsentState</code> e <code>updateConsentState</code>, em vez de depender de <code>gtag('consent','update')</code> dentro do fluxo GTM.</li>
  <li>Meta Help Center: o setup do Meta Pixel é feito via Events Manager, com opção de instalação manual e eventos no site. O snippet base público tradicional inicializa <code>fbq</code>, chama <code>init</code> e registra <code>PageView</code>.</li>
</ul>

Referências externas usadas:

- [Google Tag Manager Help: Install a web container](https://support.google.com/tagmanager/answer/14847097?hl=en-GB)
- [Google for Developers: Consent mode overview](https://developers.google.com/tag-platform/security/concepts/consent-mode?hl=en)
- [Google for Developers: Set up consent mode on websites](https://developers.google.com/tag-platform/security/guides/consent)
- [Meta Help Center: Set up and install the Meta Pixel](https://www.facebook.com/help/messenger-app/952192354843755/)

## Evidências do código

<table>
  <thead>
    <tr>
      <th>Área</th>
      <th>Evidência local</th>
      <th>Leitura</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Integração global</td>
      <td><code>app/layout.tsx:4-6</code> importa o loader; <code>app/layout.tsx:113-115</code> renderiza <code>TrackingLoader</code> no layout raiz.</td>
      <td>O tracking fica disponível globalmente, alinhado ao requisito de tag em todas as páginas.</td>
    </tr>
    <tr>
      <td>Consentimento</td>
      <td><code>src/lib/cookie-consent.ts:4</code> define <code>accepted</code> e <code>essential</code>; <code>src/components/tracking-loader.client.tsx:78</code> só considera tracking permitido quando consentimento é <code>accepted</code>.</td>
      <td>Modelo simples: aceitar tudo ou manter apenas essenciais.</td>
    </tr>
    <tr>
      <td>Bloqueio antes do consentimento</td>
      <td><code>src/components/tracking-loader.client.tsx:177</code> retorna <code>null</code> se não houver consentimento aceito ou ativação client-side.</td>
      <td>Compatível com basic consent mode: tags não carregam antes da aceitação.</td>
    </tr>
    <tr>
      <td>GTM</td>
      <td><code>src/components/tracking-loader.client.tsx:70</code> valida prefixo <code>GTM-</code>; <code>183-207</code> injeta snippet e fallback <code>noscript</code>.</td>
      <td>Compatível com o snippet GTM, com adaptação Next via <code>next/script</code>.</td>
    </tr>
    <tr>
      <td>Google Ads fallback</td>
      <td><code>src/components/tracking-loader.client.tsx:72</code> valida prefixo <code>AW-</code>; <code>209-229</code> carrega <code>gtag/js</code> apenas quando não há GTM.</td>
      <td>Evita duplicar Google tag quando o container GTM está presente.</td>
    </tr>
    <tr>
      <td>Meta Pixel</td>
      <td><code>src/components/tracking-loader.client.tsx:232-249</code> injeta bootstrap <code>fbq</code>, concede consentimento, inicializa o pixel; <code>149-167</code> dispara <code>PageView</code> após readiness e mudança de rota.</td>
      <td>Compatível com SPA e consentimento aceito; difere do snippet base por não disparar PageView inline e não incluir <code>noscript</code>.</td>
    </tr>
  </tbody>
</table>

## Matriz de aderência

<table>
  <thead>
    <tr>
      <th>Item</th>
      <th>Status</th>
      <th>Base documental</th>
      <th>Comentário técnico</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>next/script</code> com <code>afterInteractive</code></td>
      <td><strong>Aderente</strong></td>
      <td>Next local docs indicam <code>afterInteractive</code> para scripts que carregam após hidratação e citam tag managers/analytics como exemplos.</td>
      <td>A implementação usa componente client e <code>strategy="afterInteractive"</code>, evitando APIs instáveis como <code>worker</code>.</td>
    </tr>
    <tr>
      <td>GTM web container</td>
      <td><strong>Aderente com adaptação</strong></td>
      <td>Google orienta snippet no <code>head</code> e fallback imediatamente após abertura do <code>body</code>.</td>
      <td>Como há consentimento basic, o snippet não pode ser injetado no HTML inicial. A adaptação client-side é coerente com bloqueio pré-consentimento.</td>
    </tr>
    <tr>
      <td>Basic Consent Mode</td>
      <td><strong>Aderente</strong></td>
      <td>Google define basic como tags bloqueadas até interação com banner; sem consentimento, tags não disparam.</td>
      <td>O código só renderiza tracking quando <code>consent === "accepted"</code>.</td>
    </tr>
    <tr>
      <td>Consent Mode específico para GTM</td>
      <td><strong>Parcial</strong></td>
      <td>Google recomenda APIs de template GTM, como <code>setDefaultConsentState</code> e <code>updateConsentState</code>, quando o consentimento é gerenciado via GTM.</td>
      <td>O código usa <code>gtag('consent', ...)</code>. Como o container só carrega após aceite, isso não quebra o basic mode, mas não é o caminho mais robusto se o projeto passar a administrar consentimento dentro do GTM.</td>
    </tr>
    <tr>
      <td>Meta Pixel base</td>
      <td><strong>Aderente com adaptação SPA</strong></td>
      <td>Meta orienta criação pelo Events Manager e instalação manual quando necessário; o snippet base usa <code>fbq('init')</code> e eventos no site.</td>
      <td>A implementação inicializa <code>fbq</code> após consentimento e controla <code>PageView</code> por rota, evitando duplicidade em app client-side.</td>
    </tr>
    <tr>
      <td>Fallback <code>noscript</code> do Meta Pixel</td>
      <td><strong>Não implementado por decisão de consentimento</strong></td>
      <td>O snippet base tradicional inclui imagem <code>noscript</code> para PageView.</td>
      <td>Inserir <code>noscript</code> estático poderia disparar sem consentimento em navegadores sem JS. Para basic consent estrito, a ausência é defensável.</td>
    </tr>
  </tbody>
</table>

## Riscos e mitigação

<table>
  <thead>
    <tr>
      <th>Risco</th>
      <th>Impacto</th>
      <th>Mitigação recomendada</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>GTM gerenciar consentimento internamente no futuro</td>
      <td>O uso de <code>gtag('consent','update')</code> fora de template GTM pode não ser processado na ordem ideal.</td>
      <td>Se o consentimento migrar para GTM, criar template de consentimento usando <code>setDefaultConsentState</code> e <code>updateConsentState</code>.</td>
    </tr>
    <tr>
      <td>Expectativa de medição sem JS para Meta Pixel</td>
      <td>Usuários sem JavaScript não geram fallback de PageView.</td>
      <td>Manter como está para consentimento estrito; só adicionar <code>noscript</code> se houver base legal/decisão explícita para fallback sem banner JS.</td>
    </tr>
    <tr>
      <td>IDs vazios no ambiente local</td>
      <td>Scripts não carregam enquanto <code>NEXT_PUBLIC_GTM_ID</code>, <code>NEXT_PUBLIC_META_PIXEL_ID</code> e/ou <code>NEXT_PUBLIC_GOOGLE_ADS_ID</code> estiverem vazios.</td>
      <td>Configurar IDs reais no ambiente de deploy. O código já ignora placeholders e IDs inválidos.</td>
    </tr>
  </tbody>
</table>

## Recomendações

1. Manter a implementação atual como estável para a estratégia vigente: basic consent mode com bloqueio total antes do aceite.
2. Documentar que o GTM não deve conter tags que disparem fora das regras de consentimento esperadas.
3. Se o projeto exigir advanced consent mode, alterar a arquitetura: carregar Google tags com defaults negados antes do aceite e aceitar pings sem cookies.
4. Se consentimento passar a ser controlado dentro do GTM, implementar template GTM com APIs específicas de consentimento.
5. Validar em ambiente com IDs reais usando Google Tag Assistant e Meta Pixel Helper/Events Manager, sem rodar `build` localmente sem solicitação explícita.

## Veredito

<aside>
  <p><strong>Status:</strong> estável com ressalvas documentadas.</p>
  <p><strong>Classificação:</strong> aderente para basic consent mode; parcialmente aderente para uma estratégia GTM-native de Consent Mode; aderente para Meta Pixel client-side pós-consentimento em SPA.</p>
</aside>
