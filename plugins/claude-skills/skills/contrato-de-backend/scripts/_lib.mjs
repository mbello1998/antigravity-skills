// Utilitarios compartilhados pelos scripts do contrato de backend.
// Sem dependencias: so Node 18+ (fetch, child_process).
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

export const SKILL_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function args(argv = process.argv.slice(2)) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
      o[k] = v;
    } else o._.push(a);
  }
  return o;
}

export const list = (v, def) => (v && v !== true ? String(v).split(',').map((s) => s.trim()).filter(Boolean) : def);
export const mkdir = (d) => fs.mkdirSync(d, { recursive: true });
export const exists = (f) => fs.existsSync(path.resolve(f));
export const readJson = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };

// Ultimas n linhas da saida, sem codigos de cor.
export const tail = (s, n = 25) => String(s || '').replace(/\x1b\[[0-9;]*m/g, '').trim().split(/\r?\n/).slice(-n).join('\n');

// Roda um comando com timeout. shell:true no Windows para npm/npx/pnpm resolverem (.cmd).
export function run(cmd, cmdArgs, { timeout = 300000, cwd = process.cwd(), env } = {}) {
  const t0 = Date.now();
  const r = spawnSync(cmd, cmdArgs, { cwd, encoding: 'utf8', timeout, shell: process.platform === 'win32', env: { ...process.env, CI: '1', FORCE_COLOR: '0', ...env }, maxBuffer: 64 * 1024 * 1024 });
  return {
    code: r.status,
    timeout: r.error && r.error.code === 'ETIMEDOUT',
    naoAchou: r.error && r.error.code === 'ENOENT' || r.status === 127 || /not recognized as an internal or external command|command not found|No module named/i.test((r.stderr || '') + (r.stdout || '')),
    out: (r.stdout || '') + (r.stderr ? '\n' + r.stderr : ''),
    ms: Date.now() - t0,
  };
}

// Existe o executavel? (python, go, cargo...)
export function has(cmd) {
  const r = spawnSync(process.platform === 'win32' ? 'where' : 'which', [cmd], { encoding: 'utf8' });
  return r.status === 0;
}

// Arquivos alterados: diff contra --base (padrao HEAD) + nao rastreados.
// Retorna null se nao for repo git.
export function changedFiles(base = 'HEAD') {
  const inside = spawnSync('git', ['rev-parse', '--is-inside-work-tree'], { encoding: 'utf8' });
  if (inside.status !== 0) return null;
  const root = spawnSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).stdout.trim();
  const hasHead = spawnSync('git', ['rev-parse', '--verify', base], { encoding: 'utf8' }).status === 0;
  const diff = hasHead ? spawnSync('git', ['diff', '--name-only', '--diff-filter=ACMR', base], { encoding: 'utf8' }).stdout : '';
  const untracked = spawnSync('git', ['ls-files', '--others', '--exclude-standard'], { encoding: 'utf8' }).stdout;
  const staged = hasHead ? '' : spawnSync('git', ['ls-files'], { encoding: 'utf8' }).stdout; // repo sem commit: tudo e novo
  const files = new Set([...diff.split(/\r?\n/), ...untracked.split(/\r?\n/), ...staged.split(/\r?\n/)].filter(Boolean));
  // git devolve caminhos relativos a raiz do repo; converte para relativos ao cwd
  return [...files].map((f) => path.relative(process.cwd(), path.join(root, f))).filter((f) => !f.startsWith('..') && fs.existsSync(f));
}

// Linhas adicionadas no diff (so elas contam para segredo/sobra de debug em arquivo ja existente).
// Retorna Map<arquivo, Set<numero da linha>>; arquivo novo/nao rastreado = null (todas as linhas).
export function addedLines(base = 'HEAD') {
  const r = spawnSync('git', ['diff', '-U0', '--no-color', base], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const map = new Map();
  if (r.status !== 0) return map;
  const root = spawnSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).stdout.trim();
  let cur = null;
  for (const l of r.stdout.split(/\r?\n/)) {
    const f = l.match(/^\+\+\+ b\/(.+)$/);
    if (f) { cur = path.relative(process.cwd(), path.join(root, f[1])); map.set(cur, new Set()); continue; }
    const h = l.match(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/);
    if (h && cur) { const s = Number(h[1]), n = h[2] === undefined ? 1 : Number(h[2]); for (let i = 0; i < n; i++) map.get(cur).add(s + i); }
  }
  return map;
}

const SKIP_DIR = /^(node_modules|dist|build|out|\.git|\.next|\.venv|venv|env|__pycache__|target|vendor|coverage|\.mypy_cache|\.pytest_cache|\.ruff_cache|\.turbo|\.cache)$/;
export function walk(roots) {
  const files = [];
  const go = (d) => {
    if (!fs.existsSync(d)) { console.error(`--src: nao achei ${d}`); return; }
    if (fs.statSync(d).isFile()) return files.push(path.relative(process.cwd(), d));
    for (const n of fs.readdirSync(d, { withFileTypes: true })) {
      if (n.isDirectory()) { if (!SKIP_DIR.test(n.name)) go(path.join(d, n.name)); continue; }
      files.push(path.relative(process.cwd(), path.join(d, n.name)));
    }
  };
  roots.forEach((r) => go(path.resolve(r)));
  return files;
}

// URL local? (localhost, 127.x, ::1, 0.0.0.0)
export const isLocal = (u) => { try { const h = new URL(u).hostname; return /^(localhost|127\.\d+\.\d+\.\d+|\[::1\]|::1|0\.0\.0\.0)$/i.test(h); } catch { return false; } };
