/* =========================================================
 * 南一國小數學教材包的共用工具（給 packs/math-ny-g1a.js ～ math-ny-g6b.js 用）
 * 一冊一個包檔；本檔只放出題小工具和「把學校月考題庫接進來」的轉換，不放題目。
 * 載入順序（cartridge/index.html）：本檔 → 某冊的 exam-bank.js（四下、六下要先載 book.js）→ 那一冊的包檔。
 * 每冊包檔在載入當下讀 window.EXAM_BANK（只認年級學期相符的），所以順序不能亂。
 * ========================================================= */
(function () {
  const A = '../math/assets/';
  const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = a => a[R(0, a.length - 1)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const lcm = (a, b) => a / gcd(a, b) * b;
  const factors = n => { const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; };
  const fr = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; };
  const mx = (n, d) => { if (n <= 0) return null; const g = gcd(n, d); n /= g; d /= g; const w = Math.floor(n / d), r = n % d; return r ? (w ? `${w}又${r}/${d}` : `${r}/${d}`) : String(w); };
  /* 字串算成數值：整數、小數、a/b、w又a/b */
  const fval = s => { s = String(s).trim(); let m = s.match(/^(\d+)又(\d+)\/(\d+)$/); if (m) return +m[1] + m[2] / m[3]; m = s.match(/^(\d+)\/(\d+)$/); if (m) return m[1] / m[2]; return /^\d+(\.\d+)?$/.test(s) ? +s : NaN; };
  /* 小數：用整數算，最後才變小數，避免 0.1 + 0.2 的誤差。dec(253, 2) → '2.53' */
  const dec = (n, p) => { const s = (n / Math.pow(10, p)).toFixed(p); return p ? s.replace(/0+$/, '').replace(/\.$/, '') : s; };
  const tm = m => { const h = Math.floor(m / 60), r = m % 60; return h ? `${h} 時${r ? ` ${r} 分` : ''}` : `${r} 分`; };
  const D = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  /* 國字讀法：10000 以下用千百十；大數分萬、億。cn(2006) → 二千零六 */
  function cn4(n, lead) {
    const s = String(n).padStart(4, '0'), u = ['千', '百', '十', '']; let out = '', zero = false, started = false;
    for (let i = 0; i < 4; i++) {
      const d = +s[i];
      if (d === 0) { if (started) zero = true; continue; }
      if (zero || (lead && !started && i > 0)) out += '零';
      zero = false; started = true;
      out += (d === 1 && u[i] === '十' && !out && !lead) ? '十' : D[d] + u[i];
    }
    return out;
  }
  function cn(n) {
    if (n === 0) return '零';
    const yi = Math.floor(n / 1e8), wan = Math.floor(n / 1e4) % 1e4, one = n % 1e4; let out = '';
    if (yi) out += cn4(yi, false) + '億';
    if (wan) out += cn4(wan, !!out && wan < 1000) + '萬'; else if (out && one) out += '';
    if (one) out += cn4(one, !!out && (one < 1000 || !wan));
    return out;
  }

  /* ---------- 誘答：剛好 3 個、不重複、不會也是對的（num：比數值，不只比字） ---------- */
  function three(ans, cands, more, num) {
    const key = v => num ? String(Math.round(fval(v) * 1e6)) : String(v);
    const seen = new Set([key(ans)]), out = [];
    const push = v => {
      if (v === undefined || v === null || v === '' || (typeof v === 'number' && isNaN(v))) return;
      if (typeof v === 'number' && (!Number.isInteger(v) || v < 0)) return;
      if (num && !(fval(v) >= 0)) return;
      const k = key(v); if (seen.has(k)) return; seen.add(k); out.push(v);
    };
    (cands || []).forEach(v => { if (out.length < 3) push(v); });
    for (let i = 0; out.length < 3 && i < 300; i++) push(more ? more() : typeof ans === 'number' ? ans + pick([-3, -2, -1, 1, 2, 3, 10, -10, 5]) : null);
    for (let k = 1; out.length < 3 && k < 50; k++) push(typeof ans === 'number' ? ans + 7 * k : null);
    while (out.length < 3) { three.fallback = (three.fallback || 0) + 1; out.push(['以上都不對', '算不出來', '題目資料不夠'][out.length]); }
    return out.slice(0, 3);
  }
  const NUM = (q, ans, w, hint, explain) => ({ type: 'number', q, ans, wrong: three(ans, w), hint, explain });
  const CHO = (q, ans, w, hint, explain, more, num) => ({ type: 'choice', q, ans, wrong: three(ans, w, more, num), hint, explain });
  const TF = (q, ans, hint, explain) => ({ type: 'tf', q, ans: !!ans, hint, explain });
  const PAIRS = (q, pairs, hint, explain) => ({ type: 'pairs', q, pairs, ans: '全部配對', hint, explain });
  const ORDER = (q, items, hint, explain) => ({ type: 'order', q, items: items.slice(), ans: items.slice(), hint, explain });
  const uniqPairs = (list, n) => { const out = [], seen = new Set(); shuffle(list).forEach(p => { if (out.length < n && !seen.has(String(p[1])) && !out.some(o => o[0] === p[0])) { seen.add(String(p[1])); out.push(p); } }); return out; };
  /* 一組固定的是非題：[[敘述, 對錯, 詳解], …] 每次抽一題 */
  const tfList = (hint, list) => () => { const [s, a, e] = pick(list); return TF(s, a, hint, e); };
  /* 小數誘答：小數點位置錯、差一點 */
  const decMore = (n, p) => () => dec(Math.max(0, n + pick([-10, -1, 1, 10, n * 9, -Math.floor(n * 0.9)])), p);

  /* 關卡圖：沿用 math/assets/ 的怪物與背景 */
  const MON = [['addition-hero', '1-1', '1-1'], ['addition-hero', '1-2', '1-2'], ['addition-hero', '2-1', '2'], ['addition-hero', '2-2', '2'], ['addition-hero', '3-1', '3'], ['addition-hero', '3-2', '3'],
    ['addition-hero', '4-1', '4'], ['addition-hero', '4-2', '4'], ['addition-hero', '5-1', '5'], ['Division-hero', '1-1', '1-1'], ['Division-hero', '2-1', '2-1'], ['Division-hero', '2-2', '2-2'],
    ['Division-hero', '3-1', '3-1'], ['Division-hero', '3-2', '3-2'], ['Division-hero', '3-3', '3-3'], ['Division-hero', '4-1', '4-1'], ['Division-hero', '4-2', '4-2'], ['Division-hero', '4-3', '4-3'],
    ['Division-hero', '4-4', '4-4'], ['Division-hero', '5-1', '5-1'], ['addition-hero', '2-3', '2'], ['addition-hero', '3-3', '3'], ['addition-hero', '3-4', '3'], ['addition-hero', '3-5', '3'],
    ['addition-hero', '4-3', '4'], ['addition-hero', '4-4', '4'], ['addition-hero', '4-5', '4'], ['addition-hero', '4-6', '4'], ['addition-hero', '4-7', '4'], ['addition-hero', '5-1', '5']];
  const STAGE = [['觀念', '觀念題・是非・配對', 25], ['計算', '計算題・讀題作答', 25], ['挑戰', '應用題・考卷陷阱題', 35]];
  const BOSS = ['小精靈', '守門獸', '大魔王'];
  const pad = n => String(n).padStart(2, '0');
  const TYPES = ['number', 'choice', 'tf', 'pairs', 'order'];
  const CNG = ['', '一', '二', '三', '四', '五', '六'];

  /* ---------- 月考題庫的一題 → 卡帶的一題（不收有圖的題目） ---------- */
  const clean = s => String(s).replace(/\s*[=＝]?\s*（[\s　]*[？?]?[\s　]*）\s*$/, '').replace(/（[\s　]*[？?]?[\s　]*）/g, '□').replace(/[？?。]\s*$/, '').replace(/\s*[=＝]\s*$/, '').trim();
  const isInt = v => /^\d+$/.test(String(v).trim());
  const isFrac = v => /^(\d+又)?\d+\/\d+$/.test(String(v).trim());
  const isDec = v => /^\d+\.\d+$/.test(String(v).trim());
  function convert(r, u) {
    if (!r || !r.q || /</.test(r.q)) return null;
    const base = { q: clean(r.q), hint: u.examHint, explain: r.explain || '' };
    if (!base.q) return null;
    if (r.type === 'tf') return Object.assign(base, { type: 'tf', ans: !!r.answer });
    if (r.type === 'choice') {
      const ch = (r.choices || []).map(x => String(x).trim());
      if (ch.length < 2 || ch.some(x => /</.test(x) || !x)) return null;
      const ans = ch[0];
      if (r.answer !== undefined && String(r.answer).trim() !== ans) return null;   // 題庫約定：第一個是正解
      if (ch.every(isInt)) { const a = +ans, w = three(a, ch.slice(1).map(Number)); if (w.some(x => typeof x !== 'number')) return null; return Object.assign(base, { type: 'number', ans: a, wrong: w }); }
      const numeric = ch.every(x => !isNaN(fval(x)));
      const w = three(ans, ch.slice(1), numeric ? (isFrac(ans) ? () => mx(R(1, 20), R(2, 12)) : null) : null, numeric);
      if (w.some(x => /以上都不對|算不出來|題目資料不夠/.test(x))) return null;
      return Object.assign(base, { type: 'choice', ans, wrong: w });
    }
    if (r.type === 'fill') {
      const a = String(r.answer).trim();
      if (isInt(a)) { const n = +a; return Object.assign(base, { type: 'number', ans: n, wrong: three(n, [n + 1, n - 1, n + 10, n - 10, n * 10]) }); }
      if (isFrac(a)) { const v = fval(a); return Object.assign(base, { type: 'choice', ans: a, wrong: three(a, [], () => mx(Math.max(1, Math.round(v * 6) + pick([-2, -1, 1, 2, 3])), 6), true) }); }
      if (isDec(a)) { const p = a.split('.')[1].length, n = Math.round(+a * Math.pow(10, p)); return Object.assign(base, { type: 'choice', ans: a, wrong: three(a, [dec(n * 10, p), dec(n, p + 1), dec(n + 1, p), dec(n + Math.pow(10, p), p)], decMore(n, p), true) }); }
      return null;
    }
    return null;
  }

  /* ---------- 一冊 ---------- */
  function book(cfg) {
    // cfg: { id, grade:1~6, half:'上'|'下', bookNo:1~12, bankGrade:'一年級上學期' }
    const UNITS = [];
    const label = `南一${CNG[cfg.grade]}${cfg.half}`;
    function unit(no, name, emoji, color, examHint, bankNames, short) {
      const u = { no, name, emoji, color, examHint, short, bankNames: bankNames || [`第 ${no} 單元 ${name}`], gens: [] };
      UNITS.push(u);
      return (c, lv, t, f) => u.gens.push({ c, lv, t, f });
    }
    function attachBank() {
      const E = window.EXAM_BANK;
      if (!E || !new RegExp(cfg.bankGrade).test(E.grade || '')) return 0;
      let n = 0;
      E.bank.forEach(it => {
        const fn = typeof it === 'function';
        let uname = fn ? it.unit : it && it.unit, sample;
        if (fn) { try { sample = it(); } catch (e) { return; } if (!uname && sample) uname = sample.unit; }
        const u = UNITS.find(x => x.bankNames.includes(uname)); if (!u) return;
        const first = fn ? sample : it;
        const q0 = convert(first, u); if (!q0) return;
        const lv = first.trap ? [3] : [1, 2], c = `${u.name}・考卷觀念`;
        const f = fn ? () => { for (let k = 0; k < 8; k++) { let r; try { r = it(); } catch (e) { r = null; } const q = convert(r, u); if (q) return q; } return Object.assign({}, q0, { wrong: q0.wrong && q0.wrong.slice() }); }
          : () => convert(it, u);
        u.gens.push({ c, lv, t: q0.type, exam: fn ? 2 : 1, f }); n++;
      });
      return n;
    }
    function makeGen(u) {
      return function (st, mode, opts) {
        const allow = opts && opts.types && opts.types.length ? opts.types : TYPES;
        let pool = u.gens.filter(x => allow.includes(x.t));
        if (!pool.length) pool = u.gens.filter(x => x.t === 'number' || x.t === 'choice');
        if (!pool.length) pool = u.gens;
        const want = opts && opts.concept;
        const byC = want ? pool.filter(x => x.c === want) : [];
        if (byC.length) pool = byC;
        else { const byLv = pool.filter(x => x.lv.includes(st && st.lv || 2)); if (byLv.length) pool = byLv; }
        const fresh = pool.filter(x => !x.exam), bank = pool.filter(x => x.exam);
        for (let k = 0; k < 10; k++) {
          const g0 = fresh.length && (!bank.length || Math.random() < 0.6) ? pick(fresh) : pick(bank);
          const q = g0.f(); if (!q) continue;
          if (g0.exam && !allow.includes(q.type) && !(allow.includes('choice') && q.type === 'number')) continue;
          q.concept = q.concept || g0.c;
          q.src = `${label} 第${u.no}單元 ${u.name}`;
          return q;
        }
        const fp = fresh.length ? fresh : u.gens.filter(x => !x.exam && allow.includes(x.t)); const g1 = pick(fp.length ? fp : u.gens.filter(x => !x.exam)); const q = g1.f(); q.concept = g1.c; q.src = `${label} 第${u.no}單元 ${u.name}`; return q;
      };
    }
    function done() {
      attachBank();
      const id = cfg.id;
      window.CONTENT_PACKS = window.CONTENT_PACKS || [];
      window.CONTENT_PACKS.push({
        id,
        series: `南一數學 ${CNG[cfg.grade]}${cfg.half}（第${cfg.bookNo}冊）`,
        subject: '數學・國小',
        emoji: '📘',
        where: { level: 'es', grades: [cfg.grade], subject: 'math', book: pad(cfg.bookNo), bookName: `第${cfg.bookNo}冊（${CNG[cfg.grade]}年級${cfg.half}冊）`, edition: '南一' },
        types: TYPES.slice(),
        heroImg: A + 'addition-hero/hero-idle.png',
        heroAtk: A + 'addition-hero/hero-attack.gif',
        heroHurt: A + 'addition-hero/hero-hurt.gif',
        chapters: UNITS.map((u, i) => ({
          id: `${id}-u${pad(u.no)}`,
          unit: pad(u.no),
          name: `第${u.no}單元 ${u.name}`,
          emoji: u.emoji, color: u.color,
          types: TYPES.filter(t => u.gens.some(x => x.t === t)),
          stages: STAGE.map((s, k) => { const m = MON[(i * 3 + k + cfg.bookNo * 2) % MON.length]; return { id: `${u.no}-${k + 1}`, lv: k + 1, boss: `${u.short || u.name.replace(/[、，].*$/, '').slice(0, 6)}${BOSS[k]}`, desc: `${s[0]}：${s[1]}`, t: s[2] + (cfg.grade <= 2 ? 10 : 0), img: `${A}${m[0]}/monster-${m[1]}.png`, bg: `${A}${m[0]}/bg-${m[2]}.jpg` }; }),
          gen: makeGen(u)
        }))
      });
    }
    return { unit, done, UNITS };
  }

  window.MathNy = { R, pick, shuffle, gcd, lcm, factors, fr, mx, fval, dec, tm, cn, three, NUM, CHO, TF, PAIRS, ORDER, uniqPairs, tfList, decMore, book };
})();
