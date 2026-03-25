# GUIDELINE - Domain Organization

## Goal
Standardize `src/domains/<domain>/` structure to reduce coupling and improve maintainability.

## Required Base Structure
```text
src/domains/<domain>/
  actions/
  hooks/
  infra/
  pages/
  components/
  widgets/
  types/
  index.ts
```

## Core Rules
- `actions/`: orchestration/data-access rules without UI coupling.
- `hooks/`: screen state/lifecycle; consume `actions/`.
- `infra/`: external contracts and adapters.
- `pages/`: page composition and flow states.
- `components/`: reusable domain UI by semantic intent.
- `widgets/`: context-specific page slices.
- `types/`: domain/internal contracts.
- `index.ts`: single public export entrypoint.

## Architecture Constraints
- Do not introduce `api/*` if `actions/*` covers the case.
- Keep hooks at domain root-level `hooks/`.
- Concentrate external integration details in `infra/`.

## Export Contract
- `index.ts` exports only public API.
- Avoid unnecessary internal re-exports.
