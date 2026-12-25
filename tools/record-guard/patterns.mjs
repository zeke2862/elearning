// 學生紀錄傳輸保護：共用規則（record-guard）
// 「紀錄傳輸」= 把學生成績、存檔、回饋、作品送到 Google 試算表 / Apps Script / Supabase / 學校主機的程式。
// 這裡列出的檔案與程式行，Claude 不可以在沒有 Eric 打字同意的情況下修改或刪除。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

// 整個檔案都受保護（核心郵差）
export const CORE_FILES = [
  'sync-client.js',
  '雲端同步-Code.gs',
  'math/JB2/report.js',
  'math/JB2/jb2-sync.js',
  'math/JB2/report-apps-script.gs',
  'math/JB2/jb2-feedback.js',
  'math/math-game-common.js',
  'cartridge/learn/learn-cloud.js',
  'cartridge/learn/learn-recorder.js',
];

// 任何檔案裡，符合這些樣式的「那一行」受保護（可以在旁邊加東西，但這行要原封不動）
export const LINE_PATTERNS = [
  /script\.google\.com\/macros/,
  /[a-z0-9]{8,}\.supabase\.co/,
  /sendBeacon/,
  /\b(CLOUD_RELAY_URL|KEYAGENT_SCHOOL_HOST|REPORT_URL|RELAY_URL|GAS_URL|SUPABASE_URL|SUPABASE_ANON_KEY)\b/,
  /<script[^>]+src=["'][^"']*(sync-client|report|jb2-sync|jb2-feedback|learn-cloud|learn-recorder|math-game-common)\.js/,
  /\bkeyagent[A-Z]\w*\s*\(/,
  /\bfinishRound\s*\(/,
  /\bGAME_KEY\s*[=:]/,
  /fetch\([^)]*(submit|sync|report|feedback|save-|get-save|sync-import)/i,
];

export const SCAN_EXT = new Set(['.js', '.mjs', '.html', '.htm', '.gs']);
export const SKIP_DIRS = new Set(['node_modules', '.git', 'vendor', 'tools', '.claude', 'android-app']);

export function repoRoot() {
  let d = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  for (let i = 0; i < 12; i++) {
    if (fs.existsSync(path.join(d, 'sync-client.js')) && fs.existsSync(path.join(d, '.git'))) return d;
    const up = path.dirname(d); if (up === d) break; d = up;
  }
  return process.env.CLAUDE_PROJECT_DIR || process.cwd();
}

export function rel(root, p) {
  const abs = path.isAbsolute(p) ? p : path.join(root, p);
  return path.relative(root, abs).split(path.sep).join('/');
}

export function isCore(relPath) { return CORE_FILES.includes(relPath); }

export function protectedLines(text) {
  const out = [];
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim();
    if (line && LINE_PATTERNS.some(re => re.test(line))) out.push(line);
  }
  return out;
}

export function sha(text) { return crypto.createHash('sha256').update(text).digest('hex').slice(0, 16); }

// 回傳 old 裡有、但 new 裡少掉的保護行（依次數比對）
export function missingLines(oldLines, newText) {
  const have = new Map();
  for (const l of protectedLines(newText)) have.set(l, (have.get(l) || 0) + 1);
  const miss = [];
  for (const l of oldLines) {
    const n = have.get(l) || 0;
    if (n > 0) have.set(l, n - 1); else miss.push(l);
  }
  return miss;
}

export function unlocked(root) {
  if (process.env.RECORD_GUARD_OFF === '1') return true;
  const f = path.join(root, '.claude', 'record-guard-unlock');
  try {
    const until = Number(fs.readFileSync(f, 'utf8').trim());
    return Number.isFinite(until) && Date.now() < until;
  } catch { return false; }
}

export const UNLOCK_HELP =
  '這是「學生紀錄傳輸」程式（Eric 的鐵則：不能影響學生紀錄傳輸）。\n' +
  '請不要改它，改用別的做法完成工作。\n' +
  '如果真的非改不可：先停下來，用一句話告訴 Eric 要改哪一行、為什麼；' +
  '只有 Eric 在對話裡打字同意後，才可執行 `node tools/record-guard/unlock.mjs`（有效 2 小時），' +
  '改完務必跑 `node tools/record-guard/check-record-paths.mjs --update` 並回報。';
