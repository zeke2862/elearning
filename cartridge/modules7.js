/* =========================================================
 * 遊戲模組（改版第三批）
 *   N 密室逃脫（房間裡到處點，找紙條、解題得到數字，轉密碼鎖開門）
 *   T 修仙突破（點繞著你轉的靈氣珠吸收修為；雷劫時點對閃電擋下來）
 *   U 恢復真身（拿魔法海綿在正確答案的髒污上來回刷）
 *   D 養成對戰（看魔王下一招，選攻擊／技能／防禦／治療，再答題施展）
 * ========================================================= */
(function () {
  const K = window.CART_KIT, { shuffle, esc, R, lb, put, hint, travel } = K;
  const css = document.createElement('style');
  css.textContent = `
  .room3{position:relative;height:min(52vh,400px);border-radius:16px;overflow:hidden;background:linear-gradient(#6b5545 0 62%,#4a3a30 62%);touch-action:manipulation}
  .room3 .ob{position:absolute;transform:translate(-50%,-50%);font-size:2.6rem;background:none;border:none;cursor:pointer;filter:drop-shadow(0 3px 2px #0006);transition:transform .15s}
  .room3 .ob:hover{transform:translate(-50%,-50%) scale(1.12)}
  .room3 .ob.done{opacity:.45}.room3 .ob.nope{animation:shake .35s}
  .room3 .door{position:absolute;right:3%;top:16%;width:20%;height:58%;background:linear-gradient(#8a5a3a,#6a4228);border:4px solid #3a2618;border-radius:8px 8px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-weight:900;gap:4px}
  .room3 .deco{position:absolute;top:10%;font-size:2rem;opacity:.85;pointer-events:none}
  .room3 .door .ord{font-size:1.3rem;background:#0006;border-radius:8px;padding:2px 6px}
  .room3 .say{position:absolute;left:50%;top:6px;transform:translateX(-50%);background:#fff;border-radius:12px;padding:3px 12px;font-weight:800;z-index:5;white-space:normal;width:max-content;max-width:92%;box-sizing:border-box;text-align:center;line-height:1.3;word-break:break-word}
  .clues{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}
  .clues span{background:#f6ecd2;border-radius:8px;padding:4px 10px;font-weight:800;box-shadow:0 2px 0 #0002}
  .dials{display:flex;gap:10px;justify-content:center;align-items:center;margin:6px 0}
  .dials .dl{display:flex;flex-direction:column;align-items:center;gap:2px}
  .dials .dl button{width:52px;height:34px;border-radius:10px;border:2px solid var(--line);background:#fff;font-size:1rem}
  .dials .dl i{width:52px;height:56px;border-radius:10px;background:#222;color:#ffde59;font-style:normal;font-size:2rem;font-weight:900;display:grid;place-items:center}
  .notepop{position:absolute;inset:0;background:#0007;display:grid;place-items:center;z-index:20}
  .notepop .pp{background:#f6ecd2;border-radius:14px;padding:14px;width:min(92%,440px);text-align:center;transform:rotate(-1deg);box-shadow:0 8px 24px #0006}
  .xian2{position:relative;height:min(52vh,400px);border-radius:18px;overflow:hidden;background:radial-gradient(circle at 50% 60%,#fff6d8,#e9dcf5 45%,#c7d5ee);touch-action:manipulation;transition:background .4s}
  .xian2 .env{position:absolute;inset:0;transition:background 1s}
  .xian2::after{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 60%,#8a86b0aa,#3a3560dd 60%,#1e1b38ee);opacity:0;transition:opacity .4s;pointer-events:none;z-index:1}
  .xian2.storm::after{opacity:1}
  .xian2 .sage2{position:absolute;left:50%;top:56%;width:min(290px,64%);aspect-ratio:1/1;transform:translate(-50%,-50%);z-index:2;transition:transform .5s}
  .xian2 .xf{width:100%;height:100%;overflow:visible}
  .xian2 img.xf{object-fit:contain;filter:drop-shadow(0 8px 10px #0005);animation:xfloat 3.2s ease-in-out infinite}
  @keyframes xfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
  .xian2 .flame{transform-origin:100px 125px;animation:xfl 1.6s ease-in-out infinite}
  .xian2 .spin{transform-origin:100px 125px;animation:xsp 12s linear infinite}.xian2 .spin2{transform-origin:100px 125px;animation:xsp 5s linear infinite}
  .xian2 .spark{animation:xsk .9s steps(2) infinite}.xian2 .core{animation:xfl 1s ease-in-out infinite;transform-origin:100px 140px}
  .xian2 .baby{animation:xbb 3s ease-in-out infinite}
  .xian2.evolve .sage2{animation:xev 1.2s}
  @keyframes xfl{50%{transform:scale(1.06)}}@keyframes xsp{to{transform:rotate(360deg)}}@keyframes xsk{50%{opacity:0}}
  @keyframes xbb{0%,100%{transform:translate(150px,70px)}50%{transform:translate(150px,60px)}}
  @keyframes xev{0%{filter:brightness(4) blur(2px)}100%{filter:none}}
  .xian2 .sage{position:absolute;left:50%;top:60%;transform:translate(-50%,-50%);font-size:4rem;z-index:2}
  .xian2 .aura{position:absolute;left:50%;top:60%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#ffe58a99,#ffe58a00 70%);transition:width .5s,height .5s}
  .xian2 .realm{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);background:#3b3a4aee;color:#ffe58a;border-radius:99px;padding:3px 14px;font-weight:900;z-index:3;white-space:nowrap}
  .orb{position:absolute;width:72px;height:72px;margin:-36px 0 0 -36px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:1.2rem;cursor:pointer;z-index:4;user-select:none;
    background:radial-gradient(circle at 35% 30%,#fff,#d9c6ff 45%,#9b7be0);box-shadow:0 0 16px #b08bd6;color:#2b2a3a;transition:transform .35s,opacity .35s}
  .orb small{position:absolute;top:4px;font-size:.65rem;color:#556}
  .orb.eat{left:50%!important;top:60%!important;transform:scale(.2);opacity:0}
  .orb.dark{background:radial-gradient(circle,#555,#111);color:#fff;box-shadow:0 0 16px #000}
  .orb.bolt{border-radius:12px;width:70px;height:58px;margin:-29px 0 0 -35px;background:linear-gradient(#fff9c4,#ffd54a);box-shadow:0 0 18px #fff38a}
  .ladder{display:flex;gap:4px;justify-content:center;flex-wrap:wrap;margin:8px 0}
  .ladder span{padding:3px 9px;border-radius:99px;background:#eee6d8;font-size:.8rem}
  .ladder span.on{background:#ffe58a;font-weight:900}.ladder span.done{background:#d8ecd0}
  .royal2{position:relative;height:min(52vh,400px);border-radius:18px;background:linear-gradient(#f6efe2,#e7dcc6);overflow:hidden;touch-action:none;user-select:none;cursor:none}
  .royal2 .who{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);font-size:min(13rem,38vw);transition:filter .6s;line-height:1}
  .royal2 .dirt{position:absolute;transform:translate(-50%,-50%);width:76px;height:76px;border-radius:46% 54% 50% 44%;background:radial-gradient(circle,#6b4a2b 0 40%,#7d5a38cc 60%,#7d5a3800 72%);display:grid;place-items:center;transition:opacity .3s,transform .3s;z-index:3}
  .royal2 .dirt b{background:#fffdf8;border-radius:10px;padding:1px 8px;font-size:1.1rem;color:#3b3a4a}
  .royal2 .dirt small{position:absolute;top:2px;left:6px;color:#fff;font-size:.7rem}
  .royal2 .dirt.plain b,.royal2 .dirt.plain small{display:none}
  .royal2 .dirt.big{transform:translate(-50%,-50%) scale(1.35);filter:brightness(.7)}
  .royal2 .sponge{position:absolute;font-size:2.4rem;transform:translate(-30%,-30%);pointer-events:none;z-index:6}
  .royal2 .shine{position:absolute;font-size:2rem;animation:pop 1.2s infinite}
  .royal2 .prog{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);width:50%;height:10px;background:#0002;border-radius:99px;overflow:hidden;z-index:6}
  .royal2 .prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#8fd0ff,#5be08a)}
  .arena{position:relative;height:230px;background-size:cover;background-position:center;border-radius:16px 16px 0 0;overflow:hidden}
  .arena .hero{position:absolute;left:10%;bottom:16px;font-size:4.4rem;z-index:2}
  .arena .boss{position:absolute;right:8%;bottom:10px;height:160px;max-width:42%;object-fit:contain;z-index:2}
  .arena .intent{position:absolute;right:8%;top:8px;background:#fffdf8;border:3px solid #c0504d;border-radius:14px;padding:4px 10px;font-weight:900;z-index:3}
  .arena .guard{position:absolute;left:8%;top:8px;background:#e1f3e7;border:2px solid var(--ok);border-radius:12px;padding:2px 8px;font-weight:800;z-index:3}
  .acts{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:560px;margin:8px auto}
  .acts button{min-height:64px;border-radius:14px;border:2px solid var(--line);background:#fff;font-size:1.05rem;font-weight:800;text-align:left;padding:6px 10px;box-shadow:0 3px 0 #e2d7c4}
  .acts button small{display:block;font-weight:400;color:var(--soft);font-size:.78rem}
  .acts button:disabled{opacity:.4}
  .cls{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;margin:10px 0}
  .cls button{border:3px solid var(--line);border-radius:16px;background:#fff;padding:10px;text-align:left;min-height:130px}
  .cls button.sel{border-color:var(--a);background:#fff3ee}
  .cls .e{font-size:2.4rem}.cls small{display:block;color:var(--soft);line-height:1.5}
  .gear{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:6px 0}
  .gear span{border:2px solid var(--line);border-radius:10px;padding:3px 8px;background:#fff;font-size:.85rem}
  .q1{border-color:#9e9e9e!important}.q2{border-color:#3d8fb0!important}.q3{border-color:#b08bd6!important}.q4{border-color:#e0a100!important}
  `;
  document.head.appendChild(css);

  /* 共用：小卡片上的四選一 */
  function choiceCard(host, q, title, onPick) {
    const opts = K.opts(q);
    host.innerHTML = `${title ? `<b>${title}</b>` : ''}<div class="qtext" style="font-size:1.5rem;margin:4px 0">${esc(window.CART_KIT.ask(q))}</div><div class="choices" style="margin:6px 0 0">${opts.map((o, k) => `<button data-k="${k}"><small style="color:#aaa;font-size:.75rem">${k + 1}</small> ${lb(o)}</button>`).join('')}</div>`;
    host.querySelectorAll('.choices button').forEach(b => b.onclick = () => onPick(opts[+b.dataset.k]));
    KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= 4) onPick(opts[n - 1]); };
  }

  /* =========================================================
   * N 密室逃脫（點擊解謎）
   * ========================================================= */
  put({
    id: 'N', code: 'N', name: '密室逃脫', emoji: '🔐', src: '國文密室逃脫、中二數學密室逃脫',
    desc: '房間裡到處點點看！有 3 樣東西藏著彩色紙條，解開紙條上的題目得到一個數字（答案的個位數）。照門上的顏色順序轉好密碼鎖就能開門，逃出 3 個房間！',
    fits: ['解謎探索', '要細心', '有劇情感'],
    deferred: true,
    start(S, root) {
      const C = CFG.escape; S.noHp = true;
      /* 每個房間主題不同（Eric 12-11）：牆壁、地板、裝飾、可以點的東西、門的位置都不一樣 */
      const THEMES = shuffle([
        { name: '古老書房', bg: 'linear-gradient(#6b5545 0 62%,#4a3a30 62%)', deco: ['🪟', '🖼️'], obj: ['📚', '🖋️', '🕰️', '🗄️', '💡', '🪑', '📜', '🌐', '🧾', '🪔', '📦', '🎻'] },
        { name: '奶奶的廚房', bg: 'repeating-linear-gradient(90deg,#f4f1e8 0 22px,#d8e8f0 22px 44px) 0 0/100% 62% no-repeat,repeating-conic-gradient(#e9e2d0 0 25%,#b9ad94 0 50%) 0 0/36px 36px', deco: ['🪟', '🕰️'], obj: ['🍳', '🫖', '🧂', '🥫', '🍞', '🧺', '🥄', '🍯', '🫙', '🧊', '🍎', '🧁'] },
        { name: '神祕實驗室', bg: 'linear-gradient(#35586a 0 62%,#1f3540 62%)', deco: ['🧯', '📡'], obj: ['🧪', '⚗️', '🔬', '🧫', '🧲', '💻', '🔋', '🧬', '🗜️', '🩺', '📟', '⚙️'] },
        { name: '星星兒童房', bg: 'radial-gradient(circle,#fff6 1.5px,transparent 2px) 0 0/28px 28px,linear-gradient(#c98aa0 0 62%,#8a6a5a 62%)', deco: ['🌙', '⭐'], obj: ['🧸', '🛏️', '🪀', '🎨', '🧩', '🪁', '🎈', '📻', '👟', '🪆', '🚂', '🎹'] },
        { name: '玻璃溫室', bg: 'linear-gradient(90deg,#ffffff22 2px,transparent 2px) 0 0/40px 100%,linear-gradient(#8fd3b0 0 62%,#6a5a3a 62%)', deco: ['☀️', '🦋'], obj: ['🪴', '🌵', '🌻', '🪺', '🐞', '🚿', '🧤', '🪣', '🍄', '🌷', '🐌', '🪨'] },
        { name: '海盜船艙', bg: 'repeating-linear-gradient(#5a3a22 0 18px,#4a2e1a 18px 20px) 0 0/100% 62% no-repeat,linear-gradient(#3a2a1a,#2a1d12)', deco: ['🏴‍☠️', '🪟'], obj: ['🗺️', '🧭', '⚓', '🛢️', '🦜', '🪝', '🔭', '💰', '🕯️', '🪙', '🦴', '🎒'] },
      ]);
      const DOORX = [3, 40, 77];
      const COL = ['🔴', '🟢', '🔵'];
      const digit = a => { const n = typeof a === 'number' ? a : parseInt(String(a).replace('−', '-').split('…')[0], 10); return Math.abs(n) % 10; };
      let room = 0, clues, order, dial;
      S.hudExtra = () => `<span class="pill">🚪 房間 ${Math.min(room + 1, C.rooms)} / ${C.rooms}</span>`;
      root.innerHTML = `<div class="room3" id="rm"></div><div class="clues" id="cl"></div>
        <div class="dials" id="dl"></div><div style="text-align:center"><button class="btn" id="open">🔑 開門</button></div><div id="hint"></div>
        <p class="sub" style="text-align:center">密碼＝紙條答案的<b>個位數</b>${S.ch.id === 'neg' || S.ch.neg ? '（負數只看數字）' : ''}${S.st.remRate ? '（有餘數只看商）' : ''}，照門上的顏色順序</p>`;
      const rm = root.querySelector('#rm');
      function newRoom() {
        if (S.ended) return;
        const th = THEMES[room % THEMES.length], dx = DOORX[R(0, 2)];
        const POS = shuffle([22, 42, 62, 82].flatMap(y => [10, 24, 38, 52, 66, 80, 92].map(x => [x + R(-3, 3), y + R(-3, 3)])).filter(([x, y]) => x < dx - 4 || x > dx + 24)).slice(0, 10);
        const objs = shuffle(th.obj).slice(0, POS.length), hide = shuffle([...POS.keys()]).slice(0, 3);
        rm.style.background = th.bg;
        clues = COL.map((c, k) => ({ c, at: hide[k], q: S.gen(), ok: false }));
        order = shuffle(COL); dial = [0, 0, 0];
        rm.innerHTML = `<span class="say" id="say">${th.name}：找出 3 張紙條！</span>${th.deco.map((d, k) => `<span class="deco" style="left:${[6, 30, 64, 90].filter(x => x < dx - 6 || x > dx + 24)[k]}%">${d}</span>`).join('')}<div class="door" style="left:${dx}%;right:auto">🚪<span class="ord">${order.join('')}</span><small>照顏色順序</small></div>` +
          POS.map(([x, y], i) => `<button class="ob" data-i="${i}" style="left:${x}%;top:${y}%">${objs[i]}</button>`).join('');
        rm.querySelectorAll('.ob').forEach(b => b.onclick = () => look(+b.dataset.i, b));
        draw();
      }
      function draw() {
        root.querySelector('#cl').innerHTML = clues.map(c => `<span>${c.c} ${c.ok ? '＝ ' + digit(c.q.ans) : '？'}</span>`).join('');
        root.querySelector('#dl').innerHTML = order.map((c, k) => `<div class="dl"><button data-k="${k}" data-d="1">▲</button><i>${dial[k]}</i><button data-k="${k}" data-d="-1">▼</button><span>${c}</span></div>`).join('');
        root.querySelectorAll('#dl button').forEach(b => b.onclick = () => { if (S.locked) return; const k = +b.dataset.k; dial[k] = (dial[k] + +b.dataset.d + 10) % 10; draw(); });
        S.hud();
      }
      const say = t => { const s = root.querySelector('#say'); if (s) s.textContent = t; };
      function look(i, btn) {
        if (S.locked || S.paused || S.ended || rm.querySelector('.notepop')) return;
        const c = clues.find(x => x.at === i);
        if (!c) { btn.classList.remove('nope'); void btn.offsetWidth; btn.classList.add('nope'); return say(['什麼都沒有……', '這裡空空的', '再找找別的地方'][R(0, 2)]); }
        if (c.ok) return say(`${c.c} 紙條已經解開了：${digit(c.q.ans)}`);
        const pop = document.createElement('div'); pop.className = 'notepop'; pop.innerHTML = `<div class="pp" id="pp"></div>`; rm.appendChild(pop);
        root.querySelector('#hint').innerHTML = hint(S, c.q); S.startQ(null);
        choiceCard(pop.querySelector('#pp'), c.q, `📜 ${c.c} 紙條`, v => {
          if (S.locked) return; KEY.pad = null; pop.remove();
          const ok = S.same(v, c.q.ans); S.record(c.q, ok, v, S.secs());
          if (ok) { c.ok = true; btn.classList.add('done'); say(`${c.c} 的數字是 ${digit(c.q.ans)}！`); draw(); S.afterAnswer(true, () => {}); }
          else { const old = c.q; c.q = S.gen(); S.explain(old, v, () => S.afterAnswer(false, () => {}), '📜 紙條上的字消失了，再點一次換一題'); }
        });
      }
      root.querySelector('#open').onclick = () => {
        if (S.locked || S.ended) return;
        if (clues.some(c => !c.ok)) return say('還有紙條沒解開喔！');
        const want = order.map(col => digit(clues.find(c => c.c === col).q.ans));
        if (want.every((d, k) => d === dial[k])) {
          room++; S.pop(rm, '🔓 門開了！', '#5be08a', '60%', '30%'); S.hud();
          if (room >= C.rooms) { S.note = '🏃 成功逃出所有房間！'; return setTimeout(() => S.finish(true), 700); }
          S.locked = true; setTimeout(() => { S.locked = false; S.between(newRoom); }, 700);
        } else { rm.classList.remove('shake'); void rm.offsetWidth; rm.classList.add('shake'); say('🔒 密碼不對，看看顏色順序！'); }
      };
      newRoom();
    }
  });

  /* 修仙外型與環境（Eric 12-11）：境界越高越厲害——頭髮、氣場、光環、法寶一層一層加上去。
   * 造型是我們自己設計的，不是照抄任何動漫角色。 */
  const XIAN_ENV = [
    'linear-gradient(#bfe3ff,#e8f6ff 55%,#cfe8b0 55%,#a9d08a)',                                                         // 練氣：山腳小院
    'repeating-linear-gradient(90deg,#0000 0 46px,#3f8f4a55 46px 52px),linear-gradient(#cdeccf,#e9f7e4 60%,#9fcf86 60%)', // 築基：竹林
    'linear-gradient(#ffb36b,#ffd9a0 45%,#c98a5a 45% 52%,#8a5a3a 70%)',                                                  // 金丹：夕陽山頂
    'radial-gradient(ellipse at 20% 80%,#fff 0 18%,#0000 19%),radial-gradient(ellipse at 80% 85%,#fff 0 20%,#0000 21%),linear-gradient(#7fb8ff,#dcecff)',  // 元嬰：雲海之上
    'radial-gradient(circle at 80% 18%,#fffbe0 0 6%,#0000 7%),radial-gradient(circle,#fff 1px,#0000 1.5px) 0 0/34px 34px,linear-gradient(#0f1c4a,#2a3f8a)',  // 化神：月夜星空
    'radial-gradient(ellipse at 30% 40%,#ff6bd666,#0000 50%),radial-gradient(ellipse at 70% 60%,#6bb8ff66,#0000 50%),radial-gradient(circle,#fff 1px,#0000 1.5px) 0 0/26px 26px,#1a0f3a',  // 合體：星雲
    'repeating-conic-gradient(from 0deg at 50% 60%,#fff3c455 0 6deg,#0000 6deg 18deg),radial-gradient(circle at 50% 60%,#fff8dc,#ffd76a 50%,#c99a2a)',  // 大乘：天宮金光
    'repeating-conic-gradient(from 0deg at 50% 60%,#ffffff22 0 3deg,#0000 3deg 30deg),radial-gradient(circle,#fff 1px,#0000 1.6px) 0 0/22px 22px,radial-gradient(circle at 50% 60%,#5a3aa0,#120a2a 60%,#000)',  // 飛升：宇宙
  ];
  const XIAN_LOOK = [
    { robe: '#9a9a9a', hair: '#2b2b2b', aura: '#ffffff', glow: 0 },
    { robe: '#4f86c6', hair: '#2b2b2b', aura: '#8fe3ff', glow: 1 },
    { robe: '#c9a03a', hair: '#3a2a10', tip: '#ffd34a', aura: '#ffd34a', glow: 2 },
    { robe: '#7a4fc0', hair: '#f5d76e', aura: '#ffb02e', glow: 3, spiky: 1 },
    { robe: '#2f4f8f', hair: '#dfe9f5', aura: '#5ab0ff', glow: 4, spiky: 2, eyes: '#7fe0ff' },
    { robe: '#8f2f2f', hair: '#ff8a5c', aura: '#ff4a3a', glow: 5, spiky: 2, eyes: '#ffd34a' },
    { robe: '#d8b860', hair: '#fff3c4', aura: '#ffe58a', glow: 6, spiky: 3, eyes: '#fff' },
    { robe: 'url(#stars)', hair: '#ffffff', aura: '#c8a8ff', glow: 7, spiky: 3, eyes: '#fff' },
  ];
  window.__xianSvg = r => xianForm(r);
  window.__xian = r => ({ svg: xianForm(r), env: XIAN_ENV[r] });   // 預覽／測試用
  function xianForm(r) {
    const L = XIAN_LOOK[Math.min(r, XIAN_LOOK.length - 1)], g = L.glow, A = L.aura;
    const spikes = n => { let d = 'M70 68'; const k = 5 + n * 2; for (let i = 0; i <= k; i++) { const x = 70 + i * 60 / k, up = i % 2 ? 0 : (18 + n * 10); d += `L${x} ${52 - up + (i % 2 ? 12 : 0)}`; } return d + 'L130 68Z'; };
    const hair = L.spiky ? `<path d="${spikes(L.spiky)}" fill="${L.hair}"/>` : `<path d="M73 66Q74 40 100 40Q126 40 127 66Q115 52 100 54Q85 52 73 66Z" fill="${L.hair}"/>${L.tip ? `<path d="M80 50Q100 38 120 50" stroke="${L.tip}" stroke-width="6" fill="none"/>` : ''}`;
    return `<svg viewBox="0 0 200 220" class="xf">
      <defs><radialGradient id="au${r}"><stop offset="0" stop-color="${A}" stop-opacity=".9"/><stop offset=".6" stop-color="${A}" stop-opacity=".35"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></radialGradient>
        <pattern id="stars" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#1a1040"/><circle cx="3" cy="4" r="1" fill="#fff"/><circle cx="9" cy="9" r=".7" fill="#c8a8ff"/></pattern></defs>
      <g class="flame"><ellipse cx="100" cy="125" rx="${60 + g * 6}" ry="${80 + g * 9}" fill="url(#au${r})"/>${g >= 3 ? `<path d="M${55 - g * 3} 190Q${60 - g * 2} 100 100 ${20 - g * 4}Q${140 + g * 2} 100 ${145 + g * 3} 190Z" fill="${A}" opacity=".25"/>` : ''}</g>
      ${g >= 4 ? `<g class="spin"><circle cx="100" cy="125" r="${84 + g * 2}" fill="none" stroke="${A}" stroke-width="2" stroke-dasharray="6 10" opacity=".8"/>${[0, 1, 2, 3, 4, 5].map(i => `<text x="${100 + Math.cos(i) * (84 + g * 2)}" y="${129 + Math.sin(i) * (84 + g * 2)}" font-size="12" fill="${A}" text-anchor="middle">☯</text>`).join('')}</g>` : ''}
      ${g >= 6 ? `<circle cx="100" cy="66" r="44" fill="none" stroke="#fff6c8" stroke-width="5" opacity=".9"/><path d="M60 120Q10 80 20 40Q45 90 75 110ZM140 120Q190 80 180 40Q155 90 125 110Z" fill="#fffbe6" opacity=".75" class="wing"/>` : ''}
      ${g >= 5 ? `<g class="spark"><path d="M40 60l10 12-8 4 12 14" stroke="#fff" stroke-width="2.5" fill="none"/><path d="M160 150l-10 12 8 4-12 14" stroke="#fff" stroke-width="2.5" fill="none"/></g>` : ''}
      <ellipse cx="100" cy="186" rx="52" ry="16" fill="${L.robe}" stroke="#0003"/>
      <path d="M70 100Q100 88 130 100L140 180H60Z" fill="${L.robe}" stroke="#0003"/>
      <path d="M72 110Q60 150 88 168M128 110Q140 150 112 168" stroke="${L.robe}" stroke-width="14" fill="none" stroke-linecap="round"/>
      <circle cx="100" cy="166" r="8" fill="#ffd9b3"/>
      ${g >= 2 ? `<circle cx="100" cy="140" r="${6 + g}" fill="#ffd34a" class="core"/>` : ''}
      <rect x="92" y="86" width="16" height="14" fill="#ffd9b3"/>
      <circle cx="100" cy="70" r="27" fill="#ffd9b3"/>
      ${hair}
      <path d="M88 74q4-3 8 0M104 74q4-3 8 0" stroke="${L.eyes || '#333'}" stroke-width="${L.eyes ? 3 : 2}" fill="none"/>${L.eyes ? `<path d="M88 74q4-3 8 0M104 74q4-3 8 0" stroke="${L.eyes}" stroke-width="7" opacity=".35" fill="none"/>` : ''}
      ${g >= 3 ? `<g class="baby" transform="translate(150 70)"><circle r="16" fill="${A}" opacity=".35"/><circle cy="-4" r="7" fill="#fff8e0"/><path d="M-7 2Q0 -2 7 2L6 12H-6Z" fill="#fff8e0"/></g>` : ''}
      ${g >= 6 ? `<g class="spin2">${[0, 1, 2, 3].map(i => `<g transform="rotate(${i * 90} 100 125) translate(100 ${125 - 100})"><path d="M0 -14L3 6H-3Z" fill="#e8f4ff" stroke="#8ab" stroke-width=".8"/><rect x="-5" y="6" width="10" height="2" fill="#c9a03a"/></g>`).join('')}</g>` : ''}
    </svg>`;
  }

  /* =========================================================
   * T 修仙突破（點靈氣珠）
   * ========================================================= */
  put({
    id: 'T', code: 'T', name: '修仙突破', emoji: '🧘', src: '打字修仙傳（五鍵飛升）',
    desc: '（Canva 水彩畫風）打坐時靈氣珠在身邊繞圈，每顆寫著一個答案，點「正確答案」那顆吸收修為！修為滿了要渡雷劫：天上劈下閃電，點對的那道才擋得住。每突破一個境界，外型和修練的地方都會變得更厲害（共 8 種型態）！境界會存起來，下次接著修。',
    fits: ['長期養成', '點移動目標', '高年級喜歡'],
    start(S, root) {
      const C = CFG.cultivate, RL = C.realms;
      let shown = -1, realm = Math.min(Save.get('realm', 0), RL.length - 2), xp = 0, broke = 0, trial = 0, q = null, orbs = [], ang = 0, age = 0, life = 0;
      S.hudExtra = () => `<span class="pill">🧘 ${RL[realm]}</span><span class="pill">⚡ 本關突破 ${broke} / ${C.goal}</span>`;
      root.innerHTML = `<div class="xian2" id="xi"><div class="env" id="env"></div><div class="sage2" id="sg"></div><span class="realm" id="rl"></span><div class="qtop" id="qt"></div></div>
        <div class="ladder" id="ld"></div><div class="bar" style="max-width:520px;margin:4px auto"><i id="xp" style="width:0;background:linear-gradient(90deg,#ffe58a,#e0a100)"></i><em id="xpt"></em></div>
        <div id="hint"></div><small class="sub" style="display:block;text-align:center">點靈氣珠吸收；鍵盤按 1～4</small>`;
      const xi = root.querySelector('#xi');
      function ui() {
        root.querySelector('#rl').textContent = trial ? `⚡ 雷劫 ${trial}/${C.trialLen}：${RL[realm]} → ${RL[realm + 1]}` : `境界：${RL[realm]}`;
        if (shown !== realm) {
          shown = realm; const r = Math.min(realm, XIAN_ENV.length - 1);
          // Canva 水彩圖（xian/c0～c7 人物、b0～b7 場景）；圖不見時自動改用原本的向量畫
          root.querySelector('#sg').innerHTML = `<img class="xf xi" src="xian/c${r}.webp" alt="${RL[r]}" onerror="this.outerHTML=window.__xianSvg(${r})">`;
          root.querySelector('#env').style.background = `url('xian/b${r}.webp') center/cover no-repeat, ${XIAN_ENV[r]}`;
        }
        root.querySelector('#sg').style.transform = `translate(-50%,-50%) scale(${1 + Math.min(1, xp / C.need) * 0.12})`;
        root.querySelector('#ld').innerHTML = RL.map((r, i) => `<span class="${i < realm ? 'done' : i === realm ? 'on' : ''}">${r}</span>`).join('');
        root.querySelector('#xp').style.width = Math.min(100, xp / C.need * 100) + '%'; root.querySelector('#xpt').textContent = `修為 ${Math.min(xp, C.need)} / ${C.need}`;
        xi.classList.toggle('storm', trial > 0); S.hud();
      }
      function next() {
        if (S.ended) return; orbs.forEach(o => o.el.remove()); orbs = [];
        q = S.gen(); age = 0; life = S.m.timer ? (trial ? Math.max(3, S.qTime() * C.trialTime) : S.qTime()) : 0;
        K.opts(q).forEach((v, k) => {
          const el = document.createElement('div'); el.className = 'orb' + (trial ? ' bolt' : ''); el.innerHTML = `<small>${k + 1}</small>${trial ? '⚡' : ''}${lb(v)}`;
          const o = { v, k, el, x: 14 + k * 24 }; el.addEventListener('pointerdown', e => { e.preventDefault(); take(o); }); xi.appendChild(el); orbs.push(o);
        });
        root.querySelector('#qt').textContent = (trial ? '⚡ ' : '') + window.CART_KIT.ask(q); root.querySelector('#hint').innerHTML = trial ? '' : hint(S, q); ui();
      }
      function take(o) {
        if (!q || S.locked || S.paused || S.ended) return;
        const cq = q, ok = S.same(o.v, cq.ans); q = null; S.record(cq, ok, o.v, Math.round(age * 10) / 10);
        if (ok) {
          o.el.classList.add('eat'); orbs.forEach(x => x !== o && (x.el.style.opacity = 0));
          if (trial) {
            if (trial >= C.trialLen) {
              trial = 0; xp = 0; realm = Math.min(RL.length - 1, realm + 1); broke++; Save.set('realm', Math.max(Save.get('realm', 0), realm));
              S.pop(xi, `🎉 突破！${RL[realm]}`, '#e0a100', '25%', '30%'); xi.classList.remove('evolve'); void xi.offsetWidth; xi.classList.add('evolve'); ui();
              if (broke >= C.goal || realm >= RL.length - 1) return setTimeout(() => S.finish(true), 800);
            } else { trial++; S.pop(xi, '⚡ 擋下雷劫！', '#ffe58a', '30%', '40%'); }
          } else {
            const g = C.perOk + C.perCombo * Math.max(0, S.combo - 1); xp += g; S.pop(xi, `+${g} 修為`, '#7a4fc0', '55%', '35%');
            if (xp >= C.need) { trial = 1; S.pop(xi, '⛈️ 雷劫來了！', '#3a3560', '30%', '20%'); }
          }
          ui(); return S.afterAnswer(true, () => setTimeout(next, 400));
        }
        o.el.classList.add('dark'); const hd = S.hurt(), wasTrial = trial > 0;
        if (wasTrial) { trial = 0; xp = Math.round(C.need * C.failKeep); } else xp = Math.max(0, xp - C.perWrong);
        ui(); setTimeout(() => S.explain(cq, o.v, () => S.hp <= 0 ? S.finish(false) : S.afterAnswer(false, next), (wasTrial ? '⚡ 雷劫失敗，修為退回一些' : '😵 吸到心魔珠了') + `（勇者 −${hd}）`), 350);
      }
      function timeout() {
        const cq = q; q = null; S.record(cq, false, null, Math.round(age * 10) / 10); const hd = S.hurt();
        const wasTrial = trial > 0; orbs.forEach(o => o.el.style.opacity = 0); if (wasTrial) { trial = 0; xp = Math.round(C.need * C.failKeep); }
        ui(); S.explain(cq, null, () => S.hp <= 0 ? S.finish(false) : S.afterAnswer(false, next), `${wasTrial ? '⚡ 被雷劈中' : '💨 靈氣散掉了'}（勇者 −${hd}）`);
      }
      KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= 4) { const o = orbs.find(x => x.k === n - 1); if (o) take(o); } };
      S.cleanup = K.Loop(S, dt => {
        ang += dt * (trial ? 0 : C.spin);
        if (!q) return; age += dt;
        orbs.forEach(o => {
          if (trial) { const y = -8 + Math.min(1, age / (life || 9)) * 62; o.el.style.left = o.x + '%'; o.el.style.top = (S.m.timer ? y : 20 + Math.sin(age * 2 + o.k) * 3) + '%'; }
          else { const a = ang + o.k * Math.PI / 2; o.el.style.left = (50 + Math.cos(a) * 34) + '%'; o.el.style.top = (52 + Math.sin(a) * 30) + '%'; if (life) o.el.style.opacity = Math.max(0.25, 1 - age / life * 0.75); }
        });
        if (life && age >= life) timeout();
      });
      ui(); next();
    }
  });

  /* =========================================================
   * U 恢復真身（刷髒污）
   * ========================================================= */
  put({
    id: 'U', code: 'U', name: '恢復真身', emoji: '👑', src: '清「除」大師',
    desc: '皇室成員流浪了 10 年，全身髒兮兮！每塊髒污寫著一個答案，拿魔法海綿在「正確答案」那塊上來回刷，把他刷乾淨。刷錯會越刷越髒、愧疚感 +1，滿了就失敗。',
    fits: ['有劇情', '動手刷刷刷', '答錯有感覺但不扣血'],
    start(S, root) {
      const C = CFG.restore; S.noHp = true;
      const PEOPLE = [['🤴', '戰鬥型王子'], ['👸', '星辰法師公主']];
      const SPOT = [[38, 30], [62, 30], [30, 52], [70, 52], [44, 72], [58, 74], [50, 42], [26, 76], [74, 76], [50, 22], [36, 88], [64, 88]];
      let clean = 0, guilt = 0, who, q = null, dirt = [], tags = [], act = null, acc = 0, age = 0;
      S.hudExtra = () => `<span class="pill">✨ 清潔 ${clean} / ${C.goal}</span><span class="pill">💔 愧疚 ${'●'.repeat(guilt)}${'○'.repeat(C.guiltMax - guilt)}</span>`;
      root.innerHTML = `<div class="qbox"><h3>要救誰？</h3><div class="row" style="justify-content:center">${PEOPLE.map((p, i) => `<button class="btn ghost" data-i="${i}" style="font-size:1.2rem">${p[0]} ${p[1]}</button>`).join('')}</div>
        <p class="sub">曾經耀眼的皇室成員流浪了 10 年……用你的魔法海綿幫他恢復真身吧！</p></div>`;
      root.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { who = PEOPLE[+b.dataset.i]; build(); });
      KEY.pad = e => { if (e.key === '1' || e.key === '2') root.querySelector(`[data-i="${+e.key - 1}"]`).click(); };
      let ry, sponge, prog;
      function build() {
        root.innerHTML = `<div class="royal2" id="ry"><span class="who" id="who">${who[0]}</span><div class="qtop" id="qt"></div><span class="sponge" id="sg">🧽</span><div class="prog"><i id="pg"></i></div></div>
          <div id="hint"></div><small class="sub" style="display:block;text-align:center">按住髒污來回刷（滑鼠或手指）；鍵盤按 1～4</small>`;
        ry = root.querySelector('#ry'); sponge = root.querySelector('#sg'); prog = root.querySelector('#pg');
        dirt = shuffle([...SPOT.keys()]).slice(0, C.goal).map(i => ({ i, el: null }));
        dirt.forEach(d => { d.el = mk(d.i, 'plain'); });
        let last = null;
        ry.addEventListener('pointerdown', e => { const t = tags.find(x => x.el.contains(e.target)); if (t) { act = t; acc = 0; last = [e.clientX, e.clientY]; ry.setPointerCapture(e.pointerId); } });
        ry.addEventListener('pointermove', e => {
          const r = ry.getBoundingClientRect(); sponge.style.left = (e.clientX - r.left) + 'px'; sponge.style.top = (e.clientY - r.top) + 'px';
          if (act && last) { acc += Math.hypot(e.clientX - last[0], e.clientY - last[1]); last = [e.clientX, e.clientY]; prog.style.width = Math.min(100, acc / C.scrub * 100) + '%'; act.el.style.opacity = Math.max(.3, 1 - acc / C.scrub * .6); if (acc >= C.scrub) { const t = act; act = null; done(t); } }
        });
        const stop = () => { if (act) act.el.style.opacity = 1; act = null; last = null; prog.style.width = 0; };
        ry.addEventListener('pointerup', stop); ry.addEventListener('pointercancel', stop);
        KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= 4 && tags[n - 1]) done(tags[n - 1]); };
        look(); next();
      }
      function mk(i, cls) { const el = document.createElement('div'); el.className = 'dirt ' + (cls || ''); el.style.left = SPOT[i][0] + '%'; el.style.top = SPOT[i][1] + '%'; ry.appendChild(el); return el; }
      function look() {
        const f = clean / C.goal; root.querySelector('#who').style.filter = `grayscale(${1 - f}) sepia(${(1 - f) * .8}) brightness(${.55 + .45 * f})`; S.hud();
      }
      function next() {
        if (S.ended) return;
        tags.forEach(t => { if (t.decoy) t.el.remove(); else { t.el.classList.add('plain'); t.el.innerHTML = ''; } }); tags = [];
        q = S.gen(); age = 0; const vals = K.opts(q);
        const pool = shuffle(dirt.slice());
        vals.forEach((v, k) => {
          let t = pool[k];
          if (t) t = { d: t, el: t.el, v, real: true };
          else { const free = shuffle([...SPOT.keys()].filter(i => !dirt.some(d => d.i === i) && !tags.some(x => x.i === i)))[0]; t = { el: mk(free), v, decoy: true, i: free }; }
          t.el.classList.remove('plain'); t.el.innerHTML = `<small>${k + 1}</small><b>${lb(v)}</b>`; tags.push(t);
        });
        // 正確答案一定放在真的髒污上
        const ri = tags.findIndex(t => S.same(t.v, q.ans));
        if (tags[ri].decoy) { const j = tags.findIndex(t => t.real); const a = tags[ri].v; tags[ri].v = tags[j].v; tags[j].v = a; [ri, j].forEach(x => { tags[x].el.querySelector('b').innerHTML = lb(tags[x].v); }); }
        root.querySelector('#qt').textContent = window.CART_KIT.ask(q); root.querySelector('#hint').innerHTML = hint(S, q);
        S.startQ(() => done(null), null);
      }
      function done(t) {
        if (!q || S.locked || S.paused || S.ended) return;
        const secs = S.secs(); S.stopQ(); const cq = q, v = t ? t.v : null, ok = !!t && S.same(v, cq.ans); q = null; prog.style.width = 0; S.record(cq, ok, v, secs);
        if (ok) {
          dirt = dirt.filter(d => d !== t.d); t.el.remove(); tags = tags.filter(x => x !== t); clean++; look();
          const s = document.createElement('span'); s.className = 'shine'; s.textContent = '✨'; s.style.left = t.el.style.left; s.style.top = t.el.style.top; ry.appendChild(s); setTimeout(() => s.remove(), 1200);
          if (clean >= C.goal) {
            tags.forEach(x => x.el.remove()); for (let i = 0; i < 6; i++) { const z = document.createElement('span'); z.className = 'shine'; z.textContent = '✨'; z.style.left = (15 + i * 14) + '%'; z.style.top = (15 + (i % 2) * 55) + '%'; ry.appendChild(z); }
            S.note = `${who[0]} 恢復了耀眼的真身！從此幸福快樂地生活下去。`; return setTimeout(() => S.finish(true), 1100);
          }
          return S.afterAnswer(true, () => setTimeout(next, 300));
        }
        guilt++;
        if (t) { t.el.classList.add('big'); t.el.style.opacity = 1; }
        for (let k = 0; k < C.dirtyBack && clean > 0; k++) { const free = shuffle([...SPOT.keys()].filter(i => !dirt.some(d => d.i === i) && !tags.some(x => x.i === i)))[0]; if (free == null) break; clean--; dirt.push({ i: free, el: mk(free, 'plain') }); }
        look();
        if (guilt >= C.guiltMax) { S.note = '愧疚感太多了，魔法暫時失靈……換「教學模式」練一練，再回來救他！'; return S.explain(cq, v, () => S.finish(false), '💔 魔法反噬'); }
        S.explain(cq, v, () => S.afterAnswer(false, next), t ? `💔 刷錯了！越刷越髒（愧疚 ${guilt}/${C.guiltMax}）` : '⏰ 時間到，魔法沒放出來');
      }
    }
  });

  /* =========================================================
   * D 養成對戰（回合制戰術）
   * ========================================================= */
  put({
    id: 'D', code: 'D', name: '養成對戰', emoji: '🛡️', src: '國一戰略地圖 JB1（職業・裝備）',
    desc: '選職業建立角色，和魔王回合制對戰！魔王頭上會先顯示下一招（普攻／蓄力重擊／回血／防禦），你決定這回合要攻擊、放技能、防禦還是治療，再答題施展。打贏升級、掉裝備！',
    fits: ['策略回合制', '長期養成', '國中以上'],
    start(S, root) {
      const C = CFG.rpg, cls = C.classes;
      let me = Save.get('rpg', null);
      if (!me) pickClass(); else battle();
      function pickClass() {
        let sel = null; S.hudExtra = () => '';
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
        const base = Math.max(1, st.atk - bDef), bossMax = base * C.hitsToWin; let boss = bossMax, heals = C.healUses, intent, guard = 0, turnN = 0;
        const INT = { atk: ['⚔️ 普攻', '#c0504d'], heavy: ['💥 蓄力重擊！', '#8a1c1c'], heal: ['💚 準備回血', '#2e8b57'], guard: ['🛡️ 架起盾牌', '#3d8fb0'] };
        const pickIntent = () => { const r = Math.random(); intent = r < C.intent[0] ? 'atk' : r < C.intent[0] + C.intent[1] ? 'heavy' : r < C.intent[0] + C.intent[1] + C.intent[2] ? 'heal' : 'guard'; };
        S.hudExtra = () => `<div class="hpbox"><img src="${S.st.img}" alt=""><div class="bar mon"><i style="width:${boss / bossMax * 100}%"></i><em>${esc(S.st.boss)} ${boss} / ${bossMax}</em></div></div><span class="pill">${c.emoji} ${esc(me.name)} Lv.${me.lv}</span>`;
        root.innerHTML = `<div class="arena" style="background-image:url('${S.st.bg}')"><span class="hero">${c.emoji}</span><img class="boss" id="mon" src="${S.st.img}" alt=""><span class="intent" id="it"></span><span class="guard" id="gd" style="display:none"></span></div>
          <div class="gear">${me.gear.length ? me.gear.map(x => `<span class="q${x.q}">${x.icon} ${esc(x.name)} +${x.val}%</span>`).join('') : '<span>還沒有裝備：打贏魔王會掉寶！</span>'}</div>
          <div class="qbox" style="margin-top:0">${K.timeBar(S)}<div id="pane"></div><div id="hint"></div><div class="mlog" id="lg"></div></div>`;
        const arena = root.querySelector('.arena'), mon = root.querySelector('#mon'), pane = root.querySelector('#pane'), lg = root.querySelector('#lg');
        const shake = el => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };
        S.hud();
        function menu() {
          if (S.ended) return; turnN++; root.querySelector('#hint').innerHTML = '';
          const it = root.querySelector('#it'); it.textContent = '下一招：' + INT[intent][0]; it.style.borderColor = INT[intent][1];
          pane.innerHTML = `<b>第 ${turnN} 回合：你要做什麼？</b><div class="acts">
            <button data-a="atk">⚔️ 攻擊<small>答 1 題，造成傷害</small></button>
            <button data-a="skill">🌀 ${C.skillName[me.cls]}<small>連答 2 題都對，傷害 ×${C.skillMul}</small></button>
            <button data-a="def">🛡️ 防禦<small>答對：這回合受傷 −${Math.round(C.defCut * 100)}%</small></button>
            <button data-a="heal" ${heals ? '' : 'disabled'}>💚 治療（剩 ${heals}）<small>答對回 ${Math.round(C.healPct * 100)}% 血</small></button></div>`;
          pane.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(b.dataset.a));
          KEY.pad = e => { const m = { 1: 'atk', 2: 'skill', 3: 'def', 4: 'heal' }[e.key]; if (m && (m !== 'heal' || heals)) act(m); };
        }
        function quiz(title, cb) {
          const q = S.gen(); root.querySelector('#hint').innerHTML = hint(S, q); let done = false;
          const fin = v => { if (done || S.locked || S.paused) return; done = true; KEY.pad = null; const secs = S.secs(); S.stopQ(); const ok = v != null && S.same(v, q.ans); S.record(q, ok, v, secs); cb(ok, q, v); };
          choiceCard(pane, q, title, fin); S.startQ(() => fin(null), '#tbar');
        }
        function act(a) {
          KEY.pad = null;
          if (a === 'skill') return quiz('🌀 技能第 1 題', (ok, q, v) => ok ? S.afterAnswer(true, () => quiz('🌀 技能第 2 題（答對就發動！）', (ok2, q2, v2) => resolve(a, ok2, q2, v2))) : resolve(a, false, q, v));
          quiz({ atk: '⚔️ 攻擊', def: '🛡️ 防禦', heal: '💚 治療' }[a], (ok, q, v) => resolve(a, ok, q, v));
        }
        function resolve(a, ok, q, v) {
          guard = 0; let msg = '';
          if (ok) {
            if (a === 'atk' || a === 'skill') {
              let d = base * (a === 'skill' ? C.skillMul : 1) * (1 + 0.1 * Math.min(5, S.combo - 1));
              if (me.cls === 'assassin' && Math.random() < C.critRate) { d *= 2; msg = '爆擊！'; }
              if (me.cls === 'mage' && a === 'skill') { d *= C.mageBurst / C.skillMul; msg = '🔥 大魔法！'; }
              if (intent === 'guard') { d /= 2; msg += '（魔王擋住一半）'; }
              d = Math.round(d); boss = Math.max(0, boss - d); shake(mon); S.pop(arena, `−${d} ${msg}`, '#c0504d', '62%', '30%');
              lg.textContent = `${c.emoji} 造成 ${d} 傷害 ${msg}`;
            } else if (a === 'def') { guard = me.cls === 'paladin' ? C.defCut + 0.15 : C.defCut; lg.textContent = '🛡️ 擺好防禦姿勢！'; }
            else if (a === 'heal') { heals--; const h = Math.round(S.hpMax * C.healPct); S.hp = Math.min(S.hpMax, S.hp + h); S.pop(arena, '+' + h, '#2e8b57', '12%', '30%'); lg.textContent = `💚 回復 ${h} 血`; }
          } else { if (a === 'def') guard = C.defCut * 0.4; lg.textContent = '✘ 施展失敗……'; }
          S.hud();
          if (boss <= 0) return win();
          const go = () => bossTurn();
          if (ok) S.afterAnswer(true, () => setTimeout(go, 500));
          else S.explain(q, v, () => S.afterAnswer(false, go), v == null ? '⏰ 時間到，招式沒放出來' : '✘ 招式失敗');
        }
        function bossTurn() {
          if (S.ended) return; let txt = '';
          if (intent === 'heal') { const h = Math.round(bossMax * C.bossHeal); boss = Math.min(bossMax, boss + h); S.pop(arena, '+' + h, '#2e8b57', '70%', '20%'); txt = `💚 ${S.st.boss} 回了 ${h} 血`; }
          else if (intent === 'guard') txt = `🛡️ ${S.st.boss} 架著盾牌`;
          else {
            let d = Math.max(1, Math.round(bAtk * (intent === 'heavy' ? C.heavyMul : 1) - st.def));
            if (guard) d = Math.round(d * (1 - guard)); if (me.cls === 'paladin' && Math.random() < C.blockRate) { d = Math.round(d / 2); txt = '🛡️ 格擋！'; }
            S.hp = Math.max(0, S.hp - d); shake(root.querySelector('.hero')); S.pop(arena, '−' + d, '#c0504d', '10%', '30%');
            if (me.cls === 'berserker' && S.hp > 0) { const h = Math.round(st.hp * C.rageHeal); S.hp = Math.min(S.hpMax, S.hp + h); txt += ` 💢 狂怒回血 +${h}`; }
            txt = `${INT[intent][0]}：受到 ${d} 傷害 ${txt}`;
          }
          lg.textContent = txt; S.hud();
          if (S.hp <= 0) return setTimeout(() => S.finish(false), 600);
          pickIntent(); setTimeout(menu, 700);
        }
        function win() {
          const exp = C.expWin + S.correct * C.expPerOk; me.exp += exp; let up = 0;
          while (me.exp >= C.expNeed * me.lv) { me.exp -= C.expNeed * me.lv; me.lv++; up++; }
          const acc = S.correct / Math.max(1, S.total), center = acc >= .9 ? 3 : acc >= .8 ? 2 : 1;
          const r = Math.random() * 100, off = r < 90 ? 0 : r < 99 ? 1 : r < 99.7 ? 2 : 3;   // 掉寶：中心品質依答對率（鐵律 7）
          const qd = Math.max(1, Math.min(4, center + (Math.random() < .5 ? -off : off)));
          const kinds = [['atk', '⚔️', '劍'], ['def', '🛡️', '盾'], ['hp', '💍', '戒指']], k = kinds[R(0, 2)];
          const item = { stat: k[0], icon: k[1], q: qd, val: C.gearVal[qd - 1], name: ['普通', '精良', '稀有', '傳說'][qd - 1] + k[2] };
          me.gear = me.gear.filter(x => x.stat !== item.stat || x.val > item.val); if (!me.gear.some(x => x.stat === item.stat)) me.gear.push(item);
          Save.set('rpg', me);
          S.note = `${c.emoji} ${esc(me.name)} 經驗 +${exp}${up ? `，升到 <b>Lv.${me.lv}</b>！` : ''}<br>掉落：<b class="q${qd}" style="border:2px solid;border-radius:8px;padding:0 6px">${item.icon} ${item.name} +${item.val}%</b>（同部位只留最好的）<br><button class="btn ghost" style="margin-top:6px" onclick="Save.set('rpg',null);alert('下一場會重新選職業')">換職業</button>`;
          setTimeout(() => S.finish(true), 600);
        }
        pickIntent(); menu();
      }
    }
  });
  // 卡片照代號排好（A、B、C…）
  window.CART_MODULES.sort((a, b) => a.code.localeCompare(b.code));
})();
