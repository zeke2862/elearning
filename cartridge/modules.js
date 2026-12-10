/* =========================================================
 * 遊戲模組（部門/10 玩法庫的原型 A、B、C、F、G）
 * 每個模組只認得 Session（S）與教材的 gen()；換教材不用改模組。
 * ========================================================= */
(function () {
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const timeBar = S => S.m.timer ? '<div class="bar time" id="tbar" style="max-width:520px;margin:0 auto 8px"><i style="width:100%"></i><em></em></div>' : '';
  const hintBox = (S, q) => S.m.hint && q.hint ? `<div class="hintline">🐱 小老師提示：${esc(q.hint)}</div>` : '';
  const flash = (img, src, back, ms) => { if (!img) return; img.src = src; setTimeout(() => { img.src = back; }, ms || 600); };

  /* ---------- 數字鍵盤（手機大按鈕＋實體鍵盤）---------- */
  function Pad(S, host, disp, onSubmit) {
    let val = '', q = null;
    const show = () => { disp.textContent = val.replace(/-/g, '−') || ' '; };
    const press = k => {
      if (S.locked || S.ended || S.paused) return;
      if (k === 'ok') { if (val !== '' && val !== '-') onSubmit(val.replace(/-/g, '−')); return; }
      if (k === 'del') val = val.slice(0, -1);
      else if (k === '-') { if (!val) val = '-'; }
      else if (k === '…') { if (val && !val.includes('…') && val !== '-') val += '…'; }
      else if (val.replace(/[-…]/g, '').length < 9) val += k;
      show();
    };
    function render() {
      const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
      const extra = [];
      if (q && q.neg) extra.push(['-', '−']);
      if (q && q.hasRem) extra.push(['…', '餘']);
      host.innerHTML = '<div class="pad">' + keys.map(k => `<button data-k="${k}">${k}</button>`).join('') +
        extra.map(e => `<button data-k="${e[0]}">${e[1]}</button>`).join('') +
        '<button data-k="del">⌫</button><button class="go" data-k="ok">確定 ✔</button></div>';
      host.querySelectorAll('button').forEach(b => b.onclick = () => press(b.dataset.k));
    }
    KEY.pad = e => {
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') press('del');
      else if (e.key === 'Enter') press('ok');
      else if (e.key === '-' && q && q.neg) press('-');
      else if ((e.key === '.' || e.key === 'r') && q && q.hasRem) press('…');
    };
    return { reset(nq) { const re = !q || !!q.neg !== !!nq.neg || !!q.hasRem !== !!nq.hasRem; q = nq; val = ''; show(); if (re || !host.firstChild) render(); } };
  }

  /* ---------- 四選一按鈕（B、G 共用）---------- */
  function Choices(host, q, onPick) {
    const opts = shuffle([q.ans].concat(q.wrong));
    host.innerHTML = '<div class="choices">' + opts.map((o, i) => `<button data-i="${i}"><small style="color:#aaa;font-size:.8rem">${i + 1}</small> ${esc(FMT(o))}</button>`).join('') + '</div>';
    const btns = [...host.querySelectorAll('button')];
    btns.forEach((b, i) => b.onclick = () => onPick(opts[i], b, btns));
    KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= btns.length && !btns[n - 1].classList.contains('gone')) btns[n - 1].click(); };
    return { opts, btns };
  }

  const MODULES = [];

  /* =========================================================
   * A 連擊打怪：答對造成傷害，連擊越高越痛；怪物血量＝剛好連對 10 題
   * ========================================================= */
  MODULES.push({
    id: 'A', code: 'A', name: '連擊打怪', emoji: '⚔️', src: '加減乘除四則負數勇者、分數運算大冒險、勇者試煉',
    desc: '輸入答案攻擊魔王！連續答對傷害越來越高，答錯魔王會回血。',
    fits: ['計算型', '練熟・練速度', '勇者系列原版玩法'],
    start(S, root) {
      S.mhp = S.monHpMax;
      S.hudExtra = () => `<div class="hpbox"><img src="${S.st.img}" alt=""><div class="bar mon"><i style="width:${S.mhp / S.monHpMax * 100}%"></i><em>${esc(S.st.boss)} ${S.mhp} / ${S.monHpMax}</em></div></div>`;
      root.innerHTML = `<div class="scene" style="background-image:url('${S.st.bg}')"><img class="hero" id="hero" src="${S.pack.heroImg}" alt="勇者"><img class="mon" id="mon" src="${S.st.img}" alt="${esc(S.st.boss)}"></div>
        <div class="qbox">${timeBar(S)}<div class="qtext" id="qt"></div><div id="hint"></div><div class="ansdisp" id="ad"></div><div id="padh"></div></div>`;
      const hero = root.querySelector('#hero'), mon = root.querySelector('#mon'), scene = root.querySelector('.scene');
      let q;
      const pad = Pad(S, root.querySelector('#padh'), root.querySelector('#ad'), submit);
      function next() {
        if (S.ended) return;
        q = S.gen();
        root.querySelector('#qt').textContent = q.q + ' = ?';
        root.querySelector('#hint').innerHTML = hintBox(S, q);
        pad.reset(q); S.startQ(() => submit(null), '#tbar');
      }
      function submit(v) {
        if (S.locked || S.ended || S.paused) return;
        const secs = S.secs(); S.stopQ();
        const ok = v != null && S.same(v, q.ans);
        S.record(q, ok, v, secs);
        if (ok) {
          const d = S.dmg(S.combo); S.mhp = Math.max(0, S.mhp - d);
          flash(hero, S.pack.heroAtk, S.pack.heroImg, 700);
          mon.classList.remove('shake'); void mon.offsetWidth; mon.classList.add('shake');
          S.pop(scene, '−' + d + (S.combo > 1 ? `（${S.combo} 連擊）` : ''), '#c0504d', '62%', '30%');
          S.hud();
          if (S.mhp <= 0) return S.finish(true);
          S.afterAnswer(true, () => setTimeout(next, 300));
        } else {
          const hd = S.hurt(); S.mhp = Math.min(S.monHpMax, S.mhp + S.heal);
          flash(hero, S.pack.heroHurt, S.pack.heroImg, 800);
          S.pop(scene, '−' + hd, '#c0504d', '12%', '30%'); S.pop(scene, '+' + S.heal, '#2e8b57', '70%', '20%');
          S.hud();
          S.explain(q, v, () => S.hp <= 0 ? S.finish(false) : S.afterAnswer(false, next), v == null ? '⏰ 時間到了，我們一起看一次' : null);
        }
      }
      next();
    }
  });

  /* =========================================================
   * B 四選一封印：一局 10 題，誘答是常見錯誤；答對點亮封印
   * ========================================================= */
  MODULES.push({
    id: 'B', code: 'B', name: '四選一封印', emoji: '🔮', src: '數靈召喚師 JB2、國文勇者學院',
    desc: '四個答案裡只有一個對！其他三個都是同學常犯的錯。點亮 10 道封印打倒魔王。',
    fits: ['概念型', '容易混淆', '誘答＝常見錯誤'],
    start(S, root) {
      const N = CFG.seal.questions; let i = 0, elim = CFG.seal.eliminate, q, res = [];
      S.hudExtra = () => { const left = N - S.correct; return `<div class="hpbox"><img src="${S.st.img}" alt=""><div class="bar mon"><i style="width:${left / N * 100}%"></i><em>封印 ${S.correct} / ${N}</em></div></div>`; };
      root.innerHTML = `<div class="scene" style="background-image:url('${S.st.bg}')"><img class="hero" id="hero" src="${S.pack.heroImg}" alt=""><img class="mon" id="mon" src="${S.st.img}" alt=""></div>
        <div class="qbox"><div class="seals" id="seals"></div>${timeBar(S)}<div class="qtext" id="qt"></div><div id="hint"></div><div id="ch"></div>
        <div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost" id="elim">✂️ 刪去法（剩 <span>${elim}</span>）</button></div></div>`;
      const hero = root.querySelector('#hero'), mon = root.querySelector('#mon'), scene = root.querySelector('.scene');
      const seals = () => root.querySelector('#seals').innerHTML = Array.from({ length: N }, (_, k) => `<i class="${res[k] === true ? 'ok' : res[k] === false ? 'no' : ''} ${k === i ? 'cur' : ''}">${res[k] === true ? '✦' : res[k] === false ? '✕' : k + 1}</i>`).join('');
      let cur;
      root.querySelector('#elim').onclick = () => {
        if (!cur || elim <= 0 || S.locked) return;
        elim--; root.querySelector('#elim span').textContent = elim;
        cur.btns.filter((b, k) => !S.same(cur.opts[k], q.ans)).slice(0, 2).forEach(b => b.classList.add('gone'));
      };
      function next() {
        if (S.ended) return;
        if (i >= N) return S.finish(S.hp > 0);
        q = S.gen(); seals();
        root.querySelector('#qt').textContent = q.q + ' = ?';
        root.querySelector('#hint').innerHTML = hintBox(S, q);
        cur = Choices(root.querySelector('#ch'), q, pick);
        S.startQ(() => pick(null), '#tbar');
      }
      function pick(v, btn, btns) {
        if (S.locked || S.ended || S.paused || res[i] !== undefined) return;
        const secs = S.secs(); S.stopQ();
        const ok = v != null && S.same(v, q.ans);
        S.record(q, ok, v, secs); res[i] = ok; i++;
        cur.btns.forEach((b, k) => { if (S.same(cur.opts[k], q.ans)) b.classList.add('right'); });
        if (btn && !ok) btn.classList.add('wrong');
        seals(); S.hud();
        if (ok) {
          flash(hero, S.pack.heroAtk, S.pack.heroImg, 700);
          S.pop(scene, '✦ 封印 +1', '#e0a100', '58%', '25%');
          S.afterAnswer(true, () => setTimeout(next, 650));
        } else {
          const hd = S.hurt(); flash(hero, S.pack.heroHurt, S.pack.heroImg, 800);
          S.pop(scene, '−' + hd, '#c0504d', '12%', '30%'); S.hud();
          setTimeout(() => S.explain(q, v, () => S.hp <= 0 ? S.finish(false) : S.afterAnswer(false, next), v == null ? '⏰ 時間到了，我們一起看一次' : null), 400);
        }
      }
      next();
    }
  });

  /* =========================================================
   * C 機關拼圖：答對一題揭開一塊石板，全部揭開見到魔王（沒有血量）
   * ========================================================= */
  MODULES.push({
    id: 'C', code: 'C', name: '機關拼圖', emoji: '🧩', src: '減法勇者（金字塔機關）',
    desc: '石板後面藏著魔王！每答對一題就翻開一塊，翻完 9 塊就破解機關。沒有血量，慢慢想。',
    fits: ['步驟型', '低年級友善', '沒有扣血壓力'],
    start(S, root) {
      S.noHp = true;
      const n = CFG.puzzle.size, N = n * n, order = shuffle([...Array(N).keys()]); let opened = 0, q;
      S.hudExtra = () => `<span class="pill">🧩 已翻開 ${opened} / ${N}</span>`;
      root.innerHTML = `<div class="qbox"><div class="puz" id="puz" style="grid-template-columns:repeat(${n},1fr);background-image:url('${S.st.img}'),url('${S.st.bg}');background-size:contain,cover;background-repeat:no-repeat;background-position:center"></div>
        ${timeBar(S)}<div class="qtext" id="qt"></div><div id="hint"></div><div class="ansdisp" id="ad"></div><div id="padh"></div></div>`;
      const puz = root.querySelector('#puz');
      puz.innerHTML = Array.from({ length: N }, (_, k) => `<div>${['🗿', '⚙️', '🔒'][k % 3]}</div>`).join('');
      const tiles = [...puz.children];
      const pad = Pad(S, root.querySelector('#padh'), root.querySelector('#ad'), submit);
      function next() {
        if (S.ended) return;
        q = S.gen(); root.querySelector('#qt').textContent = q.q + ' = ?';
        root.querySelector('#hint').innerHTML = hintBox(S, q);
        pad.reset(q); S.startQ(() => submit(null), '#tbar');
      }
      function submit(v) {
        if (S.locked || S.ended || S.paused) return;
        const secs = S.secs(); S.stopQ();
        const ok = v != null && S.same(v, q.ans);
        S.record(q, ok, v, secs);
        if (ok) { tiles[order[opened++]].classList.add('open'); S.hud(); if (opened >= N) return S.finish(true); S.afterAnswer(true, () => setTimeout(next, 350)); }
        else { S.hud(); S.explain(q, v, () => S.afterAnswer(false, next), v == null ? '⏰ 時間到了，我們一起看一次' : null); }
      }
      next();
    }
  });

  /* =========================================================
   * D 養成對戰：下一版（成本大，需職業、裝備、PvP 雲端）
   * ========================================================= */
  MODULES.push({ id: 'D', code: 'D', name: '養成對戰', emoji: '🛡️', off: true, src: '國一戰略地圖 JB1、打字修仙傳',
    desc: '創角、職業、裝備、和同學對戰。適合國中整冊長期練習，下一版再做。', fits: ['長期整冊', '國中以上'] });

  /* =========================================================
   * F 連連看：左邊算式、右邊答案，配對成功就消掉（每盤之間才休息）
   * ========================================================= */
  MODULES.push({
    id: 'F', code: 'F', name: '算式連連看', emoji: '🔗', src: '生詞大挑戰',
    desc: '先點左邊的算式，再點右邊對應的答案。一盤 5 對、共 2 盤，配錯會被魔王打一下。',
    fits: ['記憶型・辨識型', '快速判斷', '一次看很多題'],
    deferred: true,
    start(S, root) {
      const P = CFG.match.pairs, B = CFG.match.boards; let b = 0, qs, rights, picked = null, done, tried, lastT;
      S.qTime = () => Math.max(10, Math.round(S.st.t * S.m.timeMul * P));
      S.hudExtra = () => `<span class="pill">🔗 第 ${Math.min(b + 1, B)} / ${B} 盤</span>`;
      root.innerHTML = `<div class="scene" style="background-image:url('${S.st.bg}');height:150px"><img class="hero" id="hero" src="${S.pack.heroImg}" alt="" style="height:110px"><img class="mon" src="${S.st.img}" alt="" style="height:120px"></div>
        <div class="qbox">${timeBar(S)}<div id="hint"></div><div class="match" id="mt"></div></div>`;
      const hero = root.querySelector('#hero'), scene = root.querySelector('.scene');
      function board() {
        if (S.ended) return;
        const seen = new Set(); qs = [];
        for (let t = 0; qs.length < P && t < 300; t++) { const q = S.gen(), k = String(q.ans); if (!seen.has(k)) { seen.add(k); qs.push(q); } }
        rights = shuffle(qs.map((q, i) => i)); done = new Set(); tried = new Set(); picked = null;
        root.querySelector('#hint').innerHTML = S.m.hint ? hintBox(S, qs[0]) : '';
        draw(); S.hud(); lastT = 0; S.startQ(timeout, '#tbar');
      }
      function draw() {
        const mt = root.querySelector('#mt'); mt.innerHTML = '';
        qs.forEach((q, i) => {
          const L = document.createElement('button'); L.textContent = q.q; L.className = done.has(i) ? 'done' : picked === i ? 'pick' : '';
          L.disabled = done.has(i); L.onclick = () => { if (S.locked || S.paused) return; picked = i; draw(); };
          const j = rights[i], R = document.createElement('button'); R.textContent = FMT(qs[j].ans); R.className = done.has(j) ? 'done' : '';
          R.disabled = done.has(j); R.onclick = () => choose(j, R);
          mt.appendChild(L); mt.appendChild(R);
        });
      }
      function choose(j, el) {
        if (S.locked || S.ended || S.paused) return;
        if (picked === null) { el.classList.add('oops'); setTimeout(() => el.classList.remove('oops'), 400); return; }
        const i = picked, q = qs[i], ok = j === i || S.same(qs[j].ans, q.ans);
        const now = S.secs(), secs = Math.round((now - lastT) * 10) / 10;
        if (!tried.has(i)) { tried.add(i); S.record(q, ok, qs[j].ans, secs); lastT = now; }
        if (ok) {
          done.add(i); picked = null; draw(); S.hud(); flash(hero, S.pack.heroAtk, S.pack.heroImg, 600);
          if (done.size === P) endBoard();
        } else {
          el.classList.add('oops'); const hd = S.hurt(); flash(hero, S.pack.heroHurt, S.pack.heroImg, 800);
          S.pop(scene, '−' + hd, '#c0504d', '12%', '20%');
          S.explain(q, qs[j].ans, () => { if (S.hp <= 0) return S.finish(false); picked = null; draw(); });
        }
      }
      function timeout() {
        const left = qs.map((q, i) => i).filter(i => !done.has(i));
        left.forEach(i => { if (!tried.has(i)) { tried.add(i); S.record(qs[i], false, null, 0); } });
        S.hud();
        S.explain(qs[left[0]], null, endBoard, `⏰ 時間到！還有 ${left.length} 題沒配對（都記在錯題日誌）`);
      }
      function endBoard() {
        S.stopQ(); b++;
        if (b >= B) return S.finish(S.hp > 0);
        S.between(() => setTimeout(board, 300));
      }
      board();
    }
  });

  /* =========================================================
   * G 射擊：怪物往下掉，答對才開炮；自動鎖定最近的那隻（波次之間才休息）
   * ========================================================= */
  MODULES.push({
    id: 'G', code: 'G', name: '數字射擊', emoji: '🚀', src: 'TypeStrike、鍵位特工',
    desc: '怪物從上面往下掉！自動鎖定最近的那隻，選對答案就開炮。被撞到會扣血。',
    fits: ['記憶型・辨識型', '練速度・反應', '好刺激'],
    deferred: true,
    start(S, root) {
      const G = CFG.shooter, waves = G.waves; let wave = 0, spawned = 0, sinceSpawn = 99, enemies = [], lock = null, last = 0, raf, uid = 0, banner = 0;
      const speed = () => G.speed * (S.mode === 'teach' ? G.teachSlow : 1) / S.m.timeMul * Math.pow(G.speedStep, wave);
      S.hudExtra = () => `<span class="pill">🌊 第 ${Math.min(wave + 1, waves.length)} / ${waves.length} 波</span>`;
      root.innerHTML = `<div class="field" id="fd"><div class="ship">🚀</div></div><div class="qbox"><div class="qtext" id="qt" style="font-size:1.8rem">準備…</div><div id="hint"></div><div id="ch"></div></div>`;
      const fd = root.querySelector('#fd');
      for (let k = 0; k < 40; k++) { const s = document.createElement('i'); s.className = 'star'; s.style.left = Math.random() * 100 + '%'; s.style.top = Math.random() * 100 + '%'; fd.appendChild(s); }
      showBanner('第 1 波');
      function showBanner(t) { const w = document.createElement('div'); w.className = 'wave'; w.textContent = t; fd.appendChild(w); banner = 1.2; setTimeout(() => w.remove(), 1200); }
      function spawn() {
        const e = { id: uid++, q: S.gen(), x: 12 + Math.random() * 76, y: -12, age: 0, el: document.createElement('div') };
        e.el.className = 'enemy'; e.el.innerHTML = `<img src="${S.st.img}" alt=""><b>${esc(e.q.q)}</b>`;
        fd.appendChild(e.el); enemies.push(e); spawned++;
      }
      function relock() {
        const nl = enemies.reduce((m, e) => !m || e.y > m.y ? e : m, null);
        if (nl === lock) return;
        lock = nl; enemies.forEach(e => e.el.classList.toggle('lock', e === lock));
        if (lock) {
          root.querySelector('#qt').textContent = '🎯 ' + lock.q.q + ' = ?';
          root.querySelector('#hint').innerHTML = hintBox(S, lock.q);
          Choices(root.querySelector('#ch'), lock.q, pick);
        } else { root.querySelector('#ch').innerHTML = ''; root.querySelector('#qt').textContent = spawned < waves[wave] ? '下一隻要來了…' : ''; }
      }
      function remove(e, boom) {
        enemies = enemies.filter(x => x !== e);
        if (boom) { const b = document.createElement('div'); b.className = 'boom'; b.textContent = '💥'; b.style.left = e.x + '%'; b.style.top = e.y + '%'; fd.appendChild(b); setTimeout(() => b.remove(), 600); }
        e.el.remove(); if (lock === e) lock = null;
      }
      function pick(v) {
        if (!lock || S.locked || S.ended || S.paused) return;
        const e = lock, ok = S.same(v, e.q.ans);
        S.record(e.q, ok, v, Math.round(e.age * 10) / 10);
        if (ok) {
          const L = document.createElement('div'), h = fd.clientHeight, top = e.y / 100 * h + 40;
          L.className = 'laser'; L.style.left = '50%'; L.style.bottom = '50px'; L.style.height = Math.max(10, h - top - 50) + 'px';
          L.style.transform = `rotate(${Math.atan2((e.x - 50) / 100 * fd.clientWidth, h - top - 50) * 180 / Math.PI}deg)`;
          fd.appendChild(L); setTimeout(() => L.remove(), 200);
          remove(e, true); S.hud(); relock(); checkWave();
        } else {
          const hd = S.hurt(); S.hud(); remove(e, true); relock();
          S.explain(e.q, v, () => S.hp <= 0 ? S.finish(false) : checkWave(), `💥 打歪了！勇者 −${hd}`);
        }
      }
      function checkWave() {
        if (S.ended || spawned < waves[wave] || enemies.length) return;
        wave++; S.hud();
        if (wave >= waves.length) return S.finish(S.hp > 0);
        spawned = 0; sinceSpawn = 99; S.locked = true;   // 波次之間：先看要不要休息，再開下一波
        S.between(() => { S.locked = false; showBanner(`第 ${wave + 1} 波・速度加快！`); });
      }
      function loop(ts) {
        if (S.ended) return;
        const dt = last ? Math.min(0.1, (ts - last) / 1000) : 0; last = ts;
        if (!S.paused && !S.locked) {
          if (banner > 0) banner -= dt;
          else {
            sinceSpawn += dt;
            if (spawned < waves[wave] && (sinceSpawn >= G.spawnGap || !enemies.length)) { spawn(); sinceSpawn = 0; }
            const sp = speed();
            for (const e of enemies.slice()) {
              e.y += sp * dt; e.age += dt;
              if (e.y >= 82) {                      // 撞到太空船
                S.record(e.q, false, null, Math.round(e.age * 10) / 10);
                const hd = S.hurt(); S.hud(); remove(e, true); relock();
                S.explain(e.q, null, () => S.hp <= 0 ? S.finish(false) : checkWave(), `💥 被撞到了！勇者 −${hd}`);
                break;
              }
            }
            enemies.forEach(e => { e.el.style.left = e.x + '%'; e.el.style.top = e.y + '%'; });
            relock();
          }
        }
        raf = requestAnimationFrame(loop);
      }
      S.cleanup = () => cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    }
  });

  window.CART_MODULES = MODULES;
})();
