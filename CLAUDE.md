# CLAUDE.md — antigravity-skills

Repositório público com skills, plugins e subagents do Claude Code convertidos para o Google Antigravity.

## Estrutura
- `plugins/claude-skills/` — skills avulsas e de vários plugins, 24 subagents, `rules/AGENTS.md` (tradução Claude -> Antigravity, sempre ativa), `mcp_config.json` (sem segredos).
- `plugins/superpowers/` — obra/superpowers 7.0.2 com o manifesto oficial do Antigravity + hook `SessionStart` em Node (`hooks/session-start.js`) que injeta `using-superpowers`.
- `plugins/blueprint-studio/` — 4 skills, 2 subagents (`blueprint-*`), MCP `blueprint-studio-asset-generator`.
- `plugins/caveman-mode/` — regra always-on oficial do caveman (`src/rules/caveman-activate.md`).
- `README.md` e `NOTICE.md` são gerados por `.build/build_repo.py` + `.build/make_readme.py` (pasta local, fora do git: tem caminhos da máquina); `assets/banner.svg` é o banner animado.

## Regras
- Nunca publicar: chaves (Composio etc.), pasta `memory/`, regras pessoais (`asimov-ai-designer.md`), skills com licença proprietária ou sem licença confirmada (lista em `NOTICE.md`).
- Cada skill mantém o `LICENSE` do autor original dentro da pasta.
- `name` no frontmatter = nome da pasta. Agents com `subagent: true`, `mainAgent: false` e `tools`.
- Atualizar este arquivo, o README e o NOTICE a cada mudança.

## Histórico
- 27/11/2026 — v1.0.0: primeira publicação. 129 skills, 26 subagents, 4 plugins. 42 skills deixadas de fora por licença (ver NOTICE.md).
