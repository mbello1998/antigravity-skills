# CLAUDE.md — antigravity-skills

Repositório público com skills, plugins e subagents do Claude Code convertidos para o Google Antigravity.

## Estrutura
- `plugins/claude-skills/` — skills avulsas e de vários plugins, 24 subagents, `rules/AGENTS.md` (tradução Claude -> Antigravity, sempre ativa), `mcp_config.json` (sem segredos).
- `plugins/superpowers/` — obra/superpowers 7.0.2 com o manifesto oficial do Antigravity + hook `SessionStart` em Node (`hooks/session-start.js`) que injeta `using-superpowers`.
- `plugins/blueprint-studio/` — 4 skills, 2 subagents (`blueprint-*`), MCP `blueprint-studio-asset-generator`.
- `plugins/caveman-mode/` — regra always-on oficial do caveman (`src/rules/caveman-activate.md`).
- `plugins/motion-studio/` — 9 skills HyperFrames (heygen-com/hyperframes, Apache-2.0) + `rules/AGENTS.md`. As 14 `remotion-*` ficam só na instalação local (remotion-dev/skills sem licença).
- `install-extras.ps1` / `install-extras.sh` — instalam no Antigravity, direto da fonte oficial, as skills sem licença que não podem ser redistribuídas (Remotion, rtadewald, better-portuguese, video-trimming, web-design-guidelines, extract-ds). Testados numa pasta temporária: 23 skills instaladas.
- `README.md` e `NOTICE.md` são gerados por `.build/build_repo.py` + `.build/make_readme.py` (pasta local, fora do git: tem caminhos da máquina); `assets/banner.svg` é o banner animado.

## Regras
- Nunca publicar: chaves (Composio etc.), pasta `memory/`, regras pessoais (`asimov-ai-designer.md`), skills com licença proprietária ou sem licença confirmada (lista em `NOTICE.md`).
- Cada skill mantém o `LICENSE` do autor original dentro da pasta.
- `name` no frontmatter = nome da pasta. Agents com `subagent: true`, `mainAgent: false` e `tools`.
- Atualizar este arquivo, o README e o NOTICE a cada mudança.

## Histórico
- 27/11/2026 — v1.0.0: primeira publicação. 129 skills, 26 subagents, 4 plugins. 42 skills deixadas de fora por licença (ver NOTICE.md).
- 27/11/2026 — v1.1.0: plugin `motion-studio` (HyperFrames), `find-skills` instala no Antigravity (`-a antigravity -g --copy`). 138 skills, 5 plugins. Memória pessoal fica fora do repo (plugin local `claude-memory-bridge`, não publicado).
- 27/11/2026 — v1.2.0: `svg-animation`, `lottie-animation`, `page-transition-animation` entram (iart-ai/web-animation-skills, MIT). Scripts `install-extras` + seção "Skills extras" no README. 141 skills. Fora de vez: 8 proprietárias da Anthropic, `animate-catalog`, e 4 sem fonte pública (threejs-animation, shader-glsl, particle-system, transcribe-video).
- 27/11/2026 — v1.3.0: auditoria sistemática (ver `AUDIT.md`). `cartographer` ganhou scripts/agents dentro da skill; scripts do iart-ai copiados e `seek-shot.sh` corrigido para Windows; `claude-animation` com caminho do plugin; `rules/AGENTS.md` cobre `TaskCreate`, `mcp__*`, `claude-in-chrome`, `${CLAUDE_SKILL_DIR}`, `$ARGUMENTS`, `claude -p`. Requisito novo: `jq`.
