# confluence-assistant

Standalone skill for Confluence page operations using repository MCP tools.

## What this skill does
- Creates and updates pages with structured content.
- Gets and searches pages using page id or CQL.
- Adds comments to existing pages.

## Tool mapping
- `confluence.page.create`
- `confluence.page.get`
- `confluence.page.search`
- `confluence.page.update`
- `confluence.page.addComment`

## Quality baseline
- Use `templates/specific/quality-template.md` for page create/update content.
- Keep content objective and traceable.

## Examples
- "Create a Confluence page for release checklist"
- "Search pages with CQL by title and space"
- "Update page `123456` with new validation section"
