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
  /* 題目要顯示的文字：算式（或數字題）後面加「 = ?」；中文句子保持原樣（沒標點就補「？」，填空題有＿＿ 不動） */
  K.ask = q => { const s = String(q.q); if (/[？?]$/.test(s) || /□/.test(s)) return s; if (/[=＝]/.test(s)) return s + '？'; if (/[㐀-鿿]/.test(s) && /[是幾多少哪嗎呢]/.test(s) && !/[+−×÷]/.test(s)) return s + '？'; if (!/[㐀-鿿]/.test(s) || (q.type === 'number' && !/[？?：:。！]$/.test(s))) return s + ' = ?'; if (q.type === 'order' || /[＿_]/.test(s) || /[？?：:。！]$/.test(s)) return s; return s + '？'; };
  K.put = m => { const i = MODULES.findIndex(x => x.id === m.id); if (i >= 0) MODULES[i] = m; else MODULES.push(m); };
  K.hint = (S, q) => S.m.hint && q && q.hint ? `<div class="hintline">🐱 小老師提示：${K.esc(q.hint)}</div>` : '';
  K.timeBar = S => S.m.timer ? '<div class="bar time" id="tbar" style="max-width:520px;margin:0 auto 8px"><i style="width:100%"></i><em></em></div>' : '';
  K.travel = (S, mul) => Math.max(4, (S.mode === 'teach' ? S.st.t * 2.2 : Math.max(S.qTime() * 1.7, 12)) * (mul || 1));   // 動作類遊戲留足夠時間算數學：挑戰／極限 ×1.7（至少 12 秒）、教學 ×2.2   // 一題可用秒數（跟著修改器）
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
  .qtop.qmid{top:50%;transform:translate(-50%,-50%);z-index:20;font-size:1.7rem;background:#3b3a4add;box-shadow:0 4px 18px #0006}
  .qtop{position:absolute;top:8px;left:50%;transform:translateX(-50%);background:#3b3a4aee;color:#fff;border-radius:14px;padding:6px 16px;font-size:clamp(1rem,4.2vw,1.4rem);font-weight:900;z-index:6;white-space:normal;width:max-content;max-width:92%;box-sizing:border-box;text-align:center;line-height:1.3;word-break:break-word;pointer-events:none}   /* 題目會換行，不再衝出螢幕 */
  .bub{position:relative;height:min(56vh,440px);background-size:cover;background-position:center;overflow:hidden;touch-action:none}
  .bub .bmon{position:absolute;left:50%;top:16%;transform:translateX(-50%);height:42%;opacity:.9;transition:transform .2s}
  .bubble{position:absolute;width:86px;height:86px;margin:-43px 0 0 -43px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:1.35rem;color:#2b2a3a;cursor:pointer;z-index:4;
    background:radial-gradient(circle at 30% 28%,#fff 0 12%,#e6f6ffcc 30%,#9fd6f0aa 70%,#5fb3dccc);border:2px solid #fff;box-shadow:0 4px 14px #0003;user-select:none}
  .bubble small{position:absolute;top:6px;font-size:.7rem;color:#557}
  .bubble.popb{animation:popb .35s forwards}.bubble.fade{transition:opacity .4s;opacity:0}.bubble.glow{box-shadow:0 0 0 5px #5be08a,0 0 20px #5be08a}
  @keyframes popb{to{transform:scale(1.6);opacity:0}}
  .pz2{display:flex;flex-direction:column;align-items:center;gap:10px}
  .pzb{display:grid;gap:3px;width:min(330px,82vw);aspect-ratio:1;border-radius:14px;border:3px dashed #c9bda6;padding:3px;background:#efe6d6 center/contain no-repeat}
  .pzb .slot{border-radius:6px;background:#00000010;border:1px dashed #0002;touch-action:none;cursor:pointer}
  .pzb .slot.sel{outline:4px solid var(--a);z-index:2}
  .pzq{width:min(520px,94vw);text-align:center}.pzq .choices{margin:6px 0}
  .pzfix{display:block;font-size:.9rem;color:#666;margin:2px 0;cursor:pointer}
  .tray{min-height:84px}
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
  .field .tkg{position:absolute;left:50%;top:44%;transform:translateX(-50%);z-index:6;background:#fffdf8f2;color:#3b3a4a;border-radius:12px;padding:6px 12px;font-weight:700;text-align:center;max-width:92%;box-shadow:0 4px 14px #0007;font-size:.95rem}
  .field .tkg .cd{color:#c0504d}
  .field .ship2{position:absolute;bottom:3%;font-size:2.6rem;transform:translateX(-50%) rotate(-45deg);z-index:4}
  .field .blt{position:absolute;width:6px;height:18px;margin-left:-3px;border-radius:3px;background:linear-gradient(#fff,#ffde59);box-shadow:0 0 8px #ffde59;z-index:3}
  .field .enemy{cursor:pointer;z-index:2}
  .field .enemy b{font-size:1.05rem;padding:2px 8px}
  .field .enemy,.zf .zb{max-width:min(46vw,230px)}.field .enemy b{display:block;white-space:normal;word-break:break-word;line-height:1.25;font-size:clamp(.78rem,3.2vw,1.05rem)}   /* 殭屍頭上的題目會換行 */
  .field .enemy.flip b{animation:snap .3s}
  .field .enemy.rush img{filter:drop-shadow(0 0 8px #ff4a4a)}
  .field .danger{position:absolute;left:0;right:0;top:80%;border-top:2px dashed #ff6b6b88}
  .zf .zb{cursor:pointer;padding:4px;border-radius:12px;z-index:3}
  .zf .zb{width:max-content;max-width:min(46vw,230px);text-align:center}.zf .zb b{display:block;white-space:normal;word-break:break-word;line-height:1.25;font-size:clamp(.78rem,3.2vw,1.05rem)}   /* 殭屍頭上的長題目會換行 */
  .zf .zb.tgt{background:#ffde5966;box-shadow:0 0 0 3px #ffde59}.zf .zb.tgt::before{content:'🎯';position:absolute;left:-26px;top:30%;font-size:1.3rem}
  .zf .zb.tgt b{background:#c0504d}
  .zaim{font-size:1.25rem;font-weight:900;text-align:center;margin:2px 0 4px;color:#3b3a4a}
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
        root.querySelector('#qt').textContent = window.CART_KIT.ask(q); root.querySelector('#hint').innerHTML = hint(S, q);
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
   * C 機關拼圖（Eric 12-11）：答對一題拿一塊拼圖，自由放在板子任何位置（也可以先放手上）；
   * 放錯想移動，要先答對一題拿「🔧 修正券」才能換。全部放對就破解機關。
   * ========================================================= */
  put({
    id: 'C', code: 'C', name: '機關拼圖', emoji: '🧩', src: '減法勇者（金字塔機關）',
    desc: '答對一題就拿到一塊拼圖，自己決定放在板子哪裡（也可以先放在旁邊暫放區）。放上去的拼圖想拿起來搬動或放到旁邊，要多答對一題換「🔧 修正券」。拼圖全部拿到後，板子上的參考圖會消失，要靠自己拼！全部拼對就破解機關。沒有血量。',
    fits: ['動手拖拉', '自己思考位置', '沒有扣血壓力'],
    start(S, root) {
      S.noHp = true;
      const C = CFG.puzzle, n = C.size, N = n * n, order = shuffle([...Array(N).keys()]);
      let got = 0, hand = [], board = Array(N).fill(null), fix = 0, wantFix = false, q = null, asked = 0, sel = null, opts = [];
      const done = () => board.filter((k, i) => k === i).length;
      S.hudExtra = () => `<span class="pill">🧩 拿到 ${got} / ${N}</span><span class="pill">🔧 修正券 ${fix}</span>`;
      const crop = k => `background-image:url('${S.st.bg}');background-size:${n * 100}% ${n * 100}%;background-position:${(k % n) / (n - 1) * 100}% ${Math.floor(k / n) / (n - 1) * 100}%`;
      root.innerHTML = `<div class="qbox"><div class="pz2">
        <div class="pzq">${K.timeBar(S)}<div class="qtext" id="qt"></div><div id="hint"></div><div class="choices" id="ch"></div>
          <label class="pzfix"><input type="checkbox" id="wf"> 🔧 下一題答對，拿修正券（不拿拼圖）</label></div>
        <div class="pzb" id="pzb" style="grid-template-columns:repeat(${n},1fr);background-image:linear-gradient(#efe6d6d9,#efe6d6d9),url('${S.st.bg}');background-size:100% 100%;background-origin:content-box">${Array.from({ length: N }, (_, k) => `<div class="slot" data-k="${k}"></div>`).join('')}</div>
        <div class="tray" id="tray" title="拼圖暫放區"></div><div class="sub" id="msg" style="min-height:1.3em;text-align:center"></div></div></div>`;
      const pzb = root.querySelector('#pzb'), trayEl = root.querySelector('#tray'), slots = [...pzb.children], msg = t => { root.querySelector('#msg').innerHTML = t; };
      const wf = root.querySelector('#wf'); wf.onchange = () => { wantFix = wf.checked; };
      function render() {
        slots.forEach((el, i) => { const k = board[i]; el.className = 'slot' + (k != null ? ' on' : '') + (sel && sel.from === 'b' && sel.i === i ? ' sel' : ''); el.setAttribute('style', k != null ? crop(k) : ''); });
        trayEl.innerHTML = hand.length ? hand.map((k, j) => `<div class="pc${sel && sel.from === 'h' && sel.i === j ? ' sel' : ''}" data-j="${j}" style="${crop(k)}"></div>`).join('') : '<small class="sub">🧺 旁邊暫放區：手上沒有拼圖（答對題目會拿到；板子上的拼圖拿起來放這裡，要多答對一題）</small>';
        [...trayEl.querySelectorAll('.pc')].forEach((el, j) => grab(el, { from: 'h', i: j }));
        slots.forEach((el, i) => { if (board[i] != null) grab(el, { from: 'b', i }); });
        root.querySelector('.pzfix').style.display = got >= N ? 'none' : '';
        pzb.style.backgroundImage = got >= N ? 'none' : `linear-gradient(#efe6d6d9,#efe6d6d9),url('${S.st.bg}')`;   // 拼圖全部拿到後，板子上的參考圖就消失，要靠自己拼
        S.hud();
      }
      /* 搬動規則：手上的拼圖放到空格免費；板子上的拼圖要搬（換位置、收回手上）用一張修正券 */
      function move(src, dst) {
        if (S.ended) return;
        if (src.from === 'b' && dst.from === 'b' && src.i === dst.i) return;
        if (src.from === 'h' && dst.from === 'h') return;
        const cost = src.from === 'b' || (dst.from === 'b' && board[dst.i] != null);
        if (cost && fix <= 0) { wantFix = true; wf.checked = true; msg('🔒 拼圖放上去就卡住了！要拿起來搬動，得<b>多答對一題</b>換 <b>🔧 修正券</b>。已經幫你記下：下一題答對拿的是修正券（不是拼圖）'); sel = null; return render(); }
        if (cost) fix--;
        const k = src.from === 'h' ? hand[src.i] : board[src.i];
        if (src.from === 'h') hand.splice(src.i, 1); else board[src.i] = null;
        if (dst.from === 'h') hand.push(k);
        else { const old = board[dst.i]; board[dst.i] = k; if (old != null) { if (src.from === 'b') board[src.i] = old; else hand.push(old); } }
        sel = null; msg(cost ? '🔧 用掉一張修正券' : ''); render(); check();
      }
      function check() {
        if (board.every(k => k != null)) {
          const ok = done();
          if (ok === N) { S.stopQ(); q = null; S.note = `🧩 拼圖全部拼對！用了 ${asked} 題`; slots.forEach(x => x.style.opacity = .5); S.pop(pzb, '🔓 機關破解！', '#2e8b57', '25%', '40%'); return setTimeout(() => S.finish(true), 1000); }
          msg(`🤔 板子放滿了，可是有 <b>${N - ok}</b> 塊放錯位置。答對題目拿修正券來換！`);
        }
      }
      function grab(el, src) {
        el.onpointerdown = e => {
          if (S.ended || S.paused || S.locked) return; e.preventDefault(); e.stopPropagation();
          const x0 = e.clientX, y0 = e.clientY; let ghost = null;
          const mv = ev => {
            if (!ghost && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 8) { ghost = document.createElement('div'); ghost.className = 'pc drag'; ghost.setAttribute('style', el.getAttribute('style')); document.body.appendChild(ghost); }
            if (ghost) { ghost.style.left = ev.clientX - 39 + 'px'; ghost.style.top = ev.clientY - 39 + 'px'; ghost.style.position = 'fixed'; }
          };
          const up = ev => {
            document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up);
            if (!ghost) {                                     // 點一下：選取／或把已選的放過來
              if (sel && !(sel.from === src.from && sel.i === src.i)) return move(sel, src);
              sel = sel && sel.from === src.from && sel.i === src.i ? null : src; return render();
            }
            ghost.remove(); const t = document.elementFromPoint(ev.clientX, ev.clientY), sl = t && t.closest('#pzb .slot');
            if (sl) move(src, { from: 'b', i: +sl.dataset.k }); else if (t && t.closest('#tray')) move(src, { from: 'h' });
          };
          document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
        };
      }
      slots.forEach((el, i) => el.addEventListener('click', () => { if (sel && board[i] == null) move(sel, { from: 'b', i }); }));
      trayEl.addEventListener('click', e => { if (sel && sel.from === 'b' && !e.target.closest('.pc')) move(sel, { from: 'h' }); });
      function next() {
        if (S.ended) return;
        if (asked >= C.maxQ) { S.note = `🧩 題目用完了，拼對 ${done()} / ${N} 塊`; return S.finish(false); }
        q = S.gen(); opts = K.opts(q); asked++;
        root.querySelector('#qt').textContent = window.CART_KIT.ask(q); root.querySelector('#hint').innerHTML = hint(S, q);
        const ch = root.querySelector('#ch'); ch.innerHTML = opts.map((o, j) => `<button data-j="${j}"><small style="color:#aaa;font-size:.75rem">${j + 1}</small> ${lb(o)}</button>`).join('');
        ch.querySelectorAll('button').forEach(b => b.onclick = () => answer(opts[+b.dataset.j]));
        S.startQ(() => answer(null), '#tbar');
      }
      function answer(v) {
        if (S.locked || S.ended || S.paused || !q) return;
        const secs = S.secs(); S.stopQ(); const cq = q, ok = v != null && S.same(v, cq.ans); q = null; S.record(cq, ok, v, secs);
        root.querySelector('#ch').innerHTML = '';
        if (ok) {
          if (got < N && !wantFix) { hand.push(order[got++]); msg('✨ 答對！拿到一塊拼圖，拖到板子上你覺得對的位置（也可以先放手上）'); }
          else { fix++; wantFix = false; wf.checked = false; msg('✨ 答對！拿到一張 🔧 修正券，可以搬動一塊放錯的拼圖'); }
          render(); return setTimeout(next, 250);
        }
        S.explain(cq, v, next, v == null ? K.wrongTitle(null) : '✘ 答錯了，這題沒有拿到東西');
      }
      KEY.pad = e => { const j = +e.key - 1; if (q && j >= 0 && j < opts.length) answer(opts[j]); };
      render(); next();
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
      let think = null, wasThought = false, wave = 0, asked = 0, es = [], q = null, x = 50, mv = 0, mvT = 0, chase = null, cd = 0, bl = [], banner = 1.2, qAge = 0, tt = 0;
      const speed = () => G.speed * (S.mode === 'teach' ? G.teachSlow : 1) / S.m.timeMul * Math.pow(G.speedStep, wave);
      S.hudExtra = () => `<span class="pill">🌊 第 ${Math.min(wave + 1, waves.length)} / ${waves.length} 波</span><span class="pill">🎯 ${asked} / ${waves[Math.min(wave, waves.length - 1)]}</span>`;
      root.innerHTML = `<div class="field" id="fd"><div class="qtop qmid" id="qt">準備…</div><div class="danger"></div><div class="ship2" id="sh">🚀</div><div class="tkg" id="tkg" style="display:none"></div></div><div id="soft"></div><div id="hint"></div>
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
      /* 怪物壓到思考線就暫停：想清楚、瞄準後開第一炮才繼續；極限模式倒數 60 秒，時間到＝被撞 */
      const THINK_Y = 36, LIM = S.mode === 'extreme' ? 60 : 0, tkg = () => root.querySelector('#tkg');
      const tkTxt = () => `⏸ 怪物停下來了！先算一算，移到正確答案下面再開炮${LIM ? `　<b class="cd">⏱ ${Math.max(0, Math.ceil(think.left))} 秒</b>` : ''}`;
      const endThink = () => { think = null; const t = tkg(); if (t) t.style.display = 'none'; };
      function ask() {
        endThink(); wasThought = false;
        fill(); q = S.gen(); qAge = 0; const vals = K.opts(q);
        es.forEach((e, k) => { e.v = vals[k]; e.el.querySelector('b').innerHTML = lb(vals[k]); e.el.classList.remove('flip'); void e.el.offsetWidth; e.el.classList.add('flip'); });
        root.querySelector('#qt').textContent = '🎯 ' + window.CART_KIT.ask(q); root.querySelector('#hint').innerHTML = hint(S, q);
      }
      function fire() { if (cd > 0 || !q) return; endThink(); cd = 0.35; const el = document.createElement('div'); el.className = 'blt'; fd.appendChild(el); bl.push({ x, y: 86, el }); }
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
        if (!think && q && !wasThought && es.some(e => e.y >= THINK_Y)) { wasThought = true; think = { left: LIM || 1e9 }; const t = tkg(); t.style.display = ''; t.innerHTML = tkTxt(); }
        if (think) {
          qAge += 0; if (LIM) { think.left -= dt; tkg().innerHTML = tkTxt(); if (think.left <= 0) { const low = es.reduce((a, b) => b.y > a.y ? b : a); endThink(); crash(low); if (S.ended) return; } }
        }
        for (const e of es.slice()) {
          if (think && e.rush <= 0) { e.x = COLS[e.col] + Math.sin(tt * 1.2 + e.ph) * 4; e.el.style.left = e.x + '%'; continue; }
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
    desc: '好幾隻殭屍一直走過來，每隻身上有一題。先點一隻殭屍瞄準（🎯），再打出牠的答案開槍！答錯的話被瞄準的那隻會暴衝，遊戲不會停下來等你。',
    fits: ['計算型', '先瞄準再作答', '緊張刺激'],
    deferred: true,
    start(S, root) {
      const C = CFG.zombie; let tgt = null, zs = [], spawned = 0, since = 99, handled = 0, hold = false, breakDone = false;
      S.hudExtra = () => `<span class="pill">🧟 ${handled} / ${C.total}</span>`;
      root.innerHTML = `<div class="zf" id="zf"><div class="house">🏠<span class="gun">🔫</span></div></div><div id="soft"></div>
        <div class="qbox"><div class="zaim" id="aim">點一隻殭屍瞄準</div><div id="hint"></div><div class="ansdisp" id="ad"></div><div id="padh"></div>
        <small class="sub">點殭屍換瞄準（鍵盤 ↑ ↓）；打出「瞄準那隻」的答案按 ✔ 開槍</small></div>`;
      const zf = root.querySelector('#zf'), soft = K.soft(root.querySelector('#soft'));
      const pad = K.Pad(S, root.querySelector('#padh'), root.querySelector('#ad'), submit);
      pad.reset({ neg: S.ch.id === 'neg' || !!S.ch.neg, hasRem: !!S.st.remRate });
      /* 瞄準（Eric 12-11）：先選要打哪一隻，答案只對瞄準的那隻算 */
      function aim(z) {
        tgt = z; zs.forEach(x => x.el.classList.toggle('tgt', x === z));
        root.querySelector('#aim').innerHTML = z ? `🎯 瞄準：<b>${esc(window.CART_KIT.ask(z.q))}</b>` : '點一隻殭屍瞄準';
        root.querySelector('#hint').innerHTML = z ? hint(S, z.q) : '';
      }
      const autoAim = () => { if (!tgt || !zs.includes(tgt)) aim(zs.slice().sort((a, b) => a.x - b.x)[0] || null); };
      const cycle = d => { if (!zs.length) return; const o = zs.slice().sort((a, b) => a.lane - b.lane); aim(o[(o.indexOf(tgt) + d + o.length) % o.length]); };
      KEY.pad = e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); cycle(e.key === 'ArrowUp' ? -1 : 1); } else pad.key(e); };
      const speed = () => 85 / (travel(S) * C.slowMul);
      const ly = z => 20 + z.lane * 30;
      const label = z => { z.el.querySelector('b').textContent = z.q.q; };
      function spawn() {
        const lanes = [0, 1, 2].filter(l => !zs.some(z => z.lane === l && z.x > 70)); if (!lanes.length) return;
        const z = { q: S.gen(), lane: lanes[R(0, lanes.length - 1)], x: 100, age: 0, rage: 0, el: document.createElement('div') };
        z.el.className = 'zb'; z.el.innerHTML = '<span>🧟</span><b></b>'; label(z); zf.appendChild(z.el); zs.push(z); spawned++;
        z.el.addEventListener('pointerdown', e => { e.preventDefault(); if (zs.includes(z)) aim(z); }); autoAim();
      }
      const kill = z => { zs = zs.filter(x => x !== z); z.el.remove(); handled++; S.hud(); if (tgt === z) { tgt = null; autoAim(); } };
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
        autoAim(); const z = tgt; if (!z) return;
        if (S.same(v, z.q.ans)) { S.record(z.q, true, v, Math.round(z.age * 10) / 10); shoot(z); kill(z); S.afterAnswer(true, () => {}); return done(); }
        S.record(z.q, false, v, Math.round(z.age * 10) / 10); soft(z.q, v, '✘ 打偏了！瞄準的那隻暴衝過來了');
        z.rage = C.rage; z.x -= C.lunge; z.q = S.gen(); label(z); aim(z);        // 題目換一題，不然答案已經看到了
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
