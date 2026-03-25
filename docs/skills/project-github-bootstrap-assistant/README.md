# Project Bootstrap Assistant

## Overview
This skill executes project bootstrap so the repository is ready for the default workflow with Git + GitHub + Jira + Confluence.

Expected bootstrap result:
- Git repository initialized and configured;
- valid `origin` remote;
- `main` and `development` branches available locally and remotely;
- `development` configured as remote default branch;
- initial commit in PT-BR with fixed message `commit inicial`;
- Jira, GitHub, and Confluence integrations validated.

## Definitions
- Bootstrap: initial structural setup phase of a project.
- Primary branch: `main`.
- Default working branch: `development`.
- Gate (hard stop): required check that blocks progress on failure.
- Done (definition of done): minimum required state to consider bootstrap complete.

## When to use
Use this skill when:
- the project is still in initial setup;
- legacy `master` must be migrated to `main`;
- `main` and `development` must be created/published;
- core integration health must be validated.

## Covered scenarios
1. Empty project with no commit history.
2. Generated project (for example `create-next-app`, `nest new`) with legacy `master` branch.

## Flow summary
1. Ensure local Git and `origin` remote.
2. Validate Git compliance (identity, auth, working tree, correct remote).
3. Run integration preflight (GitHub + Jira + Confluence read checks).
4. Normalize branch to `main` (including `master` migration).
5. Create initial commit: `git commit -m "commit inicial"`.
6. Publish `main`.
7. Create/switch `development` using idempotent branch logic.
8. Publish `development`.
9. Set remote default branch to `development`.
10. Validate local/remote state for `main` and `development`.
11. Revalidate Jira + GitHub + Confluence integrations.

## Mandatory gates
- Gate 0 - Project Git compliance:
- valid repo, correct `origin`, operational credentials, Git identity configured.
- Gate 1 - Integration preflight:
- deterministic read checks before branch publication.
- Gate 2 - Integration health:
- GitHub: remote access and branch pushes.
- Jira: MCP read check without errors.
- Confluence: MCP read check without errors.

If any gate fails, bootstrap must be marked as incomplete.

## Operational rules
- Do not skip `development` creation/publication.
- Configure `development` as remote default branch.
- Use `github.repo.setDefaultBranch` for deterministic remote default-branch setup.
- Do not mix bootstrap with feature/refactor delivery.
- On auth/connectivity failures, stop and fix before continuing.
- Do not declare complete without Jira + GitHub + Confluence validation.

## Completion evidence (required)
- `git branch --list main development`
- `git ls-remote --heads origin main development`
- `git remote -v`
- `git log --oneline -n 1` showing `commit inicial`
- explicit pass/fail status for GitHub, Jira, and Confluence checks

## References
- Main skill file: `docs/skills/project-bootstrap-assistant/SKILL.md`
