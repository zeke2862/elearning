(function (w) {
  'use strict';
  const legacyKey = (w.CART_CFG && w.CART_CFG.storageKey) || 'cartridge_v1';
  const learningKey = (w.LEARN_CFG && w.LEARN_CFG.storageKey) || 'learn_v1';
  const metaKey = 'cart_backup_meta';                       // 只記「最後備份時間」，本身不列入備份
  /* 其他會存進 localStorage 的東西（休息小遊戲的勝場、每日次數、最佳成績、教學已看過）：
   * 這些是遊戲進度的一部分，備份也要帶上。清單依全專案搜尋結果整理（見 docs/非圖片項目檢查-處理紀錄.md） */
  const EXTRA_EXACT = ['relax_break_v1', 'hy_relax_v1', 'go9_learned', 'ms_seen'];
  const EXTRA_PREFIX = ['memmatch_best_', 'ms_best_', 'oldmaid-'];
  const isExtra = k => EXTRA_EXACT.includes(k) || EXTRA_PREFIX.some(p => k.indexOf(p) === 0);
  function extraKeys() { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (isExtra(k)) out.push(k); } } catch (_) {} return out; }
  function notify(message, kind) {
    let node = document.getElementById('cart-status-toast');
    if (!node) { node = document.createElement('div'); node.id = 'cart-status-toast'; node.setAttribute('role', 'status'); node.setAttribute('aria-live', 'polite'); document.body.appendChild(node); }
    node.className = 'cart-status-toast ' + (kind || 'info'); node.textContent = message; node.classList.add('on');
    clearTimeout(node._timer); node._timer = setTimeout(() => node.classList.remove('on'), 4200);
  }
  function summarize() {
    const out = { stars: 0, wrong: 0, events: 0, reviews: 0, exams: 0, bytes: 0, extras: extraKeys().length, lastBackup: '' };
    try {
      const legacy = localStorage.getItem(legacyKey), learn = localStorage.getItem(learningKey);
      out.bytes = (legacy || '').length + (learn || '').length;
      if (legacy) { const d = JSON.parse(legacy); out.stars = Object.keys(d.stars || {}).length; out.wrong = (d.review || []).length; }
      if (learn) { const d = JSON.parse(learn); out.events = (d.events || []).length; out.reviews = Object.keys(d.reviews || {}).length; out.exams = (d.exams || []).length; }
      const m = JSON.parse(localStorage.getItem(metaKey) || 'null'); if (m && m.at) out.lastBackup = m.at;
    } catch (_) {}
    return out;
  }
  function exportData() {
    const payload = { format: 'cartridge-backup', version: 1, formatVersion: 2, exportedAt: new Date().toISOString(), saves: {}, rawSaves: {}, extras: {} };
    try {
      [legacyKey, learningKey].forEach(k => {
        const raw = localStorage.getItem(k); if (raw == null) return;
        payload.rawSaves[k] = raw;
        try { payload.saves[k] = JSON.parse(raw); } catch (_) { payload.rawSaves[k + ':unparsed'] = raw; }
      });
      extraKeys().forEach(k => { const v = localStorage.getItem(k); if (v != null) payload.extras[k] = v; });
      const s = summarize();
      payload.meta = { app: 'cartridge', schemaLearn: w.LEARN_CFG ? w.LEARN_CFG.schema : null, counts: { stars: s.stars, wrong: s.wrong, events: s.events, reviews: s.reviews, exams: s.exams, extras: Object.keys(payload.extras).length } };
      const text = JSON.stringify(payload, null, 2);
      const blob = new Blob([text], { type: 'application/json' });
      const url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = 'cartridge-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
      try { localStorage.setItem(metaKey, JSON.stringify({ at: payload.exportedAt, bytes: text.length })); } catch (_) {}
      notify('進度備份已產生（約 ' + Math.max(1, Math.round(text.length / 1024)) + ' KB）。請妥善保存 JSON 檔案。', 'success'); refreshModal(); return true;
    } catch (error) { notify('匯出失敗：' + (error.message || '無法讀取存檔'), 'error'); return false; }
  }
  function validate(data) {
    if (!data || data.format !== 'cartridge-backup' || data.version !== 1 || !data.saves || typeof data.saves !== 'object') return '備份檔格式不正確。';
    if (data.saves[legacyKey] != null && (typeof data.saves[legacyKey] !== 'object' || Array.isArray(data.saves[legacyKey]))) return '遊戲進度資料格式不正確。';
    const learn = data.saves[learningKey];
    if (learn != null && (learn.schema !== w.LEARN_CFG.schema || !Array.isArray(learn.events) || !learn.reviews || typeof learn.reviews !== 'object')) return '學習紀錄版本不相容或資料損毀。';
    if (data.rawSaves != null) {
      if (typeof data.rawSaves !== 'object' || Array.isArray(data.rawSaves)) return '原始存檔資料格式不正確。';
      for (const [k, v] of Object.entries(data.rawSaves)) {
        const allowed = k === legacyKey || k === learningKey || k === legacyKey + ':unparsed' || k === learningKey + ':unparsed';
        if (!allowed) return '備份檔含有不認得的原始存檔項目（' + k + '），為了安全沒有匯入。';
        if (typeof v !== 'string') return '原始存檔（' + k + '）格式不正確。';
      }
    }
    if (data.extras != null) {
      if (typeof data.extras !== 'object' || Array.isArray(data.extras)) return '小遊戲紀錄格式不正確。';
      for (const k of Object.keys(data.extras)) { if (!isExtra(k)) return '備份檔含有不認得的資料項目（' + k + '），為了安全沒有匯入。'; if (typeof data.extras[k] !== 'string') return '小遊戲紀錄（' + k + '）格式不正確。'; }
    }
    const raw = data.rawSaves || {};
    const hasRaw = Object.prototype.hasOwnProperty.call(raw, legacyKey) || Object.prototype.hasOwnProperty.call(raw, learningKey) || Object.prototype.hasOwnProperty.call(raw, legacyKey + ':unparsed') || Object.prototype.hasOwnProperty.call(raw, learningKey + ':unparsed');
    if (data.saves[legacyKey] == null && learn == null && !hasRaw && !(data.extras && Object.keys(data.extras).length)) return '備份檔內沒有可匯入的進度。';
    return '';
  }
  async function importFile(file) {
    if (!file) return false;
    let parsed;
    try { parsed = JSON.parse(await file.text()); } catch (_) { notify('無法讀取檔案，請選擇有效的 JSON 備份。', 'error'); return false; }
    const problem = validate(parsed); if (problem) { notify(problem + ' 原有進度沒有變動。', 'error'); return false; }
    if (!confirm('匯入會以備份內容取代目前對應的遊戲／學習／小遊戲紀錄。建議先匯出目前進度。確定繼續？')) return false;
    const writes = {};                                           // 先把要寫的字串全部準備好（序列化失敗就不會動到任何資料）
    try {
      [legacyKey, learningKey].forEach(k => {
        const rawKey = Object.prototype.hasOwnProperty.call(parsed.rawSaves || {}, k) ? k : (Object.prototype.hasOwnProperty.call(parsed.rawSaves || {}, k + ':unparsed') ? k + ':unparsed' : '');
        if (rawKey) writes[k] = parsed.rawSaves[rawKey]; // 原封不動還原，包含匯出時無法解析的舊資料
        else if (Object.prototype.hasOwnProperty.call(parsed.saves, k)) writes[k] = JSON.stringify(parsed.saves[k]);
      });
      Object.keys(parsed.extras || {}).forEach(k => { writes[k] = parsed.extras[k]; });
    } catch (error) { notify('備份內容無法處理，原進度沒有變動：' + (error.message || ''), 'error'); return false; }
    const keys = Object.keys(writes), before = {};
    keys.forEach(k => before[k] = localStorage.getItem(k));
    try {
      keys.forEach(k => localStorage.setItem(k, writes[k]));
      notify('進度匯入成功，正在重新載入卡帶。', 'success'); setTimeout(() => location.reload(), 700); return true;
    } catch (error) {
      keys.forEach(k => { try { if (before[k] == null) localStorage.removeItem(k); else localStorage.setItem(k, before[k]); } catch (_) {} });   // 全部還原
      notify('匯入失敗，已還原匯入前的資料：' + (error.message || '儲存空間不足'), 'error'); return false;
    }
  }
  function refreshModal() { const modal = document.getElementById('modal'); if (modal && modal.classList.contains('on') && modal.querySelector('#cart-backup-info')) open(); }
  function open() {
    const modal = document.getElementById('modal'), box = modal && modal.querySelector('.box');
    if (!modal || !box) return notify('目前無法開啟備份視窗。', 'error');
    const s = summarize(), last = s.lastBackup ? new Date(s.lastBackup).toLocaleString('zh-Hant') : '還沒有備份過';
    box.innerHTML = '<h2>💾 進度備份與還原</h2><p class="sub">備份包含遊戲角色、勇者幣、通關紀錄、錯題本、學習歷程、模擬考成績與休息小遊戲紀錄。匯入前請先備份目前資料。</p>' +
      '<div class="ui-notice" id="cart-backup-info"><b>目前資料</b>：通關 ' + s.stars + ' 筆・錯題 ' + s.wrong + ' 筆・學習事件 ' + s.events + ' 筆・複習排程 ' + s.reviews + ' 筆・模擬考 ' + s.exams + ' 次・小遊戲紀錄 ' + s.extras + ' 項（約 ' + Math.max(1, Math.round(s.bytes / 1024)) + ' KB）<br><b>最後備份</b>：' + last + '</div>' +
      '<div class="ui-stack"><button class="ui-btn" type="button" id="cart-export-save">⬇ 匯出完整進度</button><button class="ui-btn ui-btn--ghost" type="button" id="cart-import-pick">⬆ 匯入 JSON 備份</button><input id="cart-backup-file" type="file" accept=".json,application/json" hidden><small class="ui-muted">資料目前保存在這台裝置的瀏覽器，不會自動上傳雲端；換裝置請用匯出／匯入。</small></div><div class="row" style="justify-content:center;margin-top:14px"><button class="btn ghost" type="button" onclick="UI.closeModal()">關閉</button></div>';
    modal.classList.add('on');
    box.querySelector('#cart-export-save').onclick = exportData;
    const picker = box.querySelector('#cart-backup-file');
    box.querySelector('#cart-import-pick').onclick = () => picker.click();
    picker.onchange = () => importFile(picker.files && picker.files[0]);
  }
  w.CART_STATUS = Object.freeze({ notify });
  w.CART_BACKUP = Object.freeze({ open, exportData, importFile, validate, summarize, extraKeys });
})(window);
