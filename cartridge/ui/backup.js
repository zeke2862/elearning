(function (w) {
  'use strict';
  const legacyKey = (w.CART_CFG && w.CART_CFG.storageKey) || 'cartridge_v1';
  const learningKey = (w.LEARN_CFG && w.LEARN_CFG.storageKey) || 'learn_v1';
  function notify(message, kind) {
    let node = document.getElementById('cart-status-toast');
    if (!node) { node = document.createElement('div'); node.id = 'cart-status-toast'; node.setAttribute('role','status'); node.setAttribute('aria-live','polite'); document.body.appendChild(node); }
    node.className = 'cart-status-toast ' + (kind || 'info'); node.textContent = message; node.classList.add('on');
    clearTimeout(node._timer); node._timer = setTimeout(() => node.classList.remove('on'), 4200);
  }
  function exportData() {
    const payload = { format: 'cartridge-backup', version: 1, exportedAt: new Date().toISOString(), saves: {} };
    try {
      const legacy = localStorage.getItem(legacyKey), learn = localStorage.getItem(learningKey);
      payload.rawSaves = {};
      if (legacy != null) { payload.rawSaves[legacyKey] = legacy; try { payload.saves[legacyKey] = JSON.parse(legacy); } catch (_) { payload.rawSaves[legacyKey + ':unparsed'] = legacy; } }
      if (learn != null) { payload.rawSaves[learningKey] = learn; try { payload.saves[learningKey] = JSON.parse(learn); } catch (_) { payload.rawSaves[learningKey + ':unparsed'] = learn; } }
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = 'cartridge-backup-' + new Date().toISOString().slice(0,10) + '.json';
      document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
      notify('進度備份已產生。請妥善保存 JSON 檔案。', 'success'); return true;
    } catch (error) { notify('匯出失敗：' + (error.message || '無法讀取存檔'), 'error'); return false; }
  }
  function validate(data) {
    if (!data || data.format !== 'cartridge-backup' || data.version !== 1 || !data.saves || typeof data.saves !== 'object') return '備份檔格式不正確。';
    if (data.saves[legacyKey] != null && (typeof data.saves[legacyKey] !== 'object' || Array.isArray(data.saves[legacyKey]))) return '遊戲進度資料格式不正確。';
    const learn = data.saves[learningKey];
    if (learn != null && (learn.schema !== w.LEARN_CFG.schema || !Array.isArray(learn.events) || !learn.reviews || typeof learn.reviews !== 'object')) return '學習紀錄版本不相容或資料損毀。';
    if (data.saves[legacyKey] == null && learn == null) return '備份檔內沒有可匯入的進度。';
    return '';
  }
  async function importFile(file) {
    if (!file) return false;
    let parsed;
    try { parsed = JSON.parse(await file.text()); } catch (_) { notify('無法讀取檔案，請選擇有效的 JSON 備份。','error'); return false; }
    const problem = validate(parsed); if (problem) { notify(problem + ' 原有進度沒有變動。','error'); return false; }
    if (!confirm('匯入會以備份內容取代目前對應的遊戲／學習紀錄。建議先匯出目前進度。確定繼續？')) return false;
    const keys = [legacyKey, learningKey], before = {};
    keys.forEach(k => before[k] = localStorage.getItem(k));
    try {
      keys.forEach(k => { if (Object.prototype.hasOwnProperty.call(parsed.saves,k)) localStorage.setItem(k, JSON.stringify(parsed.saves[k])); });
      notify('進度匯入成功，正在重新載入卡帶。','success'); setTimeout(() => location.reload(), 700); return true;
    } catch (error) {
      keys.forEach(k => { try { if (before[k] == null) localStorage.removeItem(k); else localStorage.setItem(k,before[k]); } catch (_) {} });
      notify('匯入失敗，已嘗試還原匯入前資料：' + (error.message || '儲存空間不足'),'error'); return false;
    }
  }
  function open() {
    const modal = document.getElementById('modal'), box = modal && modal.querySelector('.box');
    if (!modal || !box) return notify('目前無法開啟備份視窗。','error');
    box.innerHTML = '<h2>💾 進度備份與還原</h2><p class="sub">備份包含遊戲角色、勇者幣、通關紀錄、錯題本與學習歷程。匯入前請先備份目前資料。</p><div class="ui-stack"><button class="ui-btn" type="button" id="cart-export-save">⬇ 匯出完整進度</button><button class="ui-btn ui-btn--ghost" type="button" id="cart-import-pick">⬆ 匯入 JSON 備份</button><input id="cart-backup-file" type="file" accept=".json,application/json" hidden><small class="ui-muted">資料目前保存在這台裝置的瀏覽器，不會自動上傳雲端。</small></div><div class="row" style="justify-content:center;margin-top:14px"><button class="btn ghost" type="button" onclick="UI.closeModal()">關閉</button></div>';
    modal.classList.add('on');
    box.querySelector('#cart-export-save').onclick = exportData;
    const picker = box.querySelector('#cart-backup-file');
    box.querySelector('#cart-import-pick').onclick = () => picker.click();
    picker.onchange = () => importFile(picker.files && picker.files[0]);
  }
  w.CART_STATUS = Object.freeze({ notify });
  w.CART_BACKUP = Object.freeze({ open, exportData, importFile, validate });
})(window);
