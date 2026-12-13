/* =========================================================
 * 把國中第一冊（math/JB1）、第二冊（math/JB2）各關卡的出題程式，轉成卡帶教材包。
 * 步驟：
 *   1. 在專案根目錄開網頁伺服器：python3 -m http.server 8765
 *   2. N=30 node cartridge/tools/harvest-jh7.js /tmp/h_all.json （後面接 math/JB1 和 math/JB2 底下所有 stage 開頭的 html 檔）
 *      （用真的瀏覽器開每一關頁面，呼叫關卡自己的 gen() 出題，三種難度各抽很多題）
 *   3. node cartridge/tools/build-jh7-packs.js /tmp/h_all.json
 *      → 產生 cartridge/packs/math-jh7a.js（第一冊）、math-jh7b.js（第二冊）
 * 轉換規則：只收「四選一」的題目；需要畫圖或拖拉操作的互動題（svg、draw、短除法梯子等）略過。
 * 難度：原遊戲 easy／real／hard → 卡帶關卡 1／2／3。
 * ========================================================= */
const fs = require('fs'), path = require('path');
const H = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), PER = +process.env.PER || 22;
const strip = s => String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<\/(div|p|li)>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const LV = { easy: 1, real: 2, hard: 3 };
const G1 = { 1: '倍數的判別', 2: '質數與合數', 3: '質因數分解與最大公因數', 4: '因數與倍數的應用' };
const CH2 = { 1: '二元一次聯立方程式', 2: '平面直角坐標系', 3: '比例', 4: '一元一次不等式', 5: '統計圖表與資料分析', 6: '生活中的幾何圖形' };
const files = Object.keys(H);
function titleOf(f) { const h = fs.readFileSync(path.join(__dirname, '../..', f), 'utf8'); return h.match(/<title>([^<]*)<\/title>/)[1].split('｜')[0].trim(); }
function convert(it) {
  if (!Array.isArray(it.options) || it.options.length !== 4) return null;
  if (it.extra.some(k => ['svg', 'draw', 'grid'].includes(k))) return null;
  if (/<(div|span|table|svg|img|canvas)/i.test(String(it.text))) return null;
  const opts = it.options.map(String), ans = String(it.ans); if (!opts.includes(ans) || new Set(opts).size !== 4) return null;
  const q = strip(it.text); if (!q || q.length > 160) return null;
  const wrong = opts.filter(o => o !== ans), nums = opts.every(o => /^-?\d+$/.test(o));
  return { t: nums ? 'n' : 'c', q, a: nums ? +ans : ans, w: nums ? wrong.map(Number) : wrong, h: strip(it.hint), e: strip(it.explain), k: it.t || '' };
}
function build(group, bookNo, series, bookName, outName, nameOf, descOf) {
  const chapters = [], stats = [];
  group.forEach(f => {
    const r = H[f]; if (!r.items) return; const byLv = { 1: [], 2: [], 3: [] }, seen = new Set();
    r.items.forEach(it => { const c = convert(it); if (!c) return; const key = c.q + '|' + c.a; if (seen.has(key)) return; seen.add(key); (byLv[LV[it.m]] || byLv[2]).push(c); });
    const bank = [];
    [1, 2, 3].forEach(lv => { const by = {}; byLv[lv].forEach(c => (by[c.k] = by[c.k] || []).push(c)); const keys = Object.keys(by); let n = 0; for (let i = 0; n < PER; i++) { let any = false; keys.forEach(k => { if (n < PER && by[k][i]) { bank.push(Object.assign({ lv }, by[k][i])); n++; any = true; } }); if (!any) break; } });
    if (bank.length < 6) { stats.push(path.basename(f) + ' 題數太少，略過（' + bank.length + '）'); return; }
    chapters.push({ f, name: nameOf(f), desc: descOf(f), bank }); stats.push(path.basename(f) + ' ' + bank.length + ' 題');
  });
  const data = chapters.map((c, i) => ({ id: path.basename(c.f, '.html'), name: c.name, desc: c.desc, bank: c.bank.map(b => [b.lv, b.t, b.q, b.a, b.w, b.h, b.e, b.k]) }));
  const js = `/* =========================================================
 * 教材包：${series}（卡帶版）
 * 題目來源：${bookNo === '01' ? 'math/JB1（整數勇者・韓信點兵）' : 'math/JB2（數靈召喚師）'} 各關卡的出題程式，用 cartridge/tools/build-jh7-packs.js 預先抽出來（每關每個難度約 ${PER} 題）。
 * 原本的遊戲照舊保留在自學島的連結裡；這裡是多一種玩法：套用卡帶的各種玩法來練同一份內容。
 * 需要畫圖或拖拉操作的互動題略過。
 * ========================================================= */
(function () {
  window.CONTENT_PACKS = window.CONTENT_PACKS || [];
  const A = '../math/assets/', R = n => Math.floor(Math.random() * n);
  const MON = [['addition-hero', '1-1', '1-1'], ['addition-hero', '2-1', '2'], ['addition-hero', '3-1', '3'], ['addition-hero', '4-1', '4'], ['Division-hero', '1-1', '1-1'], ['Division-hero', '2-1', '2-1'], ['Division-hero', '3-1', '3-1'], ['Division-hero', '4-1', '4-1'], ['addition-hero', '5-1', '5'], ['Division-hero', '5-1', '5-1']];
  const COL = ['#e07a5f', '#3d8fb0', '#81b29a', '#e0a100', '#9b6bd1', '#d96a8a'];
  const BANK = ${JSON.stringify(data)};
  const STG = [['教學', '基礎題・看懂觀念', 25], ['實戰', '一般難度', 25], ['修羅', '最高難度', 35]], BOSS = ['小精靈', '守門獸', '大魔王'];
  window.CONTENT_PACKS.push({
    id: 'math-jh7${bookNo === '01' ? 'a' : 'b'}', series: '${series}', subject: '數學・國中', emoji: '📗',
    where: { level: 'jh', grades: [7], subject: 'math', book: '${bookNo}', bookName: '${bookName}', edition: '南一' },
    types: ['choice', 'number'],
    heroImg: A + 'addition-hero/hero-idle.png', heroAtk: A + 'addition-hero/hero-attack.gif', heroHurt: A + 'addition-hero/hero-hurt.gif',
    chapters: BANK.map((c, i) => ({
      id: 'math-jh7${bookNo === '01' ? 'a' : 'b'}-' + c.id, unit: String(i + 1).padStart(2, '0'), name: c.name, emoji: '📗', color: COL[i % COL.length],
      types: [...new Set(c.bank.map(b => b[1] === 'n' ? 'number' : 'choice'))],
      stages: STG.map((s, k) => { const m = MON[(i + k * 3) % MON.length]; return { id: (i + 1) + '-' + (k + 1), lv: k + 1, boss: c.name.replace(/^[\\d-]+\\s*/, '').slice(0, 6) + BOSS[k], desc: c.desc + '・' + s[1], t: s[2], img: A + m[0] + '/monster-' + m[1] + '.png', bg: A + m[0] + '/bg-' + m[2] + '.jpg' }; }),
      gen(st, mode, opts) {
        const allow = opts && opts.types && opts.types.length ? opts.types : ['number', 'choice', 'tf', 'pairs', 'order'];
        let pool = c.bank.filter(b => allow.includes(b[1] === 'n' ? 'number' : 'choice')); if (!pool.length) pool = c.bank;
        const want = opts && opts.concept, byC = want ? pool.filter(b => b[7] === want || c.name + '・' + b[7] === want) : [];
        if (byC.length) pool = byC; else { const lv = st && st.lv || 2, byLv = pool.filter(b => b[0] === lv); if (byLv.length) pool = byLv; }
        const b = pool[R(pool.length)], num = b[1] === 'n';
        return { type: num ? 'number' : 'choice', q: b[2], ans: b[3], wrong: b[4].slice(), hint: b[5] || '想一想題目在問什麼，再慢慢算。', explain: b[6] || ('正確答案是 ' + b[3] + '。'), concept: c.name + (b[7] ? '・' + b[7] : ''), src: '${series} ' + c.name };
      }
    }))
  });
})();
`;
  fs.writeFileSync(path.join(__dirname, '../packs', outName), js); console.log(outName, chapters.length, '章', Math.round(js.length / 1024) + ' KB'); console.log(stats.join('\n'));
}
const jb1 = files.filter(f => /JB1\/stage[1-4]-/.test(f)), jb2 = files.filter(f => /JB2\/grade7-vol2-ch/.test(f));
build(jb1, '01', '南一數學 中一上（第1冊）', '第1冊（中一上冊）', 'math-jh7a.js', f => titleOf(f), f => '第二章 韓信點兵・' + G1[path.basename(f)[5]]);
build(jb2, '02', '南一數學 中一下（第2冊）', '第2冊（中一下冊）', 'math-jh7b.js', f => titleOf(f), f => '第' + path.basename(f)[5] + '章 ' + CH2[path.basename(f)[5]]);
