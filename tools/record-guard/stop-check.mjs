#!/usr/bin/env node
// Stop hook：Claude 要收工前，確認這次沒改壞學生紀錄傳輸。沒過就請它先修好（只擋一次，避免無限迴圈）。
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { repoRoot } from './patterns.mjs';
let ev = {}; try { ev = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch {}
const root = repoRoot();
try {
  execFileSync(process.execPath, [path.join(root, 'tools/record-guard/check-record-paths.mjs'), '--changed'], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' });
  process.exit(0);
} catch (e) {
  const msg = (e.stderr || e.stdout || String(e)).toString();
  if (ev.stop_hook_active) { process.stderr.write(msg); process.exit(0); }
  process.stderr.write(msg + '\n收工前請先還原，再告訴 Eric 結果。\n');
  process.exit(2);
}
