# CLAUDE.md — antigravity-skills

Repositório público com skills, plugins e subagents do Claude Code convertidos para o Google Antigravity. Criado por **SKL Developers** (github.com/mbello1998): manter o crédito no instalador (`lib/tui.mjs`: banner e resumo), no README (topo, badge e seção Criador), no `assets/banner.svg` e no LICENSE.

## Estrutura
- `plugins/claude-skills/` — skills avulsas e de vários plugins, 24 subagents, `rules/AGENTS.md` (tradução Claude -> Antigravity, sempre ativa), `mcp_config.json` (sem segredos).
- `plugins/superpowers/` — obra/superpowers 7.0.2 com o manifesto oficial do Antigravity + hook `SessionStart` em Node (`hooks/session-start.js`) que injeta `using-superpowers`.
- `plugins/blueprint-studio/` — 4 skills, 2 subagents (`blueprint-*`), MCP `blueprint-studio-asset-generator`.
- `plugins/caveman-mode/` — regra always-on oficial do caveman (`src/rules/caveman-activate.md`).
- `plugins/motion-studio/` — 9 skills HyperFrames (heygen-com/hyperframes, Apache-2.0) + `rules/AGENTS.md`. As 14 `remotion-*` ficam só na instalação local (remotion-dev/skills sem licença).
- `install.mjs` + `lib/tui.mjs` — instalador seletivo (grupo, skill, plugin, tudo). Sem argumentos abre o menu TUI (setas, espaço, →, a, Enter); com argumentos, barra de progresso + caixa de resumo. Lê `catalog.json` (gerado por `.build/make_catalog.py`). Atalhos `install.ps1` / `install.sh`.
- Regras presas a skill: `rules/<skill>.md` (ex.: `contrato-de-estilo.md`) só é copiada quando a skill de mesmo nome é instalada (ou já está no destino), e sai no `--uninstall` dela. `AGENTS.md` e regras sem skill homônima vão sempre.
- `install-extras.ps1` / `install-extras.sh` — instalam no Antigravity, direto da fonte oficial, as skills sem licença que não podem ser redistribuídas (Remotion, rtadewald, better-portuguese, video-trimming, web-design-guidelines, extract-ds). Testados numa pasta temporária: 23 skills instaladas.
- Build: `bash .build/build_all.sh` (plugins -> README -> catalog -> README). `README.md`, `NOTICE.md` e `catalog.json` são gerados por `.build/build_repo.py` + `.build/make_readme.py` + `.build/make_catalog.py` (pasta local, fora do git: tem caminhos da máquina); `assets/banner.svg` é o banner animado.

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
- 27/11/2026 — v1.4.0: instalador seletivo `install.mjs` com menu TUI (banner em degradê, grupos com barra de seleção, detalhe por skill, resumo, barra de progresso), `catalog.json`, dependências automáticas (cartographer, using-superpowers, hyperframes, dados do caveman), plugins só de regra (`caveman-mode`). Créditos SKL Developers no instalador e na documentação.
- 27/11/2026 — v1.4.1: TUI refeita (tela alternativa, quadro sempre cabe na janela, sem emoji para não desalinhar no console do Windows). Modo **Instalar uma por uma** (lista completa com busca, Enter instala só a destacada e volta com ✓; `i` dentro do grupo). Teste automatizado do menu simulando terminais 120x30, 80x24, 100x40, 160x50, 60x16.
- 28/11/2026 — v1.4.2: `banca-selo-design` e `banca-selo-backend` atualizadas (`squint`, modo escuro, reflow 320 px, tipografia, `diff.json`, `mutate.mjs`, guia OWASP/Sentry, defeitos de contrato no `probe.mjs`, compatibilidade Claude Code + Antigravity; auditoria 70/70).
- 28/11/2026 — v1.5.0: adicionada a 3ª skill do ecossistema, `banca-selo-auditoria` (universal para qualquer stack/linguagem: `audit.mjs`, `arch.mjs`, `deps.mjs`, filtro `fp-check`, rubrica 8+ e bateria 15/15 PASS).
