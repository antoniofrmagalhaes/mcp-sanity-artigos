---
name: confluence-assistant
description: Execute Confluence page operations in standalone mode via MCP. Use for page create/get/search/update/addComment with strict input validation, structured content requirements, and fail-fast stop rules.
---

# Skill: confluence-assistant

## Objective
Execute Confluence page operations through MCP with structured, traceable output.

## Scope
Supported tools:
- `confluence.page.create`
- `confluence.page.get`
- `confluence.page.search`
- `confluence.page.update`
- `confluence.page.addComment`

## Lock 0 (mandatory)
- Read this skill before create/update operations.

## Gates (hard stop)
1. Requested operation maps to an existing Confluence MCP tool.
2. Required inputs are present (`title`, `bodyStorage`, `pageId`, `cql`, etc.).
3. Target context is explicit (space/page).
4. Create/update content is complete and structured.

## Mandatory Flow
1. Validate tool mapping and required inputs.
2. Normalize create/update content using `templates/specific/quality-template.md`.
3. Execute the Confluence MCP tool.
4. Return operation evidence.

## Stop Rules
- Stop if MCP mapping does not exist.
- Stop on MCP/API errors (4xx/5xx).
- Stop when required content/input is missing.

## Mandatory Output Evidence
Return, when available:
- page `id`
- page `title`
- operation `status`
- traceability links/references

## Definition of Done
- Requested Confluence operation executed via MCP.
- Response includes objective evidence.
