// cloud-sync.js — 老師電腦（校內主機）與雲端試算表的自動同步
// 沒網路時什麼都不影響：紀錄照常存在 school.db，網路回來後下一輪自動補傳。
// 用法（server.js）：require('./cloud-sync')(app, db, { seatAllows, port });
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

module.exports = function cloudSync(app, db, { seatAllows, port, dir = __dirname, interval = 60000 }) {
  const CONFIG = path.join(dir, 'cloud-sync-config.json');
  const STATE = path.join(dir, 'cloud-sync-state.json');
  const readJson = (file, fallback) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { return fallback; } };

  let config = readJson(CONFIG, null);
  if (!config) {
    if (fs.existsSync(CONFIG)) { console.warn('[雲端同步] cloud-sync-config.json 格式壞掉，同步暫停'); return; }
    let relayUrl = '';
    try { relayUrl = fs.readFileSync(path.join(dir, 'public', 'sync-client.js'), 'utf8').match(/CLOUD_RELAY_URL = "([^"]*)"/)[1]; } catch (e) { /* 手動填 */ }
    config = { relayUrl, schoolKey: crypto.randomBytes(24).toString('hex') };
    fs.writeFileSync(CONFIG, JSON.stringify(config, null, 2));
    console.log('[雲端同步] 已產生 cloud-sync-config.json，請把裡面的 schoolKey 貼到 Apps Script 的指令碼屬性 SCHOOL_KEY');
  }
  const state = readJson(STATE, { sent: {}, imported: [] });
  const saveState = () => fs.writeFileSync(STATE, JSON.stringify(state));

  async function relay(body) {
    const res = await fetch(config.relayUrl, {
      method: body ? 'POST' : 'GET',
      headers: body ? { 'Content-Type': 'text/plain;charset=utf-8' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(30000)
    });
    const data = await res.json();
    if (!data || !data.success) throw new Error((data && data.message) || '雲端回應失敗');
    return data;
  }

  // 舊版雲端程式不認得校內同步，會把資料（含密鑰）當成一般投遞存起來；所以一定要先確認版本
  let ready = false;
  async function ensureReady() {
    if (ready) return;
    const res = await fetch(`${config.relayUrl}?action=schoolVer`, { signal: AbortSignal.timeout(30000) });
    const data = await res.json();
    if (!data || data.school !== 1) throw new Error('雲端的 Apps Script 還沒更新成新版');
    ready = true;
  }

  // 校 → 雲：只傳有變動的學生。不傳姓名。
  async function push() {
    const changed = [];
    const scoresOf = db.prepare(`SELECT sc.date, sc.category, sc.sub_category, sc.best_score, sc.wpm, sc.accuracy, sc.time_str, sc.net_score
      FROM scores sc JOIN students s ON s.id = sc.student_id WHERE s.student_number = ? ORDER BY sc.date DESC LIMIT 50`);
    const saveOf = db.prepare(`SELECT g.save_json FROM game_saves g JOIN students s ON s.id = g.student_id
      WHERE s.student_number = ? ORDER BY g.updated_at DESC LIMIT 1`);
    const numbers = db.prepare(`SELECT DISTINCT student_number FROM students
      WHERE student_number IS NOT NULL AND student_number != '' AND student_number NOT LIKE 'COMP-%'`).all();
    for (const { student_number: no } of numbers) {
      const scores = scoresOf.all(no);
      const row = saveOf.get(no);
      let save = null;
      try { save = row ? JSON.parse(row.save_json) : null; } catch (e) { /* 壞掉的存檔不傳 */ }
      if (!save && !scores.length) continue;
      const item = { studentNumber: String(no), save, scores };
      const hash = crypto.createHash('sha1').update(JSON.stringify(item)).digest('hex');
      if (state.sent[no] !== hash) changed.push({ item, hash });
    }
    for (let i = 0; i < changed.length; i += 20) {
      const batch = changed.slice(i, i + 20);
      await relay({ action: 'schoolPush', key: config.schoolKey, students: batch.map(c => c.item) });
      batch.forEach(c => { state.sent[c.item.studentNumber] = c.hash; });
      saveState();
    }
    if (changed.length) console.log(`[雲端同步] 已上傳 ${changed.length} 位學生的紀錄`);
  }

  // 雲 → 校：在家練習的資料自動匯入（取代手動按「從雲端匯入」）
  async function pull() {
    const items = (await relay()).items || [];
    const done = [];
    for (const item of items) {
      const id = `${item.rowIndex}|${item.receivedAt}`;
      if (!state.imported.includes(id)) {
        let payload;
        try { payload = JSON.parse(item.payload); } catch (e) { continue; }
        const res = await fetch(`http://127.0.0.1:${port}/sync-import`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
        });
        if (!res.ok) continue;   // 例如名單沒有這個學號：留在雲端，下次再試
        state.imported = state.imported.concat(id).slice(-5000);
        saveState();
      }
      done.push(item.rowIndex);
    }
    if (done.length) await relay({ action: 'markDone', rowIndexes: done });
  }

  let running = false, lastError = '';
  async function tick() {
    if (running || !config.relayUrl) return;
    running = true;
    try {
      await pull();
      await ensureReady();
      await push();
      lastError = '';
    } catch (err) {
      if (err.message !== lastError) console.warn(`[雲端同步] 暫時無法同步（${err.message}），稍後自動再試`);
      lastError = err.message;
    } finally { running = false; }
  }

  // 教室座位（IP＋學號）核對通過，才發手機綁定碼
  app.post('/bind-code', async (req, res) => {
    try {
      const no = String((req.body || {}).studentNumber || '').trim();
      const student = db.prepare('SELECT * FROM students WHERE student_number = ? ORDER BY year DESC').get(no);
      if (!student || !seatAllows(req, student)) return res.status(403).json({ success: false, message: '這台電腦的座位與學號對不上' });
      const code = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
      await ensureReady();
      await relay({ action: 'schoolCode', key: config.schoolKey, studentNumber: no, code });
      res.json({ success: true, code });
      tick();
    } catch (err) {
      console.warn('[雲端同步] 綁定碼失敗：', err.message);
      res.status(503).json({ success: false, message: '目前連不到雲端，請有網路時再試' });
    }
  });

  setTimeout(tick, 5000).unref();
  setInterval(tick, interval).unref();
  return { tick };
};
