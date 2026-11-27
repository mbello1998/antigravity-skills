#!/usr/bin/env node
// Antigravity SessionStart hook for superpowers (port of hooks/session-start).
// Injects the using-superpowers skill, like the Claude Code plugin does.
// Runs with cwd = plugin folder (where hooks.json lives).
const fs = require('fs');
const path = require('path');
const root = process.env.PLUGIN_ROOT || path.join(__dirname, '..');
let skill = 'Error reading using-superpowers skill';
try {
  skill = fs.readFileSync(path.join(root, 'skills', 'using-superpowers', 'SKILL.md'), 'utf8').trimEnd();
} catch (_) {}
const msg = '<EXTREMELY_IMPORTANT>\nYou have superpowers.\n\n' +
  "**Below is the full content of your 'using-superpowers' skill - your introduction to using skills. " +
  'For all other skills, load them from the superpowers plugin. On Antigravity, read ' +
  'skills/using-superpowers/references/antigravity-tools.md for tool names.**\n\n' +
  skill + '\n</EXTREMELY_IMPORTANT>';
process.stdin.resume();
process.stdin.on('data', () => {});
process.stdin.on('end', () => {
  process.stdout.write(JSON.stringify({ injectSteps: [{ systemMessage: { systemMessage: msg } }] }));
});
