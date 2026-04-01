# Relatório: sistema de configurações do site

Data da análise: 2026-04-01

## Resposta curta

Não. O sistema atual está **razoavelmente organizado para um site institucional pequeno**, mas **ainda não está otimizado nem escalável** para crescer com segurança em conteúdo, novas seções, edição por time não técnico ou múltiplas variações de página.

O projeto hoje está em um estado **híbrido**:

- A estrutura visual e o conteúdo principal do site ficam concentrados em um arquivo local tipado.
- Artigos e imprensa já usam Sanity com API própria.
- Existe um sistema de preview/configuração visual no front, mas ele é local ao navegador e não representa um CMS real para o site institucional.

## Veredito

Classificação geral: **6/10**

- **Manutenibilidade**: 6/10
- **Escalabilidade de conteúdo**: 4/10
- **Escalabilidade estrutural**: 4/10
- **Consistência tipada**: 8/10
- **Flexibilidade editorial**: 3/10
- **Performance**: 7/10

## O que está bom hoje

### 1. Tipagem forte do conteúdo local

O arquivo [`app/content/site-content.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/content/site-content.ts#L1) define tipos explícitos para header, hero, FAQ, serviços, contato e outras áreas. Isso reduz erro básico de shape e dá previsibilidade para os componentes.

### 2. Separação razoável entre seções

A home é composta por componentes independentes em [`app/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/page.tsx#L1), o que ajuda na organização visual e na leitura do fluxo da página.

### 3. Conteúdo dinâmico já existe em parte do sistema

Artigos e imprensa já têm pipeline mais escalável com Sanity, schemas e rotas próprias:

- [`sanity/schemaTypes/index.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/sanity/schemaTypes/index.ts#L1)
- [`app/api/articles/route.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/api/articles/route.ts#L1)

Isso mostra que a base para externalizar conteúdo já existe.

### 4. Há uma camada de preview visual

Os atributos `data-config-*` e o componente [`app/components/pattern-preview-control.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/pattern-preview-control.tsx#L1) permitem experimentar estilos, visibilidade e fundo de seções. Como ferramenta interna de exploração visual, isso é útil.

## Onde o sistema deixa de escalar

### 1. O conteúdo institucional está centralizado em um arquivo monolítico

O arquivo [`app/content/site-content.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/content/site-content.ts#L1) tem **703 linhas** e concentra header, footer, hero, serviços, FAQ, contato e mais.

Problemas práticos:

- alto acoplamento entre áreas sem relação direta;
- maior risco de conflito de merge;
- baixa capacidade de edição paralela;
- qualquer mudança editorial exige deploy;
- o arquivo tende a crescer sem limite.

Isso funciona no começo, mas não é um formato escalável para operação contínua.

### 2. A composição da home é fixa e manual

A home está montada de forma estática em [`app/page.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/page.tsx#L13). A ordem, existência e combinação das seções dependem de código.

Impacto:

- para inserir, remover ou reordenar seções, precisa alterar código;
- não existe page builder, slot registry ou schema de blocos;
- escalar para novas landing pages fica caro.

### 3. Componentes ainda misturam conteúdo configurável com conteúdo hardcoded

Exemplo em [`app/components/hero.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/hero.tsx#L18):

- o `title`, `description` e `cta` vêm de `siteContent`;
- mas o kicker "Advocacia em família e sucessões" está hardcoded;
- a imagem `/hero_no_bg.png` também está hardcoded.

Exemplo em [`app/components/services-page-content.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/services-page-content.tsx#L198):

- "Direcionamento inicial" e "Agendar uma conversa" estão fixos no componente.

Isso reduz a previsibilidade do sistema de configuração: parte do conteúdo é configurável, parte não é.

### 4. O “sistema de configurações” visual não é um sistema persistente de produto

O preview usa `localStorage` para salvar estilo, fundo e visibilidade de seções em [`app/components/pattern-preview-control.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/pattern-preview-control.tsx#L15).

Na prática, isso significa:

- configuração por navegador, não por ambiente;
- sem versionamento editorial;
- sem publicação;
- sem histórico;
- sem colaboração entre usuários;
- sem source of truth única.

Ou seja: isso é **preview local**, não um sistema escalável de configuração do site.

### 5. O modelo do CMS ainda não cobre o site institucional

Hoje o Sanity cobre apenas:

- `article`
- `mediaAppearance`

Isso está evidente em [`sanity/schemaTypes/index.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/sanity/schemaTypes/index.ts#L5).

Falta modelagem para:

- configuração global do site;
- páginas institucionais;
- hero;
- blocos/seções reutilizáveis;
- SEO por página;
- assets configuráveis por seção;
- toggles e variantes persistidas.

### 6. Há reaproveitamento de conteúdo entre páginas por dependência estrutural, não por domínio

Em [`app/components/services-page-content.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/services-page-content.tsx#L8), a página de serviços depende de `siteContent.pages.home.asymmetricServiceGrid.bottomCards`.

Isso indica que a fonte de verdade de “serviços” está acoplada à home, quando deveria viver em um domínio próprio, como:

- `siteContent.entities.services`
- `sanity/service`
- ou uma camada de mapeamento dedicada.

Esse acoplamento piora conforme o site cresce.

## Performance e otimização

Do ponto de vista de runtime, o cenário é aceitável:

- o conteúdo local evita roundtrip para boa parte das páginas;
- os componentes são simples;
- a separação entre SSR/CSR parece controlada;
- artigos e imprensa têm paginação básica e normalização de dados.

Mas isso é uma otimização de curto prazo. O ganho de simplicidade atual vem ao custo de baixa escalabilidade editorial e estrutural.

Resumo: **está mais otimizado para construir rápido do que para escalar bem**.

## Conclusão objetiva

O sistema atual é bom para:

- site institucional pequeno;
- time técnico pequeno;
- baixa frequência de mudanças estruturais;
- operação centralizada por desenvolvedor.

O sistema atual não é bom para:

- crescimento frequente de seções e variações;
- autonomia editorial;
- múltiplas páginas com blocos reutilizáveis;
- evolução do site para uma plataforma de conteúdo;
- governança real de configuração.

## Recomendação prática

### Prioridade 1

Mover o conteúdo institucional principal para um modelo escalável, preferencialmente no Sanity, começando por:

- `siteSettings`
- `homePage`
- `service`
- `faqItem`
- `contactSettings`

### Prioridade 2

Separar conteúdo de estrutura:

- conteúdo deve vir de schemas/documentos;
- composição de página deve ser baseada em blocos/seções;
- componentes devem receber props normalizadas, não importar `siteContent` diretamente.

### Prioridade 3

Eliminar hardcodes residuais dos componentes visuais:

- textos fixos;
- imagens fixas;
- labels de CTA;
- subtítulos e kicker.

### Prioridade 4

Reclassificar o `PatternPreviewControl`:

- ou vira ferramenta interna de design/debug;
- ou evolui para configuração persistida em CMS.

No estado atual, ele fica no meio do caminho.

## Arquitetura alvo recomendada

Estrutura sugerida:

1. `sanity/siteSettings`
2. `sanity/homePage`
3. `sanity/service`
4. `sanity/pageSection` com tipos de bloco
5. camada de queries por página
6. camada de normalização para props de componentes

Fluxo recomendado:

1. CMS define conteúdo e ordem das seções
2. query traz documento da página
3. mapper converte para props tipadas
4. página renderiza uma lista de blocos por tipo

Esse modelo escala melhor para hero, seções, reorder, A/B visual, páginas futuras e operação editorial.

## Decisão final

Se a pergunta for “o sistema atual está otimizado e escalável?”:

**Resposta: parcialmente otimizado, mas ainda não escalável.**

O maior gargalo não é performance. É **governança de conteúdo, persistência de configuração e desacoplamento estrutural**.
