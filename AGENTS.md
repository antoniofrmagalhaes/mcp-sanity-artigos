## Context Loading Policy

Use on-demand reading only. Do not preload documentation unless the task scope requires it.

```yaml
read_nextjs_docs: false
read_style_guideline: false
read_docs_index: false
read_project_structure_guideline: false
read_domain_guideline: false
read_runbook: false
read_skill_docs: false
read_report_docs: false
```

### Flip Rules

- `read_nextjs_docs: true` when the task changes Next.js code, routing, file structure, server/client boundaries, or framework-specific APIs.
- `read_style_guideline: true` when the task creates, edits, or reviews visual UI work.
- `read_docs_index: true` when the task is documentation-related and you need navigation across `docs/`.
- `read_project_structure_guideline: true` when the task creates, moves, reviews, or reorganizes project folders/files, or when placement ownership is unclear.
- `read_domain_guideline: true` when the task touches domain organization, `src/domains/`, or cross-domain import boundaries.
- `read_runbook: true` when the task is an execution flow that should follow a repeatable operational sequence.
- `read_skill_docs: true` when the task depends on a documented skill workflow such as planning, reporting, GitHub, or Jira operations.
- `read_report_docs: true` when the task is to assess, compare, or extend an existing report.

### Reading Discipline

- Start with the smallest document set that satisfies the current scope.
- Read only the relevant guide or skill for the task at hand.
- Do not open unrelated docs just because they exist.
- Expand context only if a blocker appears.

## Next.js Rule

This is not the Next.js you know. When `read_nextjs_docs: true`, read only the relevant guide in `node_modules/next/dist/docs/` for the exact API or convention being changed. Do not scan the full documentation tree.

## Visual Work Rule

If the task involves UI visuals, set `read_style_guideline: true` and load [`docs/guidelines/style-guideline/GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/style-guideline/GUIDELINE.md) before editing the interface.

## Documentation Work Rule

If the task is documentation work, set `read_docs_index: true` first and then load only the specific doc area needed for the request.

## Project Structure Rule

If the task changes or evaluates folder/file placement, set `read_project_structure_guideline: true` and load [`docs/guidelines/project-structure/GUIDELINE.md`](/home/antonio/dev/projetos/aeon/site-nathalia-adv/docs/guidelines/project-structure/GUIDELINE.md) before editing structure.

## Commit Rule

Sempre que terminar uma implementação, crie um commit com as alterações realizadas antes de encerrar o trabalho.

## Final Response Rule

Ao concluir uma implementação, não explique o que foi feito. Retorne apenas a mensagem de commit no formato:
`Commit criado: <hash> - <mensagem>`

## Build Rule

Em hipótese alguma rode `build` sem que o piloto peça explicitamente.
