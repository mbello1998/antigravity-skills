---
name: git-guardrails
description: Set up an Antigravity PreToolUse hook that blocks dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. Use when user wants to prevent destructive git operations, add git safety hooks, or block git push/reset in Antigravity.
---
# Setup Git Guardrails (Antigravity)

Antigravity edition. The Claude Code original wrote `.claude/settings.json` and a bash script; here the hook goes in an Antigravity `hooks.json` and runs a Node script (works on Windows, where hooks run through `cmd /c`).

Sets up a `PreToolUse` hook on `run_command` that blocks dangerous git commands before they run.

## What Gets Blocked

- `git push` (all variants including `--force`)
- `git reset --hard`
- `git clean -f` / `git clean -fd`
- `git branch -D`
- `git checkout .` / `git restore .`

Blocked commands get `{"decision":"deny"}` with a reason telling the agent it has no authority to run them. Every other command gets `{"decision":"ask"}`, the normal permission flow (it keeps "Always Allow" grants).

## Steps

### 1. Ask scope

Use `ask_question`: install for **this project only** (`<project>/.agents/hooks.json`) or **all projects** (`~/.gemini/config/hooks.json`)?

### 2. Copy the hook script

The bundled script is [scripts/block-dangerous-git.js](scripts/block-dangerous-git.js). It needs `node` on PATH.

Copy it to:

- **Project**: `<project>/.agents/hooks/block-dangerous-git.js`
- **Global**: `~/.gemini/config/hooks/block-dangerous-git.js`

### 3. Add the hook

Hook commands run with the working directory set to the folder holding `hooks.json`, so a relative path works for both scopes. Add this entry to the `hooks.json` of the chosen scope:

```json
{
  "git-guardrails": {
    "PreToolUse": [
      {
        "matcher": "run_command",
        "hooks": [
          {
            "type": "command",
            "command": "node hooks/block-dangerous-git.js",
            "timeout": 10
          }
        ]
      }
    ]
  }
}
```

If `hooks.json` already exists, add the `git-guardrails` key next to the existing ones. Don't overwrite other hooks. Never edit `~/.gemini/config/config.json`.

### 4. Ask about customization

Ask if the user wants to add or remove patterns. Edit the `patterns` array in the copied script.

### 5. Verify

```bash
echo '{"toolCall":{"name":"run_command","args":{"CommandLine":"git push origin main"}}}' | node <path-to-script>
```

Must print `{"decision":"deny",...}`. Then test `git status`: must print `{"decision":"ask"}`.

The original bash script is kept at [scripts/block-dangerous-git.sh](scripts/block-dangerous-git.sh) for reference only; Antigravity does not use it.
