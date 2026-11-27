// Interface de terminal do instalador. Sem dependências: só ANSI.
// Usa a tela alternativa do terminal e redesenha linha a linha, sempre cabendo na janela.
// Só caracteres de largura 1 (sem emoji) para as colunas não entortarem no console do Windows.
// Criado por SKL Developers — https://github.com/mbello1998
import readline from 'node:readline';
import os from 'node:os';

const ESC = '\x1b[';
const out = (s) => process.stdout.write(s);
const rgb = (r, g, b) => `${ESC}38;2;${r};${g};${b}m`;
const bgc = (r, g, b) => `${ESC}48;2;${r};${g};${b}m`;
const X = `${ESC}0m`, B = `${ESC}1m`;
const PURPLE = [167, 139, 250], CYAN = [56, 189, 248], AMBER = [245, 158, 11], GREEN = [74, 222, 128], ROSE = [251, 113, 133];
const WHITE = rgb(241, 245, 249), MUTED = rgb(148, 163, 184), DIM = rgb(100, 116, 139), HL = bgc(39, 34, 84);
const c = (col, s) => rgb(...col) + s + X;
const GROUP_COLORS = {
  processo: [167, 139, 250], animacao: [244, 114, 182], design: [56, 189, 248], imagem: [250, 204, 21],
  netlify: [45, 212, 191], navegador: [96, 165, 250], caveman: [214, 158, 106], codigo: [129, 140, 248],
  documentos: [203, 213, 225], 'skills-memoria': [192, 132, 252], 'audio-video': [251, 146, 60],
};
const tilde = (p) => (p.startsWith(os.homedir()) ? '~' + p.slice(os.homedir().length) : p);

const strip = (s) => s.replace(/\x1b\[[0-9;?]*[A-Za-z]/g, '');
const width = (s) => [...strip(s)].length;
const pad = (s, n) => s + ' '.repeat(Math.max(0, n - width(s)));
const cut = (s, n) => { const a = [...s]; return a.length <= n ? s : a.slice(0, Math.max(0, n - 1)).join('') + '…'; };
const cols = () => Math.max(60, process.stdout.columns || 100);
const rowsN = () => Math.max(16, process.stdout.rows || 30);

function gradient(text, from = PURPLE, to = CYAN) {
  const ch = [...text], n = Math.max(1, ch.length - 1);
  return ch.map((x, i) => rgb(...from.map((v, k) => Math.round(v + (to[k] - v) * (i / n)))) + x).join('') + X;
}

const LOGO = [
  '▄▀█ █▄ █ ▀█▀ █ █▀▀ █▀█ ▄▀█ █ █ █ ▀█▀ █▄█   █▀ █▄▀ █ █   █   █▀',
  '█▀█ █ ▀█  █  █ █▄█ █▀▄ █▀█ ▀▄▀ █  █   █    ▄█ █ █ █ █▄▄ █▄▄ ▄█',
];

// lines of the header; `big` uses the block logo
function headerLines(cat, big) {
  const n = Object.keys(cat.skills).length, g = Object.keys(cat.groups).length, p = Object.keys(cat.plugins).length;
  const stats = `${MUTED}${n} skills  ·  ${g} grupos  ·  ${p} plugins  ·  do Claude Code para o Antigravity${X}`;
  const credit = `${DIM}criado por ${X}${B}${gradient('SKL DEVELOPERS', AMBER, ROSE)}${X}${DIM}  ·  github.com/mbello1998${X}`;
  if (big && cols() >= 72) return ['', ...LOGO.map((l) => '  ' + gradient(l)), '', '  ' + stats, '  ' + credit, ''];
  if (cols() >= 112) return ['', `  ${B}${gradient('ANTIGRAVITY SKILLS')}${X}  ${stats}`, '  ' + credit, ''];
  return ['', `  ${B}${gradient('ANTIGRAVITY SKILLS')}${X}  ${MUTED}${n} skills · ${g} grupos · ${p} plugins${X}`, '  ' + credit, ''];
}

// plain-text header for non-interactive output
export function header(cat) { return headerLines(cat, true).join('\n'); }

function bar(k, n, len = 10) {
  const f = n ? Math.round((k / n) * len) : 0;
  return (f ? gradient('▰'.repeat(f), PURPLE, CYAN) : '') + DIM + '▱'.repeat(len - f) + X;
}

function boxLines(lines, col = PURPLE) {
  const w = Math.min(cols() - 4, Math.max(40, ...lines.map(width)) + 4);
  const fit = (l) => (width(l) > w - 4 ? cut(strip(l), w - 4) : l);
  return ['  ' + gradient('╭' + '─'.repeat(w - 2) + '╮', col, CYAN),
    ...lines.map((l) => '  ' + rgb(...col) + '│' + X + ' ' + pad(fit(l), w - 4) + ' ' + rgb(...CYAN) + '│' + X),
    '  ' + gradient('╰' + '─'.repeat(w - 2) + '╯', col, CYAN)];
}

function keysLine(items) {
  // drop hints from the end until the line fits
  const make = (list) => '  ' + list.map(([k, t]) => `${bgc(51, 65, 85)}${WHITE} ${k} ${X} ${MUTED}${t}${X}`).join('  ');
  let list = [...items];
  while (list.length > 2 && width(make(list)) > cols() - 1) list = list.filter((_, i) => i !== list.length - 2);
  return make(list);
}

// full-width row; `sel` paints the highlight across the whole line
function row(text, sel) {
  const w = cols() - 1;
  const t = width(text) > w ? cut(strip(text), w) : text;
  return sel ? HL + t.split(X).join(X + HL) + ' '.repeat(Math.max(0, w - width(t))) + X : t;
}

// visible window of a list around the cursor
function viewport(lines, cursor, height) {
  if (lines.length <= height) return { shown: lines, more: '' };
  const start = Math.max(0, Math.min(cursor - Math.floor(height / 2), lines.length - height));
  const shown = lines.slice(start, start + height);
  const more = `  ${DIM}${start > 0 ? '▲ ' : '  '}${start + 1}-${start + height} de ${lines.length}${start + height < lines.length ? ' ▼' : ''}${X}`;
  return { shown, more };
}

function paint(lines) {
  const w = cols() - 1;
  const fit = (l) => (width(l) > w ? MUTED + cut(strip(l), w) + X : l);
  const frame = lines.slice(0, rowsN() - 1).map((l) => fit(l) + `${ESC}K`).join('\n');
  out(`${ESC}H${frame}${ESC}J`);
}

export async function runTUI(cat, o, opts = {}) {
  const groups = Object.keys(cat.groups);
  const hasSkills = (p) => Object.values(cat.skills).some((v) => v.plugin === p);
  const rulesPlugins = Object.keys(cat.plugins).filter((p) => !hasSkills(p));
  const chosen = new Set(), extras = new Set(), rules = new Set();
  const mainRows = [{ t: 'all' }, ...groups.map((k) => ({ t: 'group', k })), ...rulesPlugins.map((k) => ({ t: 'rules', k }))];
  let view = opts.start || 'main', cur = 0, sub = 0, openGroup = null, extrasOn = true, query = opts.query || '', aCur = 0;
  const installed = new Set(opts.installed || []);
  const allItems = [...Object.keys(cat.skills).sort().map((k) => ({ t: 'skill', k })), ...Object.keys(cat.extras).sort().map((k) => ({ t: 'extra', k }))];
  const sumOf = (x) => (x.t === 'skill' ? cat.skills[x.k].summary : cat.extras[x.k].summary);
  const groupOf = (x) => (x.t === 'skill' ? cat.skills[x.k].group : cat.extras[x.k].group);
  const filtered = () => {
    const q = query.toLowerCase().trim();
    if (!q) return allItems;
    return allItems.filter((x) => x.k.includes(q) || groupOf(x).includes(q) || sumOf(x).toLowerCase().includes(q));
  };

  const items = (g) => [...cat.groups[g].skills.map((k) => ({ t: 'skill', k })), ...cat.groups[g].extras.map((k) => ({ t: 'extra', k }))];
  const isOn = (it) => (it.t === 'skill' ? chosen : extras).has(it.k);
  const count = (g) => { const it = items(g); return [it.filter(isOn).length, it.length]; };
  const setGroup = (g, on) => items(g).forEach((it) => (it.t === 'skill' ? chosen : extras)[on ? 'add' : 'delete'](it.k));
  const toggleGroup = (g) => { const [k, n] = count(g); setGroup(g, k < n); };
  const total = () => chosen.size + rules.size;

  function frameMain() {
    const big = rowsN() >= mainRows.length + 18;
    const head = headerLines(cat, big);
    const list = mainRows.map((r, i) => {
      const sel = i === cur;
      const ptr = sel ? c(CYAN, '❯') : ' ';
      if (r.t === 'all') {
        const left = ` ${ptr} ${c(CYAN, '▶')}  ${sel ? B + WHITE : WHITE}${pad('Instalar uma por uma', 33)}${X}  `;
        return row(left + DIM + cut('lista completa com busca: digite para filtrar, Enter instala só a destacada', cols() - width(left) - 2) + X, sel);
      }
      if (r.t === 'group') {
        const g = cat.groups[r.k], [k, n] = count(r.k), col = GROUP_COLORS[r.k] || PURPLE;
        const mark = k === 0 ? c([100, 116, 139], '○') : k === n ? c(GREEN, '●') : c(AMBER, '◐');
        const name = rgb(...col) + '■' + X + ' ' + (sel ? B + WHITE : WHITE) + pad(r.k, 15) + X;
        const meta = `${bar(k, n)} ${MUTED}${String(k).padStart(2)}/${String(n).padEnd(2)}${X}`;
        const left = ` ${ptr} ${mark}  ${name} ${meta}  `;
        return row(left + DIM + cut(g.about, cols() - width(left) - 2) + X, sel);
      }
      const on = rules.has(r.k);
      const mark = on ? c(GREEN, '●') : c([100, 116, 139], '○');
      const name = rgb(...AMBER) + '◆' + X + ' ' + (sel ? B + WHITE : WHITE) + pad(r.k, 15) + X;
      const left = ` ${ptr} ${mark}  ${name} ${MUTED}${pad('regra sempre ativa', 16)}${X}  `;
      return row(left + DIM + cut(cat.plugins[r.k].description, cols() - width(left) - 2) + X, sel);
    });
    const nG = groups.length + 1;
    const body = [list[0], '', `  ${B}${c(PURPLE, 'GRUPOS')}${X}  ${DIM}espaço marca o grupo inteiro, → escolhe skill por skill${X}`,
      ...list.slice(1, nG), '', `  ${B}${c(PURPLE, 'PLUGINS DE REGRA')}${X}`, ...list.slice(nG)];
    const ex = extras.size ? `   ${c(AMBER, `+ ${extras.size} extra(s) via npx`)}` : '';
    const foot = ['', `  ${B}${c(GREEN, String(total()))}${X} ${MUTED}selecionada(s)${X}${ex}`,
      keysLine([['↑↓', 'mover'], ['espaço', 'marcar'], ['→', 'abrir grupo'], ['a', 'tudo'], ['enter', 'continuar'], ['q', 'sair']])];
    const title = [];
    const room = rowsN() - 1 - head.length - title.length - foot.length;
    const curLine = cur === 0 ? 0 : cur < nG ? cur + 2 : cur + 4;
    const { shown, more } = viewport(body, curLine, Math.max(4, room - 1));
    return [...head, ...title, ...shown, ...(more ? [more] : []), ...foot];
  }

  function frameGroup() {
    const g = cat.groups[openGroup], it = items(openGroup), [k, n] = count(openGroup), col = GROUP_COLORS[openGroup] || PURPLE;
    const head = headerLines(cat, false);
    const title = [`  ${rgb(...col)}■${X} ${B}${gradient(g.title)}${X}  ${MUTED}${g.about}${X}`, `  ${bar(k, n, 24)} ${MUTED}${k}/${n} marcadas${X}`, ''];
    const list = it.map((x, i) => {
      const sel = i === sub, on = isOn(x);
      const ptr = sel ? c(CYAN, '❯') : ' ';
      const mark = on ? c(GREEN, '●') : c([100, 116, 139], '○');
      const tag = x.t === 'skill' ? DIM + pad(cat.skills[x.k].plugin, 16) + X : rgb(...AMBER) + pad('extra via npx', 16) + X;
      const name = (x.t === 'extra' ? rgb(...AMBER) : sel ? B + WHITE : WHITE) + pad(x.k, 28) + X;
      const sum = x.t === 'skill' ? cat.skills[x.k].summary : `${cat.extras[x.k].summary} (${cat.extras[x.k].source})`;
      const left = ` ${ptr} ${mark}  ${name} ${tag} `;
      return row(left + MUTED + cut(sum, cols() - width(left) - 2) + X, sel);
    });
    const foot = ['', keysLine([['↑↓', 'mover'], ['espaço', 'marcar'], ['i', 'instalar só esta'], ['a', 'todas'], ['←', 'voltar']])];
    const room = rowsN() - 1 - head.length - title.length - foot.length;
    const { shown, more } = viewport(list, sub, Math.max(4, room - 1));
    return [...head, ...title, ...shown, ...(more ? [more] : []), ...foot];
  }

  function frameConfirm() {
    const byPlugin = {};
    for (const s of chosen) (byPlugin[cat.skills[s].plugin] ||= []).push(s);
    const lines = [`${B}${WHITE}Resumo da instalação${X}`, ''];
    for (const [p, l] of Object.entries(byPlugin)) lines.push(`${c(CYAN, '◆')} ${WHITE}${pad(p, 18)}${X} ${MUTED}${l.length} skill(s)${X}`);
    for (const p of rules) lines.push(`${c(AMBER, '◆')} ${WHITE}${pad(p, 18)}${X} ${MUTED}regra${X}`);
    if (extras.size) lines.push(`${c(AMBER, '↓')} ${WHITE}${pad('extras (npx)', 18)}${X} ${extrasOn ? c(GREEN, 'sim') : c(ROSE, 'não')}  ${MUTED}${[...extras].join(', ')}${X}`);
    lines.push('', `${MUTED}destino${X}  ${tilde(o.dest)}`);
    if (o.dry) lines.push(c(AMBER, '--dry-run: nada será gravado'));
    const keys = [['enter', 'instalar'], ['←', 'voltar'], ['q', 'sair']];
    if (extras.size) keys.splice(1, 0, ['e', extrasOn ? 'pular extras' : 'incluir extras']);
    return [...headerLines(cat, rowsN() >= lines.length + 16), ...boxLines(lines), '', keysLine(keys)];
  }

  function frameAll() {
    const head = headerLines(cat, false), it = filtered();
    const title = [`  ${c(CYAN, '▶')} ${B}${gradient('Instalar uma por uma')}${X}  ${MUTED}${it.length} de ${allItems.length}${installed.size ? `  ·  ${installed.size} instalada(s) nesta sessão` : ''}${X}`,
      `  ${MUTED}buscar${X} ${bgc(30, 41, 59)}${WHITE} ${pad(query, 24)}${X}  ${DIM}nome, grupo ou palavra (ex: video, gsap, pdf)${X}`, ''];
    const list = it.map((x, i) => {
      const sel = i === aCur, done = installed.has(x.k);
      const ptr = sel ? c(CYAN, '❯') : ' ';
      const mark = done ? c(GREEN, '✓') : c([100, 116, 139], '·');
      const g = groupOf(x), col = GROUP_COLORS[g] || PURPLE;
      const name = (x.t === 'extra' ? rgb(...AMBER) : sel ? B + WHITE : WHITE) + pad(x.k, 28) + X;
      const tag = rgb(...col) + '■' + X + ' ' + DIM + pad(x.t === 'extra' ? 'extra npx' : g, 15) + X;
      const left = ` ${ptr} ${mark}  ${name} ${tag} `;
      return row(left + MUTED + cut(sumOf(x), cols() - width(left) - 2) + X, sel);
    });
    if (!list.length) list.push(`   ${DIM}nada encontrado para "${query}"${X}`);
    const foot = ['', keysLine([['digite', 'buscar'], ['↑↓', 'mover'], ['enter', 'instalar esta'], ['esc', query ? 'limpar busca' : 'voltar'], ['ctrl+c', 'sair']])];
    const room = rowsN() - 1 - head.length - title.length - foot.length;
    const { shown, more } = viewport(list, aCur, Math.max(4, room - 1));
    return [...head, ...title, ...shown, ...(more ? [more] : []), ...foot];
  }

  const render = () => paint(view === 'main' ? frameMain() : view === 'group' ? frameGroup() : view === 'all' ? frameAll() : frameConfirm());

  return new Promise((done) => {
    readline.emitKeypressEvents(process.stdin);
    process.stdin.setRawMode(true);
    process.stdin.resume();
    out(`${ESC}?1049h${ESC}?25l${ESC}2J`);
    let t = null;
    const onResize = () => { clearTimeout(t); t = setTimeout(() => { out(`${ESC}2J`); render(); }, 40); };
    const restore = () => out(`${ESC}?25h${ESC}?1049l`);
    process.on('exit', restore);
    const finish = (val) => {
      process.stdin.setRawMode(false);
      process.stdin.removeListener('keypress', onKey);
      process.stdout.removeListener('resize', onResize);
      process.stdin.pause();
      restore();
      process.removeListener('exit', restore);
      done(val);
    };
    const single = (x) => finish({ skills: x.t === 'skill' ? [x.k] : [], extras: x.t === 'extra' ? [x.k] : [], rulesOnly: [], single: true, query });
    const onKey = (str, key = {}) => {
      const k = key.name;
      if ((key.ctrl && k === 'c') || (k === 'q' && view !== 'all') || (k === 'escape' && view === 'main')) return finish(null);
      if (view === 'main') {
        if (k === 'up') cur = (cur - 1 + mainRows.length) % mainRows.length;
        else if (k === 'down') cur = (cur + 1) % mainRows.length;
        else if (k === 'space') { const r = mainRows[cur]; if (r.t === 'group') toggleGroup(r.k); else if (r.t === 'rules') rules.has(r.k) ? rules.delete(r.k) : rules.add(r.k); }
        else if (mainRows[cur].t === 'all' && ['right', 'tab', 'return', 'space'].includes(k)) { view = 'all'; aCur = 0; }
        else if ((k === 'right' || k === 'tab') && mainRows[cur].t === 'group') { openGroup = mainRows[cur].k; sub = 0; view = 'group'; }
        else if (k === 'a') {
          const all = groups.every((g) => { const [a, n] = count(g); return a === n; }) && rulesPlugins.every((p) => rules.has(p));
          groups.forEach((g) => setGroup(g, !all));
          rulesPlugins.forEach((p) => (all ? rules.delete(p) : rules.add(p)));
        } else if (k === 'return' && (total() || extras.size)) view = 'confirm';
      } else if (view === 'group') {
        const it = items(openGroup);
        if (k === 'up') sub = (sub - 1 + it.length) % it.length;
        else if (k === 'down') sub = (sub + 1) % it.length;
        else if (k === 'space') { const x = it[sub], s = x.t === 'skill' ? chosen : extras; s.has(x.k) ? s.delete(x.k) : s.add(x.k); }
        else if (k === 'a') toggleGroup(openGroup);
        else if (k === 'i') return single(it[sub]);
        else if (['left', 'escape', 'return', 'backspace'].includes(k)) view = 'main';
      } else if (view === 'all') {
        const it = filtered(), n = Math.max(1, it.length);
        if (k === 'up') aCur = (aCur - 1 + n) % n;
        else if (k === 'down') aCur = (aCur + 1) % n;
        else if (k === 'pageup') aCur = Math.max(0, aCur - 10);
        else if (k === 'pagedown') aCur = Math.min(n - 1, aCur + 10);
        else if (k === 'return') { if (it[aCur]) return single(it[aCur]); }
        else if (k === 'escape') { if (query) { query = ''; aCur = 0; } else view = 'main'; }
        else if (k === 'backspace') { if (query) { query = query.slice(0, -1); aCur = 0; } else view = 'main'; }
        else if (k === 'left' && !query) view = 'main';
        else if (str && !key.ctrl && !key.meta && /^[\p{L}\p{N} ._-]$/u.test(str)) { query += str.toLowerCase(); aCur = 0; }
      } else {
        if (k === 'e') extrasOn = !extrasOn;
        else if (['left', 'escape', 'backspace'].includes(k)) view = 'main';
        else if (k === 'return') return finish({ skills: [...chosen], extras: extrasOn ? [...extras] : [], rulesOnly: [...rules] });
      }
      render();
    };
    process.stdin.on('keypress', onKey);
    process.stdout.on('resize', onResize);
    render();
  });
}

// Barra de progresso durante a instalação
export function progress(total) {
  let i = 0;
  const tty = process.stdout.isTTY;
  return {
    step(name, ok = true) {
      i++;
      if (!tty) return console.log(`  ${ok ? '✓' : '·'} ${name}`);
      const w = Math.max(10, Math.min(30, cols() - 60));
      out(`\r${ESC}2K  ${bar(i, total, w)} ${MUTED}${String(i).padStart(3)}/${total}${X}  ${ok ? c(GREEN, '✓') : c(AMBER, '·')} ${cut(name, 30)}`);
    },
    note(msg) { if (tty) out(`\r${ESC}2K`); console.log(msg); },
    end() { if (tty && i) out('\n'); },
  };
}

export function summary({ done, skipped, dry, uninstall, dest }) {
  const lines = [
    `${B}${WHITE}${uninstall ? 'Remoção concluída' : dry ? 'Simulação concluída' : 'Instalação concluída'}${X}`, '',
    `${c(GREEN, '●')} ${uninstall ? 'removidas' : 'instaladas'}  ${B}${done.length}${X}`,
  ];
  if (skipped.length) {
    lines.push(`${c(AMBER, '◐')} puladas     ${B}${skipped.length}${X}`);
    for (const s of skipped.slice(0, 12)) lines.push(`  ${DIM}· ${s}${X}`);
    if (skipped.length > 12) lines.push(`  ${DIM}… e mais ${skipped.length - 12}${X}`);
  }
  lines.push('', `${MUTED}destino${X}  ${tilde(dest)}`);
  if (!uninstall && !dry && done.length) lines.push(`${MUTED}Abra o Antigravity: as skills aparecem a partir do próximo turno.${X}`);
  lines.push('', `${DIM}antigravity-skills  ·  feito por ${X}${B}${gradient('SKL DEVELOPERS', AMBER, ROSE)}${X}`);
  console.log('\n' + boxLines(lines, done.length ? GREEN : AMBER).join('\n') + '\n');
}
