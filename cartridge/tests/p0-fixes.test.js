/* 非圖片項目檢查（12-18）修正的單元測試：模擬考答案比較、學習紀錄損毀不覆蓋、模擬考成績另存、備份驗證 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

function makeCtx(seed) {
  const storage = new Map(Object.entries(seed || {}));
  const ctx = { window: {}, document: { getElementById: () => null, createElement: () => ({}), body: { appendChild() {} } }, localStorage: {
    getItem: k => storage.has(k) ? storage.get(k) : null, setItem: (k, v) => storage.set(k, String(v)), removeItem: k => storage.delete(k),
    get length() { return storage.size; }, key: i => Array.from(storage.keys())[i] }, console, Date, Math, Object, Array, String, Number, Set, JSON, Blob: class {}, URL: {} };
  ctx.window.window = ctx.window; ctx.window.localStorage = ctx.localStorage; ctx.window.document = ctx.document; vm.createContext(ctx);
  ctx.load = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  ctx.storage = storage; return ctx;
}

// 1. 模擬考答案比較
{
  const c = makeCtx(); c.load('learn/learn-config.js'); c.load('learn/learn-store.js'); c.load('learn/learn-exam.js');
  const n = c.window.LEARN_EXAM.norm;
  assert.equal(n('-9 公尺'), n('−9公尺'), '負號與空白要視為相同');
  assert.equal(n('１２'), n('12'), '全形數字');
  assert.equal(n(true), n('true')); assert.equal(n(false), n('false')); assert.notEqual(n(true), n(false));
  assert.equal(n(['a', 'b']), n('ab'));
  const paper = { questions: [{ index: 0, answer: '−5', chapterId: 'c' }, { index: 1, answer: true, chapterId: 'c' }, { index: 2, answer: '7', chapterId: 'c' }], answers: {}, submitted: false };
  c.window.LEARN_EXAM.answer(paper, 0, '-5'); c.window.LEARN_EXAM.answer(paper, 1, 'true'); c.window.LEARN_EXAM.answer(paper, 2, '  ');
  const r = c.window.LEARN_EXAM.submit(paper);
  assert.equal(r.correct, 2, '空白答案不算對');
}
// 2. 學習紀錄損毀：原資料另存、不被覆蓋；模擬考成績另存、不進逐題事件
{
  const c = makeCtx({ learn_v1: '{壞掉的json' }); c.load('learn/learn-config.js'); c.load('learn/learn-store.js');
  const s = c.window.LEARN_STORE;
  assert.ok(s.get().loadError, '要有讀取錯誤');
  assert.ok(s.get().preservedAs && c.storage.get(s.get().preservedAs) === '{壞掉的json', '原始內容要另存一份');
  const res = s.appendExam({ id: 'e1', total: 10, correct: 7 });
  assert.equal(res.ok, true); assert.equal(s.get().exams.length, 1); assert.equal(s.get().events.length, 0, '模擬考不進逐題事件');
}
// 3. 備份驗證
{
  const c = makeCtx(); c.load('learn/learn-config.js'); c.load('ui/backup.js');
  const v = c.window.CART_BACKUP.validate;
  assert.match(v({}), /格式/);
  assert.equal(v({ format: 'cartridge-backup', version: 1, saves: { cartridge_v1: { coins: 5 } }, extras: { relax_break_v1: '{}' } }), '');
  assert.match(v({ format: 'cartridge-backup', version: 1, saves: { cartridge_v1: {} }, extras: { evil_key: 'x' } }), /不認得/);
  assert.match(v({ format: 'cartridge-backup', version: 1, saves: {}, extras: {} }), /沒有可匯入/);
  assert.equal(v({ format: 'cartridge-backup', version: 1, saves: {}, rawSaves: { learn_v1: '{broken json' }, extras: {} }), '', '原始損毀資料也必須可安全還原');
  assert.match(v({ format: 'cartridge-backup', version: 1, saves: {}, rawSaves: { unknown_key: 'x' }, extras: {} }), /不認得/);
  const c2 = makeCtx({ relax_break_v1: '{"wins":1}', memmatch_best_4x4: '12', other: 'x', ms_best_easy: '3' }); c2.load('learn/learn-config.js'); c2.load('ui/backup.js');
  assert.equal(JSON.stringify(c2.window.CART_BACKUP.extraKeys().sort()), JSON.stringify(['memmatch_best_4x4', 'ms_best_easy', 'relax_break_v1']));
}
// 4. 原始資料另存失敗時，必須阻止空白紀錄覆蓋損毀原檔
{
  const c = makeCtx({ learn_v1: '{原始損毀資料' });
  const originalSet = c.localStorage.setItem;
  c.localStorage.setItem = (key, value) => {
    if (String(key).startsWith('learn_v1_unreadable_')) throw Object.assign(new Error('quota'), { name: 'QuotaExceededError' });
    originalSet(key, value);
  };
  c.load('learn/learn-config.js'); c.load('learn/learn-store.js');
  const s = c.window.LEARN_STORE;
  assert.equal(s.get().preservationFailed, true, '另存失敗要被明確記錄');
  assert.equal(s.appendEvent({ id: 'must-not-write' }).ok, false, '另存失敗時禁止寫入空白資料');
  assert.equal(c.storage.get('learn_v1'), '{原始損毀資料', '原始資料不得被覆蓋');
}
console.log('PASS: p0 fixes (exam compare, corrupt store kept, exam stored separately, backup scope, preserve-failure guard)');
