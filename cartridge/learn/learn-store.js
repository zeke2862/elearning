(function (w) {
  'use strict';
  const C = w.LEARN_CFG;
  const empty = () => ({ schema: C.schema, profileId: 'local-default', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), events: [], reviews: {}, notes: {} });
  function read() {
    try {
      const raw = localStorage.getItem(C.storageKey);
      if (!raw) return empty();
      const value = JSON.parse(raw);
      if (!value || value.schema !== C.schema || !Array.isArray(value.events) || !value.reviews || typeof value.reviews !== 'object') throw new Error('學習紀錄格式不正確');
      return value;
    } catch (error) { return Object.assign(empty(), { loadError: error && error.message ? error.message : '讀取失敗' }); }
  }
  let data = read();
  function persist(next) {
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
