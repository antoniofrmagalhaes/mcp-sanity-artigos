# Project Structure Guideline

## Purpose

Define where project files belong so new work follows the existing repository shape.

## 1. Root Level

- `app/`: Next.js App Router routes, route handlers, metadata files, and route-level composition.
- `src/`: reusable application code used by routes and features.
- `public/`: static assets served directly by the application.
- `sanity/`: Sanity client setup, queries, environment helpers, and schema definitions.
- `docs/`: project documentation, guidelines, skills, runbooks, plans, reports, and worker handoffs.
- `mcp/`: local MCP servers, scripts, templates, examples, and seeds.
- `scripts/`: repository automation scripts that are not part of runtime application code.
- `.agents/`: local agent configuration and marketplace metadata.
- `.github/`: GitHub workflows, templates, and repository automation.
- `.husky/`: Git hooks.
- `.sanity/` and `.vercel/`: tool-managed local configuration or deployment metadata.

Keep project configuration files at the root when the tool expects them there, such as
`package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`,
`postcss.config.mjs`, `sanity.config.ts`, and `sanity.cli.ts`.

## 2. Application Routes

- Place route segments in `app/<route>/page.tsx`.
- Place dynamic route segments under bracket folders, such as `app/artigos/[slug]/page.tsx`.
- Place route handlers under `app/api/<resource>/route.ts`.
- Keep shared route infrastructure in `app/layout.tsx`, `app/globals.css`, `app/not-found.tsx`, `app/robots.ts`, and `app/sitemap.ts`.
- Keep route files thin. Move reusable rendering, data handling, and business logic into `src/`.
- Only add route-local files such as `loading.tsx` when the state is specific to that route segment.

## 3. Source Code

- `src/components/`: reusable UI components and page composition blocks.
- `src/content/`: structured copy and content constants used by the interface.
- `src/fonts/`: local font declarations and font-related helpers.
- `src/hooks/`: reusable React hooks. Hook files and exports must follow the `use*` naming convention.
- `src/lib/`: framework-agnostic helpers, adapters, service clients, and shared utilities.

Do not introduce a new top-level folder under `src/` unless the existing folders cannot
express the ownership clearly.

## 4. Static Assets

- `public/images/brand/`: logos, identity assets, and brand imagery.
- `public/images/home/`: imagery specific to the home page.
- `public/images/icons/`: static icon image files that are not code icons.
- `public/images/imprensa/`: press and media page imagery.
- `public/images/servicos/`: service page imagery.
- `public/images/sobre/`: about page imagery.
- `public/media/home/`: home page media files that are not simple images.

Prefer placing new assets in the most specific existing folder. Create a new
`public/images/<area>/` folder only when the asset belongs to a durable page or feature
area that does not already exist.

## 5. Sanity

- `sanity/env.ts`: Sanity environment access.
- `sanity/lib/client.ts`: Sanity client construction.
- `sanity/lib/queries.ts`: GROQ queries and query helpers.
- `sanity/schemaTypes/`: schema definitions and supporting schema types.
- `sanity/schemaTypes/index.ts`: schema registry.

Add new schema files under `sanity/schemaTypes/` and register them through the schema
index. Keep frontend data mapping outside schema files unless it is Sanity-specific.

## 6. Documentation

- `docs/guidelines/<topic>/GUIDELINE.md`: source of truth for reusable rules.
- `docs/guidelines/<topic>/README.md`: short orientation for a guideline.
- `docs/features/<feature>/`: product behavior, contracts, and feature-level references.
- `docs/runbooks/<flow>/RUNBOOK.md`: repeatable operational sequences.
- `docs/skills/<skill>/SKILL.md`: reusable agent workflow contracts.
- `docs/plans/`: implementation plans and rollout sequencing.
- `docs/reports/`: completed assessments and evidence-backed findings.
- `docs/archive/`: historical, temporary, migration, and working artifacts that are
  preserved for context but are not active app, CI, or automation inputs.
- `docs/workers/`: handoff files for long-running work.

When adding a new documentation area or guideline, update `docs/README.md` in the same
change.

Do not keep loose `todo/`, `teste/`, or temporary migration folders at the repository
root. Move preserved material to `docs/archive/` and promote still-active work to
`docs/plans/`, `docs/reports/`, or `docs/features/` based on intent.

## 7. MCP And Automation

- `mcp/_shared/`: helpers shared by local MCP servers.
- `mcp/_templates/`: MCP server templates.
- `mcp/<service>/examples/`: usage examples for that service.
- `mcp/<service>/scripts/`: service-specific automation scripts.
- `mcp/sanity/seeds/`: Sanity seed data.
- `scripts/`: project scripts that are not MCP-specific.

Keep service-specific MCP code inside its service folder. Promote code to `mcp/_shared/`
only when at least two MCP services need the same behavior.

## 8. Placement Checklist

- Does the file belong to a route? Put only the route boundary in `app/`.
- Is it reusable UI or composition? Use `src/components/`.
- Is it reusable behavior? Use `src/hooks/` or `src/lib/`.
- Is it Sanity schema/query/client code? Use `sanity/`.
- Is it served as a static file? Use `public/`.
- Is it documentation or operating guidance? Use `docs/`.
- Is it local integration tooling? Use `mcp/` or `scripts/` based on ownership.
