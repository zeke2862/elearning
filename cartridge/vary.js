/* =========================================================
 * 題目變化器（Eric 12-14）：純算式的題目會隨機換成不同的「架構」，數字也重新抽
 *   整數、小數、分數、帶分數都吃（加減乘除）：
 *   gap   填空     36 + □ = 53、0.4 + □ = 1.1、□ ＋ 1/5 = 3/5
 *   expr  哪個算式 「下面哪一個算式的答案是 53？」（選擇題）
 *   word  應用題   糖果、書、公斤、公尺、公升…（小數、分數只出加減）
 *   two   兩步驟   有 a，送出 b，又買了 c，現在有幾？（整數加減）
 * 數字重新抽：位數、小數位數、分母都跟原題一樣，所以不會超過那一關的難度。
 * 同一道原題約三成維持原樣；答案和誘答都用有理數算，不會有小數誤差。
 * 用法：CART_VARY.vary(q, accept) → 新題（沒變就回傳原題）。q 是 { q, ans, type, wrong, … }。
 * ========================================================= */
(function () {
  const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a, pick = a => a[R(0, a.length - 1)];
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a || 1; };
  const rat = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
  const add = (a, b) => rat(a.n * b.d + b.n * a.d, a.d * b.d), sub = (a, b) => rat(a.n * b.d - b.n * a.d, a.d * b.d), mul = (a, b) => rat(a.n * b.n, a.d * b.d), div = (a, b) => b.n === 0 ? null : rat(a.n * b.d, a.d * b.n);
  const eq = (a, b) => !!a && !!b && a.n === b.n && a.d === b.d, val = r => r.n / r.d;
  const calc = (a, o, b) => o === '+' ? add(a, b) : o === '−' ? sub(a, b) : o === '×' ? mul(a, b) : div(a, b);
  const TOK = '\\(?(?:[+−-]?\\d+又\\d+/\\d+|[+−-]?\\d+/\\d+|[+−-]?\\d+(?:\\.\\d+)?)\\)?';
  const RE = new RegExp(`^\\s*(${TOK})\\s*([+−\\-×÷])\\s*(${TOK})\\s*(?:=\\s*\\?)?\\s*$`);

  /* ---- 數字：{ k: 'int'|'dec'|'frac'|'mix', r: 有理數, p: 小數位數 } ---- */
  function parse(t) {
    t = String(t).replace(/[()（）\s]/g, '').replace(/−/g, '-').replace(/^\+/, ''); let m;
    if ((m = /^(-?)(\d+)又(\d+)\/(\d+)$/.exec(t))) { if (+m[4] === 0) return null; return { k: 'mix', r: rat((m[1] ? -1 : 1) * (+m[2] * +m[4] + +m[3]), +m[4]) }; }
    if ((m = /^(-?\d+)\/(\d+)$/.exec(t))) return +m[2] === 0 ? null : { k: 'frac', r: rat(+m[1], +m[2]) };
    if ((m = /^(-?)(\d+)\.(\d+)$/.exec(t))) { const p = m[3].length; if (p > 4) return null; return { k: 'dec', p, r: rat((m[1] ? -1 : 1) * +(m[2] + m[3]), Math.pow(10, p)) }; }
    if ((m = /^-?\d+$/.exec(t))) return { k: 'int', r: rat(+t, 1) };
    return null;
  }
  /* 用某個型態的樣子把有理數寫出來；寫不出來（例如 1/3 要寫成小數）就回傳 null */
  function fmt(r, k, p, mixed) {
    const neg = r.n < 0, a = Math.abs(r.n); let s;
    if (k === 'dec') { const q = rat(a, r.d); if (Math.pow(10, p) % q.d !== 0) { let pp = p; while (pp < 4 && Math.pow(10, pp) % q.d !== 0) pp++; if (Math.pow(10, pp) % q.d !== 0) return null; p = pp; } s = (a / r.d).toFixed(p).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, ''); }
    else if (r.d === 1) s = String(a);
    else if (k === 'int') return null;
    else if (mixed && a > r.d) { const w = Math.floor(a / r.d), rem = a % r.d; s = rem ? `${w}又${rem}/${r.d}` : String(w); }
    else s = `${a}/${r.d}`;
    return neg ? '−' + s : s;
  }
  const show = (v, s) => (s.charAt(0) === '−' ? `(${s})` : s);
  const num = (v, s) => (v.k === 'int' || v.k === 'dec') ? Number(s.replace('−', '-')) : null;   // 給「打數字」的玩法用的數值

  /* ---- 數字重新抽：位數／小數位數／分母不變 ---- */
  const digitsOf = n => String(Math.abs(n)).length, rd = d => d <= 1 ? R(1, 9) : R(Math.pow(10, d - 1), Math.pow(10, d) - 1);
  function rerollTok(v) {
    if (v.k === 'int') { const x = v.r.n; if (x < 0) return v; return { k: 'int', r: rat(rd(digitsOf(x)), 1) }; }
    if (v.k === 'dec') { const sc = Math.round(v.r.n * Math.pow(10, v.p) / v.r.d); if (sc < 0) return v; let n = rd(digitsOf(sc)); if (n % 10 === 0) n += R(1, 9); return { k: 'dec', p: v.p, r: rat(n, Math.pow(10, v.p)) }; }
    if (v.r.n < 0) return v;
    const d = v.r.d, mx = Math.max(2, Math.ceil(val(v.r) * d)); let n = R(1, mx); if (n % d === 0) n++;       // 分母不變，分子重抽（可以是帶分數）
    return { k: v.k, r: rat(n, d) };
  }
  function rerollPair(x, o, y, kind) {
    for (let t = 0; t < 12; t++) {
      if (o === '÷' || (o === '×' && kind !== 'int')) return null;
      if (kind !== 'int' && (o === '×')) return null;
      let a = rerollTok(x), b = rerollTok(y);
      if (kind === 'int' && o === '×') { if (a.r.n === 0 || b.r.n === 0) continue; }
      if (o === '−' && val(a.r) < val(b.r)) [a, b] = [b, a];
      if (o === '−' && val(a.r) === val(b.r)) continue;
      return [a, b];
    }
    return null;
  }

  /* ---- 誘答 ---- */
  function wrongs(ans, k, p, mixed, extra, wantNum, allowNeg) {
    const out = [], seen = new Set([fmt(ans, k, p, mixed)]), A = val(ans), cands = [];
    (extra || []).forEach(e => e && cands.push(e));
    if (k === 'int' || k === 'dec') { const st = k === 'dec' ? 1 / Math.pow(10, p) : 1; [st, -st, 2 * st, -2 * st, 10 * st, -10 * st, 1, -1, 5 * st, 0.1].forEach(d => cands.push(rat(Math.round((A + d) * 1e4), 1e4))); if (k === 'dec') { cands.push(rat(Math.round(A * 10 * 1e4), 1e4), rat(Math.round(A * 1e3 / 10), 1e3)); } else cands.push(rat(ans.n * 2, ans.d)); }
    else { cands.push(rat(ans.n + 1, ans.d), rat(ans.n - 1, ans.d), rat(ans.n, ans.d + 1), rat(ans.n, Math.max(1, ans.d - 1)), rat(ans.n + ans.d, ans.d), rat(ans.n * 2, ans.d), ans.n ? rat(ans.d, Math.abs(ans.n)) : null, rat(ans.n + 2, ans.d)); }
    for (const c of cands) { if (!c) continue; const s = fmt(c, k, p, mixed); if (s === null || seen.has(s)) continue; if (!allowNeg && c.n < 0) continue; if (c.n === 0 && A !== 0) continue; seen.add(s); out.push(wantNum ? Number(s.replace('−', '-')) : s); if (out.length >= 3) break; }
    return out.length === 3 ? out : null;
  }

  /* ---- 應用題 ---- */
  const NAMES = ['小明', '小美', '阿傑', '小華', '小安', '小玉', '小宇', '小芸', '阿龍', '小庭', '小文', '小凱', '小琪', '小婷', '阿豪', '小潔', '小翔', '小晴', '阿哲', '小薇', '小峰', '小珊', '阿志', '小慧'];
  const COUNT = [['糖果', '顆'], ['鉛筆', '支'], ['貼紙', '張'], ['書', '本'], ['蘋果', '個'], ['彈珠', '顆'], ['氣球', '個'], ['卡片', '張'], ['餅乾', '片'], ['玩具車', '輛'], ['花', '朵'], ['積木', '塊'], ['郵票', '張'], ['橡皮擦', '個'], ['蛋糕', '塊'], ['小魚', '條'], ['小鳥', '隻'], ['蠟筆', '支'], ['筆記本', '本'], ['貝殼', '個'], ['硬幣', '枚'], ['樹苗', '棵'], ['巧克力', '塊'], ['麵包', '個'], ['橘子', '顆'], ['星星貼紙', '張']];
  const MEAS = [['白米', '公斤'], ['果汁', '公升'], ['緞帶', '公尺'], ['麵粉', '公斤'], ['牛奶', '公升'], ['繩子', '公尺'], ['沙子', '公斤'], ['布料', '公尺'], ['油漆', '公升'], ['黏土', '公斤']];
  const WORD = {
    '+': [(a, b, n, it, u) => `${n}有 ${a} ${u}${it}，又得到 ${b} ${u}，現在一共有幾${u}？`,
      (a, b, n, it, u) => `盒子裡有 ${a} ${u}${it}，又放進 ${b} ${u}，現在共有幾${u}？`,
      (a, b, n, it, u) => `${n}昨天收集了 ${a} ${u}${it}，今天收集了 ${b} ${u}，兩天一共收集幾${u}？`,
      (a, b, n, it, u) => `${n}早上收到 ${a} ${u}${it}，下午又收到 ${b} ${u}，這一天總共收到幾${u}？`,
      (a, b, n, it, u) => `班上有 ${a} ${u}${it}，老師又發下來 ${b} ${u}，現在班上共有幾${u}？`,
      (a, b, n, it, u) => `左邊的籃子裝了 ${a} ${u}${it}，右邊的籃子裝了 ${b} ${u}，兩個籃子合起來有幾${u}？`,
      (a, b, n, it, u) => `${n}先準備了 ${a} ${u}${it}，媽媽又給了 ${b} ${u}，${n}現在手上有幾${u}？`,
      (a, b, n, it, u) => `第一堆有 ${a} ${u}${it}，第二堆有 ${b} ${u}，把兩堆合在一起共有多少${u}？`,
      (a, b, n, it, u) => `商店上午進貨 ${a} ${u}${it}，下午進貨 ${b} ${u}，今天一共進貨多少${u}？`,
      (a, b, n, it, u) => `${n}和好朋友一起收集${it}，${n}收集了 ${a} ${u}，朋友收集了 ${b} ${u}，他們共收集幾${u}？`],
    '−': [(a, b, n, it, u) => `${n}有 ${a} ${u}${it}，送給朋友 ${b} ${u}，還剩幾${u}？`,
      (a, b, n, it, u) => `店裡有 ${a} ${u}${it}，賣掉 ${b} ${u}，還剩幾${u}？`,
      (a, b, n, it, u) => `${n}原本有 ${a} ${u}${it}，用掉 ${b} ${u}，現在還有幾${u}？`,
      (a, b, n, it, u) => `${n}有 ${a} ${u}${it}，不小心弄丟了 ${b} ${u}，還剩下幾${u}？`,
      (a, b, n, it, u) => `一共有 ${a} ${u}${it}，被同學借走 ${b} ${u}，現在還剩幾${u}？`,
      (a, b, n, it, u) => `${n}準備了 ${a} ${u}${it}，吃掉 ${b} ${u}，還剩幾${u}？`,
      (a, b, n, it, u) => `倉庫裡有 ${a} ${u}${it}，今天運出去 ${b} ${u}，倉庫裡還剩多少${u}？`,
      (a, b, n, it, u) => `${n}有 ${a} ${u}${it}，比弟弟多 ${b} ${u}，弟弟有幾${u}？`,
      (a, b, n, it, u) => `原來有 ${a} ${u}${it}，壞掉了 ${b} ${u}，還能用的有幾${u}？`,
      (a, b, n, it, u) => `${n}把 ${a} ${u}${it}分成兩堆，其中一堆是 ${b} ${u}，另一堆有幾${u}？`],
    '×': [(a, b, n, it, u) => `每盒有 ${a} ${u}${it}，買了 ${b} 盒，一共有幾${u}？`,
      (a, b, n, it, u) => `一排有 ${a} ${u}${it}，擺了 ${b} 排，一共有幾${u}？`,
      (a, b, n, it, u) => `${n}每天做 ${a} ${u}${it}，做了 ${b} 天，一共做了幾${u}？`,
      (a, b, n, it, u) => `${n}買了 ${b} 包${it}，每包有 ${a} ${u}，一共買了幾${u}？`,
      (a, b, n, it, u) => `每位同學分到 ${a} ${u}${it}，共有 ${b} 位同學，一共需要幾${u}？`,
      (a, b, n, it, u) => `一個盤子放 ${a} ${u}${it}，擺了 ${b} 個盤子，總共有幾${u}？`,
      (a, b, n, it, u) => `${n}每個星期做 ${a} ${u}${it}，做了 ${b} 個星期，一共做了幾${u}？`,
      (a, b, n, it, u) => `一輛車可以載 ${a} ${u}${it}，${b} 輛車一共可以載幾${u}？`,
      (a, b, n, it, u) => `每個袋子裡裝 ${a} ${u}${it}，有 ${b} 個袋子，全部共有幾${u}？`,
      (a, b, n, it, u) => `每一組發 ${a} ${u}${it}，一共 ${b} 組，需要準備幾${u}？`],
    '÷': [(a, b, n, it, u) => `${a} ${u}${it}平分給 ${b} 位同學，每人分到幾${u}？`,
      (a, b, n, it, u) => `${a} ${u}${it}，每 ${b} ${u}裝一袋，可以裝幾袋？`,
      (a, b, n, it, u) => `${n}把 ${a} ${u}${it}平均放進 ${b} 個盒子，每盒放幾${u}？`,
      (a, b, n, it, u) => `${n}要把 ${a} ${u}${it}平均分給 ${b} 個朋友，每個朋友可以分到幾${u}？`,
      (a, b, n, it, u) => `有 ${a} ${u}${it}，如果每 ${b} ${u}放一盤，需要幾盤？`,
      (a, b, n, it, u) => `${a} ${u}${it}平均分成 ${b} 堆，每堆有幾${u}？`,
      (a, b, n, it, u) => `全班分成 ${b} 組，共有 ${a} ${u}${it}要平均分，每組分到幾${u}？`,
      (a, b, n, it, u) => `老師把 ${a} ${u}${it}分給 ${b} 位小朋友，每人拿到一樣多，每人拿幾${u}？`,
      (a, b, n, it, u) => `${a} ${u}${it}每 ${b} ${u}綁成一束，可以綁成幾束？`,
      (a, b, n, it, u) => `${n}把 ${a} ${u}${it}裝進箱子，每個箱子裝 ${b} ${u}，需要幾個箱子？`]
  };
  const HINT = { '+': '把兩個數量「合起來」，用加法。', '−': '「送出、用掉、賣掉」是拿走一部分，用減法。', '×': '每一份一樣多、有好幾份，用乘法。', '÷': '平分、每幾個一組，用除法。' };
  const INV = { '+': (r, a, b) => `${r} − ${a} = ${b}`, '−': (r, a, b) => `${a} − ${r} = ${b}`, '×': (r, a, b) => `${r} ÷ ${a} = ${b}`, '÷': (r, a, b) => `${a} ÷ ${r} = ${b}` };

  function vary(q, accept) {
    if (!q || typeof q.q !== 'string' || q._rv || (q.type && !['number', 'choice', 'fill'].includes(q.type))) return q;
    const m = RE.exec(q.q); if (!m) return window.CART_VARY_GEO ? window.CART_VARY_GEO.make(q, accept) : q;      // 不是純算式：試試幾何、單位換算的應用題
    const X = parse(m[1]), Y = parse(m[3]), A = parse(q.ans), o = m[2] === '-' ? '−' : m[2];
    if (!X || !Y || !A) return q;
    const r0 = calc(X.r, o, Y.r); if (!eq(r0, A.r)) return q;                                  // 原題的答案要對得上，才敢換架構
    const typed = q.type === 'number', canChoice = window.CART_QT ? window.CART_QT.itemOk('choice', accept) : true;
    // 答案的樣子：沿用原題答案的型態（整數、小數、分數、帶分數）
    const mixedAns = A.k === 'mix' || X.k === 'mix' || Y.k === 'mix';
    const kind = (X.k === 'int' && Y.k === 'int') ? (A.k === 'dec' ? 'dec' : A.k === 'int' ? 'int' : A.k) : (A.k);
    const base = { concept: q.concept, src: q.src, _ch: q._ch, _st: q._st };
    if (Math.random() < 0.06) return q;                                                        // 只有少數維持原樣，其餘都換數字、換說法

    // 要用的數字：多半重新抽
    let x = X, y = Y;
    if (Math.random() < 0.8) { const rr = rerollPair(X, o, Y, (X.k === 'int' && Y.k === 'int') ? 'int' : X.k === 'dec' || Y.k === 'dec' ? 'dec' : 'frac'); if (rr) { x = rr[0]; y = rr[1]; } }
    const r = calc(x.r, o, y.r); if (!r) return q;
    const pAns = A.k === 'dec' ? A.p : Math.max(x.p || 0, y.p || 0, o === '×' ? (x.p || 0) + (y.p || 0) : 0);
    const resK = (x === X && y === Y) ? A.k : (x.k === 'dec' || y.k === 'dec') ? 'dec' : (x.k === 'int' && y.k === 'int') ? (r.d === 1 ? 'int' : 'dec') : (r.d === 1 ? 'int' : (x.k === 'mix' || y.k === 'mix' || mixedAns) ? 'mix' : 'frac');
    const pRes = resK === 'dec' ? Math.max(pAns, 1) : 0, rs = fmt(r, resK, pRes, resK === 'mix');
    if (rs === null) return q;
    const xs = fmt(x.r, x.k, x.p || 0, x.k === 'mix'), ys = fmt(y.r, y.k, y.p || 0, y.k === 'mix'); if (xs === null || ys === null) return q;
    const numeric = k => k === 'int' || k === 'dec';

    const forms = ['gap1', 'gap2'];
    const nonneg = x.r.n >= 0 && y.r.n >= 0 && r.n >= 0;
    if (nonneg && (numeric(x.k) && numeric(y.k) ? (o !== '÷' || r.d === 1 || resK === 'dec') : (o === '+' || o === '−'))) forms.push('word', 'word');
    if (nonneg && x.k === 'int' && y.k === 'int' && r.d === 1 && (o === '+' || o === '−') && r.n >= 1) forms.push('two', 'rev', 'rev');
    if (nonneg && x.k === 'int' && y.k === 'int' && r.d === 1 && o === '−' && r.n >= 1) forms.push('cmp');
    if (canChoice) forms.push('expr', 'expr');
    const f = pick(forms);
    const out = (o2) => Object.assign({ q: '', hint: '', explain: '' }, base, o2);

    if (f === 'gap1' || f === 'gap2') {
      const left = f === 'gap2', miss = left ? x : y;
      if (o === '×' && (left ? y : x).r.n === 0) return q; if (o === '÷' && ((!left && (x.r.n === 0 || r.n === 0)) || (left && y.r.n === 0))) return q;
      const ms = left ? xs : ys, k = miss.k, p = miss.p || 0, mix = k === 'mix';
      if (typed && !numeric(k)) return q;
      const text = left ? `□ ${o} ${show(y, ys)} = ${rs}` : `${show(x, xs)} ${o} □ = ${rs}`;
      const w = wrongs(miss.r, k, p, mix, [], typed, miss.r.n < 0); if (!w) return q;
      return out({ type: typed ? 'number' : 'choice', q: text, ans: typed ? num(miss, ms) : ms, wrong: w, hint: '把□放回算式，等號兩邊要一樣大。可以用相反的算法（加↔減、乘↔除）找出□。', explain: `${text.replace('□', ms)}，所以 □ = ${ms}。（檢查：${INV[o](rs, xs, ys)}）` });
    }
    if (f === 'expr') {
      const good = `${show(x, xs)} ${o} ${show(y, ys)}`, bads = new Set(), tw = v => { const c = []; if (v.k === 'int') c.push(rat(v.r.n + 1, 1), rat(v.r.n - 1, 1), rat(v.r.n + 2, 1), rat(v.r.n * 2, 1)); else if (v.k === 'dec') { const st = Math.pow(10, -(v.p || 1)); c.push(rat(Math.round((val(v.r) + st) / st), Math.round(1 / st)), rat(Math.round((val(v.r) - st) / st), Math.round(1 / st)), rat(Math.round((val(v.r) + 10 * st) / st), Math.round(1 / st))); } else c.push(rat(v.r.n + v.r.d, v.r.d), rat(v.r.n + 1, v.r.d), rat(v.r.n - 1, v.r.d), rat(v.r.n + 2, v.r.d)); return c.filter(t => t.n > 0).map(t => ({ k: v.k, p: v.p, r: t })); };   // 誘答的數字不要出現 0
      const ops = o === '+' ? ['−'] : o === '−' ? ['+'] : o === '×' ? ['+', '−'] : ['×']; const cands = [];
      tw(x).forEach(t => cands.push([t, o, y])); tw(y).forEach(t => cands.push([x, o, t])); ops.forEach(op => cands.push([x, op, y]));
      const sh = cands.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
      for (const [p1, op, p2] of sh) { if (bads.size >= 3) break; const v = calc(p1.r, op, p2.r); const s1 = fmt(p1.r, p1.k, p1.p || 0, p1.k === 'mix'), s2 = fmt(p2.r, p2.k, p2.p || 0, p2.k === 'mix'); if (!v || eq(v, r) || s1 === null || s2 === null || (op === '−' && val(p1.r) < val(p2.r))) continue; bads.add(`${show(p1, s1)} ${op} ${show(p2, s2)}`); }
      if (bads.size < 3) return q;
      return out({ type: 'choice', q: `下面哪一個算式的答案是 ${rs}？`, ans: good, wrong: [...bads], hint: `把每個選項都算一算，找出剛好等於 ${rs} 的那一個。`, explain: `${good} = ${rs}，其他的算式答案都不是 ${rs}。` });
    }
    if (f === 'rev' || f === 'cmp') {              // 反推原本有幾個／比較多幾個
      const [it, u] = pick(COUNT), n = pick(NAMES), rr = x.r, text = f === 'cmp'
        ? pick([`${n}有 ${xs} ${u}${it}，弟弟有 ${ys} ${u}，${n}比弟弟多幾${u}？`, `甲班有 ${xs} ${u}${it}，乙班有 ${ys} ${u}，甲班比乙班多幾${u}？`, `${n}存了 ${xs} ${u}${it}，朋友存了 ${ys} ${u}，${n}比朋友多存了幾${u}？`])
        : (o === '+' ? pick([`${n}有一些${it}，又得到 ${ys} ${u}之後，一共有 ${rs} ${u}，原本有幾${u}？`, `盒子裡原來有一些${it}，放進 ${ys} ${u}後，變成 ${rs} ${u}，原來有幾${u}？`])
          : pick([`${n}有一些${it}，送給朋友 ${ys} ${u}之後，還剩 ${rs} ${u}，原本有幾${u}？`, `店裡有一些${it}，賣掉 ${ys} ${u}後，還剩 ${rs} ${u}，原來有幾${u}？`]));
      const ansV = f === 'cmp' ? r : x.r, w = wrongs(ansV, 'int', 0, false, [], typed, false); if (!w) return q;
      const aS = String(ansV.n);
      return out({ type: typed ? 'number' : 'choice', q: text, ans: typed ? ansV.n : aS, wrong: typed ? w : w.map(String), hint: f === 'cmp' ? '比較「多幾個」，用大的數減小的數。' : '想想事情發生的順序，倒著算回去：加了就減回來，用掉就加回去。', explain: f === 'cmp' ? `${xs} − ${ys} = ${rs}。` : (o === '+' ? `原本 + ${ys} = ${rs}，所以原本是 ${rs} − ${ys} = ${aS}。` : `原本 − ${ys} = ${rs}，所以原本是 ${rs} + ${ys} = ${aS}。`) });
    }
    if (f === 'word') {
      const isNum = numeric(x.k) && numeric(y.k);
      const [it, u] = isNum && x.k === 'int' && y.k === 'int' ? pick(COUNT) : pick(MEAS), n = pick(NAMES), tpl = pick(WORD[o]);
      if (typed && !numeric(resK)) return q;
      const w = wrongs(r, resK, pRes, resK === 'mix', [], typed, false); if (!w) return q;
      return out({ type: typed ? 'number' : 'choice', q: tpl(xs, ys, n, it, u), ans: typed ? num({ k: resK }, rs) : rs, wrong: w, hint: `先想想這件事該用加、減、乘還是除。${HINT[o]}`, explain: `列式：${xs} ${o} ${ys} = ${rs}，所以答案是 ${rs}。` });
    }
    // two：兩步驟（整數加減）
    const a = x.r.n, b = y.r.n, n = pick(NAMES), [it, u] = pick(COUNT);
    let c, text, res;
    if (o === '+') { c = R(1, Math.max(1, Math.min(a + b - 1, Math.max(a, b)))); res = a + b - c; text = `${n}有 ${a} ${u}${it}，又得到 ${b} ${u}，後來送給朋友 ${c} ${u}，現在還有幾${u}？`; }
    else { c = R(1, Math.max(1, Math.max(a, b))); res = a - b + c; text = `${n}有 ${a} ${u}${it}，送出 ${b} ${u}，後來又買了 ${c} ${u}，現在有幾${u}？`; }
    if (res < 0) return q;
    const rr = rat(res, 1), w = wrongs(rr, 'int', 0, false, [rat(res + 2 * c, 1), rat(Math.abs(a - b - c), 1)], typed, false); if (!w) return q;
    return out({ type: typed ? 'number' : 'choice', q: text, ans: typed ? res : String(res), wrong: typed ? w : w.map(String), hint: '兩個步驟：先算前面的，再接著算後面的，一步一步來。', explain: `先算 ${o === '+' ? `${a} + ${b} = ${a + b}，再 ${a + b} − ${c} = ${res}` : `${a} − ${b} = ${a - b}，再 ${a - b} + ${c} = ${res}`}，所以答案是 ${res}。` });
  }
  window.CART_VARY = { vary, parse, fmt, calc, rat, eq, RE };
})();
