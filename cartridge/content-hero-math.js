/* =========================================================
 * 教材包：勇者系列（國小數學・整數勇者 六章）
 * 引擎與內容分離（鐵律 14）：遊戲模組只認得 CONTENT.gen(stage, mode) 回傳的
 *   { q:題目文字, ans:答案, hint:小老師提示, explain:答錯解說, wrong:[三個誘答] }
 * 關卡資料（名稱、位數、怪物）照原本六款勇者遊戲；出題邏輯依原章改寫成共用格式。
 * ========================================================= */
(function () {
  const A = '../math/assets/';
  const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = arr => arr[R(0, arr.length - 1)];
  const rd = d => d <= 1 ? R(1, 9) : R(Math.pow(10, d - 1), Math.pow(10, d) - 1);
  const PLACE = ['個', '十', '百', '千', '萬', '十萬'];
  const M = '−';                                  // 顯示用負號
  const show = n => (typeof n === 'number' && n < 0) ? M + (-n) : String(n);
  const sgn = v => v < 0 ? `(${M}${-v})` : `(+${v})`;

  // ---------- 誘答：先放「真實常見錯誤」，不夠再補 ±1、±10 ----------
  function distract(ans, errs, allowNeg) {
    const out = [], seen = new Set([String(ans)]);
    const push = v => {
      if (v === undefined || v === null) return;
      if (typeof v === 'number' && (!Number.isFinite(v) || (!allowNeg && v < 0))) return;
      const k = String(v); if (seen.has(k)) return; seen.add(k); out.push(v);
    };
    (errs || []).forEach(push);
    if (typeof ans === 'number') {
      [1, -1, 10, -10, 2, -2, 100, -100, 11, -11].forEach(d => out.length < 3 && push(ans + d));
      if (allowNeg) push(-ans);
    }
    while (out.length < 3) push(typeof ans === 'number' ? ans + R(3, 20) * (Math.random() < .5 ? -1 : 1) : ans + '?' + out.length);
    return out.slice(0, 3);
  }
  const digits = n => String(n).split('').reverse().map(Number);

  // ===================== 加法 =====================
  function genAdd(st) {
    let d1 = st.d1, d2 = st.d2;
    if (!d1) { d1 = R(1, 4); d2 = R(1, 4); }
    const a = rd(d1), b = rd(d2), ans = a + b;
    const A1 = digits(a), B1 = digits(b), n = Math.max(A1.length, B1.length);
    let carry = 0; const steps = []; let noCarry = '';
    for (let i = 0; i < n; i++) {
      const x = A1[i] || 0, y = B1[i] || 0, s = x + y + carry;
      steps.push(`${PLACE[i]}位：${x} + ${y}${carry ? ' + 進位 1' : ''} = ${s}` + (s >= 10 ? `，寫 ${s % 10}、進 1` : ''));
      noCarry = ((x + y) % 10) + noCarry;
      carry = s >= 10 ? 1 : 0;
    }
    if (carry) steps.push(`最後的進位 1 寫在最前面`);
    return {
      q: `${a} + ${b}`, ans,
      hint: n > 1 ? '直式加法：從個位開始加，滿 10 要進位到左邊一位。' : '數一數：從大的數往上數小的數那麼多下。',
      explain: steps.join('；') + `。所以 ${a} + ${b} = ${ans}。`,
      wrong: distract(ans, [+noCarry, ans - 10, ans + 1])
    };
  }

  // ===================== 減法 =====================
  function genSub(st) {
    let a, b;
    do { a = rd(st.d1); b = rd(st.d2); if (a < b) [a, b] = [b, a]; } while (a === b);
    const ans = a - b, A1 = digits(a), B1 = digits(b);
    let borrow = 0; const steps = []; let bigMinusSmall = '';
    for (let i = 0; i < A1.length; i++) {
      let x = A1[i] - borrow; const y = B1[i] || 0;
      bigMinusSmall = Math.abs(A1[i] - y) + bigMinusSmall;
      if (i >= B1.length && !borrow) { steps.push(`${PLACE[i]}位：${x} 直接寫下來`); continue; }
      if (x < y) { steps.push(`${PLACE[i]}位：${x} 不夠減 ${y}，向${PLACE[i + 1]}位借 1 → ${x + 10} − ${y} = ${x + 10 - y}`); borrow = 1; }
      else { steps.push(`${PLACE[i]}位：${x} − ${y} = ${x - y}`); borrow = 0; }
    }
    return {
      q: `${a} − ${b}`, ans,
      hint: A1.length > 1 ? '直式減法：從個位開始減，不夠減就向左邊借 1 當 10。' : '從大的數往回數小的數那麼多下。',
      explain: steps.join('；') + `。所以 ${a} − ${b} = ${ans}。`,
      wrong: distract(ans, [+bigMinusSmall, ans + 10, ans - 1])
    };
  }

  // ===================== 乘法 =====================
  function rr(r) { return r === 'mixed' ? rd(R(1, 4)) : R(r[0], r[1]); }
  function genMul(st) {
    const a = rr(st.r1), b = rr(st.r2), ans = a * b;
    let explain;
    if (a < 10 && b < 10) explain = `九九乘法：${a} × ${b} = ${ans}。`;
    else {
      const B1 = digits(b), parts = B1.map((d, i) => ({ d, v: d * Math.pow(10, i) })).filter(p => p.d);
      if (parts.length === 1 && b < 10) {
        const A1 = digits(a).map((d, i) => d * Math.pow(10, i)).filter(v => v).reverse();
        explain = `把 ${a} 拆開：${A1.join(' + ')}，各自乘 ${b}：` + A1.map(v => `${v}×${b}=${v * b}`).join('、') + `，加起來 = ${ans}。`;
      } else {
        explain = `把 ${b} 拆開：${parts.map(p => p.v).reverse().join(' + ')}，` + parts.reverse().map(p => `${a}×${p.v}=${a * p.v}`).join('、') + `，加起來 = ${ans}。`;
      }
    }
    // 常見錯：忘了進位（只用一位數乘數時）、少乘一次、多乘一次
    let noCarry = null;
    if (b < 10) noCarry = +digits(a).map(d => (d * b) % 10).reverse().join('');
    return {
      q: `${a} × ${b}`, ans,
      hint: (a < 10 && b < 10) ? `背背看九九乘法的「${Math.min(a, b)}」那一排。` : '把大的數拆成整十、整百，分開乘再加起來。',
      explain, wrong: distract(ans, [noCarry, ans - a, ans + b])
    };
  }

  // ===================== 除法 =====================
  function genDiv(st) {
    let a, b, q, r = 0;
    for (let t = 0; t < 500; t++) {
      b = rr(st.r2);
      const lo = st.r1 === 'mixed' ? 2 : st.r1[0], hi = st.r1 === 'mixed' ? 9999 : st.r1[1];
      const qlo = Math.max(st.qmin || 1, Math.ceil(lo / b)), qhi = Math.min(st.qmax || 1e9, Math.floor(hi / b));
      if (qhi < qlo) continue;
      q = R(qlo, qhi);
      r = (st.remRate && Math.random() < st.remRate && b > 1) ? R(1, b - 1) : 0;
      a = b * q + r;
      if (a <= hi && b > 1) break;
    }
    const ans = r ? `${q}…${r}` : q;
    const explain = r
      ? `想一想：${b} × ${q} = ${b * q}，${a} − ${b * q} = ${r}，比 ${b} 小，所以商 ${q} 餘 ${r}。`
      : `想一想：${b} × ${q} = ${a}，所以 ${a} ÷ ${b} = ${q}。`;
    const wrong = r ? distract(ans, [`${q - 1}…${r + b}`, `${q + 1}…${r}`, `${q}…${r + 1}`, `${q}`])
                    : distract(ans, [q + 1, q - 1, q + 10]);
    return { q: `${a} ÷ ${b}`, ans, hasRem: !!st.remRate,
      hint: `想一想：${b} 乘以多少會等於（或最接近又不超過）${a}？`, explain, wrong };
  }

  // ===================== 四則 =====================
  // 產生算式 tokens，回傳 {txt, ans, steps, wrongL2R}
  const OPS = { '+': '+', '-': '−', '*': '×', '/': '÷' };
  function evalFlat(tk, steps) {           // tk：[n, op, n, op, n...]（無括號）
    tk = tk.slice();
    for (let i = 1; i < tk.length; i += 2) if (tk[i] === '*' || tk[i] === '/') {
      const v = tk[i] === '*' ? tk[i - 1] * tk[i + 1] : tk[i - 1] / tk[i + 1];
      steps && steps.push(`先算乘除：${tk[i - 1]} ${OPS[tk[i]]} ${tk[i + 1]} = ${v}`);
      tk.splice(i - 1, 3, v); i -= 2;
    }
    while (tk.length > 1) {
      const v = tk[1] === '+' ? tk[0] + tk[2] : tk[0] - tk[2];
      steps && steps.push(`${steps.length ? '再' : ''}由左往右加減：${tk[0]} ${OPS[tk[1]]} ${tk[2]} = ${v}`);
      tk.splice(0, 3, v);
    }
    return tk[0];
  }
  function l2r(tk) { let v = tk[0]; for (let i = 1; i < tk.length; i += 2) v = tk[i] === '+' ? v + tk[i + 1] : tk[i] === '-' ? v - tk[i + 1] : tk[i] === '*' ? v * tk[i + 1] : v / tk[i + 1]; return v; }
  function genFour(st) {
    const K = st.kind;
    const cfg = { addsub3: [3, '+-'], muldiv3: [3, '*/'], four4: [4, '+-*/'], mixed3: [3, '+-*/'], mixed4: [4, '+-*/'],
                  paren3: [3, '+-*/', 1], paren4: [4, '+-*/', 1], final5: [5, '+-*/', 0.5] }[K] || [3, '+-'];
    const [n, opset, pRate] = cfg;
    for (let t = 0; t < 2000; t++) {
      const ops = []; for (let i = 0; i < n - 1; i++) ops.push(opset[R(0, opset.length - 1)]);
      if (K === 'muldiv3' || K === 'four4') { /* 允許全乘除 */ } else if (opset.length === 4 && !ops.some(o => o === '*' || o === '/')) continue;
      const nums = []; for (let i = 0; i < n; i++) nums.push(ops[i - 1] === '/' || ops[i] === '*' || ops[i - 1] === '*' ? R(2, 9) : R(2, opset === '+-' ? 99 : 30));
      for (let i = 0; i < n - 1; i++) if (ops[i] === '/') nums[i] = nums[i + 1] * R(2, 9);  // 整除
      // 括號：包住相鄰兩數的一個加減
      let g = -1;
      if (pRate && Math.random() < pRate) { const c = []; for (let i = 0; i < n - 1; i++) if ((ops[i] === '+' || ops[i] === '-') && ops[i - 1] !== '/') c.push(i); if (!c.length) continue; g = pick(c); }
      const steps = []; let ans;
      if (g >= 0) {
        const inner = ops[g] === '+' ? nums[g] + nums[g + 1] : nums[g] - nums[g + 1];
        if (inner <= 0) continue;
        steps.push(`先算括號：${nums[g]} ${OPS[ops[g]]} ${nums[g + 1]} = ${inner}`);
        const tk = []; for (let i = 0; i < n; i++) { if (i === g + 1) continue; tk.push(i === g ? inner : nums[i]); if (i < n - 1 && i !== g) tk.push(ops[i]); }
        if (tk.some((x, i) => i % 2 === 1 && x === '/' && (tk[i - 1] % tk[i + 1] !== 0))) continue;
        ans = evalFlat(tk, steps);
      } else {
        const tk = []; nums.forEach((x, i) => { tk.push(x); if (i < n - 1) tk.push(ops[i]); });
        ans = evalFlat(tk, steps);
        var wL = l2r(tk);
      }
      if (!Number.isInteger(ans) || ans < 0 || ans > 9999) continue;
      let txt = ''; for (let i = 0; i < n; i++) { if (i === g) txt += '('; txt += nums[i]; if (g >= 0 && i === g + 1) txt += ")"; if (i < n - 1) txt += ` ${OPS[ops[i]]} `; }
      const errs = [];
      if (typeof wL === 'number' && Number.isInteger(wL) && wL !== ans) errs.push(wL);   // 沒先乘除、直接由左往右
      return { q: txt, ans, hint: '口訣：先括號、再乘除、後加減；同一層由左往右。',
        explain: steps.join('；') + `。答案 ${ans}。`, wrong: distract(ans, errs.concat([ans + 1, ans - 10])) };
    }
    return { q: '12 + 3 × 4', ans: 24, hint: '先乘除後加減', explain: '先算乘除：3 × 4 = 12；再加：12 + 12 = 24。', wrong: [60, 19, 25] };
  }

  // ===================== 負數 =====================
  const rg = d => d == 1 ? [1, 9] : d == 2 ? [10, 99] : [100, 999];
  function genNeg(st, mode) {
    const d = mode === 'teach' ? 1 : mode === 'extreme' ? 3 : 2;   // 原負數勇者：模式決定位數（差異，沿用）
    const op = st.op, S = OPS[op], sg = () => Math.random() < .5 ? -1 : 1;
    let x, y;
    const [lo, hi] = rg(d);
    if (op === '*') { x = R(lo, hi) * sg(); y = R(2, 9) * sg(); }
    else if (op === '/') { const b = R(2, 9), q = d === 1 ? R(1, 9) : R(Math.ceil(lo / b), Math.floor(hi / b)); x = b * q * sg(); y = b * sg(); }
    else { x = R(lo, hi) * sg(); y = R(lo, hi) * sg(); }
    if (st.k === 'same') y = Math.abs(y) * Math.sign(x);
    if (st.k === 'diff') y = Math.abs(y) * -Math.sign(x);
    const ans = op === '+' ? x + y : op === '-' ? x - y : op === '*' ? x * y : x / y;
    let explain;
    if (op === '+') explain = Math.sign(x) === Math.sign(y)
      ? `同號相加：符號不變，數字相加 ${Math.abs(x)} + ${Math.abs(y)} = ${Math.abs(ans)}，答案 ${show(ans)}。`
      : `異號相加：大的減小的 ${Math.max(Math.abs(x), Math.abs(y))} − ${Math.min(Math.abs(x), Math.abs(y))} = ${Math.abs(ans)}，符號跟著數字大的，答案 ${show(ans)}。`;
    else if (op === '-') explain = `減去一個數＝加上它的相反數：${sgn(x)} − ${sgn(y)} = ${sgn(x)} + ${sgn(-y)} = ${show(ans)}。`;
    else explain = `${Math.sign(x) === Math.sign(y) ? '同號相乘除得正' : '異號相乘除得負'}；${Math.abs(x)} ${S} ${Math.abs(y)} = ${Math.abs(ans)}，答案 ${show(ans)}。`;
    const errs = [-ans];
    if (op === '+') errs.push((Math.abs(x) + Math.abs(y)) * Math.sign(x));
    if (op === '-') errs.push(x + y);
    return { q: `${sgn(x)} ${S} ${sgn(y)}`, ans, neg: true, hint: st.hint, explain, wrong: distract(ans, errs, true) };
  }

  // ===================== 章節與關卡 =====================
  const addT = s => 15 + 5 * ((s.d1 || 3) + (s.d2 || 3) - 2);
  const add = (id, boss, d1, d2, desc, bg) => ({ id, boss, d1, d2, desc, img: A + 'addition-hero/monster-' + id + '.png', bg: A + 'addition-hero/' + bg + '.jpg' });
  const ADD = [
    add('1-1', '小史萊姆', 1, 1, '一位數 + 一位數', 'bg-1-1'), add('1-2', '巨大熔岩史萊姆', 1, 1, '一位數 + 一位數', 'bg-1-2'),
    add('2-1', '普通木妖', 2, 1, '兩位數 + 一位數', 'bg-2'), add('2-2', '斧木妖', 1, 2, '一位數 + 兩位數', 'bg-2'), add('2-3', '樹妖王', 2, 2, '兩位數 + 兩位數', 'bg-2'),
    add('3-1', '吸血蝙蝠', 3, 1, '三位 + 一位', 'bg-3'), add('3-2', '惡魔', 1, 3, '一位 + 三位', 'bg-3'), add('3-3', '石像鬼', 3, 2, '三位 + 兩位', 'bg-3'), add('3-4', '女巫妖', 2, 3, '兩位 + 三位', 'bg-3'), add('3-5', '吸血鬼首領', 3, 3, '三位 + 三位', 'bg-3'),
    add('4-1', '斷肢殭屍', 4, 1, '四位 + 一位', 'bg-4'), add('4-2', '瘟疫殭屍', 1, 4, '一位 + 四位', 'bg-4'), add('4-3', '喪屍犬', 4, 2, '四位 + 兩位', 'bg-4'), add('4-4', '膨脹者殭屍', 2, 4, '兩位 + 四位', 'bg-4'), add('4-5', '縫合怪', 4, 3, '四位 + 三位', 'bg-4'), add('4-6', '殭屍巨龍', 3, 4, '三位 + 四位', 'bg-4'), add('4-7', '殭屍王', 4, 4, '四位 + 四位', 'bg-4'),
    add('5-1', '法老王', 0, 0, '隨機所有組合', 'bg-5')
  ].map(s => (s.t = addT(s), s));

  const SUBN = ['阿努比斯的天秤', '木乃伊工匠', '巨石機關', '尼羅河水閘', '聖甲蟲群', '星象雕像', '寶箱機關', '詛咒石棺', '地板機關', '太陽神方尖碑'];
  const SUBD = [[1, 1], [2, 1], [2, 2], [3, 1], [3, 2], [3, 3], [4, 1], [4, 2], [4, 3], [4, 4]];
  const SUB = SUBD.map((dd, i) => ({ id: 'L' + (i + 1), boss: SUBN[i], d1: dd[0], d2: dd[1], desc: `${'一二三四'[dd[0] - 1]}位數 − ${'一二三四'[dd[1] - 1]}位數`,
    img: A + 'perfect-deduct/item-' + (i + 1) + '.png', bg: A + 'addition-hero/bg-5.jpg', t: 15 + 5 * (dd[0] + dd[1] - 2) }));

  const mul = (id, boss, r1, r2, desc, quick) => ({ id, boss, r1, r2, desc, t: quick, img: A + 'multiply-hero/monster-' + id + '.png', bg: A + 'multiply-hero/bg-' + id + '.jpg' });
  const MUL = [
    mul('1-1', '黑道老大與混混小弟們', [1, 9], [1, 9], '一位數 × 一位數', 20),
    mul('2-1', '玩具士兵們', [10, 99], [1, 9], '兩位數 × 一位數', 30), mul('2-2', '玩具戰馬群', [10, 99], [10, 99], '兩位數 × 兩位數', 50),
    mul('3-1', '海龜精群', [100, 999], [1, 9], '三位數 × 一位數', 40), mul('3-2', '大鯊魚精群', [100, 999], [10, 99], '三位數 × 兩位數', 70), mul('3-3', '海龍王與蝦兵蟹將', [100, 999], [100, 999], '三位數 × 三位數', 120),
    mul('4-1', '土著聚落', [1000, 9999], [1, 9], '四位數 × 一位數', 50), mul('4-2', '三角龍群', [1000, 9999], [10, 99], '四位數 × 兩位數', 90), mul('4-3', '鳳凰部族', [1000, 9999], [100, 999], '四位數 × 三位數', 160), mul('4-4', '地獄三頭犬家族', [1000, 9999], [1000, 9999], '四位數 × 四位數', 240),
    mul('5-1', '大腳雪怪族群', 'mixed', 'mixed', '隨機位數 × 隨機位數', 160)
  ];

  const div = (id, boss, r1, r2, qmin, desc, quick, remRate, qmax) => ({ id, boss, r1, r2, qmin, qmax, desc, t: quick, remRate, img: A + 'Division-hero/monster-' + id + '.png', bg: A + 'Division-hero/bg-' + id + '.jpg' });
  const DIV = [
    div('1-1', '黑道老大與混混小弟們', [4, 81], [2, 9], 2, '九九乘法反過來（例：56 ÷ 7）', 16, 0, 9),
    div('2-1', '玩具士兵們', [20, 99], [2, 9], 10, '兩位數 ÷ 一位數（商是兩位數）', 30), div('2-2', '玩具戰馬群', [20, 99], [10, 49], 2, '兩位數 ÷ 兩位數', 30),
    div('3-1', '海龜精群', [100, 999], [2, 9], 2, '三位數 ÷ 一位數', 40), div('3-2', '大鯊魚精群', [100, 999], [10, 99], 2, '三位數 ÷ 兩位數', 50), div('3-3', '海龍王與蝦兵蟹將', [200, 999], [100, 499], 2, '三位數 ÷ 三位數', 40),
    div('4-1', '土著聚落', [1000, 9999], [2, 9], 2, '四位數 ÷ 一位數（有餘數）', 50, 0.4), div('4-2', '三角龍群', [1000, 9999], [10, 99], 2, '四位數 ÷ 兩位數（有餘數）', 80, 0.4),
    div('4-3', '鳳凰部族', [1000, 9999], [100, 999], 2, '四位數 ÷ 三位數（有餘數）', 70, 0.4), div('4-4', '地獄三頭犬家族', [2000, 9999], [1000, 4999], 2, '四位數 ÷ 四位數（有餘數）', 50, 0.4),
    div('5-1', '大腳雪怪族群', 'mixed', [2, 99], 2, '隨機位數 ÷ 隨機位數（有餘數）', 100, 0.4)
  ];

  const four = (id, boss, kind, desc, quick, mon, bg) => ({ id, boss, kind, desc, t: quick, img: A + mon, bg: A + bg });
  const FOUR = [
    four('1-1', '加減史萊姆', 'addsub3', '三個數字連續加減', 35, 'addition-hero/monster-1-1.png', 'addition-hero/bg-1-2.jpg'),
    four('1-2', '乘除風水精靈', 'muldiv3', '三個數字連續乘除', 40, 'multiply-hero/monster-3-1.png', 'multiply-hero/bg-3-1.jpg'),
    four('1-3', '四色小奇美拉', 'four4', '四個數字的連鎖運算', 50, 'multiply-hero/monster-4-3.png', 'multiply-hero/bg-4-3.jpg'),
    four('2-1', '森林藤蔓怪', 'mixed3', '三個數字加減乘除混合', 50, 'addition-hero/monster-2-1.png', 'addition-hero/bg-2.jpg'),
    four('2-2', '四體樹妖守衛', 'mixed4', '四個數字加減乘除混合', 65, 'addition-hero/monster-2-3.png', 'addition-hero/bg-2.jpg'),
    four('3-1', '雙生結界石像', 'paren3', '三個數字與括號', 65, 'addition-hero/monster-3-3.png', 'addition-hero/bg-3.jpg'),
    four('3-2', '三相變幻魔眼', 'paren4', '四個數字與括號', 75, 'addition-hero/monster-3-2.png', 'addition-hero/bg-4.jpg'),
    four('4-1', '魔數崩壞獸・歐米茄', 'final5', '五個數字、隨機括號', 90, 'addition-hero/monster-4-7.png', 'multiply-hero/bg-4-4.jpg')
  ];

  const NCH = [['+', '負數加法', '同號相加：符號不變、數字相加；異號相加：大的減小的，符號跟著大的'],
               ['-', '負數減法', '減去一個數＝加上它的相反數；減去負數 → 負負得正！'],
               ['*', '負數乘法', '同號相吸變正　／　異號相斥變負'],
               ['/', '負數除法', '同號相吸變正　／　異號相斥變負（一定整除）']];
  const NBOSS = [['骨塚亡靈', '寒晶魔像', '熔岩獄卒', '冥河擺渡人'], ['吸血蝠王', '殭屍皇帝', '巨魔', '轉生祭司'], ['李小龍', '孫悟空', '馬林福特城主', '楊過與小龍女'], ['亞瑟王', '雅典娜', '超人', '葛來芬多勇者']];
  const NK = [['same', '同號', 0], ['diff', '異號', 1], ['rand', '隨機', 3]];
  const NEG = [];
  NCH.forEach(([op, n, hint], c) => NK.forEach(([k, kn, j], jj) => NEG.push({ id: `${c + 1}-${jj + 1}`, boss: NBOSS[c][j], op, k, hint, desc: `${n}・${kn}`, t: 25,
    img: A + `negative/boss-${c + 1}-${j + 1}.png`, bg: A + `negative/bg-${c + 1}-${j + 1}.jpg` })));

  window.CONTENT_PACKS = window.CONTENT_PACKS || [];
  window.CONTENT_PACKS.push({
    id: 'hero-math', series: '勇者系列', subject: '數學・國小', emoji: '🗡️',
    types: ['number'],              // 題型標籤：每章都出「數字答案＋三個誘答」（打字玩法、選擇玩法都能用）
    // 自學島放在哪裡（PACK-SPEC.md）：年級是依關卡位數先估的，老師可以直接改每章 where 的 grades
    where: { level: 'es', subject: 'math', grades: [1, 2, 3, 4, 5, 6], book: '00', bookName: '數學勇者系列（整數計算）', edition: '勇者系列' },
    heroImg: A + 'addition-hero/hero-idle.png',
    heroAtk: A + 'addition-hero/hero-attack.gif',
    heroHurt: A + 'addition-hero/hero-hurt.gif',
    chapters: [
      { id: 'add', where: { grades: [1, 2, 3] }, name: '加法勇者', emoji: '➕', color: '#e07a5f', stages: ADD, gen: genAdd },
      { id: 'sub', where: { grades: [1, 2, 3] }, name: '減法勇者', emoji: '➖', color: '#3d8fb0', stages: SUB, gen: genSub },
      { id: 'mul', where: { grades: [2, 3, 4] }, name: '乘法勇者', emoji: '✖️', color: '#81b29a', stages: MUL, gen: genMul },
      { id: 'div', where: { grades: [3, 4, 5] }, name: '除法勇者', emoji: '➗', color: '#b08bd6', stages: DIV, gen: genDiv },
      { id: 'four', where: { grades: [4, 5, 6] }, name: '四則勇者', emoji: '🧮', color: '#f2a541', stages: FOUR, gen: genFour },
      { id: 'neg', where: { level: 'jh', grades: [7] }, name: '負數勇者', emoji: '🌗', color: '#6c6f93', stages: NEG, gen: genNeg }
    ]
  });
  window.CART_FMT = show;
})();
