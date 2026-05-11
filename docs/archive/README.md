# Archive

This area stores historical, temporary, migration, and working artifacts that are not
part of the active application surface.

Use this area for:

- previous `todo/` notes that should be preserved but are not active plans
- imported reference files used during migration or research
- one-off recommendations, audits, drafts, and exported reports
- old test fixtures or snapshots that are useful as evidence but are not part of the
  app, CI, or repository automation

Do not use this area for executable repository automation. Scripts still invoked by
`package.json`, CI, MCP servers, or local workflows should remain in their owning
automation folder, such as `scripts/` or `mcp/<service>/scripts/`.
