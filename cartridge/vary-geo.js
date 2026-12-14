/* =========================================================
 * 題目變化器・幾何與單位換算（Eric 12-14）
 * 題庫裡「周長、面積、角度、長度／重量／容量／時間的單位換算、買東西」這類文字應用題，
 * 會依原題的主題換成同一族的新題：句型換、數字重抽、正向反向都有；答案和誘答（常見錯誤）都先算好。
 * 只在原題是文字題、答案是整數時才換；有分數、小數、圖表、平均的題目不動，避免換掉原本要考的觀念。
 * 用法：CART_VARY_GEO.make(q, accept) → 新題（沒換就回傳原題）
 * ========================================================= */
(function () {
  const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a, pick = a => a[R(0, a.length - 1)];
  const NAMES = ['小明', '小美', '阿傑', '小華', '小安', '小玉'];

  /* 依原題裡最大的數字決定數字大小：1 位數＝低年級、2 位數、3 位數以上 */
  const sz = mag => ({ side: mag <= 1 ? [2, 9] : mag === 2 ? [6, 40] : [20, 150], big: mag <= 1 ? [2, 9] : mag === 2 ? [10, 60] : [100, 400] });

  /* 每個範本回傳 { q, ans, errs:[常見錯誤], hint, explain }，errs 是整數 */
  const T = {
    perim: [
      m => { const [a, b] = [R(...sz(m).side), R(...sz(m).side)]; return { q: `長方形的長是 ${a} 公分，寬是 ${b} 公分，周長是幾公分？`, ans: 2 * (a + b), errs: [a * b, a + b, 2 * a + b, 4 * a], hint: '周長是四個邊加起來。長方形有兩個長、兩個寬。', explain: `（${a} + ${b}）× 2 = ${2 * (a + b)} 公分。` }; },
      m => { const s = R(...sz(m).side); return { q: `正方形的邊長是 ${s} 公分，周長是幾公分？`, ans: 4 * s, errs: [s * s, 2 * s, s + 4, 8 * s], hint: '正方形四個邊一樣長。', explain: `${s} × 4 = ${4 * s} 公分。` }; },
      m => { const s = R(...sz(m).side); return { q: `正方形的周長是 ${4 * s} 公分，一邊長是幾公分？`, ans: s, errs: [2 * s, 4 * s - 4, 4 * s, s * s], hint: '周長 ÷ 4 就是一個邊。', explain: `${4 * s} ÷ 4 = ${s} 公分。` }; },
      m => { const a = R(...sz(m).side), b = R(...sz(m).side); return { q: `長方形的周長是 ${2 * (a + b)} 公分，長是 ${a} 公分，寬是幾公分？`, ans: b, errs: [a + b, 2 * (a + b) - a, a + b + a, a * b], hint: '長加寬 = 周長的一半，再減掉長。', explain: `${2 * (a + b)} ÷ 2 = ${a + b}，${a + b} − ${a} = ${b} 公分。` }; },
      m => { const s = R(...sz(m).side); return { q: `菱形的四個邊都是 ${s} 公分，周長是幾公分？`, ans: 4 * s, errs: [2 * s, s * s, s + 4, 6 * s], hint: '菱形的四個邊一樣長。', explain: `${s} × 4 = ${4 * s} 公分。` }; },
      m => { const a = R(...sz(m).side), b = R(...sz(m).side); return { q: `平行四邊形兩個相鄰的邊長是 ${a} 公分和 ${b} 公分，周長是幾公分？`, ans: 2 * (a + b), errs: [a + b, a * b, 2 * a + b, 4 * Math.max(a, b)], hint: '平行四邊形對邊一樣長，有兩組。', explain: `（${a} + ${b}）× 2 = ${2 * (a + b)} 公分。` }; },
      m => { const a = R(...sz(m).side), b = R(...sz(m).side), c = R(Math.abs(a - b) + 1, a + b - 1); return { q: `三角形三個邊分別是 ${a}、${b}、${c} 公分，周長是幾公分？`, ans: a + b + c, errs: [a + b, a * b * c, 2 * (a + b + c), Math.max(a, b, c) * 3], hint: '周長是三個邊加起來。', explain: `${a} + ${b} + ${c} = ${a + b + c} 公分。` }; },
      m => { const a = R(...sz(m).big), b = R(...sz(m).big); return { q: `用繩子圍一個長 ${a} 公尺、寬 ${b} 公尺的長方形花圃，繩子至少要多長（幾公尺）？`, ans: 2 * (a + b), errs: [a * b, a + b, 2 * a + b, 4 * a], hint: '繩子圍一圈，就是周長。', explain: `（${a} + ${b}）× 2 = ${2 * (a + b)} 公尺。` }; }
    ],
    area: [
      m => { const a = R(...sz(m).side), b = R(...sz(m).side); return { q: `長方形的長是 ${a} 公分，寬是 ${b} 公分，面積是幾平方公分？`, ans: a * b, errs: [2 * (a + b), a + b, a * b * 2, a * a], hint: '長方形面積 = 長 × 寬。', explain: `${a} × ${b} = ${a * b} 平方公分。` }; },
      m => { const s = R(...sz(m).side); return { q: `正方形的邊長是 ${s} 公分，面積是幾平方公分？`, ans: s * s, errs: [4 * s, 2 * s, s * s * 2, s + s * 2], hint: '正方形面積 = 邊長 × 邊長。', explain: `${s} × ${s} = ${s * s} 平方公分。` }; },
      m => { const b = R(...sz(m).side) * 2, h = R(...sz(m).side); return { q: `三角形的底是 ${b} 公分，高是 ${h} 公分，面積是幾平方公分？`, ans: b * h / 2, errs: [b * h, b + h, b * h / 4, 2 * (b + h)], hint: '三角形面積 = 底 × 高 ÷ 2。', explain: `${b} × ${h} ÷ 2 = ${b * h / 2} 平方公分。` }; },
      m => { const b = R(...sz(m).side), h = R(...sz(m).side); return { q: `平行四邊形的底是 ${b} 公分，高是 ${h} 公分，面積是幾平方公分？`, ans: b * h, errs: [b * h / 2 | 0 || 1, 2 * (b + h), b + h, b * h * 2], hint: '平行四邊形面積 = 底 × 高。', explain: `${b} × ${h} = ${b * h} 平方公分。` }; },
      m => { const u = R(...sz(m).side), d = R(...sz(m).side), h = R(2, 8) * 2; return { q: `梯形的上底是 ${u} 公分，下底是 ${d} 公分，高是 ${h} 公分，面積是幾平方公分？`, ans: (u + d) * h / 2, errs: [(u + d) * h, u * d * h / 2 | 0 || 1, u + d + h, (u + d) * h / 4 | 0 || 1], hint: '梯形面積 = （上底 + 下底）× 高 ÷ 2。', explain: `（${u} + ${d}）× ${h} ÷ 2 = ${(u + d) * h / 2} 平方公分。` }; },
      m => { const l = R(...sz(m).side), w = R(...sz(m).side); return { q: `長方形的面積是 ${l * w} 平方公分，長是 ${l} 公分，寬是幾公分？`, ans: w, errs: [l * w - l, l * w * l, l + w, l], hint: '面積 ÷ 長 = 寬。', explain: `${l * w} ÷ ${l} = ${w} 公分。` }; },
      m => { const l = R(...sz(m).big), w = R(...sz(m).big); return { q: `一間教室長 ${l} 公尺、寬 ${w} 公尺，地板面積是幾平方公尺？`, ans: l * w, errs: [2 * (l + w), l + w, l * w * 2, l * l], hint: '地板是長方形，面積 = 長 × 寬。', explain: `${l} × ${w} = ${l * w} 平方公尺。` }; }
    ],
    angle: [
      () => { const a = R(30, 80), b = R(30, 80); return { q: `三角形的兩個角是 ${a}° 和 ${b}°，第三個角是幾度？`, ans: 180 - a - b, errs: [a + b, 360 - a - b, 90 - a, 180 - a], hint: '三角形的三個內角加起來是 180°。', explain: `180 − ${a} − ${b} = ${180 - a - b}°。` }; },
      () => { const t = R(10, 80) * 2 % 160 || 40; return { q: `等腰三角形的頂角是 ${t}°，一個底角是幾度？`, ans: (180 - t) / 2, errs: [180 - t, t / 2, 90 - t, (360 - t) / 2], hint: '兩個底角一樣大，三個角加起來 180°。', explain: `（180 − ${t}）÷ 2 = ${(180 - t) / 2}°。` }; },
      () => { const a = R(60, 120), b = R(60, 120), c = R(40, 100); return { q: `四邊形的三個角是 ${a}°、${b}°、${c}°，第四個角是幾度？`, ans: 360 - a - b - c, errs: [180 - a - b - c > 0 ? 180 - a - b - c : a + b + c - 180, a + b + c, 360 - a - b, 180], hint: '四邊形的四個內角加起來是 360°。', explain: `360 − ${a} − ${b} − ${c} = ${360 - a - b - c}°。` }; },
      () => { const a = R(40, 140); return { q: `平行四邊形的一個角是 ${a}°，和它相鄰的角是幾度？`, ans: 180 - a, errs: [a, 360 - a, 90 - Math.min(a, 89), 180 + a], hint: '平行四邊形相鄰的兩個角加起來是 180°。', explain: `180 − ${a} = ${180 - a}°。` }; },
      () => { const a = R(40, 140); return { q: `平行四邊形 ABCD 中，∠A = ${a}°，∠C 是幾度？`, ans: a, errs: [180 - a, 360 - a, 90, 2 * a], hint: '平行四邊形的對角一樣大。', explain: `對角相等，∠C = ∠A = ${a}°。` }; },
      () => { const n = R(5, 12); return { q: `從 ${n} 邊形的一個頂點，可以畫出幾條對角線？`, ans: n - 3, errs: [n - 2, n - 1, n, n - 4], hint: '一個頂點不能連自己和左右兩個相鄰的頂點。', explain: `${n} − 3 = ${n - 3} 條。` }; },
      () => { const n = R(3, 9); return { q: `${n} 邊形的內角和是幾度？`, ans: (n - 2) * 180, errs: [n * 180, (n - 1) * 180, (n - 2) * 90, (n - 3) * 180 || 90], hint: '把多邊形從一個頂點切成三角形，三角形的個數是（邊數 − 2）。', explain: `（${n} − 2）× 180 = ${(n - 2) * 180}°。` }; },
      () => { const h = R(1, 6), g = R(1, 5); return { q: `時鐘的時針從 ${h} 時整走到 ${h + g} 時整，轉了幾度？`, ans: 30 * g, errs: [g * 60, g * 15, 12 * g, 360 / g | 0], hint: '一整圈 360°，一圈有 12 格，每一格是 30°。', explain: `${g} × 30 = ${30 * g}°。` }; },
      () => { const a = R(20, 160); return { q: `兩個角互為補角，其中一個角是 ${a}°，另一個角是幾度？`, ans: 180 - a, errs: [90 - Math.min(a, 80), 360 - a, a, 180 + a], hint: '補角：兩個角加起來是 180°。', explain: `180 − ${a} = ${180 - a}°。` }; },
      () => { const a = R(10, 80); return { q: `兩個角互為餘角，其中一個角是 ${a}°，另一個角是幾度？`, ans: 90 - a, errs: [180 - a, 360 - a, a, 90 + a], hint: '餘角：兩個角加起來是 90°。', explain: `90 − ${a} = ${90 - a}°。` }; }
    ],
    length: [
      m => { const a = R(1, m <= 1 ? 9 : 20), c = R(1, 99); return { q: `${a} 公尺 ${c} 公分是幾公分？`, ans: a * 100 + c, errs: [a + c, a * 10 + c, a * 100, c * 100 + a], hint: '1 公尺 = 100 公分。', explain: `${a} × 100 + ${c} = ${a * 100 + c} 公分。` }; },
      m => { const a = R(1, 9), c = R(1, 99); return { q: `${a * 100 + c} 公分 = □ 公尺 ${c} 公分，□ 是多少？`, ans: a, errs: [a * 10, a * 100, c, a + 1], hint: '100 公分是 1 公尺。', explain: `${a * 100 + c} 公分 = ${a} 公尺 ${c} 公分。` }; },
      () => { const a = R(1, 6), b = R(10, 90), x = R(1, 5), y = R(10, 90); return { q: `一條繩子長 ${a} 公尺 ${b} 公分，再接上 ${x} 公尺 ${y} 公分，一共是幾公分？`, ans: (a + x) * 100 + b + y, errs: [a + x + b + y, (a + x) * 10 + b + y, (a + x) * 100, (a + x) * 100 + b], hint: '先把公尺換成公分，再一起加。', explain: `${a * 100 + b} + ${x * 100 + y} = ${(a + x) * 100 + b + y} 公分。` }; },
      () => { const a = R(2, 9), b = R(10, 90), x = R(10, 190); const tot = a * 100 + b; return { q: `一條緞帶長 ${a} 公尺 ${b} 公分，剪掉 ${x} 公分，還剩幾公分？`, ans: tot - x, errs: [tot + x, a * 10 + b - x, Math.abs(a - x), tot - x - 100], hint: '先把全部換成公分，再減掉剪掉的。', explain: `${tot} − ${x} = ${tot - x} 公分。` }; },
      () => { const k = R(1, 9); return { q: `${k} 公里是幾公尺？`, ans: k * 1000, errs: [k * 100, k * 10000, k + 1000, k * 10], hint: '1 公里 = 1000 公尺。', explain: `${k} × 1000 = ${k * 1000} 公尺。` }; },
      () => { const k = R(1, 9), x = R(100, 900); return { q: `${k} 公里 ${x} 公尺是幾公尺？`, ans: k * 1000 + x, errs: [k * 100 + x, k + x, k * 10000 + x, k * 1000], hint: '1 公里 = 1000 公尺。', explain: `${k} × 1000 + ${x} = ${k * 1000 + x} 公尺。` }; }
    ],
    weight: [
      () => { const k = R(1, 9), g = R(10, 990); return { q: `${k} 公斤 ${g} 公克是幾公克？`, ans: k * 1000 + g, errs: [k * 100 + g, k + g, k * 10000 + g, k * 1000], hint: '1 公斤 = 1000 公克。', explain: `${k} × 1000 + ${g} = ${k * 1000 + g} 公克。` }; },
      () => { const k = R(1, 9), g = R(10, 990); return { q: `${k * 1000 + g} 公克 = □ 公斤 ${g} 公克，□ 是多少？`, ans: k, errs: [k * 10, k * 100, g, k + 1], hint: '1000 公克是 1 公斤。', explain: `${k * 1000 + g} 公克 = ${k} 公斤 ${g} 公克。` }; },
      () => { const k = R(2, 9), g = R(100, 800), x = R(100, 900); const tot = k * 1000 + g; return { q: `一袋米重 ${k} 公斤 ${g} 公克，煮掉 ${x} 公克，還剩幾公克？`, ans: tot - x, errs: [tot + x, k * 100 + g - x, Math.abs(k - x), tot - x - 1000], hint: '先把公斤換成公克再減。', explain: `${tot} − ${x} = ${tot - x} 公克。` }; },
      () => { const g = pick([200, 250, 300, 400, 500]), n = R(3, 9); return { q: `每包糖果重 ${g} 公克，${n} 包一共重幾公克？`, ans: g * n, errs: [g + n, g * n / 10 | 0 || 1, g * n * 10, g * (n - 1)], hint: '每包一樣重，有幾包就乘幾。', explain: `${g} × ${n} = ${g * n} 公克。` }; }
    ],
    capacity: [
      () => { const l = R(1, 9), m = R(10, 990); return { q: `${l} 公升 ${m} 毫升是幾毫升？`, ans: l * 1000 + m, errs: [l * 100 + m, l + m, l * 10000 + m, l * 1000], hint: '1 公升 = 1000 毫升。', explain: `${l} × 1000 + ${m} = ${l * 1000 + m} 毫升。` }; },
      () => { const l = R(2, 9), x = R(100, 900); return { q: `一瓶 ${l} 公升的果汁，喝掉 ${x} 毫升，還剩幾毫升？`, ans: l * 1000 - x, errs: [l * 1000 + x, l * 100 - x > 0 ? l * 100 - x : x - l * 100, l - x > 0 ? l - x : x - l, l * 1000 - x - 1000], hint: '先把公升換成毫升。', explain: `${l * 1000} − ${x} = ${l * 1000 - x} 毫升。` }; },
      () => { const c = pick([200, 250, 500]), n = R(2, 8), tot = c * n, txt = tot % 1000 === 0 ? `${tot / 1000} 公升` : `${tot} 毫升`; return { q: `${txt}的水，每杯倒 ${c} 毫升，可以倒滿幾杯？`, ans: n, errs: [n * 10, n + 1, n > 2 ? n - 1 : n + 3, n * 2], hint: '全部的量 ÷ 每杯的量；單位要一樣。', explain: `總共 ${tot} 毫升，${tot} ÷ ${c} = ${n} 杯。` }; },
      () => { const l = R(1, 5), m = R(100, 900), x = R(100, 900); return { q: `水壺有 ${l} 公升 ${m} 毫升的水，再倒進 ${x} 毫升，共幾毫升？`, ans: l * 1000 + m + x, errs: [l * 100 + m + x, l + m + x, l * 1000 + m, l * 1000 + x], hint: '先換成毫升再加。', explain: `${l * 1000 + m} + ${x} = ${l * 1000 + m + x} 毫升。` }; }
    ],
    time: [
      () => { const h = R(1, 5), m = R(5, 55); return { q: `${h} 小時 ${m} 分是幾分鐘？`, ans: h * 60 + m, errs: [h + m, h * 100 + m, h * 60, h * 10 + m], hint: '1 小時 = 60 分鐘。', explain: `${h} × 60 + ${m} = ${h * 60 + m} 分鐘。` }; },
      () => { const h = R(1, 5), m = R(5, 55); return { q: `${h * 60 + m} 分鐘是 □ 小時 ${m} 分鐘，□ 是多少？`, ans: h, errs: [h * 10, h + 1, m, h * 60], hint: '60 分鐘是 1 小時。', explain: `${h * 60 + m} 分鐘 = ${h} 小時 ${m} 分鐘。` }; },
      () => { const m = R(1, 9), s = R(5, 55); return { q: `${m} 分 ${s} 秒是幾秒？`, ans: m * 60 + s, errs: [m + s, m * 100 + s, m * 60, m * 10 + s], hint: '1 分鐘 = 60 秒。', explain: `${m} × 60 + ${s} = ${m * 60 + s} 秒。` }; },
      () => { const m = R(10, 45), d = R(2, 9); return { q: `每天運動 ${m} 分鐘，${d} 天一共運動幾分鐘？`, ans: m * d, errs: [m + d, m * d * 60, m * (d - 1), m * d / 60 | 0 || 1], hint: '每天一樣多，天數就是幾個。', explain: `${m} × ${d} = ${m * d} 分鐘。` }; },
      () => { const k = R(2, 5), per = R(10, 40), h = Math.floor(k * per / 60), m = k * per % 60; return { q: `一部影片長 ${k * per} 分鐘，平分成 ${k} 段，每段幾分鐘？`, ans: per, errs: [k * per * k, per + k, per * 2, k * per - k], hint: '總長度 ÷ 段數。', explain: `${k * per} ÷ ${k} = ${per} 分鐘。` }; }
    ],
    money: [
      () => { const n = R(2, 6), p = R(10, 60), k = R(2, 6), q2 = R(5, 40); return { q: `買 ${n} 本 ${p} 元的筆記本和 ${k} 枝 ${q2} 元的筆，一共要付幾元？`, ans: n * p + k * q2, errs: [n * p, n + p + k + q2, (n + k) * (p + q2), n * p + q2], hint: '每種東西先算出總價，再加起來。', explain: `${n} × ${p} + ${k} × ${q2} = ${n * p + k * q2} 元。` }; },
      () => { const n = R(2, 6), p = R(8, 45), pay = Math.ceil(n * p / 50) * 50 + (R(0, 1) ? 50 : 0); return { q: `買 ${n} 個 ${p} 元的麵包，付 ${pay} 元，應該找回幾元？`, ans: pay - n * p, errs: [pay + n * p, pay - p, n * p, pay - n - p], hint: '先算麵包的總價，再用付的錢減掉。', explain: `${n} × ${p} = ${n * p} 元，${pay} − ${n * p} = ${pay - n * p} 元。` }; },
      () => { const p = R(5, 9) * 10, s = R(2, 4) * 10; return { q: `一個玩具 ${p * 2} 元，${NAMES[R(0, 5)]}已經存了 ${s} 元，還差幾元？`, ans: p * 2 - s, errs: [p * 2 + s, p - s, s, p * 2 - s - 10], hint: '還差的錢 = 價錢 − 已經有的錢。', explain: `${p * 2} − ${s} = ${p * 2 - s} 元。` }; }
    ],
    volume: [
      m => { const a = R(2, 9), b = R(2, 9), c = R(2, 9); return { q: `長方體的長 ${a} 公分、寬 ${b} 公分、高 ${c} 公分，體積是幾立方公分？`, ans: a * b * c, errs: [a * b + c, a + b + c, 2 * (a * b + b * c + a * c), a * b], hint: '體積 = 長 × 寬 × 高。', explain: `${a} × ${b} × ${c} = ${a * b * c} 立方公分。` }; },
      () => { const s = R(2, 9); return { q: `正方體的邊長是 ${s} 公分，體積是幾立方公分？`, ans: s * s * s, errs: [s * s, 3 * s, 6 * s * s, s * 4], hint: '正方體：邊長 × 邊長 × 邊長。', explain: `${s} × ${s} × ${s} = ${s * s * s} 立方公分。` }; },
      () => { const s = R(2, 9); return { q: `正方體的邊長是 ${s} 公分，表面積是幾平方公分？`, ans: 6 * s * s, errs: [s * s * s, s * s, 4 * s * s, 12 * s], hint: '正方體有 6 個一樣大的正方形面。', explain: `${s} × ${s} × 6 = ${6 * s * s} 平方公分。` }; }
    ]
  };

  /* 原題屬於哪一族？（要很有把握才換，免得把原本要考的觀念換掉） */
  function family(s) {
    if (/[\/．]|\d\.\d|圖|表|平均|比例|％|%|折線|長條|最多|最少|分數|小數/.test(s)) return null;
    if (/周長/.test(s)) return 'perim';
    if (/表面積|體積|立方/.test(s)) return 'volume';
    if (/面積|平方/.test(s)) return 'area';
    if (/頂角|底角|內角|對角線|相鄰的角|對角|補角|餘角|時針|分針|[兩三四五六]個角|第[三四]個角|∠|°/.test(s)) return 'angle';
    if (/公斤.*公克|公克.*公斤|公克/.test(s)) return 'weight';
    if (/公升.*毫升|毫升.*公升|毫升/.test(s)) return 'capacity';
    if (/公里.*公尺|公尺.*公里|公尺.*公分|公分.*公尺|＝□公分|是幾公分/.test(s) && !/周|面積|高|長方|正方|三角|圓/.test(s)) return 'length';
    if (/小時.*分|分.*小時|分.*秒|秒/.test(s) && !/公車|汽車|時速|同時|發車/.test(s)) return 'time';
    if (/[買付找存]/.test(s) && /元/.test(s) && !/[折打]/.test(s)) return 'money';
    return null;
  }
  function make(q, accept) {
    try {
      if (!q || typeof q.q !== 'string' || q._rv || typeof q.ans !== 'number' || !Number.isInteger(q.ans) || q.q.length > 90 || !/\d/.test(q.q) || !/[㐀-鿿]/.test(q.q)) return q;
      if (q.type && !['number', 'choice', 'fill'].includes(q.type)) return q;
      const fam = family(q.q); if (!fam) return q;
      if (Math.random() < 0.3) return q;                                        // 約三成維持原題
      const mx = Math.max(...(q.q.match(/\d+/g) || ['1']).map(Number)), mag = mx < 10 ? 1 : mx < 100 ? 2 : 3;
      // 同一族裡挑「和原題最像」的範本（共用的關鍵詞越多越好），免得把原本要考的圖形或單位換掉
      const KW = ['長方形', '正方形', '三角形', '平行四邊形', '梯形', '菱形', '四邊形', '多邊形', '等腰', '時鐘', '時針', '補角', '餘角', '正方體', '長方體', '公里', '公尺', '公分', '公斤', '公克', '公升', '毫升', '小時', '分鐘', '秒', '買', '付', '找', '存', '對角', '頂角', '底角', '內角', '面積', '周長', '體積', '表面積', '剪', '平分', '每'];
      const have = new Set(KW.filter(k => q.q.includes(k)));
      let t = null, best = -1;
      for (let i = 0; i < 40; i++) { const c = pick(T[fam])(mag); if (!c || !Number.isInteger(c.ans) || c.ans < 0) continue; const sc = KW.filter(k => have.has(k) && c.q.includes(k)).length - KW.filter(k => !have.has(k) && c.q.includes(k) && /形|體|角|時|分|秒|升|斤|克|尺|里/.test(k)).length * 0.3; if (sc > best || (sc === best && Math.random() < .5)) { best = sc; t = c; } }
      if (!t) return q;
      const wr = []; const seen = new Set([t.ans]);
      for (const e of t.errs.concat([t.ans + 1, t.ans - 1, t.ans + 10, t.ans - 10, t.ans * 2, t.ans + 2, t.ans + 5])) { if (Number.isFinite(e) && Number.isInteger(e) && e >= 0 && !seen.has(e)) { seen.add(e); wr.push(e); if (wr.length >= 3) break; } }
      if (wr.length < 3) return q;
      return { type: 'number', q: t.q, ans: t.ans, wrong: wr, hint: t.hint, explain: t.explain, concept: q.concept, src: q.src, _ch: q._ch, _st: q._st };
    } catch (e) { return q; }
  }
  window.CART_VARY_GEO = { make, family, T };
})();
