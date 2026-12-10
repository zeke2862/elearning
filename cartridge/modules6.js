/* =========================================================
 * 遊戲模組（改版第二批）
 *   I 答題賽車（三線道開車：開進正確答案的加速板噴射，開錯打滑；電腦車在路上看得到）
 *   K 一二三木頭人（按住走、紅燈放開；過河跳上正確答案的石頭）
 *   L 蜘蛛絲爬升（判斷對錯跳到左右蜘蛛絲；下面蜘蛛一直追上來）
 *   M 答題大富翁（和 2 個電腦對手輪流擲骰：買地、收過路費、殺價）
 * ========================================================= */
(function () {
  const K = window.CART_KIT, { shuffle, esc, R, lb, put, hint, travel } = K;
  const css = document.createElement('style');
  css.textContent = `
  .road{position:relative;height:min(56vh,440px);overflow:hidden;background-color:#5b5f66;touch-action:none;
    background-image:linear-gradient(90deg,#3f8a3f 0 6%,transparent 6% 94%,#3f8a3f 94%),repeating-linear-gradient(transparent 0 30px,#fff8 30px 60px),repeating-linear-gradient(transparent 0 30px,#fff8 30px 60px);
    background-size:100% 100%,4px 60px,4px 60px;background-position:0 0,35% 0,65% 0;background-repeat:no-repeat,repeat-y,repeat-y}
  .road .car{position:absolute;font-size:2.4rem;transform:translate(-50%,-50%) rotate(90deg);z-index:3}
  .road .car.me{filter:drop-shadow(0 0 6px #ffde59);z-index:4}
  .road .car.boost::after{content:"🔥";position:absolute;right:-26px;top:6px;font-size:1.4rem;transform:rotate(-90deg)}
  .road .car.spin{animation:spin .5s linear infinite}
  @keyframes spin{from{transform:translate(-50%,-50%) rotate(90deg)}to{transform:translate(-50%,-50%) rotate(450deg)}}
  .road .tag{position:absolute;transform:translate(-50%,-160%);font-size:.7rem;color:#fff;background:#0008;border-radius:6px;padding:0 4px;z-index:5;white-space:nowrap}
  .road .pads{position:absolute;left:6%;right:6%;display:flex;transform:translateY(-50%);z-index:2}
  .road .pads b{flex:1;margin:0 4px;text-align:center;background:linear-gradient(#ffe58a,#e0a100);border:3px solid #fff;border-radius:10px;font-size:1.3rem;padding:6px 0;color:#3b3a4a}
  .road .finl{position:absolute;left:6%;right:6%;height:16px;background:repeating-linear-gradient(90deg,#fff 0 16px,#222 16px 32px);transform:translateY(-50%)}
  .mini{position:relative;height:14px;background:#eee6d8;border-radius:99px;margin:6px auto;max-width:520px}
  .mini span{position:absolute;top:-8px;font-size:1rem;transform:translateX(-50%)}
  .rl2{position:relative;height:min(56vh,440px);overflow:hidden;background:linear-gradient(#e8d9b5,#d9c49a);touch-action:none;user-select:none}
  .rl2 .doll{position:absolute;left:50%;transform:translateX(-50%);font-size:3.4rem;z-index:2;transition:transform .3s}
  .rl2 .doll.look{transform:translateX(-50%) scale(1.2)}
  .rl2 .eyes{position:absolute;left:50%;transform:translateX(-50%);font-size:1.6rem;z-index:3}
  .rl2 .river{position:absolute;left:0;right:0;height:46px;background:linear-gradient(#6fb6d9,#4c95c0);transform:translateY(-50%);display:flex;justify-content:space-around;align-items:center}
  .rl2 .river b{min-width:72px;text-align:center;background:#9a8f80;border-radius:40% 45% 40% 50%;padding:6px 8px;color:#fff;font-size:1.15rem;cursor:pointer;box-shadow:0 3px 0 #6b6256}
  .rl2 .river b.lit{background:#7a7064;outline:3px solid #ffde59}
  .rl2 .me{position:absolute;font-size:2.4rem;transform:translate(-50%,-50%);z-index:4;transition:left .25s}
  .rl2 .light{position:absolute;top:8px;left:8px;font-weight:900;padding:4px 12px;border-radius:99px;color:#fff;z-index:5}
  .rl2 .say:empty{display:none}
  .rl2 .say{position:absolute;top:8px;right:8px;font-weight:900;background:#fff;border-radius:12px;padding:4px 10px;z-index:5}
  .rl2.caught{animation:flashr .5s}
  @keyframes flashr{50%{background:#f4a0a0}}
  .walk{min-height:64px;font-size:1.3rem}
  .walk.on{background:var(--ok);color:#fff}
  .silk2{position:relative;height:min(56vh,440px);overflow:hidden;background:linear-gradient(#2c2b4a,#5a4a7a 60%,#7a3a4a);touch-action:none}
  .silk2 .rope{position:absolute;top:0;bottom:0;width:4px;background:#eee;opacity:.8;cursor:pointer}
  .silk2 .rope::before{content:"";position:absolute;left:-40px;right:-40px;top:0;bottom:0}
  .silk2 .lbl{position:absolute;bottom:8px;transform:translateX(-50%);font-size:1.4rem;font-weight:900;color:#fff;background:#0006;border-radius:10px;padding:2px 12px}
  .silk2 .who{position:absolute;font-size:2.4rem;transform:translate(-50%,-50%);transition:left .25s,top .3s;z-index:3}
  .silk2 .spd{position:absolute;left:50%;font-size:3rem;transform:translate(-50%,-50%);z-index:2}
  .silk2 .lotus{position:absolute;left:50%;font-size:2.4rem;transform:translate(-50%,-50%)}
  .silk2 .stmt{position:absolute;top:8px;left:50%;transform:translateX(-50%);background:#fffdf8;border-radius:14px;padding:6px 16px;font-size:1.5rem;font-weight:900;z-index:5;white-space:nowrap}
  .silk2 .gapw{position:absolute;right:8px;top:56px;color:#fff;font-weight:900;background:#c0504d;border-radius:10px;padding:2px 8px;z-index:5}
  .mono-top{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:4px 0}
  .mono-top span{border:2px solid var(--line);border-radius:12px;padding:3px 10px;background:#fff;font-weight:800}
  .mono-top span.turn{border-color:var(--a);background:#fff3ee}
  .board .sq.o0{box-shadow:inset 0 0 0 4px #e07a5f}.board .sq.o1{box-shadow:inset 0 0 0 4px #3d8fb0}.board .sq.o2{box-shadow:inset 0 0 0 4px #e0a100}
  .board .sq .pr{position:absolute;top:1px;left:3px;font-size:.6rem;color:#888}
  .board .sq .lv{position:absolute;top:0;right:2px;font-size:.7rem}
  .board .sq .toks{position:absolute;bottom:-2px;left:0;right:0;text-align:center;font-size:1.1rem;line-height:1}
  .board .mid .choices{grid-template-columns:1fr 1fr;gap:6px;margin:0}
  .board .mid .choices button{min-height:42px;font-size:1.1rem}
  .mlog{max-width:420px;margin:4px auto;font-size:.9rem;color:var(--soft);min-height:1.4em;text-align:center}
  `;
  document.head.appendChild(css);

  /* =========================================================
   * I 答題賽車
   * ========================================================= */
  put({
    id: 'I', code: 'I', name: '答題賽車', emoji: '🏎️', src: '打字賽車',
    desc: '三線道賽車！前面的加速板寫著答案，開進「正確答案」那格就噴射加速，開錯會打滑。路上的電腦車都看得到，超過它們拿第一！',
    fits: ['反應型', '換車道', '有競爭感'],
    start(S, root) {
      const C = CFG.race; S.noHp = true;
      const per = travel(S, C.timeMul) * (S.mode === 'teach' ? C.teachSlow : 1), v0 = 30, gap = v0 * per, L = gap * (C.goal + 1), view = gap * 0.9, LX = [26, 50, 74];
      const me = { d: 0, lane: 1, x: 50, boost: 0, spin: 0 };
      const ai = C.ai.map((f, k) => ({ name: ['小藍', '小綠', '小黃'][k], car: ['🚙', '🚗', '🚕'][k], d: 0, x: LX[k], lane: k, v: v0 * f * (0.96 + Math.random() * 0.08), done: 0 }));
      let boards = [], bi = 0, passed = 0, fin = false, tt = 0;
      S.hudExtra = () => `<span class="pill">🚩 加速板 ${passed} / ${C.goal}</span>`;
      root.innerHTML = `<div class="qtext" id="qt" style="font-size:1.6rem;margin:0 0 6px">準備出發…</div><div class="road" id="rd">
        <span class="car me" id="cme">🏎️</span>${ai.map((a, k) => `<span class="car" id="c${k}">${a.car}</span><span class="tag" id="t${k}">${a.name}</span>`).join('')}</div>
        <div class="mini" id="mini"><span id="mme">🏎️</span>${ai.map((a, k) => `<span id="m${k}">${a.car}</span>`).join('')}<span style="right:-6px;left:auto">🏁</span></div>
        <div id="soft"></div><div id="hint"></div>
        <div class="ctrl"><button id="bl">◀</button><button id="br">▶</button></div><small class="sub" style="display:block;text-align:center">← → 或滑動換車道；手機也可以點路的左半邊／右半邊</small>`;
      const rd = root.querySelector('#rd'), cme = root.querySelector('#cme'), soft = K.soft(root.querySelector('#soft'));
      const fin1 = document.createElement('div'); fin1.className = 'finl'; rd.appendChild(fin1);
      const sy = d => 82 - (d - me.d) / view * 76;       // 世界距離 → 畫面高度 %
      const lane = d => { me.lane = Math.max(0, Math.min(2, me.lane + d)); };
      root.querySelector('#bl').onclick = () => lane(-1); root.querySelector('#br').onclick = () => lane(1);
      rd.addEventListener('pointerdown', e => { const r = rd.getBoundingClientRect(); lane(e.clientX - r.left < r.width / 2 ? -1 : 1); });
      KEY.pad = e => { if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); lane(-1); } if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); lane(1); } };
      K.swipe(rd, d => d === 'L' ? lane(-1) : d === 'R' ? lane(1) : 0);
      function addBoard(i) {
        const q = S.gen(), vals = shuffle([q.ans, q.wrong[0], q.wrong[1]]), el = document.createElement('div');
        el.className = 'pads'; el.innerHTML = vals.map(v => `<b>${lb(v)}</b>`).join(''); rd.appendChild(el);
        boards.push({ i, d: (i + 1) * gap, q, vals, el, age: 0 });
      }
      function pass(b) {
        b.el.remove(); boards = boards.filter(x => x !== b); passed++; bi++;
        const v = b.vals[me.lane], ok = S.same(v, b.q.ans); S.record(b.q, ok, v, Math.round(b.age * 10) / 10);
        if (ok) { me.boost = per * C.nitroT; me.spin = 0; S.pop(rd, '🔥 噴射加速！', '#ffde59', LX[me.lane] + '%', '62%'); }
        else { me.spin = per * C.spinT; me.boost = 0; soft(b.q, v, '💦 開錯加速板，打滑了！'); }
        S.hud(); S.afterAnswer(ok, () => {});
        root.querySelector('#qt').textContent = bi < C.goal ? '下一塊加速板…' : '🏁 衝向終點！';
      }
      S.cleanup = K.Loop(S, dt => {
        tt += dt; me.boost -= dt; me.spin -= dt;
        const v = v0 * (me.boost > 0 ? C.nitro : me.spin > 0 ? C.spinMul : 1);
        me.d += v * dt; me.x += (LX[me.lane] - me.x) * Math.min(1, dt * 10);
        ai.forEach(a => { if (a.d < L) a.d += a.v * dt; else if (!a.done) a.done = 1; if (Math.random() < dt * 0.25) a.lane = R(0, 2); a.x += (LX[a.lane] - a.x) * Math.min(1, dt * 3); });
        if (boards.length === 0 && bi < C.goal && (bi + 1) * gap - me.d < view) addBoard(bi);
        const nb = boards[0];
        if (nb) { nb.age += dt; nb.el.style.top = sy(nb.d) + '%'; root.querySelector('#qt').textContent = '🚩 ' + nb.q.q + ' = ?'; if (nb.age < dt * 1.5) root.querySelector('#hint').innerHTML = hint(S, nb.q); if (me.d >= nb.d) pass(nb); }
        rd.style.backgroundPosition = `0 0,35% ${me.d / view * rd.clientHeight * 0.76}px,65% ${me.d / view * rd.clientHeight * 0.76}px`;
        fin1.style.top = sy(L) + '%';
        cme.style.left = me.x + '%'; cme.style.top = '82%'; cme.classList.toggle('boost', me.boost > 0); cme.classList.toggle('spin', me.spin > 0);
        ai.forEach((a, k) => { const y = sy(a.d), c = root.querySelector('#c' + k), t = root.querySelector('#t' + k); const vis = y > -10 && y < 110 ? '' : 'none';
          c.style.display = t.style.display = vis; c.style.left = t.style.left = a.x + '%'; c.style.top = t.style.top = y + '%'; root.querySelector('#m' + k).style.left = Math.min(100, a.d / L * 100) + '%'; });
        root.querySelector('#mme').style.left = Math.min(100, me.d / L * 100) + '%';
        if (!fin && me.d >= L) {
          fin = true; const rank = 1 + ai.filter(a => a.d >= L).length;
          S.note = `🏁 你是第 <b>${rank}</b> 名衝過終點！${rank === 1 ? '冠軍！🏆' : '答對越多、噴射越多，下次拿第一！'}`; S.finish(true);
        }
      });
    }
  });

  /* =========================================================
   * K 一二三木頭人
   * ========================================================= */
  put({
    id: 'K', code: 'K', name: '一二三木頭人', emoji: '🎎', src: '貓咪木頭人',
    desc: '按住「走」往前走，娃娃喊完「一二三木頭人」轉頭（紅燈）時要放開！走到小河要跳上寫著正確答案的石頭。被娃娃看到在動，就退回上一條河。',
    fits: ['反應型', '要專心看燈號', '低年級友善'],
    start(S, root) {
      const C = CFG.redlight; S.noHp = true;
      const RV = Array.from({ length: C.rivers }, (_, i) => (i + 1) * 100 / (C.rivers + 1)), U = 3.2;
      let p = 0, walking = false, light = 'g', tl = R(C.greenMin, C.greenMax), ri = 0, q = null, vals = [], caught = 0, qAge = 0;
      const warn = S.mode === 'teach' ? C.teachWarn : C.warn;
      S.hudExtra = () => `<span class="pill">🌊 過河 ${ri} / ${C.rivers}</span><span class="pill">👀 被抓 ${caught}</span>`;
      root.innerHTML = `<div class="rl2" id="rl"><span class="light" id="lt"></span><span class="say" id="say"></span>
        <span class="doll" id="doll">🎎</span><span class="eyes" id="eyes"></span>
        ${RV.map((y, i) => `<div class="river" id="rv${i}"><b data-k="0"></b><b data-k="1"></b><b data-k="2"></b></div>`).join('')}<span class="me" id="me">🐱</span></div>
        <div class="qtext" id="qt" style="font-size:1.5rem;min-height:2rem;text-align:center"></div><div id="hint"></div>
        <div class="ctrl"><button class="walk" id="walk" style="max-width:260px">🚶 按住往前走</button></div><small class="sub" style="display:block;text-align:center">電腦：按住空白鍵或 ↑ 走；到河邊按 1～3 或點石頭</small>`;
      const rl = root.querySelector('#rl'), me = root.querySelector('#me'), wb = root.querySelector('#walk');
      const sy = v => 86 - (v - p) * U;
      const setWalk = on => { walking = on && !S.locked && !S.paused; wb.classList.toggle('on', walking); };
      K.hold(wb, setWalk);
      KEY.pad = e => { if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); setWalk(true); } const n = +e.key; if (n >= 1 && n <= 3) pick(n - 1); };
      const up = e => { if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') setWalk(false); };
      document.addEventListener('keyup', up);
      RV.forEach((y, i) => root.querySelectorAll(`#rv${i} b`).forEach(b => b.addEventListener('pointerdown', ev => { ev.preventDefault(); if (i === ri) pick(+b.dataset.k); })));
      function ui() {
        const lt = root.querySelector('#lt'); lt.textContent = light === 'r' ? '🔴 紅燈！不要動' : light === 'w' ? '🟡 一、二、三……' : '🟢 綠燈 快走'; lt.style.background = light === 'r' ? '#c0504d' : light === 'w' ? '#e0a100' : '#2e8b57';
        root.querySelector('#say').textContent = light === 'w' ? '木頭人！' : ''; root.querySelector('#doll').classList.toggle('look', light === 'r'); root.querySelector('#eyes').textContent = light === 'r' ? '👀' : '';
      }
      function ask() {
        q = S.gen(); qAge = 0; vals = shuffle([q.ans, q.wrong[0], q.wrong[1]]);
        root.querySelectorAll(`#rv${ri} b`).forEach((b, k) => { b.innerHTML = lb(vals[k]); b.classList.add('lit'); });
        root.querySelector('#qt').textContent = '🌊 ' + q.q + ' = ?'; root.querySelector('#hint').innerHTML = hint(S, q);
      }
      function back(msg) {
        caught++; rl.classList.remove('caught'); void rl.offsetWidth; rl.classList.add('caught'); setWalk(false);
        if (q) { root.querySelectorAll(`#rv${ri} b`).forEach(b => { b.textContent = ''; b.classList.remove('lit'); }); q = null; root.querySelector('#qt').textContent = ''; }
        p = ri > 0 ? RV[ri - 1] + 2 : 0; S.pop(rl, msg || '👀 被看到了！退回去', '#c0504d', '30%', '40%'); S.hud();
      }
      function pick(k) {
        if (!q || S.locked || S.paused || S.ended) return;
        if (light === 'r') return back('👀 紅燈還在跳！退回去');
        const cq = q, v = vals[k], ok = S.same(v, cq.ans); S.record(cq, ok, v, Math.round(qAge * 10) / 10);
        if (ok) {
          root.querySelectorAll(`#rv${ri} b`).forEach(b => { b.classList.remove('lit'); b.textContent = ''; });
          q = null; p = RV[ri] + 2; ri++; root.querySelector('#qt').textContent = ri >= C.rivers ? '最後衝刺！走到娃娃那裡' : '✨ 過河了！繼續走'; S.hud();
          S.afterAnswer(true, () => {});
        } else {
          S.pop(rl, '💦 撲通！', '#3d8fb0', (20 + k * 30) + '%', '70%'); q = null;
          S.explain(cq, v, () => S.afterAnswer(false, () => { if (!S.ended) ask(); }), '💦 掉進河裡了！');
        }
      }
      const doCleanup = K.Loop(S, dt => {
        tl -= dt; if (q) qAge += dt;
        if (tl <= 0) { light = light === 'g' ? 'w' : light === 'w' ? 'r' : 'g'; tl = light === 'w' ? warn : light === 'r' ? C.red : R(C.greenMin, C.greenMax); ui(); }
        if (walking && light === 'r') back();
        if (walking && !q) {
          p += C.walk * dt;
          if (ri < C.rivers && p >= RV[ri] - 2) { p = RV[ri] - 2; setWalk(false); ask(); }
          if (p >= 100) { S.note = `🎎 碰到娃娃了！被抓到 ${caught} 次`; return S.finish(true); }
        }
        RV.forEach((y, i) => { root.querySelector('#rv' + i).style.top = sy(y) + '%'; });
        const dy = sy(104); root.querySelector('#doll').style.top = (dy - 6) + '%'; root.querySelector('#eyes').style.top = (dy - 10) + '%';
        me.style.top = '86%'; me.style.left = '50%';
      });
      S.cleanup = () => { doCleanup(); document.removeEventListener('keyup', up); };
      ui();
    }
  });

  /* =========================================================
   * L 蜘蛛絲爬升（是非快判＋被追）
   * ========================================================= */
  put({
    id: 'L', code: 'L', name: '蜘蛛絲爬升', emoji: '🕸️', src: '蜘蛛絲大逃亡、國文密室逃脫',
    desc: '大蜘蛛從下面一直追上來！看上面的算式：對就跳到左邊 ⭕ 絲，錯就跳到右邊 ❌ 絲。判斷正確往上爬一格，錯了往下滑。爬到蓮花就逃脫！',
    fits: ['概念型', '快速判斷', '被追很刺激'],
    start(S, root) {
      const C = CFG.climb; S.noHp = true;
      const spd = 1 / (travel(S, C.timeMul) * C.spiderMul) * (S.mode === 'teach' ? 0.5 : 1), Uy = 11;
      let h = 0, sp = -C.gap, cam = 0, side = 0, q = null, qAge = 0, wait = 0;
      S.hudExtra = () => `<span class="pill">🕸️ ${h} / ${C.goal}</span>`;
      root.innerHTML = `<div class="silk2" id="sk"><div class="stmt" id="qt"></div><div class="gapw" id="gw"></div>
        <div class="rope" id="r0" style="left:30%"></div><div class="rope" id="r1" style="left:70%"></div>
        <span class="lbl" style="left:30%">⭕ 對</span><span class="lbl" style="left:70%">❌ 錯</span>
        <span class="lotus" id="lo">🪷</span><span class="spd" id="sp">🕷️</span><span class="who" id="who">🧗</span></div>
        <div id="soft"></div><div id="hint"></div>
        <div class="tf"><button id="t1">⭕ 對（←）</button><button id="t2">❌ 錯（→）</button></div>`;
      const sk = root.querySelector('#sk'), soft = K.soft(root.querySelector('#soft'));
      function next() {
        const b = S.gen(), yes = Math.random() < .5, shown = yes ? b.ans : b.wrong[R(0, 2)];
        q = { q: `${b.q} = ${FMT(shown)}`, ans: yes ? '對' : '錯', explain: `${b.q} 的正確答案是 ${FMT(b.ans)}，所以這句「${yes ? '對' : '錯'}」。${b.explain}`, hint: b.hint };
        qAge = 0; root.querySelector('#qt').textContent = q.q + '　？'; root.querySelector('#hint').innerHTML = hint(S, q);
      }
      function pick(v) {
        if (!q || S.locked || S.paused || S.ended) return;
        const cq = q, ok = v === cq.ans; q = null; side = v === '對' ? -1 : 1; S.record(cq, ok, v, Math.round(qAge * 10) / 10);
        if (ok) { h++; S.pop(sk, '⬆ 往上爬！', '#5be08a', side < 0 ? '20%' : '60%', '50%'); }
        else { h = Math.max(0, h - C.slip); soft(cq, v, '✘ 判斷錯了，滑下來！'); }
        S.hud(); S.afterAnswer(ok, () => {});
        if (h >= C.goal) { S.note = '🪷 爬到蓮花了，成功逃脫！'; return S.finish(true); }
        wait = 0.3;
      }
      root.querySelector('#t1').onclick = () => pick('對'); root.querySelector('#t2').onclick = () => pick('錯');
      root.querySelector('#r0').onclick = () => pick('對'); root.querySelector('#r1').onclick = () => pick('錯');
      KEY.pad = e => { if (e.key === 'ArrowLeft' || e.key === 'o' || e.key === '1') pick('對'); if (e.key === 'ArrowRight' || e.key === 'x' || e.key === '2') pick('錯'); };
      K.swipe(sk, d => d === 'L' ? pick('對') : d === 'R' ? pick('錯') : 0);
      S.cleanup = K.Loop(S, dt => {
        if (q) qAge += dt; if (!q && wait > 0) { wait -= dt; if (wait <= 0) next(); }
        sp += spd * dt; cam += (h - cam) * Math.min(1, dt * 4);
        const y = v => 66 - (v - cam) * Uy;
        root.querySelector('#who').style.top = y(h) + '%'; root.querySelector('#who').style.left = side < 0 ? '30%' : side > 0 ? '70%' : '50%';
        root.querySelector('#sp').style.top = (y(sp) + 8) + '%'; root.querySelector('#lo').style.top = y(C.goal + 0.6) + '%';
        const g = h - sp; root.querySelector('#gw').textContent = g < 1.5 ? '⚠️ 蜘蛛快追到了！' : '';
        if (sp >= h - 0.15) { S.note = '🕷️ 被蜘蛛追到了……判斷再快一點！'; S.finish(false); }
      });
      next();
    }
  });

  /* =========================================================
   * M 答題大富翁：你和 2 個電腦對手輪流擲骰
   * ========================================================= */
  put({
    id: 'M', code: 'M', name: '答題大富翁', emoji: '🎲', src: '文心大富翁 3D',
    desc: '和兩個電腦對手輪流擲骰子！停在空地答對就能買地；停到自己的地答對可以加蓋；停到別人的地答對能殺價（只付一半過路費）。8 回合後比誰最有錢！',
    fits: ['綜合複習', '運氣＋實力', '回合制對戰'],
    start(S, root) {
      const C = CFG.monopoly; S.noHp = true;
      const ring = []; for (let c = 0; c < 5; c++) ring.push([0, c]); for (let r = 1; r < 5; r++) ring.push([r, 4]); for (let c = 3; c >= 0; c--) ring.push([4, c]); for (let r = 3; r >= 1; r--) ring.push([r, 0]);
      const type = i => i === 0 ? 's' : i === 4 || i === 12 ? 'x' : i === 8 ? 'c' : 'l';
      const price = i => C.price + i * C.priceStep, rent = i => Math.round(price(i) * C.rentRate * own[i].lv);
      const P = [{ name: '你', tok: '🧑‍🚀', cash: C.cash, at: 0 }, { name: '小藍', tok: '🤖', cash: C.cash, at: 0 }, { name: '小狐', tok: '🦊', cash: C.cash, at: 0 }];
      const own = {}; let turn = 0, round = 1, q = null, busy = false;
      const DIE = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
      S.hudExtra = () => `<span class="pill">🔄 第 ${Math.min(round, C.rounds)} / ${C.rounds} 回合</span>`;
      root.innerHTML = `<div class="qbox"><div class="mono-top" id="mt"></div><div class="board" id="bd"></div><div class="mlog" id="lg"></div></div>`;
      const bd = root.querySelector('#bd'), lg = root.querySelector('#lg');
      const log = t => { lg.innerHTML = t; };
      const top = () => root.querySelector('#mt').innerHTML = P.map((p, k) => `<span class="${k === turn ? 'turn' : ''}" style="color:${['#e07a5f', '#3d8fb0', '#b58300'][k]}">${p.tok} ${p.name} 💰${p.cash}</span>`).join('');
      function draw(mid) {
        bd.innerHTML = ring.map(([r, c], i) => {
          const o = own[i], t = type(i);
          return `<div class="sq t-${t === 'x' ? 'x' : t === 'c' ? 'c' : t === 's' ? 's' : 'q'} ${o ? 'o' + o.p : ''}" style="grid-row:${r + 1};grid-column:${c + 1}">
            ${t === 's' ? '🏁<small>起點</small>' : t === 'x' ? '❓' : t === 'c' ? '🎁' : o ? '' : `<span class="pr">$${price(i)}</span>`}${o ? `<span class="lv">${'🏠'.repeat(o.lv)}</span>` : ''}
            <span class="toks">${P.filter(p => p.at === i).map(p => p.tok).join('')}</span></div>`;
        }).join('') + `<div class="mid" id="mid">${mid}</div>`;
        top();
      }
      function move(pi, n, done) {
        let k = 0; const p = P[pi];
        const t = setInterval(() => {
          if (S.paused) return;
          p.at = (p.at + 1) % ring.length; k++; if (p.at === 0) { p.cash += C.pass; S.pop(bd, `${p.tok} 經過起點 +$${C.pass}`, '#2e8b57', '30%', '10%'); }
          draw(`<div class="dice">${DIE[n - 1]}</div>${p.tok} 走 ${n} 步`); if (k >= n) { clearInterval(t); setTimeout(done, 300); }
        }, 240);
      }
      /* ---------- 你的回合 ---------- */
      function myTurn() {
        if (S.ended) return; busy = false;
        draw(`<b>輪到你了！</b><div class="dice">🎲</div><button class="btn" id="roll">擲骰子</button>`);
        root.querySelector('#roll').onclick = roll; KEY.pad = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); roll(); } };
      }
      function roll() { if (busy || S.locked || S.paused) return; busy = true; KEY.pad = null; const n = R(1, 6); move(0, n, () => land()); }
      function land() {
        const i = P[0].at, t = type(i), o = own[i];
        if (t === 's') { log('🏁 停在起點，休息一下'); return endTurn(); }
        if (t === 'c') { const g = R(C.chest[0], C.chest[1]); P[0].cash += g; log(`🎁 寶箱：撿到 $${g}！`); return endTurn(); }
        if (t === 'x') return ask('❓ 機會：答對拿 $' + C.chance, ok => { if (ok) { P[0].cash += C.chance; log(`❓ 答對！拿到 $${C.chance}`); } else log('❓ 機會沒把握住'); });
        if (!o) {
          if (P[0].cash < price(i)) { log('💸 錢不夠買這塊地'); return endTurn(); }
          return ask(`🏞️ 空地 $${price(i)}：答對就買下`, ok => { if (ok) { P[0].cash -= price(i); own[i] = { p: 0, lv: 1 }; log(`🏠 買下這塊地！之後別人停到要付你過路費`); } else log('沒買成，下次再來'); });
        }
        if (o.p === 0) {
          if (o.lv >= C.maxLv) { log('🏘️ 你的地已經蓋滿了'); return endTurn(); }
          const cost = Math.round(price(i) * C.upCost);
          return ask(`🏗️ 自己的地：答對花 $${cost} 加蓋一層`, ok => { if (ok && P[0].cash >= cost) { P[0].cash -= cost; o.lv++; log(`🏗️ 加蓋成功！過路費變 $${rent(i)}`); } else log(ok ? '錢不夠加蓋' : '這次沒加蓋'); });
        }
        const r = rent(i), owner = P[o.p];
        return ask(`💰 這是${owner.name}的地，過路費 $${r}：答對殺價成一半`, ok => { const pay = ok ? Math.round(r / 2) : r; P[0].cash -= pay; owner.cash += pay; log(ok ? `🤝 殺價成功，只付 $${pay}` : `付了 $${pay} 給${owner.name}`); });
      }
      function ask(title, then) {
        q = S.gen(); const opts = K.opts(q), cq = q;
        draw(`<b style="font-size:.85rem">${title}</b><div class="qtext" style="font-size:1.4rem;margin:2px 0">${esc(q.q)} = ?</div>${hint(S, q)}<div class="choices" id="ch">${opts.map((o, k) => `<button data-k="${k}">${lb(o)}</button>`).join('')}</div>`);
        const pick = k => {
          if (!q || S.locked || S.paused) return; KEY.pad = null; q = null;
          const ok = S.same(opts[k], cq.ans); S.record(cq, ok, opts[k], S.secs()); then(ok); top();
          if (ok) { S.pop(bd, '✔ 答對！', '#2e8b57', '40%', '45%'); S.afterAnswer(true, () => setTimeout(endTurn, 500)); }
          else S.explain(cq, opts[k], () => S.afterAnswer(false, endTurn));
        };
        root.querySelectorAll('#ch button').forEach(b => b.onclick = () => pick(+b.dataset.k));
        KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= 4) pick(n - 1); };
        S.startQ(null);
      }
      /* ---------- 電腦的回合 ---------- */
      function aiTurn(pi) {
        const p = P[pi]; draw(`<b>${p.tok} ${p.name} 的回合</b><div class="dice">🎲</div>`);
        setTimeout(() => {
          const n = R(1, 6);
          move(pi, n, () => {
            const i = p.at, t = type(i), o = own[i];
            if (t === 'c') { const g = R(C.chest[0], C.chest[1]); p.cash += g; log(`${p.tok} ${p.name} 開寶箱拿 $${g}`); }
            else if (t === 'x') { if (Math.random() < C.aiSkill) { p.cash += C.chance; log(`${p.tok} ${p.name} 機會答對 +$${C.chance}`); } else log(`${p.tok} ${p.name} 機會答錯了`); }
            else if (t === 'l' && !o) { if (p.cash >= price(i) && Math.random() < C.aiBuy) { p.cash -= price(i); own[i] = { p: pi, lv: 1 }; log(`${p.tok} ${p.name} 買下一塊地`); } else log(`${p.tok} ${p.name} 路過空地`); }
            else if (t === 'l' && o.p === pi) { const cost = Math.round(price(i) * C.upCost); if (o.lv < C.maxLv && p.cash >= cost && Math.random() < .5) { p.cash -= cost; o.lv++; log(`${p.tok} ${p.name} 加蓋了房子`); } else log(`${p.tok} ${p.name} 回到自己的地`); }
            else if (t === 'l') { const r = Math.random() < C.aiSkill ? Math.round(rent(i) / 2) : rent(i); p.cash -= r; P[o.p].cash += r; log(o.p === 0 ? `💰 ${p.tok} ${p.name} 停到你的地，付你 $${r}！` : `${p.tok} ${p.name} 付 $${r} 給${P[o.p].name}`); if (o.p === 0) S.pop(bd, `+$${r}`, '#2e8b57', '40%', '40%'); }
            else log(`${p.tok} ${p.name} 停在起點`);
            top(); setTimeout(endTurn, 900);
          });
        }, 600);
      }
      function endTurn() {
        if (S.ended) return;
        turn = (turn + 1) % P.length;
        if (turn === 0) { round++; S.hud(); if (round > C.rounds) return finish(); }
        top(); turn === 0 ? myTurn() : aiTurn(turn);
      }
      function finish() {
        const worth = k => P[k].cash + Object.entries(own).filter(([, o]) => o.p === k).reduce((s, [i, o]) => s + Math.round(price(+i) * (1 + (o.lv - 1) * C.upCost) * 0.8), 0);
        const rank = P.map((p, k) => [worth(k), k]).sort((a, b) => b[0] - a[0]);
        const my = 1 + rank.findIndex(r => r[1] === 0);
        S.note = `🏆 最後排名：${rank.map(([w, k], j) => `${j + 1}. ${P[k].tok}${P[k].name} $${w}`).join('　')}<br>你是第 <b>${my}</b> 名！`;
        S.finish(true);
      }
      myTurn();
    }
  });
})();
