#!/usr/bin/env node
// Instalador seletivo das skills deste repositório no Antigravity.
// Criado por SKL Developers — https://github.com/mbello1998
// Uso rápido:
//   node install.mjs                      menu interativo
//   node install.mjs --list               lista grupos
//   node install.mjs --list audio-video   lista as skills de um grupo
//   node install.mjs --group audio-video  instala um grupo (vários: --group design,animacao)
//   node install.mjs --skill gsap-core,animate
//   node install.mjs --plugin superpowers
//   node install.mjs --all
// Opções: --dest <pasta> (padrão ~/.gemini/config/plugins), --no-extras, --dry-run, --force, --uninstall
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { runTUI, progress, summary, header } from './lib/tui.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const CAT = JSON.parse(fs.readFileSync(path.join(ROOT, 'catalog.json'), 'utf8'));
const PLUGIN_FILES = ['plugin.json', 'rules', 'hooks.json', 'hooks', 'mcp_config.json', 'assets', 'agents', 'LICENSE', 'README.md'];
// skills that only work next to another one
const DEPS = {
  'cartographer-audit': ['cartographer'], 'cartographer-map': ['cartographer'],
  'headroom-peek': ['headroom'], 'task-observer-learn': ['task-observer'], 'task-observer-preferences': ['task-observer'],
  'omniout-add-fallback': ['omniout'], 'cavecrew': ['caveman'],
};
// data folders (no SKILL.md) that some skills read
const DATA = { caveman: ['generated', 'native'] };

const C = process.stdout.isTTY ? { b: '\x1b[1m', d: '\x1b[2m', g: '\x1b[32m', y: '\x1b[33m', c: '\x1b[36m', r: '\x1b[31m', x: '\x1b[0m' }
  : { b: '', d: '', g: '', y: '', c: '', r: '', x: '' };

function parseArgs(argv) {
  const o = { group: [], skill: [], plugin: [], list: null, all: false, extras: true, dry: false, force: false, uninstall: false,
    dest: path.join(os.homedir(), '.gemini', 'config', 'plugins') };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], next = () => argv[++i];
    const many = () => (next() || '').split(',').map((s) => s.trim()).filter(Boolean);
    if (a === '--group' || a === '-g') o.group.push(...many());
    else if (a === '--skill' || a === '-s') o.skill.push(...many());
    else if (a === '--plugin' || a === '-p') o.plugin.push(...many());
    else if (a === '--list' || a === '-l') o.list = argv[i + 1] && !argv[i + 1].startsWith('-') ? next() : '';
    else if (a === '--all') o.all = true;
    else if (a === '--no-extras') o.extras = false;
    else if (a === '--dry-run' || a === '-n') o.dry = true;
    else if (a === '--force' || a === '-f') o.force = true;
    else if (a === '--uninstall') o.uninstall = true;
    else if (a === '--dest') o.dest = path.resolve(next().replace(/^~/, os.homedir()));
    else if (a === '--help' || a === '-h') { help(); process.exit(0); }
    else { console.error(`${C.r}opção desconhecida: ${a}${C.x}`); help(); process.exit(1); }
  }
  return o;
}

function help() {
  console.log(`\n${C.b}Instalador seletivo — antigravity-skills${C.x}\n
  node install.mjs                       menu interativo
  node install.mjs --list [grupo]        lista grupos, ou as skills de um grupo
  node install.mjs --group <g1,g2>       instala grupos
  node install.mjs --skill <s1,s2>       instala skills avulsas
  node install.mjs --plugin <p1,p2>      instala plugins inteiros
  node install.mjs --all                 instala tudo

  --no-extras   não roda os extras (skills baixadas da fonte oficial via npx)
  --dry-run     só mostra o que faria
  --force       sobrescreve skills já instaladas
  --uninstall   remove as skills escolhidas
  --dest <dir>  pasta de plugins (padrão ~/.gemini/config/plugins)

Grupos: ${Object.keys(CAT.groups).join(', ')}
Plugins: ${Object.keys(CAT.plugins).join(', ')}

Criado por SKL Developers — https://github.com/mbello1998\n`);
}

function listGroups() {
  console.log(`\n${C.b}Grupos${C.x}  (node install.mjs --list <grupo> para ver as skills)\n`);
  for (const [k, g] of Object.entries(CAT.groups)) {
    const ex = g.extras.length ? `${C.d} + ${g.extras.length} extra(s)${C.x}` : '';
    console.log(`  ${C.c}■ ${k.padEnd(15)}${C.x} ${String(g.skills.length).padStart(3)} skills${ex}  ${C.d}${g.about}${C.x}`);
  }
  console.log(`\n${C.b}Plugins${C.x}\n`);
  for (const [k, p] of Object.entries(CAT.plugins)) console.log(`  ${C.c}${k.padEnd(20)}${C.x} ${C.d}${p.description.slice(0, 90)}${C.x}`);
  console.log('');
}

function listGroup(name) {
  const g = CAT.groups[name];
  if (!g) { console.error(`${C.r}grupo não existe: ${name}${C.x}`); process.exit(1); }
  console.log(`\n  ${C.c}■${C.x} ${C.b}${g.title}${C.x} — ${g.about}\n`);
  for (const s of g.skills) console.log(`  ${C.c}${s.padEnd(32)}${C.x} ${C.d}[${CAT.skills[s].plugin}]${C.x} ${CAT.skills[s].summary}`);
  for (const e of g.extras) console.log(`  ${C.y}${('+' + e).padEnd(32)}${C.x} ${C.d}[extra: ${CAT.extras[e].source}]${C.x} ${CAT.extras[e].summary}`);
  console.log('');
}

function resolve(o) {
  const skills = new Set(), extras = new Set(), bad = [], rulesOnly = new Set();
  const hasSkills = (p) => Object.values(CAT.skills).some((v) => v.plugin === p);
  if (o.all) { Object.keys(CAT.skills).forEach((s) => skills.add(s)); Object.keys(CAT.extras).forEach((e) => extras.add(e));
    Object.keys(CAT.plugins).filter((p) => !hasSkills(p)).forEach((p) => rulesOnly.add(p)); }
  for (const g of o.group) {
    if (!CAT.groups[g]) { bad.push(`grupo "${g}"`); continue; }
    CAT.groups[g].skills.forEach((s) => skills.add(s));
    CAT.groups[g].extras.forEach((e) => extras.add(e));
  }
  for (const p of o.plugin) {
    if (!CAT.plugins[p]) { bad.push(`plugin "${p}"`); continue; }
    if (!hasSkills(p)) rulesOnly.add(p);
    for (const [s, v] of Object.entries(CAT.skills)) if (v.plugin === p) skills.add(s);
  }
  for (const s of o.skill) {
    if (CAT.skills[s]) skills.add(s);
    else if (CAT.extras[s]) extras.add(s);
    else bad.push(`skill "${s}"`);
  }
  if (bad.length) { console.error(`${C.r}não encontrado: ${bad.join(', ')}${C.x}  (use --list)`); process.exit(1); }
  if (!o.uninstall) {
    for (const s of [...skills]) for (const d of DEPS[s] || []) skills.add(d);
    if ([...skills].some((s) => CAT.skills[s].plugin === 'superpowers')) skills.add('using-superpowers');
    if ([...skills].some((s) => CAT.skills[s].plugin === 'motion-studio')) skills.add('hyperframes');
  }
  if (!o.extras) extras.clear();
  return { skills: [...skills].sort(), extras: [...extras].sort(), rulesOnly: [...rulesOnly] };
}

function existingElsewhere(dest, name, plugin) {
  const hits = [];
  if (fs.existsSync(dest)) for (const p of fs.readdirSync(dest)) {
    if (p !== plugin && fs.existsSync(path.join(dest, p, 'skills', name, 'SKILL.md'))) hits.push(`plugin ${p}`);
  }
  const loose = path.join(os.homedir(), '.gemini', 'config', 'skills', name, 'SKILL.md');
  if (fs.existsSync(loose)) hits.push('~/.gemini/config/skills');
  return hits;
}

function copy(src, dst, dry, filter) {
  if (dry) return;
  fs.cpSync(src, dst, { recursive: true, force: true, ...(filter ? { filter } : {}) });
}

// Regra presa a uma skill: rules/<skill>.md, onde <skill> e uma skill do mesmo plugin.
// So vai junto quando a skill e instalada (ou ja esta no destino).
const ruleSkill = (plugin, file) => {
  const n = path.basename(file, '.md');
  return CAT.skills[n] && CAT.skills[n].plugin === plugin ? n : null;
};
function rulesFilter(plugin, srcRules, dst, list) {
  return (f) => {
    if (path.dirname(f) !== srcRules) return true;
    const n = ruleSkill(plugin, f);
    return !n || list.includes(n) || fs.existsSync(path.join(dst, 'skills', n));
  };
}

function install(sel, o) {
  const done = [], skipped = [];
  const log = progress(sel.skills.length + (sel.rulesOnly || []).length);
  const byPlugin = {};
  for (const p of sel.rulesOnly || []) {
    const src = path.join(ROOT, 'plugins', p), dst = path.join(o.dest, p);
    if (fs.existsSync(dst) && !o.force) { skipped.push(`${p} (plugin já instalado; use --force)`); continue; }
    for (const f of PLUGIN_FILES) if (fs.existsSync(path.join(src, f))) copy(path.join(src, f), path.join(dst, f), o.dry);
    log.step(`${p} (regras)`); done.push(p);
  }
  for (const s of sel.skills) (byPlugin[CAT.skills[s].plugin] ||= []).push(s);
  for (const [plugin, all] of Object.entries(byPlugin)) {
    const src = path.join(ROOT, 'plugins', plugin), dst = path.join(o.dest, plugin);
    const list = [];
    for (const s of all) {
      const clash = existingElsewhere(o.dest, s, plugin);
      if (clash.length && !o.force) skipped.push(`${s} (já existe em ${clash.join(', ')})`);
      else if (fs.existsSync(path.join(dst, 'skills', s)) && !o.force) skipped.push(`${s} (já instalada; use --force)`);
      else list.push(s);
    }
    if (!list.length) continue;
    if (!o.dry) fs.mkdirSync(path.join(dst, 'skills'), { recursive: true });
    for (const f of PLUGIN_FILES) {
      if (!fs.existsSync(path.join(src, f))) continue;
      if (f === 'mcp_config.json' && fs.existsSync(path.join(dst, f)) && !o.force) continue; // keep user's keys
      const filter = f === 'rules' ? rulesFilter(plugin, path.join(src, 'rules'), dst, list) : null;
      copy(path.join(src, f), path.join(dst, f), o.dry, filter);
    }
    const data = new Set();
    for (const s of list) {
      copy(path.join(src, 'skills', s), path.join(dst, 'skills', s), o.dry);
      if (plugin === 'claude-skills' && /^(caveman|cavecrew|megacave|ultracave)/.test(s)) DATA.caveman.forEach((x) => data.add(x));
      log.step(s);
      done.push(s);
    }
    for (const x of data) if (fs.existsSync(path.join(src, 'skills', x))) copy(path.join(src, 'skills', x), path.join(dst, 'skills', x), o.dry);
  }
  log.end();
  for (const e of sel.extras) {
    const ex = CAT.extras[e];
    console.log(`\n${C.y}extra${C.x} ${e} ${C.d}(${ex.source})${C.x}\n  ${C.d}$ ${ex.cmd.join(' ')}${C.x}`);
    if (o.dry) { done.push('+' + e); continue; }
    const r = spawnSync(ex.cmd[0], ex.cmd.slice(1), { stdio: 'inherit', shell: process.platform === 'win32' });
    if (r.status === 0) done.push('+' + e); else skipped.push(`+${e} (npx saiu com ${r.status})`);
  }
  return { done, skipped };
}

function uninstall(sel, o) {
  const done = [], skipped = [];
  for (const s of sel.skills) {
    const t = path.join(o.dest, CAT.skills[s].plugin, 'skills', s);
    if (!fs.existsSync(t)) { skipped.push(`${s} (não instalada)`); continue; }
    if (!o.dry) fs.rmSync(t, { recursive: true, force: true });
    const rule = path.join(o.dest, CAT.skills[s].plugin, 'rules', s + '.md');
    if (fs.existsSync(rule) && !o.dry) fs.rmSync(rule, { force: true });
    console.log(`  ${C.r}✗${C.x} ${s}`); done.push(s);
  }
  if (sel.extras.length) console.log(`${C.d}Extras ficam em ~/.gemini/config/skills; remova com: npx skills remove <nome> -a antigravity -g${C.x}`);
  return { done, skipped };
}

async function interactive(o) {
  listGroups();
  const keys = Object.keys(CAT.groups);
  keys.forEach((k, i) => console.log(`  ${C.b}${String(i + 1).padStart(2)}${C.x}  ${k}`));
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const ans = (await rl.question(`\nEscolha números de grupo (ex: 1,11), nomes de skill ou plugin, ou "tudo": `)).trim();
  if (!ans) { rl.close(); process.exit(0); }
  for (const tok of ans.split(/[\s,]+/).filter(Boolean)) {
    if (tok === 'tudo' || tok === 'all') o.all = true;
    else if (/^\d+$/.test(tok) && keys[+tok - 1]) o.group.push(keys[+tok - 1]);
    else if (CAT.groups[tok]) o.group.push(tok);
    else if (CAT.plugins[tok]) o.plugin.push(tok);
    else o.skill.push(tok);
  }
  const sel = resolve(o);
  console.log(`\n${sel.skills.length} skill(s)${sel.extras.length ? ` + ${sel.extras.length} extra(s) via npx` : ''}: ${C.d}${sel.skills.join(', ')}${C.x}`);
  if (sel.extras.length) {
    const e = (await rl.question('Instalar também os extras (baixa da fonte oficial com npx)? [S/n] ')).trim().toLowerCase();
    if (e === 'n') sel.extras = [];
  }
  const ok = (await rl.question(`Destino ${o.dest}. Continuar? [S/n] `)).trim().toLowerCase();
  rl.close();
  if (ok === 'n') process.exit(0);
  return sel;
}

const o = parseArgs(process.argv.slice(2));
if (o.list !== null) { console.log(header(CAT)); o.list ? listGroup(o.list) : listGroups(); process.exit(0); }
const noSelection = !o.all && !o.group.length && !o.skill.length && !o.plugin.length;

function withDeps(skills) {
  const s = new Set(skills);
  if (!o.uninstall) {
    for (const x of [...s]) for (const d of DEPS[x] || []) s.add(d);
    if ([...s].some((x) => CAT.skills[x].plugin === 'superpowers')) s.add('using-superpowers');
    if ([...s].some((x) => CAT.skills[x].plugin === 'motion-studio')) s.add('hyperframes');
  }
  return [...s].sort();
}

function run(sel) {
  if (!sel.skills.length && !sel.extras.length && !(sel.rulesOnly || []).length) { console.log('Nada para fazer.'); return null; }
  if (o.dry) console.log(`  ${C.y}--dry-run: nada será gravado${C.x}`);
  const r = o.uninstall ? uninstall(sel, o) : install(sel, o);
  summary({ ...r, dry: o.dry, uninstall: o.uninstall, dest: o.dest });
  return r;
}

async function waitKey(msg) {
  process.stdout.write(msg);
  process.stdin.setRawMode(true); process.stdin.resume();
  const k = await new Promise((res) => process.stdin.once('data', (d) => res(d.toString())));
  process.stdin.setRawMode(false); process.stdin.pause();
  return k;
}

if (noSelection) {
  if (!process.stdin.isTTY) { help(); process.exit(1); }
  if (typeof process.stdin.setRawMode !== 'function') { run(await interactive(o)); process.exit(0); }
  const installed = new Set();
  let opts = {};
  for (;;) {
    const sel = await runTUI(CAT, o, opts);
    if (!sel) { console.log(installed.size ? `Pronto: ${installed.size} instalada(s) nesta sessão.` : 'Nada instalado.'); break; }
    sel.skills = withDeps(sel.skills);
    console.log(header(CAT));
    const r = run(sel);
    if (!sel.single) break;
    (r ? r.done : []).forEach((x) => installed.add(x.replace(/^\+/, '')));
    const k = await waitKey(`  ${C.c}enter${C.x} instalar outra   ${C.c}q${C.x} sair  `);
    if (/^(q|Q|\x03|\x1b)/.test(k)) { console.log(''); break; }
    opts = { start: 'all', installed: [...installed], query: sel.query || '' };
  }
} else {
  console.log(header(CAT));
  const sel = resolve(o);
  run(sel);
}
