/* =========================================================
 * 遊戲模組（改版第一批）：讓每種玩法「答題就在遊戲動作裡」，不是上面換圖、下面按鍵盤
 *   B 泡泡封印（點飄動的答案泡泡）
 *   C 機關拼圖（把寫著答案的拼圖塊拖進拼圖板）
 *   G 太空射擊（開太空船左右移動、對準正確答案的怪物開炮；怪物整隊持續往下壓）
 *   J 殭屍防線（答錯不停下來，殭屍暴衝更近）
 * 也提供共用工具 CART_KIT 給 modules6.js、modules7.js 用。
 * 會用同樣的 id 取代舊版模組（舊版程式已移除）。
 * ========================================================= */
(function () {
  const MODULES = window.CART_MODULES;
  const K = window.CART_KIT = {};
  K.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  K.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  K.R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  K.lb = v => K.esc(FMT(v));
  K.opts = q => K.shuffle([q.ans].concat(q.wrong));
  K.put = m => { const i = MODULES.findIndex(x => x.id === m.id); if (i >= 0) MODULES[i] = m; else MODULES.push(m); };
  K.hint = (S, q) => S.m.hint && q && q.hint ? `<div class="hintline">🐱 小老師提示：${K.esc(q.hint)}</div>` : '';
  K.timeBar = S => S.m.timer ? '<div class="bar time" id="tbar" style="max-width:520px;margin:0 auto 8px"><i style="width:100%"></i><em></em></div>' : '';
  K.travel = (S, mul) => Math.max(4, (S.mode === 'teach' ? S.st.t * 1.5 : S.qTime()) * (mul || 1));   // 一題可用秒數（跟著修改器）
  K.wrongTitle = v => v == null ? '⏰ 時間到了，我們一起看一次' : null;
  /* 動畫迴圈：休息、看解說時自動停 */
  K.Loop = (S, step) => {
    let last = 0, raf;
    const f = ts => { if (S.ended) return; const dt = last ? Math.min(0.1, (ts - last) / 1000) : 0; last = ts; if (!S.paused && !S.locked) step(dt); raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf);
  };
  K.swipe = (el, fn) => {
    let x0, y0;
    el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; fn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U')); }, { passive: true });
  };
  /* 按住不放的按鈕（手機） */
  K.hold = (el, on) => {
    el.addEventListener('pointerdown', e => { e.preventDefault(); on(true); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => el.addEventListener(t, () => on(false)));
  };
  /* 不停下遊戲的答錯解說（即時遊戲用；鐵律 5：答錯一定給解說，結算也有錯題日誌） */
  K.soft = host => (q, given, title) => {
    host.innerHTML = `<div class="soft"><b>${title || '✘ 答錯了'}</b>　${K.esc(q.q)} = <b style="color:var(--ok)">${K.lb(q.ans)}</b>${given != null ? `（你答 ${K.lb(given)}）` : ''}<br><small>🐱 ${K.esc(q.explain)}</small></div>`;
    clearTimeout(host._t); host._t = setTimeout(() => { host.innerHTML = ''; }, 8000);
  };
  /* 數字鍵盤 */
  K.Pad = (S, host, disp, onSubmit) => {
    let val = '', q = null;
    const show = () => { disp.textContent = val.replace(/-/g, '−') || ' '; };
    const press = k => {
      if (S.locked || S.ended || S.paused) return;
      if (k === 'ok') { if (val && val !== '-') onSubmit(val.replace(/-/g, '−')); return; }
      if (k === 'del') val = val.slice(0, -1); else if (k === '-') { if (!val) val = '-'; } else if (k === '…') { if (val && !val.includes('…') && val !== '-') val += '…'; } else if (val.replace(/[-…]/g, '').length < 9) val += k;
      show();
    };
    const render = () => {
      const ex = []; if (q && q.neg) ex.push(['-', '−']); if (q && q.hasRem) ex.push(['…', '餘']);
      host.innerHTML = '<div class="pad">' + '1234567890'.split('').map(k => `<button data-k="${k}">${k}</button>`).join('') + ex.map(e => `<button data-k="${e[0]}">${e[1]}</button>`).join('') + '<button data-k="del">⌫</button><button class="go" data-k="ok">確定 ✔</button></div>';
      host.querySelectorAll('button').forEach(b => b.onclick = () => press(b.dataset.k));
    };
    const key = e => { if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('del'); else if (e.key === 'Enter') press('ok'); else if (e.key === '-' && q && q.neg) press('-'); else if ((e.key === '.' || e.key === 'r') && q && q.hasRem) press('…'); };
    KEY.pad = key;
    return { key, clear() { val = ''; show(); }, reset(nq) { const re = !host.firstChild || !q || !!q.neg !== !!nq.neg || !!q.hasRem !== !!nq.hasRem; q = nq; val = ''; show(); if (re) render(); KEY.pad = key; } };
  };
  K.boom = (host, x, y, t) => { const b = document.createElement('div'); b.className = 'boom'; b.textContent = t || '💥'; b.style.left = x + '%'; b.style.top = y + '%'; host.appendChild(b); setTimeout(() => b.remove(), 600); };
  const { shuffle, esc, R, lb, put, hint, travel } = K;

  const css = document.createElement('style');
  css.textContent = `
  .soft{max-width:620px;margin:6px auto;background:#fff1ef;border:2px solid #e8a49b;border-radius:12px;padding:6px 12px;font-size:.95rem;line-height:1.5;text-align:left}
  .qtop{position:absolute;top:8px;left:50%;transform:translateX(-50%);background:#3b3a4aee;color:#fff;border-radius:14px;padding:6px 16px;font-size:1.4rem;font-weight:900;z-index:6;white-space:nowrap;pointer-events:none}
  .bub{position:relative;height:min(56vh,440px);background-size:cover;background-position:center;overflow:hidden;touch-action:none}
  .bub .bmon{position:absolute;left:50%;top:16%;transform:translateX(-50%);height:42%;opacity:.9;transition:transform .2s}
  .bubble{position:absolute;width:86px;height:86px;margin:-43px 0 0 -43px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:1.35rem;color:#2b2a3a;cursor:pointer;z-index:4;
    background:radial-gradient(circle at 30% 28%,#fff 0 12%,#e6f6ffcc 30%,#9fd6f0aa 70%,#5fb3dccc);border:2px solid #fff;box-shadow:0 4px 14px #0003;user-select:none}
  .bubble small{position:absolute;top:6px;font-size:.7rem;color:#557}
  .bubble.popb{animation:popb .35s forwards}.bubble.fade{transition:opacity .4s;opacity:0}.bubble.glow{box-shadow:0 0 0 5px #5be08a,0 0 20px #5be08a}
  @keyframes popb{to{transform:scale(1.6);opacity:0}}
  .pz2{display:flex;flex-direction:column;align-items:center;gap:10px}
  .pzb{display:grid;gap:3px;width:min(330px,82vw);aspect-ratio:1;border-radius:14px;border:3px dashed #c9bda6;padding:3px;background:#efe6d6 center/contain no-repeat}
  .pzb .slot{border-radius:6px;background:#00000010}
  .pzb .slot.on{background-repeat:no-repeat;animation:snap .3s}
  .pzb.hot{border-color:var(--ok);background-color:#e1f3e7}
  @keyframes snap{from{transform:scale(1.2)}to{transform:none}}
  .tray{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .pc{position:relative;width:78px;height:78px;border-radius:10px;border:3px solid #fff;box-shadow:0 4px 10px #0003;background-repeat:no-repeat;cursor:grab;touch-action:none;user-select:none}
  .pc b{position:absolute;left:50%;bottom:-12px;transform:translateX(-50%);background:#3b3a4a;color:#fff;border-radius:10px;padding:2px 8px;font-size:1.05rem;white-space:nowrap}
  .pc i{position:absolute;top:-8px;left:-8px;background:#fff;border-radius:50%;width:22px;height:22px;font-size:.75rem;font-style:normal;display:grid;place-items:center;border:1px solid #ccc}
  .pc.sel{outline:4px solid var(--a)}.pc.bad{animation:shake .35s}
  .pc.drag{position:fixed;z-index:50;pointer-events:none;transform:scale(1.1)}
  .pc.decoy{filter:grayscale(1) brightness(.8)}
  .field .ship2{position:absolute;bottom:3%;font-size:2.6rem;transform:translateX(-50%) rotate(-45deg);z-index:4}
  .field .blt{position:absolute;width:6px;height:18px;margin-left:-3px;border-radius:3px;background:linear-gradient(#fff,#ffde59);box-shadow:0 0 8px #ffde59;z-index:3}
  .field .enemy{cursor:pointer;z-index:2}
  .field .enemy b{font-size:1.05rem;padding:2px 8px}
  .field .enemy.flip b{animation:snap .3s}
  .field .enemy.rush img{filter:drop-shadow(0 0 8px #ff4a4a)}
  .field .danger{position:absolute;left:0;right:0;top:80%;border-top:2px dashed #ff6b6b88}
  .zf .zb.rage span{filter:drop-shadow(0 0 6px red);animation:shake .3s infinite}
  .zf .tracer{position:absolute;height:3px;background:#ffde59;box-shadow:0 0 6px #ffde59;transform-origin:left center;z-index:3;transition:opacity .2s}
  .zf .gun{position:absolute;right:-6px;bottom:30%;font-size:1.4rem;transform:scaleX(-1)}
  `;
  document.head.appendChild(css);

  /* =========================================================
   * B 泡泡封印：四個答案泡泡往上飄，飄走前點破正確的那一顆
   * ========================================================= */
  put({
    id: 'B', code: 'B', name: '泡泡封印', emoji: '🫧', src: '數靈召喚師 JB2、國文勇者學院（四選一）',
    desc: '四個答案泡泡從下面飄上來，只有一顆是對的（其他都是常犯的錯）。在它飄走前點破它，點亮 10 道封印！',
    fits: ['概念型', '容易混淆', '點移動目標'],
    start(S, root) {
      const C = CFG.seal, N = C.questions; let i = 0, elim = C.eliminate, q = null, bubs = [], res = [], age = 0, tt = 0;
      S.hudExtra = () => `<div class="hpbox"><img src="${S.st.img}" alt=""><div class="bar mon"><i style="width:${(N - S.correct) / N * 100}%"></i><em>封印 ${S.correct} / ${N}</em></div></div>`;
      root.innerHTML = `<div class="bub" id="bf" style="background-image:url('${S.st.bg}')"><img class="bmon" id="mon" src="${S.st.img}" alt=""><div class="qtop" id="qt"></div></div>
        <div class="seals" id="seals"></div><div id="hint"></div>
        <div class="row" style="justify-content:center;margin-top:6px"><button class="btn ghost" id="elim">✂️ 刪去法（剩 <span>${elim}</span>）</button></div><small class="sub" style="display:block;text-align:center">鍵盤：按 1～4 點破泡泡</small>`;
      const bf = root.querySelector('#bf'), mon = root.querySelector('#mon');
      const seals = () => root.querySelector('#seals').innerHTML = Array.from({ length: N }, (_, k) => `<i class="${res[k] === true ? 'ok' : res[k] === false ? 'no' : ''} ${k === i ? 'cur' : ''}">${res[k] === true ? '✦' : res[k] === false ? '✕' : k + 1}</i>`).join('');
      const rise = () => 120 / travel(S);
      function next() {
        if (S.ended) return; if (i >= N) return S.finish(S.hp > 0);
        bubs.forEach(b => b.el.remove()); bubs = [];
        q = S.gen(); age = 0; seals();
        root.querySelector('#qt').textContent = q.q + ' = ?'; root.querySelector('#hint').innerHTML = hint(S, q);
        K.opts(q).forEach((v, k) => {
          const el = document.createElement('div'); el.className = 'bubble'; el.innerHTML = `<small>${k + 1}</small>${lb(v)}`;
          const b = { v, k, x: 14 + k * 24, y: 108 + R(0, 14), sp: rise() * (0.85 + Math.random() * 0.3), ph: Math.random() * 6, el };
          el.addEventListener('pointerdown', e => { e.preventDefault(); pop(b); });
          bf.appendChild(el); bubs.push(b);
        });
      }
      function pop(b) {
        if (S.locked || S.paused || S.ended || !q || b.gone) return;
        const cq = q, ok = S.same(b.v, cq.ans); q = null; S.record(cq, ok, b.v, Math.round(age * 10) / 10); res[i] = ok; i++;
        b.el.classList.add('popb'); seals();
        if (ok) {
          bubs.forEach(o => o !== b && o.el.classList.add('fade'));
          mon.classList.remove('shake'); void mon.offsetWidth; mon.classList.add('shake');
          S.pop(bf, '✦ 封印 +1', '#e0a100', '40%', '30%'); S.hud(); S.afterAnswer(true, () => setTimeout(next, 450));
        } else {
          bubs.forEach(o => { if (S.same(o.v, cq.ans)) o.el.classList.add('glow'); });
          const hd = S.hurt(); S.pop(bf, '−' + hd, '#c0504d', '10%', '70%'); S.hud();
          setTimeout(() => S.explain(cq, b.v, () => S.hp <= 0 ? S.finish(false) : S.afterAnswer(false, next)), 500);
        }
      }
      function escape() {
        const cq = q; q = null; S.record(cq, false, null, Math.round(age * 10) / 10); res[i] = false; i++; seals();
        const hd = S.hurt(); S.hud(); S.pop(bf, '−' + hd, '#c0504d', '10%', '70%');
        S.explain(cq, null, () => S.hp <= 0 ? S.finish(false) : S.afterAnswer(false, next), '🫧 正確的泡泡飄走了！');
      }
      root.querySelector('#elim').onclick = () => {
        if (!q || elim <= 0 || S.locked) return; elim--; root.querySelector('#elim span').textContent = elim;
        bubs.filter(b => !S.same(b.v, q.ans) && !b.gone).slice(0, 2).forEach(b => { b.gone = 1; b.el.classList.add('fade'); });
      };
      KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= 4) { const b = bubs.find(x => x.k === n - 1); if (b) pop(b); } };
      S.cleanup = K.Loop(S, dt => {
        tt += dt; if (!q) return; age += dt;
        for (const b of bubs) {
          b.y -= b.sp * dt;
          if (!S.m.timer) b.y = Math.max(b.y, 34 + b.k * 7 + Math.sin(tt + b.ph) * 4);    // 教學模式：泡泡停在中間慢慢晃，不會飄走
          b.el.style.top = b.y + '%'; b.el.style.left = (b.x + Math.sin(tt * 1.5 + b.ph) * 3) + '%';
        }
        const right = bubs.find(b => S.same(b.v, q.ans));
        if (right && right.y < -10) escape();
      });
      next();
    }
  });

  /* =========================================================
   * C 機關拼圖：把寫著正確答案的拼圖塊拖進拼圖板，拼完看見魔王
   * ========================================================= */
  put({
    id: 'C', code: 'C', name: '機關拼圖', emoji: '🧩', src: '減法勇者（金字塔機關）',
    desc: '下面有好幾塊拼圖，每塊寫著一個答案。把「正確答案」那塊拖進拼圖板（也可以先點拼圖再點板子），拼完 9 塊就破解機關！沒有血量。',
    fits: ['動手拖拉', '低年級友善', '沒有扣血壓力'],
    start(S, root) {
      S.noHp = true;
      const n = CFG.puzzle.size, N = n * n, order = shuffle([...Array(N).keys()]); let placed = 0, q, tray = [], sel = null;
      S.hudExtra = () => `<span class="pill">🧩 ${placed} / ${N}</span>`;
      const crop = k => `background-image:url('${S.st.bg}');background-size:${n * 100}% ${n * 100}%;background-position:${(k % n) / (n - 1) * 100}% ${Math.floor(k / n) / (n - 1) * 100}%`;
      root.innerHTML = `<div class="qbox"><div class="pz2">${K.timeBar(S)}<div class="qtext" id="qt"></div><div id="hint"></div>
        <div class="pzb" id="pzb" style="grid-template-columns:repeat(${n},1fr);background-image:url('${S.st.img}')">${Array.from({ length: N }, (_, k) => `<div class="slot" data-k="${k}"></div>`).join('')}</div>
        <div class="tray" id="tray"></div><small class="sub">拖拉拼圖塊到板子上；鍵盤按 1～4</small></div></div>`;
      const pzb = root.querySelector('#pzb'), trayEl = root.querySelector('#tray'), slots = [...pzb.children];
      function next() {
        if (S.ended) return;
        q = S.gen(); sel = null; root.querySelector('#qt').textContent = q.q + ' = ?'; root.querySelector('#hint').innerHTML = hint(S, q);
        const others = shuffle(order.slice(placed + 1)).slice(0, 3);
        const pieces = [{ k: order[placed], v: q.ans }].concat(q.wrong.map((v, j) => ({ k: others[j] != null ? others[j] : -1, v })));
        tray = shuffle(pieces);
        trayEl.innerHTML = tray.map((p, j) => `<div class="pc ${p.k < 0 ? 'decoy' : ''}" data-j="${j}" style="${crop(p.k < 0 ? order[0] : p.k)}"><i>${j + 1}</i><b>${lb(p.v)}</b></div>`).join('');
        [...trayEl.children].forEach((el, j) => drag(el, tray[j]));
        S.startQ(() => drop(null), '#tbar');
      }
      function drag(el, p) {
        el.addEventListener('pointerdown', e => {
          if (S.locked || S.paused || S.ended) return; e.preventDefault();
          const x0 = e.clientX, y0 = e.clientY; let ghost = null;
          const mv = ev => {
            if (!ghost && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 8) { ghost = el.cloneNode(true); ghost.classList.add('drag'); document.body.appendChild(ghost); el.style.opacity = .3; }
            if (ghost) { ghost.style.left = ev.clientX - 39 + 'px'; ghost.style.top = ev.clientY - 39 + 'px'; const r = pzb.getBoundingClientRect(); pzb.classList.toggle('hot', ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom); }
          };
          const up = ev => {
            document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); pzb.classList.remove('hot');
            if (!ghost) { sel = p; trayEl.querySelectorAll('.pc').forEach(x => x.classList.toggle('sel', x === el)); return; }   // 只是點一下：選取
            ghost.remove(); el.style.opacity = 1;
            const r = pzb.getBoundingClientRect();
            if (ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom) drop(p, el);
          };
          document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
        });
      }
      pzb.addEventListener('click', () => { if (sel) drop(sel, trayEl.querySelector('.pc.sel')); });
      function drop(p, el) {
        if (S.locked || S.ended || S.paused || !q) return;
        const secs = S.secs(); S.stopQ(); const cq = q, ok = !!p && S.same(p.v, cq.ans); q = null; S.record(cq, ok, p ? p.v : null, secs);
        if (ok) {
          const s = slots[p.k]; s.setAttribute('style', crop(p.k)); s.classList.add('on'); placed++; S.hud(); trayEl.innerHTML = '';
          if (placed >= N) { slots.forEach(x => x.style.opacity = .35); S.pop(pzb, '🔓 機關破解！', '#2e8b57', '25%', '40%'); return setTimeout(() => S.finish(true), 1000); }
          S.afterAnswer(true, () => setTimeout(next, 300));
        } else {
          if (el) { el.classList.remove('bad'); void el.offsetWidth; el.classList.add('bad'); }
          setTimeout(() => S.explain(cq, p ? p.v : null, () => S.afterAnswer(false, next), p ? '🧩 這塊拼不上去！' : K.wrongTitle(null)), 350);
        }
      }
      KEY.pad = e => { const j = +e.key - 1; if (j >= 0 && j < tray.length) drop(tray[j], trayEl.children[j]); };
      next();
    }
  });

  /* =========================================================
   * G 太空射擊：怪物整隊一直往下壓，每隻身上一個答案；
   * 開太空船左右移動，對準「正確答案」那隻開炮。打對：牠爆炸、整隊被震退；
   * 打錯：那隻暴衝下來。怪物位置是連續的，不會每題重新出現。
   * ========================================================= */
  put({
    id: 'G', code: 'G', name: '太空射擊', emoji: '🚀', src: 'TypeStrike、鍵位特工',
    desc: '四隻怪物排成一排一直往下壓，每隻身上一個答案。左右移動太空船，對準正確答案那隻開炮！打錯那隻會暴衝過來，被撞到扣血。',
    fits: ['反應型', '手眼協調', '好刺激'],
    deferred: true,
    start(S, root) {
      const G = CFG.shooter, waves = G.waves, COLS = [14, 38, 62, 86];
      let wave = 0, asked = 0, es = [], q = null, x = 50, mv = 0, mvT = 0, chase = null, cd = 0, bl = [], banner = 1.2, qAge = 0, tt = 0;
      const speed = () => G.speed * (S.mode === 'teach' ? G.teachSlow : 1) / S.m.timeMul * Math.pow(G.speedStep, wave);
      S.hudExtra = () => `<span class="pill">🌊 第 ${Math.min(wave + 1, waves.length)} / ${waves.length} 波</span><span class="pill">🎯 ${asked} / ${waves[Math.min(wave, waves.length - 1)]}</span>`;
      root.innerHTML = `<div class="qtext" id="qt" style="font-size:1.6rem;margin:0 0 6px">準備…</div><div class="field" id="fd"><div class="danger"></div><div class="ship2" id="sh">🚀</div></div><div id="soft"></div><div id="hint"></div>
        <div class="ctrl"><button id="bl">◀</button><button id="bfire" style="max-width:160px">🔥 發射</button><button id="br">▶</button></div>
        <small class="sub" style="display:block;text-align:center">電腦：← → 移動、空白鍵發射｜手機：直接點怪物，太空船會飛過去開炮</small>`;
      const fd = root.querySelector('#fd'), sh = root.querySelector('#sh'), soft = K.soft(root.querySelector('#soft'));
      for (let k = 0; k < 40; k++) { const s = document.createElement('i'); s.className = 'star'; s.style.left = Math.random() * 100 + '%'; s.style.top = Math.random() * 100 + '%'; fd.appendChild(s); }
      const banner1 = t => { const w = document.createElement('div'); w.className = 'wave'; w.textContent = t; fd.appendChild(w); banner = 1.2; setTimeout(() => w.remove(), 1200); };
      banner1('第 1 波');
      function fill() {
        for (let c = 0; c < 4; c++) if (!es.some(e => e.col === c)) {
          const el = document.createElement('div'); el.className = 'enemy'; el.innerHTML = `<img src="${S.st.img}" alt=""><b>?</b>`;
          const e = { col: c, x: COLS[c], y: -14 - R(0, 8), ph: Math.random() * 6, rush: 0, el, v: null };
          el.addEventListener('pointerdown', ev => { ev.preventDefault(); chase = e; }); fd.appendChild(el); es.push(e);
        }
      }
      function ask() {
        fill(); q = S.gen(); qAge = 0; const vals = K.opts(q);
        es.forEach((e, k) => { e.v = vals[k]; e.el.querySelector('b').innerHTML = lb(vals[k]); e.el.classList.remove('flip'); void e.el.offsetWidth; e.el.classList.add('flip'); });
        root.querySelector('#qt').textContent = '🎯 ' + q.q + ' = ?'; root.querySelector('#hint').innerHTML = hint(S, q);
      }
      function fire() { if (cd > 0 || !q) return; cd = 0.35; const el = document.createElement('div'); el.className = 'blt'; fd.appendChild(el); bl.push({ x, y: 86, el }); }
      const rm = e => { es = es.filter(o => o !== e); e.el.remove(); if (chase === e) chase = null; };
      function nextQ() {
        q = null;
        if (asked >= waves[wave]) {
          es.forEach(e => { K.boom(fd, e.x, e.y); rm(e); }); es = []; bl.forEach(b => b.el.remove()); bl = [];
          wave++; asked = 0; S.hud(); if (wave >= waves.length) return S.finish(S.hp > 0);
          S.locked = true; return S.between(() => { S.locked = false; banner1(`第 ${wave + 1} 波・速度加快！`); ask(); });
        }
        ask();
      }
      function hit(e) {
        if (!q || e.v == null) return;
        const cq = q, ok = S.same(e.v, cq.ans); asked++; S.record(cq, ok, e.v, Math.round(qAge * 10) / 10);
        if (ok) {
          K.boom(fd, e.x, e.y); rm(e); es.forEach(o => { o.y = Math.max(-12, o.y - G.push); });
          S.pop(fd, '💥 擊退！', '#ffde59', e.x + '%', Math.max(5, e.y) + '%'); S.hud(); S.afterAnswer(true, () => {}); nextQ();
        } else {
          e.rush = 1.6; const hd = S.hurt(); S.hud(); S.pop(fd, '✘ −' + hd, '#ff6b6b', e.x + '%', Math.max(5, e.y) + '%');
          soft(cq, e.v, '✘ 打錯了！那隻暴衝過來了'); S.afterAnswer(false, () => {});
          if (S.hp <= 0) return S.finish(false); nextQ();
        }
      }
      function crash(e) {
        K.boom(fd, e.x, 84); rm(e); const hd = S.hurt(); S.hud(); S.pop(fd, '−' + hd, '#ff6b6b', '45%', '70%');
        if (S.hp <= 0) return S.finish(false);
        if (q) { const cq = q; asked++; S.record(cq, false, null, Math.round(qAge * 10) / 10); soft(cq, null, '💥 被怪物撞到了！'); S.afterAnswer(false, () => {}); nextQ(); }
      }
      const step = d => { mv = d; mvT = 0.18; chase = null; };
      K.hold(root.querySelector('#bl'), on => { mv = on ? -1 : 0; mvT = on ? 99 : 0; chase = null; });
      K.hold(root.querySelector('#br'), on => { mv = on ? 1 : 0; mvT = on ? 99 : 0; chase = null; });
      root.querySelector('#bfire').addEventListener('pointerdown', e => { e.preventDefault(); fire(); });
      KEY.pad = e => { if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); step(-1); } else if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); step(1); } else if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'Enter') { e.preventDefault(); fire(); } };
      S.cleanup = K.Loop(S, dt => {
        tt += dt; cd -= dt;
        if (banner > 0) { banner -= dt; if (banner <= 0 && !q) ask(); return; }
        qAge += dt;
        if (chase) { const dx = chase.x - x; x += Math.sign(dx) * Math.min(Math.abs(dx), 130 * dt); if (Math.abs(dx) < 2) { fire(); chase = null; } }
        else if (mvT > 0) { x += mv * 85 * dt; mvT -= dt; }
        x = Math.max(6, Math.min(94, x)); sh.style.left = x + '%';
        const sp = speed();
        for (const e of es.slice()) {
          e.y += sp * dt * (e.rush > 0 ? 5 : 1); e.rush -= dt; e.x = COLS[e.col] + Math.sin(tt * 1.2 + e.ph) * 4;
          e.el.style.left = e.x + '%'; e.el.style.top = e.y + '%'; e.el.classList.toggle('rush', e.rush > 0);
          if (e.y >= 78) { crash(e); if (S.ended) return; }
        }
        for (const b of bl.slice()) {
          b.y -= G.bulletSpeed * dt; b.el.style.left = b.x + '%'; b.el.style.top = b.y + '%';
          const e = es.find(o => Math.abs(o.x - b.x) < 9 && b.y < o.y + 10 && b.y > o.y - 4);
          if (e || b.y < -5) { b.el.remove(); bl = bl.filter(o => o !== b); if (e) { hit(e); if (S.ended) return; } }
        }
      });
    }
  });

  /* =========================================================
   * J 殭屍防線：答錯不會停下來，最近那隻殭屍還會暴衝；殭屍碰到房子扣血
   * ========================================================= */
  put({
    id: 'J', code: 'J', name: '殭屍防線', emoji: '🧟', src: '末日生存戰、殭屍大作戰',
    desc: '好幾隻殭屍一直走過來，每隻身上有一題。打出任何一隻的答案就開槍打倒牠！答錯的話最近那隻會暴衝，遊戲不會停下來等你。',
    fits: ['計算型', '要挑題目先後', '緊張刺激'],
    deferred: true,
    start(S, root) {
      const C = CFG.zombie; let zs = [], spawned = 0, since = 99, handled = 0, hold = false, breakDone = false;
      S.hudExtra = () => `<span class="pill">🧟 ${handled} / ${C.total}</span>`;
      root.innerHTML = `<div class="zf" id="zf"><div class="house">🏠<span class="gun">🔫</span></div></div><div id="soft"></div>
        <div class="qbox"><div id="hint"></div><div class="ansdisp" id="ad"></div><div id="padh"></div></div>`;
      const zf = root.querySelector('#zf'), soft = K.soft(root.querySelector('#soft'));
      const pad = K.Pad(S, root.querySelector('#padh'), root.querySelector('#ad'), submit);
      pad.reset({ neg: S.ch.id === 'neg', hasRem: !!S.st.remRate });
      const speed = () => 85 / (travel(S) * C.slowMul);
      const ly = z => 20 + z.lane * 30;
      const label = z => { z.el.querySelector('b').textContent = z.q.q; };
      function spawn() {
        const lanes = [0, 1, 2].filter(l => !zs.some(z => z.lane === l && z.x > 70)); if (!lanes.length) return;
        const z = { q: S.gen(), lane: lanes[R(0, lanes.length - 1)], x: 100, age: 0, rage: 0, el: document.createElement('div') };
        z.el.className = 'zb'; z.el.innerHTML = '<span>🧟</span><b></b>'; label(z); zf.appendChild(z.el); zs.push(z); spawned++;
        if (S.m.hint && spawned === 1) root.querySelector('#hint').innerHTML = hint(S, z.q);
      }
      const kill = z => { zs = zs.filter(x => x !== z); z.el.remove(); handled++; S.hud(); };
      function shoot(z) {
        const t = document.createElement('div'); t.className = 'tracer'; const w = zf.clientWidth, h = zf.clientHeight;
        const x0 = 0.11 * w, y0 = 0.5 * h, x1 = z.x / 100 * w, y1 = ly(z) / 100 * h;
        t.style.left = x0 + 'px'; t.style.top = y0 + 'px'; t.style.width = Math.hypot(x1 - x0, y1 - y0) + 'px'; t.style.transform = `rotate(${Math.atan2(y1 - y0, x1 - x0)}rad)`;
        zf.appendChild(t); setTimeout(() => { t.style.opacity = 0; setTimeout(() => t.remove(), 200); }, 120);
        K.boom(zf, z.x, ly(z));
      }
      const done = () => { if (handled >= C.total) S.finish(S.hp > 0); };
      function submit(v) {
        if (S.locked || S.ended || S.paused || !zs.length) return;
        pad.clear();
        const hit = zs.filter(z => S.same(v, z.q.ans)).sort((a, b) => a.x - b.x)[0];
        if (hit) { S.record(hit.q, true, v, Math.round(hit.age * 10) / 10); shoot(hit); kill(hit); S.afterAnswer(true, () => {}); return done(); }
        const near = zs.slice().sort((a, b) => a.x - b.x)[0];
        S.record(near.q, false, v, Math.round(near.age * 10) / 10); soft(near.q, v, `✘ 沒有殭屍是「${esc(v)}」！最近那隻暴衝過來了`);
        near.rage = C.rage; near.x -= C.lunge; near.q = S.gen(); label(near);        // 題目換一題，不然答案已經看到了
        S.afterAnswer(false, () => {});
      }
      S.cleanup = K.Loop(S, dt => {
        since += dt;
        if (!breakDone && handled >= Math.ceil(C.total / 2)) { hold = true; if (!zs.length) { breakDone = true; S.locked = true; return S.between(() => { S.locked = false; hold = false; since = 99; }); } }
        if (!hold && spawned < C.total && zs.length < C.maxOnField && (since >= C.gap || !zs.length)) { spawn(); since = 0; }
        const sp = speed();
        for (const z of zs.slice()) {
          z.rage -= dt; z.x -= sp * dt * (z.rage > 0 ? C.rageMul : 1); z.age += dt;
          z.el.style.left = z.x + '%'; z.el.style.top = ly(z) + '%'; z.el.classList.toggle('rage', z.rage > 0);
          if (z.x <= 12) {
            S.record(z.q, false, null, Math.round(z.age * 10) / 10); kill(z); const hd = S.hurt(); S.hud();
            S.pop(zf, '−' + hd, '#ff6b6b', '6%', '40%'); soft(z.q, null, '🧟 殭屍衝進房子了！'); S.afterAnswer(false, () => {});
            if (S.hp <= 0) return S.finish(false); done(); if (S.ended) return;
          }
        }
      });
    }
  });
})();
