#!/usr/bin/env node
// SessionStart hook：開工時告訴 Claude「書櫃（GitHub main）有沒有新東西」與保護規則，避免拿舊版改、合併打架。
import { execFileSync } from 'node:child_process';
const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const git = (...a) => { try { return execFileSync('git', a, { cwd: root, encoding: 'utf8', timeout: 15000, stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
git('fetch', '-q', 'origin', 'main');
const branch = git('rev-parse', '--abbrev-ref', 'HEAD');
const behind = git('rev-list', '--count', 'HEAD..origin/main');
const dirty = git('status', '--porcelain').split('\n').filter(Boolean).length;
const lines = ['[elearning 開工提醒]'];
lines.push(`目前分支 ${branch || '?'}；比 origin/main 落後 ${behind || '?'} 個 commit；未存檔變更 ${dirty} 個。`);
if (Number(behind) > 0) lines.push('→ 先 `git pull --rebase origin main` 拿最新版再改（別的對話可能剛上線過東西）。');
lines.push('→ 學生紀錄傳輸程式受 record-guard 保護，規則見 CLAUDE.md「鐵則 1」。');
console.log(lines.join('\n'));
