# GUIDELINE - GitHub PR Quality

## Goal
Enforce minimum quality for GitHub pull request creation, review, and merge readiness.

## Mandatory Structure
PR descriptions MUST include:
- `Context`
- `Objective`
- `Scope in`
- `Scope out`
- `Changes`
- `Validation`
- `Risk/Notes`
- `Traceability`

## Title Rule
PR title MUST be direct and concise.
- Sentence case.
- No unnecessary prefixes, tags, or wrappers.
- Keep the title aligned with the actual change.

## Traceability Rule
Cross-system references MUST stay in `Traceability`:
- Jira issue
- related GitHub issue
- supporting report or plan
- external references when relevant

Use clickable links (`[label](url)`) or `pending`.

## Merge Readiness
Before merge, verify:
- scope matches the branch name and change set
- validation evidence is present
- risks are explicit
- no unrelated files are included
- linked work items are current

## Quality Standard
The PR should let a reviewer answer:
- what changed
- why it changed
- how it was validated
- what the risk is
- where to find traceability
