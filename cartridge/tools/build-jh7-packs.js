/* =========================================================
 * 中一數學（第1冊 JB1、第2冊 JB2）→ 卡帶教材包（Eric 12-13 第二版：照「章」分範圍）
 * 學生在自學島選「章」→ 選玩法 → 從該章第一節開始，通關才能往下一節（seq）；章與章不互鎖。
 * 每一節（小關）= 卡帶的一關（stage），題目從原本遊戲該關的出題程式抽出來。
 * 步驟：
 *   1. 專案根目錄開伺服器：python3 -m http.server 8765
 *   2. N=40 node cartridge/tools/harvest-jh7-jsdom.js /tmp/h.json（不給網址就抽全部中一關卡；不需要瀏覽器）
 *   3. node cartridge/tools/build-jh7-packs.js /tmp/h.json
 *      → cartridge/packs/math-jh7a.js（第1冊）、math-jh7b.js（第2冊）
 * 轉換：只收四選一；需要看圖（圖中、如圖、選 A/B/C/D 點…）的題目略過。
 * 難度：原遊戲 easy／real／hard ＝ 卡帶 教學／挑戰／極限。
 * ========================================================= */
const fs = require('fs'), path = require('path');
const H = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), PER = +process.env.PER || 20;
const X = process.argv[3] && fs.existsSync(process.argv[3]) ? JSON.parse(fs.readFileSync(process.argv[3], 'utf8')) : {};   // harvest-jh7-extra.js 抽的「看圖題」和「分步驟互動題」
const PER_FIG = +process.env.PER_FIG || 6, PER_STEP = +process.env.PER_STEP || 10;
const ROOT = path.join(__dirname, '../..');
const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '−': '⁻', 'n': 'ⁿ' };
function txt(s) {
  s = String(s == null ? '' : s);
  s = s.replace(/<span class="frac"><span class="num">([^<]*)<\/span><span class="den">([^<]*)<\/span><\/span>/g, (m, a, b) => (/[\s+−-]/.test(a.trim().slice(1)) ? `(${a})` : a) + '/' + (/[\s+−-]/.test(b.trim()) ? `(${b})` : b));
  s = s.replace(/<sup>([^<]*)<\/sup>/g, (m, e) => [...e].every(c => SUP[c]) ? [...e].map(c => SUP[c]).join('') : '^' + e);
  s = s.replace(/<br\s*\/?>/gi, ' ').replace(/<\/(div|p|li)>/gi, ' ').replace(/<\/?[a-zA-Z][^<>]*>/g, '');
  s = s.replace(/&times;/g, '×').replace(/&divide;/g, '÷').replace(/&minus;/g, '−').replace(/&le;/g, '≤').replace(/&ge;/g, '≥').replace(/&ne;/g, '≠')
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  s = s.replace(/\s+/g, ' ').trim();
  // 原遊戲要學生在坐標平面上點點，卡帶改成選坐標
  return s.replace(/請在坐標平面上點出\s*(.+?)\s*的位置。?$/, '$1 的坐標是哪一個？').replace(/請在坐標平面上點出這一點。?$/, '這一點的坐標是哪一個？').replace(/請在坐標平面上點出一個點：/, '哪一個點符合：');
}
const FIG = /(圖中|如圖|下圖|上圖|右圖|左圖|看圖|圖上|這張圖|哪一張圖|哪一個圖|哪個圖|下列.{0,8}圖形?[？?]|下表|上表|如下表|表中|格子圖|方格紙|積木|拖曳|拖拉|點選|畫出)/;
const LV = { easy: 1, real: 2, hard: 3, '': 2, null: 2 };
/* 問「到 x 軸／y 軸的距離」，點的兩個坐標絕對值一樣（例如 A(4, 4)）→ 分不出到哪一軸，不收 */
function sameXY(q) { if (!/距離|到 [xy] 軸|離 [xy] 軸|[xy] 軸/.test(q)) return false; return [...q.matchAll(/\(\s*([−-]?\d+)\s*[,，]\s*([−-]?\d+)\s*\)/g)].some(m => { const a = Math.abs(+m[1].replace('−', '-')), b = Math.abs(+m[2].replace('−', '-')); return a !== 0 && a === b; }); }
function convert(it) {
  if (Array.isArray(it.options) && it.options.length === 2) {           // 兩選一的「合理嗎／對嗎」→ 是非題
    const o = it.options.map(txt), a = txt(it.ans), yes = o.findIndex(x => /^(合理|對|正確|是)/.test(x)), q = txt(it.text);
    if (yes < 0 || !o.includes(a) || !q || q.length > 190 || FIG.test(q)) return null;
    return { t: 't', q, a: a === o[yes], w: [], h: txt(it.hint), e: txt(it.explain), k: it.t || '' };
  }
  if (!Array.isArray(it.options) || it.options.length !== 4) return null;
  const opts = it.options.map(txt), ans = txt(it.ans);
  if (!opts.includes(ans) || new Set(opts).size !== 4 || opts.some(o => !o || o.length > 40)) return null;
  if (opts.every(o => /^[A-HＡ-Ｈ甲乙丙丁]$/.test(o))) return null;
  const q = txt(it.text); if (!q || q.length > 190 || FIG.test(q) || sameXY(q)) return null;
  if (/[P-Z]\s?點(代表|是|在)/.test(q) && !/[(（]/.test(q)) return null;
  if (ans.length >= 5 && q.includes(ans)) return null;          // 題目裡就看得到答案（例如點坐標）→ 不收
  const nums = opts.every(o => /^-?\d+$/.test(o));
  let h = txt(it.hint), e = txt(it.explain);
  if (h && ans.length > 1 && h.includes(ans)) h = '';
  return { t: nums ? 'n' : 'c', q, a: nums ? +ans : ans, w: opts.filter(o => o !== ans).map(o => nums ? +o : o), h, e, k: it.t || '' };
}
/* 看圖題：題目帶一張圖（坐標平面、幾何圖形…）。圖是自己獨立的 SVG／表格，存在第 9 欄 */
function convertFig(it) {
  if (!it.svg || !Array.isArray(it.options) || it.options.length !== 4) return null;
  const opts = it.options.map(txt), ans = txt(it.ans), q = txt(it.text);
  if (!opts.includes(ans) || new Set(opts).size !== 4 || !q || q.length > 190 || opts.some(o => !o || o.length > 40) || sameXY(q)) return null;
  if (/拖曳|拖拉|點選|請(在|畫)/.test(q)) return null;
  const nums = opts.every(o => /^-?\d+$/.test(o)), fig = String(it.svg).replace(/\s+/g, ' ').trim();
  if (fig.length > 6000) return null;
  return { t: nums ? 'n' : 'c', q, a: nums ? +ans : ans, w: opts.filter(o => o !== ans).map(o => nums ? +o : o), h: txt(it.hint), e: txt(it.explain), k: (it.t || '') + '圖', fig };
}
/* 互動題（拖拉、排積木、填商…）：原遊戲每一題附有「分步驟的選擇題」（問題、正確答案、錯誤選項和錯在哪），一步轉成卡帶的一題 */
const kindOf = x => /^-?\d+$/.test(x) ? 'n' : /[×^²³⁴⁵⁶⁷⁸⁹]|[0-9]+\s*[xX]\s*[0-9]/.test(x) ? 'x' : /[0-9]/.test(x) ? 'm' : 't';
function convertSteps(items) {
  const pool = {}; items.forEach(it => (it.steps || []).forEach(st => { [st.ok, ...(st.wr || []).map(w => w[0])].forEach(v => { v = txt(v); if (v && v.length <= 30) (pool[kindOf(v)] = pool[kindOf(v)] || new Set()).add(v); }); }));
  const out = [];
  items.forEach(it => { const ctx = txt(it.text).split(/[。？！?]/)[0].slice(0, 70);
    (it.steps || []).forEach((st, i) => {
      const ok = txt(st.ok), wr = (st.wr || []).map(w => [txt(w[0]), txt(w[1])]).filter(w => w[0] && w[0] !== ok), say = txt(st.say);
      if (!ok || !say || ok.length > 30 || say.length > 150) return;
      const w = [...new Set(wr.map(x => x[0]))]; const norm = v => v.replace(/\s/g, '');
      const cand = [...(pool[kindOf(ok)] || [])].filter(v => norm(v) !== norm(ok) && !w.some(x => norm(x) === norm(v)));
      while (w.length < 3 && cand.length) w.push(cand.splice(Math.floor(Math.random() * cand.length), 1)[0]);
      if (w.length < 3) return;
      const q = (/\d/.test(say) || !ctx ? '' : ctx + '：') + say, line = txt(st.line), why = wr[0] ? wr[0][1] : '';
      const nums = [ok, ...w.slice(0, 3)].every(o => /^-?\d+$/.test(o));
      out.push({ lv: LV[it.m] || 2, t: nums ? 'n' : 'c', q, a: nums ? +ok : ok, w: w.slice(0, 3).map(o => nums ? +o : o), h: txt(it.hint), e: [line, why].filter(Boolean).join('。'), k: (it.t || '') + '步驟' });
    }); });
  return out;
}
function bankOf(url) {
  const r = H[url]; if (!r || !r.items) { console.log('  沒有資料：', url); return []; }
  const byLv = { 1: [], 2: [], 3: [] }, seen = new Set();
  r.items.forEach(it => { const c = convert(it); if (!c) return; const key = c.q + '|' + c.a; if (seen.has(key)) return; seen.add(key); byLv[LV[it.m] || 2].push(c); });
  const ex = (X[url] && X[url].items) || [], extra = [];
  ex.filter(it => it.svg).forEach(it => { const c = convertFig(it); if (!c) return; const key = c.q + '|' + c.a + '|' + c.fig.length; if (seen.has(key)) return; seen.add(key); extra.push(Object.assign({ lv: LV[it.m] || 2, kind: 'fig' }, c)); });
  convertSteps(ex.filter(it => it.steps)).forEach(c => { const key = c.q + '|' + c.a; if (seen.has(key)) return; seen.add(key); extra.push(Object.assign({ kind: 'step' }, c)); });
  const out = [];
  [1, 2, 3].forEach(lv => { const by = {}; byLv[lv].forEach(c => (by[c.k] = by[c.k] || []).push(c)); const keys = Object.keys(by); let n = 0;
    for (let i = 0; n < PER; i++) { let any = false; keys.forEach(k => { if (n < PER && by[k][i]) { out.push([lv, ...Object.values(by[k][i])]); n++; any = true; } }); if (!any) break; } });
  [1, 2, 3].forEach(lv => { ['fig', 'step'].forEach(kind => { const lim = kind === 'fig' ? PER_FIG : PER_STEP, by = {}; extra.filter(c => c.lv === lv && c.kind === kind).forEach(c => (by[c.k] = by[c.k] || []).push(c)); const keys = Object.keys(by); let n = 0;
    for (let i = 0; n < lim; i++) { let any = false; keys.forEach(k => { if (n < lim && by[k][i]) { const c = by[k][i]; out.push([lv, c.t, c.q, c.a, c.w, c.h, c.e, c.k].concat(c.fig ? [c.fig] : [])); n++; any = true; } }); if (!any) break; } }); });
  return out;   // [lv, t, q, a, w, h, e, k, 圖（看圖題才有）]
}
/* ---------- 第1冊 ---------- */
const INT = fs.readFileSync(path.join(ROOT, 'math/JB1/stage-int.html'), 'utf8'), intT = {};
{ const re = /'((?:I|II|III|IV)-1-\d)':\{t:'([^']*)',d:'([^']*)'/g; let m; while ((m = re.exec(INT))) intT[m[1]] = { id: m[2].split('　')[0], name: m[2].split('　')[1], desc: m[3] }; }
const B1 = [
  { name: '第一章 整數王國：整數的運算', game: '../math/JB1/world-map.html', emoji: '🗝️',
    st: Object.keys(intT).map(k => ({ id: intT[k].id, name: intT[k].name.replace('番外：', '').replace('Boss：', '綜合挑戰・'), desc: intT[k].desc, url: 'math/JB1/stage-int.html?id=' + k })) },
  { name: '第二章 韓信點兵：因數與倍數', game: '../math/JB1/world-map.html', emoji: '📜',
    st: [['2-1-1', '2 與 5 的倍數判別', '2 與 5 濾鏡', 'stage1-1-filter-2-5'], ['2-1-2', '3 與 9 的倍數判別', '3 與 9 濾鏡', 'stage1-2-filter-3-9'], ['2-1-3', '11 的倍數判別', '11 濾鏡', 'stage1-3-filter-11'], ['2-1-4', '倍數判別綜合', 'Boss 迷霧斥候長', 'stage1-4-boss-scout'],
      ['2-2-1', '因數與長方形拼排', '基地搭建', 'stage2-1-tiles'], ['2-2-2', '找出質數', '質數篩選塔', 'stage2-2-sieve-tower'], ['2-2-3', '質數的 6n±1 規律', '蜈蚣圖', 'stage2-3-centipede'], ['2-2-4', '質數與合數綜合', 'Boss 偽裝者 91', 'stage2-4-boss-disguiser'],
      ['2-3-1', '短除法', '短除法拆解', 'stage3-1-ladder'], ['2-3-2', '標準分解式', '標準分解式', 'stage3-2-blocks'], ['2-3-3', '最大公因數', '最大公因數', 'stage3-3-gcd'], ['2-3-4', '質因數分解綜合', 'Boss 混沌煉金術士', 'stage3-4-boss-alchemist'],
      ['2-4-1', '用公因數還是公倍數？', '戰術辨識', 'stage4-1-tactics'], ['2-4-2', '公因數的應用', '找因數行動', 'stage4-2-divisors'], ['2-4-3', '公倍數的應用', '找倍數行動', 'stage4-3-multiples'], ['2-4-4', '因數倍數應用綜合', '終極 Boss 韓信點兵', 'stage4-4-final-boss']]
      .map(([id, name, g, f]) => ({ id, name, desc: '原遊戲：' + g, url: `math/JB1/${f}.html` })) },
  { name: '第三章 代數異世界：一元一次方程式', game: '../math/JB1/world-map.html', emoji: '🔮',
    st: [['3-1-1', '代數式的簡記', '5-1'], ['3-1-2', '代入求值', '5-2'], ['3-2-1', '去括號', '6-1'], ['3-2-2', '化簡（合併同類項）', '6-2'], ['3-2-3', '係數與常數項', '6-3'],
      ['3-2-4', '解一元一次方程式（基礎）', '6-4'], ['3-2-5', '解一元一次方程式（綜合）', '6-5'], ['3-3-1', '列方程式解應用問題', '7-1'], ['3-3-2', '解的合理性', '7-2'], ['3-3-3', '綜合挑戰・符號大師認證', '7-3']]
      .map(([id, name, g]) => ({ id, name, desc: '原遊戲：代數異世界 ' + g, url: 'math/JB1/algebra-stage.html?id=' + g })) }
];
/* ---------- 第2冊 ---------- */
const CH2 = { 1: '二元一次聯立方程式', 2: '平面直角坐標系', 3: '比例', 4: '一元一次不等式', 5: '統計圖表與資料分析', 6: '生活中的幾何圖形' };
const B2 = Object.keys(CH2).map(n => {
  const dir = `math/JB2/grade7-vol2-ch${n}`;
  const files = fs.readdirSync(path.join(ROOT, dir)).filter(f => /^stage\d-\d-\d\.html$/.test(f)).sort();
  return { name: `第${'一二三四五六'[n - 1]}章 ${CH2[n]}`, game: `../${dir}/world-map-vol2ch${n}.html`, emoji: ['➗', '📍', '⚖️', '↔️', '📊', '📐'][n - 1],
    st: files.map(f => { const t = fs.readFileSync(path.join(ROOT, dir, f), 'utf8').match(/<title>([^<｜]*)/)[1].trim(); const [id, ...nm] = t.split(' ');
      return { id, name: nm.join(' ').replace(/^第.章Boss：/, '綜合挑戰・'), desc: '原遊戲：數靈召喚師 ' + id, url: `${dir}/${f}` }; }) };
});
function build(chs, letter, bookNo, series, bookName) {
  const stats = [], data = chs.map(ch => ({ name: ch.name, game: ch.game, emoji: ch.emoji, st: ch.st.map(s => { const b = bankOf(s.url); stats.push(`${s.id} ${s.name}：${b.length} 題`); return { id: s.id, name: s.name, desc: s.desc, bank: b }; }).filter(s => s.bank.length >= 6) }));
  const id = 'math-jh7' + letter;
  const js = `/* =========================================================
 * 教材包：${series}（卡帶版，照「章」分範圍）
 * 學生選「章」→ 選玩法 → 從第一節開始，通關才能往下一節（seq）；章與章不互鎖。
 * 每一節的題目是用 cartridge/tools/build-jh7-packs.js 從原本遊戲（${letter === 'a' ? 'math/JB1 整數王國・韓信點兵・代數異世界' : 'math/JB2 數靈召喚師'}）該關的出題程式抽出來的（每節每個難度最多 ${PER} 題）。
 * 原本的遊戲：選玩法時的「🎮 原本的遊戲」（game 欄位）。需要看圖、畫圖、拖拉的題目略過。
 * 難度：教學＝原遊戲簡單、挑戰＝實戰、極限＝修羅。
 * ========================================================= */
(function () {
  window.CONTENT_PACKS = window.CONTENT_PACKS || [];
  const A = '../math/assets/', R = n => Math.floor(Math.random() * n), PACK = '${id}';
  const MON = [['addition-hero', '1-1', '1-1'], ['addition-hero', '2-1', '2'], ['addition-hero', '3-1', '3'], ['addition-hero', '4-1', '4'], ['Division-hero', '1-1', '1-1'], ['Division-hero', '2-1', '2-1'], ['Division-hero', '3-1', '3-1'], ['Division-hero', '4-1', '4-1'], ['addition-hero', '5-1', '5'], ['Division-hero', '5-1', '5-1']];
  const COL = ['#e07a5f', '#3d8fb0', '#81b29a', '#e0a100', '#9b6bd1', '#d96a8a'];
  /* 章：{ name, game, emoji, st:[{ id, name, desc, bank:[[難度, n數字/c單選, 題目, 答案, 誘答3個, 提示, 解說, 觀念]] }] } */
  const CH = ${JSON.stringify(data)};
  const LVOF = { teach: 1, battle: 2, extreme: 3 };
  window.CONTENT_PACKS.push({
    id: PACK, series: '${series}', subject: '數學・國中', emoji: '📗',
    where: { level: 'jh', grades: [7], subject: 'math', book: '${bookNo}', bookName: '${bookName}', edition: '南一' },
    types: ['number', 'choice', 'tf'],
    heroImg: A + 'addition-hero/hero-idle.png', heroAtk: A + 'addition-hero/hero-attack.gif', heroHurt: A + 'addition-hero/hero-hurt.gif',
    chapters: CH.map((c, i) => ({
      id: PACK + '-ch' + (i + 1), unit: String(i + 1).padStart(2, '0'), name: c.name, emoji: c.emoji, color: COL[i % COL.length],
      seq: true, neg: true, game: c.game, gameName: '${letter === 'a' ? '國一上數學戰略地圖' : '數靈召喚師'}',
      types: [...new Set(c.st.flatMap(s => s.bank.map(b => b[8] ? 'figure' : b[1] === 'n' ? 'number' : 'choice')).concat(['tf']))],  /* 每一節都能出是非題（由選擇題改寫） */
      stages: c.st.map((s, k) => { const m = MON[(i * 3 + k) % MON.length]; return { id: s.id, boss: s.name, desc: s.desc, t: 30, img: A + m[0] + '/monster-' + m[1] + '.png', bg: A + m[0] + '/bg-' + m[2] + '.jpg', types: [...new Set(s.bank.map(b => b[8] ? 'figure' : b[1] === 'n' ? 'number' : 'choice').concat(['choice', 'tf']))] }; }),
      gen(st, mode, opts) {
        const s = c.st.find(x => x.id === (st && st.id)) || c.st[0];
        const allow = opts && opts.types && opts.types.length ? opts.types : ['number', 'choice', 'tf'];
        // 象限判斷：題庫的題目太少會一直重複，改成現場出（P 在第 1～4 象限、Q 的座標用 a、b 的各種加減乘除組合，見 quad.js）
        // 點到坐標軸的距離：不出兩個坐標一樣的點，句型和數字都現場變（見 quad.js 的 dist）
        if (window.CART_QUAD && /坐標軸的距離/.test(s.name) && (allow.includes('choice') || allow.includes('number')) && Math.random() < 0.65) { const g = window.CART_QUAD.dist(LVOF[mode] || 2); if (g && allow.includes(g.type === 'number' && !allow.includes('number') ? 'choice' : g.type)) return Object.assign(g, { concept: s.name + '・距離', src: '${series} ' + c.name + ' ' + s.id + ' ' + s.name }); }
        if (window.CART_QUAD && /象限/.test(s.name) && allow.includes('choice') && !(opts && opts.concept && !/象限判斷/.test(opts.concept)) && Math.random() < 0.55) { const g = window.CART_QUAD.make(LVOF[mode] || 2); if (g) return Object.assign(g, { concept: s.name + '・象限判斷', src: '${series} ' + c.name + ' ' + s.id + ' ' + s.name }); }
        const tfBank = s.bank.filter(b => b[1] === 't');
        if (tfBank.length && (allow.includes('tf') || s.bank.length === tfBank.length)) {
          const b = tfBank[R(tfBank.length)];
          const base = { hint: b[5] || '想一想：答案放回題目的情境裡說得通嗎？', explain: b[6] || (b[3] ? '合理，可以成立。' : '不合理，必須捨去。'), concept: s.name + '・' + b[7], src: '${series} ' + c.name + ' ' + s.id + ' ' + s.name };
          if (allow.includes('tf')) return Object.assign(base, { type: 'tf', q: b[2], ans: b[3] });
          const ok = b[3] ? '合理，可以成立' : '不合理，必須捨去';
          const wr = b[3] ? ['不合理，必須捨去', '只有整數才合理', '要看單位才能決定'] : ['合理，可以成立', '一定合理', '換成正數就合理'];
          if (allow.includes('choice') || !allow.includes('number')) return Object.assign(base, { type: 'choice', q: b[2], ans: ok, wrong: wr });
          if (s.bank.length === tfBank.length) return Object.assign(base, { type: 'number', q: b[2] + '（合理請填 1，不合理請填 0）', ans: b[3] ? 1 : 0, wrong: b[3] ? [0, 2, -1] : [1, 2, -1] });
        }
        const wantTf = allow.includes('tf') && (!allow.some(t => t === 'choice' || t === 'number') || Math.random() < 0.25);
        let bank4 = s.bank.filter(b => b[1] !== 't' && (!b[8] || allow.includes('figure')));   // 看圖題只給吃得下的玩法
        if (!bank4.length) bank4 = s.bank.filter(b => b[1] !== 't');
        let pool = wantTf ? bank4 : bank4.filter(b => allow.includes('choice') || (b[1] === 'n' && allow.includes('number')));
        if (!pool.length) pool = bank4;
        const want = opts && opts.concept, byC = want ? pool.filter(b => s.name + '・' + b[7] === want) : [];
        if (byC.length) pool = byC; else { const lv = LVOF[mode] || 2, byLv = pool.filter(b => b[0] === lv); if (byLv.length) pool = byLv; }
        const b = pool[R(pool.length)], num = b[1] === 'n';
        const base = { hint: b[5] || '先想想這一節學過的方法，再一步一步算。', explain: b[6] || ('正確答案是 ' + b[3] + '。'), concept: s.name + '・' + b[7], src: '${series} ' + c.name + ' ' + s.id + ' ' + s.name };
        if (wantTf) { const ok = Math.random() < 0.5, show = ok ? b[3] : b[4][R(3)];
          return Object.assign(base, { type: 'tf', q: b[2] + '　答案是「' + show + '」，對嗎？', ans: ok, explain: (ok ? '對，' : '不對，') + base.explain }, b[8] ? { fig: b[8] } : {}); }   // 看圖題改成是非題時，圖也要帶著
        return Object.assign(base, { type: b[8] ? 'figure' : num ? 'number' : 'choice', q: b[2], ans: b[3], wrong: b[4].slice() }, num ? { neg: true } : {}, b[8] ? { fig: b[8] } : {});   // neg：數字鍵盤要有「−」鍵
      }
    }))
  });
})();
`;
  fs.writeFileSync(path.join(__dirname, '../packs', id + '.js'), js);
  console.log(id + '.js', data.map(c => c.st.length).join('+'), '節', Math.round(js.length / 1024) + ' KB'); console.log(stats.join('\n'));
}
build(B1, 'a', '01', '南一數學 中一上（第1冊）', '第1冊（中一上冊）');
build(B2, 'b', '02', '南一數學 中一下（第2冊）', '第2冊（中一下冊）');
