# Component Variant Cleanup Plan

## Objective

Registrar os componentes em `src/components` que ainda carregam variantes visuais antigas do fluxo de escolha do cliente e definir o plano de refatoracao para promover a variante atualmente ativa ao componente final, sem alterar layout, comportamento ou funcionalidade.

## Scope

Escopo avaliado:

- `src/components/home-testimonial-carousel-section.tsx`
- `src/components/about-book-section.tsx`
- `src/components/about-presence-section.tsx`
- `src/components/shared-profile-intro-section.tsx`
- `src/components/site-style.ts` como arquivo de suporte relacionado

Fora do escopo desta etapa:

- Alterar codigo de componentes.
- Remover ou alterar `src/components/site-style.ts`.
- Rodar build.

## Method And Evidence Sources

Evidencias coletadas por leitura local e comandos Git:

- `rg --files src/components`
- `rg -n "variant|VARIANT|data-layout-variant|HomeSectionVariant|v[0-9]+|Default[A-Z]|function [A-Z][A-Za-z0-9]+\\(|const [A-Z0-9_]+_VARIANT" src/components`
- `rg -n "HomeTestimonialCarouselSection|AboutPresenceSection|AboutBookSection|SharedProfileIntroSection|variant=|backgroundStyle=" src app`
- `git log --oneline -- src/components/home-testimonial-carousel-section.tsx`
- `git log --oneline -- src/components/about-book-section.tsx`
- `git log --oneline -- src/components/about-presence-section.tsx`
- `git log --oneline -- src/components/shared-profile-intro-section.tsx`

## Findings

<table>
  <thead>
    <tr>
      <th>Prioridade</th>
      <th>Arquivo</th>
      <th>Variante ativa hoje</th>
      <th>Evidencia</th>
      <th>Direcao de refatoracao</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Forte</td>
      <td><code>src/components/home-testimonial-carousel-section.tsx</code></td>
      <td><code>v15</code>, mapeada para <code>divider-stack</code></td>
      <td>
        <code>WarmTestimonialLayout</code> declara 16 layouts nas linhas 14-30.
        <code>warmLayoutByVariant</code> mapeia <code>default</code> e <code>v1</code> a <code>v15</code> nas linhas 32-49.
        <code>HOME_TESTIMONIAL_VARIANT</code> fixa <code>v15</code> na linha 409.
        <code>app/page.tsx</code> usa <code>&lt;HomeTestimonialCarouselSection /&gt;</code> sem prop de variante.
      </td>
      <td>
        Promover o layout <code>divider-stack</code> para a renderizacao direta do card de depoimento.
        Remover <code>HomeSectionVariant</code>, <code>WarmTestimonialLayout</code>, <code>warmLayoutByVariant</code>, <code>HOME_TESTIMONIAL_VARIANT</code> e todos os branches de layouts nao ativos.
        Manter truncamento, expansao, Swiper, autoplay, paginacao e classes finais do layout atual.
      </td>
    </tr>
    <tr>
      <td>Medio/Forte</td>
      <td><code>src/components/about-book-section.tsx</code></td>
      <td><code>default</code></td>
      <td>
        <code>AboutBookVariant</code> aceita <code>default</code>, <code>v1</code>, <code>v2</code>, <code>v3</code> e <code>v9</code> na linha 9.
        A prop <code>variant</code> tem default <code>default</code> nas linhas 44-50.
        O JSX ativo para <code>default</code> comeca na linha 66.
        Branches alternativos aparecem para <code>v1</code>, <code>v2</code>, <code>v3</code> e <code>v9</code> nas linhas 99, 130, 159 e 203.
        <code>app/sobre/page.tsx</code> usa <code>&lt;AboutBookSection /&gt;</code> sem prop de variante.
      </td>
      <td>
        Promover o branch <code>default</code> para a renderizacao direta do componente.
        Remover <code>SiteSectionVariant</code>, <code>AboutBookVariant</code>, <code>normalizeAboutBookVariant</code>, prop <code>variant</code>, <code>safeVariant</code>, <code>isAuthorityBanner</code> e branches <code>v1</code>, <code>v2</code>, <code>v3</code> e <code>v9</code>.
        Manter <code>backgroundStyle</code>, conteudo, imagem, link de compra e classes do branch default.
      </td>
    </tr>
    <tr>
      <td>Medio/Forte</td>
      <td><code>src/components/about-presence-section.tsx</code></td>
      <td><code>default</code>, que renderiza <code>V2DualParallaxGallery</code></td>
      <td>
        <code>AboutPresenceVariant</code> aceita <code>default</code>, <code>v3</code> e <code>v5</code> na linha 10.
        A prop <code>variant</code> tem default <code>default</code> nas linhas 254-260.
        O branch <code>default</code> renderiza <code>V2DualParallaxGallery</code> nas linhas 277-279.
        Branches alternativos renderizam <code>V3SplitVerticalGallery</code> e <code>V5InstitutionalTimeline</code> nas linhas 280-285.
        <code>app/sobre/page.tsx</code> usa <code>&lt;AboutPresenceSection /&gt;</code> sem prop de variante.
      </td>
      <td>
        Promover <code>V2DualParallaxGallery</code> para o corpo direto da secao.
        Remover <code>SiteSectionVariant</code>, <code>AboutPresenceVariant</code>, <code>normalizeAboutPresenceVariant</code>, prop <code>variant</code>, <code>safeVariant</code>, <code>V3SplitVerticalGallery</code> e <code>V5InstitutionalTimeline</code>.
        Manter overlay, estado de item ativo, marquee horizontal duplo e comportamento de abertura de imagem.
      </td>
    </tr>
    <tr>
      <td>Baixo</td>
      <td><code>src/components/shared-profile-intro-section.tsx</code></td>
      <td><code>default</code> no Sobre e modo <code>simplified</code> na Home</td>
      <td>
        <code>ProfileIntroVariant</code> aceita <code>default</code> e <code>v1</code> na linha 10.
        A prop <code>variant</code> tem default <code>default</code> nas linhas 37-45.
        <code>safeVariant</code> e <code>data-layout-variant</code> existem nas linhas 46 e 60.
        <code>app/sobre/page.tsx</code> usa <code>&lt;SharedProfileIntroSection /&gt;</code>.
        <code>app/page.tsx</code> usa <code>&lt;SharedProfileIntroSection simplified /&gt;</code>.
      </td>
      <td>
        Manter a dinamica real entre <code>default</code> e <code>simplified</code>, pois o componente e compartilhado entre Sobre e Home.
        Remover somente o resquicio de variante versionada: <code>SiteSectionVariant</code>, <code>ProfileIntroVariant</code>, <code>normalizeProfileIntroVariant</code>, prop <code>variant</code> e <code>safeVariant</code>.
        Preservar a prop <code>simplified</code> e os branches de conteudo/imagem/classe derivados dela.
      </td>
    </tr>
    <tr>
      <td>Suporte relacionado</td>
      <td><code>src/components/site-style.ts</code></td>
      <td>N/A</td>
      <td>
        Declara <code>HomeSectionVariant</code> com <code>v1</code> a <code>v15</code> e <code>SiteSectionVariant</code>.
        Ainda e importado pelos componentes candidatos.
      </td>
      <td>
        Nao alterar nesta etapa.
        Revisar por ultimo, depois que os componentes acima nao dependerem mais de variantes versionadas.
      </td>
    </tr>
  </tbody>
</table>

## Action Plan

1. Refatorar `home-testimonial-carousel-section.tsx`.
   - Congelar o layout ativo como `divider-stack`.
   - Inlining do JSX atualmente retornado pelo case `divider-stack`.
   - Remover todos os outros cases e o mapa de variantes.
   - Validar que o HTML final preserva classes, truncamento, expansao e Swiper.

2. Refatorar `about-book-section.tsx`.
   - Promover o branch `default` a renderizacao unica.
   - Remover branches `v1`, `v2`, `v3` e `v9`.
   - Manter `backgroundStyle` porque ainda e uma configuracao funcional independente de variante visual.

3. Refatorar `about-presence-section.tsx`.
   - Promover `V2DualParallaxGallery` a layout unico.
   - Remover `V3SplitVerticalGallery`, `V5InstitutionalTimeline` e normalizacao de variante.
   - Manter estado, overlay e comportamento de ampliacao.

4. Refatorar `shared-profile-intro-section.tsx`.
   - Remover somente o sistema de variantes versionadas.
   - Manter `simplified` como API funcional obrigatoria, pois Home e Sobre usam o componente em modos diferentes.

5. Revisar `src/components/site-style.ts` por ultimo.
   - Confirmar se `HomeSectionVariant` e `SiteSectionVariant` ficaram sem consumidores.
   - Remover ou reduzir tipos somente depois que os componentes acima forem limpos.

## Risks And Mitigations

- Risco: alterar visual por remover branches e promover JSX incorreto.
  Mitigacao: antes de editar cada componente, identificar explicitamente o branch ativo atual e copiar suas classes sem reinterpretar o design.

- Risco: remover API ainda usada fora das paginas principais.
  Mitigacao: rodar busca por usos de cada componente e de `variant=` antes de cada refatoracao.

- Risco: quebrar comportamento client-side em componentes com estado.
  Mitigacao: preservar `"use client"`, estados, callbacks, Swiper e overlay exatamente onde forem usados pelo branch ativo.

- Risco: mexer prematuramente em `site-style.ts`.
  Mitigacao: deixar `site-style.ts` para uma etapa final e so alterar quando os consumidores forem removidos.

## Verification Plan

- Nao rodar `build` sem pedido explicito do piloto.
- Apos cada refatoracao futura, rodar verificacoes permitidas e focadas:
  - `rg -n "variant|VARIANT|data-layout-variant|HomeSectionVariant|SiteSectionVariant|v[0-9]+" src/components/<arquivo>`
  - `npm run lint`, se disponivel e se nao acionar build.
  - Inspecao visual local apenas se o piloto pedir ou se a mudanca exigir validacao de UI.

## Traceability References

- `src/components/home-testimonial-carousel-section.tsx:14`
- `src/components/home-testimonial-carousel-section.tsx:32`
- `src/components/home-testimonial-carousel-section.tsx:409`
- `src/components/about-book-section.tsx:9`
- `src/components/about-book-section.tsx:44`
- `src/components/about-book-section.tsx:66`
- `src/components/about-presence-section.tsx:10`
- `src/components/about-presence-section.tsx:254`
- `src/components/about-presence-section.tsx:277`
- `src/components/shared-profile-intro-section.tsx:10`
- `src/components/shared-profile-intro-section.tsx:37`
- `app/page.tsx`
- `app/sobre/page.tsx`
