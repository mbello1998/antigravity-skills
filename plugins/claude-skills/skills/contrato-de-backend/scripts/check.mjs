#!/usr/bin/env node
// Checagens automaticas do contrato de backend. Rodar ANTES de dar nota.
//
//   node check.mjs                      # detecta a stack, roda o que o projeto ja tem, varre o diff
//   node check.mjs --base main          # diff contra outro ref
//   node check.mjs --src src --full     # sem git ou varredura do projeto inteiro
//   node check.mjs --skip audit,lint    # pula etapas
//
// Etapas (so o que o projeto ja tem configurado; nada e instalado):
//   testes, tipos, lint ...... scripts do package.json / pytest, mypy, ruff / go test, go vet / cargo test, clippy
//   audit .................... npm audit / pip-audit / govulncheck / cargo audit (se instalados)
//   varredura do diff ........ segredos, sobras de debug, conflito de merge (tetos)
//                              SQL montado com string, catch vazio, HTTP sem timeout, TODO novo (suspeitas)
//
// Opcoes: --base <ref> (padrao HEAD), --src <pastas> (sem git), --full (varre tudo em --src),
//         --skip testes,tipos,lint,audit,varredura, --timeout <s> por comando (padrao 300),
//         --out <arquivo.json> (padrao out/check-backend.json)
//
// Saida: resumo no console + JSON. Cada falha limita a nota de um criterio a 6.
// "nao configurado" NUNCA conta como passou. Codigo de saida 1 se algum criterio ficou limitado.

import fs from 'node:fs';
import path from 'node:path';
import { args, list, mkdir, exists, readJson, tail, run, has, changedFiles, addedLines, walk } from './_lib.mjs';

const o = args();
const skip = new Set(list(o.skip, []));
const base = o.base && o.base !== true ? String(o.base) : 'HEAD';
const timeout = (Number(o.timeout) || 300) * 1000;
const outFile = path.resolve(o.out && o.out !== true ? o.out : 'out/check-backend.json');

// ---------- deteccao da stack ----------
const pkg = readJson('package.json');
const stacks = [];
if (pkg) stacks.push('node');
if (exists('pyproject.toml') || exists('requirements.txt') || exists('setup.py') || exists('Pipfile')) stacks.push('python');
if (exists('go.mod')) stacks.push('go');
if (exists('Cargo.toml')) stacks.push('rust');

const pm = exists('pnpm-lock.yaml') ? 'pnpm' : exists('yarn.lock') ? 'yarn' : exists('bun.lockb') || exists('bun.lock') ? 'bun' : 'npm';
const npmScript = (names) => {
  const s = pkg && pkg.scripts || {};
  const n = names.find((k) => s[k] && !/no test specified/.test(s[k]));
  return n ? { cmd: pm, args: ['run', n], label: `${pm} run ${n}` } : null;
};
const py = has('python') ? 'python' : has('python3') ? 'python3' : null;
const pyMod = (m) => py && run(py, ['-c', `import ${m}`], { timeout: 20000 }).code === 0;
const pyproject = exists('pyproject.toml') ? fs.readFileSync('pyproject.toml', 'utf8') : '';

// cada etapa: { etapa, stack, comando, status: passou|falhou|nao-configurado|nao-verificado, saida }
const etapas = [];
const exec = (etapa, stack, c) => {
  if (skip.has(etapa)) return etapas.push({ etapa, stack, comando: c ? c.label : null, status: 'pulado' });
  if (!c) return etapas.push({ etapa, stack, comando: null, status: 'nao-configurado' });
  process.stderr.write(`  ${etapa} (${stack}): ${c.label} ... `);
  const r = run(c.cmd, c.args, { timeout });
  let status = r.code === 0 ? 'passou' : 'falhou';
  if (r.timeout) status = 'falhou';
  if (r.naoAchou && r.code !== 0) status = 'nao-configurado';
  if (c.interpret) status = c.interpret(r, status);
  process.stderr.write(`${status} (${(r.ms / 1000).toFixed(1)} s)\n`);
  etapas.push({ etapa, stack, comando: c.label, status, ms: r.ms, timeout: r.timeout || undefined, saida: status === 'passou' ? undefined : tail(r.out), extra: c.extra && c.extra(r) });
};

console.error('\nCONTRATO DE BACKEND — rodando etapas\n');

if (stacks.includes('node')) {
  exec('testes', 'node', npmScript(['test', 'test:unit', 'tests']));
  const tsc = exists('tsconfig.json') && (npmScript(['typecheck', 'type-check', 'check-types', 'tsc', 'types']) || (exists('node_modules/typescript') ? { cmd: 'npx', args: ['--no-install', 'tsc', '--noEmit'], label: 'npx tsc --noEmit' } : null));
  exec('tipos', 'node', exists('tsconfig.json') ? tsc : null);
  exec('lint', 'node', npmScript(['lint', 'lint:check', 'eslint']));
  exec('audit', 'node', (pm === 'npm' && (exists('package-lock.json') || exists('npm-shrinkwrap.json'))) ? {
    cmd: 'npm', args: ['audit', '--json', '--audit-level=high'], label: 'npm audit',
    interpret: (r) => {
      const j = (() => { try { return JSON.parse(r.out.slice(r.out.indexOf('{'), r.out.lastIndexOf('}') + 1)); } catch { return null; } })();
      if (!j || j.error) return 'nao-verificado'; // offline ou registry fora
      const v = j.metadata && j.metadata.vulnerabilities || {};
      return (v.high || 0) + (v.critical || 0) > 0 ? 'falhou' : 'passou';
    },
    extra: (r) => { try { const j = JSON.parse(r.out.slice(r.out.indexOf('{'), r.out.lastIndexOf('}') + 1)); return j.metadata && j.metadata.vulnerabilities; } catch { return undefined; } },
  } : null);
}

if (stacks.includes('python')) {
  const temTestes = exists('tests') || exists('test') || walk(['.']).some((f) => /(^|[\\/])test_[^\\/]*\.py$|_test\.py$/.test(f));
  exec('testes', 'python', py && temTestes && pyMod('pytest') ? { cmd: py, args: ['-m', 'pytest', '-q', '-x', '--no-header'], label: 'pytest -q -x',
    interpret: (r, s) => (r.code === 5 ? 'nao-configurado' : s) } : null); // 5 = nenhum teste coletado
  exec('tipos', 'python', py && /\[tool\.mypy\]/.test(pyproject) || exists('mypy.ini') ? (pyMod('mypy') ? { cmd: py, args: ['-m', 'mypy', '.'], label: 'mypy .' } : null)
    : py && /\[tool\.pyright\]/.test(pyproject) && has('pyright') ? { cmd: 'pyright', args: [], label: 'pyright' } : null);
  exec('lint', 'python', py && (/\[tool\.ruff/.test(pyproject) || exists('ruff.toml') || exists('.ruff.toml')) && pyMod('ruff') ? { cmd: py, args: ['-m', 'ruff', 'check', '.'], label: 'ruff check .' }
    : py && (exists('.flake8') || /\[flake8\]/.test(exists('setup.cfg') ? fs.readFileSync('setup.cfg', 'utf8') : '')) && pyMod('flake8') ? { cmd: py, args: ['-m', 'flake8'], label: 'flake8' } : null);
  exec('audit', 'python', has('pip-audit') ? { cmd: 'pip-audit', args: exists('requirements.txt') ? ['-r', 'requirements.txt'] : [], label: 'pip-audit',
    interpret: (r, s) => (/ConnectionError|Max retries|Name or service not known|getaddrinfo/i.test(r.out) ? 'nao-verificado' : s) } : null);
}

if (stacks.includes('go')) {
  exec('testes', 'go', has('go') ? { cmd: 'go', args: ['test', './...'], label: 'go test ./...' } : null);
  exec('tipos', 'go', has('go') ? { cmd: 'go', args: ['vet', './...'], label: 'go vet ./...' } : null);
  exec('lint', 'go', has('golangci-lint') ? { cmd: 'golangci-lint', args: ['run'], label: 'golangci-lint run' } : null);
  exec('audit', 'go', has('govulncheck') ? { cmd: 'govulncheck', args: ['./...'], label: 'govulncheck ./...' } : null);
}

if (stacks.includes('rust')) {
  exec('testes', 'rust', has('cargo') ? { cmd: 'cargo', args: ['test', '--quiet'], label: 'cargo test' } : null);
  exec('tipos', 'rust', has('cargo') ? { cmd: 'cargo', args: ['check', '--quiet'], label: 'cargo check' } : null);
  exec('lint', 'rust', has('cargo') && run('cargo', ['clippy', '--version'], { timeout: 20000 }).code === 0 ? { cmd: 'cargo', args: ['clippy', '--quiet', '--', '-D', 'warnings'], label: 'cargo clippy' } : null);
  exec('audit', 'rust', has('cargo-audit') ? { cmd: 'cargo', args: ['audit'], label: 'cargo audit' } : null);
}

if (!stacks.length) console.error('  nenhuma stack reconhecida (package.json, pyproject.toml, requirements.txt, go.mod, Cargo.toml). So a varredura roda.');

// ---------- varredura do codigo ----------
const CODE = /\.(m?[jt]sx?|cjs|cts|mts|py|go|rs|rb|php|java|kt|cs|sql|ya?ml|toml|ini|cfg|conf|properties|sh|ps1|tf)$|(^|[\\/])\.env(\.[\w.-]+)?$/i;
const TEST = /(^|[\\/])(tests?|__tests__|spec|fixtures?|testdata)[\\/]|\.(test|spec)\.[a-z]+$|(^|[\\/])test_[^\\/]+\.py$|_test\.(py|go)$/i;
const ENV_OK = /\.env\.(example|sample|template|dist)$/i;

// Segredos: so padroes de alta precisao. O valor NUNCA vai para a saida.
const SECRETS = [
  ['chave-aws', /\bAKIA[0-9A-Z]{16}\b/],
  ['token-github', /\bgh[pousr]_[A-Za-z0-9]{36,}\b|\bgithub_pat_[A-Za-z0-9_]{60,}\b/],
  ['chave-openai/anthropic', /\bsk-(?:ant-|proj-)?[A-Za-z0-9_-]{32,}\b/],
  ['chave-stripe', /\b[rs]k_live_[A-Za-z0-9]{20,}\b/],
  ['token-slack', /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/],
  ['chave-google', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['chave-privada', /-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/],
  ['senha-em-url', /\b[a-z][a-z0-9+.-]*:\/\/[^\s:/@'"]+:[^\s@'"$<{]{3,}@[^\s'"]+/i],
  ['segredo-literal', /\b(?:password|passwd|pwd|secret|api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret|senha)\b["']?\s*[:=]\s*["'][^"'\s$<{]{8,}["']/i],
];
const PLACEHOLDER = /(?:x{4,}|\*{3,}|changeme|change_me|example|exemplo|placeholder|your[_-]|seu[_-]|<[^>]+>|dummy|fake|test(?:ing)?[_-]?|redacted|\.\.\.)/i;

const DEBUG = [
  ['console.log', /^\s*console\.(log|debug|dir|trace)\(/, /\.(m?[jt]sx?|cjs|cts|mts)$/i],
  ['debugger', /^\s*debugger\s*;?\s*$/, /\.(m?[jt]sx?|cjs|cts|mts)$/i],
  ['print()', /^\s*print\(/, /\.py$/i],
  ['breakpoint/pdb', /^\s*(breakpoint\(\)|import i?pdb|i?pdb\.set_trace\(\))/, /\.py$/i],
  ['fmt.Println', /^\s*fmt\.Print(ln|f)?\(/, /\.go$/i],
  ['dbg!', /\bdbg!\(/, /\.rs$/i],
  ['var_dump/dd', /^\s*(var_dump|dd|dump)\(/, /\.php$/i],
];
const CONFLICT = /^(<{7}|>{7})( |$)|^={7}$/;

const SUSPEITAS = [
  ['sql-montado-com-string', /\b(SELECT|INSERT|UPDATE|DELETE)\b[^;\n]*(\$\{|["'`]\s*\+\s*\w|\bf["']|%\s*\(|\.format\()/i],
  ['catch-vazio', /catch\s*(\([^)]*\))?\s*\{\s*\}|except(\s+[\w.,() ]+)?\s*:\s*pass\b|if err != nil \{\s*\}/],
  ['http-sem-timeout', /\brequests\.(get|post|put|patch|delete|request)\((?![^)]*timeout)|\bhttpx\.(get|post|put|patch|delete)\((?![^)]*timeout)|http\.Get\(/],
  ['todo-novo', /\b(TODO|FIXME|XXX|HACK)\b/],
  ['cors-aberto', /Access-Control-Allow-Origin['"]?\s*[,:]\s*['"]\*['"]|cors\(\s*\)|origins?\s*[:=]\s*\[?\s*['"]\*['"]/i],
  ['verificacao-tls-desligada', /verify\s*=\s*False|rejectUnauthorized\s*:\s*false|InsecureSkipVerify\s*:\s*true|NODE_TLS_REJECT_UNAUTHORIZED/],
  ['eval/exec', /(?<![\w.])(eval|exec)\(|new Function\(|child_process.*exec\(|shell\s*=\s*True/],
];

let modo, arquivos, linhas = new Map();
const changed = o.full ? null : changedFiles(base);
if (changed) { modo = `diff contra ${base}`; arquivos = changed; linhas = addedLines(base); }
else { modo = o.full ? 'projeto inteiro (--full)' : 'projeto inteiro (sem git)'; arquivos = walk(list(o.src, ['.'])); }
arquivos = arquivos.filter((f) => CODE.test(f) && !/(^|[\\/])(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|poetry\.lock|Cargo\.lock|go\.sum)$/.test(f) && !/[\\/]?out[\\/]check-backend\.json$/.test(f));

const segredos = [], debug = [], conflitos = [], suspeitas = [];
if (!skip.has('varredura')) {
  for (const f of arquivos) {
    let txt; try { txt = fs.readFileSync(f, 'utf8'); } catch { continue; }
    if (txt.includes('\u0000')) continue; // binario
    const novas = linhas.get(f); // undefined = arquivo novo/nao rastreado/sem git -> todas as linhas
    const ehTeste = TEST.test(f), ehEnv = /(^|[\\/])\.env/i.test(f) && !ENV_OK.test(f);
    if (ehEnv) {
      const ign = exists('.gitignore') && /^\s*\.env\b/m.test(fs.readFileSync('.gitignore', 'utf8'));
      if (!ign) segredos.push({ at: f, regra: 'arquivo-.env-fora-do-gitignore' });
      continue;
    }
    const limpa = (l) => (SECRETS.some(([, re]) => re.test(l)) ? '(linha omitida: parece ter segredo)' : l.trim().slice(0, 120));
    txt.split(/\r?\n/).forEach((l, i) => {
      const n = i + 1;
      if (novas && !novas.has(n)) return;
      const at = `${f}:${n}`;
      if (CONFLICT.test(l)) conflitos.push({ at });
      for (const [regra, re] of SECRETS) {
        const m = l.match(re);
        if (m && !PLACEHOLDER.test(m[0]) && !/process\.env|os\.environ|getenv|env\(/.test(l)) { segredos.push({ at, regra }); break; }
      }
      if (!ehTeste) for (const [regra, re, ext] of DEBUG) if (ext.test(f) && re.test(l) && !/\b(noqa|eslint-disable|nolint)\b|contrato:ok/.test(l)) { debug.push({ at, regra, linha: limpa(l) }); break; }
      if (!/contrato:ok/.test(l)) for (const [regra, re] of SUSPEITAS) if (re.test(l) && !(regra === 'eval/exec' && /\.(ya?ml|toml|ini|cfg)$/i.test(f))) suspeitas.push({ at, regra, linha: limpa(l) });
    });
  }
}

// ---------- tetos de nota ----------
const caps = {};
const cap = (crit, motivo) => (caps[crit] ||= []).push(motivo);
const naoVerificado = [];
for (const e of etapas) {
  const tag = `${e.etapa} (${e.stack})`;
  if (e.status === 'falhou') {
    if (e.etapa === 'testes') cap('correcao', `${tag}: ${e.timeout ? 'estourou o tempo' : 'falhou'}`);
    if (e.etapa === 'tipos') { cap('correcao', `${tag}: erro de tipo`); cap('manutencao', `${tag}: erro de tipo`); }
    if (e.etapa === 'lint') cap('manutencao', `${tag}: lint falhou`);
    if (e.etapa === 'audit') cap('seguranca', `${tag}: dependencia com vulnerabilidade alta/critica`);
  }
  if (e.status === 'nao-verificado') naoVerificado.push(`${tag}: nao deu para verificar (offline?)`);
}
// sem nenhum teste rodando = correcao nao verificada -> teto 6
if (stacks.length && !etapas.some((e) => e.etapa === 'testes' && e.status === 'passou') && !etapas.some((e) => e.etapa === 'testes' && e.status === 'falhou')) {
  if (!skip.has('testes')) cap('correcao', 'nenhum teste configurado: correcao nao verificada');
}
if (segredos.length) cap('seguranca', `${segredos.length} segredo(s) no codigo alterado`);
if (debug.length) cap('manutencao', `${debug.length} sobra(s) de debug`);
if (debug.some((d) => /console\.log|print|fmt\.Print/.test(d.regra))) cap('observabilidade', 'saida de debug no lugar de log estruturado');
if (conflitos.length) { cap('correcao', `${conflitos.length} marcador(es) de conflito de merge`); cap('manutencao', 'conflito de merge nao resolvido'); }

const report = {
  data: new Date().toISOString(), stacks, modo, arquivosVarridos: arquivos.length,
  tetos: Object.fromEntries(Object.keys(caps).map((k) => [k, 6])), motivos: caps,
  etapas, segredos, debug, conflitos, suspeitas, naoVerificado,
};
mkdir(path.dirname(outFile));
fs.writeFileSync(outFile, JSON.stringify(report, null, 2));

// ---------- resumo ----------
const L = (s) => console.log(s);
L('\nCONTRATO DE BACKEND — checagens automaticas\n');
L(`stack ............ ${stacks.join(', ') || 'nao reconhecida'}`);
L(`varredura ........ ${modo}, ${arquivos.length} arquivo(s)`);
L('');
for (const e of etapas) {
  L(`${(e.etapa + ' (' + e.stack + ')').padEnd(18, '.')} ${e.status}${e.comando ? '  [' + e.comando + ']' : ''}`);
  if (e.status === 'falhou' && e.saida) L(e.saida.split('\n').slice(-8).map((s) => '    | ' + s).join('\n'));
}
const show = (nome, arr, fmt) => L(`${nome.padEnd(18, '.')} ${arr.length ? arr.length + '\n' + arr.slice(0, 10).map((x) => '  ' + fmt(x)).join('\n') + (arr.length > 10 ? `\n  (+${arr.length - 10})` : '') : 'ok'}`);
L('');
show('segredos', segredos, (x) => `${x.at}  ${x.regra}  (valor omitido)`);
show('sobras de debug', debug, (x) => `${x.at}  ${x.regra}`);
show('conflito de merge', conflitos, (x) => x.at);
show('suspeitas', suspeitas, (x) => `${x.at}  ${x.regra}`);
if (suspeitas.length) L('  (suspeitas nao limitam nota: o avaliador decide se procedem; marque falso positivo com comentario "contrato:ok")');
if (naoVerificado.length) L(`\nnao verificado ... \n${naoVerificado.map((x) => '  ' + x).join('\n')}`);
L('\nTETOS DE NOTA');
if (!Object.keys(caps).length) L('  nenhum — todas as checagens passaram');
for (const [k, v] of Object.entries(caps)) L(`  ${k} <= 6\n${v.slice(0, 4).map((m) => '    - ' + m).join('\n')}${v.length > 4 ? `\n    (+${v.length - 4})` : ''}`);
L(`\nrelatorio: ${path.relative(process.cwd(), outFile)}\n`);
process.exit(Object.keys(caps).length ? 1 : 0);
