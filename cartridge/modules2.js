/* =========================================================
 * 遊戲模組（第二批）：從學校現有遊戲整理出的玩法，重新寫成可換教材的模組
 *   H 答題跑酷、I 答題賽車、J 殭屍防線、K 一二三木頭人、
 *   L 蜘蛛絲爬升（是非快判）、M 答題大富翁、N 密室逃脫、O 錦鯉吃蓮花
 * 只借「玩法」，不複製學生作品的程式與素材（學生原檔不動）。
 * ========================================================= */
(function () {
  const MODULES = window.CART_MODULES;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const timeBar = S => S.m.timer ? '<div class="bar time" id="tbar" style="max-width:520px;margin:0 auto 8px"><i style="width:100%"></i><em></em></div>' : '';
  const hint = (S, q) => S.m.hint && q && q.hint ? `<div class="hintline">🐱 小老師提示：${esc(q.hint)}</div>` : '';
  const travel = (S, mul) => Math.max(4, (S.mode === 'teach' ? S.st.t * 2.2 : Math.max(S.qTime() * 1.7, 12)) * (mul || 1));   // 動作類遊戲留足夠時間算數學：挑戰／極限 ×1.7（至少 12 秒）、教學 ×2.2   // 一題可用秒數（跟著修改器的限時）

  /* 小工具：數字鍵盤（沿用第一批的 Pad 寫法） */
  function Pad(S, host, disp, onSubmit, opt) {
    opt = opt || {}; let val = '', q = null;
    const max = opt.max || 9;
    const show = () => { disp.textContent = (val.replace(/-/g, '−') || ' '); };
    const press = k => {
      if (S.locked || S.ended || S.paused) return;
      if (k === 'ok') { if (val !== '' && val !== '-' && (!opt.exact || val.length === opt.exact)) { const v = val; onSubmit(v.replace(/-/g, '−')); } return; }
      if (k === 'del') val = val.slice(0, -1);
      else if (k === '-') { if (!val) val = '-'; }
      else if (k === '…') { if (val && !val.includes('…') && val !== '-') val += '…'; }
      else if (val.replace(/[-…]/g, '').length < max) val += k;
      show();
    };
    function render() {
      const ex = []; if (!opt.digitsOnly && q && q.neg) ex.push(['-', '−']); if (!opt.digitsOnly && q && q.hasRem) ex.push(['…', '餘']);
      host.innerHTML = '<div class="pad">' + '1234567890'.split('').map(k => `<button data-k="${k}">${k}</button>`).join('') +
        ex.map(e => `<button data-k="${e[0]}">${e[1]}</button>`).join('') + '<button data-k="del">⌫</button><button class="go" data-k="ok">確定 ✔</button></div>';
      host.querySelectorAll('button').forEach(b => b.onclick = () => press(b.dataset.k));
    }
    const keyFn = e => {
      if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('del'); else if (e.key === 'Enter') press('ok');
      else if (e.key === '-' && q && q.neg) press('-'); else if ((e.key === '.' || e.key === 'r') && q && q.hasRem) press('…');
    };
    KEY.pad = keyFn;
    return { key: keyFn, clear() { val = ''; show(); }, reset(nq) { const re = !host.firstChild || (q && (!!q.neg !== !!nq.neg || !!q.hasRem !== !!nq.hasRem)); q = nq; val = ''; show(); if (re) render(); } };
  }
  /* 小工具：手機滑動方向 */
  function swipe(el, fn) {
    let x0, y0;
    el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; fn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U')); }, { passive: true });
  }
  /* 小工具：動畫迴圈（暫停、看解說時自動停） */
  function Loop(S, step) {
    let last = 0, raf;
    const f = ts => { if (S.ended) return; const dt = last ? Math.min(0.1, (ts - last) / 1000) : 0; last = ts; if (!S.paused && !S.locked) step(dt); raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }
  const wrongTitle = v => v == null ? '⏰ 時間到了，我們一起看一次' : null;

  /* 第二批的樣式 */
  const css = document.createElement('style');
  css.textContent = `
  .run{position:relative;height:min(54vh,430px);overflow:hidden;background:linear-gradient(#bfe3f2,#e9f6e0 40%,#cfe6b9);touch-action:none}
  .run .lane{position:absolute;top:0;bottom:0;width:2px;background:repeating-linear-gradient(#fff9 0 18px,transparent 18px 36px)}
  .run .runner{position:absolute;bottom:4%;font-size:2.6rem;transform:translateX(-50%);transition:left .15s;z-index:3}
  .run .gate{position:absolute;left:0;right:0;display:flex;justify-content:space-around;z-index:2}
  .run .gate b{width:28%;text-align:center;background:#fffdf8;border:3px solid #e0a100;border-radius:12px;font-size:1.3rem;padding:6px 0;box-shadow:0 3px 0 #b58300}
  .run .rock{position:absolute;font-size:2rem;transform:translateX(-50%);z-index:2}
  .run .qtop{position:absolute;top:8px;left:50%;transform:translateX(-50%);background:#3b3a4aee;color:#fff;border-radius:14px;padding:6px 16px;font-size:clamp(1rem,4.2vw,1.5rem);font-weight:900;z-index:4;white-space:normal;width:max-content;max-width:92%;box-sizing:border-box;text-align:center;line-height:1.3;word-break:break-word}
  .ctrl{display:flex;gap:10px;justify-content:center;margin:10px 0}
  .ctrl button{flex:1;max-width:110px;min-width:0;min-height:56px;border-radius:14px;border:2px solid var(--line);background:#fff;font-size:1.5rem;box-shadow:0 3px 0 #e2d7c4}
  .track{background:#5b5f66;border-radius:14px;padding:8px;position:relative}
  .track .ln{position:relative;height:48px;border-bottom:2px dashed #fff6;}
  .track .ln:last-child{border-bottom:none}
  .track .car{position:absolute;top:4px;font-size:2.2rem;transform:scaleX(-1) translateX(50%);transition:left .3s}
  .track .car.me{filter:drop-shadow(0 0 6px #ffde59)}
  .track .nm{position:absolute;left:6px;top:14px;color:#fff;font-size:.75rem;opacity:.8}
  .track .fin{position:absolute;top:0;bottom:0;right:6%;width:10px;background:repeating-linear-gradient(#fff 0 8px,#222 8px 16px)}
  .zf{position:relative;height:min(46vh,340px);background:linear-gradient(#4a5a3a,#6d7d4f);overflow:hidden}
  .zf .house{position:absolute;left:0;top:0;bottom:0;width:11%;display:grid;place-items:center;font-size:2.6rem;background:#0002}
  .zf .zb{position:absolute;transform:translate(-50%,-50%);text-align:center;transition:none}
  .zf .zb span{font-size:2.2rem;display:block}
  .zf .zb b{background:#000a;color:#fff;border-radius:8px;padding:1px 6px;font-size:.95rem;white-space:nowrap}
  .rlg{display:flex;align-items:center;gap:10px;justify-content:center;margin:8px 0}
  .rlg .doll{font-size:3rem;transition:transform .3s}
  .rlg .light{font-weight:900;font-size:1.2rem;padding:6px 14px;border-radius:99px;color:#fff}
  .steps{position:relative;height:56px;background:linear-gradient(90deg,#f6e7c8,#f0d9a8);border-radius:14px;margin:6px auto;max-width:640px}
  .steps .me{position:absolute;top:4px;font-size:2.2rem;transform:translateX(-50%);transition:left .35s}
  .steps .goal{position:absolute;right:6px;top:8px;font-size:1.8rem}
  .silk{display:flex;gap:16px;justify-content:center;align-items:stretch}
  .silk .rope{position:relative;width:70px;height:min(44vh,330px);background:linear-gradient(90deg,transparent 33px,#eee 33px,#eee 37px,transparent 37px),linear-gradient(#ffe6f0,#fff 30%,#f4d2d2 85%,#b33 100%);border-radius:14px;border:2px solid var(--line)}
  .silk .rope .who{position:absolute;left:50%;transform:translate(-50%,50%);font-size:2.2rem;transition:bottom .4s}
  .silk .rope .top{position:absolute;top:2px;left:50%;transform:translateX(-50%);font-size:1.6rem}
  .tf{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:460px;margin:12px auto}
  .tf button{min-height:80px;border-radius:18px;border:3px solid var(--line);background:#fff;font-size:2rem;font-weight:900;box-shadow:0 4px 0 #e2d7c4}
  .board{display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(5,1fr);gap:4px;width:100%;max-width:420px;aspect-ratio:1;margin:8px auto}
  .board .sq{border-radius:10px;border:2px solid var(--line);background:#fff;display:grid;place-items:center;font-size:1.1rem;position:relative}
  .board .sq.t-s{background:#fff1c9}.board .sq.t-c{background:#e7f3ff}.board .sq.t-x{background:#f6e6ff}
  .board .sq .tok{position:absolute;font-size:1.6rem;bottom:-4px;right:-2px}
  .board .mid{grid-column:2/5;grid-row:2/5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:#fffdf8;border-radius:14px;border:2px dashed var(--line);text-align:center;padding:6px}
  .dice{font-size:2.6rem}
  .room{max-width:640px;margin:8px auto;background:linear-gradient(#4b3b33,#2f2622);border-radius:18px;padding:14px;color:#f3e6cf}
  .room .notes{display:grid;gap:8px}
  .room .note{background:#f6ecd2;color:#3b2f25;border-radius:8px;padding:8px 12px;font-size:1.3rem;font-weight:800;transform:rotate(-.6deg);box-shadow:0 3px 0 #0004}
  .room .note.ok{background:#d8f0dc}
  .lock{display:flex;gap:8px;justify-content:center;margin:12px 0}
  .lock i{width:56px;height:68px;border-radius:12px;background:#222;color:#ffde59;font-style:normal;font-size:2.2rem;font-weight:900;display:grid;place-items:center;border:3px solid #8a7b5a}
  .lock i.ok{color:#5be08a;border-color:#5be08a}
  .locks{font-size:2rem;text-align:center;letter-spacing:8px}
  .pond{display:grid;gap:2px;width:100%;max-width:420px;aspect-ratio:1;margin:6px auto;background:#5fa8c7;border-radius:16px;padding:4px;touch-action:none}
  .pond div{border-radius:6px;display:grid;place-items:center;font-size:.9rem;font-weight:900;color:#3b3a4a;position:relative}
  .pond .k{background:#ff9a4a}.pond .kh{background:#ff7a1a;font-size:1.3rem}
  .pond .lo{background:#ffd3e6;border:2px solid #e48ab0;font-size:1rem}
  `;
  document.head.appendChild(css);

  /* =========================================================
   * H 答題跑酷：三條跑道，衝進寫著正確答案的看板；閃開石頭
   * 來源玩法：乘法極速跑酷、湯姆貓國文跑酷、回家的誘惑酷跑大冒險
   * ========================================================= */
  MODULES.push({
    id: 'H', code: 'H', name: '答題跑酷', emoji: '🏃', src: '乘法極速跑酷、湯姆貓跑酷、酷跑大冒險',
    desc: '左右換跑道，衝進寫著正確答案的看板！路上有石頭要閃開。',
    fits: ['反應型', '手眼協調', '學生最愛'],
    start(S, root) {
      const C = CFG.runner, X = [100 / 6, 50, 500 / 6];
      let lane = 1, gates = 0, gate = null, rocks = [], sinceRock = 0, wait = 0.8;
      S.hudExtra = () => `<span class="pill">🚩 看板 ${gates} / ${C.gates}</span>`;
      root.innerHTML = `<div class="run" id="run"><div class="lane" style="left:33.3%"></div><div class="lane" style="left:66.6%"></div><div class="qtop" id="qt">準備起跑…</div><div class="runner" id="me">🏃</div></div>
        <div id="hint"></div><div class="ctrl"><button id="bl">◀</button><button id="br">▶</button></div>`;
      const run = root.querySelector('#run'), me = root.querySelector('#me');
      const place = () => { me.style.left = X[lane] + '%'; }; place();
      const move = d => { if (S.locked || S.paused) return; lane = Math.max(0, Math.min(2, lane + d)); place(); };
      root.querySelector('#bl').onclick = () => move(-1); root.querySelector('#br').onclick = () => move(1);
      KEY.pad = e => { if (e.key === 'ArrowLeft' || e.key === 'a') move(-1); if (e.key === 'ArrowRight' || e.key === 'd') move(1); };
      swipe(run, d => d === 'L' ? move(-1) : d === 'R' ? move(1) : 0);
      const speed = () => 80 / travel(S, C.timeMul);       // 看板從出現到撞上的秒數＝每題限時 × timeMul
      function newGate() {
        const q = S.gen(), opts = shuffle([q.ans, q.wrong[0], q.wrong[1]]);
        const el = document.createElement('div'); el.className = 'gate';
        el.innerHTML = opts.map(o => `<b>${esc(FMT(o))}</b>`).join(''); run.appendChild(el);
        gate = { q, opts, y: -8, age: 0, el };
        root.querySelector('#qt').textContent = window.CART_KIT.ask(q); root.querySelector('#hint').innerHTML = hint(S, q);
      }
      function hitGate() {
        const g = gate; gate = null; g.el.remove(); gates++;
        const v = g.opts[lane], ok = S.same(v, g.q.ans);
        S.record(g.q, ok, v, Math.round(g.age * 10) / 10);
        root.querySelector('#qt').textContent = ok ? '✨ 答對！' : '…';
        const next = () => { if (gates >= C.gates) return S.finish(S.hp > 0); wait = 0.6; };
        if (ok) { S.pop(run, '⭐ +1', '#e0a100', X[lane] + '%', '70%'); S.hud(); S.afterAnswer(true, next); }
        else { S.hurt(); S.hud(); S.explain(g.q, v, () => S.hp <= 0 ? S.finish(false) : S.afterAnswer(false, next)); }
      }
      S.cleanup = Loop(S, dt => {
        const v = speed();
        if (!gate && gates < C.gates) { wait -= dt; if (wait <= 0) newGate(); }
        if (gate) { gate.y += v * dt; gate.age += dt; gate.el.style.top = gate.y + '%'; if (gate.y >= 80) return hitGate(); }
        sinceRock += dt;
        if (gate && gate.y > 10 && gate.y < 45 && sinceRock > C.rockGap) {
          sinceRock = 0; const r = { lane: R(0, 2), y: -6, el: document.createElement('div') };
          r.el.className = 'rock'; r.el.textContent = '🪨'; r.el.style.left = X[r.lane] + '%'; run.appendChild(r.el); rocks.push(r);
        }
        rocks.forEach(r => { r.y += v * dt; r.el.style.top = r.y + '%'; });
        rocks = rocks.filter(r => {
          if (!r.hit && r.y > 80 && r.y < 92 && r.lane === lane) { r.hit = 1; S.hp = Math.max(0, S.hp - C.rockDmg); S.hud(); S.pop(run, '−' + C.rockDmg, '#c0504d', X[lane] + '%', '75%'); me.classList.remove('shake'); void me.offsetWidth; me.classList.add('shake'); if (S.hp <= 0) S.finish(false); }
          if (r.y > 105) { r.el.remove(); return false; } return true;
        });
      });
    }
  });







  /* =========================================================
   * O 錦鯉吃蓮花：控制錦鯉游向寫著正確答案的蓮花
   * 來源玩法：錦鯉吃蓮花
   * ========================================================= */
  MODULES.push({
    id: 'O', code: 'O', name: '錦鯉吃蓮花', emoji: '🐟', src: '錦鯉吃蓮花',
    desc: '用方向鍵（手機用滑的）控制錦鯉，去吃寫著正確答案的蓮花，吃錯會被扣血。吃滿 10 朵就過關！',
    fits: ['反應型', '手眼協調', '貪吃蛇玩法'],
    start(S, root) {
      const C = CFG.koi, W = C.size; let body = [[Math.floor(W / 2), Math.floor(W / 2)]], dir = [0, 1], want = [0, 1], lotus = [], q, acc = 0, eaten = 0;
      S.hudExtra = () => `<span class="pill">🪷 ${eaten} / ${C.goal}</span>`;
      root.innerHTML = `<div class="qbox">${timeBar(S)}<div class="qtext" id="qt" style="font-size:1.8rem"></div><div id="hint"></div>
        <div class="pond" id="pd" style="grid-template-columns:repeat(${W},1fr)"></div>
        <div class="ctrl"><button data-d="L">◀</button><button data-d="U">▲</button><button data-d="D">▼</button><button data-d="R">▶</button></div></div>`;
      const pd = root.querySelector('#pd');
      const D = { L: [0, -1], R: [0, 1], U: [-1, 0], D: [1, 0] };
      const turn = k => { const d = D[k]; if (d && !(d[0] === -dir[0] && d[1] === -dir[1])) want = d; };
      root.querySelectorAll('.ctrl button').forEach(b => b.onclick = () => turn(b.dataset.d));
      swipe(pd, turn);
      KEY.pad = e => { const m = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D', a: 'L', d: 'R', w: 'U', s: 'D' }[e.key]; if (m) { e.preventDefault(); turn(m); } };
      const free = () => { for (;;) { const c = [R(0, W - 1), R(0, W - 1)]; if (!body.some(b => b[0] === c[0] && b[1] === c[1]) && !lotus.some(l => l.r === c[0] && l.c === c[1]) && Math.abs(c[0] - body[0][0]) + Math.abs(c[1] - body[0][1]) > 2) return c; } };
      function next() {
        if (S.ended) return;
        q = S.gen(); lotus = [];
        shuffle([q.ans, q.wrong[0], q.wrong[1]]).forEach(v => { const [r, c] = free(); lotus.push({ r, c, v }); });
        root.querySelector('#qt').textContent = window.CART_KIT.ask(q); root.querySelector('#hint').innerHTML = hint(S, q);
        draw(); S.startQ(() => eat(null), '#tbar');
      }
      function draw() {
        const cells = []; for (let r = 0; r < W; r++) for (let c = 0; c < W; c++) cells.push('');
        lotus.forEach(l => cells[l.r * W + l.c] = `<div class="lo">${esc(FMT(l.v))}</div>`);
        body.forEach((b, i) => cells[b[0] * W + b[1]] = `<div class="${i ? 'k' : 'kh'}">${i ? '' : '🐟'}</div>`);
        pd.innerHTML = cells.map(x => x || '<div></div>').join('');
      }
      function eat(v) {
        const secs = S.secs(); S.stopQ(); const ok = v != null && S.same(v, q.ans); S.record(q, ok, v, secs);
        if (ok) { eaten++; if (body.length < C.maxLen) body.push(body[body.length - 1].slice()); S.hud(); if (eaten >= C.goal) return S.finish(true); S.afterAnswer(true, next); }
        else { S.hurt(); S.hud(); lotus = []; draw(); S.explain(q, v, () => S.hp <= 0 ? S.finish(false) : S.afterAnswer(false, next), wrongTitle(v)); }
      }
      const tick = () => S.mode === 'teach' ? C.tickTeach : C.tick * S.m.timeMul;
      S.cleanup = Loop(S, dt => {
        if (!lotus.length) return;
        acc += dt; if (acc < tick()) return; acc = 0; dir = want;
        const h = [(body[0][0] + dir[0] + W) % W, (body[0][1] + dir[1] + W) % W];
        body.unshift(h); body.pop();
        const l = lotus.find(x => x.r === h[0] && x.c === h[1]);
        draw(); if (l) eat(l.v);
      });
      next();
    }
  });
})();
