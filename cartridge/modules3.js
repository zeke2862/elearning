/* =========================================================
 * 遊戲模組（第三批）
 *   P 群島冒險（來源：國文群島冒險、國文勇者學院的浮島）
 *   Q 探索撿書頁（來源：問道劍塚）
 *   R 多選找全部（來源：因數挑戰賽）
 * 只借「玩法」，不複製學生作品的程式與素材（學生原檔不動）。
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
  .sea{position:relative;height:min(52vh,420px);border-radius:18px;overflow:hidden;
    background:radial-gradient(ellipse at 30% 30%,#bfe6f5,transparent 60%),radial-gradient(ellipse at 70% 80%,#8fd0ea,transparent 60%),#6cbfe0}
  .sea .wave{position:absolute;color:#fff8;font-size:1.2rem;pointer-events:none}
  .isle{position:absolute;transform:translate(-50%,-50%);border:none;background:none;text-align:center;min-width:90px;min-height:90px}
  .isle .land{display:block;width:84px;height:62px;margin:0 auto;border-radius:50% 46% 52% 48%;background:radial-gradient(circle at 40% 35%,#f8e7b6,#d9b878);box-shadow:0 5px 0 #b8975a, 0 0 0 6px #ffffff55;font-size:2rem;line-height:62px}
  .isle b{display:block;font-size:.85rem;background:#fffdf8;border-radius:99px;padding:2px 8px;margin-top:4px;white-space:nowrap}
  .isle.done .land{background:radial-gradient(circle at 40% 35%,#d8f3c8,#88c27a);box-shadow:0 5px 0 #5f9a52,0 0 0 6px #fff9}
  .isle.lock{filter:grayscale(1) opacity(.55);cursor:not-allowed}
  .isle .stamp{position:absolute;top:-6px;right:-4px;font-size:1.5rem}
  .boat{position:absolute;font-size:2rem;transform:translate(-50%,-80%);transition:left .6s,top .6s;z-index:3;pointer-events:none}
  .npc{display:flex;gap:12px;align-items:center;background:#fff;border:2px solid var(--line);border-radius:16px;padding:10px 14px;margin:8px auto;max-width:640px}
  .npc .face{font-size:2.6rem}
  .dots{display:flex;gap:6px;justify-content:center;margin:6px 0}
  .dots i{width:22px;height:22px;border-radius:50%;border:2px solid #c9bda6;background:#fff;font-style:normal;font-size:.75rem;display:grid;place-items:center}
  .dots i.ok{background:#bfe8c9;border-color:var(--ok)}.dots i.no{background:#f6d0cc;border-color:var(--bad)}
  .maze .danger{box-shadow:inset 0 0 0 3px #c0504d;animation:shake .4s infinite}
  .maze.caught{animation:flashr .5s}
  .maze{display:grid;gap:2px;width:100%;max-width:560px;margin:6px auto;background:#a9c98a;border-radius:14px;padding:4px;touch-action:none}
  .maze div{aspect-ratio:1;border-radius:5px;display:grid;place-items:center;font-size:clamp(.9rem,3.2vw,1.5rem)}
  .maze .w{background:#6b8f4e}.maze .f{background:#c7dfa9}
  .multi{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px;max-width:680px;margin:10px auto}
  .multi button{min-height:64px;border-radius:16px;border:3px solid var(--line);background:#fff;font-size:1.3rem;font-weight:800;box-shadow:0 3px 0 #e2d7c4;position:relative}
  .multi button.on{border-color:var(--b);background:#e3f1f7}
  .multi button.on::after{content:"✔";position:absolute;top:4px;right:8px;color:var(--b)}
  .multi button.good{border-color:var(--ok);background:#e1f3e7}
  .multi button.miss{border-color:#e0a100;background:#fff3d6}
  .multi button.bad{border-color:var(--bad);background:#fbe4e2}
  `;
  document.head.appendChild(css);

  /* 四選一（P 用）*/
  function choices(host, q, onPick) {
    const opts = shuffle([q.ans].concat(q.wrong));
    host.innerHTML = '<div class="choices">' + opts.map((o, i) => `<button><small style="color:#aaa;font-size:.8rem">${i + 1}</small> ${esc(FMT(o))}</button>`).join('') + '</div>';
    const bs = [...host.querySelectorAll('button')];
    bs.forEach((b, i) => b.onclick = () => onPick(opts[i]));
    KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= bs.length) bs[n - 1].click(); };
  }

  /* =========================================================
   * P 群島冒險：划船到各個島，找島上的 NPC 答題拿島章；集滿才能上魔王島
   * ========================================================= */
  MODULES.push({
    id: 'P', code: 'P', name: '群島冒險', emoji: '🏝️', src: '國文群島冒險、國文勇者學院（浮島）',
    desc: '划船去每一座島，島上的居民會出 3 題，答對 2 題就拿到島章。集滿島章，魔王島才會出現！',
    fits: ['單元複習', '可以自己選順序', '有探險感'],
    deferred: true,
    start(S, root) {
      const C = CFG.islands;
      const NPC = [['🧙', '島上的魔法師'], ['🧜', '海灣的人魚'], ['🦜', '會說話的鸚鵡'], ['🧑‍🌾', '果園的農夫'], ['🐢', '老海龜'], ['🤖', '燈塔機器人']];
      const POS = [[18, 28], [48, 18], [80, 30], [22, 74], [55, 62], [84, 72]];
      const isles = Array.from({ length: C.count }, (_, i) => ({ name: ['貝殼島', '椰子島', '燈塔島', '珊瑚島', '彩虹島', '火山島'][i], npc: NPC[i], pos: POS[i], done: false }));
      const boss = { name: '魔王島', boss: true, pos: [50, 42], done: false, npc: ['👹', S.st.boss] };
      let boat = [50, 90], cur = null, qi = 0, got = 0, res = [];
      S.hudExtra = () => `<span class="pill">🏅 島章 ${isles.filter(x => x.done).length} / ${isles.length}</span>`;
      function map() {
        KEY.pad = null; S.stopQ();
        const all = isles.every(x => x.done);
        root.innerHTML = `<div class="sea" id="sea">${Array.from({ length: 12 }, () => `<span class="wave" style="left:${R(2, 95)}%;top:${R(2, 95)}%">〰️</span>`).join('')}
          ${isles.concat(all ? [boss] : []).map((x, i) => `<button class="isle ${x.done ? 'done' : ''}" data-i="${x.boss ? 'b' : i}" style="left:${x.pos[0]}%;top:${x.pos[1]}%">
            <span class="land">${x.boss ? '<img src="' + S.st.img + '" style="height:56px;vertical-align:middle" alt="">' : x.npc[0]}</span><b>${x.done ? '🏅 ' : ''}${esc(x.name)}</b></button>`).join('')}
          <span class="boat" id="boat" style="left:${boat[0]}%;top:${boat[1]}%">⛵</span></div>
          <p class="center sub">${all ? '👹 魔王島出現了！划過去打倒魔王！' : '點一座島，划船過去。'}</p>`;
        root.querySelectorAll('.isle').forEach(b => b.onclick = () => { if (S.locked || S.paused) return; const x = b.dataset.i === 'b' ? boss : isles[+b.dataset.i]; if (x.done) return; sail(x); });
        S.hud();
      }
      function sail(x) {
        boat = x.pos.slice(); root.querySelector('#boat').style.left = boat[0] + '%'; root.querySelector('#boat').style.top = boat[1] + '%';
        setTimeout(() => visit(x), 650);
      }
      function visit(x) {
        cur = x; qi = 0; got = 0; res = [];
        root.innerHTML = `<div class="npc"><span class="face">${x.boss ? '<img src="' + S.st.img + '" style="height:64px" alt="">' : x.npc[0]}</span>
          <div><b>${esc(x.npc[1])}</b>：${x.boss ? '你竟然集滿了島章！答對 ' + C.bossNeed + ' 題才能打倒我！' : '想要我的島章嗎？' + C.perIsle + ' 題答對 ' + C.need + ' 題就給你！'}</div></div>
          <div class="dots" id="dots"></div><div class="qbox">${timeBar(S)}<div class="qtext" id="qt"></div><div id="hint"></div><div id="ch"></div></div>
          <div class="row" style="justify-content:center"><button class="btn ghost" id="back">⛵ 先離開這座島</button></div>`;
        root.querySelector('#back').onclick = () => { if (!S.locked) map(); };
        ask();
      }
      const total = () => cur.boss ? C.bossQ : C.perIsle, need = () => cur.boss ? C.bossNeed : C.need;
      function dots() { root.querySelector('#dots').innerHTML = Array.from({ length: total() }, (_, k) => `<i class="${res[k] === true ? 'ok' : res[k] === false ? 'no' : ''}">${res[k] === true ? '✔' : res[k] === false ? '✘' : k + 1}</i>`).join(''); }
      let q;
      function ask() {
        if (S.ended) return; dots();
        q = S.gen(); root.querySelector('#qt').textContent = window.CART_KIT.ask(q); root.querySelector('#hint').innerHTML = hint(S, q);
        choices(root.querySelector('#ch'), q, pick); S.startQ(() => pick(null), '#tbar');
      }
      function pick(v) {
        if (S.locked || S.ended || S.paused) return;
        const secs = S.secs(); S.stopQ(); const ok = v != null && S.same(v, q.ans); S.record(q, ok, v, secs);
        res[qi++] = ok; if (ok) got++; dots(); S.hud();
        const go = () => {
          if (got >= need()) return win();
          if (got + (total() - qi) < need()) return lose();
          ask();
        };
        if (ok) setTimeout(go, 350); else { if (cur.boss) S.hurt(); S.hud(); S.explain(q, v, () => S.hp <= 0 ? S.finish(false) : go(), wrongTitle(v)); }
      }
      function win() {
        cur.done = true; S.hud();
        if (cur.boss) return S.finish(true);
        S.explain({ q: cur.name, ans: '🏅 拿到島章！', explain: `${cur.npc[1]}：答得好！這是我的島章，收好喔。` }, null, () => S.between(map), '🎉 過關！');
      }
      function lose() {
        S.explain({ q: cur.name, ans: `要答對 ${need()} 題`, explain: `${cur.npc[1]}：差一點點！休息一下，等等再來挑戰我吧。` }, null, () => S.between(map), '😅 這次沒拿到島章');
      }
      map();
    }
  });

  /* =========================================================
   * Q 探索撿書頁：在地圖上走動，撿起散落的書頁就答一題；小心遊蕩的執念魔
   * ========================================================= */
  MODULES.push({
    id: 'Q', code: 'Q', name: '探索撿書頁', emoji: '📜', src: '問道劍塚',
    desc: '用方向鍵（手機按按鈕或滑動）在森林裡走，撿到散落的書頁就答一題，答對才能收進背包。小心！執念魔會慢慢追著你跑，被抓到會扣血、還會被搶走一頁書頁！',
    fits: ['探索型', '自己決定路線', '有冒險感'],
    start(S, root) {
      const C = CFG.explore, W = C.w, H = C.h;
      const grid = []; for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) grid.push(r === 0 || c === 0 || r === H - 1 || c === W - 1 || (r % 2 === 0 && c % 2 === 0 && Math.random() < .55) ? 1 : 0);
      const at = (r, c) => grid[r * W + c];
      const free = () => { for (;;) { const r = R(1, H - 2), c = R(1, W - 2); if (!at(r, c) && !(r === me[0] && c === me[1]) && !pages.some(p => p[0] === r && p[1] === c) && !mons.some(m => m.r === r && m.c === c)) return [r, c]; } };
      let me = [1, 1], pages = [], mons = [], got = 0, q, asking = null, inv = 0;
      grid[1 * W + 1] = 0; grid[1 * W + 2] = 0; grid[2 * W + 1] = 0;
      for (let i = 0; i < C.pages; i++) pages.push(free());
      for (let i = 0; i < C.monsters; i++) { const [r, c] = free(); mons.push({ r, c }); }
      S.hudExtra = () => `<span class="pill">📜 書頁 ${got} / ${C.pages}</span>`;
      root.innerHTML = `<div class="maze" id="mz" style="grid-template-columns:repeat(${W},1fr)"></div>
        <div class="ctrl"><button data-d="L">◀</button><button data-d="U">▲</button><button data-d="D">▼</button><button data-d="R">▶</button></div>
        <div class="qbox" id="ask" style="display:none">${timeBar(S)}<div class="qtext" id="qt"></div><div id="hint"></div><div class="ansdisp" id="ad"></div><div id="padh"></div></div>`;
      const mz = root.querySelector('#mz');
      function draw() {
        mz.innerHTML = grid.map((w, i) => {
          const r = Math.floor(i / W), c = i % W;
          let t = w ? '🌲' : '';
          if (pages.some(p => p[0] === r && p[1] === c)) t = '📜';
          const near = !w && mons.some(m => Math.abs(m.r - r) + Math.abs(m.c - c) === 1 && me[0] === r && me[1] === c);
          if (mons.some(m => m.r === r && m.c === c)) t = '👻';
          if (me[0] === r && me[1] === c) t = inv > 0 ? '😵' : '🧑‍🎓';
          return `<div class="${w ? 'w' : 'f'}${near ? ' danger' : ''}">${t}</div>`;
        }).join('');
      }
      const D = { L: [0, -1], R: [0, 1], U: [-1, 0], D: [1, 0] };
      function move(k) {
        if (asking || S.locked || S.paused || S.ended) return;
        const d = D[k]; if (!d) return; const n = [me[0] + d[0], me[1] + d[1]];
        if (at(n[0], n[1])) return; me = n; touch(); draw();
        const pi = pages.findIndex(p => p[0] === me[0] && p[1] === me[1]);
        if (pi >= 0) ask(pi);
      }
      function touch() {
        if (inv > 0) return;
        const m = mons.find(m => m.r === me[0] && m.c === me[1]);
        if (m) {                                         // Eric 12-11：被抓到要有感——扣血、搶走一頁、鬼退回遠處
          const d = S.hurt(); inv = C.inv; let lost = '';
          if (got > 0) { got--; pages.push(free()); lost = '，被搶走一頁書頁！'; }
          S.hud(); mz.classList.remove('caught'); void mz.offsetWidth; mz.classList.add('caught');
          S.pop(mz, `👻 抓到你了 −${d}${lost}`, '#c0504d', '20%', '40%');
          let best = null, bd = -1; for (let k = 0; k < 30; k++) { const [r, c] = free(); const dd = Math.abs(r - me[0]) + Math.abs(c - me[1]); if (dd > bd) { bd = dd; best = [r, c]; } }
          m.r = best[0]; m.c = best[1];
          if (S.hp <= 0) S.finish(false);
        }
      }
      root.querySelectorAll('.ctrl button').forEach(b => b.onclick = () => move(b.dataset.d));
      const walkKeys = e => { const m = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D', a: 'L', d: 'R', w: 'U', s: 'D' }[e.key]; if (m) { e.preventDefault(); move(m); } };
      KEY.pad = walkKeys;
      let sx, sy; mz.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      mz.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null; if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return; move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U')); }, { passive: true });

      /* 撿到書頁：數字鍵盤作答 */
      let val = '';
      const disp = () => { root.querySelector('#ad').textContent = val.replace(/-/g, '−') || ' '; };
      const keys = '1234567890'.split('').concat(S.ch.id === 'neg' || S.ch.neg ? ['-'] : [], S.st.remRate ? ['…'] : []);
      root.querySelector('#padh').innerHTML = '<div class="pad">' + keys.map(k => `<button data-k="${k}">${k === '-' ? '−' : k === '…' ? '餘' : k}</button>`).join('') + '<button data-k="del">⌫</button><button class="go" data-k="ok">確定 ✔</button></div>';
      const press = k => {
        if (!asking || S.locked || S.paused) return;
        if (k === 'ok') { if (val && val !== '-') answer(val.replace(/-/g, '−')); return; }
        if (k === 'del') val = val.slice(0, -1); else if (k === '-') { if (!val) val = '-'; } else if (k === '…') { if (val && !val.includes('…')) val += '…'; } else if (val.length < 9) val += k;
        disp();
      };
      root.querySelectorAll('#padh button').forEach(b => b.onclick = () => press(b.dataset.k));
      const askKeys = e => { if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('del'); else if (e.key === 'Enter') press('ok'); else if (e.key === '-') press('-'); else if (e.key === '.' || e.key === 'r') press('…'); };
      function ask(pi) {
        asking = { pi }; q = S.gen(); val = ''; disp();
        root.querySelector('#ask').style.display = ''; root.querySelector('.ctrl').style.display = 'none';
        root.querySelector('#qt').textContent = '📜 ' + window.CART_KIT.ask(q); root.querySelector('#hint').innerHTML = hint(S, q);
        KEY.pad = askKeys; S.startQ(() => answer(null), '#tbar');
        root.querySelector('#ask').scrollIntoView({ block: 'nearest' });
      }
      function close() { asking = null; root.querySelector('#ask').style.display = 'none'; root.querySelector('.ctrl').style.display = ''; KEY.pad = walkKeys; draw(); }
      function answer(v) {
        if (!asking || S.locked || S.ended || S.paused) return;
        const secs = S.secs(); S.stopQ(); const ok = v != null && S.same(v, q.ans); S.record(q, ok, v, secs);
        if (ok) {
          pages.splice(asking.pi, 1); got++; S.hud(); close();
          if (got >= C.pages) return S.finish(S.hp > 0);
          S.afterAnswer(true, () => {});
        } else {
          pages[asking.pi] = free();                     // 答錯：書頁被風吹到別的地方
          S.hud(); S.explain(q, v, () => { close(); S.afterAnswer(false, () => {}); }, v == null ? '⏰ 時間到，書頁被風吹走了' : '🍃 書頁被風吹到別的地方了');
        }
      }
      /* 執念魔慢慢亂走 */
      let acc = 0, last = 0, raf;
      const loop = ts => {
        if (S.ended) return; const dt = last ? Math.min(.1, (ts - last) / 1000) : 0; last = ts;
        if (!S.paused && !S.locked && !asking) {
          if (inv > 0) inv -= dt;
          acc += dt;
          if (acc >= (S.mode === 'teach' ? C.monStepTeach : C.monStep * S.m.timeMul)) {
            acc = 0;
            // 執念魔慢慢追玩家（走最短路；偶爾亂晃一步，才有機會甩掉牠）
            const dist = Array(W * H).fill(-1), qu = [me[0] * W + me[1]]; dist[qu[0]] = 0;
            while (qu.length) { const i = qu.shift(), r = Math.floor(i / W), c = i % W; Object.values(D).forEach(d => { const j = (r + d[0]) * W + c + d[1]; if (!at(r + d[0], c + d[1]) && dist[j] < 0) { dist[j] = dist[i] + 1; qu.push(j); } }); }
            mons.forEach(m => {
              const ds = shuffle(Object.values(D)).filter(d => !at(m.r + d[0], m.c + d[1]) && !mons.some(o => o !== m && o.r === m.r + d[0] && o.c === m.c + d[1]));
              if (!ds.length) return;
              const d = Math.random() < C.wander ? ds[0] : ds.sort((a, b) => dist[(m.r + a[0]) * W + m.c + a[1]] - dist[(m.r + b[0]) * W + m.c + b[1]])[0];
              m.r += d[0]; m.c += d[1];
            });
            touch(); draw();
          }
        }
        raf = requestAnimationFrame(loop);
      };
      S.cleanup = () => cancelAnimationFrame(raf);
      draw(); raf = requestAnimationFrame(loop);
    }
  });

  /* =========================================================
   * R 多選找全部：一盤有好幾張算式卡，把「答案正確」的全部找出來
   * ========================================================= */
  MODULES.push({
    id: 'R', code: 'R', name: '多選找全部', emoji: '🔍', src: '因數挑戰賽',
    desc: '每一盤有好幾張算式卡，有的算對、有的算錯。把「算對的」全部點出來，一張都不能漏、也不能多！',
    fits: ['概念型', '驗算・找錯', '要細心'],
    start(S, root) {
      const C = CFG.multi; let b = 0, cards, pick;
      S.qTime = () => Math.max(10, Math.round(S.st.t * S.m.timeMul * C.cards * C.timeMul));
      S.hudExtra = () => `<span class="pill">🔍 第 ${Math.min(b + 1, C.boards)} / ${C.boards} 盤</span>`;
      root.innerHTML = `<div class="qbox">${timeBar(S)}<div class="qtext" style="font-size:1.4rem">哪些算式<b style="color:var(--ok)">算對了</b>？全部點出來！</div><div id="hint"></div>
        <div class="multi" id="mt"></div><div class="row" style="justify-content:center"><button class="btn green" id="ok">✔ 選好了</button></div></div>`;
      function board() {
        if (S.ended) return;
        const nRight = R(C.minRight, C.maxRight); pick = new Set();
        cards = Array.from({ length: C.cards }, (_, i) => { const q = S.gen(), yes = i < nRight; return { q, yes, shown: yes ? q.ans : q.wrong[R(0, 2)] }; });
        cards = shuffle(cards); draw(); root.querySelector('#hint').innerHTML = hint(S, cards[0].q); S.hud();
        S.startQ(() => submit(true), '#tbar');
      }
      function draw(reveal) {
        const mt = root.querySelector('#mt');
        mt.innerHTML = cards.map((c, i) => `<button data-i="${i}" class="${reveal ? (c.yes && pick.has(i) ? 'good' : c.yes ? 'miss' : pick.has(i) ? 'bad' : '') : pick.has(i) ? 'on' : ''}">${esc(c.q.q)} = ${esc(FMT(c.shown))}</button>`).join('');
        if (!reveal) mt.querySelectorAll('button').forEach(bt => bt.onclick = () => { if (S.locked || S.paused) return; const i = +bt.dataset.i; pick.has(i) ? pick.delete(i) : pick.add(i); bt.classList.toggle('on', pick.has(i)); });
      }
      KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= cards.length) root.querySelectorAll('#mt button')[n - 1].click(); if (e.key === 'Enter') submit(); };
      root.querySelector('#ok').onclick = () => submit();
      function submit(timeout) {
        if (S.locked || S.ended || S.paused) return;
        const secs = S.secs(); S.stopQ();
        const right = cards.map((c, i) => c.yes === pick.has(i)), allOk = right.every(Boolean) && !timeout;
        const bq = { q: cards.filter(c => c.yes).map(c => c.q.q + ' = ' + FMT(c.shown)).join('、'), ans: cards.filter(c => c.yes).length + ' 張算對',
          explain: cards.map((c, i) => `${right[i] ? '✔' : '✘'} ${c.q.q} = ${FMT(c.shown)}：${c.yes ? '算對了' : '算錯了，正確是 ' + FMT(c.q.ans)}`).join('；') };
        S.record(bq, allOk, timeout ? null : `${pick.size} 張`, secs);
        draw(true); S.hud();
        const next = () => { b++; if (b >= C.boards) return S.finish(true); S.afterAnswer(allOk, board); };
        if (allOk) setTimeout(next, 900);
        else {
          const miss = cards.find((c, i) => !right[i]) || cards[0];
          setTimeout(() => S.explain({ q: `${miss.q.q} = ${FMT(miss.shown)}`, ans: miss.yes ? '這張算對了（要選）' : '這張算錯了（不要選）', explain: `${miss.q.q} 的正確答案是 ${FMT(miss.q.ans)}。${miss.q.explain}` },
            null, next, timeout ? '⏰ 時間到！看一下哪裡漏了' : `🔍 有 ${right.filter(x => !x).length} 張判斷不對（黃色＝漏選、紅色＝多選）`), 700);
        }
      }
      board();
    }
  });
})();
