# Roadmap de Eject - Master

Data: 2026-04-18  
Branch alvo: `master`

## Objetivo
Remover o sistema de configuração dinâmica de estilo do runtime e deixar o site totalmente estruturado por componentes estáticos, preservando o visual já validado pelo cliente.

## Escopo
Páginas alvo do eject:
- Home (`/`)
- Serviços (`/servicos`)
- Sobre (`/sobre`)
- Contato (`/contato`)
- Artigos (`/artigos`)
- Imprensa (`/imprensa`)

Base técnica envolvida:
- `app/home-layout/*`
- `app/components/configurable-section.tsx`
- renderizadores que dependem de `useHomeLayout` e `preset`
- `data-config-*` usados apenas pelo mecanismo de configuração

## Diagnóstico Atual da Configuração Dinâmica
- O app inteiro é envolvido por [`HomeLayoutChrome`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-layout-chrome.tsx), que injeta provider, header/footer dinâmicos e painel F1.
- O estado de estilo global e por página vem de [`HomeLayoutProvider`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/context.tsx), com persistência em `localStorage`.
- A home é montada por registry/renderer:
  - [`home-layout-renderer.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-layout-renderer.tsx)
  - [`home-section-registry.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-section-registry.tsx)
- Páginas internas ainda usam preset dinâmico para ordenação/visibilidade:
  - [`services-page-renderer.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/services-page-renderer.tsx)
  - [`about-page-content.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/about-page-content.tsx)
- `SiteHeader` e `SiteFooter` dependem do preset global para variante visual.

## Estratégia de Eject
Ordem recomendada (menor risco de regressão):
1. Congelar baseline visual e estrutural da Home.
2. Ejetar páginas com menor acoplamento de preset (`artigos`, `imprensa`, `contato`).
3. Ejetar páginas com renderização por preset (`servicos`, `sobre`).
4. Ejetar Home e remover `home-layout` da raiz.
5. Limpeza final de tipos/config/preset/contexto não usados.

## Checklist Global
- [x] Definir baseline visual final por página (variante e ordem aprovadas).
- [x] Criar composição estática da Home sem `home-layout-renderer`.
- [x] Remover dependência de `useHomeLayout` de `SiteHeader`.
- [x] Remover dependência de `useHomeLayout` de `SiteFooter`.
- [x] Substituir `ConfigurableSection` por `section` ou wrapper estático.
- [x] Eliminar `data-config-*` que existiam só para preview/config.
- [x] Remover painel F1 e fluxo de import/export de preset.
- [x] Remover persistência `localStorage` relacionada a preset.
- [x] Revisar `globals.css` e apagar seletores órfãos do sistema dinâmico.
- [x] Atualizar documentação técnica ao final do eject.

## Checklist por Página

### Home (`/`)
- [x] Substituir [`app/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/page.tsx) para composição estática de seções.
- [x] Fixar variante final de cada seção hoje controlada por preset.
- [x] Remover dependência de hero background token/divider style dinâmicos.
- [x] Garantir ordem final de seções sem `reorderSections`.
- [x] Remover divisórias condicionais por configuração dinâmica.

### Serviços (`/servicos`)
- [x] Remover [`services-page-renderer.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/trash/app/components/services-page-renderer.tsx) da rota.
- [x] Renderizar `ServicesMainSection` e `ServicesCtaSection` na ordem fixa aprovada.
- [x] Definir `backgroundStyle` fixo para as seções da página.

### Sobre (`/sobre`)
- [x] Remover ordenação/filtragem por `preset.pages.about.sections` arquivando o legado em [`trash/app/components/about-page-content.legacy.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/trash/app/components/about-page-content.legacy.tsx).
- [x] Estruturar sequência estática final aprovada para a página.
- [x] Fixar variantes finais de `aboutPresence` e `aboutBook`.

### Contato (`/contato`)
- [x] Revisar [`contact-section.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/contact-section.tsx) para remover wrapper dependente de configuração.
- [x] Fixar `backgroundStyle` da seção na versão aprovada.

### Artigos (`/artigos`)
- [x] Remover `data-config-*` em [`articles-index-client.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/articles-index-client.tsx).
- [x] Validar que a página não depende de `home-layout` após remoção do provider global.

### Imprensa (`/imprensa`)
- [x] Remover `data-config-*` em [`app/imprensa/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/imprensa/page.tsx).
- [x] Validar consistência visual sem mecanismo de preview.

## Governança do Roadmap
Regra operacional obrigatória:
- A cada alteração de implementação, atualizar este roadmap na seção `Log de Progresso`.
- Não avançar para a próxima página sem marcar checklist da página atual.
- Sempre registrar commit após concluir um bloco implementado.

## Log de Progresso
| Data | Página/Bloco | Alteração | Commit | Status |
| --- | --- | --- | --- | --- |
| 2026-04-18 | Planejamento inicial | Roadmap de eject criado com checklist global + por página | a confirmar | concluído |
| 2026-04-20 | Estrutura compartilhada | Criados componentes estáticos iniciais em `eject/` para layout, header e footer, removendo dependência direta de preset nesses artefatos extraídos | a confirmar | concluído |
| 2026-04-20 | Limpeza final | Layout raiz convertido para shell estático, páginas congeladas segundo `customer-choice.json`, sistema `home-layout` arquivado em `trash/` e seletores dinâmicos removidos do runtime | `d2b472f` | concluído |
