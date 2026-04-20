# Trash

Arquivos e estruturas movidos durante o eject do sistema dinâmico.

## Movido para cá
- `app/home-layout/*`
- `app/components/configurable-section.tsx`
- `app/components/pattern-preview-control.tsx`
- `app/components/services-page-renderer.tsx`
- `app/components/teste-config-screen.tsx`
- `app/components/privacy-policy-page-content.dynamic.tsx`
- `app/components/about-page-content.legacy.tsx`
- `app/teste-config/page.tsx`

## CSS removido do runtime
- seletores `pattern-preview-*`
- seletores `data-config-*`
- keyframes `home-layout-overlay-in` e `home-layout-drawer-in`
- regras condicionais de footer/header ligadas ao preset

Objetivo: manter o histórico local do sistema antigo sem carregar código morto no app fixo.
