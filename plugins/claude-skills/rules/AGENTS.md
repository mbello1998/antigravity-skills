# Claude Code -> Antigravity: how to read these skills

The skills and agents in this plugin were migrated from Claude Code. Their text still names Claude Code tools, paths and agent names. Translate them as below. Do not tell the user a step is impossible because it names a Claude tool.

## Tool names

| Skill text says | Use in Antigravity |
| --- | --- |
| `AskUserQuestion` | `ask_question` |
| `Bash`, "the Bash tool", "run in the shell" | `run_command` |
| `Read` | `view_file` |
| `Glob` | `find_by_name` / `list_dir` |
| `Grep` | `grep_search` |
| `Edit` | `replace_file_content` |
| `MultiEdit` | `multi_replace_file_content` |
| `Write` | `write_to_file` |
| `Task tool`, `Agent tool`, "spawn a subagent", `subagent_type` | `invoke_subagent` |
| `WebSearch` | `search_web` |
| `WebFetch` | `read_url_content` |
| Chrome automation (`claude-in-chrome`) | MCP `chrome-devtools` (`new_page`, `evaluate_script`); `browser_subagent` cannot run page JS |
| `Skill tool` / "invoke the X skill" | load the skill `X` from this plugin |
| `TodoWrite`, "create a todo" | a task artifact: `write_to_file` with `IsArtifact: true` and `ArtifactMetadata.ArtifactType: "task"`, then edit it with `replace_file_content`. `manage_task` is NOT a todo tool (it manages background processes) |
| `ExitPlanMode`, `NotebookEdit` | no equivalent; skip that step and say so |
| `TaskCreate`, `TaskUpdate`, `TaskList` | the same task artifact as `TodoWrite` |
| `claude-in-chrome` tools (`mcp__claude-in-chrome__navigate`, `read_page`, `javascript_tool`, `read_network_requests`, `read_console_messages`, `computer`) | MCP `chrome-devtools`: `navigate_page`, `take_snapshot`, `evaluate_script`, `list_network_requests` / `get_network_request`, `list_console_messages`, `click` / `fill` / `take_screenshot` |
| Other `mcp__<server>__<tool>` names | the same tool on the Antigravity MCP server with that name (`mcp__netlify__x` -> server `netlify`, tool `x`); `mcp__plugin_<plugin>_<server>__x` -> server `<server>` |
| `claude -p "..."` (headless Claude CLI) | works only if Claude Code is installed (`claude` on PATH); otherwise say the step needs Claude Code |

Agent files in `agents/` grant tools with the permission names `read_file`, `edit_file`, `write_file`, `run_command`, `manage_task`, `search_web`. That is the agent-frontmatter scheme, not the callable tool names above.

## Paths

- `~/.claude/skills/<name>/...`, `.claude/skills/<name>/...` and `${CLAUDE_PLUGIN_ROOT}/skills/<name>/...` -> `~/.gemini/config/plugins/claude-skills/skills/<name>/...`
- `${CLAUDE_PLUGIN_ROOT}` alone -> `~/.gemini/config/plugins/claude-skills`
- `${CLAUDE_SKILL_DIR}` -> the folder that holds the skill's `SKILL.md`
- `$CLAUDE_PROJECT_DIR` -> the user's workspace root
- `$ARGUMENTS`, `$1`, `{{args}}` in a skill or template -> what the user asked for in this turn
- A relative link inside a skill (`scripts/x.py`, `references/y.md`) resolves from that skill's own folder.
- Secrets in `~/.claude/.env` stay there; scripts still read that file.
- Instructions to edit `.claude/settings.json` hooks or permissions do not apply here. Antigravity hooks live in `hooks.json` (global `~/.gemini/config/hooks.json`, project `.agents/hooks.json`).

## Agent names

- `cartographer:<role>` -> agent `cartographer-<role>` (also readable at `skills/cartographer/agents/<role>.md`)
- `caveman:cavecrew-builder|investigator|reviewer` -> agent `cavecrew-builder|investigator|reviewer`
- `agent-sdk-dev:agent-sdk-verifier-py|ts` -> agent `agent-sdk-verifier-py|ts`
- `general-purpose` -> `invoke_subagent` with TypeName `self`; `Explore` -> TypeName `research` (read-only)
- `blueprint-studio:asset-creator|style-evaluator` -> agents `blueprint-asset-creator|blueprint-style-evaluator` (plugin `blueprint-studio`)
- MCP tools `mcp__plugin_blueprint-studio_asset-generator__<tool>` -> server `blueprint-studio-asset-generator`, tool `<tool>`

## Skill names that changed

- `agent-sdk-dev:new-sdk-app` -> `agent-sdk-new-app`
- `cartographer:audit` / `cartographer:map` -> `cartographer-audit` / `cartographer-map`
- `git-guardrails-claude-code` -> `git-guardrails`
