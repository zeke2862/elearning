#!/usr/bin/env node
// 檢查學生紀錄傳輸程式有沒有被改掉。
//   node tools/record-guard/check-record-paths.mjs            全部檢查（CI 用）
//   node tools/record-guard/check-record-paths.mjs --changed  只查這次改過的檔（Stop hook 用，快）
//   node tools/record-guard/check-record-paths.mjs --update   Eric 同意改傳輸後，重建基準檔
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { repoRoot, protectedLines, missingLines, sha, CORE_FILES, SCAN_EXT, SKIP_DIRS } from './patterns.mjs';

const root = repoRoot();
const LOCK = path.join(root, 'tools', 'record-guard', 'record-paths.lock.json');
const args = new Set(process.argv.slice(2));

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('.') && ent.name !== '.') { if (ent.isDirectory()) continue; }
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) { if (!SKIP_DIRS.has(ent.name)) walk(p, out); }
    else if (SCAN_EXT.has(path.extname(ent.name).toLowerCase())) out.push(p);
  }
  return out;
}
const relOf = p => path.relative(root, p).split(path.sep).join('/');

function snapshot(files) {
  const snap = { core: {}, lines: {} };
  for (const f of CORE_FILES) {
    const p = path.join(root, f);
    if (fs.existsSync(p)) snap.core[f] = sha(fs.readFileSync(p));
  }
  for (const p of files) {
    let t; try { t = fs.readFileSync(p, 'utf8'); } catch { continue; }
    const ls = protectedLines(t);
    if (ls.length) snap.lines[relOf(p)] = ls;
  }
  return snap;
}

if (args.has('--update')) {
  const snap = snapshot(walk(root));
  snap.generated = new Date().toISOString();
  fs.writeFileSync(LOCK, JSON.stringify(snap, null, 1) + '\n');
  console.log(`已更新基準：${Object.keys(snap.core).length} 個核心檔、${Object.keys(snap.lines).length} 個檔案的傳輸程式行。`);
  process.exit(0);
}

if (!fs.existsSync(LOCK)) { console.log('沒有基準檔 record-paths.lock.json，先跑 --update。'); process.exit(0); }
const lock = JSON.parse(fs.readFileSync(LOCK, 'utf8'));

let targets = null;
if (args.has('--changed')) {
  const names = new Set();
  const git = (...a) => { try { return execFileSync('git', ['-c', 'core.quotepath=off', ...a], { cwd: root, encoding: 'utf8' }); } catch { return ''; } };
  for (const s of [git('diff', '--name-only', 'HEAD'), git('diff', '--name-only', '--cached'), git('diff', '--name-only', '@{u}...HEAD')])
    s.split('\n').filter(Boolean).forEach(n => names.add(n));
  targets = names;
}

const problems = [];
for (const [f, h] of Object.entries(lock.core || {})) {
  if (targets && !targets.has(f)) continue;
  const p = path.join(root, f);
  if (!fs.existsSync(p)) problems.push(`核心傳輸檔不見了：${f}`);
  else if (sha(fs.readFileSync(p)) !== h) problems.push(`核心傳輸檔被改過：${f}`);
}
for (const [f, ls] of Object.entries(lock.lines || {})) {
  if (targets && !targets.has(f)) continue;
  const p = path.join(root, f);
  if (!fs.existsSync(p)) { problems.push(`有傳輸程式的檔案不見了：${f}`); continue; }
  const miss = missingLines(ls, fs.readFileSync(p, 'utf8'));
  if (miss.length) problems.push(`${f} 少了 ${miss.length} 行傳輸程式，例如：${miss[0].slice(0, 140)}`);
}

if (problems.length) {
  console.error('⛔ 學生紀錄傳輸檢查沒通過：\n- ' + problems.join('\n- '));
  console.error('請把這些行還原（git diff 對照）。只有 Eric 打字同意改傳輸時，才可以跑 --update。');
  process.exit(1);
}
console.log(`✅ 學生紀錄傳輸檢查通過（${targets ? '本次改動的檔案' : Object.keys(lock.lines).length + ' 個檔案＋' + Object.keys(lock.core).length + ' 個核心檔'}）`);
