#!/usr/bin/env node
// Antigravity PreToolUse hook: blocks destructive git commands in run_command.
// Input (stdin): {"toolCall":{"name":"run_command","args":{"CommandLine":"..."}}, ...}
// Output (stdout): {"decision":"deny","reason":"..."} to block,
// {"decision":"ask"} otherwise (normal permission flow, keeps "Always Allow").
let raw = '';
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  let cmd = '';
  try {
    const input = JSON.parse(raw || '{}');
    const args = (input.toolCall && input.toolCall.args) || {};
    cmd = String(args.CommandLine || args.commandLine || args.command || '');
  } catch (_) {
    // Unreadable payload: fall through to the normal permission flow.
  }

  const patterns = [
    /git\s+push/,
    /git\s+reset\s+--hard/,
    /git\s+clean\s+-[a-z]*f/,
    /git\s+branch\s+-D/,
    /git\s+checkout\s+\.(\s|$)/,
    /git\s+restore\s+\.(\s|$)/,
    /push\s+--force/,
    /reset\s+--hard/,
  ];

  const hit = patterns.find((p) => p.test(cmd));
  if (hit) {
    process.stdout.write(JSON.stringify({
      decision: 'deny',
      reason: `BLOCKED: '${cmd}' matches dangerous pattern ${hit}. The user has prevented you from doing this.`,
    }));
  } else {
    process.stdout.write(JSON.stringify({ decision: 'ask' }));
  }
});
