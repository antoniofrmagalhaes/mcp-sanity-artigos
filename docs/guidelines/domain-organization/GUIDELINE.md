# GUIDELINE - Domain Organization

## Goal
Standardize `src/domains/<domain>/` organization to reduce coupling, make ownership explicit, and keep feature changes local to the domain.

## Applicability
Use this structure when a feature has its own business rules, state transitions, and UI surface.

Do not create a domain for:
- global primitives shared by many features
- generic design-system components
- low-level framework or platform configuration

Create a new domain when at least two of these are true:
- the feature has its own business vocabulary
- the feature owns integrations or persistence rules
- the feature has more than one screen or composition flow
- the feature can evolve with relative independence from the rest of the app

Split an existing domain when:
- two subareas change independently most of the time
- the public API is growing only to serve unrelated subareas
- the domain starts to accumulate parallel flows with different ownership
- reviewers can no longer understand the domain without jumping across many unrelated files

## Required Base Structure
Every domain MUST expose the same base shape, even if some folders start empty.

```text
src/domains/<domain>/
  actions/
  hooks/
  infra/
  pages/
  components/
  types/
  index.ts
```

## Folder Responsibilities
- `actions/`: domain use cases, orchestration, transformations, and data access entrypoints without UI concerns.
- `hooks/`: screen or interaction state; hooks may coordinate `actions/`, derive UI state, and handle lifecycle concerns.
- `infra/`: adapters for external systems such as HTTP, CMS, browser APIs, storage, analytics, or third-party SDKs.
- `pages/`: domain-level composition, flow assembly, and rendering states. This folder is internal to the domain and is not related to the old Next.js Pages Router.
- `components/`: reusable UI pieces meaningful inside the domain.
- `types/`: domain contracts, DTO normalization types, and shared local type definitions.
- `index.ts`: the only public entrypoint for external consumers.

## Dependency Rules
Dependencies MUST point inward to more stable layers.

Allowed direction:
- `pages/` -> `hooks/`, `actions/`, `components/`, `types/`
- `hooks/` -> `actions/`, `types/`
- `actions/` -> `infra/`, `types/`
- `components/` -> `types/`
- `infra/` -> `types/`

Forbidden:
- `infra/` importing from `hooks/`, `pages/`, or `components/`
- `actions/` importing from `pages/` or `components/`
- `components/` importing from `pages/`
- deep imports from another domain such as `src/domains/<other>/actions/*`

Cross-domain usage MUST happen only through the other domain's `index.ts`.

## Server And Client Boundaries
- Default to server-safe modules unless interactivity, state, effects, or browser APIs require client execution.
- Add `'use client'` only at the boundary file that truly needs it.
- Treat `'use client'` as a bundle boundary: imported dependencies from that file become part of the client graph.
- `hooks/` that use React client features MUST live in client files.
- `infra/` modules that depend on secrets, server-only APIs, or privileged access MUST remain server-only.
- If a Client Component needs to trigger server work, prefer importing a dedicated server function from a file explicitly marked with `'use server'`.
- Do not let client-marked files pull server-only modules indirectly through broad local barrels.

## Architecture Constraints
- Do not introduce `api/` inside the domain when `actions/` already covers the application-facing contract.
- Keep hooks directly under `hooks/`; do not spread them across page or component folders.
- External integration details MUST stay in `infra/`.
- Route composition belongs in `pages/`; business decisions do not.
- Reusable domain UI belongs in `components/`; if it is page-only glue, keep it in `pages/`.

## Large Domains
When a domain grows, organize complexity inside the existing roots before inventing new top-level folders.

Preferred expansion:
- `actions/<subarea>/...`
- `components/<subarea>/...`
- `pages/<flow>/...`
- `infra/<provider-or-adapter>/...`

Escalate to a domain split when:
- subareas expose different public APIs
- each subarea would otherwise need its own `actions`, `infra`, and `pages`
- a single `index.ts` starts mixing unrelated exports

## Export Contract
- `index.ts` exports only the domain public API.
- Internal folders SHOULD avoid barrel files unless they reduce repeated local imports without widening the public surface.
- External modules MUST import the domain through `src/domains/<domain>`.
- Internal-only modules MUST NOT be re-exported from `index.ts`.

## Naming Guidance
- Use domain language, not technical placeholders.
- Prefer verb-first names in `actions/` such as `loadArticleList`.
- Prefer `use*` names in `hooks/`.
- Prefer semantic component names in `components/`, not layout-only names such as `Box` or `Wrapper`.
- Keep type names aligned with domain concepts, not transport details, unless the type is explicitly a DTO.

## Import Examples
Allowed:

```ts
import { loadArticleList } from '@/domains/articles/actions/loadArticleList'
import { useArticleFilters } from '@/domains/articles/hooks/useArticleFilters.client'
import { ArticleCard } from '@/domains/articles/components/ArticleCard'
import type { ArticleSummary } from '@/domains/articles/types/article'
```

```ts
import { articlesDomain } from '@/domains/articles'
import { profileDomain } from '@/domains/profile'
```

Forbidden:

```ts
import { cmsClient } from '@/domains/articles/infra/cmsClient' // from another domain
import { useCheckoutState } from '@/domains/checkout/hooks/useCheckoutState.client' // cross-domain deep import
import { CheckoutPage } from '@/domains/checkout/pages/CheckoutPage' // page-level deep import
```

```ts
// inside infra/*
import { CheckoutSummary } from '../components/CheckoutSummary'
```

## Review Checklist
Before approving a new or refactored domain, verify:
- the domain follows the base structure
- imports respect the dependency direction rules
- no external consumer relies on deep internal paths
- `infra/` contains all integration-specific code
- client files do not pull server-only dependencies through imports
- `index.ts` exposes only the intended public surface
- page composition and reusable components are not mixed arbitrarily
