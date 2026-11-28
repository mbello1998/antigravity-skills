#!/usr/bin/env node
// Antes/depois das rotas da API: status, formato da resposta (chaves e tipos, nunca valores) e latencia.
//
//   node probe.mjs --url http://localhost:3000 --routes "GET /health,GET /users/1" --label before
//   # ... fazer as mudancas ...
//   node probe.mjs --url http://localhost:3000 --routes "GET /health,GET /users/1" --label after
//   node probe.mjs --compare out/probe/before.json out/probe/after.json
//
// Rotas: --routes "METODO /caminho,..." (metodo opcional, padrao GET) ou --routes-file rotas.json
//        com [{ "method": "POST", "path": "/x", "body": {...}, "headers": {...} }].
// Opcoes: --n <requisicoes por rota> (padrao 20, +2 de aquecimento), --header "Nome: valor" (repetir com ;),
//         --timeout <ms> (padrao 10000), --label (padrao run), --out <pasta> (padrao out/probe),
//         --limiar <pct> regressao de p95 (padrao 25), --allow-write (libera POST/PUT/PATCH/DELETE),
//         --allow-remote (libera URL que nao e localhost)
//
// Seguranca: so GET/HEAD/OPTIONS por padrao; so localhost por padrao. Cabecalhos nao vao para o JSON.
// --compare sai com codigo 1 se houver mudanca que quebra contrato ou regressao de latencia.

import fs from 'node:fs';
import path from 'node:path';
import { args, list, mkdir, readJson, isLocal } from './_lib.mjs';

const o = args();
const L = (s) => console.log(s);

// ---------- formato da resposta ----------
// objeto -> { chave: formato }, array -> [formato do 1o item], primitivo -> nome do tipo
const shape = (v, d = 0) => {
  if (d > 6) return '...';
  if (v === null) return 'null';
  if (Array.isArray(v)) return v.length ? [shape(v[0], d + 1)] : ['vazio'];
  if (typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k], d + 1)]));
  return typeof v;
};
// achata em caminhos: { "user.id": "number", "items[]": "array", "items[].name": "string" }
const flat = (s, p = '$', acc = {}) => {
  if (Array.isArray(s)) { acc[p] = 'array'; if (s[0] !== 'vazio') flat(s[0], p + '[]', acc); else acc[p + '[]'] = 'vazio'; }
  else if (s && typeof s === 'object') { acc[p] = 'object'; for (const k of Object.keys(s)) flat(s[k], `${p}.${k}`, acc); }
  else acc[p] = s;
  return acc;
};
const pct = (arr, q) => { if (!arr.length) return null; const a = [...arr].sort((x, y) => x - y); return Math.round(a[Math.min(a.length - 1, Math.ceil(q * a.length) - 1)] * 10) / 10; };

// ---------- comparar ----------
if (o.compare) {
  const [fa, fb] = [o.compare, o._[0]].map(String);
  const A = readJson(fa), B = readJson(fb);
  if (!A || !B) { console.error('Uso: --compare out/probe/before.json out/probe/after.json'); process.exit(2); }
  const limiar = Number(o.limiar) || 25;
  const rotas = [...new Set([...Object.keys(A.rotas), ...Object.keys(B.rotas)])];
  const res = [];
  for (const r of rotas) {
    const a = A.rotas[r], b = B.rotas[r];
    const item = { rota: r, quebra: [], aviso: [], info: [] };
    if (!a) { item.info.push('rota nova'); res.push(item); continue; }
    if (!b) { item.quebra.push('rota nao medida no depois'); res.push(item); continue; }
    if (a.status !== b.status) (b.status >= 500 || b.erro ? item.quebra : (Math.floor(a.status / 100) !== Math.floor(b.status / 100) ? item.quebra : item.aviso)).push(`status ${a.status} -> ${b.status ?? b.erro}`);
    if (a.contentType !== b.contentType) item.aviso.push(`content-type ${a.contentType} -> ${b.contentType}`);
    if (a.formato && b.formato) {
      const fa2 = flat(a.formato), fb2 = flat(b.formato);
      // array vazio num dos lados: o formato do item nao da pra comparar
      const sobVazio = (f, k) => Object.keys(f).some((x) => f[x] === 'vazio' && k.startsWith(x));
      for (const k of Object.keys(fa2)) {
        if (fa2[k] === 'vazio' || fb2[k] === 'vazio') continue;
        if (!(k in fb2) && sobVazio(fb2, k)) { if (!item.aviso.some((x) => x.startsWith('array vazio'))) item.aviso.push(`array vazio no depois: formato do item nao verificado (${Object.keys(fb2).filter((x) => fb2[x] === 'vazio').join(', ')})`); continue; }
        if (!(k in fb2)) item.quebra.push(`campo removido: ${k}`);
        else if (fa2[k] !== fb2[k] && !(fa2[k] === 'null' || fb2[k] === 'null')) item.quebra.push(`tipo mudou: ${k} ${fa2[k]} -> ${fb2[k]}`);
        else if (fa2[k] !== fb2[k]) item.aviso.push(`nulabilidade mudou: ${k} ${fa2[k]} -> ${fb2[k]}`);
      }
      for (const k of Object.keys(fb2)) if (!(k in fa2) && fb2[k] !== 'vazio' && !sobVazio(fa2, k)) item.info.push(`campo novo: ${k}`);
    } else if (a.formato && !b.formato) item.quebra.push('resposta deixou de ser JSON');
    if (a.p95 != null && b.p95 != null) {
      const d = b.p95 - a.p95, p = a.p95 ? (d / a.p95) * 100 : 0;
      const txt = `p95 ${a.p95} -> ${b.p95} ms (${p >= 0 ? '+' : ''}${Math.round(p)}%)`;
      if (p > limiar && d > 5) item.aviso.push('REGRESSAO ' + txt); else item.info.push(txt);
    }
    if ((b.falhas || 0) > (a.falhas || 0)) item.quebra.push(`requisicoes com erro: ${a.falhas || 0} -> ${b.falhas}`);
    res.push(item);
  }
  const out = path.join(path.dirname(path.resolve(fb)), 'compare.json');
  const quebras = res.reduce((n, r) => n + r.quebra.length, 0), regress = res.reduce((n, r) => n + r.aviso.filter((x) => x.startsWith('REGRESSAO')).length, 0);
  fs.writeFileSync(out, JSON.stringify({ antes: fa, depois: fb, limiarPct: limiar, quebras, regressoes: regress, rotas: res }, null, 2));
  L('\nCONTRATO DE BACKEND — antes x depois\n');
  for (const r of res) {
    L(r.rota);
    r.quebra.forEach((x) => L(`  QUEBRA  ${x}`));
    r.aviso.forEach((x) => L(`  aviso   ${x}`));
    r.info.forEach((x) => L(`  info    ${x}`));
    if (!r.quebra.length && !r.aviso.length && !r.info.length) L('  igual');
  }
  L(`\n${quebras} quebra(s) de contrato, ${regress} regressao(oes) de latencia`);
  L(`relatorio: ${path.relative(process.cwd(), out)}\n`);
  process.exit(quebras || regress ? 1 : 0);
}

// ---------- medir ----------
if (!o.url || o.url === true) { console.error('Informe --url http://localhost:PORTA'); process.exit(2); }
const base = String(o.url).replace(/\/$/, '');
if (!isLocal(base) && !o['allow-remote']) { console.error(`Recusado: ${base} nao e localhost. Use --allow-remote se for mesmo isso (ex.: staging).`); process.exit(2); }

// Git Bash (MSYS) troca "/rota" por "C:/Program Files/Git/rota" antes de chegar ao Node
const unmsys = (p) => p.replace(/^[a-z]:[\\/](?:program files(?: \(x86\))?[\\/])?git[\\/]?/i, '/').replace(/\\/g, '/');
let rotas;
if (o['routes-file']) rotas = readJson(String(o['routes-file']));
else rotas = list(o.routes, ['GET /']).map((s) => { const m = unmsys(s).match(/^(GET|HEAD|POST|PUT|PATCH|DELETE|OPTIONS)\s+(.+)$/i); return m ? { method: m[1].toUpperCase(), path: m[2] } : { method: 'GET', path: unmsys(s) }; });
if (!Array.isArray(rotas) || !rotas.length) { console.error('--routes-file invalido ou sem rotas'); process.exit(2); }
const mutaveis = rotas.filter((r) => !/^(GET|HEAD|OPTIONS)$/i.test(r.method || 'GET'));
if (mutaveis.length && !o['allow-write']) { console.error(`Recusado: ${mutaveis.map((r) => r.method + ' ' + r.path).join(', ')} altera dados e roda ${Number(o.n) || 20}+ vezes. Use --allow-write (de preferencia contra banco de teste).`); process.exit(2); }

const headers = {};
for (const h of (o.header && o.header !== true ? String(o.header).split(';') : [])) { const i = h.indexOf(':'); if (i > 0) headers[h.slice(0, i).trim()] = h.slice(i + 1).trim(); }
const N = Number(o.n) || 20, T = Number(o.timeout) || 10000;
const label = o.label && o.label !== true ? String(o.label) : 'run';
const outDir = path.resolve(o.out && o.out !== true ? o.out : 'out/probe');

const resultado = { data: new Date().toISOString(), url: base, n: N, rotas: {} };
L(`\nCONTRATO DE BACKEND — medindo ${rotas.length} rota(s) em ${base} (${N}x cada)\n`);
for (const r of rotas) {
  const method = (r.method || 'GET').toUpperCase(), key = `${method} ${r.path}`;
  const init = { method, headers: { ...headers, ...(r.headers || {}) } };
  if (r.body !== undefined) { init.body = typeof r.body === 'string' ? r.body : JSON.stringify(r.body); init.headers['content-type'] ||= 'application/json'; }
  const tempos = []; let status = null, ct = null, formato = null, falhas = 0, erro = null, bytes = null;
  for (let i = 0; i < N + 2; i++) {
    const t0 = performance.now();
    try {
      const res = await fetch(base + (r.path.startsWith('/') ? r.path : '/' + r.path), { ...init, signal: AbortSignal.timeout(T) });
      const txt = await res.text();
      const ms = performance.now() - t0;
      if (i >= 2) tempos.push(ms);
      if (i === 0) {
        status = res.status; ct = (res.headers.get('content-type') || '').split(';')[0] || null; bytes = txt.length;
        if (/json/.test(ct || '') || /^\s*[[{]/.test(txt)) { try { formato = shape(JSON.parse(txt)); } catch {} }
      }
      if (res.status >= 500) falhas++;
    } catch (e) { falhas++; erro = e.name === 'TimeoutError' ? `timeout ${T} ms` : (e.cause && e.cause.code) || e.message; if (i === 0) break; }
  }
  const row = { method, path: r.path, status, contentType: ct, bytes, formato, p50: pct(tempos, 0.5), p95: pct(tempos, 0.95), falhas, erro: status == null ? erro : undefined };
  resultado.rotas[key] = row;
  L(`${key.padEnd(32)} ${status ?? 'ERRO ' + erro}  p50 ${row.p50 ?? '-'} ms  p95 ${row.p95 ?? '-'} ms${falhas ? `  falhas ${falhas}` : ''}${formato ? '' : '  (sem JSON)'}`);
}
mkdir(outDir);
const f = path.join(outDir, `${label}.json`);
fs.writeFileSync(f, JSON.stringify(resultado, null, 2));
L(`\nsalvo: ${path.relative(process.cwd(), f)}\n`);
