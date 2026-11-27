# Auditoria — 27/11/2026

Auditoria sistemática de todas as skills instaladas no Antigravity (5 plugins + skills soltas), feita com um script que verifica frontmatter, nomes duplicados, links, scripts citados, sintaxe (Python, JS, shell, JSON), binários e termos do Claude Code sem tradução.

## Resultado

| Verificação | Resultado |
| --- | --- |
| Frontmatter (`name` = pasta, `description`) | ✅ 0 erros em 190 skills |
| Nomes duplicados entre plugins | ✅ nenhum |
| Sintaxe Python / JS / shell / JSON | ✅ 0 erros |
| Subagents (`subagent`, `mainAgent`, `tools`) | ✅ 26 ok |
| Hooks (`superpowers`, `git-guardrails`) | ✅ testados com entrada real |
| Termos do Claude sem tradução | ✅ todos cobertos por `rules/AGENTS.md` |
| Links quebrados | ⚠️ 49, todos documentação do repositório de origem (arquivos de dev, exemplos) |

## Corrigido

| Problema | Correção |
| --- | --- |
| `cartographer` citava `scripts/*.py` e `agents/` que ficavam na raiz do plugin original | scripts, 21 revisores e `run_pipeline.sh` copiados para dentro da skill |
| `svg-animation`, `lottie-animation`, `page-transition-animation` citavam `scripts/seek-shot.sh` e `contact-sheet.sh`, que ficavam na raiz de iart-ai/web-animation-skills | scripts copiados para cada skill |
| `seek-shot.sh` montava `file:///c/Users/...` no Git Bash do Windows, que o Chromium não abre | usa `pwd -W` quando existe (Windows), cai para `pwd` em macOS/Linux |
| `claude-animation` apontava para `~/.claude/skills/claude-animation` | aponta para a pasta do plugin |
| Tradução não cobria `TaskCreate`, ferramentas `mcp__claude-in-chrome__*`, `mcp__<server>__<tool>`, `${CLAUDE_SKILL_DIR}`, `$ARGUMENTS`, `claude -p` | linhas novas em `rules/AGENTS.md`, com os nomes reais do MCP `chrome-devtools` conferidos |
| `jq` ausente (usado por `hyperframes-cli`, `headroom`, `netlify-database`, `diagnosing-superpowers`) | requisito documentado: `winget install jqlang.jq` |

## Testado

- `cartographer/scripts/map_project.py --help`, `headroom/scripts/peek.py`, `transcribe-video/scripts/transcribe.py --help`, `caveman-compress` (`python -m scripts --help`), `impeccable doctor --json`.
- Hooks `superpowers` e `git-guardrails` com payload no formato do Antigravity.
- `install-extras`: os 6 comandos instalaram 23 skills numa pasta de teste.

## Não testado

- Carregamento dentro do próprio Antigravity (as checagens são de arquivo e de execução fora dele).
- `seek-shot.sh` rodando de ponta a ponta (só sintaxe).
- Skills que dependem de serviços com login (Blueprint Studio, Figma, Netlify, Exa, Context7).

## Requisitos da máquina

`node`, `python` (ou `python3`), `ffmpeg`, `jq`, `git`. No Windows, os `.sh` rodam pelo Git Bash.
