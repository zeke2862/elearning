/* ch2-asura.js — 第二章「實戰＋修羅」專用外掛（練兵不套用）（6 個關卡共用）
 *
 *  1. 修羅不給坐標圖：學生要自己在紙上畫（題目文字會把需要的數字都寫出來）。
 *  2. 修羅題目文字裡的提示（例如「（提示：交點在 x 軸上，y = 0）」）全部拿掉。
 *  3. 兩格坐標的答案，有一半的題目改成「先寫 y 坐標、再寫 x 坐標」（jb2-typed.js 負責顯示欄位）。
 *  4. 坐標軸上的點、軸線的題目變多。
 *  5. 新增「繪圖題」：題目指定一個（或兩個）坐標，學生自己在坐標平面上點出來。
 *
 * 用法（每個關卡最後面）：
 *     CH2A.gen();  MS.init(MODES, SID);  CH2A.ui();
 * 只在 mode 是 real（實戰）或 hard（修羅）時動作；練兵（教學）完全不受影響。順序顛倒只在修羅（按數字作答）出現。
 */
(function () {
  'use strict';
  if (window.CH2A) return;

  var rnd = function (a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; };
  var pk = function (a) { return a[rnd(0, a.length - 1)]; };
  var sg = function () { return Math.random() < 0.5 ? 1 : -1; };
  var isHard = function () { try { return mode === 'real' || mode === 'hard'; } catch (e) { return false; } };   // 實戰、修羅都套用；只有練兵（教學）保留圖和提示
  var isAsura = function () { try { return mode === 'hard'; } catch (e) { return false; } };                      // 修羅才用按的作答，順序顛倒只在這裡有意義
  var sid = function () { try { return SID; } catch (e) { return ''; } };
  var P = function (x, y) { return '(' + x + ', ' + y + ')'; };
  var QN = ['第一象限', '第二象限', '第三象限', '第四象限'];
  var QS = { '第一象限': [1, 1], '第二象限': [-1, 1], '第三象限': [-1, -1], '第四象限': [1, -1] };
  var opts4 = function (ans, wr) { return ensure4(ans, wr); };

  /* ---------- 題目後處理：去圖、去提示、順序顛倒 ---------- */
  var HINT_RE = [
    /（\s*提示[:：][^）]*）/g,
    /\(\s*提示[:：][^)]*\)/g,
    /（如果剛好在坐標軸上[^）]*）/g,
    /（落在某個象限裡）/g
  ];
  function stripHint(t) {
    t = String(t == null ? '' : t);
    HINT_RE.forEach(function (re) { t = t.replace(re, ''); });
    return t.replace(/\s+([？?。：:])/g, '$1');
  }
  var NOTE_YX = '<br><span style="font-size:.9em;color:#8a4b00">（這題請先寫 y 坐標，再寫 x 坐標）</span>';
  function finalize(r) {
    if (!r) return r;
    r.svg = '';
    r.text = stripHint(r.text);
    if (isAsura() && !r.swap && !r.draw && !r.labels && /^\(\s*-?\d+\s*,\s*-?\d+\s*\)$/.test(String(r.ans))) {
      var k = null; try { k = window.JB2Typed && window.JB2Typed._kindOf(r); } catch (e) {}
      if (k && k.k === 'pair' && k.coord && Math.random() < 0.5) { r.swap = true; r.text += NOTE_YX; }
    }
    return r;
  }

  /* ---------- 繪圖題 ---------- */
  function drawQ(o) {          // o: text, targets:[{x,y,label}], ans(顯示用), options, quad, hint, explain
    var rng = 6;
    (o.targets || []).forEach(function (t) { rng = Math.max(rng, Math.abs(t.x) + 1, Math.abs(t.y) + 1); });
    rng = Math.min(rng, 10);
    var ans = o.ans != null ? o.ans : (o.targets && o.targets.length === 1 ? P(o.targets[0].x, o.targets[0].y) : (o.targets || []).map(function (t) { return (t.label || '') + P(t.x, t.y); }).join('、'));
    var wr = o.wrongs || [];
    if (!wr.length && o.targets && o.targets.length) {
      var t0 = o.targets[0];
      wr = [P(t0.y, t0.x), P(-t0.x, t0.y), P(t0.x, -t0.y)];
    }
    return { text: o.text, ans: ans, options: o.options || opts4(ans, wr), hint: o.hint || '先找 x（左右）、再找 y（上下），在格線的交點上點一下。',
      explain: o.explain, draw: { R: rng, targets: o.targets || [], quad: o.quad || 0 } };
  }
  function plotPoint(x, y, intro) {
    var qd = x === 0 || y === 0 ? '' : QN[(x > 0 ? (y > 0 ? 0 : 3) : (y > 0 ? 1 : 2))];
    return drawQ({ text: (intro || '請在坐標平面上點出 P') + ' ' + P(x, y) + ' 的位置。', targets: [{ x: x, y: y, label: 'P' }],
      explain: 'x = ' + x + ' → ' + (x === 0 ? '在 y 軸上（左右不動）' : x > 0 ? '從原點向右 ' + x + ' 格' : '從原點向左 ' + (-x) + ' 格') + '；y = ' + y + ' → ' + (y === 0 ? '在 x 軸上（上下不動）' : y > 0 ? '再向上 ' + y + ' 格' : '再向下 ' + (-y) + ' 格') + '，點在 ' + P(x, y) + (qd ? '（' + qd + '）' : '') + '。' });
  }
  function randPt(M, axisP) {
    var m = Math.min(M && M.max || 6, 7), x = rnd(1, m) * sg(), y = rnd(1, m) * sg();
    if (axisP && Math.random() < axisP) { if (Math.random() < 0.5) x = 0; else y = 0; }
    return [x, y];
  }
  function axisPt(M) {
    var m = Math.min(M && M.max || 6, 7), n = rnd(1, m) * sg();
    return Math.random() < 0.5 ? [n, 0] : [0, n];
  }
  function plotTwo(M) {
    var a = randPt(M, 0.25), b = randPt(M, 0.25), g = 0;
    while (a[0] === b[0] && a[1] === b[1] && g++ < 20) b = randPt(M, 0.25);
    return drawQ({ text: '請在坐標平面上<b>依序</b>點出 A ' + P(a[0], a[1]) + ' 和 B ' + P(b[0], b[1]) + '（先點 A，再點 B）。',
      targets: [{ x: a[0], y: a[1], label: 'A' }, { x: b[0], y: b[1], label: 'B' }],
      explain: 'A ' + P(a[0], a[1]) + '：先看 x 再看 y；B ' + P(b[0], b[1]) + ' 同樣方法。' });
  }
  function plotQuad() {
    var qd = pk(QN);
    return drawQ({ text: '請在坐標平面上，點出<b>任意一個</b>位在' + qd + '的點（要在格線交點上，不能在坐標軸上）。', quad: QS[qd], ans: qd, options: QN.slice(),
      hint: '一正正、二負正、三負負、四正負（x 在前、y 在後）。',
      explain: qd + '的點 x 坐標' + (QS[qd][0] > 0 ? '為正' : '為負') + '、y 坐標' + (QS[qd][1] > 0 ? '為正' : '為負') + '，只要點在那一區（不碰坐標軸）就對。' });
  }

  /* ---------- 軸線題（文字） ---------- */
  function axisWord(theme) {
    var n = rnd(1, 7), isX = Math.random() < 0.5, d = sg(), x = isX ? d * n : 0, y = isX ? 0 : d * n;
    var ans = P(x, y);
    var text = (theme || '寶藏') + '藏在 ' + (isX ? 'x' : 'y') + ' 軸上，位置在原點的' + (isX ? (d > 0 ? '右' : '左') : (d > 0 ? '上' : '下')) + '方 ' + n + ' 單位，它的坐標是？';
    return { text: text, ans: ans, options: opts4(ans, [P(y, x), P(-x, -y), P(n, n)]),
      hint: '在 x 軸上，y 一定是 0；在 y 軸上，x 一定是 0。',
      explain: (isX ? '在 x 軸上，y 坐標是 0；向' + (d > 0 ? '右' : '左') + ' ' + n + ' 格，x = ' + x : '在 y 軸上，x 坐標是 0；向' + (d > 0 ? '上' : '下') + ' ' + n + ' 格，y = ' + y) + '，坐標為 ' + ans + '。' };
  }
  function axisWhich() {
    var p = axisPt(), z = Math.random() < 0.15, x = z ? 0 : p[0], y = z ? 0 : p[1];
    var ans = (x === 0 && y === 0) ? '原點' : y === 0 ? 'x 軸上' : 'y 軸上';
    return { text: '點 ' + P(x, y) + ' 的位置在哪裡？', ans: ans, options: ['x 軸上', 'y 軸上', '原點', '某個象限裡'],
      hint: 'y 坐標是 0 → 在 x 軸上；x 坐標是 0 → 在 y 軸上。', explain: P(x, y) + '：' + (ans === '原點' ? 'x、y 都是 0，是原點' : ans === 'x 軸上' ? 'y 坐標是 0，在 x 軸上' : 'x 坐標是 0，在 y 軸上') + '。' };
  }
  function axisDist() {
    var p = axisPt(), tox = Math.random() < 0.5, d = tox ? Math.abs(p[1]) : Math.abs(p[0]);
    var ans = String(d);
    return { text: '點 ' + P(p[0], p[1]) + ' 到 ' + (tox ? 'x' : 'y') + ' 軸的距離是多少？', ans: ans, options: opts4(ans, [String(tox ? Math.abs(p[0]) : Math.abs(p[1])), String(d + 1), String(-d || 2)]),
      hint: '到 x 軸看 |y|，到 y 軸看 |x|；點在軸上時，到那條軸的距離是 0。',
      explain: '到 ' + (tox ? 'x' : 'y') + ' 軸的距離 = |' + (tox ? p[1] : p[0]) + '| = ' + d + '。' };
  }

  /* ---------- 各關額外題（只在修羅出現） ---------- */
  function twoPtQuad(M) {
    var m = Math.min(M && M.max || 6, 7), rs = sg;
    var a1 = rnd(1, m) * rs(), b1 = rnd(1, m) * rs(), a2, b2, g = 0, qo = function (x, y) { return QN[x > 0 ? (y > 0 ? 0 : 3) : (y > 0 ? 1 : 2)]; };
    do { a2 = rnd(1, m) * rs(); b2 = rnd(1, m) * rs(); g++; } while (qo(a1, b1) === qo(a2, b2) && g < 30);
    if (qo(a1, b1) === qo(a2, b2)) { a2 = -a1; b2 = b1; }
    var askA = Math.random() < 0.5, target = askA ? qo(a1, b1) : qo(a2, b2), ans = askA ? 'A 點' : 'B 點';
    return { text: 'A ' + P(a1, b1) + '、B ' + P(a2, b2) + ' 兩個點，哪一個點在' + target + '？', ans: ans, options: ['A 點', 'B 點', '兩個點都是', '兩個點都不是'],
      hint: '分別判斷 A、B 在哪個象限，再找出符合題目的那一個。', explain: 'A 在' + qo(a1, b1) + '，B 在' + qo(a2, b2) + '，所以' + target + '的是 ' + ans + '。' };
  }
  function interceptPlot(M) {
    var L = (typeof genLineEq === 'function' ? genLineEq(M) : genLineEqPositive(M)), eq = fmtEqGen(L.a, L.b, L.c);
    return drawQ({ text: '直線 ' + eq + ' 與 x 軸、y 軸各交於一點。請<b>依序</b>點出：A（與 x 軸的交點）、B（與 y 軸的交點）。',
      targets: [{ x: L.x0, y: 0, label: 'A' }, { x: 0, y: L.y0, label: 'B' }],
      hint: '與 x 軸相交 → y = 0；與 y 軸相交 → x = 0，各代入方程式解出另一個。',
      explain: '令 y=0 得 x=' + L.x0 + '，交點 A ' + P(L.x0, 0) + '；令 x=0 得 y=' + L.y0 + '，交點 B ' + P(0, L.y0) + '。' });
  }
  function onLinePlot(M) {
    var m = Math.min(M && M.max || 6, 6), isY = Math.random() < 0.5, k = rnd(1, m) * sg(), v = rnd(1, m) * sg();
    var eq = isY ? 'y = ' + k : 'x = ' + k, t = isY ? { x: v, y: k } : { x: k, y: v };
    return drawQ({ text: '直線 ' + eq + ' 上有一點，它的 ' + (isY ? 'x' : 'y') + ' 坐標是 ' + v + '。請在坐標平面上點出這一點。',
      targets: [{ x: t.x, y: t.y, label: 'P' }],
      hint: isY ? 'y = ' + k + ' 表示所有點的 y 坐標都是 ' + k + '。' : 'x = ' + k + ' 表示所有點的 x 坐標都是 ' + k + '。',
      explain: eq + ' 上的點，' + (isY ? 'y' : 'x') + ' 坐標固定是 ' + k + '，再配上 ' + (isY ? 'x' : 'y') + ' = ' + v + '，點是 ' + P(t.x, t.y) + '。' });
  }
  function axisLinePlot() {
    var isY = Math.random() < 0.5, k = rnd(1, 7) * sg(), eq = isY ? 'y = ' + k : 'x = ' + k, ax = isY ? 'y' : 'x';
    var t = isY ? { x: 0, y: k } : { x: k, y: 0 };
    return drawQ({ text: '請在坐標平面上點出直線 ' + eq + ' 與 ' + ax + ' 軸的交點。', targets: [{ x: t.x, y: t.y, label: 'P' }],
      hint: '交點同時在 ' + ax + ' 軸上，也在 ' + eq + ' 上。', explain: '在 ' + ax + ' 軸上，' + (isY ? 'x' : 'y') + ' 坐標是 0；又 ' + eq + '，交點是 ' + P(t.x, t.y) + '。' });
  }
  function distPlot(M) {
    var m = Math.min(M && M.max || 6, 8), dx = rnd(1, m), dy = rnd(1, m), qd = pk(QN), s = QS[qd], x = s[0] * dx, y = s[1] * dy;
    return drawQ({ text: '請在坐標平面上點出一個點：它在' + qd + '，到 y 軸的距離是 ' + dx + '、到 x 軸的距離是 ' + dy + '。', targets: [{ x: x, y: y, label: 'P' }],
      hint: '到 y 軸的距離是 |x|，到 x 軸的距離是 |y|，再用象限決定正負。',
      explain: qd + '：x 為' + (s[0] > 0 ? '正' : '負') + '、|x| = ' + dx + '；y 為' + (s[1] > 0 ? '正' : '負') + '、|y| = ' + dy + '，點是 ' + P(x, y) + '。' });
  }
  function intersectPlot(M) {
    var g = genLines(M), eq1 = fmtEqGen(g.L1.a, g.L1.b, g.L1.c), eq2 = fmtEqGen(g.L2.a, g.L2.b, g.L2.c);
    return drawQ({ text: '兩條直線 ①' + eq1 + '　②' + eq2 + '，請在坐標平面上點出它們的交點。', targets: [{ x: g.x0, y: g.y0, label: 'P' }],
      hint: '交點同時滿足①②兩式，先解聯立方程式再點出來。', explain: '解聯立方程式得 ' + P(g.x0, g.y0) + '，這就是兩直線的交點。' });
  }

  /* 每關：哪一種題型有多少機率換成額外題 */
  var EX = {
    '2-1-1': { read: [1, function (M) { var r = Math.random(); return r < 0.35 ? plotPoint.apply(null, randPt(M, 0.2).concat(['小鷹寶箱：請在坐標平面上點出 P'])) : r < 0.6 ? plotPoint.apply(null, axisPt(M)) : r < 0.8 ? plotTwo(M) : axisWord('寶藏'); }],
      word: [0.4, function (M) { return Math.random() < 0.5 ? axisWord('軸線雷鷹把寶箱') : axisWhich(); }],
      origin: [0.3, function () { return axisWhich(); }],
      compare: [0.25, function (M) { return plotTwo(M); }] },
    '2-1-2': { visual: [1, function (M) { var r = Math.random(); return r < 0.35 ? plotQuad() : r < 0.6 ? plotPoint.apply(null, randPt(M, 0.3)) : r < 0.8 ? twoPtQuad(M) : plotPoint.apply(null, axisPt(M)); }],
      axis: [0.45, function (M) { var r = Math.random(); return r < 0.4 ? axisWord('星靈') : r < 0.7 ? plotPoint.apply(null, axisPt(M)) : axisWhich(); }],
      quadrant: [0.2, function () { return plotQuad(); }] },
    '2-1-3': { distX: [0.35, function (M) { return Math.random() < 0.5 ? axisDist() : distPlot(M); }],
      distY: [0.35, function (M) { return Math.random() < 0.5 ? axisDist() : distPlot(M); }],
      both: [0.3, function (M) { return distPlot(M); }],
      reverse: [0.25, function (M) { return distPlot(M); }] },
    '2-2-1': { xIntercept: [0.4, function (M) { return interceptPlot(M); }],
      yIntercept: [0.4, function (M) { return interceptPlot(M); }],
      onLine: [0.3, function (M) { return onLinePlot(M); }],
      findPoint: [0.3, function (M) { return onLinePlot(M); }] },
    '2-2-2': { axisEq: [0.5, function () { return axisLinePlot(); }],
      throughPoint: [0.45, function (M) { return onLinePlot(M); }],
      writeEq: [0.2, function () { return axisLinePlot(); }] },
    '2-2-3': { intersect: [0.4, function (M) { return intersectPlot(M); }],
      area: [0.15, function (M) { return interceptPlot(M); }] }
  };

  function gen() {
    if (typeof window.gen !== 'function' || window.gen.__ch2) return;
    var og = window.gen, EXS = EX[sid()] || {};
    var w = function (t) {
      if (!isHard()) return og.apply(this, arguments);
      var M = null; try { M = MODES.hard; } catch (e) {}
      var ex = EXS[t];
      if (ex && Math.random() < ex[0]) { try { return finalize(ex[1](M)); } catch (e) { /* 退回原題 */ } }
      var r = og.apply(this, arguments), n = 0;
      while (r && /圖中|如圖|下圖|上圖|圖上/.test(String(r.text)) && n++ < 8) r = og.apply(this, arguments);    // 修羅沒有圖：還在叫學生看圖的題目重出
      if (r && /圖中|如圖|下圖|上圖|圖上/.test(String(r.text))) r = plotPoint.apply(null, randPt(M, 0.2));
      return finalize(r);
    };
    w.__ch2 = 1; window.gen = w;
  }

  /* ---------- 畫圖面板 ---------- */
  var panel = null, DS = null, cssOn = false;
  function css() {
    if (cssOn) return; cssOn = true;
    var st = document.createElement('style');
    st.textContent =
      '#ch2-draw{margin:10px 0;user-select:none;-webkit-user-select:none;touch-action:manipulation}' +
      '#ch2-draw svg{display:block;margin:0 auto;width:100%;max-width:400px;background:#fff;border-radius:10px;cursor:crosshair;touch-action:manipulation}' +
      '#ch2-draw .cd-bar{display:flex;gap:8px;justify-content:center;margin-top:8px;flex-wrap:wrap}' +
      '#ch2-draw .cd-b{height:44px;border-radius:12px;border:2px solid var(--line,#3a4270);background:var(--ink2,#20264a);color:var(--txt,#e9e4d4);font-size:1rem;font-weight:700;padding:0 16px;cursor:pointer}' +
      '#ch2-draw .cd-b.go{background:var(--bronze,#d2a24c);color:#2a1d05;border-color:var(--bronze,#d2a24c)}' +
      '#ch2-draw .cd-msg{min-height:22px;text-align:center;color:#ffb38a;font-size:.95rem;margin-top:6px}' +
      '#ch2-draw.done .cd-b{opacity:.45;pointer-events:none}#ch2-draw.done svg{cursor:default}';
    document.head.appendChild(st);
  }
  function geom(Rg) { var S = 400, m = 22, U = (S - 2 * m) / (2 * Rg); return { S: S, U: U, C: S / 2 }; }
  function render() {
    if (!panel || !DS) return;
    var Rg = DS.R, g = geom(Rg), S = g.S, U = g.U, C = g.C, h = '';
    var X = function (x) { return C + x * U; }, Y = function (y) { return C - y * U; };
    for (var i = -Rg; i <= Rg; i++) {
      h += '<line x1="' + X(i) + '" y1="' + Y(-Rg) + '" x2="' + X(i) + '" y2="' + Y(Rg) + '" stroke="#e3e3e3"/><line x1="' + X(-Rg) + '" y1="' + Y(i) + '" x2="' + X(Rg) + '" y2="' + Y(i) + '" stroke="#e3e3e3"/>';
    }
    h += '<line x1="' + X(-Rg) + '" y1="' + Y(0) + '" x2="' + X(Rg) + '" y2="' + Y(0) + '" stroke="#333" stroke-width="2"/><line x1="' + X(0) + '" y1="' + Y(-Rg) + '" x2="' + X(0) + '" y2="' + Y(Rg) + '" stroke="#333" stroke-width="2"/>';
    h += '<text x="' + (X(Rg) - 2) + '" y="' + (Y(0) - 7) + '" font-size="13" text-anchor="end" fill="#333">x</text><text x="' + (X(0) + 7) + '" y="' + (Y(Rg) + 12) + '" font-size="13" fill="#333">y</text>';
    for (var k = -Rg + 1; k < Rg; k++) {
      if (!k) continue;
      h += '<text x="' + X(k) + '" y="' + (Y(0) + 13) + '" font-size="10" text-anchor="middle" fill="#555">' + k + '</text>';
      h += '<text x="' + (X(0) - 5) + '" y="' + (Y(k) + 3.5) + '" font-size="10" text-anchor="end" fill="#555">' + k + '</text>';
    }
    h += '<text x="' + (X(0) - 5) + '" y="' + (Y(0) + 13) + '" font-size="10" text-anchor="end" fill="#555">O</text>';
    if (DS.done) {                                       // 交卷後：綠色＝正確位置（有指定點的題目）
      DS.targets.forEach(function (t) { h += '<circle cx="' + X(t.x) + '" cy="' + Y(t.y) + '" r="8" fill="none" stroke="#2a9d6f" stroke-width="3"/><text x="' + (X(t.x) + 10) + '" y="' + (Y(t.y) + 16) + '" font-size="12" font-weight="700" fill="#2a9d6f">' + (t.label || '') + '</text>'; });
    }
    DS.pts.forEach(function (p, i) {
      var lab = DS.targets[i] && DS.targets[i].label || '';
      h += '<circle cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="6" fill="' + (DS.done ? (DS.ok ? '#2a9d6f' : '#d24a33') : '#d24a33') + '"/><text x="' + (X(p.x) + 8) + '" y="' + (Y(p.y) - 8) + '" font-size="13" font-weight="700" fill="#b02a14">' + lab + '</text>';
    });
    panel.querySelector('svg').innerHTML = h;
    var need = DS.need, got = DS.pts.length, t = panel.querySelector('.cd-hint');
    if (t) t.textContent = DS.done ? '' : (DS.quad ? '在方格的交點上點一下（只能點一個點，點錯可以按「復原」）' : need > 1 ? '已點 ' + got + '／' + need + ' 個點（要依題目順序點）' : '在方格的交點上點一下，點錯可以再點別處或按「復原」');
  }
  function dmsg(t) { var m = panel && panel.querySelector('.cd-msg'); if (m) m.textContent = t || ''; }
  function mount(Q) {
    css(); unmount();
    var o = document.getElementById('opts'); if (!o) return;
    o.style.display = 'none';
    var c = document.getElementById('t-cut'); if (c) c.style.display = 'none';
    panel = document.createElement('div'); panel.id = 'ch2-draw';
    panel.innerHTML = '<div class="cd-hint" style="text-align:center;font-size:.9rem;color:#b9b3a0;margin-bottom:6px"></div><svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"></svg>' +
      '<div class="cd-msg" aria-live="polite"></div><div class="cd-bar"><button type="button" class="cd-b" data-k="undo">↶ 復原</button><button type="button" class="cd-b" data-k="clr">清除</button><button type="button" class="cd-b go" data-k="ok">確定</button></div>';
    o.parentNode.insertBefore(panel, o.nextSibling);
    var d = Q.draw;
    DS = { R: d.R, targets: d.targets, quad: d.quad, need: d.quad ? 1 : d.targets.length, pts: [], done: false, ok: false };
    panel.querySelector('svg').addEventListener('click', function (e) {
      if (!DS || DS.done) return;
      var svg = panel.querySelector('svg'), r = svg.getBoundingClientRect(), g = geom(DS.R);
      var px = (e.clientX - r.left) * 400 / r.width, py = (e.clientY - r.top) * 400 / r.height;
      var x = Math.round((px - g.C) / g.U), y = Math.round((g.C - py) / g.U);
      if (Math.abs(x) > DS.R || Math.abs(y) > DS.R) return;
      dmsg('');
      if (DS.pts.length >= DS.need) DS.pts.pop();        // 已經點滿了：新的點換掉最後一個
      DS.pts.push({ x: x, y: y }); render();
    });
    panel.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.cd-b'); if (!b || !DS || DS.done) return;
      var k = b.dataset.k; dmsg('');
      if (k === 'undo') { DS.pts.pop(); render(); } else if (k === 'clr') { DS.pts = []; render(); } else if (k === 'ok') submit();
    });
    render();
  }
  function unmount() {
    if (panel && panel.parentNode) panel.parentNode.removeChild(panel);
    panel = null; DS = null;
  }
  function judge() {
    if (DS.quad) { var p = DS.pts[0]; return !!p && p.x * DS.quad[0] > 0 && p.y * DS.quad[1] > 0; }
    for (var i = 0; i < DS.targets.length; i++) { var p2 = DS.pts[i]; if (!p2 || p2.x !== DS.targets[i].x || p2.y !== DS.targets[i].y) return false; }
    return true;
  }
  function submit() {
    if (!DS || DS.done) return;
    if (DS.pts.length < DS.need) { dmsg(DS.need > 1 ? '還沒點完喔，要點 ' + DS.need + ' 個點' : '還沒點出位置喔'); return; }
    var ok = judge(), Q = q;
    DS.done = true; DS.ok = ok; panel.className = 'done ' + (ok ? 'good' : 'bad'); render();
    var opts = [].slice.call(document.querySelectorAll('#opts button')), ans = Q.ans;
    try {
      if (ok) answer(ans, opts.filter(function (b) { return b.dataset.v === ans; })[0] || opts[0]);
      else answer('✎' + DS.pts.map(function (p) { return P(p.x, p.y); }).join(''), opts.filter(function (b) { return b.dataset.v !== ans; })[0] || opts[0]);
    } catch (e) {}
  }
  function lockDraw() {
    if (DS && !DS.done) { DS.done = true; DS.ok = false; if (panel) { panel.className = 'done bad'; render(); } }
  }
  function sync() {
    var g = document.getElementById('s-game');
    if (!g || g.classList.contains('hide') || !isHard()) return unmount();
    var Q; try { Q = q; } catch (e) { return unmount(); }
    if (!Q || !Q.draw) { if (panel) { unmount(); } return; }
    mount(Q);
  }
  function ui() {
    if (window.__ch2UiOn) return; window.__ch2UiOn = 1;
    var on = window.next, om = window.miss;
    if (typeof on === 'function') window.next = function () {
      var hadDraw = !!panel;
      var r = on.apply(this, arguments);
      try { sync(); } catch (e) { try { unmount(); } catch (e2) {} }
      return r;
    };
    if (typeof om === 'function') window.miss = function () { var r = om.apply(this, arguments); try { lockDraw(); } catch (e) {} return r; };
  }

  window.CH2A = { gen: gen, ui: ui, _finalize: finalize, _ex: EX };
})();
