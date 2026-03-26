# MCPs do Projeto

Este diretório concentra os servidores MCP usados no projeto, no padrão novo:

- um diretório por MCP, direto em `mcp/`
- sem subpastas `provider/project`

## Estrutura

```text
mcp/
  _shared/
  _templates/
  confluence/
  jira/
  github/
  sanity/
```

## MCPs disponíveis

### `confluence`

- Arquivos principais: `mcp/confluence/index.mjs`, `mcp/confluence/server.mjs`, `mcp/confluence/tools.mjs`, `mcp/confluence/README.md`
- Tools:
  - `confluence.page.create`
  - `confluence.page.get`
  - `confluence.page.search`
  - `confluence.page.update`
  - `confluence.page.addComment`

### `jira`

- Arquivos principais: `mcp/jira/index.mjs`, `mcp/jira/server.mjs`, `mcp/jira/tools.mjs`, `mcp/jira/README.md`
- Tools:
  - `jira.task.create`
  - `jira.task.get`
  - `jira.task.search`
  - `jira.task.update`
  - `jira.task.addComment`
  - `jira.task.getTransitions`
  - `jira.task.transition`
  - `jira.task.link`
  - `jira.bug.create`
  - `jira.bug.get`
  - `jira.bug.search`
  - `jira.bug.update`
  - `jira.bug.addComment`
  - `jira.bug.getTransitions`
  - `jira.bug.transition`

### `github`

- Arquivos principais: `mcp/github/index.mjs`, `mcp/github/server.mjs`, `mcp/github/tools.mjs`, `mcp/github/README.md`
- Tools:
  - `github.commit.create`
  - `github.branch.push`
  - `github.branch.sync`
  - `github.branch.create`
  - `github.branch.delete`
  - `github.repo.setDefaultBranch`
  - `github.issue.create`
  - `github.issue.get`
  - `github.issue.comment`
  - `github.issue.close`
  - `github.pr.create`
  - `github.pr.get`
  - `github.pr.approve`
  - `github.pr.merge`
  - `github.tag.create`

### `sanity`

- Arquivos principais: `mcp/sanity/index.mjs`, `mcp/sanity/server.mjs`, `mcp/sanity/tools.mjs`, `mcp/sanity/README.md`
- Tools:
  - `sanity.media.seed`
  - `sanity.document.query`
  - `sanity.document.get`

## Variáveis de ambiente

As variáveis abaixo estão em `mcp/.env.example` e cobrem Confluence, Jira e GitHub.

```env
# CONFLUENCE
CONFLUENCE_BASE_URL=
CONFLUENCE_AUTH_MODE=
CONFLUENCE_EMAIL=
CONFLUENCE_API_TOKEN=
CONFLUENCE_DEFAULT_SPACE_KEY=

# JIRA
JIRA_BASE_URL=
JIRA_AUTH_MODE=
JIRA_EMAIL=
JIRA_API_TOKEN=
JIRA_DEFAULT_PROJECT_KEY=
JIRA_TASK_ISSUETYPE_NAME=
JIRA_BUG_ISSUETYPE_NAME=

# GITHUB
GITHUB_TOKEN=
GITHUB_OWNER=
GITHUB_REPO=
GITHUB_API_URL="https://api.github.com"
GITHUB_DEFAULT_BASE_BRANCH=

# SANITY
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-03-01
SANITY_API_TOKEN=

```

## Configuração no Codex

Config base por MCP:

- `command`: `node`
- `cwd`: raiz do repositório
- `args`:
  - Confluence: `[/caminho/absoluto/para/mcp/confluence/server.mjs]`
  - Jira: `[/caminho/absoluto/para/mcp/jira/server.mjs]`
  - GitHub: `[/caminho/absoluto/para/mcp/github/server.mjs]`
  - Sanity: `[/caminho/absoluto/para/mcp/sanity/server.mjs]`

## Convenções

- `index.mjs`: entrada stdio do MCP
- `tools.mjs`: catálogo de tools + handlers
- `README.md`: contrato humano do MCP
- `examples/tool-calls.json` e `examples/tool-results.json`: exemplos de uso/retorno
- `_shared/`: utilitários compartilhados entre MCPs

## Template para novo MCP

1. Copie `mcp/_templates/mcp-server` para `mcp/<mcp-name>`.
2. Ajuste `index.mjs`, `tools.mjs`, `README.md`.
3. Adicione `examples/` com pelo menos 1 sucesso e 1 erro.

## Validação de layout

Da raiz do repositório, execute:

```bash
node mcp/_shared/check-layout.mjs
```

## Smoke-test da estrutura MCP

Depois de preencher as envs, execute:

```bash
node mcp/_shared/smoke-test.mjs
```

O script valida:

- envs mínimas para `confluence`, `jira` e `github`
- shape de `tools` (`name`, `description`, `inputSchema.additionalProperties=false`)
- contrato básico de retorno de `callTool`
