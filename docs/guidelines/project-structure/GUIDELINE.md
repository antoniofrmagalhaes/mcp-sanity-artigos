# Project Structure Guideline

## Purpose

Define the repository organization model so new files have predictable ownership,
feature work stays easy to locate, and future growth can happen without reshaping
the project on every change.

## Current Snapshot

This project is a Next.js App Router site with Sanity content infrastructure,
static public assets, local MCP integrations, and project documentation.

```text
.
├── --help/              # Existing stray local artifact; do not use for new project files
├── .agents/             # Local agent configuration and marketplace metadata
├── .github/             # GitHub workflows, templates, and repository automation
├── .husky/              # Git hooks
├── .next/               # Tool-generated Next.js build/dev metadata
├── .sanity/             # Tool-managed Sanity local metadata
├── .vercel/             # Tool-managed Vercel local metadata
├── app/                 # Route boundaries, route handlers, metadata, global app files
├── docs/                # Guidelines, feature docs, runbooks, skills, plans, reports, archive
├── mcp/                 # Local MCP servers, shared MCP helpers, examples, seeds, scripts
├── node_modules/        # Tool-generated package dependencies
├── public/              # Files served directly by the web app
├── sanity/              # Sanity Studio/runtime configuration, schemas, client, queries
├── scripts/             # Repository automation outside runtime app and MCP ownership
├── src/                 # Reusable application code consumed by routes
└── .codex/              # Tool-managed local Codex metadata
```

Tool-managed and generated directories such as `node_modules/`, `.next/`, `.codex/`,
and cache/build metadata appear in local snapshots but are not part of the authored
project model.

Root-level configuration stays at the root when the owning tool expects it there:

- `package.json`, `package-lock.json`
- `tsconfig.json`, `next-env.d.ts`, `next.config.ts`
- `eslint.config.mjs`, `.lintstagedrc.mjs`
- `postcss.config.mjs`
- `sanity.config.ts`, `sanity.cli.ts`
- `.editorconfig`, `.prettierrc.json`, `.prettierignore`, `.gitignore`
- `.mcp.json`
- `AGENTS.md`, `CLAUDE.md`, `README.md`

## Organization Model

The repository is organized by ownership boundary first, then by feature or
artifact type inside that boundary.

- `app/` owns URL structure and framework entrypoints.
- `src/` owns reusable rendering, content constants, hooks, and app helpers.
- `public/` owns static delivery paths.
- `sanity/` owns CMS runtime, schemas, and Sanity data access.
- `mcp/` owns local integration servers and their service-specific tooling.
- `scripts/` owns project automation that is not runtime code and not MCP-specific.
- `docs/` owns project knowledge, operating procedures, and historical records.

Prefer adding files inside an existing ownership boundary. Create a new top-level
directory only when the file set has a durable responsibility that cannot be
accurately represented by the current boundaries.

## Root Level

Root files should be limited to repository entrypoints, tool configuration, and
human-facing orientation documents.

Use the root for:

- package manager and runtime configuration
- framework, lint, format, build, and TypeScript configuration
- tool bootstrap files required by the tool at the repository root
- high-level project entrypoints such as `README.md` and working rules

Do not add feature code, page-specific assets, temporary notes, exported reports,
or migration scratch files at the root.

## Application Routes

`app/` mirrors the public routing surface and contains only route boundaries,
route-specific framework files, and global App Router files.

Current route groups:

- `app/page.tsx`: home page
- `app/agendar-consulta/page.tsx`: consultation scheduling page
- `app/artigos/page.tsx`: article index
- `app/artigos/[slug]/page.tsx`: article detail
- `app/contato/page.tsx`: contact page
- `app/imprensa/page.tsx`: press/media page
- `app/servicos/page.tsx`: services page
- `app/sobre/page.tsx`: about page
- `app/politica-de-cookies/page.tsx`: cookie policy page
- `app/politica-de-privacidade/page.tsx`: privacy policy page
- `app/termos-de-uso/page.tsx`: terms page
- `app/studio/[[...tool]]/page.tsx`: Sanity Studio route
- `app/api/articles/route.ts`: article API route

Shared route infrastructure belongs in:

- `app/layout.tsx`
- `app/globals.css`
- `app/not-found.tsx`
- `app/robots.ts`
- `app/sitemap.ts`
- `app/favicon.ico`
- `app/apple-icon.png`

Route files should stay thin. They may compose page components, call server-side
data helpers, define metadata, and connect route parameters to rendering. Move
reusable UI, content constants, hooks, and business logic into `src/`.

Add route-local files such as `loading.tsx` only when the state is specific to
that segment and not reusable elsewhere.

## Source Code

`src/` contains reusable application code. It should not mirror every route by
default; use route naming only when the component or content is clearly tied to a
single page area.

Current source folders:

- `src/components/`: reusable UI components, page composition blocks, layout
  pieces, client wrappers, and shared visual primitives.
- `src/content/`: structured copy and editorial constants used by the interface.
- `src/fonts/`: local font files and font-related assets.
- `src/hooks/`: reusable React hooks. Hook files and exports must use the `use*`
  naming convention.
- `src/lib/`: server helpers, framework-light utilities, adapters, SEO helpers,
  consent helpers, and shared data access code.

Use `src/components/` for page content modules such as policy page bodies,
service page content, home sections, navigation, footer, and reusable call to
action components.

Use `src/content/` when the main value is structured text/data rather than
rendering behavior.

Use `src/lib/` when the code can be consumed by multiple components or routes
without owning visual output.

Do not introduce a new direct child under `src/` unless the existing folders make
ownership ambiguous or force unrelated concepts together.

## Static Assets

`public/` contains assets that must be addressable by stable public URLs.

Current public asset model:

- `public/images/brand/`: logos, marks, Open Graph brand images, and identity
  assets.
- `public/images/home/`: home-specific still images.
- `public/images/icons/`: static icon image files that are not source-code icons.
- `public/images/imprensa/`: press and media page imagery.
- `public/images/servicos/`: service page imagery.
- `public/images/sobre/`: about page imagery.
- `public/media/home/`: home-specific media files that are not simple images,
  such as video.

Add assets to the most specific existing folder. Create
`public/images/<area>/` or `public/media/<area>/` only when the asset belongs to
a durable page, feature, or content area that does not already exist.

Do not place source design files, temporary exports, screenshots used only for
reports, or working images in `public/`. Store those under the relevant
documentation/report/archive location instead.

## Sanity

`sanity/` owns the CMS-facing implementation.

Current structure:

- `sanity/env.ts`: Sanity environment access.
- `sanity/lib/client.ts`: Sanity client construction.
- `sanity/lib/queries.ts`: GROQ queries and query helpers.
- `sanity/schemaTypes/`: schema definitions and supporting schema types.
- `sanity/schemaTypes/index.ts`: schema registry.

Add new schema files under `sanity/schemaTypes/` and register them through
`sanity/schemaTypes/index.ts`.

Keep Sanity-specific query code in `sanity/lib/`. Keep frontend mapping,
presentation logic, and route composition outside schema files unless the logic
is specifically required by Sanity.

## Documentation

`docs/` is organized by artifact intent.

Current documentation taxonomy:

- `docs/README.md`: documentation index and routing guide.
- `docs/guidelines/<topic>/GUIDELINE.md`: reusable rules and conventions.
- `docs/guidelines/<topic>/README.md`: short orientation for a guideline.
- `docs/features/<feature>/`: product behavior, contracts, and feature-level
  references.
- `docs/runbooks/<flow>/RUNBOOK.md`: repeatable operational sequences.
- `docs/skills/<skill>/SKILL.md`: reusable workflow contracts.
- `docs/plans/`: implementation plans, sequencing, and rollout guidance.
- `docs/reports/`: completed assessments and evidence-backed findings.
- `docs/archive/`: historical, temporary, migration, imported, and working
  artifacts preserved for context but not active app, CI, or automation inputs.
- `docs/workers/`: handoff files for long-running or multi-session work.

When adding a new documentation area or guideline, update `docs/README.md` in
the same change.

Do not keep loose `todo/`, `teste/`, temporary migration folders, exported
reports, or one-off notes at the repository root. Preserve inactive material in
`docs/archive/` and promote active material to `docs/plans/`, `docs/reports/`, or
`docs/features/` based on intent.

## MCP And Automation

`mcp/` owns local MCP server implementations and service-specific integration
tooling.

Current MCP model:

- `mcp/README.md`: MCP orientation.
- `mcp/package.json`: MCP workspace package manifest.
- `mcp/_shared/`: helpers shared by local MCP servers.
- `mcp/_templates/`: MCP server templates.
- `mcp/<service>/index.mjs`: service entrypoint.
- `mcp/<service>/server.mjs`: service server wiring.
- `mcp/<service>/tools.mjs`: service tool definitions.
- `mcp/<service>/examples/`: usage examples for that service.
- `mcp/<service>/scripts/`: service-specific automation scripts.
- `mcp/sanity/seeds/`: Sanity seed data.

Keep service-specific MCP code inside its service folder. Promote code to
`mcp/_shared/` only when at least two MCP services need the same behavior.

Use root `scripts/` for repository automation that is not owned by an MCP
service. Current example: `scripts/repair-sanity-bin.mjs`.

## Placement Rules

Use this order when deciding where a new file belongs:

1. If it defines a URL, route handler, metadata boundary, or segment-specific
   loading/error UI, place it under `app/`.
2. If it is reusable rendering or page composition, place it under
   `src/components/`.
3. If it is reusable interface copy or structured content data, place it under
   `src/content/`.
4. If it is a reusable React hook, place it under `src/hooks/`.
5. If it is shared behavior, data access, SEO, consent, formatting, or adapter
   code, place it under `src/lib/`.
6. If it is a static file served by URL, place it under `public/` in the most
   specific existing asset folder.
7. If it is Sanity schema, client, query, or environment code, place it under
   `sanity/`.
8. If it is local integration tooling for a supported MCP service, place it
   under that service in `mcp/`.
9. If it is general repository automation, place it under `scripts/`.
10. If it is a rule, feature note, plan, report, runbook, skill, archive item, or
    handoff, place it under `docs/`.

## Naming And Growth Rules

Use durable names that describe ownership, not implementation timing.

- Prefer page or feature nouns: `home`, `articles`, `services`, `media`,
  `privacy-policy`.
- Avoid temporary names in active code: `new`, `old`, `v2`, `final`, `test`,
  `todo`, `backup`.
- Keep generated, migrated, or experimental artifacts out of active folders
  unless they are used by the application or automation.
- Prefer colocating a small set of related files inside the current boundary
  before creating a new folder.
- Create a new folder when at least two files share a durable responsibility and
  the folder name improves navigation.

## Change Checklist

Before adding or moving files, confirm:

- The file has one clear owner boundary.
- Route code in `app/` remains thin.
- Reusable UI and behavior are not trapped inside route folders.
- Static assets are in the narrowest meaningful `public/` folder.
- Documentation artifacts are categorized by intent.
- New docs areas are reflected in `docs/README.md`.
- Tool-generated files are not treated as authored structure.
- New top-level folders are justified by a durable responsibility.
