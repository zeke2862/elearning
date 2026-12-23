/* jb2-qtext.js — 出題後的統一整理（JB2 召喚師版與數學保衛戰共用同一份）
 *   1. 題目裡不出現怪獸名字
 *   2. 題目後面「提醒怎麼做」的括號拿掉
 *   3. 第三章（比與比例）：每一種模式都混入「分數」「小數」練習題
 *   4. 第三章修羅（保衛戰叫「極限」）：不給作答方法的提示
 * 用法：JB2Q.fix(題目, { sid:'3-1-1', type:'simplify', mode:'easy'|'real'|'hard', random:true })
 *       random:true ＝ 用 Math.random 決定整數／分數／小數（保衛戰固定亂數種子用）；否則三種輪流出。
 */
(function (root) {
  'use strict';
  if (root.JB2Q) return;

  /* ---------------- 1. 怪獸名字 ---------------- */
  var NAMES = [
    [/比值化簡狐做出兩個數量/g, '有兩個數量'],
    [/比值化簡狐調出幻影：/g, ''],
    [/比值化簡狐出示比 /g, '有一個比 '],
    [/內外項天秤龍噴出比例式/g, '比例式'],
    [/天秤龍出題：/g, ''],
    [/縮放地圖鹿展開藏寶圖，/g, '有一張藏寶圖，'],
    [/縮放地圖鹿把/g, '把'],
    [/地圖鹿以固定速度前進/g, '小明以固定速度前進'],
    [/正比加速馬奔跑距離/g, '跑步的距離'],
    [/加速馬紀錄了/g, '紀錄了'],
    [/反比平衡水怪控制排水量/g, '抽水時的排水量'],
    [/水怪紀錄了/g, '紀錄了'],
    [/(變率獸|比例精靈|關係魔像)發射光束，/g, ''],
    [/變率獸展示/g, '有'],
    [/變率獸出題：/g, ''],
    [/軸線雷鷹把寶箱藏在/g, '寶箱藏在'],
    [/軸線雷鷹發出訊息：/g, '藏寶訊息：'],
    [/星靈藏在/g, '寶石藏在'],
    [/星靈閃爍在坐標 A (\([^)]*\))，牠距離/g, '點 A $1 距離'],
    [/星靈站在 A (\([^)]*\))，牠到/g, '點 A $1 到'],
    [/(?:直線軌跡蛇|光束彗星|閃電鰻|雷射飛魚|影子獵豹)的方程式是 (.*?)，牠與/g, '直線的方程式是 $1，它與'],
    [/巨像的盾牌方程式是 (.*?)，牠的圖形/g, '方程式是 $1，它的圖形'],
    [/交點幾何獸釋放兩條光束直線：/g, '有兩條直線：'],
    [/兩條光束的交點就是幾何獸的命門！/g, ''],
    [/門檻天平獸守護(.*?)，告示牌/g, '$1的告示牌'],
    [/門檻天平獸的告示牌/g, '告示牌'],
    [/範圍判定蠍發動毒液結界：/g, '不等式：'],
    [/(?:範圍)?判定蠍的結界不等式是/g, '不等式是'],
    [/數線圓圈光巨龍吐出這道光芒領域，牠對應/g, '數線上的這個範圍，它對應'],
    [/變色龍偽裝在方程式/g, '有一個式子'],
    [/移項解鎖獸的第一道鎖鏈是：/g, '不等式：'],
    [/移項解鎖獸噴出鎖鏈：/g, '不等式：'],
    [/移項解鎖獸的進階鎖鏈：/g, '不等式：'],
    [/限額購物怪出題：/g, ''],
    [/統計長條怪展示/g, '下面是'],
    [/統計長條怪的/g, ''],
    [/平均權衡獸給出召喚師/g, '小明'],
    [/平均權衡獸給出/g, '有'],
    [/平均權衡獸說：/g, '已知：'],
    [/三頭犬吐出一組數據氣息：/g, '有一組資料：'],
    [/三個頭之一問：/g, ''],
    [/垂直線段精靈考驗召喚師，判斷/g, '判斷'],
    [/垂直線段精靈說：/g, ''],
    [/鏡像對稱蝶展開翅膀，左翅膀有/g, '左邊有一顆'],
    [/鏡像對稱蝶展開翅膀，上翅膀有/g, '上方有一顆'],
    [/對稱蝶把對稱軸換成了/g, '對稱軸是'],
    [/空間三視幻影怪是/g, '這個立體圖形是'],
    [/幻影怪是/g, '這個立體圖形是'],
    [/幻影怪由/g, '立體圖形由']
  ];

  /* ---------------- 2. 題目後面的「作法提醒」括號 ---------------- */
  var TIPS = [
    /（\s*提示[:：][^（）]*(?:（[^（）]*）[^（）]*)*）/g,
    /\(\s*提示[:：][^()]*\)/g,
    /（用 ?(?:y ?= ?kx|xy ?= ?k) ?表示）/g,
    /（前項 ÷ 後項[^（）]*）/g,
    /（即 [^（）]*=[^（）]*）/g,
    /（記得[^（）]*）/g,
    /（[A-Z] 點在第.象限）/g,
    /（如果剛好在坐標軸上[^（）]*）/g,
    /（落在某個象限裡）/g,
    /（由小到大排序後）/g
  ];

  function cleanText(t) {
    var s = String(t == null ? '' : t), i;
    for (i = 0; i < NAMES.length; i++) s = s.replace(NAMES[i][0], NAMES[i][1]);
    for (i = 0; i < TIPS.length; i++) s = s.replace(TIPS[i], '');
    return s;
  }

  /* ---------------- 3. 第三章的分數／小數題 ---------------- */
  function R(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
  function pick(a) { return a[R(0, a.length - 1)]; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  /* 有理數 {n,d} */
  function Q(n, d) { d = d || 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g, d: d / g }; }
  function mul(a, b) { return Q(a.n * b.n, a.d * b.d); }
  function div(a, b) { return Q(a.n * b.d, a.d * b.n); }
  function add(a, b) { return Q(a.n * b.d + b.n * a.d, a.d * b.d); }
  function I(n) { return Q(n, 1); }
  function eq(a, b) { return a.n === b.n && a.d === b.d; }
  /* 顯示：f＝分數、d＝小數（除不盡就退回分數） */
  function show(q, f) {
    if (q.d === 1) return String(q.n);
    if (f === 'd' && 10000 % q.d === 0) return String(Math.round(q.n / q.d * 10000) / 10000);
    return q.n + '/' + q.d;
  }
  var DECS = [[1, 2], [3, 2], [5, 2], [1, 5], [2, 5], [3, 5], [4, 5], [6, 5], [3, 10], [7, 10], [9, 10], [1, 4], [3, 4]];
  var FRACS = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6], [5, 6], [3, 2], [4, 3], [5, 4]];
  function rnd(f) { var p = pick(f === 'd' ? DECS : FRACS); return Q(p[0], p[1]); }
  function coprime(max) { var p, q; do { p = R(1, max); q = R(1, max); } while (p === q || gcd(p, q) !== 1); return [p, q]; }

  /* 四個選項：答案＋誘答，不夠就用答案附近的數補齊 */
  function opts(ans, cands) {
    var out = [ans], i;
    for (i = 0; i < cands.length && out.length < 4; i++) if (out.indexOf(cands[i]) < 0) out.push(cands[i]);
    return out;
  }
  function numOpts(v, f, more, unit) {
    unit = unit || '';
    var c = (more || []).concat([add(v, I(1)), add(v, Q(1, 2)), mul(v, I(2)), add(v, I(2)), mul(v, Q(1, 2)), add(v, I(3))]);
    return opts(show(v, f) + unit, c.filter(function (x) { return x.n > 0; }).map(function (x) { return show(x, f) + unit; }));
  }
  function ratioOf(x, y) { var r = div(x, y); return [r.n, r.d]; }
  function ratioOpts(r) {
    var a = r[0], b = r[1];
    return opts(a + ' : ' + b, [b + ' : ' + a, (a + 1) + ' : ' + b, a + ' : ' + (b + 1), (a + 2) + ' : ' + b]);
  }
  var THINGS = [['鮮奶', '紅茶', '公升'], ['蘋果汁', '葡萄汁', '公升'], ['麵粉', '糖', '公斤'], ['白米', '糯米', '公斤']];
  var COOK = [['做蛋糕', '份', '杯麵粉'], ['煮飯', '鍋', '杯白米'], ['泡茶', '壺', '匙茶葉'], ['調果汁', '杯', '匙糖漿']];
  function two(f) { var a = rnd(f), b; do { b = rnd(f); } while (eq(a, b)); return [a, b]; }

  /* 比例式：＝右邊的比最近出過的就不再出，左右也不會是同一組數 */
  var seen = [];
  function fresh(c, d) { var k = c + ':' + d; if (c === d || seen.indexOf(k) >= 0) return false; seen.push(k); if (seen.length > 12) seen.shift(); return true; }
  function num(f, lo, hi) { return f ? rnd(f) : I(R(lo, hi)); }
  function side(f) {          // 左邊 a : b（＝ p×m : q×m），右邊 p×k : q×k
    var p, m, a, b, c, d, k, t = 0;
    do {
      p = coprime(9); m = f ? rnd(f) : I(R(2, 6)); k = R(1, 6); a = mul(I(p[0]), m); b = mul(I(p[1]), m); c = p[0] * k; d = p[1] * k; t++;
    } while (t < 60 && (eq(a, I(c)) || !fresh(c, d)));
    return [a, b, I(c), I(d)];
  }

  var G = {
    '3-1-1': {
      simplify: function (f) {
        var v = two(f), x = show(v[0], f), y = show(v[1], f), r = ratioOf(v[0], v[1]), ans = r[0] + ' : ' + r[1];
        return { text: '有兩個數量：' + x + ' 與 ' + y + '，請化成最簡整數比。', ans: ans, options: ratioOpts(r),
          hint: '先把兩個數同時乘上一個數，變成整數，再約分。', explain: x + ' : ' + y + ' 兩項同乘分母的公倍數再約分，得 ' + ans + '。' };
      },
      value: function (f) {
        var v = two(f), x = show(v[0], f), y = show(v[1], f), r = div(v[0], v[1]), ans = show(r, 'f');
        if (f === 'd' && 10000 % r.d === 0) ans = show(r, 'd');
        return { text: '已知比為 ' + x + ' : ' + y + '，求它的比值。', ans: ans, options: numOpts(r, ans.indexOf('.') >= 0 ? 'd' : 'f', [div(v[1], v[0]), mul(v[0], v[1])]),
          hint: '比值 = 前項 ÷ 後項。', explain: '比值 = ' + x + ' ÷ ' + y + ' = ' + ans + '。' };
      },
      word: function (f) {
        var t = pick(THINGS), v = two(f), x = show(v[0], f), y = show(v[1], f), r = ratioOf(v[0], v[1]), ans = r[0] + ' : ' + r[1];
        return { text: t[0] + ' ' + x + ' ' + t[2] + '與' + t[1] + ' ' + y + ' ' + t[2] + '，請問' + t[0] + '對' + t[1] + '的最簡整數比是多少？', ans: ans, options: ratioOpts(r),
          hint: '先化成整數，再約分。', explain: x + ' : ' + y + '，化成最簡整數比是 ' + ans + '。' };
      },
      equivalent: function (f) {
        var v = two(f), x = show(v[0], f), y = show(v[1], f), r = ratioOf(v[0], v[1]), k = R(2, 4);
        var ans = r[0] * k + ' : ' + r[1] * k;
        return { text: '有一個比 ' + x + ' : ' + y + '，下列哪一個比與它相等？', ans: ans,
          options: [ans, r[1] * k + ' : ' + r[0] * k, (r[0] * k + 1) + ' : ' + r[1] * k, r[0] * k + ' : ' + (r[1] * k + 1)],
          hint: '把兩個比都化成最簡整數比來比較。', explain: x + ' : ' + y + ' = ' + r[0] + ' : ' + r[1] + ' = ' + ans + '。' };
      }
    },
    '3-1-2': {
      solve: function (f) {
        var v = side(f), at = R(0, 3), t = v.map(function (x) { return show(x, f); }), ans = t[at], x = v[at];
        var L = t.slice(); L[at] = 'x';
        var pair = at === 0 || at === 3 ? [1, 2] : [0, 3], other = 3 - at;
        return { text: '比例式：' + L[0] + ' : ' + L[1] + ' = ' + L[2] + ' : ' + L[3] + '，求 x。', ans: ans,
          options: numOpts(x, f, [v[other], v[(at + 1) % 4], v[at ^ 1]]), hint: '外項乘外項＝內項乘內項。', noPlan: true,
          explain: '交叉相乘：x × ' + t[other] + ' = ' + t[pair[0]] + ' × ' + t[pair[1]] + '，解得 x = ' + ans + '。' };
      },
      check: function (f) {
        var v = side(f), a = v[0], b = v[1], c = v[2], d = v[3], ok = Math.random() < 0.5;
        if (!ok) c = add(c, I(R(1, 2)));
        var A = show(a, f), B = show(b, f), C = show(c, f), D = show(d, f), yes = '成立（是比例式）', no = '不成立（不是比例式）';
        return { text: '比例式 ' + A + ' : ' + B + ' = ' + C + ' : ' + D + ' 成立嗎？', ans: ok ? yes : no, options: [yes, no, '無法判斷', '兩邊都要化簡才能比較'],
          hint: '比較外項乘積與內項乘積。', noPlan: true, explain: '外項乘積 = ' + show(mul(a, d), f) + '，內項乘積 = ' + show(mul(b, c), f) + '，' + (ok ? '兩者相等，所以成立' : '兩者不相等，所以不成立') + '。' };
      },
      cross: function (f) {
        var v = side(f), a = v[0], b = v[1], c = v[2], d = v[3], r = mul(b, c), B = show(b, f), C = show(c, f);
        return { text: '已知比例式 ' + show(a, f) + ' : ' + B + ' = ' + C + ' : ' + show(d, f) + ' 成立，求內項乘積（' + B + ' × ' + C + '）的值。',
          ans: show(r, f), options: numOpts(r, f, [mul(a, c), mul(b, d)]), hint: '內項就是中間那兩個數。', noPlan: true, explain: '內項乘積 = ' + B + ' × ' + C + ' = ' + show(r, f) + '。' };
      },
      word: function (f) {
        var t = pick(COOK), v = two(f), k = R(2, 5), t2 = mul(v[0], I(k)), y = mul(v[1], I(k));
        var a = show(v[0], f), b = show(v[1], f), c = show(t2, f);
        return { text: t[0] + ' ' + a + ' ' + t[1] + '需要 ' + b + ' ' + t[2] + '，用同樣的比例，' + t[0] + ' ' + c + ' ' + t[1] + '需要多少 ' + t[2] + '？',
          ans: show(y, f), options: numOpts(y, f, [t2, mul(v[1], t2)]), hint: '先列出比例式。', explain: '列出比例式 ' + a + ' : ' + b + ' = ' + c + ' : x，解得 x = ' + show(y, f) + '。' };
      }
    },
    '3-1-3': {
      mapScale: function (f) {   // 比例尺的 0 有多有少；圖上用公分或公釐，實際距離問公里／公尺／公分，也會反過來問圖上距離
        var SC = [500, 1000, 2000, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000, 2000000];
        var UNIT = { '公釐': Q(1, 10), '公分': I(1), '公尺': I(100), '公里': I(100000) };   // 1 單位＝幾公分
        var N = pick(SC), mu = Math.random() < 0.3 ? '公釐' : '公分', n = f ? add(I(R(0, 5)), rnd('d')) : I(mu === '公釐' ? R(2, 30) : R(2, 12));
        var realCm = mul(mul(n, UNIT[mu]), I(N)), v = realCm.n / realCm.d;
        var units = ['公里', '公尺', '公分'].filter(function (u) { var x = v * UNIT[u].d / UNIT[u].n; return x >= 0.1 && x <= 20000 && Math.abs(x * 1000 - Math.round(x * 1000)) < 1e-6; });
        var ru = pick(units.length ? units : ['公尺']), real = div(realCm, UNIT[ru]), ns = show(n, 'd'), rs = show(real, 'd');
        if (Math.random() < 0.3) {   // 反過來：已知實際距離，求圖上距離
          return { text: '一張地圖的比例尺是 1 : ' + N + '。實際距離 ' + rs + ' ' + ru + '，在地圖上是幾' + mu + '？', ans: ns + ' ' + mu, noPlan: true,
            options: numOpts(n, 'd', [mul(n, I(10)), mul(n, Q(1, 10))], ' ' + mu), hint: '先把單位換成一樣，再除以比例尺後面的數。',
            explain: '圖上距離 = ' + rs + ' ' + ru + ' ÷ ' + N + ' = ' + ns + ' ' + mu + '。' };
        }
        return { text: '有一張藏寶圖，比例尺是 1 : ' + N + '。如果圖上量到的距離是 ' + ns + ' ' + mu + '，實際距離是幾' + ru + '？', ans: rs + ' ' + ru,
          noPlan: !!f || mu !== '公分' || ru !== '公里', options: numOpts(real, 'd', [mul(real, I(10)), mul(real, Q(1, 10))], ' ' + ru),
          hint: '先算實際距離，再換算單位。', explain: '實際距離 = ' + ns + ' ' + mu + ' × ' + N + ' = ' + rs + ' ' + ru + '。' };
      },
      distribute: function (f) {   // 分寶石：比是分數或小數（整數比沿用原題）；每人分到的顆數一定是整數
        var n = Math.random() < 0.5 ? 2 : 3, labels = ['甲', '乙', '丙'].slice(0, n), parts = [], i, l = 1;
        for (i = 0; i < n; i++) parts.push(rnd(f));
        for (i = 0; i < n; i++) l = l * parts[i].d / gcd(l, parts[i].d);
        var ints = parts.map(function (p) { return p.n * (l / p.d); }), g = ints.reduce(function (x, y) { return gcd(x, y); });
        ints = ints.map(function (x) { return x / g; });
        var sum = ints.reduce(function (x, y) { return x + y; }, 0), u = R(1, Math.max(1, Math.min(6, Math.floor(200 / sum)))), k = R(0, n - 1);
        var share = ints.map(function (x) { return I(x * u); }), rt = parts.map(function (p) { return show(p, f); }).join(' : '), ans = show(share[k], f);
        return { text: '把 ' + sum * u + ' 顆寶石，依照 ' + labels.join(' : ') + ' = ' + rt + ' 的比例分給' + labels.join('、') + '，請問' + labels[k] + '分到幾顆？', ans: ans,
          options: numOpts(share[k], f, share.filter(function (x, j) { return j !== k; }).concat([I(sum * u)])), hint: '先把比化成整數比，再算總份數。',
          explain: labels.join(' : ') + ' = ' + ints.join(' : ') + '，共 ' + sum + ' 份，每份 ' + u + ' 顆，' + labels[k] + '分到 ' + ans + ' 顆。' };
      },
      findMissing: function (f) {
        var v = two(f), k = R(2, 5), t2 = mul(v[0], I(k)), d2 = mul(v[1], I(k)), a = show(v[0], f), b = show(v[1], f), c = show(t2, f);
        return { text: '小明以固定速度前進，' + a + ' 小時可以走 ' + b + ' 公里。用同樣的速度，' + c + ' 小時可以走幾公里？', ans: show(d2, f),
          options: numOpts(d2, f, [t2, mul(v[1], t2)]), hint: '先列出比例式。', explain: a + ' : ' + b + ' = ' + c + ' : x，解得 x = ' + show(d2, f) + ' 公里。' };
      }
    }
  };

  var RUN = ['跑步的距離 y 與時間 x 成正比。', '買緞帶的總價 y 與長度 x 成正比。', '水龍頭流出的水量 y 與時間 x 成正比。'];
  var PUMP = ['抽水時的排水量 x 與所需時間 y 成反比。', '行駛速度 x 與所需時間 y 成反比。', '每段緞帶的長度 x 與可以剪出的段數 y 成反比。'];
  function eqX(k, f) { var s = show(k, f); return 'y = ' + (s.indexOf('/') >= 0 ? '(' + s + ')' : s) + 'x'; }
  function xval(f) { return Math.random() < 0.5 ? I(R(2, 8)) : rnd(f); }
  var PY = '是，符合正比（y÷x 都相等）', PN = '不是，不符合正比（y÷x 不相等）', IY = '是，符合反比（x×y 都相等）', IN = '不是，不符合反比（x×y 不相等）';

  G['3-2-1'] = {
    findK: function (f) {
      var k = rnd(f), x = I(R(2, 8)), y = mul(k, x), X = show(x, f), Y = show(y, f), ans = eqX(k, f);
      return { text: pick(RUN) + '已知當 x=' + X + ' 時，y=' + Y + '，求關係式。', ans: ans,
        options: opts(ans, [eqX(x, f), eqX(add(k, I(1)), f), eqX(div(I(1), k), f), eqX(add(k, I(2)), f)]),
        hint: 'k = y ÷ x。', explain: 'k = ' + Y + ' ÷ ' + X + ' = ' + show(k, f) + '，所以 ' + ans + '。' };
    },
    findY: function (f) {
      var k = rnd(f), x = I(R(2, 9)), y = mul(k, x), X = show(x, f);
      return { text: pick(RUN) + '已知關係式為 ' + eqX(k, f) + '，當 x = ' + X + ' 時，y 是多少？', ans: show(y, f),
        options: numOpts(y, f, [add(k, x), div(x, k)]), hint: '把 x 代入。', explain: 'y = ' + show(k, f) + ' × ' + X + ' = ' + show(y, f) + '。' };
    },
    findX: function (f) {
      var k = rnd(f), x = I(R(2, 9)), y = mul(k, x), Y = show(y, f);
      return { text: pick(RUN) + '已知關係式為 ' + eqX(k, f) + '，當 y = ' + Y + ' 時，x 是多少？', ans: show(x, f),
        options: numOpts(x, f, [mul(y, k)]), hint: 'x = y ÷ k。', explain: 'x = ' + Y + ' ÷ ' + show(k, f) + ' = ' + show(x, f) + '。' };
    },
    identify: function (f) {
      var k = rnd(f), x1 = xval(f), x2, ok = Math.random() < 0.6; do { x2 = xval(f); } while (eq(x1, x2));
      var y1 = mul(k, x1), y2 = mul(k, x2); if (!ok) y2 = add(y2, rnd(f));
      return { text: '紀錄了兩組數據：x=' + show(x1, f) + ' 時 y=' + show(y1, f) + '；x=' + show(x2, f) + ' 時 y=' + show(y2, f) + '。這兩組數據符合 y 與 x 成正比嗎？',
        ans: ok ? PY : PN, options: [PY, PN, '資料不足，無法判斷', '一定符合反比'], hint: '比較每一組的 y÷x。',
        explain: 'y÷x 分別是 ' + show(div(y1, x1), f) + ' 和 ' + show(div(y2, x2), f) + '，' + (ok ? '相等，符合正比' : '不相等，不符合正比') + '。' };
    }
  };

  function invPack(o, k, f) {   // xy = k 的答案，寫成 y = k/x 也算對
    var s = show(k, f); o.alts = ['y = (' + s + ')/x', 'x = (' + s + ')/y']; return o;
  }
  G['3-2-2'] = {
    findK: function (f) {
      var x = rnd(f), y = I(R(2, 9)), k = mul(x, y), X = show(x, f), ans = 'xy = ' + show(k, f);
      return invPack({ text: pick(PUMP) + '已知當 x=' + X + ' 時，y=' + show(y, f) + '，求關係式。', ans: ans,
        options: opts(ans, ['y = ' + show(y, f) + 'x', 'xy = ' + show(add(x, y), f), 'xy = ' + show(add(k, I(1)), f), 'xy = ' + show(add(k, I(2)), f)]),
        hint: 'k = x × y。', explain: 'k = ' + X + ' × ' + show(y, f) + ' = ' + show(k, f) + '，所以 ' + ans + '。' }, k, f);
    },
    findY: function (f) {
      var x = rnd(f), y = I(R(2, 9)), k = mul(x, y), X = show(x, f), K = show(k, f);
      return { text: pick(PUMP) + '已知關係式為 xy = ' + K + '，當 x = ' + X + ' 時，y 是多少？', ans: show(y, f),
        options: numOpts(y, f, [mul(k, x)]), hint: 'y = k ÷ x。', explain: 'y = ' + K + ' ÷ ' + X + ' = ' + show(y, f) + '。' };
    },
    findX: function (f) {
      var y = rnd(f), x = I(R(2, 9)), k = mul(x, y), Y = show(y, f), K = show(k, f);
      return { text: pick(PUMP) + '已知關係式為 xy = ' + K + '，當 y = ' + Y + ' 時，x 是多少？', ans: show(x, f),
        options: numOpts(x, f, [mul(k, y)]), hint: 'x = k ÷ y。', explain: 'x = ' + K + ' ÷ ' + Y + ' = ' + show(x, f) + '。' };
    },
    identify: function (f) {
      var k = I(R(2, 6) * 2), x1 = rnd(f), x2, ok = Math.random() < 0.6; do { x2 = rnd(f); } while (eq(x1, x2));
      var y1 = div(k, x1), y2 = div(k, x2); if (!ok) y2 = add(y2, I(R(1, 3)));
      return { text: '紀錄了兩組數據：x=' + show(x1, f) + ' 時 y=' + show(y1, f) + '；x=' + show(x2, f) + ' 時 y=' + show(y2, f) + '。這兩組數據符合 x 與 y 成反比嗎？',
        ans: ok ? IY : IN, options: [IY, IN, '資料不足，無法判斷', '一定符合正比'], hint: '比較每一組的 x×y。',
        explain: 'x×y 分別是 ' + show(mul(x1, y1), f) + ' 和 ' + show(mul(x2, y2), f) + '，' + (ok ? '相等，符合反比' : '不相等，不符合反比') + '。' };
    }
  };

  G['3-2-3'] = {
    classifyEq: function (f) {
      var k = rnd(f), c = rnd(f), K = show(k, f), C = show(c, f), W = K.indexOf('/') >= 0 ? '(' + K + ')' : K;
      var t = pick([['y = ' + W + 'x', '正比'], ['y = -' + W + 'x', '正比'], ['xy = ' + K, '反比'], ['y = ' + W + '/x', '反比'],
        ['x + y = ' + K, '兩者皆非'], ['y = x + ' + C, '兩者皆非'], ['y = ' + W + 'x + ' + C, '兩者皆非'], ['y = x - ' + C, '兩者皆非']]);
      return { text: '方程式為 ' + t[0] + '，請問 y 與 x 成正比、成反比，還是兩者皆非？', ans: t[1], options: ['正比', '反比', '兩者皆非', '無法判斷'],
        hint: '看它是不是 y=kx 或 xy=k 的形式。', explain: t[0] + ' 的關係是：' + t[1] + '。' };
    },
    classifyTable: function (f) {
      var type = pick(['prop', 'inv', 'none']), x1 = rnd(f), x2, y1, y2, k = rnd(f);
      do { x2 = xval(f); } while (eq(x1, x2));
      if (type === 'inv') { var n = I(R(2, 6) * 2); y1 = div(n, x1); y2 = div(n, x2); }
      else { y1 = mul(k, x1); y2 = mul(k, x2); if (type === 'none') { y1 = add(y1, I(1)); y2 = add(y2, I(1)); } }
      var p = eq(div(y1, x1), div(y2, x2)), v = eq(mul(x1, y1), mul(x2, y2)), ans = p ? '正比' : v ? '反比' : '兩者皆非';
      return { text: '有兩組數據：x=' + show(x1, f) + ' 時 y=' + show(y1, f) + '；x=' + show(x2, f) + ' 時 y=' + show(y2, f) + '。這組數據是正比、反比，還是兩者皆非？',
        ans: ans, options: ['正比', '反比', '兩者皆非', '資料不足，無法判斷'], hint: '比較 y÷x 和 x×y。',
        explain: 'y÷x：' + show(div(y1, x1), f) + '、' + show(div(y2, x2), f) + '；x×y：' + show(mul(x1, y1), f) + '、' + show(mul(x2, y2), f) + '，所以是「' + ans + '」。' };
    },
    apply: function (f) {
      var x1 = rnd(f), x2, y1, y2, inv = Math.random() < 0.5; do { x2 = xval(f); } while (eq(x1, x2));
      if (inv) { var n = I(R(2, 6) * 2); y1 = div(n, x1); y2 = div(n, x2); }
      else { var k = I(R(2, 6)); y1 = mul(k, x1); y2 = mul(k, x2); }
      return { text: 'y 與 x 成' + (inv ? '反' : '正') + '比，已知 x=' + show(x1, f) + ' 時 y=' + show(y1, f) + '，求 x=' + show(x2, f) + ' 時 y 是多少？', ans: show(y2, f),
        options: numOpts(y2, f, [y1, mul(x2, y1)]), hint: '先求出 k。',
        explain: (inv ? 'k = x×y = ' + show(mul(x1, y1), f) : 'k = y÷x = ' + show(div(y1, x1), f)) + '，所以 y = ' + show(y2, f) + '。' };
    }
  };

  var bag = [];
  function nextForm(useRandom) {
    if (useRandom) { var r = Math.random(); return r < 0.35 ? 'f' : r < 0.7 ? 'd' : ''; }
    if (!bag.length) { bag = ['f', 'd', '']; for (var i = 2; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = bag[i]; bag[i] = bag[j]; bag[j] = t; } }
    return bag.pop();
  }

  function fix(q, o) {
    if (!q) return q;
    o = o || {};
    var sid = String(o.sid || ''), ch3 = sid.charAt(0) === '3';
    if (ch3) {
      var g = G[sid] && G[sid][o.type], form = g ? nextForm(o.random) : '';
      if (form || (sid === '3-1-2' && g && o.type !== 'word') || (g && o.type === 'mapScale')) {
        var made = g(form), keep = q.type;
        q.noPlan = false;
        Object.assign(q, made);
        q.noPlan = 'noPlan' in made ? made.noPlan : !!form;    // 一步一步解的劇本只認得原本的整數題型
        delete q.why; delete q.tutor; delete q.alts;
        if (made.alts) q.alts = made.alts;
        if (keep) q.type = keep;
      } else if (o.type === 'findK' && sid === '3-2-2') {
        var m = /^xy = (\S+)$/.exec(String(q.ans));
        if (m) q.alts = ['y = ' + m[1] + '/x', 'x = ' + m[1] + '/y'];
      }
      q.anyForm = true;                        // 分數答案用相等的小數作答也算對
      if (o.mode === 'hard') q.noHint = true;
    }
    if (q.text != null) {
      if (!q.noPlan) q.raw = String(q.text); else delete q.raw;   // 「一步一步解」的劇本要照原本的題目文字解讀
      q.text = cleanText(q.text);
    }
    return q;
  }

  root.JB2Q = { fix: fix, clean: cleanText };
})(typeof window !== 'undefined' ? window : this);
