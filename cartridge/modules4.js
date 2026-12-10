/* =========================================================
 * 遊戲模組（第四批）
 *   S 答案迷宮（來源：貓抓老鼠大迷宮、各款「迷宮」關卡）
 *   T 修仙突破（來源：打字修仙傳的境界突破養成）
 *   U 恢復真身（來源：清「除」大師：答對變乾淨、答錯變髒＋愧疚感）
 *   D 養成對戰（來源：國一戰略地圖 JB1：職業、等級、裝備）— 取代原本的「下一版」卡片
 * ========================================================= */
(function () {
  const MODULES = window.CART_MODULES;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const timeBar = S => S.m.timer ? '<div class="bar time" id="tbar" style="max-width:520px;margin:0 auto 8px"><i style="width:100%"></i><em></em></div>' : '';
  const hint = (S, q) => S.m.hint && q && q.hint ? `<div class="hintline">🐱 小老師提示：${esc(q.hint)}</div>` : '';
  const wrongTitle = v => v == null ? '⏰ 時間到了，我們一起看一次' : null;

  /* 共用數字鍵盤（簡化版） */
  function Pad(S, host, disp, onSubmit) {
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
    return { key, reset(nq) { const re = !host.firstChild || !q || !!q.neg !== !!nq.neg || !!q.hasRem !== !!nq.hasRem; q = nq; val = ''; show(); if (re) render(); KEY.pad = key; } };
  }

  const css = document.createElement('style');
  css.textContent = `
  .mz2{display:grid;gap:0;width:100%;max-width:520px;margin:6px auto;border-radius:12px;overflow:hidden;border:3px solid #5b4a3a;touch-action:none}
  .mz2 div{aspect-ratio:1;display:grid;place-items:center;font-size:clamp(.55rem,2.6vw,1.05rem);font-weight:900;line-height:1}
  .mz2 .w{background:#5b4a3a}.mz2 .f{background:#f4ead2}.mz2 .p{background:#fff3b0}
  .mz2 .lb{background:#ffe08a;color:#3b3a4a;border-radius:6px;box-shadow:inset 0 0 0 2px #e0a100;white-space:nowrap;overflow:visible;z-index:2}
  .xian{position:relative;height:230px;border-radius:18px;overflow:hidden;background:radial-gradient(circle at 50% 70%,#fff6d8,#e9dcf5 45%,#c7d5ee);display:grid;place-items:center}
  .xian .aura{position:absolute;left:50%;top:58%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#ffe58a99,#ffe58a00 70%);transition:width .5s,height .5s}
  .xian .sage{position:relative;font-size:4.2rem;z-index:2}
  .xian .realm{position:absolute;top:10px;left:50%;transform:translateX(-50%);background:#3b3a4aee;color:#ffe58a;border-radius:99px;padding:4px 16px;font-weight:900;z-index:3;white-space:nowrap}
  .xian.thunder{animation:thunder .25s 3}
  @keyframes thunder{50%{background:#2a2550}}
  .ladder{display:flex;gap:4px;justify-content:center;flex-wrap:wrap;margin:8px 0}
  .ladder span{padding:3px 9px;border-radius:99px;background:#eee6d8;font-size:.8rem}
  .ladder span.on{background:#ffe58a;font-weight:900}.ladder span.done{background:#d8ecd0}
  .royal{position:relative;height:240px;border-radius:18px;background:linear-gradient(#f6efe2,#e7dcc6);display:grid;place-items:center;overflow:hidden}
  .royal .who{font-size:6rem;transition:filter .6s}
  .royal .dirt{position:absolute;font-size:1.7rem;transition:opacity .5s}
  .royal .shine{position:absolute;font-size:2rem;animation:pop 1.2s infinite}
  .guilt{letter-spacing:2px}
  .cls{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;margin:10px 0}
  .cls button{border:3px solid var(--line);border-radius:16px;background:#fff;padding:10px;text-align:left;min-height:140px}
  .cls button.sel{border-color:var(--a);background:#fff3ee}
  .cls .e{font-size:2.4rem}.cls small{display:block;color:var(--soft);line-height:1.5}
  .gear{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:6px 0}
  .gear span{border:2px solid var(--line);border-radius:10px;padding:3px 8px;background:#fff;font-size:.85rem}
  .q1{border-color:#9e9e9e!important}.q2{border-color:#3d8fb0!important}.q3{border-color:#b08bd6!important}.q4{border-color:#e0a100!important}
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
        root.querySelector('#qt').textContent = '🚦 ' + q.q + ' = ?'; root.querySelector('#hint').innerHTML = hint(S, q);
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

  /* =========================================================
   * T 修仙突破：答對累積修為，修為滿了渡「雷劫」（連續答對）才能突破境界
   * 境界會存下來，下次接著修（養成）
   * ========================================================= */
  MODULES.push({
    id: 'T', code: 'T', name: '修仙突破', emoji: '🧘', src: '打字修仙傳（五鍵飛升）',
    desc: '答對累積修為（答錯被心魔打、會扣血），修為滿了要渡「雷劫」：連續答對才能突破到下一個境界。境界會存起來，下次接著修！',
    fits: ['長期養成', '連對挑戰', '高年級喜歡'],
    start(S, root) {
      const C = CFG.cultivate, RL = C.realms;
      let realm = Math.min(Save.get('realm', 0), RL.length - 2), xp = 0, broke = 0, trial = 0, q;
      S.hudExtra = () => `<span class="pill">🧘 ${RL[realm]}</span><span class="pill">⚡ 本關突破 ${broke} / ${C.goal}</span>`;
      root.innerHTML = `<div class="xian" id="xi"><span class="realm" id="rl"></span><span class="aura" id="au"></span><span class="sage">🧘</span></div>
        <div class="ladder" id="ld"></div><div class="bar" style="max-width:520px;margin:4px auto"><i id="xp" style="width:0;background:linear-gradient(90deg,#ffe58a,#e0a100)"></i><em id="xpt"></em></div>
        <div class="qbox">${timeBar(S)}<div id="tr"></div><div class="qtext" id="qt"></div><div id="hint"></div><div class="ansdisp" id="ad"></div><div id="padh"></div></div>`;
      const xi = root.querySelector('#xi');
      function ui() {
        root.querySelector('#rl').textContent = trial ? `⚡ 渡雷劫中：${RL[realm]} → ${RL[realm + 1]}` : `境界：${RL[realm]}`;
        const sz = 90 + realm * 30 + xp / C.need * 30; const au = root.querySelector('#au'); au.style.width = au.style.height = sz + 'px';
        root.querySelector('#ld').innerHTML = RL.map((r, i) => `<span class="${i < realm ? 'done' : i === realm ? 'on' : ''}">${r}</span>`).join('');
        root.querySelector('#xp').style.width = Math.min(100, xp / C.need * 100) + '%'; root.querySelector('#xpt').textContent = `修為 ${Math.min(xp, C.need)} / ${C.need}`;
        root.querySelector('#tr').innerHTML = trial ? `<div class="gentle" style="background:#ece6fb;border-color:#9a86d6">⚡ 雷劫第 ${trial} / ${C.trialLen} 道：要連續答對，時間比較短！</div>` : '';
        S.hud();
      }
      const pad = Pad(S, root.querySelector('#padh'), root.querySelector('#ad'), submit);
      function next() {
        if (S.ended) return; q = S.gen(); ui();
        root.querySelector('#qt').textContent = q.q + ' = ?'; root.querySelector('#hint').innerHTML = trial ? '' : hint(S, q);
        pad.reset(q);
        const base = S.qTime; if (trial) S.qTime = () => Math.max(3, Math.round(base() * C.trialTime));
        S.startQ(() => submit(null), '#tbar'); S.qTime = base;
      }
      function submit(v) {
        if (S.locked || S.ended || S.paused) return;
        const secs = S.secs(); S.stopQ(); const ok = v != null && S.same(v, q.ans); S.record(q, ok, v, secs);
        if (trial) {
          if (ok) {
            if (trial >= C.trialLen) {
              trial = 0; xp = 0; realm = Math.min(RL.length - 1, realm + 1); broke++; Save.set('realm', Math.max(Save.get('realm', 0), realm));
              S.pop(xi, `🎉 突破！${RL[realm]}`, '#e0a100', '25%', '30%'); ui();
              if (broke >= C.goal || realm >= RL.length - 1) return S.finish(true);
              return S.afterAnswer(true, next);
            }
            trial++; xi.classList.remove('thunder'); void xi.offsetWidth; xi.classList.add('thunder'); return S.afterAnswer(true, next);
          }
          trial = 0; xp = Math.round(C.need * C.failKeep); S.hurt(); ui();
          return S.explain(q, v, () => S.hp <= 0 ? S.finish(false) : S.afterAnswer(false, next), '⚡ 雷劫失敗，修為退回一些，再修煉一下！');
        }
        if (ok) {
          xp += C.perOk + C.perCombo * Math.max(0, S.combo - 1); S.pop(xi, '+' + (C.perOk + C.perCombo * Math.max(0, S.combo - 1)) + ' 修為', '#b08bd6', '60%', '40%');
          if (xp >= C.need) { trial = 1; xi.classList.add('thunder'); }
          ui(); S.afterAnswer(true, next);
        } else { xp = Math.max(0, xp - C.perWrong); S.hurt(); ui(); S.explain(q, v, () => S.hp <= 0 ? S.finish(false) : S.afterAnswer(false, next), v == null ? wrongTitle(v) : '😵 心魔干擾，修為 −' + C.perWrong); }
      }
      next();
    }
  });

  /* =========================================================
   * U 恢復真身：流浪 10 年的王子／公主變得又髒又醜，答對用魔法清乾淨；
   * 答錯會更髒、愧疚感 +1，愧疚感滿了就失敗（劇情玩法，不扣勇者血）
   * ========================================================= */
  MODULES.push({
    id: 'U', code: 'U', name: '恢復真身', emoji: '👑', src: '清「除」大師',
    desc: '皇室成員流浪了 10 年，變得又髒又醜！每答對一題就用魔法把他清乾淨一點；答錯會變更髒、愧疚感 +1。讓他恢復真身吧！',
    fits: ['有劇情', '低年級很投入', '答錯有感覺但不扣血'],
    start(S, root) {
      const C = CFG.restore; S.noHp = true;
      let clean = 0, guilt = 0, who = null, q;
      const PEOPLE = [['🤴', '戰鬥型王子'], ['👸', '星辰法師公主']];
      const DIRT = ['🟤', '🪰', '🕸️', '🟫', '💨', '🪰', '🟤', '🕸️', '🟫', '💨'];
      S.hudExtra = () => `<span class="pill">✨ 清潔 ${clean} / ${C.goal}</span><span class="pill guilt">💔 愧疚 ${'●'.repeat(guilt)}${'○'.repeat(C.guiltMax - guilt)}</span>`;
      root.innerHTML = `<div class="qbox"><h3>要救誰？</h3><div class="row" style="justify-content:center">${PEOPLE.map((p, i) => `<button class="btn ghost" data-i="${i}" style="font-size:1.2rem">${p[0]} ${p[1]}</button>`).join('')}</div>
        <p class="sub">曾經耀眼的皇室成員流浪了 10 年……運用你的「${esc(S.ch.name.replace('勇者', ''))}魔法」幫他恢復真身吧！</p></div>`;
      root.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { who = PEOPLE[+b.dataset.i]; build(); });
      KEY.pad = e => { if (e.key === '1' || e.key === '2') root.querySelector(`[data-i="${+e.key - 1}"]`).click(); };
      function build() {
        root.innerHTML = `<div class="royal" id="ry"><span class="who" id="who">${who[0]}</span></div>
          <div class="qbox">${timeBar(S)}<div class="qtext" id="qt"></div><div id="hint"></div><div class="ansdisp" id="ad"></div><div id="padh"></div></div>`;
        pad = Pad(S, root.querySelector('#padh'), root.querySelector('#ad'), submit); look(); next();
      }
      let pad;
      function look() {
        const ry = root.querySelector('#ry'), f = clean / C.goal;
        root.querySelector('#who').style.filter = `grayscale(${1 - f}) sepia(${(1 - f) * .8}) brightness(${.55 + .45 * f}) blur(${(1 - f) * 1.2}px)`;
        ry.querySelectorAll('.dirt,.shine').forEach(e => e.remove());
        const n = C.goal - clean;
        for (let i = 0; i < n; i++) { const d = document.createElement('span'); d.className = 'dirt'; d.textContent = DIRT[i % DIRT.length]; d.style.left = (38 + ((i * 37) % 26)) + '%'; d.style.top = (22 + ((i * 53) % 56)) + '%'; ry.appendChild(d); }
        if (clean >= C.goal) for (let i = 0; i < 5; i++) { const s = document.createElement('span'); s.className = 'shine'; s.textContent = '✨'; s.style.left = (20 + i * 15) + '%'; s.style.top = (15 + (i % 2) * 50) + '%'; ry.appendChild(s); }
        S.hud();
      }
      function next() { if (S.ended) return; q = S.gen(); root.querySelector('#qt').textContent = q.q + ' = ?'; root.querySelector('#hint').innerHTML = hint(S, q); pad.reset(q); S.startQ(() => submit(null), '#tbar'); }
      function submit(v) {
        if (S.locked || S.ended || S.paused) return;
        const secs = S.secs(); S.stopQ(); const ok = v != null && S.same(v, q.ans); S.record(q, ok, v, secs);
        if (ok) {
          clean++; look(); S.pop(root.querySelector('#ry'), '✨ 變乾淨了！', '#e0a100', '35%', '10%');
          if (clean >= C.goal) { S.note = `${who[0]} 恢復了耀眼的真身！從此幸福快樂地生活下去。`; return setTimeout(() => S.finish(true), 900); }
          S.afterAnswer(true, next);
        } else {
          guilt++; clean = Math.max(0, clean - C.dirtyBack); look();
          if (guilt >= C.guiltMax) { S.note = '愧疚感太多了，魔法暫時失靈……換「教學模式」練一練，再回來救他！'; return S.explain(q, v, () => S.finish(false), '💔 魔法反噬'); }
          S.explain(q, v, () => S.afterAnswer(false, next), v == null ? '⏰ 時間到，魔法沒放出來' : `💔 魔法反噬！他又變髒了一點（愧疚 ${guilt}/${C.guiltMax}）`);
        }
      }
    }
  });

  /* =========================================================
   * D 養成對戰：創角選職業 → 用答題打魔王 → 拿經驗升級、掉裝備（存起來，越玩越強）
   * 闖關一律血量制（鐵律 4）；PvP、賽季排行下一版
   * ========================================================= */
  const Dmod = {
    id: 'D', code: 'D', name: '養成對戰', emoji: '🛡️', src: '國一戰略地圖 JB1（職業・裝備）',
    desc: '先選職業（聖騎士、刺客、狂戰士、大魔導士），用答題打魔王，打贏拿經驗升級、掉裝備。角色會存起來，越玩越強！',
    fits: ['長期養成', '職業各有特色', '國中以上'],
    start(S, root) {
      const C = CFG.rpg, cls = C.classes;
      let me = Save.get('rpg', null);
      if (!me) return pickClass();
      battle();
      function pickClass() {
        let sel = null;
        root.innerHTML = `<div class="qbox"><h2>🛡️ 建立角色</h2><p class="sub">選一個職業（之後可以在結算畫面重選）</p><div class="cls">${Object.entries(cls).map(([k, c]) =>
          `<button data-k="${k}"><span class="e">${c.emoji}</span><b>${c.name}</b><small>${c.desc}</small><small>❤️ ${c.hp}　⚔️ ${c.atk}　🛡️ ${c.def}</small></button>`).join('')}</div>
          <input id="nm" maxlength="8" placeholder="勇者名（不要寫真名）" style="font-size:1.1rem;padding:10px;border-radius:12px;border:2px solid var(--line);width:220px">
          <div style="margin-top:10px"><button class="btn" id="go" disabled>開始冒險 ▶</button></div></div>`;
        root.querySelectorAll('.cls button').forEach(b => b.onclick = () => { sel = b.dataset.k; root.querySelectorAll('.cls button').forEach(x => x.classList.toggle('sel', x === b)); root.querySelector('#go').disabled = false; });
        root.querySelector('#go').onclick = () => { me = { cls: sel, name: (root.querySelector('#nm').value.trim() || '無名勇者').slice(0, 8), lv: 1, exp: 0, gear: [] }; Save.set('rpg', me); battle(); };
        KEY.pad = null;
      }
      function battle() {
        const c = cls[me.cls], g = me.gear.reduce((a, x) => (a[x.stat] = (a[x.stat] || 0) + x.val, a), {});
        const st = { hp: Math.round((c.hp + C.growHp * (me.lv - 1)) * (1 + (g.hp || 0) / 100)), atk: Math.round((c.atk + C.growAtk * (me.lv - 1)) * (1 + (g.atk || 0) / 100)), def: Math.round((c.def + C.growDef * (me.lv - 1)) * (1 + (g.def || 0) / 100)) };
        S.hp = S.hpMax = st.hp;
        const bAtk = Math.round(C.bossAtk * (1 + 0.1 * S.idx) * S.m.atkMul), bDef = Math.round(C.bossDef * (1 + 0.1 * S.idx));
        const hit = combo => Math.max(1, Math.round(st.atk * (1 + 0.15 * (combo - 1)) - bDef));
        let bossMax = 0; for (let k = 1; k <= C.hitsToWin; k++) bossMax += hit(k); let boss = bossMax;
        S.hudExtra = () => `<div class="hpbox"><img src="${S.st.img}" alt=""><div class="bar mon"><i style="width:${boss / bossMax * 100}%"></i><em>${esc(S.st.boss)} ${boss} / ${bossMax}</em></div></div><span class="pill">${c.emoji} ${esc(me.name)} Lv.${me.lv}</span>`;
        root.innerHTML = `<div class="scene" style="background-image:url('${S.st.bg}')"><span class="hero" style="font-size:5rem;bottom:20px">${c.emoji}</span><img class="mon" id="mon" src="${S.st.img}" alt=""></div>
          <div class="gear">${me.gear.length ? me.gear.map(x => `<span class="q${x.q}">${x.icon} ${esc(x.name)} +${x.val}% ${x.stat === 'atk' ? '攻' : x.stat === 'def' ? '防' : '血'}</span>`).join('') : '<span>還沒有裝備：打贏魔王會掉寶！</span>'}</div>
          <div class="qbox">${timeBar(S)}<div class="qtext" id="qt"></div><div id="hint"></div><div class="ansdisp" id="ad"></div><div id="padh"></div></div>`;
        const scene = root.querySelector('.scene'), mon = root.querySelector('#mon');
        S.hud();
        const pad = Pad(S, root.querySelector('#padh'), root.querySelector('#ad'), submit); let q;
        function next() { if (S.ended) return; q = S.gen(); root.querySelector('#qt').textContent = q.q + ' = ?'; root.querySelector('#hint').innerHTML = hint(S, q); pad.reset(q); S.startQ(() => submit(null), '#tbar'); }
        function submit(v) {
          if (S.locked || S.ended || S.paused) return;
          const secs = S.secs(); S.stopQ(); const ok = v != null && S.same(v, q.ans); S.record(q, ok, v, secs);
          if (ok) {
            let d = hit(S.combo), tag = '';
            if (me.cls === 'assassin' && Math.random() < C.critRate) { d *= 2; tag = ' 爆擊！'; }
            if (me.cls === 'mage' && S.combo % 3 === 0) { d = Math.round(d * C.mageBurst); tag = ' 🔥大魔法！'; }
            boss = Math.max(0, boss - d); mon.classList.remove('shake'); void mon.offsetWidth; mon.classList.add('shake');
            S.pop(scene, '−' + d + tag, '#c0504d', '60%', '25%'); S.hud();
            if (boss <= 0) return win();
            S.afterAnswer(true, next);
          } else {
            let d = Math.max(1, Math.round(bAtk * (1 + 0.2 * (S.wrongStreak - 1)) - st.def)), tag = '';
            if (me.cls === 'paladin' && Math.random() < C.blockRate) { d = Math.round(d / 2); tag = ' 🛡️格擋'; }
            if (me.cls === 'berserker') { const h = Math.round(st.hp * C.rageHeal); S.hp = Math.min(S.hpMax, S.hp + h); tag += ' 💢狂怒回血 +' + h; }
            S.hp = Math.max(0, S.hp - d); S.pop(scene, '−' + d + tag, '#c0504d', '10%', '25%'); S.hud();
            S.explain(q, v, () => S.hp <= 0 ? S.finish(false) : S.afterAnswer(false, next), wrongTitle(v));
          }
        }
        function win() {
          // 經驗、升級
          const exp = C.expWin + S.correct * C.expPerOk; me.exp += exp; let up = 0;
          while (me.exp >= C.expNeed * me.lv) { me.exp -= C.expNeed * me.lv; me.lv++; up++; }
          // 掉寶：中心品質依答對率，機率 90／9／0.7／0.3＝離中心 0／1／2／3 階（鐵律 7）
          const acc = S.correct / Math.max(1, S.total), center = acc >= .9 ? 3 : acc >= .8 ? 2 : 1;
          const r = Math.random() * 100, off = r < 90 ? 0 : r < 99 ? 1 : r < 99.7 ? 2 : 3;
          const qd = Math.max(1, Math.min(4, center + (Math.random() < .5 ? -off : off)));
          const kinds = [['atk', '⚔️', '劍'], ['def', '🛡️', '盾'], ['hp', '💍', '戒指']], k = kinds[R(0, 2)];
          const item = { stat: k[0], icon: k[1], q: qd, val: C.gearVal[qd - 1], name: ['普通', '精良', '稀有', '傳說'][qd - 1] + k[2] };
          me.gear = me.gear.filter(x => x.stat !== item.stat || x.val > item.val); if (!me.gear.some(x => x.stat === item.stat)) me.gear.push(item);
          Save.set('rpg', me);
          S.note = `${c.emoji} ${esc(me.name)} 經驗 +${exp}${up ? `，升到 <b>Lv.${me.lv}</b>！` : ''}<br>掉落：<b class="q${qd}" style="border:2px solid;border-radius:8px;padding:0 6px">${item.icon} ${item.name} +${item.val}%</b>（同部位只留最好的）<br><button class="btn ghost" style="margin-top:6px" onclick="Save.set('rpg',null);alert('下一場會重新選職業')">換職業</button>`;
          S.finish(true);
        }
        next();
      }
    }
  };
  const iD = MODULES.findIndex(m => m.id === 'D'); if (iD >= 0) MODULES[iD] = Dmod; else MODULES.push(Dmod);
})();
