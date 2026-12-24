#!/usr/bin/env node
// PreToolUse hook：擋下會改到學生紀錄傳輸的編輯。exit 2 = 擋下並把原因告訴 Claude。
import fs from 'node:fs';
import path from 'node:path';
import { repoRoot, rel, isCore, protectedLines, missingLines, unlocked, CORE_FILES, UNLOCK_HELP } from './patterns.mjs';

let input = '';
try { input = fs.readFileSync(0, 'utf8'); } catch {}
let ev = {}; try { ev = JSON.parse(input || '{}'); } catch { process.exit(0); }
const root = repoRoot();
if (unlocked(root)) process.exit(0);
const tool = ev.tool_name || '';
const ti = ev.tool_input || {};

function block(msg) { process.stderr.write('⛔ record-guard：' + msg + '\n' + UNLOCK_HELP + '\n'); process.exit(2); }
const unlockFile = '.claude/record-guard-unlock';

if (tool === 'Bash') {
  const cmd = String(ti.command || '');
  if (cmd.includes('record-guard-unlock') && !cmd.includes('unlock.mjs')) block('不可以直接建立解鎖檔。');
  if (/RECORD_GUARD_OFF/.test(cmd)) block('不可以自行關閉保護。');
  const risky = /(\bsed\s+[^|;&]*-i|\bperl\s+[^|;&]*-p?i|\brm\b|\bmv\b|\btee\b|git\s+(checkout|restore|rm|mv)\b|\btruncate\b|python[0-9.]*\s+-c|node\s+-e)/;
  for (const f of CORE_FILES) {
    const b = path.basename(f).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const named = cmd.includes(path.basename(f));
    const redirected = new RegExp('>>?\\s*["\']?[^\\s"\'|;&]*' + b).test(cmd);
    const copiedOnto = new RegExp('\\bcp\\b[^|;&]*\\s["\']?[^\\s"\'|;&]*' + b + '["\']?\\s*($|[|;&])').test(cmd);
    if (redirected || copiedOnto || (named && risky.test(cmd))) block(`這個指令會碰到核心傳輸檔 ${f}。`);
  }
  process.exit(0);
}

if (!['Edit', 'MultiEdit', 'Write', 'NotebookEdit'].includes(tool)) process.exit(0);
const file = ti.file_path || ti.notebook_path;
if (!file) process.exit(0);
const r = rel(root, file);
if (r.startsWith('..')) process.exit(0);            // 不在 elearning 裡
if (r === unlockFile) block('不可以直接寫解鎖檔。');
if (isCore(r)) block(`${r} 是核心傳輸檔（郵差），整個檔案都受保護。`);

let oldText = null;
try { oldText = fs.readFileSync(path.join(root, r), 'utf8'); } catch { process.exit(0); } // 新檔案：放行
const oldLines = protectedLines(oldText);
if (!oldLines.length) process.exit(0);

let newText;
if (tool === 'Write') newText = String(ti.content || '');
else {
  const edits = tool === 'MultiEdit' ? (ti.edits || []) : [{ old_string: ti.old_string, new_string: ti.new_string, replace_all: ti.replace_all }];
  newText = oldText;
  for (const e of edits) {
    if (typeof e.old_string !== 'string') continue;
    newText = e.replace_all ? newText.split(e.old_string).join(e.new_string ?? '') : newText.replace(e.old_string, () => e.new_string ?? '');
  }
}
const miss = missingLines(oldLines, newText);
if (miss.length) {
  block(`這次修改會改掉 ${r} 裡 ${miss.length} 行紀錄傳輸程式，例如：\n  ${miss.slice(0, 3).map(s => s.slice(0, 160)).join('\n  ')}\n可以在旁邊加程式，但這些行要一字不改地留著。`);
}
process.exit(0);
