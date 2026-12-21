(function (w) {
  'use strict';
  const C = w.LEARN_CFG;
  const empty = () => ({ schema: C.schema, profileId: 'local-default', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), events: [], reviews: {}, notes: {}, exams: [] });
  function read() {
    try {
      const raw = localStorage.getItem(C.storageKey);
      if (!raw) return empty();
      const value = JSON.parse(raw);
      if (!value || value.schema !== C.schema || !Array.isArray(value.events) || !value.reviews || typeof value.reviews !== 'object') throw new Error('學習紀錄格式不正確');
      return value;
    } catch (error) {
      // 讀不懂的舊資料：先原封不動另存一份，再用空白資料繼續，不會把它蓋掉
      let kept = '', preserveError = '';
      try {
        const raw = localStorage.getItem(C.storageKey);
        if (raw) {
          kept = C.storageKey + '_unreadable_' + Date.now();
          localStorage.setItem(kept, raw);
          // 寫入後再讀回確認，避免把「嘗試另存」誤當成「已成功保留」。
          if (localStorage.getItem(kept) !== raw) throw new Error('原始資料另存後驗證失敗');
        }
      } catch (keepError) { preserveError = keepError && keepError.message ? keepError.message : '無法另存原始資料'; kept = ''; }
      return Object.assign(empty(), {
        loadError: error && error.message ? error.message : '讀取失敗',
        preservedAs: kept,
        preservationFailed: !!preserveError,
        preservationError: preserveError
      });
    }
  }
  let data = read();
  function persist(next) {
    // 若損毀資料無法先另存，禁止空白紀錄覆蓋原始資料；釋放空間後重新載入即可再試。
    if (data.preservationFailed) return { ok: false, error: '原始學習紀錄尚未成功備份，為避免覆蓋舊資料，暫停寫入。請先釋放瀏覽器儲存空間，再重新載入頁面。' };
    try { next.updatedAt = new Date().toISOString(); localStorage.setItem(C.storageKey, JSON.stringify(next)); data = next; return { ok: true }; }
    catch (error) { return { ok: false, error: error && error.name === 'QuotaExceededError' ? '裝置儲存空間不足，請先匯出備份或清理空間。' : '無法寫入學習紀錄：' + (error.message || '未知錯誤') }; }
  }
  const api = {
    get: () => data, save: persist,
    appendEvent(event) {
      const next = JSON.parse(JSON.stringify(data)); next.events.push(event);
      if (next.events.length > C.maxEvents) next.events.splice(0, next.events.length - C.maxEvents);
      return persist(next);
    },
    setReview(id, item) { const next = JSON.parse(JSON.stringify(data)); if (item) next.reviews[id] = item; else delete next.reviews[id]; return persist(next); },
    appendExam(record) { const next = JSON.parse(JSON.stringify(data)); next.exams = (next.exams || []).concat([record]).slice(-50); return persist(next); },   // 模擬考成績另外存，不算進一般練習的掌握度
    setNote(id, note) { const next = JSON.parse(JSON.stringify(data)); next.notes[id] = note; return persist(next); },
    replace(next) {
      if (!next || next.schema !== C.schema || !Array.isArray(next.events) || !next.reviews || typeof next.reviews !== 'object') return { ok: false, error: '學習紀錄格式不符，沒有匯入任何資料。' };
      return persist(next);
    },
    resetMemory() { data = read(); }
  };
  if (data.loadError) console.warn('[LEARN] load error:', data.loadError);
  w.LEARN_STORE = Object.freeze(api);
})(window);
