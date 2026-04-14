# github-issue-assistant

Standalone skill for GitHub Issue lifecycle operations with strict quality and compliance controls.

## Source Of Truth
- [`SKILL.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/skills/github-issue-assistant/SKILL.md)

## What this skill does
- Creates, reads, searches, updates, comments, closes, reopens, and audits issue history.
- Applies issue quality guideline before MCP execution.
- Enforces objective compliance status based on mandatory sections.

## Tool mapping
- `github.issue.create`
- `github.issue.get`
- `github.issue.search`
- `github.issue.update`
- `github.issue.comment`
- `github.issue.close`
- `github.issue.reopen`
- `github.issue.listComments`
- `github.issue.listEvents`

## Quality baseline
- Guideline: [`docs/guidelines/github-issue-companion-quality/GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/github-issue-companion-quality/GUIDELINE.md)
- Template: `templates/specific/quality-template.md`

## Examples
- "Create a BUG issue with full reproduction and validation sections"
- "Update issue #123 body to include missing traceability"
- "Close issue #77 with completion evidence"
