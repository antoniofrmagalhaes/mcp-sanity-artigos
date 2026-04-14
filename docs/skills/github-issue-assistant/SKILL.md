---
name: github-issue-assistant
description: Manage GitHub Issue lifecycle in standalone mode via MCP. Use for create/get/search/update/comment/close/reopen/listComments/listEvents with mandatory quality checks, label policy, and traceability enforcement.
---

# Skill: github-issue-assistant

## Objective
Execute GitHub Issue lifecycle actions via MCP with mandatory quality and compliance checks.

## File Roles
- `SKILL.md` is the operational contract and source of truth for gates, flow, and output.
- `README.md` is the orientation layer with a compact overview and examples.

## Scope
Supported tools:
- `github.issue.create`
- `github.issue.get`
- `github.issue.search`
- `github.issue.update`
- `github.issue.comment`
- `github.issue.close`
- `github.issue.reopen`
- `github.issue.listComments`
- `github.issue.listEvents`

## Lock 0 (mandatory)
- Read [`docs/guidelines/github-issue-companion-quality/GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/github-issue-companion-quality/GUIDELINE.md) before create/update/close.

## Gates (hard stop)
1. `issueAction` is explicit and mapped in MCP.
2. Required inputs for selected action are present.
3. Mandatory quality sections are complete for create/update.
4. Label policy and compliance status are coherent.

## Intake Contract
- Baseline orchestration input: `issueAction` (used to route the requested MCP action)
- create: `title`, `body`
- get: `number`
- search: no mandatory filter
- update: `number` + at least one mutable field
- comment: `number`, `body`
- close/reopen: `number`
- listComments/listEvents: `number`

## Mandatory Flow
1. Validate gates in order.
2. Apply quality template for create/update.
3. Execute MCP issue operation.
4. Return issue evidence + compliance summary.

## Stop Rules
- Stop on MCP/API errors (4xx/5xx).
- Stop on unmapped operation.
- Stop if guideline was not loaded in current turn for create/update/close operations.

## Mandatory Output Evidence
Return:
- issue number/title/state
- labels and compliance status
- traceability links/references (or explicit pending)

## Definition of Done
- Requested issue operation executed via MCP.
- Response includes compliance and traceability evidence.
