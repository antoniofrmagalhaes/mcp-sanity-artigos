# Domain Organization Documentation

## Purpose
Provide detailed guidance for organizing domain internals in a scalable way.

## Scope
Applies to new and legacy domains under `src/domains/<domain>/`.

## Migration Strategy
- Phase 1 (compatibility): introduce new structure and redirect consumers.
- Phase 2 (cleanup): remove legacy layers and obsolete barrels.

## Validation
- Run lint for changed domain and related routes/API.
- Verify imports do not depend on legacy layers.
- Smoke test main domain screens.

## Abstract Example
Before:
```text
src/domains/<domain>/api/*
src/domains/<domain>/widgets/<widget>/index.ts
src/domains/<domain>/hooks/use-*.client.ts (importing api/*)
```

After:
```text
src/domains/<domain>/actions/*
src/domains/<domain>/widgets/<context>/<widget>.client.tsx
src/domains/<domain>/hooks/use-*.client.ts (importing actions/*)
src/domains/<domain>/index.ts
```
