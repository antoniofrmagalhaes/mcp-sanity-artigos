---
name: github-assistant
description: Execute non-issue GitHub operations in standalone mode via MCP. Use for preflight, branch lifecycle, commits, PR lifecycle, tags, release finalize, and default-branch setup with fail-fast validation and traceability.
---

# Skill: github-assistant

## Objective
Execute non-issue GitHub workflow operations via MCP with clear evidence and fail-fast gates.

## File Roles
- `SKILL.md` is the operational contract and source of truth for gates, flow, and output.
- `README.md` is the orientation layer with a compact overview and examples.

## Scope
Supported tools:
- `github.preflight.check`
- `github.branch.*`
- `github.commit.create`
- `github.pr.*`
- `github.tag.create`
- `github.release.finalize`
- `github.repo.setDefaultBranch`

Out of scope:
- `github.issue.*`

## Lock 0 (mandatory)
- Read [`docs/guidelines/github-pr-quality/GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/github-pr-quality/GUIDELINE.md) before PR create/approve/merge.

## Delegation Rule
- If request is about GitHub Issues, stop and delegate to `docs/skills/github-issue-assistant/SKILL.md`.

## Gates (hard stop)
1. Requested operation is non-issue and mapped in MCP.
2. Required inputs and branch context are valid.
3. Preflight status is acceptable for remote actions.
4. PR quality checks are satisfied when applicable.

## Mandatory Flow
1. Classify operation as non-issue GitHub flow.
2. Validate required inputs.
3. Run preflight when needed.
4. Execute MCP operation.
5. Return operation evidence.

## Stop Rules
- Stop on missing MCP mapping.
- Stop on auth/connectivity errors.
- Stop when MCP coverage exists but request tries `gh` or ad-hoc API script.

## Mandatory Output Evidence
Return, when available:
- branch/PR/tag identifiers
- PR/branch URLs
- preflight result summary
- merge/release result summary

## Definition of Done
- Requested non-issue GitHub operation executed via MCP.
- Response includes objective traceability.
