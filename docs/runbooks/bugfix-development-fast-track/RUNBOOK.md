# RUNBOOK - Bugfix Development Fast Track

## Inputs
- `<JIRA_KEY>`
- `<GITHUB_ISSUE_NUMBER>`
- `<SHORT_SUMMARY>`
- `<SLUG>`
- `<ACCEPTANCE_CRITERIA>`

## Naming Contract
- Branch: `fix/<JIRA_KEY>-<SLUG>`
- Commit: `<JIRA_KEY> <SHORT_SUMMARY>`
- PR title: `<JIRA_KEY> - <SHORT_SUMMARY>`

## Operational Flow (Lean)
1. Enable MCPs with `./ativar-mcp-bainclan.sh ativar`.
2. Resolve issues in both systems:
- GitHub: `mcp__bain_github__github_issue_get(number=<GITHUB_ISSUE_NUMBER>)`
- Jira: `jira_task_get` or `jira_bug_get` based on issue type.
3. Preflight gate:
- `git status -sb`
- `git branch --show-current`
- Must be on `development` with in-scope changes only.
4. Implement the minimal safe fix and validate `<ACCEPTANCE_CRITERIA>`.
5. Create work branch from `development`:
- `mcp__bain_github__github_branch_create(name=fix/<JIRA_KEY>-<SLUG>, base=development)`
6. Commit and push:
- `mcp__bain_github__github_commit_create(message="<JIRA_KEY> <SHORT_SUMMARY>", all=true)`
- `mcp__bain_github__github_branch_push(branch=fix/<JIRA_KEY>-<SLUG>, setUpstream=true)`
7. Open PR to `development` with mandatory body sections:
- `Context`, `Root Cause`, `Changes`, `Validation`, `Risk/Notes`, `Traceability`
- Must include `Closes #<GITHUB_ISSUE_NUMBER>`
8. Move Jira to review immediately after PR creation:
- Resolve transition dynamically with `*_getTransitions`
- Apply `*_transition` to `EM REVISÃO`/`Em revisão`
9. Pre-merge readiness gate:
- PR mergeable clean, target `development`, naming contract valid, issue links present, changed files in scope.
10. Merge PR:
- `mcp__bain_github__github_pr_merge(number=<PR_NUMBER>, method=merge, resolveLinkedIssues=true)`
11. Post-merge traceability comments (mandatory) in both GitHub and Jira using the canonical template:
- `Context`, `Root Cause`, `Implemented Changes`, `Validation`, `Traceability`, `Outcome`
12. Hygiene and closure:
- Delete work branch local/remoto (`github_branch_delete`)
- Sync `development` (`github_branch_sync`)
- Move Jira to done (`Itens concluídos`/`Concluído`) via dynamic transition resolution
- Final verify: `git status -sb`, `git branch --list`

## Failure Policy (Mandatory)
- Any failure in any operational step MUST stop the run immediately.
- After stopping, communicate:
- failed step number/name
- command/tool attempted
- error summary
- current repository/issue state
- Then wait for explicit instruction before resuming.
- Do not skip steps, do not retry automatically, and do not continue by assumption.

## Hard Stops
- Issue lookup fails in GitHub or Jira.
- Current branch is not `development` at preflight.
- Out-of-scope changes without explicit justification.
- PR readiness gate fails.
- Jira transition to review/done not available.

## Final Evidence (Mandatory)
- Jira key + final status
- GitHub issue + final state
- Branch, commit hash, PR link/number, merge SHA
- `development` sync confirmation
- Final local branch/worktree status
