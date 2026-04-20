# WORKER - Eject Master

## Missão
Conduzir o eject do sistema de configuração dinâmica, transformando o site em composição estática por componentes, página por página, com rastreabilidade contínua.

## Fonte de Verdade
- Roadmap principal: [`docs/reports/eject-roadmap-master-2026-04-18.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/reports/eject-roadmap-master-2026-04-18.md)
- Branch de trabalho: `master`

## Protocolo de Continuidade
Use este fluxo em toda nova sessão/contexto:
1. Ler somente este worker.
2. Ler o roadmap e identificar o próximo item não concluído.
3. Trabalhar em apenas uma página por contexto para reduzir token.
4. Implementar, validar o resultado visual/estrutural da página.
5. Atualizar o roadmap (checklist + log de progresso).
6. Criar commit do bloco implementado.
7. Atualizar a seção `Estado Atual` deste worker.

## Regra de Escopo por Contexto
Cada contexto deve escolher exatamente um destes escopos:
- Home
- Serviços
- Sobre
- Contato
- Artigos
- Imprensa
- Limpeza final

## Estado Atual
- Última atualização: 2026-04-20
- Bloco atual: Eject concluído e legado arquivado
- Página em execução: nenhuma
- Próxima página sugerida: nenhuma; seguir só com ajustes finos pontuais
- Último commit relacionado ao eject: pendente desta sessão
- Bloqueadores: nenhum

## Context Pack por Página (abrir só o necessário)

### Home
- [`app/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/page.tsx)
- [`app/home-layout/home-layout-renderer.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-layout-renderer.tsx)
- [`app/home-layout/home-section-registry.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-section-registry.tsx)

### Serviços
- [`app/servicos/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/servicos/page.tsx)
- [`app/components/services-page-renderer.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/services-page-renderer.tsx)
- [`app/components/services-page-content.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/services-page-content.tsx)

### Sobre
- [`app/sobre/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/sobre/page.tsx)
- [`app/components/about-page-content.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/about-page-content.tsx)
- [`app/components/about-presence-section.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/about-presence-section.tsx)
- [`app/components/about-book-section.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/about-book-section.tsx)

### Contato
- [`app/contato/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/contato/page.tsx)
- [`app/components/contact-section.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/contact-section.tsx)

### Artigos
- [`app/artigos/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/artigos/page.tsx)
- [`app/components/articles-index-client.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/articles-index-client.tsx)

### Imprensa
- [`app/imprensa/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/imprensa/page.tsx)
- [`app/components/media-appearances-list.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/media-appearances-list.tsx)

### Limpeza final
- [`app/layout.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/layout.tsx)
- [`trash/app/home-layout/home-layout-chrome.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/trash/app/home-layout/home-layout-chrome.tsx)
- [`trash/app/home-layout/context.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/trash/app/home-layout/context.tsx)
- [`trash/app/home-layout/config.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/trash/app/home-layout/config.ts)
- [`trash/app/home-layout/preset.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/trash/app/home-layout/preset.ts)
- [`trash/app/components/configurable-section.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/trash/app/components/configurable-section.tsx)
- [`app/globals.css`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/globals.css)

## Template de Atualização Rápida (copiar ao finalizar um bloco)
Preencher no roadmap (log):
- Data:
- Página/Bloco:
- Alteração:
- Commit:
- Status:

Preencher neste worker (`Estado Atual`):
- Última atualização:
- Bloco atual:
- Página em execução:
- Próxima página sugerida:
- Último commit relacionado ao eject:
- Bloqueadores:
