#!/usr/bin/env node
// PostToolUse hook：每次改完 .js / .html，自動做語法檢查。壞了就馬上告訴 Claude（exit 2），不用等學生發現。
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
let ev = {}; try { ev = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch { process.exit(0); }
const f = (ev.tool_input || {}).file_path;
if (!f || !fs.existsSync(f)) process.exit(0);
const ext = path.extname(f).toLowerCase();
const check = (code, label) => {
  const tmp = path.join(os.tmpdir(), 'pec-' + process.pid + '-' + Math.random().toString(36).slice(2) + '.js');
  fs.writeFileSync(tmp, code);
  try { execFileSync(process.execPath, ['--check', tmp], { stdio: ['ignore', 'pipe', 'pipe'] }); return null; }
  catch (e) { return `${label}：\n` + String(e.stderr || e.message).replace(new RegExp(tmp.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), path.basename(f)).split('\n').filter(l => l.trim() && !/^\s+at /.test(l)).slice(0, 5).join('\n'); }
  finally { try { fs.unlinkSync(tmp); } catch {} }
};
const errs = [];
if (ext === '.js' || ext === '.mjs') {
  const src = fs.readFileSync(f, 'utf8');
  if (!/^\s*(import|export)\s/m.test(src)) { const e = check(src, path.basename(f)); if (e) errs.push(e); }
} else if (ext === '.html' || ext === '.htm') {
  const html = fs.readFileSync(f, 'utf8');
  let i = 0;
  for (const m of html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi)) {
    i++;
    const attrs = m[1] || '';
    if (/\bsrc=/.test(attrs) || /type=["'](module|text\/template|application\/(ld\+)?json|text\/x-)/i.test(attrs)) continue;
    if (!m[2].trim()) continue;
    const e = check(m[2], `${path.basename(f)} 第 ${i} 段 <script>`); if (e) errs.push(e);
  }
}
if (errs.length) { process.stderr.write('⚠️ 語法檢查沒過，請馬上修好：\n' + errs.join('\n\n') + '\n'); process.exit(2); }
process.exit(0);
