#!/usr/bin/env node
// 只有在 Eric 打字同意「修改學生紀錄傳輸」之後才可以執行。有效 2 小時。
import fs from 'node:fs';
import path from 'node:path';
import { repoRoot } from './patterns.mjs';
const root = repoRoot();
const hours = Number(process.argv[2] || 2);
fs.mkdirSync(path.join(root, '.claude'), { recursive: true });
fs.writeFileSync(path.join(root, '.claude', 'record-guard-unlock'), String(Date.now() + hours * 3600e3));
console.log(`record-guard 已暫時解鎖 ${hours} 小時。改完請跑：node tools/record-guard/check-record-paths.mjs --update`);
