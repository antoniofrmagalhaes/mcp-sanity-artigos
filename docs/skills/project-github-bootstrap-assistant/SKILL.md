---
name: project-github-bootstrap-assistant
description: Execute standalone project bootstrap for Git main/development workflow. Use for repository initialization, master-to-main migration, initial commit (`commit inicial`), remote publication, default branch setup, and mandatory GitHub checks.
---

> [!WARNING]
> For a **100% MCP-only** execution, the project **must** already have `.git` initialized before running this skill.
> If `.git` does not exist, the operation is not 100% MCP and must **hard stop** for pilot intervention.

# Skill: project-github-bootstrap-assistant

## Objective
Produce a bootstrap-complete repository with:
- `origin` configured
- `main` and `development` local/remote
- remote default branch set to `development`
- initial commit message exactly `commit inicial`
- GitHub checks passing

## Mandatory Inputs
1. Run from project root.
2. Provide `<REMOTE_URL>`.

## Gate 0 - Git Compliance (hard stop)
Pass all checks before flow execution:
- inside Git worktree (`.git` already initialized by pilot)
- `origin` can be configured to `<REMOTE_URL>`
- Git auth works for remote operations
- `git config user.name` and `git config user.email` are set
- working tree state is explicit (include files in initial commit or clean first)

## Gate 1 - Integration Preflight (hard stop)
Run deterministic read/connectivity checks before publication:
- GitHub preflight via `github.preflight.check`

If any check fails, stop and report objective cause.

## Mandatory Flow
1. Configure `origin`:
- call `github.remote.setOrigin` with `remoteUrl: "<REMOTE_URL>"`

2. Ensure/normalize branch to `main`:
- call `github.branch.rename` with `from: "master"` and `to: "main"` when `master` exists
- if `main` already exists/current, keep as is

3. Create required initial commit:
- call `github.initialCommit.create` (message must be exactly `commit inicial`)
- if there is nothing to commit, stop and report reason

4. Publish `main`:
- call `github.branch.push` with `branch: "main"` and `setUpstream: true`

5. Create/switch `development` (idempotent):
- call `github.branch.create` with `name: "development"`, `base: "main"`, `syncBase: false`, `skipJiraGate: true`

6. Publish `development`:
- call `github.branch.push` with `branch: "development"` and `setUpstream: true`

7. Set remote default branch:
- call `github.repo.setDefaultBranch` with `defaultBranch: "development"`
- on failure, stop and report objective cause

8. Validate branch state:
- `git branch --list main development`
- `git ls-remote --heads origin main development`
- `git remote -v`

## Gate 2 - Integration Post-Check (hard stop)
Re-run integration checks after publication:
- GitHub reachability + push state

If any check fails, mark bootstrap as incomplete.

## Mandatory Output Evidence
Return:
- `git branch --list main development`
- `git ls-remote --heads origin main development`
- `git remote -v`
- `git log --oneline -n 1` showing `commit inicial`
- explicit pass/fail for GitHub checks

## Stop Rules
- Stop on auth/permission/connectivity errors.
- Stop if `development` cannot be configured as remote default branch.
- Do not mix feature/refactor delivery into bootstrap.

## Definition of Done
- Git initialized/configured.
- `origin` configured.
- `main` local/remote.
- `development` local/remote.
- remote default branch is `development`.
- latest initial commit is `commit inicial`.
- GitHub checks passed.
