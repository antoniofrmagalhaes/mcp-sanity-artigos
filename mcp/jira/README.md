# MCP Jira - Task e Bug

Servidor MCP do Jira para operacoes de Task e Bug via stdio.

## Arquivos

- `mcp/jira/index.mjs`
- `mcp/jira/server.mjs`
- `mcp/jira/tools.mjs`
- `mcp/jira/examples/tool-calls.json`
- `mcp/jira/examples/tool-results.json`

## Configuracao (Codex/MCP)

- `command`: `node`
- `args`: `[/caminho/absoluto/para/mcp/jira/server.mjs]`
- `cwd`: raiz do repositorio

## Variaveis de ambiente

```env
JIRA_BASE_URL="https://seu-dominio.atlassian.net"
JIRA_AUTH_MODE="cloud"
JIRA_EMAIL="EMAIL_DA_CONTA_ATLASSIAN"
JIRA_API_TOKEN="API_TOKEN_GERADO"
JIRA_DEFAULT_PROJECT_KEY="KAN"
JIRA_KAN_PROJECT_KEY="KAN"
JIRA_TASK_ISSUETYPE_NAME="Task"
JIRA_BUG_ISSUETYPE_NAME="Bug"
```

Notas:

- `issueType` nao e aceito como argumento nas tools.
- o tipo da issue vem das env vars acima.
- `JIRA_KAN_PROJECT_KEY` e opcional para mapear a nomenclatura "KAN" para outro projeto fisico.
- retorno de erro segue o padrao MCP com `isError: true`.

## Tools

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

## Contrato de retorno

Sucesso:

```json
{
  "content": [{"type": "text", "text": "..."}]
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

- `mcp/jira/examples/tool-calls.json`
- `mcp/jira/examples/tool-results.json`
