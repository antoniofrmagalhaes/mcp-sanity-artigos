# github-assistant

Standalone skill for non-issue GitHub operations using repository MCP tools.

## What this skill does
- Handles branch lifecycle, commits, PR lifecycle, merges, tags, and release finalize.
- Applies fail-fast gates for preflight and PR quality.
- Produces operational traceability for each executed action.

## Important boundary
This skill does **not** handle GitHub Issues.
If the request is about `github.issue.*`, use:
- `docs/skills/github-issue-assistant/SKILL.md`

## Tool mapping (non-issue)
- `github.preflight.check`
- `github.branch.create|sync|push|delete`
- `github.commit.create`
- `github.pr.create|get|approve|merge`
- `github.tag.create`
- `github.release.finalize`
- `github.repo.setDefaultBranch`

## Quality baseline
- Follow `docs/guidelines/github-pr-quality.md` for PR operations.
- Use template at `templates/specific/quality-template.md` for PR body composition.

## Examples
- "Create branch from development and push with upstream"
- "Create PR from feature branch to development"
- "Merge PR #42 and finalize release tag v1.4.0"
