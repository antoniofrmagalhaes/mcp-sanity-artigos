# MCP GitHub - GitFlow Operacional

Servidor MCP do GitHub para fluxo de entrega com cobertura de ciclo GitFlow:
- sincronização e criação de branch
- commit/push
- ciclo de PR (criar, consultar, aprovar, mergear)
- ciclo de issue (criar, consultar, buscar, comentar, fechar, reabrir, auditar comentarios/eventos)
- cleanup de branch
- criação de tag (hotfix/release)

## Arquivos

- `mcp/github/index.mjs`
- `mcp/github/server.mjs`
- `mcp/github/tools.mjs`
- `mcp/github/examples/tool-calls.json`
- `mcp/github/examples/tool-results.json`
- `mcp/github/scripts/smoke-issue-contract.mjs`
- `mcp/github/scripts/smoke-issue-e2e-mock.mjs`
- `mcp/github/scripts/smoke-transport-stdio.mjs`

## Configuracao (Codex/MCP)

- `command`: `node`
- `args`: `[/caminho/absoluto/para/mcp/github/server.mjs]`
- `cwd`: raiz do repositorio

## Variaveis de ambiente

```env
GITHUB_TOKEN="ghp_..."
GITHUB_API_URL="https://api.github.com"
GITHUB_DEFAULT_BASE_BRANCH="main"
GITHUB_OWNER="org-ou-usuario"   # opcional
GITHUB_REPO="nome-do-repo"       # opcional
```

Notas:

- `GITHUB_TOKEN` e obrigatorio para `github.pr.create`.
- Para `github.repo.setDefaultBranch`, o token precisa de permissao administrativa no repositorio.
  - Fine-grained PAT: `Administration` com nivel `Read and write`.
  - Classic PAT: escopo `repo` + usuario com papel `admin` no repositorio.
- Para `github.issue.create`, `github.issue.update`, `github.issue.comment`, `github.issue.close` e `github.issue.reopen`, o token precisa de permissao de escrita em Issues no repositório.
- `GITHUB_TOKEN` tambem e obrigatorio para operacoes de rede Git em remoto HTTPS do GitHub (`github.branch.sync`, `github.branch.create` com `syncBase=true`, e `github.branch.delete` com `deleteRemote=true`).
- se `GITHUB_OWNER`/`GITHUB_REPO` nao forem informados, o MCP tenta ler via `git remote get-url origin`.
- padrao de workflow/Jira:
  - PR title: `<ISSUE_KEY>-<n> - <resumo>`
  - branch: `feature|refactor|hotfix|bootstrap|docs|release|issue/<ISSUE_KEY>-<n>-<slug>`

## Tools

- `github.commit.create`
- `github.initialCommit.create`
- `github.repo.init`
- `github.remote.setOrigin`
- `github.branch.rename`
- `github.branch.push`
- `github.branch.sync`
- `github.branch.create`
- `github.branch.delete`
- `github.repo.setDefaultBranch`
- `github.preflight.check` (recomendado no inicio para fail-fast)
- `github.issue.create`
- `github.issue.get`
- `github.issue.search`
- `github.issue.update`
- `github.issue.comment`
- `github.issue.close`
- `github.issue.reopen`
- `github.issue.listComments`
- `github.issue.listEvents`
- `github.pr.create`
- `github.pr.get`
- `github.pr.approve`
- `github.pr.merge`
- `github.release.finalize`
- `github.tag.create`

### `github.issue.create` (detalhes)

Input:
- `title: string` (obrigatorio)
- `body: string` (obrigatorio; validado com checklist de secoes obrigatorias)
- `labels?: string[]` (opcional)
- `assignees?: string[]` (opcional)
- `workType?: "fix" | "hotfix" | "issue"` (opcional; para validar secoes extras de bug em `fix`/`hotfix`)

Regra de labels (aplicada automaticamente):
- labels sao normalizadas para lowercase e deduplicadas
- exatamente 1 label `prio:*` e obrigatoria (`prio:p0|prio:p1|prio:p2|prio:p3`)
- no maximo 1 `risk:*` (`risk:low|risk:medium|risk:high`)
- no maximo 1 `status:*` (`status:triage|status:ready|status:in-progress|status:blocked|status:review`)
- `status:*` e normalizado por conformidade: faltando requisito obrigatorio => `status:triage`; tudo completo => `status:ready`

Regra adicional de template:
- quando o contexto for de bug (`workType=fix|hotfix`, titulo `BUG (...)`, labels de bug/fix/hotfix ou secoes de bug no corpo), o checklist tambem considera:
  - `Bug reproduction`
  - `Current behavior`
  - `Expected behavior`
  - `Temporary workaround`
  - `End-to-end flow (Mermaid)` com bloco ```mermaid```

Preflight obrigatorio para `github.issue.*`:
- valida `GITHUB_TOKEN`;
- resolve `owner/repo`;
- valida conectividade GitHub API no repositorio alvo;
- valida existencia de labels base `prio:p0`, `prio:p1`, `prio:p2`, `prio:p3`.

### `github.issue.get` (detalhes)

Input:
- `number: number` (obrigatorio)

### `github.issue.search` (detalhes)

Input (todos opcionais):
- `query?: string` (texto livre; usa Search API)
- `state?: "open" | "closed" | "all"` (default `open`)
- `labels?: string[]`
- `assignee?: string`
- `sort?: "created" | "updated" | "comments"` (default `created`)
- `direction?: "asc" | "desc"` (default `desc`)
- `perPage?: number` (1-100, default `30`)
- `page?: number` (>=1, default `1`)

### `github.issue.update` (detalhes)

Input:
- `number: number` (obrigatorio)
- `title?: string` (opcional)
- `body?: string` (opcional)
- `labels?: string[]` (opcional; use `[]` para remover todas, mas a regra de labels continua ativa)
- `assignees?: string[]` (opcional; use `[]` para remover todos)
- `workType?: "fix" | "hotfix" | "issue"` (opcional; valida template de bug mesmo sem alterar body)
- `state?: "open" | "closed"` (opcional)

Regras:
- o retorno inclui checklist de conformidade (pass/fail por item obrigatorio)
- a politica de labels e validada em toda atualizacao (com labels informadas ou atuais da issue)
- `status:*` e normalizado automaticamente por conformidade (`triage`/`ready`)

## Observabilidade
- Acoes `github.issue.*` emitem log estruturado em `stderr` com:
  - `issueAction`
  - `status` (`ok`/`error`)
  - `durationMs`
  - `errorCode` (quando houver)

## Padrao de transporte MCP
- Framing oficial: **newline-delimited JSON-RPC**.
- Cliente e servidor devem usar o transporte stdio nativo do SDK MCP.

### `github.issue.comment` (detalhes)

Input:
- `number: number` (obrigatorio)
- `body: string` (obrigatorio)

### `github.issue.close` (detalhes)

Input:
- `number: number` (obrigatorio)
- `comment?: string` (opcional; comentario registrado antes do fechamento)
- `stateReason?: "completed" | "not_planned"` (opcional; default `completed`)

Recomendacao:
- quando `comment` for enviado, usar o template de qualidade em `docs/skills/github-issue-assistant/templates/specific/quality-template.md`.

### `github.issue.reopen` (detalhes)

Input:
- `number: number` (obrigatorio)
- `comment?: string` (opcional; comentario registrado antes da reabertura)

### `github.issue.listComments` (detalhes)

Input:
- `number: number` (obrigatorio)
- `perPage?: number` (1-100, default `30`)
- `page?: number` (>=1, default `1`)

### `github.issue.listEvents` (detalhes)

Input:
- `number: number` (obrigatorio)
- `perPage?: number` (1-100, default `30`)
- `page?: number` (>=1, default `1`)

### `github.pr.create` (detalhes)

Input:

- `title: string` (obrigatorio) no formato `<ISSUE_KEY>-<n> - <resumo>`
- `jiraKey?: string` (opcional; se informado, precisa bater com o title)
- `workType?: \"feature\" | \"refactor\" | \"hotfix\" | \"bootstrap\" | \"docs\" | \"release\" | \"issue\"` (opcional)
- `allowBootstrapToMain?: boolean` (opcional; so para bootstrap inicial em repositorio virgem)
- `body?: string` (opcional; se ausente, o MCP gera body padrao automatico)
- `base?: string` (opcional)
- `head?: string` (opcional)
- `draft?: boolean` (opcional)

### `github.pr.get` (detalhes)

Input:
- `number: number` (obrigatorio)

## Bootstrap 100% MCP (novas tools)

Sequencia recomendada:
1. `github.repo.init`
2. `github.remote.setOrigin`
3. `github.initialCommit.create`
4. `github.branch.push` (main)
5. `github.branch.create` (development)
6. `github.branch.push` (development)
7. `github.repo.setDefaultBranch` (`development`)

### `github.repo.init`
- Inicializa repositório local quando `.git` estiver ausente.
- Input:
  - `initialBranch?: string` (default `main`)
  - `ifExists?: "error" | "ignore"` (default `ignore`)

### `github.remote.setOrigin`
- Define/atualiza remote local (default `origin`).
- Input:
  - `remoteUrl: string` (obrigatorio)
  - `remote?: string` (default `origin`)
  - `overwrite?: boolean` (default `true`)

### `github.branch.rename`
- Renomeia branch local com push opcional.
- Input:
  - `to: string` (obrigatorio)
  - `from?: string` (default branch atual)
  - `push?: boolean` (default `false`)
  - `remote?: string` (default `origin`)
  - `setUpstream?: boolean` (default `true`)
  - `deleteOldRemote?: boolean` (default `false`)

### `github.initialCommit.create`
- Cria somente o primeiro commit do repositório.
- Regra: mensagem deve ser exatamente `commit inicial`.
- Bloqueia se já existir `HEAD`.
- Input:
  - `message?: string` (default e valor permitido: `commit inicial`)
  - `all?: boolean` (default `true`)
  - `push?: boolean` (default `false`)
  - `remote?: string` (default `origin`)
  - `setUpstream?: boolean` (default `true`)

### Excecoes de bootstrap em tools existentes
- `github.commit.create`:
  - `skipJiraGate?: boolean` (default `false`)
  - quando `true`, so aceita mensagem **exata** `commit inicial` e apenas sem commits anteriores.
- `github.branch.create`:
  - `skipJiraGate?: boolean` (default `false`)
  - quando `true`, so aceita branch `development`.

### `github.pr.approve` (detalhes)

Input:
- `number: number` (obrigatorio)
- `body?: string` (opcional)

Nota:
- Se o token/usuario nao puder auto-aprovar a propria PR por politica do GitHub, o endpoint pode retornar erro.

### `github.pr.merge` (detalhes)

Input:
- `number: number` (obrigatorio)
- `method?: "merge"` (opcional; default `merge`)
- `commitTitle?: string` (opcional)
- `commitMessage?: string` (opcional)
- `resolveLinkedIssues?: boolean` (opcional; default `true`)
- `linkedIssueNumbers?: number[]` (opcional; complementa deteccao automatica no corpo da PR)
- `issueCloseComment?: string` (opcional; comentario para fechamento automatico)
- `issueCloseStateReason?: "completed" | "not_planned"` (opcional; default `completed`)

Comportamento:
- quando `resolveLinkedIssues=true`, o MCP fecha automaticamente issues vinculadas por palavras-chave no corpo da PR (`close|fix|resolve #<n>`) e/ou informadas em `linkedIssueNumbers`.
- deteccao automatica considera apenas referencias curtas `#<numero>` no mesmo repositorio.
- para referencias cross-repo, use `linkedIssueNumbers`.

## Politica operacional
- Para operacoes GitHub no fluxo, priorize MCP.
- Nao usar `gh` quando MCP cobre a acao.
- Se MCP ainda nao cobrir uma acao necessaria, atualize o MCP antes de usar fallback.

Regras automaticas:

- Se `workType` nao vier, o MCP tenta inferir pelo prefixo do branch (`feature/`, `refactor/`, `hotfix/`, `bootstrap/`, `docs/`, `release/`, `issue/`).
- Se `base` nao vier:
  - `feature/refactor` -> `development`
  - `hotfix` -> `main`
  - `bootstrap` -> `development`
  - `docs` -> `development`
  - `issue` -> `development`
  - `release` -> `main`
- Validacao de destino:
  - `feature/refactor` so podem abrir PR para `development`
  - `hotfix` so pode abrir PR para `main`
  - `release` so pode abrir PR para `main`
  - `bootstrap` vai para `development`; `main` so com `allowBootstrapToMain=true`
  - `docs` pode abrir PR para `development` (e tambem `main/master` quando necessario)
  - `issue` so pode abrir PR para `development`

### `github.preflight.check` (detalhes)

Input (todos opcionais):
- `requireCleanWorktree?: boolean` (default `true`)
- `checkRemoteConnectivity?: boolean` (default `true`)
- `checkGithubToken?: boolean` (default `true`)
- `expectedRemoteBranches?: string[]` (default `["main","development"]`)

Nota:
- essa verificacao continua **opt-in**, mas quando executada sem parametros ja valida token + conectividade para falhar cedo.

### `github.repo.setDefaultBranch` (detalhes)

Input:
- `defaultBranch: string` (obrigatorio, ex.: `development`)
- `verifyRemoteBranch?: boolean` (opcional, default `true`)

Comportamento:
- valida `GITHUB_TOKEN`;
- resolve `owner/repo` (env ou `origin`);
- opcionalmente valida que a branch existe no remoto (`git ls-remote --heads origin <branch>`);
- executa `PATCH /repos/{owner}/{repo}` com `default_branch`.

### `github.release.finalize` (detalhes)

Input:
- `number: number` (obrigatorio, PR de release em `main`)
- `tag: string` (obrigatorio, ex.: `v1.2.0`)
- `jiraKey: string` (obrigatorio, ex.: `<ISSUE_KEY>-123`)
- `method?: "merge"` (opcional)
- `commitTitle?: string` (opcional)
- `commitMessage?: string` (opcional)
- `tagMessage?: string` (opcional, gera tag annotated)
- `forceTag?: boolean` (opcional, default `false`)

Comportamento:
- valida que a PR tem base `main`
- executa merge
- cria tag via GitHub API no SHA do merge
- comenta automaticamente na issue Jira com evidencias (`tag`, `sha`, `pr`, `timestamp`)

## Contrato de retorno

Sucesso:

```json
{
  "content": [{"type": "text", "text": "{\n  \"ok\": true\n}"}]
}
```

Erro:

```json
{
  "isError": true,
  "content": [{"type": "text", "text": "Erro: ..."}]
}
```

## Exemplos

- `mcp/github/examples/tool-calls.json`
- `mcp/github/examples/tool-results.json`

## Smoke test de contrato (issue)

```bash
node mcp/github/scripts/smoke-issue-contract.mjs
```
