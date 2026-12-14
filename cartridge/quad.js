/* =========================================================
 * 象限判斷題產生器（Eric 12-14）
 * 課本的題型：「已知 P(a, b) 在第一象限，點 Q(−b, −b) 在第幾象限？」
 * 題庫裡只有少數幾個固定的題，會一直重複。這裡改成每次現場出：
 *   • P 所在的象限 1～4 都會出；也有「若 a>0、b<0」和「ab<0 且 a>0」這種條件的寫法
 *   • Q 的座標用 a、b 的各種組合：±a、±b、2a、ab、a÷b、a²、a−b、a+b、a²b、ab²…（加減乘除、乘方）
 *   • 每個組合都用「試很多組符合條件的數字」檢查：正負一定固定、不會剛好是 0，才收進題目
 *   • 答案的象限平均分配（第一、二、三、四象限各 1/4）
 * 難度 lv：1＝單一個 ±a、±b；2＝加上乘除、平方；3＝兩項加減、三次方、組合條件
 * 用法：CART_QUAD.make(lv) → { type:'choice', q, ans, wrong:[3 個], hint, explain, concept }
 * ========================================================= */
(function () {
  const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a, pick = a => a[R(0, a.length - 1)];
  const NAME = ['', '第一象限', '第二象限', '第三象限', '第四象限'];
  const QUAD = { 1: [1, 1], 2: [-1, 1], 3: [-1, -1], 4: [1, -1] };       // 第幾象限 → (a 的正負, b 的正負)
  /* 項：顯示的文字、算法 */
  const T1 = [['a', (a, b) => a], ['−a', (a, b) => -a], ['b', (a, b) => b], ['−b', (a, b) => -b], ['2a', (a, b) => 2 * a], ['−2a', (a, b) => -2 * a], ['3b', (a, b) => 3 * b], ['−3b', (a, b) => -3 * b], ['2b', (a, b) => 2 * b], ['−3a', (a, b) => -3 * a]];
  const T2 = [['ab', (a, b) => a * b], ['−ab', (a, b) => -a * b], ['a ÷ b', (a, b) => a / b], ['b ÷ a', (a, b) => b / a], ['−a ÷ b', (a, b) => -a / b], ['a²', (a, b) => a * a], ['b²', (a, b) => b * b], ['−a²', (a, b) => -a * a], ['−b²', (a, b) => -b * b], ['a² + 1', (a, b) => a * a + 1], ['−b² − 2', (a, b) => -b * b - 2], ['|a|', (a, b) => Math.abs(a)], ['−|b|', (a, b) => -Math.abs(b)]];
  const T3 = [['a²b', (a, b) => a * a * b], ['ab²', (a, b) => a * b * b], ['a³', (a, b) => a * a * a], ['−b³', (a, b) => -b * b * b], ['a² − b²', null], ['ab ÷ a²', (a, b) => a * b / (a * a)]];
  /* 兩項加減：左邊是 T1 的項，右邊是不以負號開頭的項 */
  const POS = T1.filter(t => t[0][0] !== '−');

  /* 給定 a、b 的正負，這個算法的結果是不是一定同號？回傳 +1、−1，不確定回傳 0 */
  function sgn(f, sa, sb) {
    let s = 0;
    for (let i = 0; i < 700; i++) {
      // 大小用「對數均勻」抽（0.05 到 20），小的、大的、兩個一樣大的都會試到，才不會漏掉「看起來固定、其實有時變號」的算式
      const mag = () => Math.exp(Math.log(0.05) + Math.random() * Math.log(400)), ma = mag(), mb = i % 6 === 0 ? ma : mag();
      const v = f(sa * ma, sb * mb); if (!Number.isFinite(v) || Math.abs(v) < 1e-9) return 0;
      const t = v > 0 ? 1 : -1; if (s === 0) s = t; else if (s !== t) return 0;
    }
    return s;
  }
  const quadOf = (sx, sy) => sx > 0 && sy > 0 ? 1 : sx < 0 && sy > 0 ? 2 : sx < 0 && sy < 0 ? 3 : 4;
  /* 隨機出一個座標算式（顯示文字 + 算法） */
  function expr(lv) {
    const r = Math.random();
    if (lv <= 1 || r < 0.25) return pick(T1);
    if (lv === 2 || r < 0.55) return pick(lv === 2 ? T1.concat(T2, T2) : T2);
    if (r < 0.7) { const t = pick(T3.filter(x => x[1])); return t; }
    const l = pick(T1.concat(T2.slice(0, 5))), rt = pick(POS), op = pick(['+', '−']);
    return [`${l[0]} ${op} ${rt[0]}`, (a, b) => op === '+' ? l[1](a, b) + rt[1](a, b) : l[1](a, b) - rt[1](a, b)];
  }
  const cond = (sa, sb) => ({ 'a>0': sa > 0, 'a<0': sa < 0, 'b>0': sb > 0, 'b<0': sb < 0, 'ab>0': sa * sb > 0, 'ab<0': sa * sb < 0, 'a÷b>0': sa * sb > 0, 'a÷b<0': sa * sb < 0 });
  const CONDS = ['a>0', 'a<0', 'b>0', 'b<0', 'ab>0', 'ab<0', 'a÷b>0', 'a÷b<0'], show = s => s.replace('>0', ' > 0').replace('<0', ' < 0').replace('a÷b', 'a ÷ b');

  function make(lv) {
    lv = lv || 2;
    const target = R(1, 4);                                         // 答案的象限平均分配
    for (let tries = 0; tries < 400; tries++) {
      const pq = R(1, 4), [sa, sb] = QUAD[pq], X = expr(lv), Y = expr(lv);
      if (X[0] === Y[0] && Math.random() < .7) continue;
      { const all = X[0] + Y[0]; if (!(/a/.test(all) && /b/.test(all)) && Math.random() < .85) continue; }          // 座標裡盡量 a、b 都要有
      const sx = sgn(X[1], sa, sb), sy = sgn(Y[1], sa, sb); if (!sx || !sy) continue;
      if (quadOf(sx, sy) !== target) continue;
      // 題目寫法：1 已知 P 在第幾象限、2 直接給 a b 的正負、3（難）用條件
      const form = lv >= 3 ? pick([1, 2, 3, 3]) : lv === 2 ? pick([1, 1, 2]) : pick([1, 1, 1, 2]);
      let given, why;
      const eg = [sa * R(2, 5), sb * R(2, 6)], vx = X[1](eg[0], eg[1]), vy = Y[1](eg[0], eg[1]);
      const num = v => Number.isInteger(v) ? String(v).replace('-', '−') : String(Math.round(v * 100) / 100).replace('-', '−');
      if (form === 1) { given = `已知 P(a, b) 在${NAME[pq]}，`; why = `P 在${NAME[pq]}，所以 a ${sa > 0 ? '> 0' : '< 0'}、b ${sb > 0 ? '> 0' : '< 0'}。`; }
      else if (form === 2) { given = `若 a ${sa > 0 ? '> 0' : '< 0'}，b ${sb > 0 ? '> 0' : '< 0'}，則`; why = `a ${sa > 0 ? '> 0' : '< 0'}、b ${sb > 0 ? '> 0' : '< 0'}。`; }
      else {                                                       // 條件寫法：挑兩個條件，剛好只剩一種 (a, b) 的正負
        let found = null;
        for (let k = 0; k < 40 && !found; k++) { const c1 = pick(CONDS), c2 = pick(CONDS); if (c1 === c2) continue; const ok = [1, 2, 3, 4].filter(q => { const [x, y] = QUAD[q], c = cond(x, y); return c[c1] && c[c2]; }); if (ok.length === 1 && ok[0] === pq && c1.replace(/[<>]/g, '') !== c2.replace(/[<>]/g, '')) found = [c1, c2]; }
        if (!found) continue;
        given = `已知 ${show(found[0])}，${show(found[1])}，則`; why = `由 ${show(found[0])} 和 ${show(found[1])}，可以知道 P(a, b) 在${NAME[pq]}：a ${sa > 0 ? '> 0' : '< 0'}、b ${sb > 0 ? '> 0' : '< 0'}。`;
      }
      const q = `${given}點 Q(${X[0]}, ${Y[0]}) 在第幾象限？`;
      return {
        type: 'choice', q, ans: NAME[target], wrong: [1, 2, 3, 4].filter(k => k !== target).map(k => NAME[k]),
        hint: '先判斷 a、b 的正負：第一象限（＋，＋）、第二象限（－，＋）、第三象限（－，－）、第四象限（＋，－）。再看 Q 的 x、y 各是正還是負。',
        explain: `${why}\n例如取 a = ${num(eg[0])}、b = ${num(eg[1])}：x = ${X[0]} = ${num(vx)}（${sx > 0 ? '正' : '負'}）、y = ${Y[0]} = ${num(vy)}（${sy > 0 ? '正' : '負'}）。所以 Q 的 x ${sx > 0 ? '＞ 0' : '＜ 0'}、y ${sy > 0 ? '＞ 0' : '＜ 0'}，在${NAME[target]}。`.replace('\n', ' '),
        concept: '象限判斷'
      };
    }
    return null;
  }
  /* =========================================================
   * 點到坐標軸的距離題（Eric 12-14：「A(4,4) 距離 x 軸幾個單位」兩個數字一樣的點不該拿來問，而且一直重複）
   *   • 點的兩個坐標絕對值一定不同（|x| ≠ |y|），這樣學生才分得出「到 x 軸」和「到 y 軸」
   *   • 題型：到 x 軸／到 y 軸、兩個一起問、依象限和距離還原坐標、比較哪一點離軸較遠、
   *           沿垂直／水平線走到軸要走幾個單位、翻到相鄰象限後兩點相距幾個單位長、軸上的點
   *   • 難度 lv：1＝第一象限的點、2＋四個象限、3＋比較與翻面、軸上的點
   * ========================================================= */
  const ABS = Math.abs, fmtP = (x, y) => `(${x}, ${y})`.replace(/-/g, '−'), qOf = (x, y) => x > 0 && y > 0 ? 1 : x < 0 && y > 0 ? 2 : x < 0 && y < 0 ? 3 : 4;
  const UNIQ = (ans, cands, wantNeg) => { const out = [], seen = new Set([ans]); for (const c of cands) { if (!Number.isFinite(c) || seen.has(c) || (c < 0 && !wantNeg)) continue; seen.add(c); out.push(c); if (out.length >= 3) break; } for (let k = 1; out.length < 3 && k < 20; k++) { const c = ans + k; if (!seen.has(c)) { seen.add(c); out.push(c); } } return out; };
  function dist(lv) {
    lv = lv || 2; const hi = lv <= 1 ? 7 : lv === 2 ? 9 : 12;
    const pt = () => { for (;;) { const a = R(1, hi), b = R(1, hi); if (a !== b) return lv <= 1 ? [a, b] : [pick([1, -1]) * a, pick([1, -1]) * b]; } };
    const forms = lv <= 1 ? ['x', 'y', 'x', 'y', 'both', 'walk'] : lv === 2 ? ['x', 'y', 'both', 'back', 'back', 'walk', 'cmp'] : ['x', 'y', 'back', 'cmp', 'cmp', 'flip', 'flip', 'axis', 'walk', 'both'];
    const f = pick(forms), H = '距離＝這個點的坐標去掉正負號（取絕對值）：到 x 軸看縱坐標 y，到 y 軸看橫坐標 x。';
    const A = pt(), [x, y] = A, ax = ABS(x), ay = ABS(y), name = pick(['星靈', '小勇者', '小精靈', '小飛俠']);
    const num = (q, ans, errs, hint, explain) => ({ type: 'number', q, ans, wrong: UNIQ(ans, errs, x < 0 || y < 0), hint, explain, concept: '距離' });
    if (f === 'x') return num(pick([`${name}閃爍在坐標 A ${fmtP(x, y)}，牠距離 x 軸有幾個單位？`, `點 A ${fmtP(x, y)} 到 x 軸的距離是多少個單位？`, `${name}站在 A ${fmtP(x, y)}，距離 x 軸幾個單位長？`]), ay, [ax, ax + ay, y < 0 ? y : ay + 1, ay + 1, ay - 1, ABS(ax - ay)], H, `到 x 軸的距離看縱坐標：|${fmtP(x, y).slice(1).split(', ')[1].replace(')', '')}| = ${ay}，所以是 ${ay} 個單位。`);
    if (f === 'y') return num(pick([`${name}閃爍在坐標 A ${fmtP(x, y)}，牠距離 y 軸有幾個單位？`, `點 A ${fmtP(x, y)} 到 y 軸的距離是多少個單位？`, `${name}站在 A ${fmtP(x, y)}，距離 y 軸幾個單位長？`]), ax, [ay, ax + ay, x < 0 ? x : ax + 1, ax + 1, ax - 1, ABS(ax - ay)], H, `到 y 軸的距離看橫坐標：|${fmtP(x, y).slice(1).split(', ')[0]}| = ${ax}，所以是 ${ax} 個單位。`);
    if (f === 'walk') { const vert = Math.random() < .5; return num(vert ? `${name}在 A ${fmtP(x, y)}，沿著垂直的線往 x 軸走，要走幾個單位才會碰到 x 軸？` : `${name}在 A ${fmtP(x, y)}，沿著水平的線往 y 軸走，要走幾個單位才會碰到 y 軸？`, vert ? ay : ax, vert ? [ax, ax + ay, ay + 1, ay - 1] : [ay, ax + ay, ax + 1, ax - 1], H, vert ? `垂直走到 x 軸，走的長度就是縱坐標的絕對值 ${ay}。` : `水平走到 y 軸，走的長度就是橫坐標的絕對值 ${ax}。`); }
    if (f === 'both') { const ok = `到 x 軸 ${ay}，到 y 軸 ${ax}`; return { type: 'choice', q: `${name}站在 A ${fmtP(x, y)}，牠到 x 軸與到 y 軸的距離分別是多少？`, ans: ok, wrong: [`到 x 軸 ${ax}，到 y 軸 ${ay}`, `到 x 軸 ${ay}，到 y 軸 ${ay}`, `到 x 軸 ${ax}，到 y 軸 ${ax}`], hint: H, explain: `到 x 軸看縱坐標 ${ay}，到 y 軸看橫坐標 ${ax}。`, concept: '距離' }; }
    if (f === 'back') { const k = qOf(x, y), ok = fmtP(x, y), sw = fmtP(x < 0 ? -ay : ay, y < 0 ? -ax : ax); return { type: 'choice', q: pick([`一個點在第${['', '一', '二', '三', '四'][k]}象限，牠到 y 軸的距離是 ${ax}、到 x 軸的距離是 ${ay}，這個點的坐標是？`, `點 B 在第${['', '一', '二', '三', '四'][k]}象限，距離 x 軸 ${ay} 個單位、距離 y 軸 ${ax} 個單位，B 的坐標是？`]), ans: ok, wrong: [fmtP(-x, y), fmtP(x, -y), sw].filter((v, i, a) => v !== ok && a.indexOf(v) === i).concat([fmtP(-x, -y)]).filter(v => v !== ok).slice(0, 3), hint: '先用象限決定正負：第一（＋，＋）、第二（－，＋）、第三（－，－）、第四（＋，－）；再用距離決定數字：到 y 軸是橫坐標、到 x 軸是縱坐標。', explain: `第 ${k} 象限的正負決定後，橫坐標 ${x}（到 y 軸 ${ax}）、縱坐標 ${y}（到 x 軸 ${ay}），所以是 ${ok}。`.replace(/-/g, '−'), concept: '距離' }; }
    if (f === 'cmp') { let B = pt(), tries = 0; while (ABS(B[1]) === ay && tries++ < 20) B = pt(); const vx = Math.random() < .6, dA = vx ? ay : ax, dB = vx ? ABS(B[1]) : ABS(B[0]), ans = dA > dB ? 'A 點' : dA < dB ? 'B 點' : '一樣遠'; return { type: 'choice', q: `A ${fmtP(x, y)}、B ${fmtP(B[0], B[1])}，哪一點離 ${vx ? 'x' : 'y'} 軸比較遠？`, ans, wrong: ['A 點', 'B 點', '一樣遠', '看不出來'].filter(v => v !== ans), hint: H, explain: `離 ${vx ? 'x' : 'y'} 軸的距離：A 是 ${dA}，B 是 ${dB}，${ans === '一樣遠' ? '一樣遠' : ans.replace(' 點', '') + ' 比較遠'}。`, concept: '距離' }; }
    if (f === 'flip') { const k = qOf(x, y), overX = Math.random() < .5, B = overX ? [x, -y] : [-x, y], k2 = qOf(B[0], B[1]), CN = ['', '一', '二', '三', '四']; return num(`${name}從第${CN[k]}象限的 A ${fmtP(x, y)}，翻到第${CN[k2]}象限的 B ${fmtP(B[0], B[1])}，兩點相距幾個單位長？`, overX ? 2 * ay : 2 * ax, overX ? [ay, ax + ay, 2 * ax, 4 * ay] : [ax, ax + ay, 2 * ay, 4 * ax], '兩點的橫坐標（或縱坐標）一樣，相距就是另一個坐標的兩個絕對值加起來。', overX ? `橫坐標都是 ${x}，縱坐標 ${y} 和 ${-y}，相距 ${ay} + ${ay} = ${2 * ay}。`.replace(/-/g, '−') : `縱坐標都是 ${y}，橫坐標 ${x} 和 ${-x}，相距 ${ax} + ${ax} = ${2 * ax}。`.replace(/-/g, '−')); }
    // axis：軸上的點
    const v = pick([-1, 1]) * R(2, hi), onX = Math.random() < .5, P = onX ? [v, 0] : [0, v];
    if (onX) return num(`點 ${fmtP(P[0], P[1])} 到 x 軸的距離是多少個單位？`, 0, [ABS(v), ABS(v) + 1, 1], '在 x 軸上的點，縱坐標是 0，離 x 軸 0 個單位。', `點在 x 軸上，離 x 軸的距離是 0。`);
    return num(`點 ${fmtP(P[0], P[1])} 到 y 軸的距離是多少個單位？`, 0, [ABS(v), ABS(v) + 1, 1], '在 y 軸上的點，橫坐標是 0，離 y 軸 0 個單位。', `點在 y 軸上，離 y 軸的距離是 0。`);
  }
  window.CART_QUAD = { make, dist, sgn, expr, QUAD, NAME };
})();
