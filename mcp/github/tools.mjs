import path from 'node:path'
import fs from 'node:fs'
import os from 'node:os'
import {execFile} from 'node:child_process'
import {fileURLToPath} from 'node:url'

import {errorResult, jsonResult} from '../_shared/result.mjs'
import {findRepoRoot, readDotEnv, readEnv} from '../_shared/dotenv.mjs'
import {requireString} from '../_shared/validate.mjs'

export const serverInfo = {name: 'github-mcp', version: '0.4.0'}

export const tools = [
  {
    name: 'github.initialCommit.create',
    description:
      'Cria exclusivamente o commit inicial de bootstrap (`commit inicial`) em repositório sem HEAD, com push opcional.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        message: {
          type: 'string',
          description: 'Mensagem do commit inicial. Quando informada, deve ser exatamente `commit inicial`.',
        },
        all: {
          type: 'boolean',
          description: 'Se true, executa git add -A antes do commit (default: true).',
        },
        push: {
          type: 'boolean',
          description: 'Se true, faz push do branch atual apos commit (default: false).',
        },
        remote: {
          type: 'string',
          description: 'Remote para push (default: origin).',
        },
        setUpstream: {
          type: 'boolean',
          description: 'Se true, usa -u no push quando push=true (default: true).',
        },
      },
    },
  },
  {
    name: 'github.repo.init',
    description: 'Inicializa repositório Git local (quando ausente) com branch inicial configurável.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        initialBranch: {
          type: 'string',
          description: 'Branch inicial desejada (default: main).',
        },
        ifExists: {
          type: 'string',
          description: 'Comportamento quando .git ja existe: error | ignore (default: ignore).',
        },
      },
    },
  },
  {
    name: 'github.remote.setOrigin',
    description: 'Configura/atualiza remote local (por padrão origin) para uma URL alvo.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['remoteUrl'],
      properties: {
        remoteUrl: {
          type: 'string',
          description: 'URL do remote (ex.: https://github.com/org/repo.git).',
        },
        remote: {
          type: 'string',
          description: 'Nome do remote local (default: origin).',
        },
        overwrite: {
          type: 'boolean',
          description: 'Se true, atualiza URL quando remote ja existir (default: true).',
        },
      },
    },
  },
  {
    name: 'github.branch.rename',
    description: 'Renomeia branch local (ex.: master -> main), com push opcional da nova branch.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['to'],
      properties: {
        to: {
          type: 'string',
          description: 'Novo nome da branch.',
        },
        from: {
          type: 'string',
          description: 'Nome atual da branch. Se ausente, usa branch corrente.',
        },
        push: {
          type: 'boolean',
          description: 'Se true, faz push da branch renomeada (default: false).',
        },
        remote: {
          type: 'string',
          description: 'Remote para push/delecao remota (default: origin).',
        },
        setUpstream: {
          type: 'boolean',
          description: 'Se true, usa -u no push quando push=true (default: true).',
        },
        deleteOldRemote: {
          type: 'boolean',
          description: 'Se true, remove branch remota antiga apos push da nova (default: false).',
        },
      },
    },
  },
  {
    name: 'github.commit.create',
    description: 'Cria commit local no repositório Git atual.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['message'],
      properties: {
        message: {type: 'string', description: 'Mensagem principal do commit.'},
        body: {type: 'string', description: 'Corpo opcional do commit.'},
        files: {
          type: 'array',
          description: 'Arquivos para adicionar no commit (opcional).',
          items: {type: 'string'},
        },
        all: {
          type: 'boolean',
          description: 'Se true, executa git add -A quando files nao for informado (default: true).',
        },
        push: {
          type: 'boolean',
          description: 'Se true, faz push do branch atual apos commit (default: false).',
        },
        skipJiraGate: {
          type: 'boolean',
          description:
            'Se true, ignora validação Jira. Permitido apenas para bootstrap inicial com mensagem exata "commit inicial".',
        },
        remote: {
          type: 'string',
          description: 'Remote para push (default: origin).',
        },
      },
    },
  },
  {
    name: 'github.branch.push',
    description: 'Faz push de um branch para o remote (com suporte a token GitHub).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        branch: {
          type: 'string',
          description: 'Branch para push (default: branch atual).',
        },
        remote: {
          type: 'string',
          description: 'Remote local (default: origin).',
        },
        setUpstream: {
          type: 'boolean',
          description: 'Se true, usa -u no push (default: true).',
        },
        useTokenAuth: {
          type: 'boolean',
          description: 'Se true, usa GITHUB_TOKEN no push HTTPS (default: true).',
        },
      },
    },
  },
  {
    name: 'github.branch.sync',
    description:
      'Sincroniza um branch local com o remoto via fast-forward (fetch + checkout + pull --ff-only).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        branch: {
          type: 'string',
          description: 'Branch alvo (default: development).',
        },
        remote: {
          type: 'string',
          description: 'Remote local (default: origin).',
        },
        createIfMissing: {
          type: 'boolean',
          description: 'Se true, cria branch local rastreando remote/branch quando ausente (default: true).',
        },
      },
    },
  },
  {
    name: 'github.branch.create',
    description:
      'Cria branch local a partir de um branch base, com opcional sincronização prévia do base.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['name'],
      properties: {
        name: {
          type: 'string',
          description: 'Nome do novo branch (ex.: refactor/<ISSUE_KEY>-123-slug).',
        },
        base: {
          type: 'string',
          description: 'Branch base (default: development).',
        },
        remote: {
          type: 'string',
          description: 'Remote local (default: origin).',
        },
        syncBase: {
          type: 'boolean',
          description: 'Se true, sincroniza base com fast-forward antes de criar (default: true).',
        },
        skipJiraGate: {
          type: 'boolean',
          description:
            'Se true, ignora validação Jira. Permitido apenas para bootstrap com branch "development".',
        },
      },
    },
  },
  {
    name: 'github.branch.delete',
    description: 'Remove branch local e/ou remoto (suporte ao cleanup pós-merge).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['name'],
      properties: {
        name: {
          type: 'string',
          description: 'Nome do branch a remover.',
        },
        remote: {
          type: 'string',
          description: 'Remote local (default: origin).',
        },
        deleteLocal: {
          type: 'boolean',
          description: 'Se true, remove branch local (default: true).',
        },
        deleteRemote: {
          type: 'boolean',
          description: 'Se true, remove branch remoto (default: true).',
        },
        forceLocal: {
          type: 'boolean',
          description: 'Se true, usa -D na deleção local (default: false).',
        },
        fallbackBranch: {
          type: 'string',
          description:
            'Se estiver no branch a ser removido, troca antes para este branch (default: development).',
        },
      },
    },
  },
  {
    name: 'github.repo.setDefaultBranch',
    description: 'Define a branch default do repositório no GitHub.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['defaultBranch'],
      properties: {
        defaultBranch: {
          type: 'string',
          description: 'Nome da branch que deve virar default no remoto (ex.: development).',
        },
        verifyRemoteBranch: {
          type: 'boolean',
          description: 'Se true, valida que a branch existe no remoto antes do PATCH (default: true).',
        },
      },
    },
  },
  {
    name: 'github.preflight.check',
    description:
      'Executa preflight de ambiente (workspace, remoto, token e branches esperadas) para fail-fast antes do fluxo.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        requireCleanWorktree: {
          type: 'boolean',
          description: 'Se true, marca falha quando houver arquivos modificados (default: true).',
        },
        checkRemoteConnectivity: {
          type: 'boolean',
          description: 'Se true, testa conectividade com origin via ls-remote (default: true).',
        },
        checkGithubToken: {
          type: 'boolean',
          description: 'Se true, valida GITHUB_TOKEN com chamada /user na API (default: true).',
        },
        checkRepoAdminPermission: {
          type: 'boolean',
          description:
            'Se true, valida se o token aparenta ter permissao administrativa no repo (necessaria para setDefaultBranch).',
        },
        expectedRemoteBranches: {
          type: 'array',
          description: 'Branches remotas esperadas em origin (default: [main, development]).',
          items: {type: 'string'},
        },
      },
    },
  },
  {
    name: 'github.issue.create',
    description: 'Cria uma GitHub Issue no repositório atual.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['title', 'body'],
      properties: {
        title: {type: 'string', description: 'Título da issue.'},
        body: {type: 'string', description: 'Descrição obrigatória da issue (markdown com template padrão).'},
        labels: {
          type: 'array',
          description: 'Labels opcionais.',
          items: {type: 'string'},
        },
        assignees: {
          type: 'array',
          description: 'Logins opcionais para atribuição.',
          items: {type: 'string'},
        },
        workType: {
          type: 'string',
          description: 'Tipo opcional para validacao de template: fix | hotfix | issue.',
        },
      },
    },
  },
  {
    name: 'github.issue.get',
    description: 'Consulta detalhes de uma GitHub Issue por número.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['number'],
      properties: {
        number: {type: 'number', description: 'Número da issue no GitHub.'},
      },
    },
  },
  {
    name: 'github.issue.search',
    description: 'Busca GitHub Issues no repositório atual por filtros e/ou texto livre.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        query: {type: 'string', description: 'Texto livre para busca (search API).'},
        state: {type: 'string', description: 'Estado: open | closed | all (default: open).'},
        labels: {
          type: 'array',
          description: 'Labels para filtrar (todas devem existir na issue).',
          items: {type: 'string'},
        },
        assignee: {type: 'string', description: 'Login do assignee (ou * para qualquer).'},
        sort: {type: 'string', description: 'Ordenacao: created | updated | comments (default: created).'},
        direction: {type: 'string', description: 'Direcao: asc | desc (default: desc).'},
        perPage: {type: 'number', description: 'Itens por pagina (1-100, default: 30).'},
        page: {type: 'number', description: 'Pagina (>=1, default: 1).'},
      },
    },
  },
  {
    name: 'github.issue.update',
    description: 'Edita campos de uma GitHub Issue por número.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['number'],
      properties: {
        number: {type: 'number', description: 'Número da issue no GitHub.'},
        title: {type: 'string', description: 'Novo título da issue.'},
        body: {type: 'string', description: 'Novo corpo da issue (markdown).'},
        labels: {
          type: 'array',
          description: 'Lista de labels. Envie array vazio para remover todas.',
          items: {type: 'string'},
        },
        assignees: {
          type: 'array',
          description: 'Lista de assignees. Envie array vazio para remover todos.',
          items: {type: 'string'},
        },
        workType: {
          type: 'string',
          description: 'Tipo opcional para validacao de template: fix | hotfix | issue.',
        },
        state: {
          type: 'string',
          description: 'Estado opcional da issue: open | closed.',
        },
      },
    },
  },
  {
    name: 'github.issue.comment',
    description: 'Adiciona comentário em uma GitHub Issue.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['number', 'body'],
      properties: {
        number: {type: 'number', description: 'Número da issue no GitHub.'},
        body: {type: 'string', description: 'Comentário em markdown.'},
      },
    },
  },
  {
    name: 'github.issue.close',
    description: 'Fecha uma GitHub Issue, com comentário opcional.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['number'],
      properties: {
        number: {type: 'number', description: 'Número da issue no GitHub.'},
        comment: {type: 'string', description: 'Comentário opcional antes do fechamento.'},
        stateReason: {
          type: 'string',
          description: 'Motivo opcional: completed | not_planned (default: completed).',
        },
      },
    },
  },
  {
    name: 'github.issue.reopen',
    description: 'Reabre uma GitHub Issue, com comentário opcional.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['number'],
      properties: {
        number: {type: 'number', description: 'Número da issue no GitHub.'},
        comment: {type: 'string', description: 'Comentário opcional antes da reabertura.'},
      },
    },
  },
  {
    name: 'github.issue.listComments',
    description: 'Lista comentários de uma GitHub Issue com paginação.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['number'],
      properties: {
        number: {type: 'number', description: 'Número da issue no GitHub.'},
        perPage: {type: 'number', description: 'Itens por pagina (1-100, default: 30).'},
        page: {type: 'number', description: 'Pagina (>=1, default: 1).'},
      },
    },
  },
  {
    name: 'github.issue.listEvents',
    description: 'Lista eventos de uma GitHub Issue com paginação.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['number'],
      properties: {
        number: {type: 'number', description: 'Número da issue no GitHub.'},
        perPage: {type: 'number', description: 'Itens por pagina (1-100, default: 30).'},
        page: {type: 'number', description: 'Pagina (>=1, default: 1).'},
      },
    },
  },
  {
    name: 'github.pr.create',
    description: 'Cria Pull Request no GitHub para o repositório atual.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['title'],
      properties: {
        title: {type: 'string', description: 'Titulo da PR. Formato: <ISSUE_KEY>-<n> - resumo.'},
        jiraKey: {
          type: 'string',
          description: 'Opcional. Ex.: <ISSUE_KEY>-123 (deve bater com o title).',
        },
        workType: {
          type: 'string',
          description:
            'Opcional. feature | refactor | fix | hotfix | bootstrap | docs | release | issue. Se ausente, tenta inferir do branch.',
        },
        allowBootstrapToMain: {
          type: 'boolean',
          description:
            'Opcional. Permite PR bootstrap para main apenas no bootstrap inicial do repositorio.',
        },
        body: {type: 'string', description: 'Corpo da PR (markdown).'},
        base: {
          type: 'string',
          description: 'Branch base (default: GITHUB_DEFAULT_BASE_BRANCH ou main).',
        },
        head: {
          type: 'string',
          description: 'Branch de origem (default: branch atual).',
        },
        draft: {type: 'boolean', description: 'Cria como draft (default: false).'},
      },
    },
  },
  {
    name: 'github.pr.get',
    description: 'Consulta detalhes de uma Pull Request por número.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['number'],
      properties: {
        number: {type: 'number', description: 'Numero da PR no GitHub.'},
      },
    },
  },
  {
    name: 'github.pr.approve',
    description: 'Registra aprovacao (review APPROVE) em uma Pull Request.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['number'],
      properties: {
        number: {type: 'number', description: 'Numero da PR no GitHub.'},
        body: {type: 'string', description: 'Comentario opcional da aprovacao.'},
      },
    },
  },
  {
    name: 'github.pr.merge',
    description: 'Executa merge de uma Pull Request no GitHub.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['number'],
      properties: {
        number: {type: 'number', description: 'Numero da PR no GitHub.'},
        method: {
          type: 'string',
          description: 'Metodo de merge: merge (default: merge).',
        },
        commitTitle: {
          type: 'string',
          description: 'Titulo do commit de merge.',
        },
        commitMessage: {
          type: 'string',
          description: 'Mensagem complementar do commit de merge.',
        },
        resolveLinkedIssues: {
          type: 'boolean',
          description:
            'Se true, fecha automaticamente issues vinculadas no corpo da PR (close/fix/resolve #n). Default: true.',
        },
        linkedIssueNumbers: {
          type: 'array',
          description: 'Lista opcional de issues para fechar apos merge (complementa deteccao automatica).',
          items: {type: 'number'},
        },
        issueCloseComment: {
          type: 'string',
          description: 'Comentário opcional usado no fechamento automático das issues.',
        },
        issueCloseStateReason: {
          type: 'string',
          description: 'Motivo no fechamento automático: completed | not_planned (default: completed).',
        },
      },
    },
  },
  {
    name: 'github.release.finalize',
    description:
      'Automatiza finalizacao de release: merge PR em main, cria tag e registra evidencia na issue Jira.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['number', 'tag', 'jiraKey'],
      properties: {
        number: {type: 'number', description: 'Numero da PR de release (base main).'},
        tag: {type: 'string', description: 'Tag semver alvo (ex.: v1.2.0).'},
        jiraKey: {
          type: 'string',
          description: 'Issue Jira para comentario automatico (ex.: <ISSUE_KEY>-123).',
        },
        method: {
          type: 'string',
          description: 'Metodo de merge: merge (default: merge).',
        },
        commitTitle: {
          type: 'string',
          description: 'Titulo do commit de merge.',
        },
        commitMessage: {
          type: 'string',
          description: 'Mensagem complementar do commit de merge.',
        },
        tagMessage: {
          type: 'string',
          description: 'Mensagem da tag annotated. Se ausente, cria tag lightweight.',
        },
        forceTag: {
          type: 'boolean',
          description: 'Se true, permite sobrescrever tag existente (default: false).',
        },
      },
    },
  },
  {
    name: 'github.tag.create',
    description: 'Cria tag Git local (annotated ou lightweight), com push opcional para o remote.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['tag'],
      properties: {
        tag: {
          type: 'string',
          description: 'Nome da tag (ex.: v1.4.4).',
        },
        message: {
          type: 'string',
          description: 'Mensagem da tag annotated. Se ausente, cria lightweight tag.',
        },
        target: {
          type: 'string',
          description: 'Commit/referência alvo (default: HEAD).',
        },
        push: {
          type: 'boolean',
          description: 'Se true, faz push da tag para o remote (default: true).',
        },
        remote: {
          type: 'string',
          description: 'Remote local (default: origin).',
        },
        force: {
          type: 'boolean',
          description: 'Se true, permite sobrescrever tag existente local/remota (default: false).',
        },
      },
    },
  },
]

const ISSUE_TOOL_NAMES = new Set([
  'github.issue.create',
  'github.issue.get',
  'github.issue.search',
  'github.issue.update',
  'github.issue.comment',
  'github.issue.close',
  'github.issue.reopen',
  'github.issue.listComments',
  'github.issue.listEvents',
])

export async function callTool(name, args) {
  const startedAt = Date.now()
  try {
    const result = await dispatchToolCall(name, args)
    if (ISSUE_TOOL_NAMES.has(name)) {
      logIssueAction({
        issueAction: name,
        status: 'ok',
        durationMs: Date.now() - startedAt,
      })
    }
    return result
  } catch (err) {
    if (ISSUE_TOOL_NAMES.has(name)) {
      logIssueAction({
        issueAction: name,
        status: 'error',
        durationMs: Date.now() - startedAt,
        errorCode: getErrorCode(err),
        errorMessage: String(err?.message || 'Unknown error'),
      })
    }
    return errorResult(err)
  }
}

async function dispatchToolCall(name, args) {
  if (name === 'github.initialCommit.create') return await createInitialCommit(args)
  if (name === 'github.repo.init') return await initRepo(args)
  if (name === 'github.remote.setOrigin') return await setRemoteOrigin(args)
  if (name === 'github.branch.rename') return await renameBranch(args)
  if (name === 'github.commit.create') return await createCommit(args)
  if (name === 'github.branch.push') return await pushBranch(args)
  if (name === 'github.branch.sync') return await syncBranch(args)
  if (name === 'github.branch.create') return await createBranch(args)
  if (name === 'github.branch.delete') return await deleteBranch(args)
  if (name === 'github.repo.setDefaultBranch') return await setDefaultBranch(args)
  if (name === 'github.preflight.check') return await preflightCheck(args)
  if (name === 'github.issue.create') return await createIssue(args)
  if (name === 'github.issue.get') return await getIssue(args)
  if (name === 'github.issue.search') return await searchIssues(args)
  if (name === 'github.issue.update') return await updateIssue(args)
  if (name === 'github.issue.comment') return await commentIssue(args)
  if (name === 'github.issue.close') return await closeIssue(args)
  if (name === 'github.issue.reopen') return await reopenIssue(args)
  if (name === 'github.issue.listComments') return await listIssueComments(args)
  if (name === 'github.issue.listEvents') return await listIssueEvents(args)
  if (name === 'github.pr.create') return await createPullRequest(args)
  if (name === 'github.pr.get') return await getPullRequest(args)
  if (name === 'github.pr.approve') return await approvePullRequest(args)
  if (name === 'github.pr.merge') return await mergePullRequest(args)
  if (name === 'github.release.finalize') return await finalizeRelease(args)
  if (name === 'github.tag.create') return await createTag(args)
  throw new Error(`Unknown tool: ${name}`)
}

function getRepoRoot() {
  const moduleDir = path.dirname(fileURLToPath(import.meta.url))
  const fromEnv = String(process.env?.GITHUB_REPO_ROOT || '').trim()
  if (fromEnv) return path.resolve(fromEnv)

  const fromCwd = findRepoRoot(process.cwd())
  if (fromCwd) return fromCwd

  const projectRootCandidate = path.resolve(moduleDir, '..', '..', '..')
  return findRepoRoot(projectRootCandidate) || findRepoRoot(moduleDir) || projectRootCandidate
}

function getConfig() {
  const repoRoot = getRepoRoot()
  const dotenv = readDotEnv({repoRoot})

  return {
    repoRoot,
    githubToken: readEnv('GITHUB_TOKEN', dotenv),
    githubApiUrl: readEnv('GITHUB_API_URL', dotenv) || 'https://api.github.com',
    githubDefaultBaseBranch: readEnv('GITHUB_DEFAULT_BASE_BRANCH', dotenv) || 'main',
    githubOwner: readEnv('GITHUB_OWNER', dotenv),
    githubRepo: readEnv('GITHUB_REPO', dotenv),
    jiraBaseUrl: readEnv('JIRA_BASE_URL', dotenv),
    jiraEmail: readEnv('JIRA_EMAIL', dotenv),
    jiraApiToken: readEnv('JIRA_API_TOKEN', dotenv),
    jiraKanProjectKey: readEnv('JIRA_KAN_PROJECT_KEY', dotenv),
    jiraDefaultProjectKey: readEnv('JIRA_DEFAULT_PROJECT_KEY', dotenv),
  }
}

function createToolError(code, message, {cause, details} = {}) {
  const err = new Error(`[${code}] ${message}`)
  err.code = code
  if (cause) err.cause = cause
  if (details !== undefined) err.details = details
  return err
}

function getErrorCode(err) {
  if (typeof err?.code === 'string' && err.code.trim()) return err.code.trim()
  const message = String(err?.message || '')
  const match = message.match(/^\[([A-Z0-9_]+)\]/)
  return match ? match[1] : 'UNHANDLED_ERROR'
}

function logIssueAction(fields) {
  const payload = {
    ts: new Date().toISOString(),
    source: 'github-mcp',
    event: 'issue-action',
    ...fields,
  }
  try {
    console.error(JSON.stringify(payload))
  } catch {
    // no-op
  }
}

function mapChecklistItems(checks, bodyText) {
  const raw = String(bodyText ?? '')
  return checks.map((check) => ({
    key: check.key,
    label: check.label,
    required: true,
    pass: check.re.test(raw),
  }))
}

function buildIssueComplianceReport(body, {workType} = {}) {
  const baseChecks = [
    {key: 'context', label: 'Context', re: /(^|\n)\s{0,3}(#{1,6}\s*)?Context\b/i},
    {key: 'impact', label: 'Impact', re: /(^|\n)\s{0,3}(#{1,6}\s*)?Impact\b/i},
    {key: 'scope_in', label: 'Scope in', re: /(^|\n)\s{0,3}(#{1,6}\s*)?Scope in\b/i},
    {key: 'scope_out', label: 'Scope out', re: /(^|\n)\s{0,3}(#{1,6}\s*)?Scope out\b/i},
    {key: 'acceptance_criteria', label: 'Acceptance criteria', re: /(^|\n)\s{0,3}(#{1,6}\s*)?Acceptance criteria\b/i},
    {key: 'validation', label: 'Validation', re: /(^|\n)\s{0,3}(#{1,6}\s*)?Validation\b/i},
    {key: 'traceability', label: 'Traceability', re: /(^|\n)\s{0,3}(#{1,6}\s*)?Traceability\b/i},
  ]
  const requiresBugChecklist = workType === 'fix' || workType === 'hotfix'
  const bugChecks =
    requiresBugChecklist
      ? [
          {key: 'bug_reproduction', label: 'Bug reproduction', re: /(^|\n)\s{0,3}(#{1,6}\s*)?Bug reproduction\b/i},
          {key: 'current_behavior', label: 'Current behavior', re: /(^|\n)\s{0,3}(#{1,6}\s*)?Current behavior\b/i},
          {key: 'expected_behavior', label: 'Expected behavior', re: /(^|\n)\s{0,3}(#{1,6}\s*)?Expected behavior\b/i},
          {key: 'temporary_workaround', label: 'Temporary workaround', re: /(^|\n)\s{0,3}(#{1,6}\s*)?Temporary workaround\b/i},
        ]
      : []

  const checklist = [...mapChecklistItems(baseChecks, body), ...mapChecklistItems(bugChecks, body)]
  const missing = checklist.filter((item) => !item.pass).map((item) => item.label)
  const passed = missing.length === 0
  const enforcedStatus = passed ? 'status:ready' : 'status:triage'

  return {
    passed,
    enforcedStatus,
    missing,
    checklist,
    policy: {
      triageWhenMissing: true,
      readyWhenComplete: true,
      bugChecklistInference: false,
    },
  }
}

function enforceIssueStatusByCompliance(labels, compliance) {
  const normalized = labels.map((label) => String(label).trim().toLowerCase()).filter(Boolean)
  const explicitStatus = normalized.find((label) => label.startsWith('status:'))
  const withoutStatus = normalized.filter((label) => !label.startsWith('status:'))

  // If mandatory sections are missing, triage is always enforced.
  if (!compliance?.passed) {
    return [...withoutStatus, 'status:triage']
  }

  // With full compliance, allow explicit workflow status when provided.
  const allowedExplicit = new Set(['status:blocked', 'status:in-progress', 'status:review', 'status:triage', 'status:ready'])
  if (explicitStatus && allowedExplicit.has(explicitStatus)) {
    return [...withoutStatus, explicitStatus]
  }

  return [...withoutStatus, compliance.enforcedStatus]
}

function ensureIssueRequiredLabelsExist(repoLabels) {
  const required = ['prio:p0', 'prio:p1', 'prio:p2', 'prio:p3']
  const missing = required.filter((label) => !repoLabels.has(label))
  if (missing.length > 0) {
    throw createToolError(
      'GH_PREFLIGHT_LABELS_MISSING',
      `Repository missing required labels: ${missing.join(', ')}. Create labels before issue operations.`,
    )
  }
}

async function ensureIssuePreflight(cfg) {
  if (!cfg.githubToken) {
    throw createToolError('GH_PREFLIGHT_TOKEN_MISSING', 'Missing env var: GITHUB_TOKEN')
  }

  let ownerRepo
  try {
    ownerRepo = await resolveOwnerRepo(cfg)
  } catch (err) {
    throw createToolError('GH_PREFLIGHT_OWNER_REPO_UNRESOLVED', `Could not resolve owner/repo: ${err.message}`, {cause: err})
  }
  const {owner, repo} = ownerRepo

  try {
    await githubApiRequest(cfg, `/repos/${owner}/${repo}`)
  } catch (err) {
    throw createToolError('GH_PREFLIGHT_API_UNREACHABLE', `GitHub API connectivity check failed for ${owner}/${repo}: ${err.message}`, {
      cause: err,
    })
  }

  let responseJson
  try {
    responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/labels?per_page=100`)
  } catch (err) {
    throw createToolError('GH_PREFLIGHT_LABELS_UNAVAILABLE', `Could not validate labels in ${owner}/${repo}: ${err.message}`, {
      cause: err,
    })
  }
  const labels = Array.isArray(responseJson)
    ? responseJson.map((item) => String(item?.name || '').trim().toLowerCase()).filter(Boolean)
    : []
  ensureIssueRequiredLabelsExist(new Set(labels))

  return {owner, repo}
}

async function preflightCheck(args) {
  const cfg = getConfig()
  const requireCleanWorktree =
    args?.requireCleanWorktree === undefined ? true : requireBoolean(args?.requireCleanWorktree, 'requireCleanWorktree')
  const checkRemoteConnectivity =
    args?.checkRemoteConnectivity === undefined
      ? true
      : requireBoolean(args?.checkRemoteConnectivity, 'checkRemoteConnectivity')
  const checkGithubToken =
    args?.checkGithubToken === undefined ? true : requireBoolean(args?.checkGithubToken, 'checkGithubToken')
  const checkRepoAdminPermission =
    args?.checkRepoAdminPermission === undefined
      ? false
      : requireBoolean(args?.checkRepoAdminPermission, 'checkRepoAdminPermission')
  const expectedRemoteBranches = Array.isArray(args?.expectedRemoteBranches)
    ? args.expectedRemoteBranches.filter((v) => typeof v === 'string' && v.trim()).map((v) => v.trim())
    : ['main', 'development']

  const checks = []
  const currentBranch = await getCurrentBranch(cfg.repoRoot)
  checks.push({name: 'current-branch-detected', status: 'pass', details: currentBranch})

  const statusPorcelain = (await run('git', ['status', '--porcelain'], {cwd: cfg.repoRoot})).stdout.trim()
  const isClean = !statusPorcelain
  checks.push({
    name: 'worktree-clean',
    status: isClean ? 'pass' : requireCleanWorktree ? 'fail' : 'warn',
    details: isClean ? 'clean' : 'dirty',
  })

  for (const branch of expectedRemoteBranches) {
    const hasTracking = await remoteTrackingBranchExists(cfg.repoRoot, 'origin', branch)
    checks.push({
      name: `remote-branch-origin/${branch}`,
      status: hasTracking ? 'pass' : 'warn',
      details: hasTracking ? 'found' : 'missing in local tracking refs',
    })
  }

  if (checkRemoteConnectivity) {
    try {
      await runGitNetworkCommand({
        cfg,
        remote: 'origin',
        args: ['ls-remote', '--heads', 'origin'],
        requireTokenForGitHubHttps: true,
      })
      checks.push({name: 'remote-connectivity-origin', status: 'pass', details: 'reachable'})
    } catch (err) {
      checks.push({name: 'remote-connectivity-origin', status: 'fail', details: String(err?.message || 'failed')})
    }
  }

  if (checkGithubToken) {
    if (!cfg.githubToken) {
      checks.push({name: 'github-token', status: 'fail', details: 'missing GITHUB_TOKEN'})
    } else {
      try {
        const user = await githubApiRequest(cfg, '/user')
        checks.push({name: 'github-token', status: 'pass', details: `ok (${user?.login || 'user'})`})
      } catch (err) {
        checks.push({name: 'github-token', status: 'fail', details: String(err?.message || 'token check failed')})
      }
    }
  }

  if (checkRepoAdminPermission) {
    if (!cfg.githubToken) {
      checks.push({name: 'github-repo-admin', status: 'fail', details: 'missing GITHUB_TOKEN'})
    } else {
      try {
        const {owner, repo} = await resolveOwnerRepo(cfg)
        const repoInfo = await githubApiRequest(cfg, `/repos/${owner}/${repo}`)
        const isAdmin = repoInfo?.permissions?.admin === true
        checks.push({
          name: 'github-repo-admin',
          status: isAdmin ? 'pass' : 'warn',
          details: isAdmin
            ? `admin=true (${owner}/${repo})`
            : `admin flag not true for token in ${owner}/${repo}; setDefaultBranch may fail`,
        })
      } catch (err) {
        checks.push({name: 'github-repo-admin', status: 'fail', details: String(err?.message || 'admin check failed')})
      }
    }
  }

  const hasFailure = checks.some((c) => c.status === 'fail')
  return jsonResult({
    ok: true,
    preflight: {
      requested: {
        requireCleanWorktree,
        checkRemoteConnectivity,
        checkGithubToken,
        checkRepoAdminPermission,
        expectedRemoteBranches,
      },
      currentBranch,
      passed: !hasFailure,
      checks,
    },
  })
}

async function setDefaultBranch(args) {
  const cfg = getConfig()
  const defaultBranch = requireString(args?.defaultBranch, 'defaultBranch').trim()
  const verifyRemoteBranch =
    args?.verifyRemoteBranch === undefined ? true : requireBoolean(args?.verifyRemoteBranch, 'verifyRemoteBranch')

  if (!cfg.githubToken) {
    throw createToolError('GH_DEFAULT_BRANCH_TOKEN_MISSING', 'Missing env var: GITHUB_TOKEN')
  }

  if (verifyRemoteBranch) {
    const remoteLookup = await runGitNetworkCommand({
      cfg,
      remote: 'origin',
      args: ['ls-remote', '--heads', 'origin', defaultBranch],
      requireTokenForGitHubHttps: true,
    })
    if (!remoteLookup.stdout.trim()) {
      throw createToolError(
        'GH_DEFAULT_BRANCH_REMOTE_MISSING',
        `Remote branch "${defaultBranch}" was not found in origin.`,
      )
    }
  }

  const {owner, repo} = await resolveOwnerRepo(cfg)
  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}`, {
    method: 'PATCH',
    body: {default_branch: defaultBranch},
  })

  return jsonResult({
    ok: true,
    repository: {
      owner,
      repo,
      defaultBranch: responseJson?.default_branch || defaultBranch,
      htmlUrl: responseJson?.html_url || null,
      apiUrl: responseJson?.url || null,
    },
    request: {
      defaultBranch,
      verifyRemoteBranch,
    },
  })
}

async function initRepo(args) {
  const cfg = getConfig()
  const initialBranch =
    typeof args?.initialBranch === 'string' && args.initialBranch.trim() ? args.initialBranch.trim() : 'main'
  const ifExistsRaw = typeof args?.ifExists === 'string' ? args.ifExists.trim().toLowerCase() : 'ignore'
  if (!['error', 'ignore'].includes(ifExistsRaw)) {
    throw new Error('Invalid input: ifExists must be "error" or "ignore"')
  }

  const gitDir = path.join(cfg.repoRoot, '.git')
  const alreadyInitialized = fs.existsSync(gitDir)
  if (alreadyInitialized && ifExistsRaw === 'error') {
    throw new Error(`Repository already initialized at ${cfg.repoRoot}`)
  }

  if (!alreadyInitialized) {
    await run('git', ['init'], {cwd: cfg.repoRoot})
  }

  const current = await getCurrentBranch(cfg.repoRoot)
  if (current !== initialBranch) {
    await run('git', ['branch', '-M', initialBranch], {cwd: cfg.repoRoot})
  }
  const normalizedCurrent = await getCurrentBranch(cfg.repoRoot)

  return jsonResult({
    ok: true,
    repository: {
      root: cfg.repoRoot,
      alreadyInitialized,
      initialBranchRequested: initialBranch,
      currentBranch: normalizedCurrent,
      ifExists: ifExistsRaw,
    },
  })
}

async function createInitialCommit(args) {
  const cfg = getConfig()
  const message =
    args?.message === undefined ? 'commit inicial' : requireString(args?.message, 'message')
  const all = args?.all === undefined ? true : requireBoolean(args?.all, 'all')
  const push = args?.push === undefined ? false : requireBoolean(args?.push, 'push')
  const remote = typeof args?.remote === 'string' && args.remote.trim() ? args.remote.trim() : 'origin'
  const setUpstream =
    args?.setUpstream === undefined ? true : requireBoolean(args?.setUpstream, 'setUpstream')

  if (message !== 'commit inicial') {
    throw new Error('Invalid message for bootstrap initial commit. Expected exactly: "commit inicial"')
  }

  const hasAnyCommit = await hasGitCommit(cfg.repoRoot)
  if (hasAnyCommit) {
    throw new Error('Initial commit blocked: repository already has commits (HEAD exists)')
  }

  if (all) {
    await run('git', ['add', '-A'], {cwd: cfg.repoRoot})
  }

  const staged = await run('git', ['diff', '--cached', '--name-only'], {cwd: cfg.repoRoot})
  const stagedFiles = staged.stdout
    .split('\n')
    .map((v) => v.trim())
    .filter(Boolean)

  if (stagedFiles.length === 0) {
    throw new Error('No staged changes to commit')
  }

  await run('git', ['commit', '-m', message], {cwd: cfg.repoRoot})
  const commitHash = (await run('git', ['rev-parse', 'HEAD'], {cwd: cfg.repoRoot})).stdout.trim()
  const branch = await getCurrentBranch(cfg.repoRoot)

  let pushed = false
  if (push) {
    if (!cfg.githubToken) throw new Error('Missing env var: GITHUB_TOKEN')
    await runGitPushWithAskPass({cfg, remote, branch, setUpstream})
    pushed = true
  }

  return jsonResult({
    ok: true,
    commit: {
      hash: commitHash,
      branch,
      message,
      stagedFiles,
      pushed,
      remote: pushed ? remote : undefined,
      setUpstream: pushed ? setUpstream : undefined,
      bootstrap: true,
    },
  })
}

async function setRemoteOrigin(args) {
  const cfg = getConfig()
  const remoteUrl = requireString(args?.remoteUrl, 'remoteUrl').trim()
  const remote = typeof args?.remote === 'string' && args.remote.trim() ? args.remote.trim() : 'origin'
  const overwrite = args?.overwrite === undefined ? true : requireBoolean(args?.overwrite, 'overwrite')
  const hasRemote = await remoteExists(cfg.repoRoot, remote)

  let previousUrl = null
  if (hasRemote) {
    previousUrl = await getRemoteUrl(cfg.repoRoot, remote)
    if (previousUrl === remoteUrl) {
      return jsonResult({
        ok: true,
        remote: {
          name: remote,
          url: remoteUrl,
          changed: false,
          created: false,
          previousUrl,
        },
      })
    }
    if (!overwrite) {
      throw new Error(`Remote "${remote}" already exists with URL "${previousUrl}" and overwrite=false`)
    }
    await run('git', ['remote', 'set-url', remote, remoteUrl], {cwd: cfg.repoRoot})
  } else {
    await run('git', ['remote', 'add', remote, remoteUrl], {cwd: cfg.repoRoot})
  }

  const finalUrl = await getRemoteUrl(cfg.repoRoot, remote)
  return jsonResult({
    ok: true,
    remote: {
      name: remote,
      url: finalUrl,
      changed: true,
      created: !hasRemote,
      previousUrl,
      overwrite,
    },
  })
}

async function renameBranch(args) {
  const cfg = getConfig()
  const to = requireString(args?.to, 'to').trim()
  const from =
    typeof args?.from === 'string' && args.from.trim() ? args.from.trim() : await getCurrentBranch(cfg.repoRoot)
  const push = args?.push === undefined ? false : requireBoolean(args?.push, 'push')
  const remote = typeof args?.remote === 'string' && args.remote.trim() ? args.remote.trim() : 'origin'
  const setUpstream =
    args?.setUpstream === undefined ? true : requireBoolean(args?.setUpstream, 'setUpstream')
  const deleteOldRemote =
    args?.deleteOldRemote === undefined ? false : requireBoolean(args?.deleteOldRemote, 'deleteOldRemote')

  if (from === to) {
    return jsonResult({
      ok: true,
      branch: {
        from,
        to,
        renamed: false,
        reason: 'from and to are equal',
      },
    })
  }

  await run('git', ['branch', '-m', from, to], {cwd: cfg.repoRoot})
  const current = await getCurrentBranch(cfg.repoRoot)

  let pushed = false
  let oldRemoteDeleted = false
  if (push) {
    if (!cfg.githubToken) throw new Error('Missing env var: GITHUB_TOKEN')
    await runGitPushWithAskPass({cfg, remote, branch: to, setUpstream})
    pushed = true

    if (deleteOldRemote) {
      const remoteHasOld = await branchExistsRemote(cfg, remote, from)
      if (remoteHasOld) {
        await runGitNetworkCommand({
          cfg,
          remote,
          args: ['push', remote, '--delete', from],
          requireTokenForGitHubHttps: true,
        })
        oldRemoteDeleted = true
      }
    }
  }

  return jsonResult({
    ok: true,
    branch: {
      from,
      to,
      renamed: true,
      current,
      push,
      pushed,
      remote: push ? remote : undefined,
      setUpstream: push ? setUpstream : undefined,
      deleteOldRemote: push ? deleteOldRemote : undefined,
      oldRemoteDeleted: push ? oldRemoteDeleted : undefined,
    },
  })
}

function parseRemote(remoteUrl) {
  const raw = String(remoteUrl ?? '').trim()
  if (!raw) throw new Error('git remote origin is empty')

  // git@github.com:owner/repo.git
  const scpLike = raw.match(/^git@github\.com:(.+?)\/(.+?)(\.git)?$/)
  if (scpLike) {
    return {owner: scpLike[1], repo: scpLike[2]}
  }

  // https://github.com/owner/repo(.git)
  // ssh://git@github.com/owner/repo(.git)
  let parsed
  try {
    parsed = new URL(raw)
  } catch {
    throw new Error(`Unsupported origin URL format: ${raw}`)
  }

  if (parsed.hostname !== 'github.com') {
    throw new Error(`Unsupported remote host: ${parsed.hostname}. Expected github.com`)
  }

  const parts = parsed.pathname.replace(/^\//, '').replace(/\.git$/, '').split('/')
  if (parts.length < 2 || !parts[0] || !parts[1]) {
    throw new Error(`Could not parse owner/repo from remote URL: ${raw}`)
  }

  return {owner: parts[0], repo: parts[1]}
}

async function getCurrentBranch(repoRoot) {
  try {
    const {stdout} = await run('git', ['symbolic-ref', '--short', 'HEAD'], {cwd: repoRoot})
    const branch = stdout.trim()
    if (branch) return branch
  } catch {
    // fallback below
  }

  const {stdout} = await run('git', ['rev-parse', '--abbrev-ref', 'HEAD'], {cwd: repoRoot})
  const branch = stdout.trim()
  if (!branch || branch === 'HEAD') {
    throw new Error('Could not determine current branch')
  }
  return branch
}

async function resolveOwnerRepo(cfg) {
  if (cfg.githubOwner && cfg.githubRepo) {
    return {owner: cfg.githubOwner, repo: cfg.githubRepo}
  }

  const {stdout} = await run('git', ['remote', 'get-url', 'origin'], {cwd: cfg.repoRoot})
  return parseRemote(stdout.trim())
}

async function runGitPushWithAskPass({cfg, remote, branch, setUpstream}) {
  const args = ['push']
  if (setUpstream) args.push('-u')
  args.push(remote, branch)
  await runGitWithAskPass({cfg, args})
}

async function runGitWithAskPass({cfg, args}) {
  const askPassPath = path.join(os.tmpdir(), `github-mcp-askpass-${process.pid}-${Date.now()}.sh`)
  const script = [
    '#!/usr/bin/env sh',
    'case "$1" in',
    '  *Username*) echo "x-access-token" ;;',
    '  *Password*) echo "$GITHUB_TOKEN" ;;',
    '  *) echo "" ;;',
    'esac',
    '',
  ].join('\n')

  fs.writeFileSync(askPassPath, script, {mode: 0o700})

  try {
    return await run('git', args, {
      cwd: cfg.repoRoot,
      env: {
        GIT_ASKPASS: askPassPath,
        GIT_TERMINAL_PROMPT: '0',
        GITHUB_TOKEN: cfg.githubToken,
      },
    })
  } finally {
    try {
      fs.unlinkSync(askPassPath)
    } catch {
      // ignore cleanup error
    }
  }
}

async function getRemoteUrl(repoRoot, remote) {
  const {stdout} = await run('git', ['remote', 'get-url', remote], {cwd: repoRoot})
  return stdout.trim()
}

async function remoteExists(repoRoot, remote) {
  try {
    await run('git', ['remote', 'get-url', remote], {cwd: repoRoot})
    return true
  } catch {
    return false
  }
}

function isGithubHttpsRemote(remoteUrl) {
  try {
    const parsed = new URL(remoteUrl)
    return parsed.protocol === 'https:' && parsed.hostname === 'github.com'
  } catch {
    return false
  }
}

async function runGitNetworkCommand({cfg, remote, args, requireTokenForGitHubHttps}) {
  const remoteUrl = await getRemoteUrl(cfg.repoRoot, remote)
  const needsToken = isGithubHttpsRemote(remoteUrl)

  if (needsToken) {
    if (!cfg.githubToken) {
      if (requireTokenForGitHubHttps) {
        throw new Error(`Missing env var: GITHUB_TOKEN (required for remote "${remote}" over HTTPS)`)
      }
      return await run('git', args, {cwd: cfg.repoRoot})
    }
    return await runGitWithAskPass({cfg, args})
  }

  return await run('git', args, {cwd: cfg.repoRoot})
}

async function createCommit(args) {
  const cfg = getConfig()
  const message = requireString(args?.message, 'message')
  const body = typeof args?.body === 'string' ? args.body : undefined
  const skipJiraGate =
    args?.skipJiraGate === undefined ? false : requireBoolean(args?.skipJiraGate, 'skipJiraGate')
  if (!skipJiraGate) {
    const jiraKey = extractSingleJiraKey(message, 'message')
    await enforceJiraGate({
      cfg,
      jiraKey,
      source: 'github.commit.create',
    })
  } else {
    if (message !== 'commit inicial') {
      throw new Error('skipJiraGate=true is only allowed when message is exactly "commit inicial"')
    }
    const hasAnyCommit = await hasGitCommit(cfg.repoRoot)
    if (hasAnyCommit) {
      throw new Error('skipJiraGate=true is only allowed for initial repository bootstrap commit')
    }
  }

  const files = Array.isArray(args?.files)
    ? args.files.filter((f) => typeof f === 'string' && f.trim())
    : []
  const all = args?.all === undefined ? true : requireBoolean(args?.all, 'all')
  const push = args?.push === undefined ? false : requireBoolean(args?.push, 'push')
  const remote = typeof args?.remote === 'string' ? args.remote : 'origin'

  if (files.length > 0) {
    await run('git', ['add', '--', ...files], {cwd: cfg.repoRoot})
  } else if (all) {
    await run('git', ['add', '-A'], {cwd: cfg.repoRoot})
  }

  const staged = await run('git', ['diff', '--cached', '--name-only'], {cwd: cfg.repoRoot})
  const stagedFiles = staged.stdout
    .split('\n')
    .map((v) => v.trim())
    .filter(Boolean)

  if (stagedFiles.length === 0) {
    throw new Error('No staged changes to commit')
  }

  const commitArgs = ['commit', '-m', message]
  if (body) commitArgs.push('-m', body)
  await run('git', commitArgs, {cwd: cfg.repoRoot})

  const hashResult = await run('git', ['rev-parse', 'HEAD'], {cwd: cfg.repoRoot})
  const branch = await getCurrentBranch(cfg.repoRoot)
  const commitHash = hashResult.stdout.trim()

  let pushed = false
  if (push) {
    await run('git', ['push', remote, branch], {cwd: cfg.repoRoot})
    pushed = true
  }

  return jsonResult({
    ok: true,
    commit: {
      hash: commitHash,
      branch,
      message,
      stagedFiles,
      pushed,
      remote: pushed ? remote : undefined,
      skipJiraGate,
    },
  })
}

async function syncBranch(args) {
  const cfg = getConfig()
  const remote = typeof args?.remote === 'string' && args.remote.trim() ? args.remote.trim() : 'origin'
  const branch = typeof args?.branch === 'string' && args.branch.trim() ? args.branch.trim() : 'development'
  const createIfMissing =
    args?.createIfMissing === undefined ? true : requireBoolean(args?.createIfMissing, 'createIfMissing')

  await runGitNetworkCommand({
    cfg,
    remote,
    args: ['fetch', remote, '--prune'],
    requireTokenForGitHubHttps: true,
  })

  const localExists = await branchExistsLocal(cfg.repoRoot, branch)
  if (!localExists) {
    if (!createIfMissing) {
      throw new Error(`Local branch "${branch}" does not exist`)
    }
    await run('git', ['checkout', '-b', branch, '--track', `${remote}/${branch}`], {cwd: cfg.repoRoot})
  } else {
    await run('git', ['checkout', branch], {cwd: cfg.repoRoot})
  }

  await runGitNetworkCommand({
    cfg,
    remote,
    args: ['pull', '--ff-only', remote, branch],
    requireTokenForGitHubHttps: true,
  })
  const head = (await run('git', ['rev-parse', 'HEAD'], {cwd: cfg.repoRoot})).stdout.trim()

  return jsonResult({
    ok: true,
    sync: {
      branch,
      remote,
      head,
      createIfMissing,
    },
  })
}

async function createBranch(args) {
  const cfg = getConfig()
  const name = requireString(args?.name, 'name').trim()
  const base = typeof args?.base === 'string' && args.base.trim() ? args.base.trim() : 'development'
  const remote = typeof args?.remote === 'string' && args.remote.trim() ? args.remote.trim() : 'origin'
  const syncBase = args?.syncBase === undefined ? true : requireBoolean(args?.syncBase, 'syncBase')
  const skipJiraGate =
    args?.skipJiraGate === undefined ? false : requireBoolean(args?.skipJiraGate, 'skipJiraGate')
  if (!skipJiraGate) {
    const jiraKey = extractSingleJiraKey(name, 'name')
    await enforceJiraGate({
      cfg,
      jiraKey,
      source: 'github.branch.create',
    })
  } else if (name !== 'development') {
    throw new Error('skipJiraGate=true is only allowed for bootstrap branch name "development"')
  }

  if (name === base) {
    throw new Error(`name and base cannot be equal (both are "${name}")`)
  }

  if (syncBase) {
    await syncBranch({branch: base, remote, createIfMissing: true})
  } else {
    await run('git', ['checkout', base], {cwd: cfg.repoRoot})
  }

  const exists = await branchExistsLocal(cfg.repoRoot, name)
  if (exists) {
    await run('git', ['checkout', name], {cwd: cfg.repoRoot})
  } else {
    await run('git', ['checkout', '-b', name], {cwd: cfg.repoRoot})
  }

  const head = (await run('git', ['rev-parse', 'HEAD'], {cwd: cfg.repoRoot})).stdout.trim()
  return jsonResult({
    ok: true,
    branch: {
      name,
      base,
      remote,
      syncBase,
      existed: exists,
      head,
      skipJiraGate,
    },
  })
}

async function deleteBranch(args) {
  const cfg = getConfig()
  const name = requireString(args?.name, 'name').trim()
  const remote = typeof args?.remote === 'string' && args.remote.trim() ? args.remote.trim() : 'origin'
  const deleteLocal = args?.deleteLocal === undefined ? true : requireBoolean(args?.deleteLocal, 'deleteLocal')
  const deleteRemote = args?.deleteRemote === undefined ? true : requireBoolean(args?.deleteRemote, 'deleteRemote')
  const forceLocal = args?.forceLocal === undefined ? false : requireBoolean(args?.forceLocal, 'forceLocal')
  const fallbackBranch =
    typeof args?.fallbackBranch === 'string' && args.fallbackBranch.trim()
      ? args.fallbackBranch.trim()
      : 'development'

  const current = await getCurrentBranch(cfg.repoRoot)
  if (deleteLocal && current === name) {
    await run('git', ['checkout', fallbackBranch], {cwd: cfg.repoRoot})
  }

  let localDeleted = false
  if (deleteLocal) {
    const localExists = await branchExistsLocal(cfg.repoRoot, name)
    if (localExists) {
      await run('git', ['branch', forceLocal ? '-D' : '-d', name], {cwd: cfg.repoRoot})
      localDeleted = true
    }
  }

  let remoteDeleted = false
  if (deleteRemote) {
    const remoteExists = await branchExistsRemote(cfg, remote, name)
    if (remoteExists) {
      await runGitNetworkCommand({
        cfg,
        remote,
        args: ['push', remote, '--delete', name],
        requireTokenForGitHubHttps: true,
      })
      remoteDeleted = true
    }
  }

  return jsonResult({
    ok: true,
    branch: {
      name,
      remote,
      localDeleted,
      remoteDeleted,
      deleteLocal,
      deleteRemote,
      forceLocal,
    },
  })
}

async function pushBranch(args) {
  const cfg = getConfig()
  const remote = typeof args?.remote === 'string' && args.remote.trim() ? args.remote.trim() : 'origin'
  const branch =
    typeof args?.branch === 'string' && args.branch.trim()
      ? args.branch.trim()
      : await getCurrentBranch(cfg.repoRoot)
  const setUpstream =
    args?.setUpstream === undefined ? true : requireBoolean(args?.setUpstream, 'setUpstream')
  const useTokenAuth =
    args?.useTokenAuth === undefined ? true : requireBoolean(args?.useTokenAuth, 'useTokenAuth')

  if (!branch) throw new Error('Could not determine branch to push')

  const pushArgs = ['push']
  if (setUpstream) pushArgs.push('-u')

  if (useTokenAuth) {
    if (!cfg.githubToken) {
      throw new Error('Missing env var: GITHUB_TOKEN')
    }
    await resolveOwnerRepo(cfg) // valida owner/repo e remote github
    pushArgs.push(remote, branch)

    try {
      await runGitPushWithAskPass({cfg, remote, branch, setUpstream})
    } catch (err) {
      const detail = String(err?.message || '').slice(0, 1200)
      throw new Error(
        `Git push failed with token auth. ${detail || 'Check GITHUB_TOKEN scopes, repository permissions, and branch protection rules.'}`,
      )
    }

    return jsonResult({
      ok: true,
      push: {
        branch,
        remote,
        setUpstream,
        auth: 'token',
      },
    })
  }

  pushArgs.push(remote, branch)
  await run('git', pushArgs, {cwd: cfg.repoRoot})

  return jsonResult({
    ok: true,
    push: {
      branch,
      remote,
      setUpstream,
      auth: 'git-config',
    },
  })
}

async function createIssue(args) {
  const title = requireString(args?.title, 'title')
  const body = requireString(args?.body, 'body')
  const workType = normalizeIssueWorkType(args?.workType)
  const rawLabels = normalizeStringArray(args?.labels)
  const compliance = buildIssueComplianceReport(body, {workType})
  const labels = normalizeIssueLabelsWithPolicy(enforceIssueStatusByCompliance(rawLabels, compliance), {requirePrio: true})
  const assignees = normalizeStringArray(args?.assignees)

  const cfg = getConfig()
  const {owner, repo} = await ensureIssuePreflight(cfg)

  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues`, {
    method: 'POST',
    body: {
      title,
      body,
      ...(labels.length > 0 ? {labels} : {}),
      ...(assignees.length > 0 ? {assignees} : {}),
    },
  })

  return jsonResult({
    ok: true,
    issue: mapIssue(responseJson, {owner, repo}),
    compliance,
  })
}

async function getIssue(args) {
  const cfg = getConfig()
  const number = requirePrNumber(args?.number)
  const {owner, repo} = await ensureIssuePreflight(cfg)

  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}`)
  return jsonResult({
    ok: true,
    issue: mapIssue(responseJson, {owner, repo}),
  })
}

async function searchIssues(args) {
  const cfg = getConfig()
  const {owner, repo} = await ensureIssuePreflight(cfg)

  const query = typeof args?.query === 'string' ? args.query.trim() : ''
  const state = normalizeIssueSearchState(args?.state)
  const labels = normalizeStringArray(args?.labels)
  const assignee = typeof args?.assignee === 'string' ? args.assignee.trim() : ''
  const sort = normalizeIssueSort(args?.sort)
  const direction = normalizeIssueDirection(args?.direction)
  const perPage = normalizePerPage(args?.perPage, 'perPage')
  const page = normalizePage(args?.page, 'page')

  const usedSearchApi = Boolean(query)
  if (usedSearchApi) {
    const qParts = [`repo:${owner}/${repo}`, 'is:issue']
    if (state !== 'all') qParts.push(`is:${state}`)
    if (query) qParts.push(query)
    for (const label of labels) qParts.push(`label:"${label.replace(/"/g, '\\"')}"`)
    if (assignee) qParts.push(`assignee:${assignee}`)

    const qs = new URLSearchParams({
      q: qParts.join(' '),
      sort,
      order: direction,
      per_page: String(perPage),
      page: String(page),
    })

    const responseJson = await githubApiRequest(cfg, `/search/issues?${qs.toString()}`)
    const items = Array.isArray(responseJson?.items) ? responseJson.items : []
    return jsonResult({
      ok: true,
      search: {
        query,
        state,
        labels,
        assignee: assignee || undefined,
        sort,
        direction,
        perPage,
        page,
        usedSearchApi: true,
      },
      totalCount: responseJson?.total_count ?? items.length,
      issues: items
        .filter((item) => String(item?.pull_request?.url || '').trim() === '')
        .map((item) => mapIssue(item, {owner, repo})),
    })
  }

  const qs = new URLSearchParams({
    state,
    sort,
    direction,
    per_page: String(perPage),
    page: String(page),
  })
  if (labels.length > 0) qs.set('labels', labels.join(','))
  if (assignee) qs.set('assignee', assignee)

  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues?${qs.toString()}`)
  const items = Array.isArray(responseJson) ? responseJson : []
  return jsonResult({
    ok: true,
    search: {
      query: undefined,
      state,
      labels,
      assignee: assignee || undefined,
      sort,
      direction,
      perPage,
      page,
      usedSearchApi: false,
    },
    totalCount: items.length,
    issues: items
      .filter((item) => String(item?.pull_request?.url || '').trim() === '')
      .map((item) => mapIssue(item, {owner, repo})),
  })
}

async function updateIssue(args) {
  const number = requirePrNumber(args?.number)
  const hasTitle = Object.prototype.hasOwnProperty.call(args ?? {}, 'title')
  const hasBody = Object.prototype.hasOwnProperty.call(args ?? {}, 'body')
  const hasLabels = Object.prototype.hasOwnProperty.call(args ?? {}, 'labels')
  const hasAssignees = Object.prototype.hasOwnProperty.call(args ?? {}, 'assignees')
  const hasWorkType = Object.prototype.hasOwnProperty.call(args ?? {}, 'workType')
  const hasState = Object.prototype.hasOwnProperty.call(args ?? {}, 'state')
  if (!hasTitle && !hasBody && !hasLabels && !hasAssignees && !hasWorkType && !hasState) {
    throw new Error(
      'Invalid input: provide at least one field to update (title, body, labels, assignees, workType, state)',
    )
  }

  const patchBody = {}
  if (hasTitle) {
    patchBody.title = requireString(args?.title, 'title')
  }
  if (hasBody) {
    if (typeof args?.body !== 'string') {
      throw new Error('Invalid input: body must be a string')
    }
    patchBody.body = args.body
  }
  const workType = hasWorkType ? normalizeIssueWorkType(args?.workType) : undefined
  let labels = undefined
  if (hasLabels) {
    if (!Array.isArray(args?.labels)) {
      throw new Error('Invalid input: labels must be an array of strings')
    }
    labels = normalizeStringArray(args?.labels)
  }
  if (hasAssignees) {
    if (!Array.isArray(args?.assignees)) {
      throw new Error('Invalid input: assignees must be an array of strings')
    }
    patchBody.assignees = normalizeStringArray(args?.assignees)
  }
  if (hasState) {
    const state = normalizeIssueState(args?.state)
    patchBody.state = state
  }

  const cfg = getConfig()
  const {owner, repo} = await ensureIssuePreflight(cfg)

  const shouldLoadCurrent = labels === undefined || !hasBody
  const current = shouldLoadCurrent ? await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}`) : null
  const currentLabels = Array.isArray(current?.labels)
    ? current.labels.map((label) => (typeof label === 'string' ? label : label?.name)).filter(Boolean)
    : []
  const bodyForCompliance = hasBody ? String(args?.body || '') : String(current?.body || '')
  const titleForCompliance = hasTitle ? String(args?.title || '') : String(current?.title || '')

  if (labels === undefined) labels = currentLabels
  const compliance = buildIssueComplianceReport(bodyForCompliance, {workType})
  const labelsWithStatus = enforceIssueStatusByCompliance(labels, compliance)
  patchBody.labels = normalizeIssueLabelsWithPolicy(labelsWithStatus, {requirePrio: true})

  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}`, {
    method: 'PATCH',
    body: patchBody,
  })
  return jsonResult({
    ok: true,
    issue: mapIssue(responseJson, {owner, repo}),
    compliance,
  })
}

async function commentIssue(args) {
  const cfg = getConfig()
  const number = requirePrNumber(args?.number)
  const body = requireString(args?.body, 'body')
  const {owner, repo} = await ensureIssuePreflight(cfg)

  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}/comments`, {
    method: 'POST',
    body: {body},
  })

  return jsonResult({
    ok: true,
    comment: {
      id: responseJson?.id,
      htmlUrl: responseJson?.html_url,
      apiUrl: responseJson?.url,
      issueNumber: number,
      owner,
      repo,
    },
  })
}

async function closeIssue(args) {
  const cfg = getConfig()
  const number = requirePrNumber(args?.number)
  const comment = typeof args?.comment === 'string' ? args.comment : undefined
  const stateReason = normalizeIssueStateReason(args?.stateReason)
  const {owner, repo} = await ensureIssuePreflight(cfg)

  if (comment && comment.trim()) {
    await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}/comments`, {
      method: 'POST',
      body: {body: comment},
    })
  }

  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}`, {
    method: 'PATCH',
    body: {
      state: 'closed',
      state_reason: stateReason,
    },
  })

  return jsonResult({
    ok: true,
    issue: mapIssue(responseJson, {owner, repo}),
  })
}

async function reopenIssue(args) {
  const cfg = getConfig()
  const number = requirePrNumber(args?.number)
  const comment = typeof args?.comment === 'string' ? args.comment : undefined
  const {owner, repo} = await ensureIssuePreflight(cfg)

  if (comment && comment.trim()) {
    await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}/comments`, {
      method: 'POST',
      body: {body: comment},
    })
  }

  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}`, {
    method: 'PATCH',
    body: {
      state: 'open',
    },
  })

  return jsonResult({
    ok: true,
    issue: mapIssue(responseJson, {owner, repo}),
  })
}

async function listIssueComments(args) {
  const cfg = getConfig()
  const number = requirePrNumber(args?.number)
  const perPage = normalizePerPage(args?.perPage, 'perPage')
  const page = normalizePage(args?.page, 'page')
  const {owner, repo} = await ensureIssuePreflight(cfg)

  const qs = new URLSearchParams({
    per_page: String(perPage),
    page: String(page),
  })
  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}/comments?${qs.toString()}`)
  const comments = Array.isArray(responseJson) ? responseJson : []

  return jsonResult({
    ok: true,
    issue: {number, owner, repo},
    pagination: {perPage, page},
    comments: comments.map((comment) => ({
      id: comment?.id,
      body: comment?.body,
      user: comment?.user?.login,
      createdAt: comment?.created_at,
      updatedAt: comment?.updated_at,
      htmlUrl: comment?.html_url,
      apiUrl: comment?.url,
    })),
  })
}

async function listIssueEvents(args) {
  const cfg = getConfig()
  const number = requirePrNumber(args?.number)
  const perPage = normalizePerPage(args?.perPage, 'perPage')
  const page = normalizePage(args?.page, 'page')
  const {owner, repo} = await ensureIssuePreflight(cfg)

  const qs = new URLSearchParams({
    per_page: String(perPage),
    page: String(page),
  })
  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}/events?${qs.toString()}`)
  const events = Array.isArray(responseJson) ? responseJson : []

  return jsonResult({
    ok: true,
    issue: {number, owner, repo},
    pagination: {perPage, page},
    events: events.map((event) => ({
      id: event?.id,
      event: event?.event,
      actor: event?.actor?.login,
      createdAt: event?.created_at,
      commitId: event?.commit_id,
      label: event?.label?.name,
      assignee: event?.assignee?.login,
      assigner: event?.assigner?.login,
      rename: event?.rename ? {from: event.rename.from, to: event.rename.to} : undefined,
    })),
  })
}

async function createPullRequest(args) {
  const cfg = getConfig()
  const title = requireString(args?.title, 'title')

  if (!cfg.githubToken) {
    throw new Error('Missing env var: GITHUB_TOKEN')
  }

  const {owner, repo} = await resolveOwnerRepo(cfg)

  const head = typeof args?.head === 'string' && args.head.trim() ? args.head.trim() : await getCurrentBranch(cfg.repoRoot)
  const parsed = parsePrTitle(title)
  await enforceJiraGate({
    cfg,
    jiraKey: parsed.jiraKey,
    source: 'github.pr.create',
  })
  const jiraKeyArg = typeof args?.jiraKey === 'string' && args.jiraKey.trim() ? args.jiraKey.trim() : undefined
  if (jiraKeyArg && jiraKeyArg !== parsed.jiraKey) {
    throw new Error(`jiraKey mismatch: title uses "${parsed.jiraKey}" but jiraKey arg is "${jiraKeyArg}"`)
  }
  const workType = resolveWorkType(args?.workType, head)
  const base =
    typeof args?.base === 'string' && args.base.trim()
      ? args.base.trim()
      : defaultBaseForWorkType(workType, cfg.githubDefaultBaseBranch)
  const allowBootstrapToMain =
    args?.allowBootstrapToMain === undefined
      ? false
      : requireBoolean(args?.allowBootstrapToMain, 'allowBootstrapToMain')
  validatePrTarget({workType, base, allowBootstrapToMain})
  const body = typeof args?.body === 'string' ? args.body : buildDefaultPrBody({workType, jiraKey: parsed.jiraKey})
  const draft = args?.draft === undefined ? false : requireBoolean(args?.draft, 'draft')

  if (base === head) {
    throw new Error(`head and base cannot be equal (both are "${head}")`)
  }

  const apiUrl = new URL(`/repos/${owner}/${repo}/pulls`, cfg.githubApiUrl)
  const response = await fetch(apiUrl.toString(), {
    method: 'POST',
    headers: {
      accept: 'application/vnd.github+json',
      authorization: `Bearer ${cfg.githubToken}`,
      'content-type': 'application/json',
      'user-agent': `${serverInfo.name}/${serverInfo.version}`,
    },
    body: JSON.stringify({
      title,
      body,
      head,
      base,
      draft,
      maintainer_can_modify: true,
    }),
  })

  const responseText = await response.text()
  const responseJson = safeJsonParse(responseText)

  if (!response.ok) {
    const details = [responseJson?.message]
    if (Array.isArray(responseJson?.errors)) {
      details.push(...responseJson.errors.map((e) => (typeof e === 'string' ? e : JSON.stringify(e))))
    }
    const msg = details.filter(Boolean).join(' | ') || responseText || `HTTP ${response.status}`
    throw new Error(`GitHub API error (${response.status}): ${msg}`)
  }

  return jsonResult({
    ok: true,
    pullRequest: {
      number: responseJson?.number,
      title: responseJson?.title,
      state: responseJson?.state,
      draft: responseJson?.draft,
      htmlUrl: responseJson?.html_url,
      apiUrl: responseJson?.url,
      base: responseJson?.base?.ref,
      head: responseJson?.head?.ref,
      owner,
      repo,
    },
  })
}

async function getPullRequest(args) {
  const cfg = getConfig()
  const number = requirePrNumber(args?.number)
  if (!cfg.githubToken) {
    throw new Error('Missing env var: GITHUB_TOKEN')
  }
  const {owner, repo} = await resolveOwnerRepo(cfg)

  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/pulls/${number}`)
  return jsonResult({
    ok: true,
    pullRequest: {
      number: responseJson?.number,
      title: responseJson?.title,
      state: responseJson?.state,
      draft: responseJson?.draft,
      merged: responseJson?.merged,
      htmlUrl: responseJson?.html_url,
      base: responseJson?.base?.ref,
      head: responseJson?.head?.ref,
      mergeable: responseJson?.mergeable,
      mergeableState: responseJson?.mergeable_state,
      owner,
      repo,
    },
  })
}

async function approvePullRequest(args) {
  const cfg = getConfig()
  const number = requirePrNumber(args?.number)
  if (!cfg.githubToken) {
    throw new Error('Missing env var: GITHUB_TOKEN')
  }
  const {owner, repo} = await resolveOwnerRepo(cfg)
  const body = typeof args?.body === 'string' ? args.body : undefined

  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/pulls/${number}/reviews`, {
    method: 'POST',
    body: {
      event: 'APPROVE',
      ...(body ? {body} : {}),
    },
  })

  return jsonResult({
    ok: true,
    review: {
      id: responseJson?.id,
      state: responseJson?.state,
      body: responseJson?.body,
      user: responseJson?.user?.login,
      submittedAt: responseJson?.submitted_at,
    },
    pullRequest: {
      number,
      owner,
      repo,
    },
  })
}

async function mergePullRequest(args) {
  const cfg = getConfig()
  const number = requirePrNumber(args?.number)
  if (!cfg.githubToken) {
    throw new Error('Missing env var: GITHUB_TOKEN')
  }
  const {owner, repo} = await resolveOwnerRepo(cfg)
  const pr = await githubApiRequest(cfg, `/repos/${owner}/${repo}/pulls/${number}`)
  const parsedTitle = parsePrTitle(String(pr?.title || ''))
  await enforceJiraGate({
    cfg,
    jiraKey: parsedTitle.jiraKey,
    source: 'github.pr.merge',
  })

  const methodArg = typeof args?.method === 'string' ? args.method.trim().toLowerCase() : 'merge'
  if (!['merge'].includes(methodArg)) {
    throw new Error('Invalid method. Allowed: merge')
  }

  const commitTitle = typeof args?.commitTitle === 'string' ? args.commitTitle : undefined
  const commitMessage = typeof args?.commitMessage === 'string' ? args.commitMessage : undefined
  const resolveLinkedIssues =
    args?.resolveLinkedIssues === undefined ? true : requireBoolean(args?.resolveLinkedIssues, 'resolveLinkedIssues')
  const linkedIssueNumbers = normalizeIssueNumbersArray(args?.linkedIssueNumbers, 'linkedIssueNumbers')
  const issueCloseComment = typeof args?.issueCloseComment === 'string' ? args.issueCloseComment.trim() : ''
  const issueCloseStateReason = normalizeIssueStateReason(args?.issueCloseStateReason)

  const responseJson = await githubApiRequest(cfg, `/repos/${owner}/${repo}/pulls/${number}/merge`, {
    method: 'PUT',
    body: {
      merge_method: methodArg,
      ...(commitTitle ? {commit_title: commitTitle} : {}),
      ...(commitMessage ? {commit_message: commitMessage} : {}),
    },
  })

  const merged = Boolean(responseJson?.merged)
  const prUrl = pr?.html_url || `https://github.com/${owner}/${repo}/pull/${number}`
  const autoClosedIssues = []
  if (merged && resolveLinkedIssues) {
    const autoLinked = extractLinkedIssueNumbersFromText([pr?.title, pr?.body].filter(Boolean).join('\n'))
    const toClose = [...new Set([...autoLinked, ...linkedIssueNumbers])]
    for (const issueNumber of toClose) {
      const closeComment =
        issueCloseComment ||
        `Issue resolvida automaticamente apos merge da PR #${number} (${prUrl}).\nMerge SHA: ${responseJson?.sha || 'n/a'}`
      const closeResult = await closeIssueViaApi({
        cfg,
        owner,
        repo,
        number: issueNumber,
        comment: closeComment,
        stateReason: issueCloseStateReason,
      })
      autoClosedIssues.push(closeResult)
    }
  }

  return jsonResult({
    ok: true,
    merge: {
      merged,
      message: responseJson?.message,
      sha: responseJson?.sha,
    },
    pullRequest: {
      number,
      owner,
      repo,
      method: methodArg,
    },
    linkedIssues: {
      resolveLinkedIssues,
      requested: linkedIssueNumbers,
      autoDetected: extractLinkedIssueNumbersFromText([pr?.title, pr?.body].filter(Boolean).join('\n')),
      closed: autoClosedIssues,
    },
  })
}

async function finalizeRelease(args) {
  const cfg = getConfig()
  const number = requirePrNumber(args?.number)
  const tag = requireString(args?.tag, 'tag').trim()
  const jiraKey = requireString(args?.jiraKey, 'jiraKey').trim()
  const methodArg = typeof args?.method === 'string' ? args.method.trim().toLowerCase() : 'merge'
  const commitTitle = typeof args?.commitTitle === 'string' ? args.commitTitle : undefined
  const commitMessage = typeof args?.commitMessage === 'string' ? args.commitMessage : undefined
  const tagMessage = typeof args?.tagMessage === 'string' && args.tagMessage.trim() ? args.tagMessage.trim() : undefined
  const forceTag = args?.forceTag === undefined ? false : requireBoolean(args?.forceTag, 'forceTag')

  if (!cfg.githubToken) {
    throw new Error('Missing env var: GITHUB_TOKEN')
  }
  if (!cfg.jiraBaseUrl || !cfg.jiraEmail || !cfg.jiraApiToken) {
    throw new Error('Missing Jira env vars: JIRA_BASE_URL, JIRA_EMAIL, JIRA_API_TOKEN')
  }
  await enforceJiraGate({
    cfg,
    jiraKey,
    source: 'github.release.finalize',
  })
  if (!['merge'].includes(methodArg)) {
    throw new Error('Invalid method. Allowed: merge')
  }

  const {owner, repo} = await resolveOwnerRepo(cfg)
  const pr = await githubApiRequest(cfg, `/repos/${owner}/${repo}/pulls/${number}`)
  const base = pr?.base?.ref
  if (base !== 'main') {
    throw new Error(`Release finalize requires PR base "main", got "${base}"`)
  }

  const merge = await githubApiRequest(cfg, `/repos/${owner}/${repo}/pulls/${number}/merge`, {
    method: 'PUT',
    body: {
      merge_method: methodArg,
      ...(commitTitle ? {commit_title: commitTitle} : {}),
      ...(commitMessage ? {commit_message: commitMessage} : {}),
    },
  })

  if (!merge?.merged) {
    throw new Error(`Merge failed: ${merge?.message || 'unknown reason'}`)
  }

  const mergeSha = String(merge.sha || '').trim()
  if (!mergeSha) {
    throw new Error('Merge completed but no merge SHA returned')
  }

  const tagResult = await createTagViaGitHubApi({
    cfg,
    owner,
    repo,
    tag,
    commitSha: mergeSha,
    message: tagMessage,
    force: forceTag,
  })

  const timestamp = new Date().toISOString()
  const prUrl = pr?.html_url || `https://github.com/${owner}/${repo}/pull/${number}`
  const jiraComment = [
    `Release finalizado automaticamente.`,
    ``,
    `- PR: ${prUrl}`,
    `- Merge SHA: ${mergeSha}`,
    `- Tag: ${tag}`,
    `- Tag SHA: ${tagResult.tagRefSha}`,
    `- Timestamp: ${timestamp}`,
  ].join('\n')

  await postJiraComment({
    cfg,
    issueKey: jiraKey,
    body: jiraComment,
  })

  return jsonResult({
    ok: true,
    release: {
      pullRequest: {
        number,
        url: prUrl,
        base,
        head: pr?.head?.ref,
      },
      merge: {
        sha: mergeSha,
        message: merge?.message,
      },
      tag: {
        name: tag,
        pointsTo: mergeSha,
        refSha: tagResult.tagRefSha,
        annotated: Boolean(tagMessage),
        force: forceTag,
      },
      jira: {
        issueKey: jiraKey,
        commented: true,
      },
      evidence: {
        timestamp,
        tag,
        mergeSha,
        prUrl,
      },
    },
  })
}

async function createTag(args) {
  const cfg = getConfig()
  const tag = requireString(args?.tag, 'tag').trim()
  const message = typeof args?.message === 'string' && args.message.trim() ? args.message.trim() : undefined
  const target = typeof args?.target === 'string' && args.target.trim() ? args.target.trim() : 'HEAD'
  const push = args?.push === undefined ? true : requireBoolean(args?.push, 'push')
  const remote = typeof args?.remote === 'string' && args.remote.trim() ? args.remote.trim() : 'origin'
  const force = args?.force === undefined ? false : requireBoolean(args?.force, 'force')

  const createArgs = ['tag']
  if (force) createArgs.push('-f')
  if (message) {
    createArgs.push('-a', tag, target, '-m', message)
  } else {
    createArgs.push(tag, target)
  }

  await run('git', createArgs, {cwd: cfg.repoRoot})

  if (push) {
    const pushArgs = ['push']
    if (force) pushArgs.push('--force')
    pushArgs.push(remote, tag)
    await run('git', pushArgs, {cwd: cfg.repoRoot})
  }

  const pointsTo = (await run('git', ['rev-list', '-n', '1', tag], {cwd: cfg.repoRoot})).stdout.trim()
  return jsonResult({
    ok: true,
    tag: {
      name: tag,
      target,
      pointsTo,
      annotated: Boolean(message),
      push,
      remote: push ? remote : undefined,
      force,
    },
  })
}

function safeJsonParse(text) {
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

function parsePrTitle(title) {
  const raw = String(title ?? '').trim()
  const match = raw.match(/^([A-Z][A-Z0-9]+-\d+)\s-\s(.+)$/)
  if (!match) {
    throw new Error('Invalid title format. Use: <ISSUE_KEY>-<n> - <short summary>')
  }
  return {jiraKey: match[1], summary: match[2].trim()}
}

function extractSingleJiraKey(value, field) {
  const raw = String(value ?? '').trim()
  const matches = raw.match(/[A-Z][A-Z0-9]+-\d+/g) || []
  const unique = [...new Set(matches)]
  if (unique.length === 0) {
    throw new Error(`Jira gate blocked: "${field}" must include exactly one key in format <ISSUE_KEY>-<n>`)
  }
  if (unique.length > 1) {
    throw new Error(`Jira gate blocked: "${field}" has multiple issue keys (${unique.join(', ')}); use exactly one`)
  }
  return unique[0]
}

function resolveExpectedJiraProjectKey(cfg) {
  const candidate = String(cfg.jiraKanProjectKey || cfg.jiraDefaultProjectKey || '')
    .trim()
    .toUpperCase()
  if (!candidate) {
    throw new Error('Jira gate blocked: missing env var JIRA_KAN_PROJECT_KEY or JIRA_DEFAULT_PROJECT_KEY')
  }
  return candidate
}

async function enforceJiraGate({cfg, jiraKey, source}) {
  const normalizedKey = String(jiraKey || '').trim().toUpperCase()
  if (!normalizedKey) {
    throw new Error(`Jira gate blocked in ${source}: missing jiraKey`)
  }
  if (!cfg.jiraBaseUrl || !cfg.jiraEmail || !cfg.jiraApiToken) {
    throw new Error(
      `Jira gate blocked in ${source}: missing Jira env vars (JIRA_BASE_URL, JIRA_EMAIL, JIRA_API_TOKEN)`,
    )
  }

  const expectedProjectKey = resolveExpectedJiraProjectKey(cfg)
  const keyPrefix = normalizedKey.split('-')[0]
  if (keyPrefix !== expectedProjectKey) {
    throw new Error(
      `Jira gate blocked in ${source}: issue key "${normalizedKey}" does not match configured project "${expectedProjectKey}"`,
    )
  }

  try {
    const issue = await jiraApiRequest(cfg, `/rest/api/3/issue/${encodeURIComponent(normalizedKey)}?fields=key,project`)
    const projectKey = String(issue?.fields?.project?.key || '').toUpperCase()
    if (projectKey !== expectedProjectKey) {
      throw new Error(
        `Jira gate blocked in ${source}: issue "${normalizedKey}" belongs to project "${projectKey}", expected "${expectedProjectKey}"`,
      )
    }
  } catch (err) {
    const detail = String(err?.message || 'unknown error')
    throw new Error(`Jira gate blocked in ${source}: issue "${normalizedKey}" is not accessible (${detail})`)
  }
}

function resolveWorkType(workTypeArg, headBranch) {
  if (typeof workTypeArg === 'string' && workTypeArg.trim()) {
    const normalized = workTypeArg.trim().toLowerCase()
    if (!['feature', 'refactor', 'fix', 'hotfix', 'bootstrap', 'docs', 'release', 'issue'].includes(normalized)) {
      throw new Error('Invalid workType. Allowed: feature, refactor, fix, hotfix, bootstrap, docs, release, issue')
    }
    return normalized
  }

  const branch = String(headBranch ?? '').toLowerCase()
  if (branch.startsWith('feature/')) return 'feature'
  if (branch.startsWith('refactor/')) return 'refactor'
  if (branch.startsWith('fix/')) return 'fix'
  if (branch.startsWith('hotfix/')) return 'hotfix'
  if (branch.startsWith('bootstrap/')) return 'bootstrap'
  if (branch.startsWith('docs/')) return 'docs'
  if (branch.startsWith('release/')) return 'release'
  if (branch.startsWith('issue/')) return 'issue'
  return 'feature'
}

function buildDefaultPrBody({workType, jiraKey}) {
  const checklist = {
    feature: [
      '- [ ] Escopo da feature esta claro',
      '- [ ] Riscos/impactos foram descritos',
      '- [ ] Nao ha mudancas nao relacionadas',
    ],
    refactor: [
      '- [ ] Nao ha mudanca funcional intencional',
      '- [ ] Risco de regressao foi avaliado',
      '- [ ] Escopo esta limitado ao refactor',
    ],
    fix: [
      '- [ ] Defeito e comportamento esperado estao descritos',
      '- [ ] Correcao foi validada no fluxo impactado',
      '- [ ] Issue companion foi vinculada quando aplicavel',
    ],
    hotfix: [
      '- [ ] Incidente e causa raiz estao descritos',
      '- [ ] Correcao minima necessaria foi aplicada',
      '- [ ] Ja existe plano de sincronizacao para `development`',
    ],
    bootstrap: [
      '- [ ] Escopo e estritamente de configuracao/fundacao do projeto',
      '- [ ] Nao ha feature de produto misturada no mesmo PR',
      '- [ ] Se em `main`, foi marcado como bootstrap inicial do repositorio',
    ],
    docs: [
      '- [ ] Escopo restrito a documentacao',
      '- [ ] Referencias e links revisados',
      '- [ ] Sem alteracao de comportamento/runtime',
    ],
    issue: [
      '- [ ] GitHub Issue vinculada no corpo da PR',
      '- [ ] Criterios de aceite e validacao estao claros',
      '- [ ] Plano de comentario de solucao e fechamento da issue apos merge',
    ],
    release: [
      '- [ ] Tipo de bump semver definido (`patch|minor|major`) com justificativa',
      '- [ ] Escopo in/out do release validado para `main`',
      '- [ ] Plano de tag e evidencia Jira definido',
    ],
  }[workType]

  return [
    '## Tipo da mudanca',
    `- \`${workType}\``,
    '',
    '## Chave Jira',
    `- \`${jiraKey}\``,
    '',
    '## Resumo',
    '- [preencher]',
    '',
    '## Como testar',
    '- [preencher]',
    '',
    '## Checklist do tipo',
    ...checklist,
    '',
    '## Referencias',
    '- `docs/guidelines/workflow.md`',
    '- `docs/playbooks/feature.md`',
    '- `docs/playbooks/refactor.md`',
    '- `docs/playbooks/fix.md`',
    '- `docs/playbooks/hotfix.md`',
    '- `docs/playbooks/docs.md`',
    '- `docs/playbooks/release.md`',
    '- `docs/playbooks/issue.md`',
  ].join('\n')
}

function validatePrTarget({workType, base, allowBootstrapToMain}) {
  if (workType === 'hotfix' && base !== 'main') {
    throw new Error(`Invalid base for hotfix PR: expected "main", got "${base}"`)
  }
  if (workType === 'release' && base !== 'main') {
    throw new Error(`Invalid base for release PR: expected "main", got "${base}"`)
  }

  if ((workType === 'feature' || workType === 'refactor' || workType === 'fix') && base !== 'development') {
    throw new Error(`Invalid base for ${workType} PR: expected "development", got "${base}"`)
  }

  if (workType === 'bootstrap') {
    if (base === 'development') return
    if (base === 'main' && allowBootstrapToMain) return
    throw new Error(
      `Invalid base for bootstrap PR: expected "development" (or "main" with allowBootstrapToMain=true), got "${base}"`,
    )
  }

  if (workType === 'docs') {
    if (base === 'development') return
    throw new Error(`Invalid base for docs PR: expected "development", got "${base}"`)
  }

  if (workType === 'issue' && base !== 'development') {
    throw new Error('Invalid base for issue PR: expected "development"')
  }
}

function defaultBaseForWorkType(workType, fallbackBase) {
  if (workType === 'hotfix') return 'main'
  if (workType === 'release') return 'main'
  if (workType === 'feature' || workType === 'refactor' || workType === 'fix' || workType === 'bootstrap' || workType === 'issue') {
    return 'development'
  }
  if (workType === 'docs') return 'development'
  return fallbackBase
}

function requireBoolean(value, field) {
  if (typeof value !== 'boolean') {
    throw new Error(`Invalid input: ${field} must be a boolean`)
  }
  return value
}

function requirePrNumber(value, field = 'number') {
  if (typeof value !== 'number' || !Number.isInteger(value) || value <= 0) {
    throw new Error(`Invalid input: ${field} must be a positive integer`)
  }
  return value
}

function normalizePerPage(value, field) {
  if (value === undefined || value === null) return 30
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1 || value > 100) {
    throw new Error(`Invalid input: ${field} must be an integer between 1 and 100`)
  }
  return value
}

function normalizePage(value, field) {
  if (value === undefined || value === null) return 1
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1) {
    throw new Error(`Invalid input: ${field} must be an integer >= 1`)
  }
  return value
}

function normalizeStringArray(value) {
  if (!Array.isArray(value)) return []
  return value
    .filter((item) => typeof item === 'string')
    .map((item) => item.trim())
    .filter(Boolean)
}

function normalizeIssueNumbersArray(value, field) {
  if (value === undefined || value === null) return []
  if (!Array.isArray(value)) {
    throw new Error(`Invalid input: ${field} must be an array of positive integers`)
  }
  return value.map((item, index) => requirePrNumber(item, `${field}[${index}]`))
}

function normalizeIssueSearchState(value) {
  if (value === undefined || value === null || value === '') return 'open'
  if (typeof value !== 'string') {
    throw new Error('Invalid input: state must be a string')
  }
  const normalized = value.trim().toLowerCase()
  if (!['open', 'closed', 'all'].includes(normalized)) {
    throw new Error('Invalid state. Allowed: open, closed, all')
  }
  return normalized
}

function normalizeIssueSort(value) {
  if (value === undefined || value === null || value === '') return 'created'
  if (typeof value !== 'string') {
    throw new Error('Invalid input: sort must be a string')
  }
  const normalized = value.trim().toLowerCase()
  if (!['created', 'updated', 'comments'].includes(normalized)) {
    throw new Error('Invalid sort. Allowed: created, updated, comments')
  }
  return normalized
}

function normalizeIssueDirection(value) {
  if (value === undefined || value === null || value === '') return 'desc'
  if (typeof value !== 'string') {
    throw new Error('Invalid input: direction must be a string')
  }
  const normalized = value.trim().toLowerCase()
  if (!['asc', 'desc'].includes(normalized)) {
    throw new Error('Invalid direction. Allowed: asc, desc')
  }
  return normalized
}

function normalizeIssueState(value) {
  if (typeof value !== 'string') {
    throw new Error('Invalid input: state must be a string')
  }
  const normalized = value.trim().toLowerCase()
  if (!['open', 'closed'].includes(normalized)) {
    throw new Error('Invalid state. Allowed: open, closed')
  }
  return normalized
}

function normalizeIssueLabelsWithPolicy(labels, {requirePrio}) {
  const canonical = []
  const seen = new Set()
  for (const raw of labels) {
    const normalized = String(raw).trim().toLowerCase()
    if (!normalized) continue
    if (seen.has(normalized)) continue
    seen.add(normalized)
    canonical.push(normalized)
  }

  const allowed = {
    prio: new Set(['prio:p0', 'prio:p1', 'prio:p2', 'prio:p3']),
    risk: new Set(['risk:low', 'risk:medium', 'risk:high']),
    status: new Set(['status:triage', 'status:ready', 'status:in-progress', 'status:blocked', 'status:review']),
  }

  const prefixed = {
    prio: canonical.filter((label) => label.startsWith('prio:')),
    risk: canonical.filter((label) => label.startsWith('risk:')),
    status: canonical.filter((label) => label.startsWith('status:')),
  }

  if (requirePrio && prefixed.prio.length !== 1) {
    throw new Error('Label policy blocked: exactly one prio:* label is required (allowed: prio:p0|p1|p2|p3)')
  }
  if (prefixed.risk.length > 1) {
    throw new Error('Label policy blocked: at most one risk:* label is allowed')
  }
  if (prefixed.status.length > 1) {
    throw new Error('Label policy blocked: at most one status:* label is allowed')
  }

  for (const label of prefixed.prio) {
    if (!allowed.prio.has(label)) {
      throw new Error(`Label policy blocked: invalid priority label "${label}"`)
    }
  }
  for (const label of prefixed.risk) {
    if (!allowed.risk.has(label)) {
      throw new Error(`Label policy blocked: invalid risk label "${label}"`)
    }
  }
  for (const label of prefixed.status) {
    if (!allowed.status.has(label)) {
      throw new Error(`Label policy blocked: invalid status label "${label}"`)
    }
  }

  return canonical
}

function normalizeIssueWorkType(value) {
  if (value === undefined || value === null || value === '') return undefined
  if (typeof value !== 'string') {
    throw new Error('Invalid input: workType must be a string')
  }
  const normalized = value.trim().toLowerCase()
  if (!['fix', 'hotfix', 'issue'].includes(normalized)) {
    throw new Error('Invalid workType. Allowed: fix, hotfix, issue')
  }
  return normalized
}

function normalizeIssueStateReason(value) {
  if (value === undefined || value === null || value === '') return 'completed'
  if (typeof value !== 'string') {
    throw new Error('Invalid input: stateReason must be a string')
  }
  const normalized = value.trim()
  if (!['completed', 'not_planned'].includes(normalized)) {
    throw new Error('Invalid stateReason. Allowed: completed, not_planned')
  }
  return normalized
}

function extractLinkedIssueNumbersFromText(value) {
  const text = String(value || '')
  if (!text.trim()) return []
  const regex = /\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\s+#(\d+)\b/gi
  const out = []
  for (const match of text.matchAll(regex)) {
    const valueNumber = Number.parseInt(match[1], 10)
    if (Number.isInteger(valueNumber) && valueNumber > 0) out.push(valueNumber)
  }
  return [...new Set(out)]
}

async function closeIssueViaApi({cfg, owner, repo, number, comment, stateReason}) {
  const current = await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}`)
  if (current?.state === 'closed') {
    return {
      number,
      alreadyClosed: true,
      stateReason: current?.state_reason,
      htmlUrl: current?.html_url,
    }
  }

  if (comment && comment.trim()) {
    await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}/comments`, {
      method: 'POST',
      body: {body: comment},
    })
  }

  const closed = await githubApiRequest(cfg, `/repos/${owner}/${repo}/issues/${number}`, {
    method: 'PATCH',
    body: {
      state: 'closed',
      state_reason: stateReason,
    },
  })

  return {
    number: closed?.number ?? number,
    alreadyClosed: false,
    state: closed?.state,
    stateReason: closed?.state_reason,
    htmlUrl: closed?.html_url,
  }
}

function mapIssue(issue, {owner, repo}) {
  return {
    number: issue?.number,
    title: issue?.title,
    state: issue?.state,
    stateReason: issue?.state_reason,
    htmlUrl: issue?.html_url,
    apiUrl: issue?.url,
    labels: Array.isArray(issue?.labels)
      ? issue.labels.map((label) => (typeof label === 'string' ? label : label?.name)).filter(Boolean)
      : [],
    assignees: Array.isArray(issue?.assignees)
      ? issue.assignees.map((assignee) => assignee?.login).filter(Boolean)
      : [],
    owner,
    repo,
  }
}

async function branchExistsLocal(repoRoot, branch) {
  try {
    await run('git', ['show-ref', '--verify', '--quiet', `refs/heads/${branch}`], {cwd: repoRoot})
    return true
  } catch {
    return false
  }
}

async function branchExistsRemote(cfg, remote, branch) {
  const out = await runGitNetworkCommand({
    cfg,
    remote,
    args: ['ls-remote', '--heads', remote, branch],
    requireTokenForGitHubHttps: true,
  })
  return Boolean(out.stdout.trim())
}

async function remoteTrackingBranchExists(repoRoot, remote, branch) {
  try {
    await run('git', ['show-ref', '--verify', '--quiet', `refs/remotes/${remote}/${branch}`], {cwd: repoRoot})
    return true
  } catch {
    return false
  }
}

async function hasGitCommit(repoRoot) {
  try {
    await run('git', ['rev-parse', '--verify', 'HEAD'], {cwd: repoRoot})
    return true
  } catch {
    return false
  }
}

async function createTagViaGitHubApi({cfg, owner, repo, tag, commitSha, message, force}) {
  const refPath = `/repos/${owner}/${repo}/git/refs/tags/${tag}`
  let refSha = commitSha

  if (message) {
    const tagObj = await githubApiRequest(cfg, `/repos/${owner}/${repo}/git/tags`, {
      method: 'POST',
      body: {
        tag,
        message,
        object: commitSha,
        type: 'commit',
        tagger: {
          name: 'github-mcp',
          email: 'noreply@local',
          date: new Date().toISOString(),
        },
      },
    })
    refSha = String(tagObj?.sha || '').trim()
    if (!refSha) throw new Error('Failed to create annotated tag object')
  }

  try {
    const created = await githubApiRequest(cfg, `/repos/${owner}/${repo}/git/refs`, {
      method: 'POST',
      body: {
        ref: `refs/tags/${tag}`,
        sha: refSha,
      },
    })
    return {tagRefSha: created?.object?.sha || refSha}
  } catch (err) {
    const msg = String(err?.message || '')
    if (!force || (!msg.includes('Reference already exists') && !msg.includes('422'))) {
      throw err
    }
    const updated = await githubApiRequest(cfg, refPath, {
      method: 'PATCH',
      body: {
        sha: refSha,
        force: true,
      },
    })
    return {tagRefSha: updated?.object?.sha || refSha}
  }
}

async function postJiraComment({cfg, issueKey, body}) {
  const payload = {
    body: {
      type: 'doc',
      version: 1,
      content: [
        {
          type: 'paragraph',
          content: [{type: 'text', text: body}],
        },
      ],
    },
  }

  await jiraApiRequest(cfg, `/rest/api/3/issue/${encodeURIComponent(issueKey)}/comment`, {
    method: 'POST',
    body: payload,
  })
}

async function jiraApiRequest(cfg, path, {method = 'GET', body} = {}) {
  const base = String(cfg.jiraBaseUrl || '').replace(/\/$/, '')
  if (!base) throw new Error('Missing env var: JIRA_BASE_URL')
  if (!cfg.jiraEmail || !cfg.jiraApiToken) {
    throw new Error('Missing Jira auth env vars: JIRA_EMAIL, JIRA_API_TOKEN')
  }
  const url = new URL(path.replace(/^\//, ''), `${base}/`)
  const auth = Buffer.from(`${cfg.jiraEmail}:${cfg.jiraApiToken}`).toString('base64')

  const response = await fetch(url.toString(), {
    method,
    headers: {
      Accept: 'application/json',
      ...(body ? {'Content-Type': 'application/json'} : {}),
      Authorization: `Basic ${auth}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  const text = await response.text()
  const json = safeJsonParse(text)
  if (!response.ok) {
    const msg =
      json?.errorMessages?.join(' | ') ||
      (json?.errors ? JSON.stringify(json.errors) : '') ||
      text ||
      `HTTP ${response.status}`
    throw new Error(`Jira API error (${response.status}): ${msg}`)
  }

  return json
}

async function githubApiRequest(cfg, path, {method = 'GET', body} = {}) {
  const apiUrl = new URL(path, cfg.githubApiUrl)
  let response
  try {
    response = await fetch(apiUrl.toString(), {
      method,
      headers: {
        accept: 'application/vnd.github+json',
        authorization: `Bearer ${cfg.githubToken}`,
        ...(body ? {'content-type': 'application/json'} : {}),
        'user-agent': `${serverInfo.name}/${serverInfo.version}`,
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch (err) {
    throw createToolError('GH_API_FETCH_FAILED', `GitHub API request failed for ${method} ${path}: ${err?.message || err}`, {
      cause: err,
    })
  }

  const responseText = await response.text()
  const responseJson = safeJsonParse(responseText)
  if (!response.ok) {
    const details = [responseJson?.message]
    if (Array.isArray(responseJson?.errors)) {
      details.push(...responseJson.errors.map((e) => (typeof e === 'string' ? e : JSON.stringify(e))))
    }
    const msg = details.filter(Boolean).join(' | ') || responseText || `HTTP ${response.status}`
    throw createToolError(`GH_API_HTTP_${response.status}`, `GitHub API error (${response.status}): ${msg}`, {
      details: {method, path, status: response.status},
    })
  }
  return responseJson
}

async function run(command, args, {cwd, env} = {}) {
  return new Promise((resolve, reject) => {
    execFile(command, args, {cwd, env: env ? {...process.env, ...env} : process.env}, (error, stdout, stderr) => {
      if (error) {
        const msg = String(stderr || stdout || error.message || 'Command failed').trim()
        reject(new Error(msg || `Command failed: ${command}`))
        return
      }
      resolve({stdout: String(stdout ?? ''), stderr: String(stderr ?? '')})
    })
  })
}
