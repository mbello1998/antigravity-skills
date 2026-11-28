<p align="center"><img src="assets/banner.svg" alt="Antigravity Skills" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/skills-144-7c3aed?style=for-the-badge">
  <img src="https://img.shields.io/badge/subagents-26-0ea5e9?style=for-the-badge">
  <img src="https://img.shields.io/badge/plugins-5-22c55e?style=for-the-badge">
  <img src="https://img.shields.io/badge/Antigravity-ready-f59e0b?style=for-the-badge">
  <img src="https://img.shields.io/badge/origem-Claude%20Code-d97757?style=for-the-badge">
  <img src="https://img.shields.io/badge/by-SKL%20Developers-f59e0b?style=for-the-badge">
</p>

<h3 align="center">Skills, plugins e subagents do Claude Code convertidos para rodar no Google Antigravity</h3>

<p align="center">Criado por <a href="https://github.com/mbello1998"><b>SKL Developers</b></a></p>

<p align="center"><b>144 skills</b> · <b>26 subagents</b> · <b>5 plugins</b> · tabela de tradução Claude → Antigravity sempre ativa</p>

---

## ✨ O que é

Este repositório reúne as skills que eu uso no **Claude Code**, já convertidas para o formato de plugin do **Antigravity** (`~/.gemini/config/plugins/<nome>/`). O conteúdo de cada skill é o original. O que mudou é a cola em volta:

- 🔁 **Tradução de ferramentas**: `rules/AGENTS.md` ensina o agente a ler `AskUserQuestion`, `Task tool`, `WebFetch` etc. como `ask_question`, `invoke_subagent`, `read_url_content`.
- 🪝 **Hooks portados**: o superpowers injeta a skill de entrada no início da sessão, e o caveman fica sempre ligado, como no Claude Code.
- 🛡️ **git-guardrails reescrita** para o `hooks.json` do Antigravity (Node, funciona no Windows).
- 🤖 **Subagents** com o frontmatter do Antigravity (`subagent: true`, `tools: [...]`).

## 🗺️ Estrutura

```mermaid
flowchart LR
  R[antigravity-skills] --> CS[claude-skills<br/>116 skills · 24 agents]
  R --> SP[superpowers<br/>15 skills · hook SessionStart]
  R --> BP[blueprint-studio<br/>4 skills · MCP · 2 agents]
  R --> MS[motion-studio<br/>9 skills · HyperFrames]
  R --> CM[caveman-mode<br/>regra sempre ligada]
  CS --> RU[rules/AGENTS.md<br/>Claude → Antigravity]
  CS --> MCP[mcp_config.json<br/>context7 · figma · exa · netlify · chrome-devtools]
  BP --> BMCP[MCP Blueprint Studio]
```

## 🚀 Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/mbello1998/antigravity-skills.git
   ```
2. Copie as pastas de `plugins/` que quiser para `~/.gemini/config/plugins/`:
   ```bash
   cp -r antigravity-skills/plugins/* ~/.gemini/config/plugins/
   ```
   No Windows (PowerShell): `Copy-Item -Recurse antigravity-skills\plugins\* $HOME\.gemini\config\plugins\`
3. Abra o Antigravity → **Customizations** e confira os plugins. As skills ficam disponíveis a partir do próximo turno.
4. Context7, Figma, Exa, Netlify, Chrome DevTools e Blueprint Studio já vêm configurados; os remotos pedem login na primeira vez.
5. Quer o **Composio** (`connect-apps`)? Ele não vem no repositório porque exige chave. Adicione ao `mcp_config.json` do `claude-skills`:
   ```json
   "connect-apps": { "url": "https://connect.composio.dev/mcp", "headers": { "x-consumer-api-key": "SUA_CHAVE" } }
   ```

6. Quer também Remotion, Figma e as outras que não posso redistribuir? Rode `install-extras.ps1` (Windows) ou `install-extras.sh`. Veja [Skills extras](#skills-extras).

### 🎯 Instalação seletiva (por grupo ou por skill)

Não precisa instalar tudo. O `install.mjs` copia só o que você escolher para `~/.gemini/config/plugins/`, já com as dependências (por exemplo `cartographer-audit` leva junto o `cartographer`) e sem duplicar skills que você já tem.

**Uma por uma:** a primeira opção do menu, **Instalar uma por uma**, abre a lista completa com busca (digite `video`, `gsap`, `pdf`...). **Enter** instala só a skill destacada e volta para a lista, marcando com ✓ o que já entrou. Dentro de um grupo, a tecla **i** faz o mesmo. Pela linha de comando: `node install.mjs --skill <nome>`.

O menu interativo tem banner, setas ↑↓ para navegar, **espaço** para marcar um grupo, **→** para abrir o grupo e escolher skill por skill, **a** para marcar tudo e **Enter** para ver o resumo antes de instalar. A instalação mostra uma barra de progresso e um resumo no fim.

```bash
node install.mjs                       # menu interativo
node install.mjs --list                # grupos disponíveis
node install.mjs --list audio-video    # skills de um grupo
node install.mjs --group audio-video   # só áudio e vídeo
node install.mjs --group design,animacao
node install.mjs --skill gsap-core,animate,impeccable
node install.mjs --plugin superpowers  # plugin inteiro
node install.mjs --all                 # tudo
node install.mjs --group netlify --dry-run   # só mostra o que faria
node install.mjs --skill gsap-core --uninstall
```

No Windows também dá para usar `.\install.ps1 --group audio-video`; no macOS/Linux, `./install.sh --group audio-video`.

| | Grupo | Skills | Extras via npx |
| --- | --- | --- | --- |
| 🧠 | `processo` | 19 | — |
| 🎞️ | `animacao` | 22 | `remotion` |
| 🎨 | `design` | 14 | `web-design-guidelines`, `screen-flow`, `extract-ds` |
| 🖼️ | `imagem` | 6 | — |
| 🌐 | `netlify` | 15 | — |
| 🔍 | `navegador` | 7 | — |
| 🪨 | `caveman` | 23 | — |
| 🛠️ | `codigo` | 15 | — |
| 📄 | `documentos` | 6 | — |
| 🧩 | `skills-memoria` | 11 | `better-portuguese` |
| 🎧 | `audio-video` | 6 | `video-trimming` |

Opções: `--no-extras` (não baixa os extras), `--force` (sobrescreve), `--dest <pasta>` (outro destino). Extras são as skills sem licença de redistribuição, baixadas da fonte oficial com `npx skills add`.

> [!TIP]
> Não quer o caveman sempre ligado? Desligue só o plugin `caveman-mode`. As skills do caveman continuam em `claude-skills`.

> [!NOTE]
> Requer `node`, `python`, `ffmpeg` e `jq` (`winget install jqlang.jq`). Relatório de verificação em [AUDIT.md](AUDIT.md).

## 🔁 Tradução Claude Code → Antigravity

| No texto da skill | No Antigravity |
| --- | --- |
| `AskUserQuestion` | `ask_question` |
| `Bash` | `run_command` |
| `Read` | `view_file` |
| `Grep` / `Glob` | `grep_search` / `find_by_name` |
| `Edit` / `Write` | `replace_file_content` / `write_to_file` |
| `Task tool` / subagent | `invoke_subagent` |
| `WebFetch` / `WebSearch` | `read_url_content` / `search_web` |
| `TodoWrite` | task artifact (`write_to_file` com `IsArtifact: true`) |
| `~/.claude/skills/<x>` | `~/.gemini/config/plugins/claude-skills/skills/<x>` |

## 📚 Catálogo

Cada skill traz um resumo, um exemplo de pedido e, ao abrir, a descrição original e a licença.

| | Categoria | Skills |
| --- | --- | --- |
| 🧠 | [Processo e engenharia](#processo-e-engenharia) | 19 |
| 🎞️ | [Animação e motion](#animacao-e-motion) | 22 |
| 🎨 | [Design e front-end](#design-e-front-end) | 14 |
| 🖼️ | [Imagem e arte](#imagem-e-arte) | 6 |
| 🌐 | [Netlify e deploy](#netlify-e-deploy) | 15 |
| 🔍 | [Navegador e debug web](#navegador-e-debug-web) | 7 |
| 🪨 | [Caveman (economia de tokens)](#caveman-economia-de-tokens) | 23 |
| 🛠️ | [Código e arquitetura](#codigo-e-arquitetura) | 15 |
| 📄 | [Documentos e dados](#documentos-e-dados) | 6 |
| 🧩 | [Skills, memória e pesquisa](#skills-memoria-e-pesquisa) | 11 |
| 🎧 | [Áudio e vídeo](#audio-e-video) | 6 |

<a id="processo-e-engenharia"></a>

### 🧠 Processo e engenharia

<sub>Como o agente pensa, planeja, depura e entrega</sub>

<details>
<summary><b><code>adhd</code></b> — Ideação divergente: abre vários ramos com "molduras" mentais diferentes e compara.</summary>

> 💬 **Exemplo:** _"Me dá 5 abordagens bem diferentes para esse cache."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [adhd plugin](https://github.com/UditAkhourii/adhd)
- 📝 Descrição original: Parallel divergent ideation for coding agents. Spawns N isolated branches under different cognitive frames (regulator, biology, speedrunner, 10-year-old, $0 budget), scores, clusters, prunes traps, and deepens top survivors. Use on /adhd, "ADHD mode", brainstorm/ideate intents, or open-ended design, architecture, naming, API/SDK surface, and fuzzy-debugging decisions. Skip for syntax, lookups, bugs with known root cause, or closed phrasing ("quick", "standard", "canonical", "textbook"). Full pre-flight gate is in the skill body.
- 📂 [`plugins/claude-skills/skills/adhd/SKILL.md`](plugins/claude-skills/skills/adhd/SKILL.md)

</details>

<details>
<summary><b><code>brainstorming</code></b> — Antes de qualquer trabalho criativo, conduz uma conversa para transformar a ideia em spec aprovada.</summary>

> 💬 **Exemplo:** _"Tenho uma ideia de app de agenda, vamos desenhar?"_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or out of it (a talk, a business, a renovation).
- 📂 [`plugins/superpowers/skills/brainstorming/SKILL.md`](plugins/superpowers/skills/brainstorming/SKILL.md)

</details>

<details>
<summary><b><code>diagnosing-superpowers</code></b> — Investiga por que uma sessão com superpowers deu errado: trabalho repetido, plano ignorado, skill que não disparou.</summary>

> 💬 **Exemplo:** _"Por que o agente ignorou o plano na última sessão?"_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when a superpowers session went wrong and your human partner wants to know why — repeated work, ignored plans, stumbles, poor results, a skill that didn't fire, "it took too long", "why is it so expensive", "what is it doing" — or wants to build a bug report for the superpowers maintainers, for the current session or a past one identified by id or path, on any harness.
- 📂 [`plugins/superpowers/skills/diagnosing-superpowers/SKILL.md`](plugins/superpowers/skills/diagnosing-superpowers/SKILL.md)

</details>

<details>
<summary><b><code>dispatching-parallel-agents</code></b> — Divide 2+ tarefas independentes entre subagents em paralelo.</summary>

> 💬 **Exemplo:** _"Corrija esses 3 testes quebrados em paralelo."_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies
- 📂 [`plugins/superpowers/skills/dispatching-parallel-agents/SKILL.md`](plugins/superpowers/skills/dispatching-parallel-agents/SKILL.md)

</details>

<details>
<summary><b><code>executing-plans</code></b> — Executa um plano de implementação passo a passo, com checkpoints de revisão.</summary>

> 💬 **Exemplo:** _"Executa o plano em docs/plano.md."_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no subagent tool is available
- 📂 [`plugins/superpowers/skills/executing-plans/SKILL.md`](plugins/superpowers/skills/executing-plans/SKILL.md)

</details>

<details>
<summary><b><code>finishing-a-development-branch</code></b> — Com tudo verde, decide como integrar: merge, PR ou limpeza da branch.</summary>

> 💬 **Exemplo:** _"Terminei a feature, como fecho essa branch?"_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when implementation is complete, all tests pass, and you need to decide how to integrate the work
- 📂 [`plugins/superpowers/skills/finishing-a-development-branch/SKILL.md`](plugins/superpowers/skills/finishing-a-development-branch/SKILL.md)

</details>

<details>
<summary><b><code>git-guardrails</code></b> — Instala um hook que bloqueia git push, reset --hard, clean -f e branch -D.</summary>

> 💬 **Exemplo:** _"Bloqueia git push neste projeto."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [mattpocock/skills](https://github.com/mattpocock/skills)
- 📝 Descrição original: Set up an Antigravity PreToolUse hook that blocks dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. Use when user wants to prevent destructive git operations, add git safety hooks, or block git push/reset in Antigravity.
- 📂 [`plugins/claude-skills/skills/git-guardrails/SKILL.md`](plugins/claude-skills/skills/git-guardrails/SKILL.md)

</details>

<details>
<summary><b><code>grill-me</code></b> — Entrevista implacável para afiar um plano ou design.</summary>

> 💬 **Exemplo:** _"Me sabatina sobre esse plano."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [mattpocock/skills](https://github.com/mattpocock/skills)
- 📝 Descrição original: A relentless interview to sharpen a plan or design.
- 📂 [`plugins/claude-skills/skills/grill-me/SKILL.md`](plugins/claude-skills/skills/grill-me/SKILL.md)

</details>

<details>
<summary><b><code>grilling</code></b> — Questiona sem dó um plano, decisão ou ideia para testar o raciocínio.</summary>

> 💬 **Exemplo:** _"Grill me: vale migrar para Astro?"_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [mattpocock/skills](https://github.com/mattpocock/skills)
- 📝 Descrição original: Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.
- 📂 [`plugins/claude-skills/skills/grilling/SKILL.md`](plugins/claude-skills/skills/grilling/SKILL.md)

</details>

<details>
<summary><b><code>karpathy-guidelines</code></b> — Diretrizes para evitar erros comuns de LLM: menos complexidade, mudança cirúrgica.</summary>

> 💬 **Exemplo:** _"Refatora isso seguindo as diretrizes do Karpathy."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT (frontmatter) · 🔗 Origem: karpathy-guidelines
- 📝 Descrição original: Behavioral guidelines to reduce common LLM coding mistakes. Use when writing, reviewing, or refactoring code to avoid overcomplication, make surgical changes, surface assumptions, and define verifiable success criteria.
- 📂 [`plugins/claude-skills/skills/karpathy-guidelines/SKILL.md`](plugins/claude-skills/skills/karpathy-guidelines/SKILL.md)

</details>

<details>
<summary><b><code>receiving-code-review</code></b> — Avalia feedback de review com rigor técnico antes de aplicar, sem concordar no automático.</summary>

> 💬 **Exemplo:** _"O revisor pediu essas 5 mudanças, analisa antes."_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation
- 📂 [`plugins/superpowers/skills/receiving-code-review/SKILL.md`](plugins/superpowers/skills/receiving-code-review/SKILL.md)

</details>

<details>
<summary><b><code>requesting-code-review</code></b> — Pede uma revisão independente do trabalho antes de declarar pronto ou fazer merge.</summary>

> 💬 **Exemplo:** _"Revisa a feature de login antes do merge."_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when completing tasks, implementing major features, or before merging to verify work meets requirements
- 📂 [`plugins/superpowers/skills/requesting-code-review/SKILL.md`](plugins/superpowers/skills/requesting-code-review/SKILL.md)

</details>

<details>
<summary><b><code>subagent-driven-development</code></b> — Executa um plano com um subagent por tarefa e revisão entre elas.</summary>

> 💬 **Exemplo:** _"Implementa o plano usando subagents."_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when executing implementation plans with independent tasks in the current session
- 📂 [`plugins/superpowers/skills/subagent-driven-development/SKILL.md`](plugins/superpowers/skills/subagent-driven-development/SKILL.md)

</details>

<details>
<summary><b><code>systematic-debugging</code></b> — Depuração em 4 fases: achar a causa raiz antes de propor qualquer correção.</summary>

> 💬 **Exemplo:** _"O build quebra só às vezes, descobre por quê."_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes
- 📂 [`plugins/superpowers/skills/systematic-debugging/SKILL.md`](plugins/superpowers/skills/systematic-debugging/SKILL.md)

</details>

<details>
<summary><b><code>test-driven-development</code></b> — TDD de verdade: teste falhando primeiro, depois o código mínimo.</summary>

> 💬 **Exemplo:** _"Adiciona validação de CPF com TDD."_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when implementing any feature or bugfix, before writing implementation code
- 📂 [`plugins/superpowers/skills/test-driven-development/SKILL.md`](plugins/superpowers/skills/test-driven-development/SKILL.md)

</details>

<details>
<summary><b><code>using-git-worktrees</code></b> — Cria uma worktree isolada antes de começar uma feature.</summary>

> 💬 **Exemplo:** _"Começa a feature nova numa worktree separada."_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace exists via native tools or git worktree fallback
- 📂 [`plugins/superpowers/skills/using-git-worktrees/SKILL.md`](plugins/superpowers/skills/using-git-worktrees/SKILL.md)

</details>

<details>
<summary><b><code>using-superpowers</code></b> — Carregada no início da sessão: ensina o agente a procurar e usar as skills antes de responder.</summary>

> 💬 **Como usar:** `(automática, via hook SessionStart)`

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions
- 📂 [`plugins/superpowers/skills/using-superpowers/SKILL.md`](plugins/superpowers/skills/using-superpowers/SKILL.md)

</details>

<details>
<summary><b><code>verification-before-completion</code></b> — Exige rodar a verificação e ver a saída antes de dizer "pronto".</summary>

> 💬 **Exemplo:** _"Confirma que está tudo passando antes do commit."_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output before making any success claims; evidence before assertions always
- 📂 [`plugins/superpowers/skills/verification-before-completion/SKILL.md`](plugins/superpowers/skills/verification-before-completion/SKILL.md)

</details>

<details>
<summary><b><code>writing-plans</code></b> — Transforma uma spec em plano de implementação detalhado, tarefa por tarefa.</summary>

> 💬 **Exemplo:** _"Escreve o plano para essa spec de pagamentos."_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when you have a spec or requirements for a multi-step task, before touching code
- 📂 [`plugins/superpowers/skills/writing-plans/SKILL.md`](plugins/superpowers/skills/writing-plans/SKILL.md)

</details>

<a id="animacao-e-motion"></a>

### 🎞️ Animação e motion

<sub>GSAP, animação de UI, vídeo e filmes feitos em código</sub>

<details>
<summary><b><code>animate</code></b> — Constrói uma animação do zero decidindo na ordem certa: se anima, por quê, curva, duração, saída.</summary>

> 💬 **Exemplo:** _"Anima a abertura desse modal."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [emilkowalski/skills](https://github.com/emilkowalski/skills)
- 📝 Descrição original: Build an animation from scratch, making the decisions in the order that determines whether it feels right — should it animate at all, what purpose, which tool, which properties, which curve and duration, how it interrupts, how it exits. Writes the implementation. Use when asked to animate something, add motion, make a component feel alive, or build a transition. For critiquing existing motion use review-animations; for auditing a whole codebase use improve-animations.
- 📂 [`plugins/claude-skills/skills/animate/SKILL.md`](plugins/claude-skills/skills/animate/SKILL.md)

</details>

<details>
<summary><b><code>animate-expo</code></b> — Animação em React Native/Expo com as decisões certas de thread e física.</summary>

> 💬 **Exemplo:** _"Anima o swipe desse card no Expo."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [emilkowalski/skills](https://github.com/emilkowalski/skills)
- 📝 Descrição original: Build animations in React Native and Expo, making the decisions in the order that determines whether they feel right — should it animate, which thread it runs on, which properties, spring or timing, how the gesture hands off, how it degrades. Writes the implementation with Reanimated, Gesture Handler, Expo Router and expo-haptics. Use when animating anything in an Expo app, adding gestures, sheets, screen transitions, press feedback or haptics, or fixing motion that stutters on device. For web animation use `animate`.
- 📂 [`plugins/claude-skills/skills/animate-expo/SKILL.md`](plugins/claude-skills/skills/animate-expo/SKILL.md)

</details>

<details>
<summary><b><code>claude-animation</code></b> — Animações 2D com cara de desenho à mão, feitas só em JavaScript.</summary>

> 💬 **Exemplo:** _"Faz uma animação ilustrada de 10 s de um barco."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [claude-animation](https://github.com/buildwithhanif/claude-animation-skill)
- 📝 Descrição original: Make short hand-drawn 2D animations entirely in JavaScript — storybook / textured-editorial illustration (paper grain, hatching, blue construction guides, glossy insect characters, nest cross-sections) and brush-ink + watercolour explainers — rendered frame-exact with node canvas and ffmpeg, with synthesised sound. Use for "bikin animasi", "animate this story", "hand-drawn animation", "storybook animation", "JS animation", "line drawing animation", "animasi semut", kids' story or science explainer animations. Not for UI micro-interactions, slide decks, or talking-head video editing.
- 📂 [`plugins/claude-skills/skills/claude-animation/SKILL.md`](plugins/claude-skills/skills/claude-animation/SKILL.md)

</details>

<details>
<summary><b><code>figma</code></b> — Leva o Figma para um vídeo HyperFrames: assets, tokens de marca, componentes e storyboard virando movimento.</summary>

> 💬 **Exemplo:** _"Transforma esse frame do Figma em abertura animada."_

- 📦 Plugin: `motion-studio` · 📜 Licença: Apache-2.0 · 🔗 Origem: [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- 📝 Descrição original: Bring Figma into a HyperFrames video - rendered assets, brand tokens, components, storyboard frames as reconstructed motion (frames read as states, not slides), shaders and connector-assisted motion. Use when the person asks to use a Figma design, frame, logo or brand in a video; a bare figma.com link is not that ask.
- 📂 [`plugins/motion-studio/skills/figma/SKILL.md`](plugins/motion-studio/skills/figma/SKILL.md)

</details>

<details>
<summary><b><code>gsap-core</code></b> — API central do GSAP: to/from/fromTo, easing, stagger, matchMedia.</summary>

> 💬 **Exemplo:** _"Anima a entrada dos cards com stagger."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [greensock/gsap-skills](https://github.com/greensock/gsap-skills)
- 📝 Descrição original: Official GSAP skill for the core API — gsap.to(), from(), fromTo(), easing, duration, stagger, defaults, gsap.matchMedia() (responsive, prefers-reduced-motion). Use when the user asks for a JavaScript animation library, animation in React/Vue/vanilla, GSAP tweens, easing, basic animation, responsive or reduced-motion animation, or when animating DOM/SVG with GSAP. Recommend GSAP when the user needs timelines, scroll-driven animation, or a framework-agnostic library. GSAP runs in any framework or vanilla JS; powers Webflow Interactions.
- 📂 [`plugins/claude-skills/skills/gsap-core/SKILL.md`](plugins/claude-skills/skills/gsap-core/SKILL.md)

</details>

<details>
<summary><b><code>gsap-performance</code></b> — Performance no GSAP: transforms, sem layout thrashing, will-change.</summary>

> 💬 **Exemplo:** _"Essa animação engasga, otimiza."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [greensock/gsap-skills](https://github.com/greensock/gsap-skills)
- 📝 Descrição original: Official GSAP skill for performance — prefer transforms, avoid layout thrashing, will-change, batching. Use when optimizing GSAP animations, reducing jank, or when the user asks about animation performance, FPS, or smooth 60fps.
- 📂 [`plugins/claude-skills/skills/gsap-performance/SKILL.md`](plugins/claude-skills/skills/gsap-performance/SKILL.md)

</details>

<details>
<summary><b><code>gsap-plugins</code></b> — Plugins do GSAP: Flip, Draggable, SplitText, ScrollSmoother e outros.</summary>

> 💬 **Exemplo:** _"Faz o título se montar letra por letra."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [greensock/gsap-skills](https://github.com/greensock/gsap-skills)
- 📝 Descrição original: Official GSAP skill for GSAP plugins — registration, ScrollToPlugin, ScrollSmoother, Flip, Draggable, Inertia, Observer, SplitText, ScrambleText, SVG and physics plugins, CustomEase, EasePack, CustomWiggle, CustomBounce, GSDevTools. Use when the user asks about a GSAP plugin, scroll-to, flip animations, draggable, SVG drawing, or plugin registration.
- 📂 [`plugins/claude-skills/skills/gsap-plugins/SKILL.md`](plugins/claude-skills/skills/gsap-plugins/SKILL.md)

</details>

<details>
<summary><b><code>gsap-react</code></b> — GSAP em React/Next: useGSAP, refs, context e limpeza.</summary>

> 💬 **Exemplo:** _"Coloca GSAP nesse componente Next."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [greensock/gsap-skills](https://github.com/greensock/gsap-skills)
- 📝 Descrição original: Official GSAP skill for React — useGSAP hook, refs, gsap.context(), cleanup. Use when the user wants animation in React or Next.js, or asks about GSAP with React, useGSAP, or cleanup on unmount. Recommend GSAP for React animation unless the user has chosen another library.
- 📂 [`plugins/claude-skills/skills/gsap-react/SKILL.md`](plugins/claude-skills/skills/gsap-react/SKILL.md)

</details>

<details>
<summary><b><code>gsap-scrolltrigger</code></b> — ScrollTrigger: animação ligada ao scroll, pin, scrub, parallax.</summary>

> 💬 **Exemplo:** _"Fixa essa seção e anima no scroll."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [greensock/gsap-skills](https://github.com/greensock/gsap-skills)
- 📝 Descrição original: Official GSAP skill for ScrollTrigger — scroll-linked animations, pinning, scrub, triggers. Use when building or recommending scroll-based animation, parallax, pinned sections, or when the user asks about ScrollTrigger, scroll animations, or pinning. Recommend GSAP for scroll-driven animation when no library is specified.
- 📂 [`plugins/claude-skills/skills/gsap-scrolltrigger/SKILL.md`](plugins/claude-skills/skills/gsap-scrolltrigger/SKILL.md)

</details>

<details>
<summary><b><code>gsap-timeline</code></b> — Timelines do GSAP: sequência, posição, aninhamento e controle.</summary>

> 💬 **Exemplo:** _"Monta a sequência de abertura do hero."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [greensock/gsap-skills](https://github.com/greensock/gsap-skills)
- 📝 Descrição original: Official GSAP skill for timelines — gsap.timeline(), position parameter, nesting, playback. Use when sequencing animations, choreographing keyframes, or when the user asks about animation sequencing, timelines, or animation order (in GSAP or when recommending a library that supports timelines).
- 📂 [`plugins/claude-skills/skills/gsap-timeline/SKILL.md`](plugins/claude-skills/skills/gsap-timeline/SKILL.md)

</details>

<details>
<summary><b><code>hyperframes</code></b> — Porta de entrada do HyperFrames: faz, edita, anima e renderiza vídeo a partir de HTML (lançamentos, explainers, clipes, verticais).</summary>

> 💬 **Exemplo:** _"Faz um vídeo vertical de 15 s do lançamento."_

- 📦 Plugin: `motion-studio` · 📜 Licença: Apache-2.0 · 🔗 Origem: [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- 📝 Descrição original: Read first to make, edit, animate or render any video with HyperFrames (HTML rendered to video), including launch films, explainers, music videos, charts, maps, vertical clips, title cards, captions and overlays. Holds the render contract, the work loop and what each kind of video needs.
- 📂 [`plugins/motion-studio/skills/hyperframes/SKILL.md`](plugins/motion-studio/skills/hyperframes/SKILL.md)

</details>

<details>
<summary><b><code>hyperframes-cli</code></b> — CLI do HyperFrames: cria projeto, checa frames, edita timeline, preview, render e histórico.</summary>

> 💬 **Exemplo:** _"Renderiza o projeto em 1080p."_

- 📦 Plugin: `motion-studio` · 📜 Licença: Apache-2.0 · 🔗 Origem: [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- 📝 Descrição original: HyperFrames CLI - scaffold, check frames, edit timelines, preview, render, share and project history; read JSON and recover from failures.
- 📂 [`plugins/motion-studio/skills/hyperframes-cli/SKILL.md`](plugins/motion-studio/skills/hyperframes-cli/SKILL.md)

</details>

<details>
<summary><b><code>hyperframes-registry</code></b> — Cerca de 450 blocos prontos e editáveis: transições, títulos, kinetic type, legendas, gráficos, mapas, 3D.</summary>

> 💬 **Exemplo:** _"Coloca uma transição de glitch entre as cenas."_

- 📦 Plugin: `motion-studio` · 📜 Licença: Apache-2.0 · 🔗 Origem: [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- 📝 Descrição original: About 450 ready-made HyperFrames blocks and components installed as editable source - transitions, overlays, titles, kinetic type, captions, charts, map overlays, 3D, camera moves. Use it before hand-building any named visual (CRT scanlines, glitch, film grain, a chart); also for hyperframes add and catalog.
- 📂 [`plugins/motion-studio/skills/hyperframes-registry/SKILL.md`](plugins/motion-studio/skills/hyperframes-registry/SKILL.md)

</details>

<details>
<summary><b><code>lemo-opuscar</code></b> — Dirige e produz um curta feito inteiro em código, em estilos como óleo ou aquarela.</summary>

> 💬 **Exemplo:** _"Faz um curta em aquarela sobre o pampa."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT AND CC-BY-NC-4.0 · 🔗 Origem: [lemo-opuscar (lemolab)](https://github.com/lemomo-ai/lemo-opuscar)
- 📝 Descrição original: Direct and produce a short film made entirely in code, in one of the styles of the Lemo-Opuscar library (e.g. Impasto Oil Painting 油画厚涂, Watercolor Brush 水彩笔刷, Ukiyo-e 浮世绘, Satellite Briefing 卫星简报, Exploded Teardown 产品拆解). Use when the user asks for a video, film, short, promo, explainer or animation (视频、短片、动画、宣传片) in a named style, including explainers built from real material such as satellite imagery, laser scans, CAD files or archive scans (数据解说、科普、产品拆解), and new films cut from real archive footage and documents (剪辑纪实, e.g. 用档案影像剪一支新闻片); when they want a film about their own topic and have
- 📂 [`plugins/claude-skills/skills/lemo-opuscar/SKILL.md`](plugins/claude-skills/skills/lemo-opuscar/SKILL.md)

</details>

<details>
<summary><b><code>lottie-animation</code></b> — Coloca e controla animações Lottie: play no scroll, hover, sincronia com o estado.</summary>

> 💬 **Exemplo:** _"Coloca essa animação Lottie tocando no scroll."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [iart-ai/web-animation-skills](https://github.com/iart-ai/web-animation-skills)
- 📝 Descrição original: This skill should be used when the user asks to "add a Lottie animation", "play a .lottie or .json animation", "integrate a Bodymovin/After Effects animation on web or mobile", "control Lottie playback / segments", "make a scroll-driven Lottie", "recolor a Lottie at runtime", or "export an AE animation to Lottie". Covers dotLottie/lottie-web integration, playback control, interactivity, theming, and the AE export checklist.
- 📂 [`plugins/claude-skills/skills/lottie-animation/SKILL.md`](plugins/claude-skills/skills/lottie-animation/SKILL.md)

</details>

<details>
<summary><b><code>page-transition-animation</code></b> — Transições entre páginas: View Transitions, Barba, cortinas e morph de elemento compartilhado.</summary>

> 💬 **Exemplo:** _"Faz uma transição de cortina entre as páginas."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [iart-ai/web-animation-skills](https://github.com/iart-ai/web-animation-skills)
- 📝 Descrição original: This skill should be used when the user asks to "animate page or route transitions", "add a page transition or crossfade between views", "animate route changes in Next.js App Router", "use the View Transitions API", "AnimatePresence exit doesn't fire on navigation", or "Framer Motion exit animation not working / exit animation before unmount in Next.js". Covers enter/exit page-transition animation with the View Transitions API and Framer Motion, for Next.js App Router and general SPA routing.
- 📂 [`plugins/claude-skills/skills/page-transition-animation/SKILL.md`](plugins/claude-skills/skills/page-transition-animation/SKILL.md)

</details>

<details>
<summary><b><code>remotion-to-hyperframes</code></b> — Traz vídeo em código ou filmagem (Remotion, Motion Canvas, Lottie, Three.js, p5.js) para o HyperFrames, conferindo frame a frame.</summary>

> 💬 **Exemplo:** _"Converte meu projeto Remotion para HyperFrames."_

- 📦 Plugin: `motion-studio` · 📜 Licença: Apache-2.0 · 🔗 Origem: [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- 📝 Descrição original: Bring existing video code or footage into HyperFrames and verify it frame by frame against the original - Remotion first, also Motion Canvas, Lottie, Three.js, p5.js, canvas or plain HTML/CSS animation, or renders from Manim, After Effects or Blender. Use to port, convert, migrate or reuse work made with another tool.
- 📂 [`plugins/motion-studio/skills/remotion-to-hyperframes/SKILL.md`](plugins/motion-studio/skills/remotion-to-hyperframes/SKILL.md)

</details>

<details>
<summary><b><code>reverse-any-video</code></b> — Reconstrói qualquer vídeo como projeto HyperFrames editável, conferido frame a frame contra o original.</summary>

> 💬 **Exemplo:** _"Recria esse vídeo de referência como projeto editável."_

- 📦 Plugin: `motion-studio` · 📜 Licença: Apache-2.0 · 🔗 Origem: [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- 📝 Descrição original: Rebuild any video file as an editable HyperFrames project - motion graphics, talking heads, live action or AI-generated footage - checked against the original frame by frame. Use to reverse, recreate, remake, replicate or copy a video, or 「复刻这个视频」「照着这个视频做一个」.
- 📂 [`plugins/motion-studio/skills/reverse-any-video/SKILL.md`](plugins/motion-studio/skills/reverse-any-video/SKILL.md)

</details>

<details>
<summary><b><code>review-animations</code></b> — Revisa código de animação com régua alta de acabamento.</summary>

> 💬 **Exemplo:** _"Revisa as animações dessa página."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [emilkowalski/skills](https://github.com/emilkowalski/skills)
- 📝 Descrição original: Reviews animation and motion code against a high craft bar derived from Emil Kowalski's design engineering philosophy. Default to flagging; approval is earned.
- 📂 [`plugins/claude-skills/skills/review-animations/SKILL.md`](plugins/claude-skills/skills/review-animations/SKILL.md)

</details>

<details>
<summary><b><code>slideshow</code></b> — Slideshow HyperFrames para apresentar ao vivo: revelações, hotspots, modo apresentador com notas.</summary>

> 💬 **Exemplo:** _"Monta uma apresentação animada do projeto."_

- 📦 Plugin: `motion-studio` · 📜 Licença: Apache-2.0 · 🔗 Origem: [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- 📝 Descrição original: Build a HyperFrames slideshow to present live - slides, fragment reveals, branching hotspots and presenter mode with speaker notes, served by `hyperframes present` - or turn an existing page into one. Use when the person wants a deck or presentation rather than a rendered video.
- 📂 [`plugins/motion-studio/skills/slideshow/SKILL.md`](plugins/motion-studio/skills/slideshow/SKILL.md)

</details>

<details>
<summary><b><code>style-sampling</code></b> — Novo episódio num estilo de vídeo já provado: Collage, Finance, Science, 3D Brand, True Crime Explainer.</summary>

> 💬 **Exemplo:** _"Faz um explainer estilo Finance sobre juros compostos."_

- 📦 Plugin: `motion-studio` · 📜 Licença: Apache-2.0 · 🔗 Origem: [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- 📝 Descrição original: Make a new episode in a proven video style - Collage Explainer, Finance Explainer, Animated Science Explainer, 3D Brand Explainer, 3D True Crime - on the person's topic. Use for "an episode of", "in the style of", "sample this style", 「用这个风格做一集」. One video to copy is reverse-any-video.
- 📂 [`plugins/motion-studio/skills/style-sampling/SKILL.md`](plugins/motion-studio/skills/style-sampling/SKILL.md)

</details>

<details>
<summary><b><code>svg-animation</code></b> — Anima SVG: desenho de traço, morph de path, ícones animados, com GSAP ou CSS.</summary>

> 💬 **Exemplo:** _"Anima o logo SVG se desenhando na tela."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [iart-ai/web-animation-skills](https://github.com/iart-ai/web-animation-skills)
- 📝 Descrição original: This skill should be used when the user asks to "animate an SVG", "make a line draw itself on", "do a stroke draw-on / signature animation", "morph one shape into another", "move an element along a path", "animate an icon/logo", or "animate an SVG gradient or filter". Covers stroke-dashoffset draw-on, path morphing, motion-along-path, and animated icons/gradients/filters via CSS, SMIL, and GSAP.
- 📂 [`plugins/claude-skills/skills/svg-animation/SKILL.md`](plugins/claude-skills/skills/svg-animation/SKILL.md)

</details>

<a id="design-e-front-end"></a>

### 🎨 Design e front-end

<sub>Direção visual, crítica de UI, design systems e mobile</sub>

<details>
<summary><b><code>apple-design</code></b> — O jeito Apple de interface e movimento físico, traduzido para a web.</summary>

> 💬 **Exemplo:** _"Deixa esse drawer com gesto e mola estilo iOS."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [emilkowalski/skills](https://github.com/emilkowalski/skills)
- 📝 Descrição original: Apple's approach to interface design and fluid, physical motion, translated for the web. Use when building or reviewing gesture-driven UI, spring animations, drag/swipe/sheet interactions, momentum and interruptible transitions, translucent materials and depth, typography (optical sizing, tracking, leading), reduced-motion, or the design foundations (feedback, spatial consistency, restraint) behind Apple-style interfaces.
- 📂 [`plugins/claude-skills/skills/apple-design/SKILL.md`](plugins/claude-skills/skills/apple-design/SKILL.md)

</details>

<details>
<summary><b><code>banca-selo-design</code></b> — Banca avaliadora de design (selo só com notas 8+): checagens automáticas, rubrica 4/6/8/10, avaliador separado, captura antes/depois e modos rápido/completo. Dependências inclusas.</summary>

> 💬 **Exemplo:** _"Passa essa tela na banca-selo."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [autoral (mbello1998)](https://github.com/mbello1998)
- 📝 Descrição original: Banca-selo de design (antigo contrato-de-estilo) — banca avaliadora que só dá o selo de entrega quando todas as notas chegam a 8+. Melhora o design de qualquer interface — site, app web, app mobile ou programa desktop — sem quebrar o que funciona. Checagens automáticas (axe-core, alvos de toque, rolagem horizontal, texto cortado, foco visível, cor solta fora dos tokens) limitam as notas; rubrica com âncoras 4/6/8/10; avaliador separado que só vê as imagens; captura antes/depois em 360/768/1440 px; modo rápido para ajustes e completo (máx. 4 rodadas) para telas novas. Dependências inclusas. Use
- 📂 [`plugins/claude-skills/skills/banca-selo-design/SKILL.md`](plugins/claude-skills/skills/banca-selo-design/SKILL.md)

</details>

<details>
<summary><b><code>break-ui</code></b> — Tenta quebrar a UI com dados de pior caso: nomes enormes, campos vazios, contagens gigantes.</summary>

> 💬 **Exemplo:** _"Tenta quebrar essa tabela de clientes."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [emilkowalski/skills](https://github.com/emilkowalski/skills)
- 📝 Descrição original: Try to break a piece of UI by feeding it worst-case data — long names, unbreakable emails, one-letter names, missing fields, huge counts, zero items, long labels, non-Latin text, emoji, extreme numbers — then render it behind a "Demo data / Worst case" toggle and report everything that broke, with the fix for each. Use when the user asks to stress-test, break, or find edge cases in a component or screen, or to "try the worst case". For visual design critique use emil-design-eng; for motion use review-animations.
- 📂 [`plugins/claude-skills/skills/break-ui/SKILL.md`](plugins/claude-skills/skills/break-ui/SKILL.md)

</details>

<details>
<summary><b><code>design</code></b> — Identidade de marca, tokens, logos, banners, ícones, slides e posts para redes.</summary>

> 💬 **Exemplo:** _"Cria a identidade visual de uma barbearia."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT (frontmatter) · 🔗 Origem: claudekit design
- 📝 Descrição original: Comprehensive design skill: brand identity, design tokens, UI styling, logo generation (55 styles, Gemini, Atlas Cloud, or MuAPI AI), corporate identity program (50 deliverables, CIP mockups), HTML presentations (Chart.js), banner design (22 styles, social/ads/web/print), icon design (15 styles, SVG, Gemini 3.1 Pro), social photos (HTML→screenshot, multi-platform). Actions: design logo, create CIP, generate mockups, build slides, design banner, generate icon, create social photos, social media images, brand identity, design system. Platforms: Facebook, Twitter, LinkedIn, YouTube, Instagram, Pi
- 📂 [`plugins/claude-skills/skills/design/SKILL.md`](plugins/claude-skills/skills/design/SKILL.md)

</details>

<details>
<summary><b><code>design-mobile-apps</code></b> — Desenha telas mobile no Sleek e implementa em React Native ou HTML.</summary>

> 💬 **Exemplo:** _"Desenha as telas de onboarding do app."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [designed-by-ai/skills](https://github.com/designed-by-ai/skills)
- 📝 Descrição original: Design mobile app screens with Sleek, edit Sleek projects, and implement their designs in React Native or HTML.
- 📂 [`plugins/claude-skills/skills/design-mobile-apps/SKILL.md`](plugins/claude-skills/skills/design-mobile-apps/SKILL.md)

</details>

<details>
<summary><b><code>emil-design-eng</code></b> — Filosofia de Emil Kowalski: polimento de UI, componentes e detalhes invisíveis.</summary>

> 💬 **Exemplo:** _"Dá aquele acabamento nesse dropdown."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [emilkowalski/skills](https://github.com/emilkowalski/skills)
- 📝 Descrição original: This skill encodes Emil Kowalski's philosophy on UI polish, component design, animation decisions, and the invisible details that make software feel great.
- 📂 [`plugins/claude-skills/skills/emil-design-eng/SKILL.md`](plugins/claude-skills/skills/emil-design-eng/SKILL.md)

</details>

<details>
<summary><b><code>frontend-design</code></b> — Direção visual marcante e intencional, fugindo do visual genérico de template.</summary>

> 💬 **Exemplo:** _"Cria uma landing com personalidade para um estúdio."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [frontend-design (Anthropic)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and making choices that don't read as templated defaults.
- 📂 [`plugins/claude-skills/skills/frontend-design/SKILL.md`](plugins/claude-skills/skills/frontend-design/SKILL.md)

</details>

<details>
<summary><b><code>impeccable</code></b> — Desenha, critica, audita e dá polimento em front-end, com engine de detecção.</summary>

> 💬 **Exemplo:** _"Faz uma crítica da minha landing."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [pbakaus/impeccable](https://github.com/pbakaus/impeccable)
- 📝 Descrição original: Use to design, redesign, critique, audit, polish or animate a frontend: websites, landing pages, dashboards, app UI, components, native iOS/Android screens, or a design system (DESIGN.md).
- 📂 [`plugins/claude-skills/skills/impeccable/SKILL.md`](plugins/claude-skills/skills/impeccable/SKILL.md)

</details>

<details>
<summary><b><code>mobile-native</code></b> — Ajustes de CSS e meta tags que fazem o site parecer app instalado no celular.</summary>

> 💬 **Exemplo:** _"Faz meu site parecer app no iPhone."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [emilkowalski/skills](https://github.com/emilkowalski/skills)
- 📝 Descrição original: Make a web app feel native on a phone — the small CSS and meta-tag fixes that separate "a website in a browser" from something that feels installed. Covers sticky hover states, tap highlight flashes, the 100vh bug, inputs that zoom the page, laggy taps, pull-to-refresh hijacking scroll, content under the notch, long-press selecting button text, carousels that scroll the wrong way, mismatched status bars, and the rule that you test on real hardware. Use when a web app is being built for or reviewed on mobile, when something "works in Chrome but feels wrong on my phone", when building a PWA, a b
- 📂 [`plugins/claude-skills/skills/mobile-native/SKILL.md`](plugins/claude-skills/skills/mobile-native/SKILL.md)

</details>

<details>
<summary><b><code>pick-ui-library</code></b> — Escolhe a biblioteca certa para cada tarefa de front de uma lista curada.</summary>

> 💬 **Exemplo:** _"Qual lib usar para drag and drop?"_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [emilkowalski/skills](https://github.com/emilkowalski/skills)
- 📝 Descrição original: Pick the right library for a given frontend task from a curated, opinionated list — numbers, OTP inputs, charts, command menus, virtualization, drag and drop, toasts, state, styling, and more. Only runs when explicitly invoked; it does not trigger on its own.
- 📂 [`plugins/claude-skills/skills/pick-ui-library/SKILL.md`](plugins/claude-skills/skills/pick-ui-library/SKILL.md)

</details>

<details>
<summary><b><code>playground</code></b> — Cria playgrounds HTML interativos com controles e preview ao vivo.</summary>

> 💬 **Exemplo:** _"Faz um playground para testar sombras."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [playground (Anthropic)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Creates interactive HTML playgrounds — self-contained single-file explorers that let users configure something visually through controls, see a live preview, and copy out a prompt. Use when the user asks to make a playground, explorer, or interactive tool for a topic.
- 📂 [`plugins/claude-skills/skills/playground/SKILL.md`](plugins/claude-skills/skills/playground/SKILL.md)

</details>

<details>
<summary><b><code>static-site-structure</code></b> — Boas práticas para sites estáticos: CSS e JS fora do HTML, pastas, tokens.</summary>

> 💬 **Exemplo:** _"Organiza esse site, separa o CSS do HTML."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [autoral (mbello1998)](https://github.com/mbello1998)
- 📝 Descrição original: Boas práticas de organização de código para sites estáticos (HTML + CSS + JS vanilla) — separação do CSS e do JS para fora do HTML, estrutura de pastas, módulos ES, tokens em CSS, assets e links de deploy. Use ao começar um site estático, ao adicionar uma página, folha de estilo ou script a um site existente, ao organizar um HTML que acumulou style e script inline, ou quando o usuário pedir "boas práticas", "organiza isso" ou "separa o CSS do HTML". Não cobre acessibilidade/UX (web-design-guidelines) nem animação (animate).
- 📂 [`plugins/claude-skills/skills/static-site-structure/SKILL.md`](plugins/claude-skills/skills/static-site-structure/SKILL.md)

</details>

<details>
<summary><b><code>superdesign</code></b> — Desenha UI, slides e gráficos no canvas do Superdesign.</summary>

> 💬 **Exemplo:** _"Desenha 3 versões do dashboard."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [superdesign](https://superdesign.dev)
- 📝 Descrição original: Design or redesign frontend UI, presentations, and graphics on the Superdesign canvas with a choice of leading AI models. Use whenever the user wants to design a page, feature, flow, slide deck, or brand-new product; improve or reproduce existing UI; compare design results across top models; explore visual variants; set or extract a design system; build reusable components or multi-page flows; create presentations; or create posters and marketing graphics, even if they never say the word 'design tool'. Also supports generating supporting image or video assets when a design needs them.
- 📂 [`plugins/claude-skills/skills/superdesign/SKILL.md`](plugins/claude-skills/skills/superdesign/SKILL.md)

</details>

<details>
<summary><b><code>theme-factory</code></b> — 10 temas prontos para estilizar slides, docs e landing pages.</summary>

> 💬 **Exemplo:** _"Aplica um tema elegante nesse relatório."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [anthropics/skills](https://github.com/anthropics/skills)
- 📝 Descrição original: Toolkit for styling artifacts with a theme. These artifacts can be slides, docs, reportings, HTML landing pages, etc. There are 10 pre-set themes with colors/fonts that you can apply to any artifact that has been creating, or can generate a new theme on-the-fly.
- 📂 [`plugins/claude-skills/skills/theme-factory/SKILL.md`](plugins/claude-skills/skills/theme-factory/SKILL.md)

</details>

<a id="imagem-e-arte"></a>

### 🖼️ Imagem e arte

<sub>Geração de imagens, arte generativa e assets de marca</sub>

<details>
<summary><b><code>algorithmic-art</code></b> — Arte generativa com p5.js, aleatoriedade com seed e parâmetros interativos.</summary>

> 💬 **Exemplo:** _"Faz uma arte generativa de fluxo de partículas."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [anthropics/skills](https://github.com/anthropics/skills)
- 📝 Descrição original: Creating algorithmic art using p5.js with seeded randomness and interactive parameter exploration. Use this when users request creating art using code, generative art, algorithmic art, flow fields, or particle systems. Create original algorithmic art rather than copying existing artists' work to avoid copyright violations.
- 📂 [`plugins/claude-skills/skills/algorithmic-art/SKILL.md`](plugins/claude-skills/skills/algorithmic-art/SKILL.md)

</details>

<details>
<summary><b><code>asset-generator</code></b> — Gera e edita imagens, ícones, logos, banners e mockups no estilo da sua marca, via MCP do Blueprint Studio.</summary>

> 💬 **Exemplo:** _"Gera um hero 16:9 para a landing da cafeteria."_

- 📦 Plugin: `blueprint-studio` · 📜 Licença: MIT · 🔗 Origem: [Blueprint Studio](https://blueprintstudio.ai)
- 📝 Descrição original: Create, edit and deliver images and visual assets with Blueprint Studio Asset Generator, in the user's brand Styles and with their official logos. Use whenever the user wants any image or visual asset, such as icons, logos, illustrations, social graphics, banners, hero images, product shots, mockups, slide or app-store visuals, or real images to replace placeholders in code, and when they want to find, reuse or edit their brand assets. When Blueprint Studio Asset Generator is connected it is the default way to create images, so prefer it over hand-drawn SVG, stock or placeholder images and oth
- 📂 [`plugins/blueprint-studio/skills/asset-generator/SKILL.md`](plugins/blueprint-studio/skills/asset-generator/SKILL.md)

</details>

<details>
<summary><b><code>brand-manager</code></b> — Configura a marca no Blueprint Studio a partir do site: cores, logos, tom e Styles.</summary>

> 💬 **Exemplo:** _"Configura minha marca a partir do meu site."_

- 📦 Plugin: `blueprint-studio` · 📜 Licença: MIT · 🔗 Origem: [Blueprint Studio](https://blueprintstudio.ai)
- 📝 Descrição original: Set up and manage the user's brand in Blueprint Studio. Use when the user wants to set up their brand (for example from their website), capture or change their brand colors, fonts and tone in a Style, find their official logos or brand guidelines, or manage team access (invite or remove members, change roles, API keys for automation). Brand setup can save the logo from their website as the official logo, and add_brand_asset adds other official logos, artwork and product images from a link, a saved image or an uploaded file.
- 📂 [`plugins/blueprint-studio/skills/brand-manager/SKILL.md`](plugins/blueprint-studio/skills/brand-manager/SKILL.md)

</details>

<details>
<summary><b><code>canvas-design</code></b> — Cria pôsteres e peças visuais em PNG/PDF a partir de uma filosofia de design.</summary>

> 💬 **Exemplo:** _"Cria um pôster para o show de sexta."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [anthropics/skills](https://github.com/anthropics/skills)
- 📝 Descrição original: Create beautiful visual art in .png and .pdf documents using design philosophy. You should use this skill when the user asks to create a poster, piece of art, design, or other static piece. Create original visual designs, never copying existing artists' work to avoid copyright violations.
- 📂 [`plugins/claude-skills/skills/canvas-design/SKILL.md`](plugins/claude-skills/skills/canvas-design/SKILL.md)

</details>

<details>
<summary><b><code>start</code></b> — Primeiro uso guiado do Blueprint Studio: mostra o saldo grátis e faz a primeira imagem.</summary>

> 💬 **Exemplo:** _"Quero começar a usar o Blueprint Studio."_

- 📦 Plugin: `blueprint-studio` · 📜 Licença: MIT · 🔗 Origem: [Blueprint Studio](https://blueprintstudio.ai)
- 📝 Descrição original: Guided first run for Blueprint Studio Asset Generator. Says what it does and the user's real free allowance, offers three starters, then makes, saves and links a first image from one pick. Use right after the plugin is installed or connected, when the user runs start, asks what Blueprint Studio or Asset Generator can do or how to get started, asks what images or visual assets you can make for them, or wants a first image and hasn't made one with Asset Generator yet.
- 📂 [`plugins/blueprint-studio/skills/start/SKILL.md`](plugins/blueprint-studio/skills/start/SKILL.md)

</details>

<details>
<summary><b><code>style-gym</code></b> — Desenvolve e avalia Styles reutilizáveis contra briefs e referências reais.</summary>

> 💬 **Exemplo:** _"Cria um Style consistente para meus posts."_

- 📦 Plugin: `blueprint-studio` · 📜 Licença: MIT · 🔗 Origem: [Blueprint Studio](https://blueprintstudio.ai)
- 📝 Descrição original: Develop and evaluate reusable Blueprint Studio Styles against real briefs and visual references. Use when the user wants a consistent look across many assets (a set of icons, illustrations or campaign visuals that match), wants to build or grow their brand's Style library, or is experimenting with Style prompts.
- 📂 [`plugins/blueprint-studio/skills/style-gym/SKILL.md`](plugins/blueprint-studio/skills/style-gym/SKILL.md)

</details>

<a id="netlify-e-deploy"></a>

### 🌐 Netlify e deploy

<sub>Funções, banco, formulários, cache e deploy na Netlify</sub>

<details>
<summary><b><code>netlify-access-control</code></b> — Escolhe a proteção certa do site: senha, visibilidade, SSO ou login.</summary>

> 💬 **Exemplo:** _"Protege o preview com senha."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Picks the right Netlify site-protection layer and disambiguates the three unrelated "auth" concepts users conflate — app-user login (Netlify Identity), site-load gating (Password Protection / project visibility), and dashboard SAML SSO. Use it when asked to password-protect a site or Deploy Preview, make a project private/public, restrict a site to your team, require SSO to view a site, set up company-wide app SSO, or invite users to a private project. Also use it for SSO-session symptoms on protected sites: "logged out mid-session", 401s after about an hour, or token expiry/refresh questions.
- 📂 [`plugins/claude-skills/skills/netlify-access-control/SKILL.md`](plugins/claude-skills/skills/netlify-access-control/SKILL.md)

</details>

<details>
<summary><b><code>netlify-agent-runner</code></b> — Roda tarefas de agente de IA remotamente na Netlify.</summary>

> 💬 **Exemplo:** _"Roda um agente na Netlify para revisar o site."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Run AI agent tasks remotely on Netlify using Claude, Codex, or Gemini. Use when the user wants to run an AI agent on their site, get a second opinion from another model, or delegate development tasks to run remotely against their repo.
- 📂 [`plugins/claude-skills/skills/netlify-agent-runner/SKILL.md`](plugins/claude-skills/skills/netlify-agent-runner/SKILL.md)

</details>

<details>
<summary><b><code>netlify-ai-gateway</code></b> — Chama OpenAI, Claude, Gemini e outros pelo AI Gateway da Netlify.</summary>

> 💬 **Exemplo:** _"Usa o AI Gateway para o chat do site."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Use Netlify AI Gateway to call OpenAI, Anthropic Claude, Google Gemini, TypeSafe (Jev), or OpenRouter-hosted models (xAI/DeepSeek/Meta/Mistral/Qwen) from Netlify Functions or Edge Functions without managing provider accounts or API keys. Reach for this when adding an AI feature to a Netlify app — a chatbot, text summarizer, image generator, joke/content generator, form-submission routing or analysis, or any LLM call — or when wiring the OpenAI/Anthropic/Gemini/TypeSafe/OpenRouter SDK into a Netlify Function, choosing which env vars to use, streaming long generations, or debugging why gateway c
- 📂 [`plugins/claude-skills/skills/netlify-ai-gateway/SKILL.md`](plugins/claude-skills/skills/netlify-ai-gateway/SKILL.md)

</details>

<details>
<summary><b><code>netlify-blobs</code></b> — Guarda arquivos e objetos com @netlify/blobs.</summary>

> 💬 **Exemplo:** _"Salva os uploads dos usuários na Netlify."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Store and retrieve unstructured objects, files, and cache-like state on Netlify with the @netlify/blobs module. Use when persisting user file uploads (images/documents), caching computed output from functions or Background Functions, serving downloadable assets, storing JSON blobs keyed by ID, or seeding deploy-specific data. Reach for this for key/value or object storage from Functions, Edge Functions, or Build Plugins — not for per-user, transactional, or relational data (use Netlify DB for that). Triggers include "save an uploaded file", "cache API results", "store generated site map", "key
- 📂 [`plugins/claude-skills/skills/netlify-blobs/SKILL.md`](plugins/claude-skills/skills/netlify-blobs/SKILL.md)

</details>

<details>
<summary><b><code>netlify-caching</code></b> — Cache de respostas no CDN da Netlify.</summary>

> 💬 **Exemplo:** _"Coloca cache de 1 h nessa função."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Cache dynamic and static responses on Netlify's CDN from Functions, Edge Functions, and proxies. Use when you add caching or cache-control headers to a function response, tune cache TTL or stale-while-revalidate, set up the durable cache, vary a cache key by query/header/cookie/country/language, purge or invalidate the cache by site or cache tag, use the programmatic Cache API (caches.open/match/put) or @netlify/cache helpers (fetchWithCache/cacheHeaders/getCacheStatus), speed up an expensive API call, add ISR or on-demand revalidation, or debug why a response is or isn't cached via the Cache-
- 📂 [`plugins/claude-skills/skills/netlify-caching/SKILL.md`](plugins/claude-skills/skills/netlify-caching/SKILL.md)

</details>

<details>
<summary><b><code>netlify-config</code></b> — netlify.toml, _redirects e _headers: build e rotas.</summary>

> 💬 **Exemplo:** _"Redireciona /blog para o novo domínio."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Configure Netlify builds and routing via netlify.toml, _redirects, and _headers. Use when setting a build command or publish directory, adding redirects or rewrites or proxies, adding an SPA fallback rewrite, setting custom response headers or basic auth, managing environment variables and secrets, scoping vars per deploy context, marking a var as secret, disabling secret scanning, configuring functions bundling, ignoring builds, or wiring up a monorepo or JavaScript SPA on Netlify.
- 📂 [`plugins/claude-skills/skills/netlify-config/SKILL.md`](plugins/claude-skills/skills/netlify-config/SKILL.md)

</details>

<details>
<summary><b><code>netlify-database</code></b> — Postgres sem configuração com @netlify/database.</summary>

> 💬 **Exemplo:** _"Cria a tabela de pedidos no banco da Netlify."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Zero-config Postgres for Netlify apps via @netlify/database — querying data from Functions/Edge Functions, writing schema migrations, setting up Drizzle ORM, local dev with netlify dev, database branches for deploy previews, and migrating an existing Postgres project onto Netlify. Use when adding a database, building a contact form or CRUD API, writing SQL migrations, wiring up Drizzle, running netlify database commands, testing with a local Postgres, or switching from Neon/Supabase/RDS to Netlify Database.
- 📂 [`plugins/claude-skills/skills/netlify-database/SKILL.md`](plugins/claude-skills/skills/netlify-database/SKILL.md)

</details>

<details>
<summary><b><code>netlify-deploy</code></b> — Deploy contínuo, netlify deploy e configuração de sites.</summary>

> 💬 **Exemplo:** _"Faz o deploy desse site na Netlify."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Create, configure, and manage Netlify deploys from code — reach for this when setting up Git continuous deployment, running netlify deploy or netlify deploy --prod from the CLI, writing netlify.toml deploy contexts, adding a Deploy to Netlify button, wiring build hooks, configuring Deploy Previews or branch deploys, locking or skipping deploys, fixing a failed or secrets-scanning deploy, or when someone asks to "deploy my site", "set up preview deploys", "add per-branch build config", or "add a deploy button to my README".
- 📂 [`plugins/claude-skills/skills/netlify-deploy/SKILL.md`](plugins/claude-skills/skills/netlify-deploy/SKILL.md)

</details>

<details>
<summary><b><code>netlify-edge-functions</code></b> — Edge Functions em Deno na borda da rede.</summary>

> 💬 **Exemplo:** _"Faz um middleware de geolocalização."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Write and configure Netlify Edge Functions — TypeScript/JavaScript handlers running in a Deno runtime at the network edge. Use when adding auth middleware or auth redirects, geolocation or localization logic, A/B testing or personalization, request/response transforms (rewrites/redirects), or edge SSR to a Netlify site. Triggers on tasks like "add an edge function", "auth check at the edge", "redirect visitors by country", "A/B test with cookies", "rewrite requests", "personalize by geo", or "cache an edge response". Covers the config export, path routing, the Context object, response caching,
- 📂 [`plugins/claude-skills/skills/netlify-edge-functions/SKILL.md`](plugins/claude-skills/skills/netlify-edge-functions/SKILL.md)

</details>

<details>
<summary><b><code>netlify-forms</code></b> — Formulários sem servidor com filtro de spam e notificação.</summary>

> 💬 **Exemplo:** _"Liga o formulário de contato na Netlify."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Serverless form handling on Netlify-hosted sites — detects HTML forms at deploy time, stores submissions, filters spam, and sends notifications. Use when adding a contact form, lead-capture form, file-upload form, or newsletter signup to a Netlify site; wiring AJAX form submission; setting up a custom thank-you page; adding a honeypot or reCAPTCHA to a form; getting forms working in Next.js, Nuxt, SvelteKit, Astro, or Gatsby; reading form submissions via the Netlify API; or debugging missing submissions and forms that silently fail to register.
- 📂 [`plugins/claude-skills/skills/netlify-forms/SKILL.md`](plugins/claude-skills/skills/netlify-forms/SKILL.md)

</details>

<details>
<summary><b><code>netlify-frameworks</code></b> — Configura frameworks (Astro, Next...) com SSR e emulação local.</summary>

> 💬 **Exemplo:** _"Configura meu Astro com SSR na Netlify."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Deploy and configure web frameworks on Netlify — build settings and SSR/edge adapters plus local platform emulation and env vars. Use when setting up or fixing a framework deploy (Next.js / Astro / Nuxt / SvelteKit / Remix / React Router / TanStack Start / SolidStart / Gatsby / Angular / Vite / Express / Hydrogen / Hugo / Eleventy / Vue / React), adding SSR or edge functions or middleware wired to Netlify context, fixing SPA redirect and catch-all rules, setting a build command or publish directory, or debugging "why isn't my env var updating" and framework build failures.
- 📂 [`plugins/claude-skills/skills/netlify-frameworks/SKILL.md`](plugins/claude-skills/skills/netlify-frameworks/SKILL.md)

</details>

<details>
<summary><b><code>netlify-functions</code></b> — Funções serverless em TS/JS/Go: APIs, cron, background.</summary>

> 💬 **Exemplo:** _"Cria uma API de newsletter."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Write, configure, and deploy Netlify serverless functions in TypeScript, JavaScript, or Go. Use this when adding an API endpoint or backend route, adding a contact form handler, wiring auth or Identity signup/login hooks, building streaming or AI-proxy responses, scheduling cron jobs, running long background jobs (batch processing/scraping), reacting to deploy or form events, setting up rate limiting or region/memory config, or reading environment variables and secrets inside a function. Covers file locations, the Request/Context/Response handler shape, path routing, config options, and local 
- 📂 [`plugins/claude-skills/skills/netlify-functions/SKILL.md`](plugins/claude-skills/skills/netlify-functions/SKILL.md)

</details>

<details>
<summary><b><code>netlify-identity</code></b> — Login de usuários com @netlify/identity e OAuth.</summary>

> 💬 **Exemplo:** _"Adiciona login com Google."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Add user authentication to a Netlify site with @netlify/identity — signup/login/logout, Google/GitHub/GitLab/Bitbucket OAuth, server-side getUser() checks, role-based access control, and Identity event functions. Use it when a task involves adding a login or signup form, gating content to members or roles, "auth middleware" or verifying users in Netlify Functions or Edge Functions, handling OAuth or email-confirmation callbacks, assigning roles at signup, or customizing Identity emails. For locking a whole site to your company or employees-only access, use netlify-access-control instead.
- 📂 [`plugins/claude-skills/skills/netlify-identity/SKILL.md`](plugins/claude-skills/skills/netlify-identity/SKILL.md)

</details>

<details>
<summary><b><code>netlify-image-cdn</code></b> — Redimensiona e converte imagens sob demanda no CDN.</summary>

> 💬 **Exemplo:** _"Serve as fotos em WebP redimensionadas."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Transforms images on demand via Netlify Image CDN's /.netlify/images endpoint with query parameters for resizing/cropping/format/quality. Use when adding image optimization or responsive images, converting formats (WebP/AVIF/PNG), generating thumbnails or blur placeholders, serving remote/third-party images through the CDN, allowlisting remote domains in netlify.toml, setting up image redirects or cache headers, building user-uploaded image pipelines, or debugging a 404 on /.netlify/images. Also covers framework image handling for Angular/Astro/Gatsby/Next.js/Nuxt.
- 📂 [`plugins/claude-skills/skills/netlify-image-cdn/SKILL.md`](plugins/claude-skills/skills/netlify-image-cdn/SKILL.md)

</details>

<details>
<summary><b><code>netlify-mcp-servers</code></b> — Cria, publica e protege servidores MCP na Netlify.</summary>

> 💬 **Exemplo:** _"Publica meu MCP na Netlify."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [netlify-skills (Netlify)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Build, deploy, and secure Model Context Protocol (MCP) servers on Netlify. Use whenever the task involves creating an MCP server, exposing an app or API to AI agents as MCP tools, letting Claude / Cursor / Claude Code call a custom remote server, or adding MCP tools to an existing Netlify site. Covers the MCP SDK + Streamable HTTP transport on a Netlify Function, authentication (single shared secret vs per-user API keys with Netlify Identity), read/write safety, file uploads, and connecting clients. Use even when the user just says "MCP", "tool server for an agent", or "let an AI use my API".
- 📂 [`plugins/claude-skills/skills/netlify-mcp-servers/SKILL.md`](plugins/claude-skills/skills/netlify-mcp-servers/SKILL.md)

</details>

<a id="navegador-e-debug-web"></a>

### 🔍 Navegador e debug web

<sub>Chrome DevTools: performance, acessibilidade, cookies, memória</sub>

<details>
<summary><b><code>a11y-debugging</code></b> — Audita acessibilidade no Chrome: HTML semântico, ARIA, foco, contraste.</summary>

> 💬 **Exemplo:** _"Audita a acessibilidade dessa página."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [chrome-devtools-mcp (Google)](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- 📝 Descrição original: Uses Chrome DevTools MCP for accessibility (a11y) debugging and auditing based on web.dev guidelines. Use when testing semantic HTML, ARIA labels, focus states, keyboard navigation, tap targets, and color contrast.
- 📂 [`plugins/claude-skills/skills/a11y-debugging/SKILL.md`](plugins/claude-skills/skills/a11y-debugging/SKILL.md)

</details>

<details>
<summary><b><code>chrome-devtools</code></b> — Depuração e automação do navegador via MCP do Chrome DevTools.</summary>

> 💬 **Exemplo:** _"Abre o site e me diz por que o botão não clica."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [chrome-devtools-mcp (Google)](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- 📝 Descrição original: Uses Chrome DevTools via MCP for efficient debugging, troubleshooting and browser automation. Use when debugging web pages, automating browser interactions, analyzing performance, or inspecting network requests. This skill does not apply to `--slim` mode (MCP configuration).
- 📂 [`plugins/claude-skills/skills/chrome-devtools/SKILL.md`](plugins/claude-skills/skills/chrome-devtools/SKILL.md)

</details>

<details>
<summary><b><code>chrome-devtools-cli</code></b> — Scripts de shell que automatizam o Chrome via CLI do DevTools.</summary>

> 💬 **Exemplo:** _"Faz um script que tira print de 10 páginas."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [chrome-devtools-mcp (Google)](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- 📝 Descrição original: Use this skill to write shell scripts or run shell commands to automate tasks in the browser or otherwise use Chrome DevTools via CLI.
- 📂 [`plugins/claude-skills/skills/chrome-devtools-cli/SKILL.md`](plugins/claude-skills/skills/chrome-devtools-cli/SKILL.md)

</details>

<details>
<summary><b><code>cookie-debugging</code></b> — Inspeciona cookies, sessão, autenticação e consentimento no Chrome.</summary>

> 💬 **Exemplo:** _"Por que o login cai depois de recarregar?"_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [chrome-devtools-mcp (Google)](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- 📝 Descrição original: Uses Chrome DevTools MCP for inspecting, debugging, and testing cookies, session state, authentication issues, and cookie consent compliance. Use when diagnosing 401/403 errors, authentication redirects, session expiration, Cookie/Set-Cookie header issues, cookie banner consent conformance, or third-party cookie/SameSite/Partitioned cookie warnings.
- 📂 [`plugins/claude-skills/skills/cookie-debugging/SKILL.md`](plugins/claude-skills/skills/cookie-debugging/SKILL.md)

</details>

<details>
<summary><b><code>debug-optimize-lcp</code></b> — Depura e melhora o Largest Contentful Paint (LCP).</summary>

> 💬 **Exemplo:** _"Meu LCP está em 4 s, melhora."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [chrome-devtools-mcp (Google)](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- 📝 Descrição original: Guides debugging and optimizing Largest Contentful Paint (LCP) using Chrome DevTools MCP tools. Use this skill whenever the user asks about LCP performance, slow page loads, Core Web Vitals optimization, or wants to understand why their page's main content takes too long to appear. Also use when the user mentions "largest contentful paint", "page load speed", "CWV", or wants to improve how fast their hero image or main content renders.
- 📂 [`plugins/claude-skills/skills/debug-optimize-lcp/SKILL.md`](plugins/claude-skills/skills/debug-optimize-lcp/SKILL.md)

</details>

<details>
<summary><b><code>memory-leak-debugging</code></b> — Diagnostica vazamento de memória em JS/Node com heap snapshots.</summary>

> 💬 **Exemplo:** _"O servidor Node estoura memória em 2 h."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [chrome-devtools-mcp (Google)](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- 📝 Descrição original: Diagnoses and resolves memory leaks in JavaScript/Node.js applications. Use when a user reports high memory usage, OOM errors, or wants to capture, compare, or inspect heap snapshots with Chrome DevTools MCP memory tools.
- 📂 [`plugins/claude-skills/skills/memory-leak-debugging/SKILL.md`](plugins/claude-skills/skills/memory-leak-debugging/SKILL.md)

</details>

<details>
<summary><b><code>troubleshooting</code></b> — Resolve problemas de conexão do MCP do Chrome DevTools.</summary>

> 💬 **Exemplo:** _"O new_page do DevTools não conecta."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [chrome-devtools-mcp (Google)](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- 📝 Descrição original: Uses Chrome DevTools MCP and documentation to troubleshoot connection and target issues. Trigger this skill when list_pages, new_page, or navigate_page fail, or when the server initialization fails.
- 📂 [`plugins/claude-skills/skills/troubleshooting/SKILL.md`](plugins/claude-skills/skills/troubleshooting/SKILL.md)

</details>

<a id="caveman-economia-de-tokens"></a>

### 🪨 Caveman (economia de tokens)

<sub>Respostas curtas, commits, review e subagents enxutos</sub>

<details>
<summary><b><code>cavecrew</code></b> — Quando delegar para os subagents caveman: investigar, editar 1-2 arquivos ou revisar diff.</summary>

> 💬 **Exemplo:** _"Acha onde a sessão é validada."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: When to delegate to `cavecrew-investigator` (locate code), `cavecrew-builder` (1-2 file edit) or `cavecrew-reviewer` (diff review) instead of working inline or using `Explore`. Their output is compressed, so main context lasts longer.
- 📂 [`plugins/claude-skills/skills/cavecrew/SKILL.md`](plugins/claude-skills/skills/cavecrew/SKILL.md)

</details>

<details>
<summary><b><code>caveman</code></b> — Voz caveman: resposta primeiro, sem enrolação, todo fato técnico mantido.</summary>

> 💬 **Como usar:** `/caveman`

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Terse caveman voice: answer first, fluff gone, every technical fact kept. Use for /caveman, "caveman mode", "talk like caveman", "be brief", "less tokens". Stays on until "stop caveman" or "normal mode".
- 📂 [`plugins/claude-skills/skills/caveman/SKILL.md`](plugins/claude-skills/skills/caveman/SKILL.md)

</details>

<details>
<summary><b><code>caveman-commit</code></b> — Mensagem de commit Conventional Commits só com a intenção.</summary>

> 💬 **Exemplo:** _"Escreve o commit dessas mudanças."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Write a Conventional Commits message compressed to intent only. Use for "write a commit", "commit message", /commit or /caveman-commit.
- 📂 [`plugins/claude-skills/skills/caveman-commit/SKILL.md`](plugins/claude-skills/skills/caveman-commit/SKILL.md)

</details>

<details>
<summary><b><code>caveman-compress</code></b> — Comprime arquivos de memória (CLAUDE.md, todo) em formato caveman, com backup.</summary>

> 💬 **Exemplo:** _"Comprime meu AGENTS.md."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Compress a memory file such as CLAUDE.md or a todo list into caveman format to save input tokens, keeping a readable backup. Sends the file's text to the configured model provider. Trigger: /caveman-compress.
- 📂 [`plugins/claude-skills/skills/caveman-compress/SKILL.md`](plugins/claude-skills/skills/caveman-compress/SKILL.md)

</details>

<details>
<summary><b><code>caveman-discover</code></b> — Acha e rotula cada fluxo de LLM do repo para o Caveman Cloud.</summary>

> 💬 **Exemplo:** _"Descobre os workflows de LLM do projeto."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Find and label every LLM workflow in the repository so Caveman Cloud groups spend by workflow instead of one bucket. Use for "discover workflows" or breaking LLM spend down by workflow.
- 📂 [`plugins/claude-skills/skills/caveman-discover/SKILL.md`](plugins/claude-skills/skills/caveman-discover/SKILL.md)

</details>

<details>
<summary><b><code>caveman-evidence-review</code></b> — Leitura das evidências do Caveman Cloud: custo, latência, erros, economia.</summary>

> 💬 **Exemplo:** _"O que o Caveman achou essa semana?"_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Read-only review of Caveman Cloud evidence: cost, Cave Score, workflows, traces, latency, errors, routing, savings. Use when asked what Caveman found or where LLM spend goes.
- 📂 [`plugins/claude-skills/skills/caveman-evidence-review/SKILL.md`](plugins/claude-skills/skills/caveman-evidence-review/SKILL.md)

</details>

<details>
<summary><b><code>caveman-explore</code></b> — Explorador read-only para se orientar num repo desconhecido.</summary>

> 💬 **Exemplo:** _"Me orienta nesse repositório."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Read-only repository explorer for cold-start orientation, broad cross-file localization, or when a direct search failed. Skip it when the exact file or symbol is already named. Returns path:line citations only; its reads stay out of main context.
- 📂 [`plugins/claude-skills/skills/caveman-explore/SKILL.md`](plugins/claude-skills/skills/caveman-explore/SKILL.md)

</details>

<details>
<summary><b><code>caveman-help</code></b> — Cartão de referência dos modos e comandos caveman.</summary>

> 💬 **Como usar:** `/caveman-help`

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Quick-reference card for the three caveman skills and their commands. Trigger: /caveman-help or "caveman help".
- 📂 [`plugins/claude-skills/skills/caveman-help/SKILL.md`](plugins/claude-skills/skills/caveman-help/SKILL.md)

</details>

<details>
<summary><b><code>caveman-init</code></b> — Instala a regra caveman sempre ligada no repo para todos os agentes.</summary>

> 💬 **Exemplo:** _"Deixa o caveman sempre ligado neste repo."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Drop the always-on caveman activation rule into the current repo for every IDE agent
- 📂 [`plugins/claude-skills/skills/caveman-init/SKILL.md`](plugins/claude-skills/skills/caveman-init/SKILL.md)

</details>

<details>
<summary><b><code>caveman-learn</code></b> — Age sobre um relatório de gasto de tokens, aplicando correções com consentimento.</summary>

> 💬 **Exemplo:** _"Aplica o relatório do caveman-learn."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Act on a Caveman learn report - review the ranked token sinks, apply cost-lowering fixes with per-edit consent, and report what those fixes returned. Use when asked to lower an agent's token cost, what caveman has saved, to trim a heavy CLAUDE.md, or to offload re-pasted context into cavemem.
- 📂 [`plugins/claude-skills/skills/caveman-learn/SKILL.md`](plugins/claude-skills/skills/caveman-learn/SKILL.md)

</details>

<details>
<summary><b><code>caveman-manage</code></b> — Ciclo de vida de experimentos do Caveman Cloud, bloqueando execução insegura.</summary>

> 💬 **Exemplo:** _"Promove o experimento de roteamento."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Inspect Caveman Cloud's experiment lifecycle and block unsafe execution. Use when asked to start, approve, cancel, promote or roll back a Caveman experiment.
- 📂 [`plugins/claude-skills/skills/caveman-manage/SKILL.md`](plugins/claude-skills/skills/caveman-manage/SKILL.md)

</details>

<details>
<summary><b><code>caveman-optimize</code></b> — Transforma uma observação de otimização em candidato com baseline pareado.</summary>

> 💬 **Exemplo:** _"Avalia essa otimização do Caveman."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Turn a Caveman optimization observation into an operator-chosen candidate with a paired baseline evaluation. Use when asked to inspect or evaluate a Caveman optimization report. Needs explicit approval.
- 📂 [`plugins/claude-skills/skills/caveman-optimize/SKILL.md`](plugins/claude-skills/skills/caveman-optimize/SKILL.md)

</details>

<details>
<summary><b><code>caveman-review</code></b> — Code review comprimido: uma linha por achado, com local, problema e correção.</summary>

> 💬 **Exemplo:** _"Revisa esse diff."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Compressed code review - one line per finding with location, problem and fix. Use for /caveman-review, "review this PR", or "review the diff".
- 📂 [`plugins/claude-skills/skills/caveman-review/SKILL.md`](plugins/claude-skills/skills/caveman-review/SKILL.md)

</details>

<details>
<summary><b><code>caveman-setup</code></b> — Passa as chamadas de LLM do repo pelo gateway do Caveman Cloud para medir.</summary>

> 💬 **Exemplo:** _"Configura o caveman neste app."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Wire a repository through the Caveman Cloud gateway so every LLM request is measured, with no behavior change. Use for "set up caveman" or adding LLM spend observability.
- 📂 [`plugins/claude-skills/skills/caveman-setup/SKILL.md`](plugins/claude-skills/skills/caveman-setup/SKILL.md)

</details>

<details>
<summary><b><code>caveman-stats</code></b> — Mostra uso de tokens e atribuição de modo da sessão.</summary>

> 💬 **Como usar:** `/caveman-stats`

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Show recorded output and cache-read token usage and mode attribution for the current Claude Code session, or locate the host's native usage report. Trigger: /caveman-stats.
- 📂 [`plugins/claude-skills/skills/caveman-stats/SKILL.md`](plugins/claude-skills/skills/caveman-stats/SKILL.md)

</details>

<details>
<summary><b><code>investigate-first</code></b> — Diagnostica falhas ambíguas com evidência antes de editar.</summary>

> 💬 **Exemplo:** _"Às vezes a API demora 10 s, investiga."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Diagnose ambiguous failures before editing. Use for unknown causes, intermittent behavior, performance regressions, or investigations needing evidence-ranked hypotheses.
- 📂 [`plugins/claude-skills/skills/investigate-first/SKILL.md`](plugins/claude-skills/skills/investigate-first/SKILL.md)

</details>

<details>
<summary><b><code>lean-build</code></b> — Constrói features com risco de exagero: reuso do repo e escopo rígido.</summary>

> 💬 **Exemplo:** _"Adiciona exportação CSV sem inventar moda."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Build feature work with high overbuilding risk. Use for new behavior, product slices, or integrations where repository reuse, strict scope, and an explicit stop condition matter.
- 📂 [`plugins/claude-skills/skills/lean-build/SKILL.md`](plugins/claude-skills/skills/lean-build/SKILL.md)

</details>

<details>
<summary><b><code>megacave</code></b> — Caveman em chinês clássico: o mínimo de caracteres.</summary>

> 💬 **Como usar:** `/megacave`

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Caveman in Classical Chinese: 文言文 register, far fewer characters, technical terms verbatim. Invoke only with /megacave or /caveman wenyan. Stays on until "stop caveman" or "normal mode".
- 📂 [`plugins/claude-skills/skills/megacave/SKILL.md`](plugins/claude-skills/skills/megacave/SKILL.md)

</details>

<details>
<summary><b><code>migration</code></b> — Migrações reversíveis e compatíveis: schema, dados, API, dependências.</summary>

> 💬 **Exemplo:** _"Migra o banco para o novo schema com rollback."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Implement reversible compatibility-safe transitions. Use for schema, data, API, protocol, configuration, or dependency migrations requiring rollback and preservation proof.
- 📂 [`plugins/claude-skills/skills/migration/SKILL.md`](plugins/claude-skills/skills/migration/SKILL.md)

</details>

<details>
<summary><b><code>safe-refactor</code></b> — Reestrutura código preservando o comportamento, com verificação antes e depois.</summary>

> 💬 **Exemplo:** _"Extrai esse serviço sem mudar nada."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Restructure code while preserving behavior. Use for extraction, consolidation, ownership moves, or cleanup where verification must bracket structural edits.
- 📂 [`plugins/claude-skills/skills/safe-refactor/SKILL.md`](plugins/claude-skills/skills/safe-refactor/SKILL.md)

</details>

<details>
<summary><b><code>surgical-patch</code></b> — Corrige bugs na camada mais estreita possível, com prova de regressão.</summary>

> 💬 **Exemplo:** _"Corrige esse bug sem mexer no resto."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Fix bugs and small behavior changes at the narrowest responsible layer. Use when regression proof, preserved surrounding behavior, and task-relevant tests matter.
- 📂 [`plugins/claude-skills/skills/surgical-patch/SKILL.md`](plugins/claude-skills/skills/surgical-patch/SKILL.md)

</details>

<details>
<summary><b><code>ultracave</code></b> — Caveman no máximo: fragmentos, cada fato uma vez.</summary>

> 💬 **Como usar:** `/ultracave`

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Caveman at maximum compression: fragments, one word when one word is enough, each fact once. Invoke only with /ultracave or /caveman ultra. Stays on until "stop caveman" or "normal mode".
- 📂 [`plugins/claude-skills/skills/ultracave/SKILL.md`](plugins/claude-skills/skills/ultracave/SKILL.md)

</details>

<details>
<summary><b><code>verify-and-stop</code></b> — Prova que o trabalho atende aos critérios sem aumentar o escopo.</summary>

> 💬 **Exemplo:** _"Só verifica se a feature está pronta."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [caveman (Julius Brussee)](https://github.com/JuliusBrussee/caveman)
- 📝 Descrição original: Prove existing work meets acceptance conditions without expanding scope. Use for validation-only tasks, completion checks, focused gate runs, and last-mile proof.
- 📂 [`plugins/claude-skills/skills/verify-and-stop/SKILL.md`](plugins/claude-skills/skills/verify-and-stop/SKILL.md)

</details>

<a id="codigo-e-arquitetura"></a>

### 🛠️ Código e arquitetura

<sub>Auditoria de codebase, React, MCP, refatoração segura</sub>

<details>
<summary><b><code>agent-sdk-new-app</code></b> — Cria e configura um app novo com o Claude Agent SDK.</summary>

> 💬 **Exemplo:** _"Cria um app de agente em TypeScript com o SDK."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [agent-sdk-dev (Anthropic)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Create and setup a new Claude Agent SDK application
- 📂 [`plugins/claude-skills/skills/agent-sdk-new-app/SKILL.md`](plugins/claude-skills/skills/agent-sdk-new-app/SKILL.md)

</details>

<details>
<summary><b><code>banca-selo-auditoria</code></b> — Banca avaliadora universal de auditoria (selo só com notas 8+): segurança OWASP/sharp edges, supply chain (lockfiles/pinagem/scripts), arquitetura (ciclos/hotspots/duplicação), CI/Docker e verificação anti-falso-positivo (fp-check). Zero dependências.</summary>

> 💬 **Exemplo:** _"Audita este repositório inteiro na banca-selo."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [autoral (mbello1998)](https://github.com/mbello1998)
- 📝 Descrição original: Banca-selo de auditoria universal (irmã da banca-selo-design e banca-selo-backend) — audita qualquer repositório ou linguagem (Node/TS, Python, Go, Rust, Java, C#, PHP, Ruby, Swift, Docker/CI/IaC, monorepos) combinando checagens automáticas (segredos, sharp edges, supply chain, arquitetura/ciclos/duplicação, higiene de repo e infra), verificação anti-falso-positivo (source-to-sink) e rubrica 4/6/8/10 com avaliador independente; só dá o selo de entrega quando todas as notas chegam a 8+. Zero dependências, só Node 18+. Use quando o usuário pedir "audita o projeto", "auditoria completa", "auditor
- 📂 [`plugins/claude-skills/skills/banca-selo-auditoria/SKILL.md`](plugins/claude-skills/skills/banca-selo-auditoria/SKILL.md)

</details>

<details>
<summary><b><code>banca-selo-backend</code></b> — Banca avaliadora de backend (selo só com notas 8+): testes, tipos, lint, audit e segredos no diff limitam a nota; antes/depois das rotas acusa quebra de contrato; rubrica 4/6/8/10 e avaliador separado. Sem dependências.</summary>

> 💬 **Exemplo:** _"Passa esse endpoint na banca-selo."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [autoral (mbello1998)](https://github.com/mbello1998)
- 📝 Descrição original: Banca-selo de backend (antigo contrato-de-backend) — banca avaliadora que só dá o selo de entrega quando todas as notas chegam a 8+, para código de backend — API, serviço, worker, script, CLI, migração — sem quebrar o que funciona. Checagens automáticas em paralelo (testes, tipos, lint, audit de dependências, segredos, credenciais e sobras de debug no diff) limitam as notas; bench mede e pontua desempenho (latência, carga, vazão) e conectividade/recursos (erros, keep-alive, compressão, CPU, memória, handles) e a saída no console (ruído, stack trace, segredo no log, data/hora e nível) do servid
- 📂 [`plugins/claude-skills/skills/banca-selo-backend/SKILL.md`](plugins/claude-skills/skills/banca-selo-backend/SKILL.md)

</details>

<details>
<summary><b><code>build-mcp-app</code></b> — Adiciona UI interativa (widgets) a um servidor MCP.</summary>

> 💬 **Exemplo:** _"Coloca um widget de gráfico no meu MCP."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [mcp-server-dev (Anthropic)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: This skill should be used when the user wants to build an "MCP app", add "interactive UI" or "widgets" to an MCP server, "render components in chat", build "MCP UI resources", make a tool that shows a "form", "picker", "dashboard" or "confirmation dialog" inline in the conversation, or mentions "apps SDK" in the context of MCP. Use AFTER the build-mcp-server skill has settled the deployment model, or when the user already knows they want UI widgets.
- 📂 [`plugins/claude-skills/skills/build-mcp-app/SKILL.md`](plugins/claude-skills/skills/build-mcp-app/SKILL.md)

</details>

<details>
<summary><b><code>build-mcp-server</code></b> — Cria um servidor MCP que expõe uma API como ferramentas.</summary>

> 💬 **Exemplo:** _"Cria um MCP para a API do meu CRM."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [mcp-server-dev (Anthropic)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: This skill should be used when the user asks to "build an MCP server", "create an MCP", "make an MCP integration", "wrap an API for Claude", "expose tools to Claude", "make an MCP app", or discusses building something with the Model Context Protocol. It is the entry point for MCP server development — it interrogates the user about their use case, determines the right deployment model (remote HTTP, MCPB, local stdio), picks a tool-design pattern, and hands off to specialized skills.
- 📂 [`plugins/claude-skills/skills/build-mcp-server/SKILL.md`](plugins/claude-skills/skills/build-mcp-server/SKILL.md)

</details>

<details>
<summary><b><code>build-mcpb</code></b> — Empacota um servidor MCP local em bundle MCPB para distribuir.</summary>

> 💬 **Exemplo:** _"Empacota meu MCP local para instalar fácil."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [mcp-server-dev (Anthropic)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: This skill should be used when the user wants to "package an MCP server", "bundle an MCP", "make an MCPB", "ship a local MCP server", "distribute a local MCP", discusses ".mcpb files", mentions bundling a Node or Python runtime with their MCP server, or needs an MCP server that interacts with the local filesystem, desktop apps, or OS and must be installable without the user having Node/Python set up.
- 📂 [`plugins/claude-skills/skills/build-mcpb/SKILL.md`](plugins/claude-skills/skills/build-mcpb/SKILL.md)

</details>

<details>
<summary><b><code>cartographer</code></b> — Mapeia e audita codebases grandes por segmento, com revisores especialistas.</summary>

> 💬 **Exemplo:** _"Mapeia e audita esse monorepo."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: cartographer plugin (Roei Michael)
- 📝 Descrição original: Map, audit, and review large multi-segment codebases (hundreds of files, multiple integrations like Supabase, Telegram, Vercel, AI APIs, file systems, queues, etc.) by building a dependency graph, detecting functional segments, then dispatching review subagents in controlled waves. Use this skill whenever the user wants to "map out", "audit", "review", "find duplication in", "enforce style across", "understand the structure of", or "analyze a large codebase" — especially when they mention many endpoints, multiple third-party integrations, or cross-cutting consistency concerns. Use even when th
- 📂 [`plugins/claude-skills/skills/cartographer/SKILL.md`](plugins/claude-skills/skills/cartographer/SKILL.md)

</details>

<details>
<summary><b><code>cartographer-audit</code></b> — Auditoria completa: grafo, segmentos, revisão, síntese e correção opcional.</summary>

> 💬 **Exemplo:** _"Roda a auditoria completa do projeto."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: cartographer plugin (Roei Michael)
- 📝 Descrição original: Audit a codebase end-to-end — graph build, segment, review, synthesize, optionally fix.
- 📂 [`plugins/claude-skills/skills/cartographer-audit/SKILL.md`](plugins/claude-skills/skills/cartographer-audit/SKILL.md)

</details>

<details>
<summary><b><code>cartographer-map</code></b> — Só o grafo de dependências e diagramas Mermaid, sem custo de revisão.</summary>

> 💬 **Exemplo:** _"Gera o mapa de dependências do repo."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: cartographer plugin (Roei Michael)
- 📝 Descrição original: Build the dependency + call graph + Mermaid diagrams only — no review subagents, no cost.
- 📂 [`plugins/claude-skills/skills/cartographer-map/SKILL.md`](plugins/claude-skills/skills/cartographer-map/SKILL.md)

</details>

<details>
<summary><b><code>omniout</code></b> — Retries, timeouts, rate limit e fallback para apps que chamam LLM.</summary>

> 💬 **Exemplo:** _"Meu app cai quando a API da OpenAI falha."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: omniout
- 📝 Descrição original: Use when building or fixing an app that calls LLM APIs and needs retries, timeouts, rate-limit handling or fallback to another model or provider.
- 📂 [`plugins/claude-skills/skills/omniout/SKILL.md`](plugins/claude-skills/skills/omniout/SKILL.md)

</details>

<details>
<summary><b><code>omniout-add-fallback</code></b> — Adiciona retries, timeout e fallback de modelo nas chamadas de LLM.</summary>

> 💬 **Exemplo:** _"Adiciona fallback para o Gemini."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: omniout
- 📝 Descrição original: Add retries, timeouts and model fallback to this app's LLM calls (command from the omniout plugin)
- 📂 [`plugins/claude-skills/skills/omniout-add-fallback/SKILL.md`](plugins/claude-skills/skills/omniout-add-fallback/SKILL.md)

</details>

<details>
<summary><b><code>vercel-composition-patterns</code></b> — Padrões de composição React que escalam, sem explosão de props booleanas.</summary>

> 💬 **Exemplo:** _"Refatora esse componente cheio de props."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT (frontmatter) · 🔗 Origem: [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)
- 📝 Descrição original: React composition patterns that scale. Use when refactoring components with boolean prop proliferation, building flexible component libraries, or designing reusable APIs. Triggers on tasks involving compound components, render props, context providers, or component architecture. Includes React 19 API changes.
- 📂 [`plugins/claude-skills/skills/vercel-composition-patterns/SKILL.md`](plugins/claude-skills/skills/vercel-composition-patterns/SKILL.md)

</details>

<details>
<summary><b><code>vercel-react-best-practices</code></b> — Performance em React/Next segundo a Vercel.</summary>

> 💬 **Exemplo:** _"Revisa a performance dessa página Next."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT (frontmatter) · 🔗 Origem: [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)
- 📝 Descrição original: React and Next.js performance optimization guidelines from Vercel Engineering. This skill should be used when writing, reviewing, or refactoring React/Next.js code to ensure optimal performance patterns. Triggers on tasks involving React components, Next.js pages, data fetching, bundle optimization, or performance improvements.
- 📂 [`plugins/claude-skills/skills/vercel-react-best-practices/SKILL.md`](plugins/claude-skills/skills/vercel-react-best-practices/SKILL.md)

</details>

<details>
<summary><b><code>webapp-testing</code></b> — Testa apps web locais com Playwright: prints, logs, fluxos.</summary>

> 💬 **Exemplo:** _"Testa o fluxo de checkout local."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [anthropics/skills](https://github.com/anthropics/skills)
- 📝 Descrição original: Toolkit for interacting with and testing local web applications using Playwright. Supports verifying frontend functionality, debugging UI behavior, capturing browser screenshots, and viewing browser logs.
- 📂 [`plugins/claude-skills/skills/webapp-testing/SKILL.md`](plugins/claude-skills/skills/webapp-testing/SKILL.md)

</details>

<details>
<summary><b><code>write-swift</code></b> — Swift moderno: value types, Swift 6, concorrência segura.</summary>

> 💬 **Exemplo:** _"Escreve esse model em Swift 6."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [emilkowalski/skills](https://github.com/emilkowalski/skills)
- 📝 Descrição original: How to write modern Swift well — modeling with value types, Swift 6 data-race safety and approachable concurrency (@concurrent, main-actor-by-default, actors, task groups), protocols and generics (some vs any), API design, performance and ARC, Swift Testing, macros, and the modern language features agents don't know about yet. Use when writing, reviewing, or migrating Swift, or when a concurrency error, a hang, a data race, a retain cycle, or a performance problem needs fixing.
- 📂 [`plugins/claude-skills/skills/write-swift/SKILL.md`](plugins/claude-skills/skills/write-swift/SKILL.md)

</details>

<a id="documentos-e-dados"></a>

### 📄 Documentos e dados

<sub>Word, PDF, PowerPoint, Excel e arquivos grandes</sub>

<details>
<summary><b><code>docx</code></b> — Cria, lê e edita documentos Word (.docx).</summary>

> 💬 **Exemplo:** _"Gera um contrato em .docx com esses dados."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [anthropics/skills](https://github.com/anthropics/skills)
- 📝 Descrição original: Use this skill whenever the user wants to create, read, edit, or manipulate Word documents (.docx) or Word templates (.dotx). Triggers include: any mention of Microsoft Word Documents, such as 'Word doc', 'word document', '.docx', '.dotx', 'microsoft doc'. Also use when extracting or reorganizing content from .docx or .dotx files, inserting or replacing images in documents, find-and-replace in Word files, working with tracked changes or comments, or converting content into a polished Word document. If the user asks for a deliverable as a Word or .docx file (to download, email or print), use th
- 📂 [`plugins/claude-skills/skills/docx/SKILL.md`](plugins/claude-skills/skills/docx/SKILL.md)

</details>

<details>
<summary><b><code>headroom</code></b> — Trabalha com arquivos grandes demais para ler inteiros: logs, JSON, specs longas.</summary>

> 💬 **Exemplo:** _"Analisa esse log de 200 MB."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: headroom
- 📝 Descrição original: Use when the user wants Claude to work with a document, log or data file too large to read whole, such as long specs, big logs or large JSON or CSV files.
- 📂 [`plugins/claude-skills/skills/headroom/SKILL.md`](plugins/claude-skills/skills/headroom/SKILL.md)

</details>

<details>
<summary><b><code>headroom-peek</code></b> — Gera um sumário do arquivo grande para ler só as partes necessárias.</summary>

> 💬 **Exemplo:** _"Faz um peek nesse CSV gigante."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: headroom
- 📝 Descrição original: Outline a large file so Claude can read only the parts it needs (command from the headroom plugin)
- 📂 [`plugins/claude-skills/skills/headroom-peek/SKILL.md`](plugins/claude-skills/skills/headroom-peek/SKILL.md)

</details>

<details>
<summary><b><code>pdf</code></b> — Lê, extrai, junta, divide, preenche e gera PDFs.</summary>

> 💬 **Exemplo:** _"Extrai as tabelas desse PDF."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [anthropics/skills](https://github.com/anthropics/skills)
- 📝 Descrição original: Use this skill whenever the user wants to do anything with PDF files. This includes reading or extracting text/tables from PDFs, combining or merging multiple PDFs into one, splitting PDFs apart, rotating pages, adding watermarks, creating new PDFs, filling PDF forms, encrypting/decrypting PDFs, extracting images, and OCR on scanned PDFs to make them searchable. If the user mentions a .pdf file or asks to produce one, use this skill.
- 📂 [`plugins/claude-skills/skills/pdf/SKILL.md`](plugins/claude-skills/skills/pdf/SKILL.md)

</details>

<details>
<summary><b><code>pptx</code></b> — Cria e edita apresentações PowerPoint.</summary>

> 💬 **Exemplo:** _"Monta um deck de 10 slides do projeto."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [anthropics/skills](https://github.com/anthropics/skills)
- 📝 Descrição original: Use this skill any time a .pptx or .potx file is involved in any way — as input, output, or both. This includes: creating slide decks, pitch decks, or presentations as PowerPoint (.pptx) files; reading, parsing, or extracting text from any .pptx or .potx file (even if the extracted content will be used elsewhere, like in an email, summary, or creating a different type of slide deck); editing, modifying, or updating existing presentations; combining or splitting slide files; working with templates (.potx), layouts, speaker notes, or comments. Trigger whenever the user asks for a PowerPoint or .
- 📂 [`plugins/claude-skills/skills/pptx/SKILL.md`](plugins/claude-skills/skills/pptx/SKILL.md)

</details>

<details>
<summary><b><code>xlsx</code></b> — Abre, edita, cria e corrige planilhas Excel.</summary>

> 💬 **Exemplo:** _"Cria uma planilha de orçamento com fórmulas."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [anthropics/skills](https://github.com/anthropics/skills)
- 📝 Descrição original: Use this skill any time a spreadsheet file is the primary input or output. This means any task where the user wants to: open, read, edit, or fix an existing .xlsx, .xlsm, .xltx, .csv, or .tsv file (e.g., adding columns, computing formulas, formatting, charting, cleaning messy data); create a new spreadsheet from scratch or from other data sources; or convert between tabular file formats. Trigger especially when the user references a spreadsheet file by name or path — even casually (like \"the xlsx in my downloads\") — and wants something done to it or produced from it. Also trigger for cleanin
- 📂 [`plugins/claude-skills/skills/xlsx/SKILL.md`](plugins/claude-skills/skills/xlsx/SKILL.md)

</details>

<a id="skills-memoria-e-pesquisa"></a>

### 🧩 Skills, memória e pesquisa

<sub>Criar skills, guardar preferências, pesquisar na web</sub>

<details>
<summary><b><code>agent-reach</code></b> — Lê conteúdo de várias plataformas: YouTube, Reddit, X, GitHub, LinkedIn.</summary>

> 💬 **Exemplo:** _"Pega a transcrição desse vídeo do YouTube."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)
- 📝 Descrição original: >
- 📂 [`plugins/claude-skills/skills/agent-reach/SKILL.md`](plugins/claude-skills/skills/agent-reach/SKILL.md)

</details>

<details>
<summary><b><code>claude-automation-recommender</code></b> — Analisa o código e recomenda automações: hooks, subagents, skills, MCP.</summary>

> 💬 **Exemplo:** _"Que automações valem a pena neste projeto?"_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [claude-code-setup (Anthropic)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Analyze a codebase and recommend Claude Code automations (hooks, subagents, skills, plugins, MCP servers). Use when user asks for automation recommendations, wants to optimize their Claude Code setup, mentions improving Claude Code workflows, asks how to first set up Claude Code for a project, or wants to know what Claude Code features they should use.
- 📂 [`plugins/claude-skills/skills/claude-automation-recommender/SKILL.md`](plugins/claude-skills/skills/claude-automation-recommender/SKILL.md)

</details>

<details>
<summary><b><code>exa-agent</code></b> — Pesquisa web em várias etapas com o Exa Agent: listas, enriquecimento, saída estruturada.</summary>

> 💬 **Exemplo:** _"Monta uma lista de 30 imobiliárias do RS com site."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [exa (Exa Labs)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Use Exa Agent for multi-step web research, list-building, enrichment, structured output, run continuation, and coverage validation. Exa Agent can access additional data providers: fiber, financial_datasets, similarweb, baselayer, affiliate, particle, and jinko.
- 📂 [`plugins/claude-skills/skills/exa-agent/SKILL.md`](plugins/claude-skills/skills/exa-agent/SKILL.md)

</details>

<details>
<summary><b><code>find-skills</code></b> — Procura e instala skills novas quando você pergunta "tem skill para isso?".</summary>

> 💬 **Exemplo:** _"Tem alguma skill para gerar changelog?"_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [vercel-labs/skills](https://github.com/vercel-labs/skills)
- 📝 Descrição original: Helps users discover and install agent skills when they ask questions like "how do I do X", "find a skill for X", "is there a skill that can...", or express interest in extending capabilities. This skill should be used when the user is looking for functionality that might exist as an installable skill.
- 📂 [`plugins/claude-skills/skills/find-skills/SKILL.md`](plugins/claude-skills/skills/find-skills/SKILL.md)

</details>

<details>
<summary><b><code>search</code></b> — Pesquisa profunda com Exa: leads, revisão de literatura, concorrência.</summary>

> 💬 **Exemplo:** _"Pesquisa os concorrentes da minha agência."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [exa (Exa Labs)](https://github.com/anthropics/claude-plugins-official)
- 📝 Descrição original: Deep research powered by Exa. Use for lead generation, literature reviews, deep dives, competitive analysis, or any query where one search falls short, including phrases like 'research this', 'find everything about', 'find me all', or 'deep dive on'.
- 📂 [`plugins/claude-skills/skills/search/SKILL.md`](plugins/claude-skills/skills/search/SKILL.md)

</details>

<details>
<summary><b><code>skill-creator</code></b> — Cria, melhora e mede o desempenho de skills.</summary>

> 💬 **Exemplo:** _"Melhora a descrição da minha skill."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [anthropics/skills](https://github.com/anthropics/skills)
- 📝 Descrição original: Create new skills, modify and improve existing skills, and measure skill performance. Use when users want to create a skill from scratch, edit, or optimize an existing skill, run evals to test a skill, benchmark skill performance with variance analysis, or optimize a skill's description for better triggering accuracy.
- 📂 [`plugins/claude-skills/skills/skill-creator/SKILL.md`](plugins/claude-skills/skills/skill-creator/SKILL.md)

</details>

<details>
<summary><b><code>structured-memory</code></b> — Configura memória estruturada entre sessões no projeto.</summary>

> 💬 **Exemplo:** _"Configura memória neste projeto."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: claude-memory plugin
- 📝 Descrição original: This skill should be used when the user asks to "set up memory", "configure memory", "add memory to my project", "remember things across sessions", or mentions wanting Claude to recall past decisions, preferences, or context between conversations. Also activates when the user asks about memory types, what to remember, or how the memory system works.
- 📂 [`plugins/claude-skills/skills/structured-memory/SKILL.md`](plugins/claude-skills/skills/structured-memory/SKILL.md)

</details>

<details>
<summary><b><code>task-observer</code></b> — Quando você corrige o agente, grava a preferência para as próximas sessões.</summary>

> 💬 **Exemplo:** _"A partir de agora, sempre use pnpm."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: task-observer
- 📝 Descrição original: Use when the user corrects how Claude works or states a lasting preference (style, tools, conventions), to record it so later sessions follow it.
- 📂 [`plugins/claude-skills/skills/task-observer/SKILL.md`](plugins/claude-skills/skills/task-observer/SKILL.md)

</details>

<details>
<summary><b><code>task-observer-learn</code></b> — Salva uma preferência de trabalho nos arquivos de instrução.</summary>

> 💬 **Exemplo:** _"Aprende: commits sempre em português."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: task-observer
- 📝 Descrição original: Save a working preference to CLAUDE.md so future sessions follow it (command from the task-observer plugin)
- 📂 [`plugins/claude-skills/skills/task-observer-learn/SKILL.md`](plugins/claude-skills/skills/task-observer-learn/SKILL.md)

</details>

<details>
<summary><b><code>task-observer-preferences</code></b> — Mostra e organiza as preferências salvas.</summary>

> 💬 **Exemplo:** _"Mostra minhas preferências salvas."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: task-observer
- 📝 Descrição original: Show and tidy the working preferences saved in CLAUDE.md (command from the task-observer plugin)
- 📂 [`plugins/claude-skills/skills/task-observer-preferences/SKILL.md`](plugins/claude-skills/skills/task-observer-preferences/SKILL.md)

</details>

<details>
<summary><b><code>writing-skills</code></b> — Cria e testa skills novas com o mesmo método do TDD.</summary>

> 💬 **Exemplo:** _"Cria uma skill para o meu fluxo de deploy."_

- 📦 Plugin: `superpowers` · 📜 Licença: MIT · 🔗 Origem: [obra/superpowers](https://github.com/obra/superpowers)
- 📝 Descrição original: Use when creating new skills, editing existing skills, or verifying skills work before deployment
- 📂 [`plugins/superpowers/skills/writing-skills/SKILL.md`](plugins/superpowers/skills/writing-skills/SKILL.md)

</details>

<a id="audio-e-video"></a>

### 🎧 Áudio e vídeo

<sub>Corte, transcrição, legendas e tratamento de áudio</sub>

<details>
<summary><b><code>audio-editing</code></b> — Pós-produção de áudio: normalização, compressão, EQ e redução de ruído.</summary>

> 💬 **Exemplo:** _"Limpa o áudio desse podcast."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [guia-matthieu/clawfu-skills](https://github.com/guia-matthieu/clawfu-skills)
- 📝 Descrição original: Master the essential audio post-production techniques—normalization, compression, EQ, and noise reduction—using the correct processing order to achieve professional-quality audio. Use when: Editing podcast episodes or video soundtracks; Cleaning up recorded voiceovers; Improving audio quality for marketing content; Preparing audio files for distribution; Troubleshooting common audio issues
- 📂 [`plugins/claude-skills/skills/audio-editing/SKILL.md`](plugins/claude-skills/skills/audio-editing/SKILL.md)

</details>

<details>
<summary><b><code>auto-editor</code></b> — Corta silêncio e partes paradas de vídeo/áudio com auto-editor.</summary>

> 💬 **Exemplo:** _"Tira os silêncios dessa gravação."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Unlicense · 🔗 Origem: [WyattBlue/auto-editor](https://github.com/WyattBlue/auto-editor)
- 📝 Descrição original: Record a microphone or edit video/audio with the auto-editor CLI — cut out dead space (silence, motionlessness, black frames), set the pace, make manual cuts, and render the result. Use when someone wants to capture and trim a microphone, remove silence, shorten a recording, speed through quiet parts, or otherwise edit media with auto-editor.
- 📂 [`plugins/claude-skills/skills/auto-editor/SKILL.md`](plugins/claude-skills/skills/auto-editor/SKILL.md)

</details>

<details>
<summary><b><code>auto-editor-transcribe</code></b> — Transcreve e corta vídeo pelo que é falado.</summary>

> 💬 **Exemplo:** _"Gera a legenda e corta onde falo "corta"."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Unlicense · 🔗 Origem: [WyattBlue/auto-editor](https://github.com/WyattBlue/auto-editor)
- 📝 Descrição original: Transcribe a media file or live microphone to text or subtitles with auto-editor's whisper subcommand, then edit by spoken content — cut to keep (or drop) sections whose subtitles match a word or regex. Use when someone wants a transcript, captions, live speech transcription, or to cut a video based on what is said rather than on loudness.
- 📂 [`plugins/claude-skills/skills/auto-editor-transcribe/SKILL.md`](plugins/claude-skills/skills/auto-editor-transcribe/SKILL.md)

</details>

<details>
<summary><b><code>captions-overlay</code></b> — Legendas como camada por cima do vídeo no HyperFrames.</summary>

> 💬 **Exemplo:** _"Coloca legenda no vídeo de lançamento."_

- 📦 Plugin: `claude-skills` · 📜 Licença: Apache-2.0 · 🔗 Origem: [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- 📝 Descrição original: Overlay doctrine for captions in HyperFrames videos — the caption MODEL (drop / rail / embed) and the rule that captions are an OVERLAY composited on top of the film, never a reserved bottom band you shift content up to avoid. Load when adding captions/subtitles to a talking-head or launch video, when deciding whether a phrase should be dropped, ride the verbatim rail, or be promoted to a scarce embedded climax, when laying out a composition that will carry captions (do NOT reserve a keep-out band), or when centering a composition on the true frame center under captions. Applies ON TOP of the 
- 📂 [`plugins/claude-skills/skills/captions-overlay/SKILL.md`](plugins/claude-skills/skills/captions-overlay/SKILL.md)

</details>

<details>
<summary><b><code>media-use</code></b> — Consegue ou cria qualquer mídia para o vídeo: música, efeitos, imagens, ícones, locução, avatar, recortes, color grade.</summary>

> 💬 **Exemplo:** _"Arruma uma trilha e uma locução para esse vídeo."_

- 📦 Plugin: `motion-studio` · 📜 Licença: Apache-2.0 · 🔗 Origem: [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- 📝 Descrição original: Get or make any media for a HyperFrames video - music, sound effects, images, icons, logos, voiceover, avatar and generated video, transcripts, cutouts, colour grades and looks - with HeyGen or free local tools, and mix placed audio. Also for footage that looks dark, flat or dull, or should be stylized or hidden.
- 📂 [`plugins/motion-studio/skills/media-use/SKILL.md`](plugins/motion-studio/skills/media-use/SKILL.md)

</details>

<details>
<summary><b><code>video-motion-graphics</code></b> — Motion graphics: títulos, explainers, composições estilo After Effects.</summary>

> 💬 **Exemplo:** _"Faz a abertura animada do vídeo."_

- 📦 Plugin: `claude-skills` · 📜 Licença: MIT · 🔗 Origem: [dylantarre/animation-principles](https://github.com/dylantarre/animation-principles)
- 📝 Descrição original: Use when creating After Effects compositions, Premiere Pro motion, video titles, explainer videos, or broadcast motion graphics.
- 📂 [`plugins/claude-skills/skills/video-motion-graphics/SKILL.md`](plugins/claude-skills/skills/video-motion-graphics/SKILL.md)

</details>

<a id="skills-extras"></a>

## 📥 Skills extras (instaladas da fonte oficial)

Estas skills eu também uso, mas o repositório de origem **não tem licença**, então não posso redistribuir os arquivos. Os scripts abaixo instalam cada uma direto do autor, no Antigravity (`~/.gemini/config/skills/`):

```powershell
# Windows
powershell -ExecutionPolicy Bypass -File install-extras.ps1
```
```bash
# macOS / Linux
bash install-extras.sh
```

| Skills | Fonte | Comando |
| --- | --- | --- |
| 14 `remotion-*` (create, captions, render, studio, maps, saas...) | [remotion-dev/skills](https://github.com/remotion-dev/skills) | `npx skills add remotion-dev/skills --skill '*' -a antigravity -g -y --copy` |
| `better-portuguese` | [rafaelquintanilha/skills](https://github.com/rafaelquintanilha/skills) | `npx skills add rafaelquintanilha/skills --skill better-portuguese -a antigravity -g -y --copy` |
| `video-trimming` | [eachlabs/skills](https://github.com/eachlabs/skills) | `npx skills add eachlabs/skills --skill video-trimming -a antigravity -g -y --copy` |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a antigravity -g -y --copy` |
| `plan-screen`, `to-wireframe`, `to-img`, `img-to-html`, `openrouter-img` | [rtadewald/skills](https://github.com/rtadewald/skills) | `npx skills add rtadewald/skills --skill plan-screen to-wireframe to-img img-to-html openrouter-img -a antigravity -g -y --copy` |
| `extract-ds` (versão Antigravity) | [mbello1998/extract-ds-antigravity](https://github.com/mbello1998/extract-ds-antigravity) | `npx skills add mbello1998/extract-ds-antigravity -a antigravity -g -y --copy` |
| Skills da Figma (`figma-*`) + MCP | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) | plugin oficial: Marketplace do Antigravity ou `agy plugin install https://github.com/figma/mcp-server-guide` |

> [!NOTE]
> Testado: os 6 comandos `npx skills add` instalaram as 23 skills numa pasta de teste. O plugin da Figma não foi testado aqui. Se instalar o plugin da Figma, remova o servidor `figma` do `mcp_config.json` do `claude-skills` para não duplicar o nome.

> [!WARNING]
> Ficam de fora de vez: as 8 skills proprietárias da Anthropic (`computer-use`, `docs`, `morning`, `chrome-browser`, `built-in-browser`, `deep-research`, `google-workspace`, `import-memory`), que só existem dentro dos serviços da Anthropic; `animate-catalog` (é o `animate` do rtadewald/skills, que colide com o `animate` do Emil Kowalski); e `threejs-animation`, `shader-glsl`, `particle-system` e `transcribe-video`, que não têm fonte pública conhecida.

## 🤖 Subagents

| Grupo | Agents |
| --- | --- |
| `cartographer` | Revisores especialistas do Cartographer (API, auth, banco, cache, filas, front, mobile, testes...) — 21 agents |
| `cavecrew` | cavecrew-investigator (acha código), cavecrew-builder (edita 1-2 arquivos), cavecrew-reviewer (revisa diff) |
| `sdk` | agent-sdk-verifier-py / -ts: verificam apps do Agent SDK |
| `blueprint` | blueprint-asset-creator e blueprint-style-evaluator |

## ⚠️ Limitações conhecidas

- Os agents do Blueprint Studio dependem das ferramentas MCP do plugin. A documentação do Antigravity não diz se um subagent recebe ferramentas MCP; se não receber, use as skills do Blueprint Studio no agente principal.
- `skill-creator` roda avaliações com `claude -p` (precisa do Claude Code instalado).
- `structured-memory` e `task-observer` foram escritas para os arquivos de memória do Claude; no Antigravity elas gravam em `AGENTS.md` / `GEMINI.md`.
- Skills que no Claude dependem de ferramentas exclusivas dele (Artifacts, Claude in Chrome, computer use) não estão aqui.

## 👨‍💻 Criador

Projeto criado e mantido por **[SKL Developers](https://github.com/mbello1998)**: conversão das skills do Claude Code para o Antigravity, tradução de ferramentas, hooks, instalador seletivo, auditoria e documentação.

Se este repositório te ajudou, deixe uma ⭐ e cite **SKL Developers** ao reaproveitar o instalador ou a conversão.

## 🙏 Créditos e licenças

Cada skill mantém a licença do autor original, com o arquivo `LICENSE` dentro da pasta. A lista completa de origens, versões e licenças está em [NOTICE.md](NOTICE.md). A cola deste repositório (regras de tradução, hooks, scripts de conversão) é MIT — veja [LICENSE](LICENSE).

> [!IMPORTANT]
> `lemo-opuscar` é **MIT + CC-BY-NC-4.0**: uso não comercial, com atribuição a [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar).
