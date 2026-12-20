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
        root.querySelector('#qt').textContent = window.CART_KIT.ask(q);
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
        for (let t = 0; qs.length < P && t < 300; t++) {
          const q = S.gen();
          // 配對題（pairs）：一題就是一整盤，左邊、右邊直接拿來用
          if (q.type === 'pairs' && !qs.length) { q.pairs.slice(0, P).forEach(([l, r]) => { if (!seen.has(String(r))) { seen.add(String(r)); qs.push({ q: l, ans: r, explain: `${l}：${r}。${q.explain || ''}`, _ch: q._ch, _st: q._st, concept: l }); } }); continue; }
          if (q.type === 'pairs') continue;
          const k = String(q.ans); if (!seen.has(k)) { seen.add(k); qs.push(q); }
        }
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


  window.CART_MODULES = MODULES;
})();
