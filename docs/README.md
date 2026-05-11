# Documentation Index

This directory groups the repository documentation by intent.

## How To Use

1. Read `AGENTS.md` first for root-level working rules.
2. Pick the documentation area that matches the task.
3. Use the linked skill, guideline, or runbook as the source of truth.
4. Keep new documentation inside the existing taxonomy unless a new artifact type is clearly needed.

## Areas

### `docs/guidelines`

Reusable rules, standards, and conventions.

Start here for:

- style decisions
- style configuration and variant selection flows (F1 panel, preset, persistence)
- project folder organization
- domain organization
- issue and PR quality rules

Recommended entrypoints:

- [`Style Guideline`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-guideline/GUIDELINE.md)
- [`Style Configuration Guideline`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-configuration/GUIDELINE.md)
- [`Project Structure`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/project-structure/GUIDELINE.md)
- [`Project Standards`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/project-standards-d/GUIDELINE.md)
- [`Domain Organization`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/domain-organization/GUIDELINE.md)
- [`GitHub PR Quality`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/github-pr-quality/GUIDELINE.md)
- [`GitHub Issue Companion Quality`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/github-issue-companion-quality/GUIDELINE.md)
- [`Jira Issue Quality`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/jira-issue-quality/GUIDELINE.md)

### `docs/runbooks`

Stepwise operational flows with gates, failure policies, and traceability.

Use these when the task has an execution sequence that should be repeated.

Recommended entrypoint:

- [`Bugfix Development Fast Track`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/runbooks/bugfix-development-fast-track/RUNBOOK.md)
- [`Product Delivery Eject`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/runbooks/product-delivery-eject/RUNBOOK.md)

### `docs/skills`

Reusable agent workflows for planning, reporting, and GitHub operations.

Use these when the task needs a structured action model with hard stops and output contracts.

Recommended entrypoints:

- [`Planner`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/skills/planner/SKILL.md)
- [`Report Generator`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/skills/report-generator/SKILL.md)
- [`GitHub Assistant`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/skills/github-assistant/SKILL.md)
- [`GitHub Issue Assistant`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/skills/github-issue-assistant/SKILL.md)

### `docs/features`

Functional documentation grouped by product area.

Use these docs to understand end-to-end behavior, data flow, states, and contracts for
specific user-facing capabilities.

Recommended entrypoint:

- [`Articles Feature`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/features/articles/README.md)

### `docs/plans`

Execution plans, implementation sequencing, and scoped rollout guidance.

Use these when a task needs ordered steps before implementation.

### `docs/reports`

Completed assessments, audits, and implementation-oriented documentation artifacts.

Use these when the work is finished or when the goal is to record findings with evidence.

### `docs/archive`

Historical, temporary, migration, and working artifacts that are preserved for context
but are not part of the active application, CI, or repository automation.

Use this for old `todo/` notes, imported references, exported reports, and one-off
recommendations that should not stay at the repository root.

### `docs/workers`

Execution handoff files for long-running initiatives.

Use these when work is split across multiple contexts/sessions and must resume with low token cost.

## Canonical Reading Order

- Documentation task: `AGENTS.md` -> relevant `GUIDELINE.md` or `SKILL.md` -> supporting runbook or report
- UI work: `AGENTS.md` -> style guideline -> page/component files
- Project structure work: `AGENTS.md` -> project structure guideline -> target paths
- Domain refactor: `AGENTS.md` -> domain organization guideline -> target code paths
- GitHub workflow: `AGENTS.md` -> GitHub skill -> quality guideline
- Report creation: `AGENTS.md` -> report-generator skill -> source evidence
- Feature understanding: `AGENTS.md` -> feature doc -> related guideline/runbook when needed
- Long-running execution: `AGENTS.md` -> relevant roadmap/report -> worker file for handoff state

## File Roles

- `GUIDELINE.md`: the rule source of truth for a topic.
- `RUNBOOK.md`: the operational flow source of truth for a repeatable process.
- `SKILL.md`: the execution contract for a reusable workflow.
- `README.md` inside a skill directory: the orientation layer and quick examples.
- `README.md` inside a guideline directory: the short explanation and usage guide for that guideline.

## Maintenance Rule

When a new docs area is added, update this index in the same change.
