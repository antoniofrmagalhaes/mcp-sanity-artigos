# Runbook Documentation - Bugfix Development Fast Track

## Purpose
This runbook standardizes how an agent delivers a bugfix to `development` with full operational traceability across GitHub and Jira.

## Scope
- In scope: bugfix implementation, branch/PR lifecycle, Jira transitions, comments, merge, hygiene.
- Out of scope: hotfix to `main`, release/tag process.

## Runbook Files
- `RUNBOOK.md`: operational execution only.
- `README.md`: documentation, definitions, rules, and examples.

## Definitions
- `In-scope changes`: files directly needed for the bugfix.
- `Preflight gate`: mandatory checks before branch creation.
- `PR readiness gate`: mandatory checks before merge.
- `Hygiene`: branch deletion + sync back to `development`.
- `Done category`: Jira terminal status category equivalent to `Itens concluídos`.

## Required Inputs
- `<JIRA_KEY>`
- `<GITHUB_ISSUE_NUMBER>`
- `<SHORT_SUMMARY>`
- `<SLUG>`
- `<ACCEPTANCE_CRITERIA>`

## Naming Rules
- Branch: `fix/<JIRA_KEY>-<SLUG>`
- Commit: `<JIRA_KEY> <SHORT_SUMMARY>`
- PR title: `<JIRA_KEY> - <SHORT_SUMMARY>`

## Jira Transition Rules
- Review transition target: `EM REVISÃO` or `Em revisão`.
- Done transition target: `Itens concluídos` or `Concluído`, or equivalent done-category status.
- Transition IDs must be resolved dynamically from `*_getTransitions` before `*_transition`.

## Comment Policy (Both Systems)
A structured comment is mandatory in GitHub and Jira after merge.

Canonical sections:
- `Context`
- `Root Cause`
- `Implemented Changes`
- `Validation`
- `Traceability`
- `Outcome`

## PR Body Contract
PR body must include sections in this order:
- `Context`
- `Root Cause`
- `Changes`
- `Validation`
- `Risk/Notes`
- `Traceability`

Mandatory traceability line:
- `Closes #<GITHUB_ISSUE_NUMBER>`

## Cases
### Case A: Jira issue type is Task
Use task endpoints:
- `jira_task_get`
- `jira_task_getTransitions`
- `jira_task_transition`
- `jira_task_addComment`

### Case B: Jira issue type is Bug/Erro
Use bug endpoints:
- `jira_bug_get`
- `jira_bug_getTransitions`
- `jira_bug_transition`
- `jira_bug_addComment`

### Case C: Transition label differs
Use dynamic mapping and status category validation.
If no valid target transition exists, stop and post blocker note in both GitHub and Jira.

## Failure and Escalation
- Retry transient operational failures up to 2 times.
- If persistent failure remains, stop flow and record blocker note in both systems with:
- failed step
- attempted action
- error summary
- required intervention

## Rollback (Minimal)
If regression is detected after merge:
- Open revert PR to `development`.
- Link original PR and issues.
- Add rollback structured comments in GitHub and Jira.
- Reopen or re-transition Jira according to available workflow.

## Exit Criteria
- Bugfix merged in `development`.
- GitHub issue closed.
- Jira issue in done category.
- Work branch deleted local/remoto.
- Local repo on clean `development`.

## References
- `docs/guidelines/jira-issue-quality/GUIDELINE.md`
- `docs/guidelines/domain-organization/GUIDELINE.md`
