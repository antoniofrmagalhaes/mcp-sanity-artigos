---
name: jira-assistant
description: Execute Jira Task and Bug lifecycle operations in standalone mode via MCP. Use for create/get/search/update/addComment/getTransitions/transition/link with mandatory quality checks and traceability outputs.
---

# Skill: jira-assistant

## Objective
Execute Jira Task/Bug operations via MCP with strict validation and traceable output.

## Scope
Supported tools:
- `jira.task.*`
- `jira.bug.*`

## Lock 0 (mandatory)
- Read `docs/guidelines/jira-issue-quality/GUIDELINE.md` before create/update.

## Gates (hard stop)
1. `issueAction` is explicit and supported.
2. Required inputs for selected action are present.
3. Quality sections are complete for create/update.

## Intake Contract
- Baseline orchestration input: `issueAction` (used to route the requested MCP action)
- create: `summary`
- get/update/addComment/getTransitions/transition: `issueKey`
- transition: `transitionId`
- search: `jql`

## Mandatory Flow
1. Validate gates in order.
2. Build normalized payload.
3. Execute Jira MCP operation.
4. Return operation evidence.

## Stop Rules
- Stop on unmapped operation.
- Stop on MCP/API errors (4xx/5xx).
- Stop if quality guideline was not loaded in current turn for create/update operations.

## Mandatory Output Evidence
Return:
- issue key/id
- operation executed
- quality/checklist status when applicable
- traceability summary

## Definition of Done
- Requested Jira action executed via MCP.
- Response includes objective evidence without missing mandatory fields.
