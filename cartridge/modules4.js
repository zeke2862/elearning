/* =========================================================
 * 遊戲模組（第四批）
 *   S 答案迷宮（來源：貓抓老鼠大迷宮、各款「迷宮」關卡）
 *   （T 修仙突破、U 恢復真身、D 養成對戰的改版在 modules7.js）
 * ========================================================= */
(function () {
  const MODULES = window.CART_MODULES;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const timeBar = S => S.m.timer ? '<div class="bar time" id="tbar" style="max-width:520px;margin:0 auto 8px"><i style="width:100%"></i><em></em></div>' : '';
  const hint = (S, q) => S.m.hint && q && q.hint ? `<div class="hintline">🐱 小老師提示：${esc(q.hint)}</div>` : '';
  const wrongTitle = v => v == null ? '⏰ 時間到了，我們一起看一次' : null;

  const css = document.createElement('style');
  css.textContent = `
  .mz2{display:grid;gap:0;width:100%;max-width:520px;margin:6px auto;border-radius:12px;overflow:hidden;border:3px solid #5b4a3a;touch-action:none}
  .mz2 div{aspect-ratio:1;display:grid;place-items:center;font-size:clamp(.55rem,2.6vw,1.05rem);font-weight:900;line-height:1}
  .mz2 .w{background:#5b4a3a}.mz2 .f{background:#f4ead2}.mz2 .p{background:#fff3b0}
  .mz2 .lb{background:#ffe08a;color:#3b3a4a;border-radius:6px;box-shadow:inset 0 0 0 2px #e0a100;white-space:nowrap;overflow:visible;z-index:2}
  `;
  document.head.appendChild(css);

  /* =========================================================
   * S 答案迷宮：每到一個岔路口就出一題，只有寫著正確答案的那條路走得通
   * ========================================================= */
  MODULES.push({
    id: 'S', code: 'S', name: '答案迷宮', emoji: '🌀', src: '貓抓老鼠大迷宮、聖甲蟲迷宮／通分迷宮等迷宮關卡',
    desc: '走到岔路口就會出一題，每條路口寫著一個答案，只有走進「正確答案」那條路才過得去。走到 🏁 就逃出迷宮！',
    fits: ['探索型', '每一步都要判斷', '低年級也會玩'],
    start(S, root) {
      const C = CFG.maze, W = C.size, H = C.size, GW = 2 * W + 1;
      // 隨機 Prim 迷宮（岔路多），重抽到岔路數剛好
      let open, path, forks;
      for (let t = 0; t < 300; t++) {
        open = Array.from({ length: W * H }, () => []); const inM = new Set([0]); const fr = [];
        const add = c => { const r = Math.floor(c / W), k = c % W; [[r - 1, k], [r + 1, k], [r, k - 1], [r, k + 1]].forEach(([a, b]) => { if (a >= 0 && b >= 0 && a < H && b < W && !inM.has(a * W + b)) fr.push([c, a * W + b]); }); };
        add(0);
        while (fr.length) { const [c, n] = fr.splice(R(0, fr.length - 1), 1)[0]; if (inM.has(n)) continue; inM.add(n); open[c].push(n); open[n].push(c); add(n); }
        const prev = { 0: -1 }, qq = [0]; while (qq.length) { const c = qq.shift(); for (const n of open[c]) if (prev[n] === undefined) { prev[n] = c; qq.push(n); } }
        path = []; for (let c = W * H - 1; c !== -1; c = prev[c]) path.unshift(c);
        forks = new Set(path.slice(0, -1).filter((c, i) => open[c].filter(n => n !== path[i - 1]).length >= 2));
        if (forks.size >= C.minQ && forks.size <= C.maxQ) break;
      }
      let me = 0, labels = null, q = null, done = 0, prevCell = -1; const passed = new Set();
      S.hudExtra = () => `<span class="pill">🌀 岔路 ${done} / ${forks.size}</span>`;
      root.innerHTML = `<div class="qbox">${timeBar(S)}<div class="qtext" id="qt" style="font-size:1.6rem">往前走，找到出口 🏁</div><div id="hint"></div>
        <div class="mz2" id="mz" style="grid-template-columns:repeat(${GW},1fr)"></div>
        <div class="ctrl"><button data-d="L">◀</button><button data-d="U">▲</button><button data-d="D">▼</button><button data-d="R">▶</button></div></div>`;
      const mz = root.querySelector('#mz');
      const g = c => [2 * Math.floor(c / W) + 1, 2 * (c % W) + 1];
      function draw() {
        const t = Array(GW * GW).fill('w');
        for (let c = 0; c < W * H; c++) { const [r, k] = g(c); t[r * GW + k] = 'f'; open[c].forEach(n => { const [r2, k2] = g(n); t[((r + r2) / 2) * GW + (k + k2) / 2] = 'f'; }); }
        const txt = {};
        const [er, ek] = g(W * H - 1); txt[er * GW + ek] = '🏁';
        if (labels) Object.entries(labels).forEach(([n, v]) => { const [r, k] = g(+n), [r0, k0] = g(me); txt[((r + r0) / 2) * GW + (k + k0) / 2] = ['lb', esc(FMT(v))]; });
        const [mr, mk] = g(me); txt[mr * GW + mk] = '🧑';
        mz.innerHTML = t.map((cl, i) => { const x = txt[i]; return Array.isArray(x) ? `<div class="lb">${x[1]}</div>` : `<div class="${cl}">${x || ''}</div>`; }).join('');
      }
      function arrive() {
        draw();
        if (me === W * H - 1) return S.finish(S.hp > 0);
        if (forks.has(me) && !passed.has(me)) ask();
      }
      function ask() {
        if (S.ended) return;
        q = S.gen(); const i = path.indexOf(me), nxt = path[i + 1];
        const others = open[me].filter(n => n !== nxt && n !== path[i - 1]);
        labels = { [nxt]: q.ans }; others.forEach((n, k) => labels[n] = q.wrong[k]);
        root.querySelector('#qt').textContent = '🚦 ' + window.CART_KIT.ask(q); root.querySelector('#hint').innerHTML = hint(S, q);
        draw(); S.startQ(() => choose(null), '#tbar');
      }
      function choose(n) {
        const secs = S.secs(); S.stopQ();
        const v = n == null ? null : labels[n], ok = v != null && S.same(v, q.ans);
        S.record(q, ok, v, secs);
        if (ok) { labels = null; done++; passed.add(me); S.hud(); root.querySelector('#qt').textContent = '✨ 答對！繼續往前走'; prevCell = me; me = n; S.afterAnswer(true, arrive); }
        else { S.hurt(); S.hud(); labels = null; draw(); S.explain(q, v, () => S.hp <= 0 ? S.finish(false) : S.afterAnswer(false, ask), v == null ? wrongTitle(v) : '🧱 這條路是死路！'); }
      }
      const D = { L: [0, -1], R: [0, 1], U: [-1, 0], D: [1, 0] };
      function move(k) {
        if (S.locked || S.paused || S.ended) return;
        const d = D[k], r = Math.floor(me / W) + d[0], c = me % W + d[1]; if (!d || r < 0 || c < 0 || r >= H || c >= W) return;
        const n = r * W + c; if (!open[me].includes(n)) return;
        if (labels) { if (n in labels) choose(n); return; }        // 岔路口：只能走進寫著答案的路
        prevCell = me; me = n; arrive();
      }
      root.querySelectorAll('.ctrl button').forEach(b => b.onclick = () => move(b.dataset.d));
      KEY.pad = e => { const m = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D', a: 'L', d: 'R', w: 'U', s: 'D' }[e.key]; if (m) { e.preventDefault(); move(m); } };
      let sx, sy; mz.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      mz.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null; if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return; move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U')); }, { passive: true });
      arrive();
    }
  });



})();
