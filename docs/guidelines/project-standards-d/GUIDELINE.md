# Project Standards Guideline

## Purpose

Establish one baseline for structure, implementation quality, and pull request hygiene.

## 1. Repository Structure

### App Router Surface

- `app/`: route segments, layout/page files, and route-level composition only.
- Prefer keeping route files thin and delegating behavior to `src/`.

### Source Layers

- `src/components`: reusable UI building blocks and page composition components.
- `src/domains`: domain-level models, services, and feature-specific logic.
- `src/hooks`: reusable React hooks. Prefix with `use`.
- `src/lib`: framework-agnostic helpers and infrastructure adapters.

### Naming

- Components: `PascalCase` in `kebab-case` files when aligned with project usage.
- Hooks: `use-*` file names and `useXxx` exported symbol.
- Utilities: descriptive names based on outcome, not implementation detail.

## 2. Imports And Boundaries

### Import Pattern

- Prefer absolute imports via `@/` for internal modules.
- Keep import groups stable:
  1. external packages
  2. internal aliases (`@/`)
  3. relative imports

### Boundary Rule

- Cross-domain access should happen through explicit public APIs when possible.
- Avoid deep relative imports that bypass intended module boundaries.

## 3. UI Consistency

### Base UI Primitives

- Reuse shared action/input/card patterns before introducing new variants.
- Extract repeated Tailwind patterns into shared classes or component wrappers.

### Typography And Spacing

- Keep type scale and spacing consistent with existing design tokens and utility patterns.
- Avoid ad-hoc one-off values when an existing token/utility already represents the need.

## 4. Data Hooks Contract

Hooks that fetch/filter/paginate data should expose a stable state contract:

- `isLoading`
- `error`
- `isEmpty`
- `hasMore` (when pagination exists)
- `loadMore` (when pagination exists)

Prefer normalization at hook boundaries to keep UI components focused on rendering.

## 5. Local Quality Gates

Before opening a PR, run:

1. `npm run lint`
2. `npm run typecheck`
3. `npm run format:check`

Pre-commit gate:

- `lint-staged` runs ESLint autofix and Prettier on staged files.

## 6. Commit And PR Conventions

### Commit Message

Use Conventional Commit style:

- `feat:`
- `fix:`
- `refactor:`
- `docs:`
- `chore:`
- `test:`

### PR Standard

- clear objective and scope
- evidence of local validation
- risk notes and rollback notes when relevant
- UI/accessibility impact declared when interface changes

## 7. Documentation Maintenance

- When a new standards/guideline area is added, update [`docs/README.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/README.md) in the same change.
- Keep this guideline short and enforceable; move long examples to dedicated docs when needed.
