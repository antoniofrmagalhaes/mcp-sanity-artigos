# jira-assistant

Standalone skill for Jira Task and Bug operations using repository MCP tools.

## What this skill does
- Creates, reads, updates, comments, searches, transitions, and links Jira items.
- Enforces minimum quality and traceability before MCP calls.
- Applies fail-fast gates for invalid or incomplete requests.

## Tool mapping
- `jira.task.create|get|search|update|addComment|getTransitions|transition|link`
- `jira.bug.create|get|search|update|addComment|getTransitions|transition`

## Quality baseline
- Follow `docs/guidelines/jira-issue-quality.md`.

## Examples
- Create task: "Create Jira task to document deployment runbook"
- Transition bug: "Move `KAN-123` to transition `31`"
- Search task: "Search tasks with JQL `project = KAN ORDER BY created DESC`"

## Out of scope
- GitHub operations
- Confluence operations
- Any non-MCP fallback when MCP tool exists
