# Style Configuration Guideline

## 1. Goal
Define how style configuration works at runtime in this project:
- where configurable sections and variants are registered
- how the F1 panel mutates state
- how state persists and is restored
- how state reaches components and CSS selectors

This is a technical guideline for the style-config engine.

## 2. Runtime Architecture

### 2.1 Provider and App Shell
- [`app/layout.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/layout.tsx) wraps the app with [`HomeLayoutChrome`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-layout-chrome.tsx).
- [`HomeLayoutChrome`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-layout-chrome.tsx) mounts [`HomeLayoutProvider`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/context.tsx) and injects header/footer.
- The config panel component [`HomeLayoutControl`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-layout-control.tsx) is rendered only when `NEXT_PUBLIC_ENABLE_PATTERN_PREVIEW === "true"`.

### 2.2 Definitions Layer
- All page keys, section keys, variant options, divider options, and labels are declared in [`app/home-layout/config.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/config.ts).
- `PAGE_SECTION_DEFINITIONS` is the contract used by controls and renderers.
- If a variant is not declared in a section definition, the UI should not offer it.

### 2.3 Preset Layer
- Default preset lives in [`app/home-layout/default-site-style-preset.json`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/default-site-style-preset.json).
- Parsing and normalization live in [`app/home-layout/preset.ts`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/preset.ts).
- `normalizeSiteStylePreset` guarantees valid shape and supported variants.

## 3. F1 Flow (Open/Close Config)
- Keyboard handling is in [`app/home-layout/home-layout-control.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-layout-control.tsx).
- Pressing `F1` toggles the panel.
- Guard: if focus is on `input`, `textarea`, `select`, or contenteditable, `F1` is ignored.
- If modal (`export`/`import`) is open, `F1` closes modal and panel.

Operational behavior:
1. `F1` opens the side panel.
2. User edits appearance/layout/page controls.
3. Context mutators update preset state.
4. State is persisted and immediately reflected in render/data-attributes.

## 4. Selection and Mutation Rules

### 4.1 What Can Be Changed
Global controls:
- pattern and parallax
- palette tokens
- header type and vector
- footer background style

Page controls:
- section order (drag-and-drop)
- section enabled/disabled
- section variant
- section background style (`none` or `foco`)
- divider visibility where the section supports divider
- testimonials fixed-height truncation flag

Home hero special controls:
- hero variant
- hero background style (`none`, `foco`, `fill`)
- hero background token
- hero divider style

### 4.2 Where Mutations Happen
- Mutators are centralized in [`app/home-layout/context.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/context.tsx):
  - `setSectionVariant`
  - `setSectionBackgroundStyle`
  - `setSectionEnabled`
  - `setSectionDividerVisibility`
  - `reorderSections`
  - hero/global mutators
- Section updates pass through `normalizeSiteStylePreset` via `updateActivePageSections`.

## 5. Persistence and Migration

### 5.1 Current Storage
- Main key: `site-style-preset-draft`
- Version key: `site-style-preset-draft-version`
- Current version constant: `"1"`

### 5.2 Legacy Compatibility
[`app/home-layout/context.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/context.tsx) migrates old storage keys when no current draft exists, including:
- `home-layout-preset-draft`
- legacy pattern/parallax
- legacy hero background
- legacy header/bottom configs
- legacy divider visibility

### 5.3 Import/Export
- Export uses `stringifySiteStylePreset`.
- Import uses `parseSiteStylePresetJson` and only applies if valid.

## 6. How Style Selection Reaches the UI

### 6.1 Component-Level Variant Selection
- Home composition uses [`home-section-registry.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/home-layout/home-section-registry.tsx).
- Renderer reads enabled sections, sorts by order, and calls each section render function.
- Components branch by variant internally.

Examples:
- [`Hero`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/hero.tsx): `default/v1/v2/v3/v4`
- [`FaqSection`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/faq-section.tsx): `default` through `v15`
- [`AboutPresenceSection`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/about-presence-section.tsx): `default/v1..v5`
- [`AboutPageContent`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/about-page-content.tsx) maps `aboutBook` variants and normalizes unsupported values.

### 6.2 Data Attributes Contract
`data-*` attributes are the contract between config and CSS.

Section contract:
- [`ConfigurableSection`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/configurable-section.tsx) sets:
  - `data-config-section`
  - `data-config-label`
  - `data-default-background-style`
  - `data-section-background-style` (only when not `none`)

Global/hero/header/footer contracts:
- Header sets `data-header-type` in [`site-header.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/site-header.tsx)
- Footer sets `data-bottom-background-style` in [`site-footer.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/site-footer.tsx)
- Hero sets `data-hero-style`, `data-hero-background-style` and CSS custom properties in [`hero.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/hero.tsx)

### 6.3 CSS Application Layer
[`app/globals.css`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/globals.css) applies runtime behavior from those attributes:
- section background focus selector
- sticky header selector
- footer background style selectors
- hero style/background selectors
- pattern preview selectors (`html[data-pattern-preview]` and `html[data-pattern-parallax]`)

## 7. Divider Behavior
- Divider availability is declared per section definition in `config.ts`.
- Rendering is centralized in page renderers using [`SectionDivider`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/section-divider.tsx).
- Divider is rendered only when:
  - definition has divider support
  - section has `showDivider = true`
  - there is a next enabled section

## 8. Add/Change Workflow
When adding a new configurable variant or section, update in this order:
1. `config.ts`: section definition and variant option labels.
2. Default preset JSON: add/update initial value.
3. Component renderer logic: support new variant branch.
4. CSS selectors in `globals.css` when needed.
5. Validate import/export normalization in `preset.ts` if schema impact exists.
6. Verify runtime through F1 panel.

## 9. Current Limits (as implemented)
- F1 panel tabs for `contact`, `mediaAppearances`, and `articles` are present but currently marked as "Sem configuracoes por enquanto".
- Global palette token edits are persisted in preset state, but runtime color impact is currently concentrated in specific consumers (not a full automatic remap of all `:root` color variables).
- There is an older preview tool [`app/components/pattern-preview-control.tsx`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/app/components/pattern-preview-control.tsx), but the active integrated flow in site pages is the `home-layout` stack.

## 10. Non-Goals
- Visual language decisions (typography/brand intent): use `style-guideline`.
- Domain boundaries: use domain-organization guideline.
- Build/deploy operations: use runbooks.
