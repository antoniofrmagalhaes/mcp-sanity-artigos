# Domain Organization Documentation

## Purpose
Provide supporting context for the domain organization guideline and clarify how to migrate existing code toward the target structure.

## Scope
Applies to features organized under `src/domains/<domain>/`.

## When To Use
Prefer a domain when the feature has:
- dedicated business rules
- its own async flows or state transitions
- multiple UI pieces that evolve together
- clear domain language that is not just UI naming

Keep code outside this structure when it is:
- a global app concern
- a design-system primitive
- framework or platform setup

Consider splitting a large domain when separate subareas no longer share the same public API or ownership cadence.

## Migration Strategy
- Phase 1: create the target folders and move integration code to `infra/`.
- Phase 2: replace legacy `api/*` consumers with `actions/*`.
- Phase 3: consolidate route composition in `pages/` and reusable domain UI in `components/`.
- Phase 4: expose only the stable public surface through `index.ts`.

## Next.js Note
Inside this guideline, `pages/` means domain composition units. It does not refer to the old Next.js Pages Router convention.

## Validation
- Run lint for the changed area.
- Verify imports do not bypass `index.ts` across domains.
- Verify `infra/` does not import UI layers.
- Verify client-marked files do not pull server-only modules into the client graph.
- Smoke test the main feature flows affected by the migration.

## Abstract Example
Before:

```text
src/domains/<domain>/api/*
src/domains/<domain>/components/<page-specific-fragment>.tsx
src/domains/<domain>/hooks/use-*.client.ts
```

After:

```text
src/domains/<domain>/actions/*
src/domains/<domain>/infra/*
src/domains/<domain>/pages/*
src/domains/<domain>/components/*
src/domains/<domain>/hooks/use-*.client.ts
src/domains/<domain>/index.ts
```
