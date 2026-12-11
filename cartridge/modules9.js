/* =========================================================
 * 遊戲模組（第四輪，Eric 12-11）：7 種熱門新玩法
 *   國小：W 經營小店、X 沙盒建造、Y 換裝秀
 *   國中：Z 卡牌對戰、TD 塔防、SV 生存淘汰（單機版：你對電腦對手）、SB 劇情分支
 * 每個玩法的「作答」都在遊戲動作裡：拿商品給客人、開材料箱、挑衣架、出牌打符文、蓋塔、站到格子上、選故事裡的物件。
 * 可調數字都在 cartridge-config.js（shop、sandbox、dress、cards、tower、survive、story）。
 * 題型：除了單選（含數字、填空），也吃是非（tf）；沙盒建造、劇情分支還吃排序（order：句子重組）。
 * 圖片只沿用教材包裡原本的怪物與背景，其餘用 emoji 與 CSS，沒有新增圖檔。
 * ========================================================= */
(function () {
  const K = window.CART_KIT, put = K.put, esc = K.esc, R = K.R, shuffle = K.shuffle;
  const pick = a => a[R(0, a.length - 1)];
  const AV = () => window.CART_AVATAR;

  /* ---------- 共用：題目文字、選項、排序 ---------- */
  const T = {
    // 數學題後面加「= ?」；中文題加問號；填空題（有＿＿）原樣顯示
    ask(q) {
      const s = String(q.q);
      if (q.type === 'number' || !/[㐀-鿿]/.test(s)) return s + ' = ?';
      if (q.type === 'order' || /[＿_]/.test(s) || /[？?：:。！]$/.test(s)) return s;
      return s + '？';
    },
    // 是非題只有 ○ ✕ 兩個；其他是「答案＋誘答」洗牌，最多 n 個
    opts: (q, n) => q.type === 'tf' ? [true, false] : shuffle([q.ans].concat((q.wrong || []).slice(0, Math.max(1, (n || 4) - 1)))),
    lab: v => esc(FMT(v)),
    ok: (S, q, v) => v != null && S.same(Array.isArray(v) ? v.join('') : v, Array.isArray(q.ans) ? q.ans.join('') : q.ans),
    keys: (btns, fn) => { KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= btns.length) fn(n - 1); }; },
    // 排序題（句子重組）：依序點詞，點錯可以點上面的詞拿回來
    order(S, host, q, done) {
      let pool = shuffle(q.items.map((w, i) => ({ w, i })));
      for (let t = 0; t < 6 && pool.every((p, k) => p.i === k); t++) pool = shuffle(pool);
      const picked = [];
      const draw = () => {
        host.innerHTML = `<div class="ord9"><div class="ordline9">${picked.length ? picked.map((p, k) => `<button data-k="${k}">${esc(p.w)}</button>`).join('') : '<span class="sub">依序點下面的詞</span>'}</div>
          <div class="ordpool9">${pool.map((p, k) => picked.includes(p) ? '' : `<button data-p="${k}">${esc(p.w)}</button>`).join('')}</div></div>`;
        host.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
          if (S.locked || S.paused || S.ended) return;
          picked.push(pool[+b.dataset.p]); draw();
          if (picked.length === pool.length) done(picked.map(p => p.w));
        });
        host.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (S.locked || S.ended) return; picked.splice(+b.dataset.k, 1); draw(); });
      };
      draw(); KEY.pad = null;
    }
  };
  window.CART_T9 = T;

  const css = document.createElement('style');
  css.textContent = `
  .g9tag{display:inline-block;background:#3b3a4a;color:#fff;border-radius:99px;padding:1px 10px;font-size:.8rem;margin-bottom:4px}
  .ord9{max-width:640px;margin:8px auto}
  .ordline9,.ordpool9{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:54px;padding:6px;border-radius:14px}
  .ordline9{background:#fff;border:2px dashed #c9bda6;margin-bottom:8px}
  .ord9 button{min-height:46px;padding:6px 14px;border-radius:12px;border:2px solid var(--line);background:#fffdf8;font-size:1.25rem;font-weight:800;box-shadow:0 3px 0 #e2d7c4}
  .ordline9 button{background:#e3f1f7;border-color:var(--b)}
  /* W 經營小店 */
  .shop9{border-radius:18px;padding:10px;background-size:cover;background-position:center;position:relative}
  .sign9{text-align:center;font-weight:900;font-size:1.3rem;background:#7a4b2a;color:#ffe9b8;border-radius:12px;padding:6px;box-shadow:0 4px 0 #4f2f18}
  .street9{display:flex;align-items:flex-end;gap:10px;min-height:150px;padding:10px 4px}
  .cust9{display:flex;align-items:flex-end;gap:8px;flex:1}
  .face9{font-size:4.2rem;line-height:1;transition:transform .4s}
  .face9.leave{transform:translateX(-120%);opacity:.2}
  .bub9{background:#fff;border:3px solid #3b3a4a;border-radius:18px;padding:8px 14px;font-size:1.05rem;position:relative;max-width:440px}
  .bub9 b{display:block;font-size:clamp(1.3rem,4.5vw,2rem)}
  .queue9{font-size:2rem;opacity:.7;letter-spacing:4px}
  .counter9{background:#c98b5a;color:#fff;border-radius:10px 10px 0 0;padding:4px 10px;font-weight:700;font-size:.9rem}
  .shelf9{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;background:#efd2b0;border-radius:0 0 14px 14px;padding:10px}
  .prod9{border:none;background:#fffdf8;border-radius:14px;padding:6px;min-height:96px;box-shadow:0 4px 0 #b98a5f;transition:transform .3s}
  .prod9 span{font-size:2.2rem;display:block}.prod9 b{font-size:1.3rem}.prod9 small{display:block;color:#8a5a00}
  .prod9.fly{transform:translateY(-140px) scale(.5);opacity:0}.prod9.bad{animation:shake .35s;background:#fbe4e2}
  /* X 沙盒建造 */
  .qz9{background:#fffdf8;border:2px solid var(--line);border-radius:16px;padding:8px 10px;text-align:center}
  .crates9{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:6px 0}
  .crate9{border:none;background:linear-gradient(#d9a066,#b07034);color:#fff;border-radius:12px;min-width:110px;min-height:84px;box-shadow:0 4px 0 #6d4220;font-weight:900;font-size:1.25rem}
  .crate9 span{font-size:1.8rem;display:block}
  .crate9.bad{animation:shake .35s;filter:grayscale(1)}
  .inv9{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:8px 0}
  .inv9 button{border:2px solid var(--line);background:#fff;border-radius:12px;min-width:54px;min-height:50px;font-size:1.3rem;position:relative}
  .inv9 button small{position:absolute;right:3px;bottom:1px;font-size:.7rem;font-weight:800}
  .inv9 button.on{border-color:var(--a);box-shadow:0 0 0 3px #e07a5f55}.inv9 button.zero{opacity:.4}
  .land9{display:grid;gap:2px;max-width:640px;margin:0 auto;border-radius:12px;overflow:hidden;border:3px solid #9ec6a6}
  .land9 button{aspect-ratio:1;border:none;font-size:clamp(1rem,4.6vw,1.9rem);padding:0;line-height:1;background:#cfe9f7}
  .land9 button.g{background:#9fd49a}.land9 button.g2{background:#b98a5f}
  /* Y 換裝秀 */
  .run9{position:relative;height:250px;border-radius:18px;background-size:cover;background-position:center;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
  .run9::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 100%,#fff8 0,transparent 55%),linear-gradient(#0000 40%,#0005)}
  .model9{position:relative;z-index:2;margin-bottom:24px;transition:transform .4s}
  .model9.walk{animation:walk9 1.2s ease-in-out 2}
  @keyframes walk9{50%{transform:translateY(-10px) scale(1.06)}}
  .judge9{position:absolute;top:8px;left:10px;z-index:3;font-size:1.6rem;background:#fffb;border-radius:12px;padding:2px 8px}
  .meter9{position:absolute;top:8px;right:10px;z-index:3;background:#fffb;border-radius:12px;padding:4px 10px;font-weight:700}
  .hang9{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:8px}
  .hg9{border:2px solid var(--line);background:#fff;border-radius:16px;min-width:120px;min-height:120px;box-shadow:0 4px 0 #e2d7c4;transition:transform .4s,opacity .4s}
  .hg9 .hook{display:block;font-size:1.4rem}.hg9 .gift{display:block;font-size:2.4rem}.hg9 b{font-size:1.25rem}
  .hg9.fall{transform:translateY(60px) rotate(25deg);opacity:.3}.hg9.win{border-color:var(--ok);background:#e1f3e7}
  /* Z 卡牌對戰 */
  .pool9,.hand9{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:8px 0}
  .card9{width:128px;min-height:150px;border-radius:14px;border:3px solid #c9bda6;background:linear-gradient(#fffdf8,#f3e9d8);padding:8px;text-align:center;box-shadow:0 4px 0 #d8ccb6;transition:transform .15s}
  .card9 .ce{font-size:2.2rem;display:block}.card9 b{display:block}.card9 small{color:var(--soft);font-size:.78rem;line-height:1.3;display:block}
  .card9.on{border-color:var(--a);transform:translateY(-8px);box-shadow:0 0 0 4px #e07a5f55}
  .duel9{position:relative;height:260px;border-radius:18px;background-size:cover;background-position:center;overflow:hidden}
  .duel9::after{content:"";position:absolute;inset:0;background:linear-gradient(#0002,#0006)}
  .foe9{position:absolute;right:6%;top:6%;width:42%;z-index:2;text-align:center}
  .foe9 img{height:130px;max-width:100%;object-fit:contain;filter:drop-shadow(0 3px 0 #fff8)}
  .intent9{display:inline-block;background:#3b3a4aee;color:#fff;border-radius:99px;padding:2px 10px;font-weight:700;margin-top:4px}
  .me9{position:absolute;left:5%;bottom:10px;width:40%;z-index:2;display:flex;align-items:center;gap:8px}
  .me9 .bar{flex:1}
  .runes9{position:absolute;left:4%;top:8%;width:50%;z-index:3;display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .rune9{border:2px solid #ffde59;background:#2b2a4ae0;color:#ffde59;border-radius:14px;min-height:54px;font-size:1.25rem;font-weight:900;box-shadow:0 0 12px #ffde5966}
  .rune9.wait{opacity:.55}
  .rune9.bad{animation:shake .35s;border-color:var(--bad);color:#ffb3ad}
  /* TD 塔防 */
  .td9{position:relative;height:min(58vh,440px);border-radius:18px;overflow:hidden;background-size:cover;background-position:center}
  .td9 .lane9{position:absolute;left:0;right:0;height:22%;background:#c9a87266;border-top:2px dashed #fff8;border-bottom:2px dashed #fff8}
  .castle9{position:absolute;left:0;top:0;bottom:0;width:9%;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:2.4rem;background:#fff6;z-index:3}
  .castle9 b{font-size:.9rem;background:#3b3a4a;color:#fff;border-radius:8px;padding:0 6px}
  .slot9{position:absolute;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:14px;border:2px dashed #fff;background:#3b3a4a99;color:#fff;font-size:1.7rem;z-index:4;display:grid;place-items:center}
  .slot9.lv{border-style:solid;border-color:#ffde59;background:#3b3a4acc}.slot9.fire{box-shadow:0 0 14px #ffde59}
  .slot9 small{position:absolute;bottom:-4px;right:-4px;background:#ffde59;color:#333;border-radius:8px;font-size:.7rem;padding:0 4px;font-weight:900}
  .mon9{position:absolute;width:54px;margin:-27px 0 0 -27px;z-index:5;text-align:center;pointer-events:none}
  .mon9 img{width:50px;height:50px;object-fit:contain;filter:drop-shadow(0 0 3px #fff)}
  .mon9 i{display:block;height:5px;background:#0006;border-radius:9px;overflow:hidden}.mon9 i b{display:block;height:100%;background:#e8584b}
  .bp9{position:absolute;z-index:8;display:grid;grid-template-columns:1fr 1fr;gap:6px;width:220px;transform:translate(-20%,-50%);background:#fffdf8f2;border:3px solid #ffde59;border-radius:14px;padding:8px}
  .bp9 b{grid-column:span 2;font-size:.85rem;text-align:center}
  .bp9 button{min-height:48px;border-radius:12px;border:2px solid var(--line);background:#fff;font-size:1.15rem;font-weight:900}
  /* SV 生存淘汰 */
  .svhead{background:#3b3a4a;color:#fff;border-radius:12px;padding:6px 12px;font-size:.9rem;text-align:center}
  .plat9{position:relative;height:min(52vh,400px);border-radius:22px;overflow:hidden;background:#3d8fb0;margin-top:8px}
  .zone9{position:absolute;border:4px solid #fff;border-radius:16px;display:grid;place-items:center;font-size:clamp(1.2rem,4vw,1.9rem);font-weight:900;color:#3b3a4a;transition:opacity .6s,transform .6s;cursor:pointer}
  .zone9 span{background:#fffd;border-radius:12px;padding:2px 12px}
  .zone9.mine{box-shadow:inset 0 0 0 6px #ffde59}
  .zone9.fall{opacity:.08;transform:scale(.85)}
  .tok9{position:absolute;margin:-18px 0 0 -18px;width:36px;text-align:center;transition:left .8s,top .8s,opacity .6s;z-index:5;pointer-events:none;font-size:1.6rem;line-height:1}
  .tok9 small{display:block;font-size:.6rem;background:#0007;color:#fff;border-radius:6px;white-space:nowrap}
  .tok9.me{z-index:6}.tok9.out{opacity:0}
  /* SB 劇情分支 */
  .story9{border-radius:18px;background-size:cover;background-position:center;min-height:380px;padding:14px;color:#fff;display:flex;flex-direction:column;gap:10px}
  .who9{display:flex;align-items:flex-end;gap:14px;min-height:96px}
  .who9 .npc9{font-size:3.6rem;line-height:1}.who9 img.boss9{height:120px;object-fit:contain;filter:drop-shadow(0 0 8px #f55)}
  .page9{background:#fffdf8f0;color:var(--ink);border-radius:16px;padding:12px 14px;line-height:1.8;font-size:1.08rem}
  .page9 .qtext{font-size:clamp(1.3rem,4.5vw,2rem)}
  .objs9{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:8px 0}
  .obj9{border:2px solid var(--line);background:#fff;border-radius:16px;min-width:110px;min-height:90px;box-shadow:0 4px 0 #e2d7c4;font-weight:900;font-size:1.2rem}
  .obj9 span{display:block;font-size:2rem}
  .obj9.gone{visibility:hidden}
  .pathbtn9{display:block;width:100%;text-align:left;margin:6px 0;border:2px solid var(--line);background:#fff;border-radius:14px;padding:10px 14px;font-size:1.05rem;font-weight:700}
  .ending9{font-size:1.15rem;background:#fff6d8;border:2px dashed #e0c36a;border-radius:14px;padding:10px}
  `;
  document.head.appendChild(css);

  /* =========================================================
   * W 經營小店（國小）：客人說出要什麼（題目），從貨架拿「寫著正確答案」的商品給他
   * ========================================================= */
  put({
    id: 'W', code: 'W', name: '經營小店', emoji: '🏪', src: '新玩法（國小熱門：開店、煮東西給客人）', accepts: ['choice', 'tf'],
    desc: '客人來買東西，他要的就是題目的答案。從貨架上拿對的商品給他，賺營業額、讓小店升級！',
    start(S, root) {
      const C = CFG.shop; S.noHp = true;
      const FOOD = ['🍙', '🍞', '🧃', '🍎', '🍩', '🍜', '🍦', '🥟', '🍪', '🧁', '🍉', '🥛', '🍓', '🌽'];
      const FACE = ['🧒', '👧', '👦', '👵', '👴', '🧑', '👩', '🐻', '🐰', '🐼', '🦊', '🐧', '🐨', '🐯'];
      const NAMES = ['勇者小舖', '勇者商店', '勇者超市', '勇者百貨'], DECO = ['', '🌷', '🌷🎈', '🌷🎈✨'];
      const faces = Array.from({ length: C.customers }, () => pick(FACE));
      let served = 0, money = 0, lv = 0, q = null, opts = [], busy = true, prices = [];
      const base = S.qTime; S.qTime = () => Math.max(4, Math.round(base() * C.patienceMul));
      S.hudExtra = () => `<span class="pill">👥 ${served} / ${C.customers}</span><span class="pill">💰 ${money}</span><span class="pill">🏪 Lv.${lv + 1}</span>`;
      root.innerHTML = `<div class="shop9" style="background-image:linear-gradient(#fffdf8cc,#fffdf8cc),url('${S.st.bg}')">
        <div class="sign9" id="sign"></div>
        <div class="street9"><div class="cust9"><span class="face9" id="face"></span><div class="bub9" id="order"></div></div><div class="queue9" id="queue"></div></div>
        ${K.timeBar(S)}
        <div class="counter9">🧾 櫃台：點貨架上的商品拿給客人${S.m.timer ? '（黃色條是客人的耐心）' : ''}</div>
        <div class="shelf9" id="shelf"></div></div>
        <div id="soft"></div><div id="hint"></div>`;
      const $r = s => root.querySelector(s), soft = K.soft($r('#soft')), shop = root.querySelector('.shop9');
      const sign = () => { $r('#sign').textContent = `${DECO[lv]} 🏪 ${NAMES[lv]}　💰 ${money} ${DECO[lv]}`; };
      function next() {
        if (S.ended) return;
        if (served >= C.customers) {
          S.note = `🏪 今天營業額 💰 ${money}，小店升到 Lv.${lv + 1}「${NAMES[lv]}」！`;
          return S.finish(true);
        }
        q = S.gen(); opts = T.opts(q, 4); prices = opts.map(() => R(C.pay[0], C.pay[1]));
        const face = $r('#face'); face.classList.remove('leave'); face.textContent = faces[served];
        $r('#order').innerHTML = q.type === 'tf' ? `請問老闆：<b>${esc(T.ask(q))}</b>` : `我要買的是：<b>${esc(T.ask(q))}</b>`;
        $r('#queue').textContent = faces.slice(served + 1, served + 1 + C.queue).join('');
        const foods = shuffle(FOOD);
        $r('#shelf').innerHTML = opts.map((v, k) => `<button class="prod9" data-k="${k}"><span>${q.type === 'tf' ? (v ? '⭕' : '❌') : foods[k]}</span><b>${T.lab(v)}</b><small>$${prices[k]}</small></button>`).join('');
        const btns = [...root.querySelectorAll('.prod9')];
        btns.forEach((b, k) => b.onclick = () => serve(k));
        T.keys(btns, serve);
        $r('#hint').innerHTML = K.hint(S, q); sign(); S.hud(); busy = false;
        S.startQ(() => serve(null), '#tbar');
      }
      function serve(k) {
        if (busy || S.locked || S.paused || S.ended) return; busy = true;
        const secs = S.secs(); S.stopQ();
        const v = k == null ? null : opts[k], ok = T.ok(S, q, v), btn = k == null ? null : root.querySelectorAll('.prod9')[k], face = $r('#face');
        S.record(q, ok, v, secs);
        if (ok) {
          const pay = prices[k] + (S.combo >= 2 ? C.tip : 0); money += pay;
          btn.classList.add('fly'); face.textContent = '😄';
          S.pop(shop, `+💰${pay}${S.combo >= 2 ? '（小費）' : ''}`, '#2e8b57', '40%', '30%');
          while (lv < C.lvUp.length && money >= C.lvUp[lv]) { lv++; S.pop(shop, `🎉 小店升級！${NAMES[lv]}`, '#e07a5f', '30%', '8%'); }
          $r('#soft').innerHTML = '';
        } else {
          if (btn) btn.classList.add('bad'); face.textContent = k == null ? '😤' : '😣';
          soft(q, v, k == null ? '⌛ 客人等太久，走掉了' : '✘ 拿錯了，客人不開心地走了');
        }
        served++; sign(); S.hud();
        setTimeout(() => { face.classList.add('leave'); }, 350);
        setTimeout(next, ok ? 800 : 1300);
      }
      next();
    }
  });

  /* =========================================================
   * X 沙盒建造（國小）：打開寫著正確答案的材料箱拿積木，想蓋什麼就蓋什麼；作品會一直存著
   * ========================================================= */
  const BLOCKS = [['brick', '🧱', '磚塊'], ['wood', '🪵', '木頭'], ['rock', '🪨', '石頭'], ['roof', '🔺', '屋頂'], ['door', '🚪', '門'], ['window', '🪟', '窗戶'],
                  ['tree', '🌳', '樹'], ['flower', '🌷', '花'], ['water', '💧', '水'], ['star', '⭐', '星星'], ['light', '💡', '燈'], ['flag', '🚩', '旗子']];
  const BE = id => (BLOCKS.find(b => b[0] === id) || ['', ''])[1];
  put({
    id: 'X', code: 'X', name: '沙盒建造', emoji: '🏗️', src: '新玩法（國小熱門：沙盒建造）', accepts: ['choice', 'tf', 'order'],
    desc: '答對就打開材料箱拿積木，在工地上自由蓋房子、種花、做城堡。作品會一直存著，下次接著蓋！',
    start(S, root) {
      const C = CFG.sandbox; S.noHp = true;
      const sv = Save.get(C.saveKey, null) || {}, N = C.cols * C.rows;
      const cells = Array.isArray(sv.cells) && sv.cells.length === N ? sv.cells.slice() : Array(N).fill('');
      const inv = Object.assign({}, sv.inv || {});
      let sel = sv.sel || 'brick', asked = 0, got = 0, q = null, opts = [], busy = true;
      const store = () => Save.set(C.saveKey, { cells, inv, sel });
      S.hudExtra = () => `<span class="pill">📦 題目 ${asked} / ${C.questions}</span><span class="pill">🧱 這局拿到 ${got} 塊</span>`;
      root.innerHTML = `<div class="sb9"><div class="qz9" id="qz"></div><div id="soft"></div>
        <div class="inv9" id="inv"></div>
        <div class="land9" id="land" style="grid-template-columns:repeat(${C.cols},1fr)"></div>
        <div class="row" style="justify-content:space-between;margin-top:8px"><small class="sub" style="flex:1">點上面的積木，再點工地放上去；選 🧽 可以拆掉（積木會退回）。作品會自動存起來。</small><button class="btn green" id="done">🏁 完成作品</button></div></div>`;
      const $r = s => root.querySelector(s), soft = K.soft($r('#soft'));
      function drawInv() {
        $r('#inv').innerHTML = BLOCKS.map(b => `<button data-b="${b[0]}" class="${sel === b[0] ? 'on' : ''} ${inv[b[0]] ? '' : 'zero'}" title="${b[2]}">${b[1]}<small>${inv[b[0]] || 0}</small></button>`).join('') +
          `<button data-b="erase" class="${sel === 'erase' ? 'on' : ''}" title="拆掉">🧽</button>`;
        root.querySelectorAll('#inv button').forEach(b => b.onclick = () => { sel = b.dataset.b; drawInv(); store(); });
      }
      function drawLand() {
        $r('#land').innerHTML = cells.map((c, i) => { const row = Math.floor(i / C.cols); return `<button data-i="${i}" class="${row === C.rows - 1 ? 'g2' : row === C.rows - 2 ? 'g' : ''}">${BE(c)}</button>`; }).join('');
        root.querySelectorAll('#land button').forEach(b => b.onclick = () => place(+b.dataset.i, b));
      }
      function place(i, el) {
        if (S.ended) return;
        if (sel === 'erase') { if (!cells[i]) return; inv[cells[i]] = (inv[cells[i]] || 0) + 1; cells[i] = ''; }
        else if (cells[i]) { inv[cells[i]] = (inv[cells[i]] || 0) + 1; if (!inv[sel]) { cells[i] = ''; } else { cells[i] = sel; inv[sel]--; } }
        else if (inv[sel] > 0) { cells[i] = sel; inv[sel]--; }
        else { el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 400); $r('#soft').innerHTML = '<div class="soft">這種積木用完了，答題打開材料箱就能拿到！</div>'; return; }
        el.textContent = BE(cells[i]); store(); drawInv();
      }
      function question() {
        if (S.ended) return;
        if (asked >= C.questions) { $r('#qz').innerHTML = '<b>🎉 題目都答完了！</b><div>繼續蓋你的作品，蓋好就按「🏁 完成作品」。</div>'; return; }
        q = S.gen(); busy = false;
        if (q.type === 'order') {
          $r('#qz').innerHTML = `<span class="g9tag">🧱 疊疊樂：排對就變成積木</span><div class="qtext" style="font-size:1.4rem">${esc(T.ask(q))}</div>${K.timeBar(S)}<div id="op"></div>${K.hint(S, q)}`;
          T.order(S, $r('#op'), q, v => answer(v));
        } else {
          opts = T.opts(q, 4);
          $r('#qz').innerHTML = `<span class="g9tag">📦 打開寫著正確答案的材料箱</span><div class="qtext" style="font-size:1.6rem">${esc(T.ask(q))}</div>${K.timeBar(S)}
            <div class="crates9">${opts.map((v, k) => `<button class="crate9" data-k="${k}"><span>📦</span>${T.lab(v)}</button>`).join('')}</div>${K.hint(S, q)}`;
          const btns = [...root.querySelectorAll('.crate9')];
          btns.forEach((b, k) => b.onclick = () => answer(opts[k], b)); T.keys(btns, k => answer(opts[k], btns[k]));
        }
        S.startQ(() => answer(null), '#tbar');
      }
      function answer(v, el) {
        if (busy || S.locked || S.paused || S.ended) return; busy = true;
        const secs = S.secs(); S.stopQ(); const ok = T.ok(S, q, v);
        S.record(q, ok, v, secs); asked++;
        if (ok) {
          const b = pick(BLOCKS); inv[b[0]] = (inv[b[0]] || 0) + C.reward; got += C.reward; sel = b[0];
          $r('#qz').innerHTML = `<div style="font-size:2rem">${b[1].repeat(C.reward)}</div><b>答對了！拿到 ${C.reward} 個${b[2]}</b>`;
          $r('#soft').innerHTML = ''; store(); drawInv();
        } else {
          if (el) el.classList.add('bad');
          soft(q, v, v == null ? '⌛ 材料箱被收走了' : '✘ 這個箱子是空的');
        }
        S.hud(); setTimeout(question, ok ? 900 : 1200);
      }
      $r('#done').onclick = () => {
        if (S.ended) return;
        if (asked < C.questions && !confirm(`題目還有 ${C.questions - asked} 題沒答，確定要先完成作品嗎？（沒答完不算通關）`)) return;
        const used = cells.filter(Boolean).length;
        S.note = `🏗️ 你的作品用了 ${used} 塊積木，已經存起來了，下次玩「沙盒建造」可以接著蓋！`;
        S.finish(asked >= C.questions && asked > 0);
      };
      drawInv(); drawLand(); question();
    }
  });

  /* =========================================================
   * Y 換裝秀（國小）：挑掛著正確答案的衣架，衣服直接穿到你的勇者身上；答對幾題就把衣服永久收進衣櫃
   * 和上方「👕 換裝」用同一個角色、同一個衣櫃
   * ========================================================= */
  put({
    id: 'Y', code: 'Y', name: '換裝秀', emoji: '👗', src: '新玩法（國小熱門：換裝）', accepts: ['choice', 'tf'],
    desc: '評審出題，挑掛著正確答案的衣架，禮物盒裡的衣服就會穿到你的勇者身上。答對越多，越多衣服收進衣櫃！',
    start(S, root) {
      const C = CFG.dress, A = AV(); S.noHp = true;
      const wear = Object.assign({}, A.d().wear), unlocked = [];
      let asked = 0, good = 0, fame = 0, last = null, q = null, opts = [], gifts = [], busy = true;
      S.hudExtra = () => `<span class="pill">👗 ${asked} / ${C.questions}</span><span class="pill">⭐ 時尚分 ${fame}</span><span class="pill">🔓 收進衣櫃 ${unlocked.length}</span>`;
      root.innerHTML = `<div class="run9" style="background-image:url('${S.st.bg}')"><div class="judge9" id="judge">🧑‍⚖️🧑‍⚖️🧑‍⚖️</div><div class="meter9" id="meter"></div><div class="model9" id="model"></div></div>
        <div class="qbox"><span class="g9tag">🎤 評審出題：挑掛著正確答案的衣架</span><div class="qtext" id="qt"></div>${K.timeBar(S)}<div id="hint"></div><div class="hang9" id="hang"></div></div>`;
      const $r = s => root.querySelector(s);
      const model = () => { $r('#model').innerHTML = A.html(150, wear); };
      const meter = () => { const n = good % C.unlockEvery; $r('#meter').innerHTML = `🎫 設計師徽章 ${'★'.repeat(n)}${'☆'.repeat(C.unlockEvery - n)}`; };
      function round() {
        if (S.ended) return;
        if (asked >= C.questions) return finale();
        q = S.gen(); opts = T.opts(q, C.hangers);
        const own = A.d().own, fresh = CFG.avatar.items.filter(i => !own.includes(i.id));
        gifts = opts.map(() => pick(fresh.length ? fresh : CFG.avatar.items));
        $r('#qt').textContent = T.ask(q); $r('#hint').innerHTML = K.hint(S, q);
        $r('#hang').innerHTML = opts.map((v, k) => `<button class="hg9" data-k="${k}"><span class="hook">🪝</span><span class="gift">🎁</span><b>${T.lab(v)}</b></button>`).join('');
        const btns = [...root.querySelectorAll('.hg9')]; btns.forEach((b, k) => b.onclick = () => choose(k)); T.keys(btns, choose);
        $r('#judge').textContent = '🧑‍⚖️🧑‍⚖️🧑‍⚖️'; busy = false;
        S.startQ(() => choose(null), '#tbar');
      }
      function choose(k) {
        if (busy || S.locked || S.paused || S.ended) return; busy = true;
        const secs = S.secs(); S.stopQ();
        const v = k == null ? null : opts[k], ok = T.ok(S, q, v), btn = k == null ? null : root.querySelectorAll('.hg9')[k];
        S.record(q, ok, v, secs); asked++;
        if (ok) {
          const it = gifts[k]; wear[it.slot] = it.id; last = it; good++; fame += 10 + S.combo * 2;
          btn.classList.add('win'); btn.querySelector('.gift').textContent = it.emoji;
          $r('#judge').textContent = '👏😍👏'; model();
          const m = $r('#model'); m.classList.remove('walk'); void m.offsetWidth; m.classList.add('walk');
          S.pop($r('.run9'), `試穿：${it.name}`, '#e07a5f', '38%', '30%');
          if (good % C.unlockEvery === 0) { A.own(last.id); if (!unlocked.includes(last)) unlocked.push(last); S.pop($r('.run9'), `🔓 ${last.name} 收進衣櫃！`, '#2e8b57', '30%', '10%'); A.refresh(); }
          meter(); S.hud(); setTimeout(round, 1000);
        } else {
          if (btn) btn.classList.add('fall'); $r('#judge').textContent = '🤔👎🤔'; meter(); S.hud();
          S.explain(q, v, round, v == null ? K.wrongTitle(null) : '✘ 衣架斷掉了，我們一起看一次');
        }
      }
      function finale() {
        const own = A.d().own, a = A.d();
        Object.entries(wear).forEach(([slot, id]) => { if (own.includes(id)) a.wear[slot] = id; }); Save.set('avatar', a); A.refresh();
        $r('#hang').innerHTML = `<div class="ending9">🌟 走秀時間！時尚分 ${fame}</div>`;
        const m = $r('#model'); m.classList.add('walk');
        S.note = unlocked.length ? `👗 這次收進衣櫃：${unlocked.map(i => i.emoji + i.name).join('、')}。按上面的「👕 換裝」就能穿！` : `每答對 ${C.unlockEvery} 題，身上那件衣服就會收進衣櫃喔！`;
        setTimeout(() => S.finish(true), 1500);
      }
      model(); meter(); round();
    }
  });

  /* =========================================================
   * Z 卡牌對戰（國中）：先組牌，對戰時「選一張牌 → 打在寫著正確答案的弱點符文上」才會發動
   * ========================================================= */
  put({
    id: 'Z', code: 'Z', name: '卡牌對戰', emoji: '🃏', src: '新玩法（國中熱門：卡牌對戰、組牌）', accepts: ['choice', 'tf'],
    desc: '先從卡池挑牌組。對戰時選一張牌，打在魔王身上寫著正確答案的弱點符文上，牌才會發動。看魔王下一招決定出什麼牌！',
    start(S, root) {
      const C = CFG.cards, A = AV(); S.noHp = true;
      const POOL = C.pool.map(([id, emo, name, desc, mul]) => ({ id, emo, name, desc, mul }));
      const UNIT = 10, HPMAX = C.playerHp || 100, EATK = (C.enemyAtk || 8) * (S.mode === 'teach' ? (C.teachAtkMul || 0.6) : 1);
      const ehpMax = C.enemyHp * UNIT;
      let draw = [], disc = [], hand = [], php = HPMAX, ehp = ehpMax, focus = 1, guard = false, risk = 1, sel = null, q = null, opts = [], intent = null, busy = true, chosen = new Set();
      S.hudExtra = () => `<span class="pill">❤️ ${php} / ${HPMAX}</span><span class="pill">👹 ${Math.max(0, Math.round(ehp))} / ${ehpMax}</span>`;
      const cardHTML = (c, cls, k) => `<button class="card9 ${cls || ''}" data-k="${k}"><span class="ce">${c.emo}</span><b>${c.name}</b><small>${c.desc}</small></button>`;
      /* ---- 組牌 ---- */
      function build() {
        root.innerHTML = `<div class="qbox"><h3>🃏 組牌：從 ${POOL.length} 張裡挑 ${C.deckSize} 張帶上場</h3><p class="sub">看魔王下一招出牌：牠要重擊就出🛡️，牠防禦就出🔆蓄力……</p>
          <div class="pool9" id="pool"></div><div class="row" style="justify-content:center"><button class="btn ghost" id="rnd">🎲 幫我隨機挑</button><button class="btn" id="go">開始對戰 ▶</button></div></div>`;
        const draw0 = () => {
          root.querySelector('#pool').innerHTML = POOL.map((c, k) => cardHTML(c, chosen.has(k) ? 'on' : '', k)).join('');
          root.querySelectorAll('#pool .card9').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (chosen.has(k)) chosen.delete(k); else if (chosen.size < C.deckSize) chosen.add(k); draw0(); });
          const go = root.querySelector('#go'); go.disabled = chosen.size !== C.deckSize; go.textContent = `開始對戰 ▶（${chosen.size}/${C.deckSize}）`;
        };
        root.querySelector('#rnd').onclick = () => { chosen = new Set(shuffle(POOL.map((c, k) => k)).slice(0, C.deckSize)); draw0(); };
        root.querySelector('#go').onclick = () => { if (chosen.size === C.deckSize) battle(); };
        draw0(); S.hud();
      }
      /* ---- 對戰 ---- */
      function battle() {
        draw = shuffle([...chosen].map(k => POOL[k]));
        root.innerHTML = `<div class="duel9" id="duel" style="background-image:url('${S.st.bg}')">
          <div class="foe9"><img src="${S.st.img}" alt="${esc(S.st.boss)}" id="foe"><div class="bar mon"><i id="ehp"></i><em id="ehpt"></em></div><div class="intent9" id="intent"></div></div>
          <div class="runes9" id="runes"></div>
          <div class="me9">${A.html(64)}<div class="bar"><i id="php"></i><em id="phpt"></em></div></div></div>
          <div class="qbox"><span class="g9tag">✨ 魔王的弱點</span><div class="qtext" id="qt" style="font-size:1.6rem"></div>${K.timeBar(S)}<div id="hint"></div>
          <div class="sub" id="msg">先點一張手牌，再點上面寫著正確答案的符文</div><div class="hand9" id="hand"></div></div>`;
        turn();
      }
      const $r = s => root.querySelector(s);
      const bars = () => {
        $r('#ehp').style.width = Math.max(0, ehp / ehpMax * 100) + '%'; $r('#ehpt').textContent = `${S.st.boss} ${Math.max(0, Math.round(ehp))}`;
        $r('#php').style.width = Math.max(0, php / HPMAX * 100) + '%'; $r('#phpt').textContent = `我 ${php}${guard ? ' 🛡️' : ''}${focus > 1 ? ' 🔆' : ''}`; S.hud();
      };
      function refill() { while (hand.length < C.hand) { if (!draw.length) { draw = shuffle(disc); disc = []; } if (!draw.length) break; hand.push(draw.pop()); } }
      function turn() {
        if (S.ended) return;
        const r = Math.random(); intent = r < 0.5 ? C.intents[0] : r < 0.75 ? C.intents[1] : C.intents[2];
        $r('#intent').textContent = `下一招：${intent[1]}${intent[0] ? ' ' + Math.round(EATK * intent[0]) : ''}`;
        refill(); ask();
      }
      function ask() {
        sel = null; q = S.gen(); opts = T.opts(q, 4); busy = false;
        $r('#qt').textContent = T.ask(q); $r('#hint').innerHTML = K.hint(S, q);
        drawHand(); drawRunes(); bars();
        S.startQ(() => cast(null), '#tbar');
      }
      function drawHand() {
        $r('#hand').innerHTML = hand.map((c, k) => cardHTML(c, sel === k ? 'on' : '', k)).join('');
        root.querySelectorAll('#hand .card9').forEach(b => b.onclick = () => { if (busy) return; sel = +b.dataset.k; drawHand(); drawRunes(); $r('#msg').textContent = `選了「${hand[sel].name}」：點寫著正確答案的符文發動！`; });
        KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= opts.length && sel != null) cast(n - 1); else if (n >= 1 && n <= hand.length && sel == null && !busy) { sel = n - 1; drawHand(); drawRunes(); } };
      }
      function drawRunes() {
        $r('#runes').innerHTML = opts.map((v, k) => `<button class="rune9 ${sel == null ? 'wait' : ''}" data-k="${k}">${T.lab(v)}</button>`).join('');
        root.querySelectorAll('.rune9').forEach(b => b.onclick = () => { if (busy) return; if (sel == null) { $r('#msg').textContent = '👆 先選一張手牌，再點符文'; return; } cast(+b.dataset.k); });
      }
      function cast(k) {
        if (busy || S.locked || S.paused || S.ended) return; busy = true;
        if (sel == null) sel = 0;
        const secs = S.secs(); S.stopQ();
        const v = k == null ? null : opts[k], ok = T.ok(S, q, v), card = hand.splice(sel, 1)[0];
        S.record(q, ok, v, secs); disc.push(card);
        const duel = $r('#duel');
        let extra = false;
        if (ok) {
          if (card.mul) {
            let d = UNIT * card.mul * focus; if (intent[0] === 0 && card.id !== 'pierce') d *= 0.5;
            d = Math.round(d); ehp -= d; focus = 1;
            if (card.id === 'drain') php = Math.min(HPMAX, php + d);
            if (card.id === 'heavy') risk = 1.5;
            if (card.id === 'swift') extra = true;
            S.pop(duel, `${card.emo} −${d}`, '#ffde59', '64%', '20%');
            const f = $r('#foe'); f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake');
          } else if (card.id === 'guard') { guard = true; S.pop(duel, '🛡️ 架好盾牌', '#9fd6f0', '12%', '55%'); }
          else if (card.id === 'heal') { php = Math.min(HPMAX, php + Math.round(HPMAX * 0.3)); S.pop(duel, '💚 +' + Math.round(HPMAX * 0.3), '#5be08a', '12%', '55%'); }
          else if (card.id === 'focus') { focus = 2; S.pop(duel, '🔆 蓄力！下一擊 2 倍', '#ffde59', '12%', '55%'); }
        } else {
          const rb = k == null ? null : root.querySelectorAll('.rune9')[k]; if (rb) rb.classList.add('bad');
          S.pop(duel, `💨 ${card.name} 失效了`, '#ffb3ad', '20%', '30%');
        }
        bars();
        if (ehp <= 0) { S.note = `🃏 用 ${[...chosen].map(i => POOL[i].emo).join('')} 牌組打倒了 ${S.st.boss}！`; return S.finish(true); }
        if (ok && extra) { $r('#msg').textContent = '💨 連擊！可以再出一張牌'; refill(); return setTimeout(ask, 600); }
        const after = () => {
          // 魔王行動
          if (intent[0] > 0) {
            const d = guard ? 0 : Math.round(EATK * intent[0] * risk); php = Math.max(0, php - d);
            S.pop(duel, guard ? '🛡️ 擋住了！' : `💥 −${d}`, guard ? '#9fd6f0' : '#e8584b', '15%', '45%');
          } else S.pop(duel, '🛡️ 魔王在防禦', '#ccc', '60%', '45%');
          guard = false; risk = 1; bars();
          if (php <= 0) { S.note = '🃏 這次被打倒了，換個牌組再試試！'; return S.finish(false); }
          setTimeout(turn, 700);
        };
        if (ok) setTimeout(after, 500);
        else S.explain(q, v, after, v == null ? K.wrongTitle(null) : '✘ 符文選錯，牌失效了');
      }
      build();
    }
  });

  /* =========================================================
   * TD 塔防（國中）：點塔位 → 選寫著正確答案的藍圖才蓋得起來／升級；怪一波比一波強
   * 即時遊戲：答錯不暫停，下方給簡短解說，結算有完整錯題日誌
   * ========================================================= */
  put({
    id: 'TD', code: 'TD', name: '塔防', emoji: '🏹', src: '新玩法（國中熱門：塔防）', accepts: ['choice', 'tf'],
    desc: '怪物沿著三條路衝向城堡。點空的塔位，選寫著正確答案的藍圖就能蓋塔；再點一次可以升級。守住三波就贏！',
    start(S, root) {
      const C = CFG.tower; S.noHp = true;
      const LY = [22, 50, 78], SX = [28, 52], TE = ['➕', '🏹', '🔮', '⚡'], TN = ['', '弓箭塔', '魔法塔', '雷電塔'];
      const slots = []; for (let l = 0; l < 3; l++) for (const x of SX) if (slots.length < C.slots) slots.push({ lane: l, x, lv: 0, el: null, fx: 0 });
      const slow = S.mode === 'teach' ? 0.6 : 1;
      let mons = [], wave = 0, spawned = 0, spawnT = -4, castle = C.castle, open = -1, q = null, opts = [], qAge = 0, brk = 0, done = false;
      S.hudExtra = () => `<span class="pill">🌊 第 ${Math.min(wave + 1, C.waves)} / ${C.waves} 波</span><span class="pill">🏰 ${castle}</span>`;
      root.innerHTML = `<div class="td9" id="td" style="background-image:url('${S.st.bg}')">
        ${LY.map(y => `<div class="lane9" style="top:${y - 11}%"></div>`).join('')}
        <div class="castle9">🏰<b id="cs">${castle}</b></div>
        <div class="qtop" id="qt">點一個 ➕ 塔位來蓋塔</div><div class="wave" id="wv" style="pointer-events:none"></div></div>
        <div id="soft"></div><div id="hint"></div>`;
      const td = root.querySelector('#td'), soft = K.soft(root.querySelector('#soft'));
      slots.forEach((s, i) => {
        const b = document.createElement('button'); b.className = 'slot9'; b.style.left = s.x + '%'; b.style.top = LY[s.lane] + '%';
        b.onclick = () => openSlot(i); td.appendChild(b); s.el = b; drawSlot(s);
      });
      function drawSlot(s) { s.el.innerHTML = TE[s.lv] + (s.lv ? `<small>${s.lv}</small>` : ''); s.el.classList.toggle('lv', s.lv > 0); s.el.title = s.lv ? `${TN[s.lv]}（點一下升級）` : '空塔位'; }
      function openSlot(i) {
        if (S.ended || S.paused || done) return;
        const s = slots[i];
        if (open >= 0) return;
        if (s.lv >= C.maxLv) { S.pop(td, '已經是最高級了！', '#fff', s.x + '%', LY[s.lane] + '%'); return; }
        open = i; q = S.gen(); opts = T.opts(q, 4); qAge = 0;
        root.querySelector('#qt').textContent = `🔨 ${s.lv ? '升級' : '蓋塔'}：${T.ask(q)}`;
        root.querySelector('#hint').innerHTML = K.hint(S, q);
        const bp = document.createElement('div'); bp.className = 'bp9'; bp.id = 'bp';
        bp.style.left = Math.min(s.x, 62) + '%'; bp.style.top = Math.min(Math.max(LY[s.lane], 26), 74) + '%';
        bp.innerHTML = `<b>選寫著正確答案的藍圖</b>` + opts.map((v, k) => `<button data-k="${k}">📜 ${T.lab(v)}</button>`).join('');
        td.appendChild(bp);
        const btns = [...bp.querySelectorAll('button')]; btns.forEach((b, k) => b.onclick = () => answer(k)); T.keys(btns, answer);
      }
      function answer(k) {
        if (open < 0 || S.ended) return;
        const s = slots[open], v = k == null ? null : opts[k], ok = T.ok(S, q, v);
        S.record(q, ok, v, Math.round(qAge * 10) / 10);
        const bp = root.querySelector('#bp'); if (bp) bp.remove(); open = -1; KEY.pad = null;
        if (ok) { s.lv++; drawSlot(s); K.boom(td, s.x, LY[s.lane], '✨'); S.pop(td, `${TN[s.lv]}！`, '#ffde59', s.x + '%', (LY[s.lane] - 10) + '%'); root.querySelector('#soft').innerHTML = ''; }
        else { K.boom(td, s.x, LY[s.lane]); soft(q, v, v == null ? '⌛ 藍圖燒掉了' : '✘ 藍圖畫錯，塔蓋不起來'); }
        root.querySelector('#qt').textContent = '點一個塔位來蓋塔或升級'; root.querySelector('#hint').innerHTML = '';
        S.hud();
      }
      function spawn() {
        const el = document.createElement('div'); el.className = 'mon9'; el.innerHTML = `<img src="${S.st.img}" alt=""><i><b style="width:100%"></b></i>`;
        const hp = 6 * C.hpMul[wave], m = { lane: R(0, 2), x: 100, hp, max: hp, el }; el.style.top = LY[m.lane] + '%'; el.style.left = '100%';
        td.appendChild(el); mons.push(m);
      }
      const say = t => { const w = root.querySelector('#wv'); w.textContent = t; setTimeout(() => { if (w.textContent === t) w.textContent = ''; }, 1600); };
      say('🌊 第 1 波快來了，先蓋塔！');
      const stop = K.Loop(S, dt => {
        if (done) return;
        if (open >= 0) { qAge += dt; if (S.m.timer && qAge > S.qTime() * C.optTime) answer(null); }
        // 出怪
        if (wave < C.waves) {
          if (brk > 0) brk -= dt;
          else {
            spawnT += dt;
            if (spawned < C.perWave[wave] && spawnT >= C.gap) { spawnT = 0; spawn(); spawned++; }
            if (spawned >= C.perWave[wave] && !mons.length) { wave++; spawned = 0; spawnT = 0; if (wave < C.waves) { brk = 3; say(`🌊 第 ${wave + 1} 波來了！怪物更強了`); } S.hud(); }
          }
        }
        // 塔攻擊
        slots.forEach(s => {
          if (!s.lv) return; s.fx -= dt;
          const t = mons.filter(m => m.lane === s.lane && m.x > s.x - 4 && m.x - s.x <= C.range).sort((a, b) => a.x - b.x)[0];
          if (t) { t.hp -= C.dps[s.lv] * dt; if (s.fx <= 0) { s.fx = 0.35; s.el.classList.add('fire'); setTimeout(() => s.el.classList.remove('fire'), 150); } }
        });
        // 怪物移動
        const sp = C.speed[Math.min(wave, C.speed.length - 1)] * slow;
        mons = mons.filter(m => {
          if (m.hp <= 0) { K.boom(td, m.x, LY[m.lane]); m.el.remove(); return false; }
          m.x -= sp * dt; m.el.style.left = m.x + '%'; m.el.querySelector('b').style.width = Math.max(0, m.hp / m.max * 100) + '%';
          if (m.x <= 9) { castle--; m.el.remove(); root.querySelector('#cs').textContent = castle; S.pop(td, '🏰 −1', '#e8584b', '4%', LY[m.lane] + '%'); S.hud(); return false; }
          return true;
        });
        if (castle <= 0) { done = true; S.note = `🏰 城堡被攻破了（撐到第 ${wave + 1} 波）。多蓋幾座塔、早點升級試試看！`; return S.finish(false); }
        if (wave >= C.waves) { done = true; S.note = `🏰 守住了 ${C.waves} 波！城堡還剩 ${castle} 點，蓋了 ${slots.filter(s => s.lv).length} 座塔。`; return S.finish(true); }
      });
      S.cleanup = () => stop();
    }
  });

  /* =========================================================
   * SV 生存淘汰（國中，單機版）：站到寫著正確答案的格子上，倒數結束錯的格子會塌掉
   * 這一版是你和電腦對手比；全班即時連線版要另外架伺服器，不在這次範圍
   * ========================================================= */
  put({
    id: 'SV', code: 'SV', name: '生存淘汰', emoji: '🏝️', src: '新玩法（國中熱門：全班生存淘汰；單機版對電腦）', accepts: ['choice', 'tf'],
    desc: '你和 11 位電腦對手站在浮島上。倒數結束前跑到寫著正確答案的格子，錯的格子會塌掉！撐到最後就贏。（單機版，對手是電腦）',
    start(S, root) {
      const C = CFG.survive, A = AV(); S.noHp = true;
      const NAMES = ['小明', '小美', '阿傑', '小華', '小芳', '大雄', '小玉', '阿德', '小琪', '阿豪', '小安', '小樂', '小真', '阿凱'];
      const FACES = ['🙂', '😎', '🤓', '😺', '🐶', '🐸', '🐵', '🐼', '🦁', '🐯', '🐷', '🐹', '🐰', '🐻'];
      const cnt = S.mode === 'teach' ? C.teachCount : C.count;
      let lives = S.mode === 'teach' ? C.teachLives : C.lives, round = 0, q = null, opts = [], zones = [], mine = null, t = 0, phase = 'wait', age = 0;
      const ps = [{ me: true, alive: true, x: 50, y: 50 }].concat(Array.from({ length: C.players - 1 }, (_, i) => ({ name: NAMES[i % NAMES.length], face: FACES[i % FACES.length], alive: true, x: R(10, 90), y: R(10, 90) })));
      const alive = () => ps.filter(p => !p.me && p.alive).length;
      S.hudExtra = () => `<span class="pill">❤️ ${lives}</span><span class="pill">👥 剩 ${alive() + 1} 人</span><span class="pill">🔄 第 ${round} 回合</span>`;
      root.innerHTML = `<div class="svhead">🖥️ 單機版：你和 ${C.players - 1} 位電腦對手比賽（全班即時連線版需要另外架伺服器）</div>
        <div class="qbox" style="padding:8px"><div class="qtext" id="qt" style="font-size:1.6rem"></div><div class="bar time" id="cbar" style="max-width:520px;margin:4px auto"><i style="width:100%"></i><em></em></div><div id="hint"></div></div>
        <div class="plat9" id="plat"></div><div id="soft"></div>`;
      const plat = root.querySelector('#plat'), soft = K.soft(root.querySelector('#soft'));
      ps.forEach(p => { const e = document.createElement('div'); e.className = 'tok9' + (p.me ? ' me' : ''); e.innerHTML = p.me ? A.html(34) + '<small>我</small>' : `${p.face}<small>${p.name}</small>`; plat.appendChild(e); p.el = e; });
      const placeTok = p => { p.el.style.left = p.x + '%'; p.el.style.top = p.y + '%'; };
      ps.forEach(placeTok);
      const COL = ['#ffd6c9', '#cfe9f7', '#d8ead9', '#efe0fa'];
      function layout(n) {
        if (n === 2) return [[2, 2, 47, 96], [51, 2, 47, 96]];
        if (n === 3) return [[2, 2, 31, 96], [34.5, 2, 31, 96], [67, 2, 31, 96]];
        return [[2, 2, 47, 47], [51, 2, 47, 47], [2, 51, 47, 47], [51, 51, 47, 47]];
      }
      const inside = z => [z[0] + 6 + Math.random() * (z[2] - 12), z[1] + 8 + Math.random() * (z[3] - 16)];
      function next() {
        if (S.ended) return;
        if (!alive()) { S.note = '🏆 你是最後的生存者！'; return S.finish(true); }
        if (round >= C.rounds) { S.note = `🏝️ 撐完 ${C.rounds} 回合！還有 ${alive()} 位電腦對手也活著，你並列第 1 名。`; return S.finish(true); }
        round++; q = S.gen(); opts = T.opts(q, 4); mine = null; t = cnt; age = 0;
        root.querySelector('#qt').textContent = T.ask(q); root.querySelector('#hint').innerHTML = K.hint(S, q);
        const L = layout(opts.length); zones = L;
        plat.querySelectorAll('.zone9').forEach(z => z.remove());
        opts.forEach((v, k) => {
          const z = document.createElement('div'); z.className = 'zone9'; const r = L[k];
          Object.assign(z.style, { left: r[0] + '%', top: r[1] + '%', width: r[2] + '%', height: r[3] + '%', background: COL[k] });
          z.innerHTML = `<span>${k + 1}. ${T.lab(v)}</span>`; z.onclick = () => go(k); plat.insertBefore(z, plat.firstChild);
        });
        T.keys(opts, go);
        // 電腦對手：越後面的回合越容易答錯
        const right = opts.findIndex(v => T.ok(S, q, v)), f = C.rounds > 1 ? (round - 1) / (C.rounds - 1) : 0, skill = C.aiSkill[0] + (C.aiSkill[1] - C.aiSkill[0]) * f;
        ps.forEach(p => { if (p.me || !p.alive) return; let z = Math.random() < skill ? right : R(0, opts.length - 1); if (z < 0) z = 0; p.zone = z; p.go = Math.random() * cnt * 0.7; p.moved = false; });
        phase = 'run'; S.hud();
      }
      function go(k) {
        if (phase !== 'run' || S.ended || S.paused) return;
        const me = ps[0]; mine = k; [me.x, me.y] = inside(zones[k]); placeTok(me);
        plat.querySelectorAll('.zone9').forEach((z, i) => z.classList.toggle('mine', opts.length - 1 - i === k));
      }
      function resolve() {
        phase = 'wait';
        const right = opts.findIndex(v => T.ok(S, q, v)), v = mine == null ? null : opts[mine], ok = mine != null && mine === right;
        S.record(q, ok, v, Math.round(age * 10) / 10);
        const zs = [...plat.querySelectorAll('.zone9')].reverse();
        zs.forEach((z, i) => { if (i !== right) z.classList.add('fall'); });
        let out = 0;
        ps.forEach(p => { if (!p.me && p.alive && p.zone !== right) { p.alive = false; p.el.classList.add('out'); out++; } });
        if (ok) { S.pop(plat, `✔ 站對了！${out ? `淘汰 ${out} 人` : ''}`, '#2e8b57', '35%', '40%'); root.querySelector('#soft').innerHTML = ''; }
        else {
          lives--; soft(q, v, mine == null ? '⌛ 你沒有站到任何格子上' : `✘ 格子塌了！${lives > 0 ? `還剩 ${lives} 條命` : ''}`);
          if (lives <= 0) { S.note = `🏝️ 你在第 ${round} 回合被淘汰，排第 ${alive() + 1} 名（共 ${C.players} 人）。`; S.hud(); return setTimeout(() => S.finish(false), 1200); }
        }
        S.hud(); setTimeout(next, 2600);
      }
      const stop = K.Loop(S, dt => {
        if (phase !== 'run') return;
        t -= dt; age += dt;
        ps.forEach(p => { if (!p.me && p.alive && !p.moved && cnt - t >= p.go) { p.moved = true; [p.x, p.y] = inside(zones[p.zone]); placeTok(p); } });
        const bar = root.querySelector('#cbar'); bar.querySelector('i').style.width = Math.max(0, t / cnt * 100) + '%'; bar.querySelector('em').textContent = '⏱ ' + Math.max(0, Math.ceil(t)) + ' 秒後格子會塌！';
        if (t <= 0) resolve();
      });
      S.cleanup = () => stop();
      setTimeout(next, 600);
    }
  });

  /* =========================================================
   * SB 劇情分支（國中）：你的選擇和答題結果會改變故事走向與結局
   * ========================================================= */
  put({
    id: 'SB', code: 'SB', name: '劇情分支', emoji: '📖', src: '新玩法（國中熱門：劇情分支、多結局）', accepts: ['choice', 'tf', 'order'],
    desc: '一段冒險故事：走哪條路、要不要幫小狐狸由你決定；答對答錯也會改變劇情，總共有 6 種結局。',
    start(S, root) {
      const C = CFG.story, A = AV(); S.noHp = true;
      const boss = S.st.boss;
      let hearts = 3, bossUp = 0, q = null, opts = [], busy = true;
      const fl = { courage: 0, wisdom: 0, kind: 0, fox: false }, seen = [];
      S.hudExtra = () => `<span class="pill">${'❤️'.repeat(Math.max(0, hearts))}${'🤍'.repeat(Math.max(0, 3 - hearts))}</span>${fl.fox ? '<span class="pill">🦊 夥伴</span>' : ''}`;
      const NODES = {
        start: { npc: '👴', text: `「勇者啊！${boss}佔領了山上的城堡，村子的井水全都乾了。」村長緊緊握著你的手。你要走哪條路上山？`,
          choices: [['🌲 走森林小路（比較安全，但比較遠）', 'forest', { wisdom: 1 }], ['⛰️ 走山洞捷徑（比較快，但比較危險）', 'cave', { courage: 1 }]] },
        forest: { npc: '🌳', text: '森林起霧了，三棵大樹上刻著奇怪的符號。只有刻著正確答案的那棵樹後面有路。', obj: '🌳',
          ok: ['fox', '你繞過那棵樹，霧散開了，前面出現一條小路。'], bad: ['fox', '你走錯樹，在霧裡繞了好大一圈……魔王趁這段時間變強了。', { bossUp: 1 }] },
        cave: { npc: '🪨', text: '山洞深處有一扇石門，門上嵌著幾顆會發光的寶石。只有按下寫著正確答案的寶石，門才會打開。', obj: '💎',
          ok: ['fox', '轟隆隆——石門打開了，你很快就穿過了山洞。'], bad: ['fox', '寶石射出一道光，你被彈到地上（體力 −1），還好門最後還是開了。', { hearts: -1 }] },
        fox: { npc: '🦊', text: '出了山路，你看到一隻腳受傷的小狐狸，牠可憐地看著你。',
          choices: [['🩹 停下來幫牠包紮', 'river', { kind: 1, fox: true }], ['🏃 沒時間了，繼續趕路', 'river', { courage: 1 }]] },
        river: { npc: '🌊', text: '一條湍急的大河擋住去路，河面上浮著幾塊石頭，上面各寫著一個答案。', obj: '🪨',
          ok: ['gate', '你踩著正確的石頭，一步一步跳過了河！'], bad: ['gate', '石頭一翻，你掉進河裡，好不容易才游上岸（體力 −1）。', { hearts: -1 }] },
        gate: { npc: '🏯', text: `${boss}的城門上掛著幾個大鎖，只有一把鎖上寫著正確答案。`, obj: '🔒',
          ok: ['boss', '喀嚓！城門悄悄打開了，魔王還沒發現你。'], bad: ['boss', '鎖頭噴出紫色煙霧，魔王聽到聲音，做好了準備。', { bossUp: 1 }] }
      };
      root.innerHTML = `<div class="story9" style="background-image:linear-gradient(#0005,#000a),url('${S.st.bg}')"><div class="who9" id="who"></div><div class="page9" id="page"></div></div>`;
      const $r = s => root.querySelector(s), page = () => $r('#page');
      const who = npc => { $r('#who').innerHTML = A.html(84) + (npc === 'boss' ? `<img class="boss9" src="${S.st.img}" alt="">` : `<span class="npc9">${npc || ''}</span>`) + (fl.fox ? '<span class="npc9" style="font-size:2.2rem">🦊</span>' : ''); };
      const apply = fx => { if (!fx) return; Object.entries(fx).forEach(([k, v]) => { if (k === 'fox') fl.fox = v; else if (k === 'bossUp') bossUp += v; else if (k === 'hearts') hearts += v; else fl[k] += v; }); S.hud(); };
      function show(id) {
        if (S.ended) return; const n = NODES[id]; seen.push(id);
        if (id === 'boss') return bossFight();
        who(n.npc);
        if (n.choices) {
          page().innerHTML = `<p>${esc(n.text)}</p>` + n.choices.map((c, k) => `<button class="pathbtn9" data-k="${k}">${esc(c[0])}</button>`).join('');
          page().querySelectorAll('.pathbtn9').forEach(b => b.onclick = () => { const c = n.choices[+b.dataset.k]; apply(c[2]); show(c[1]); });
          KEY.pad = e => { const k = +e.key - 1; if (n.choices[k]) { apply(n.choices[k][2]); show(n.choices[k][1]); } };
          return;
        }
        quiz(n.text, n.obj, (ok, cont) => {
          const r = ok ? n.ok : n.bad; apply(r[2]);
          page().innerHTML = `<p>${esc(r[1])}</p><button class="btn blue" id="cont">繼續 ▶</button>`;
          const go = () => { KEY.ex = null; if (hearts <= 0) return ending(false); show(r[0]); };
          $r('#cont').onclick = go; KEY.pad = e => { if (e.key === 'Enter' || e.key === ' ') go(); };
        });
      }
      /* 出一題：選項是故事裡的物件（樹、寶石、石頭、鎖），排序題就把咒語排好 */
      function quiz(text, obj, done, elim) {
        q = S.gen(); busy = false;
        const head = `<p>${esc(text)}</p><div class="qtext">${esc(T.ask(q))}</div>${K.timeBar(S)}${K.hint(S, q)}`;
        const fin = v => {
          if (busy || S.locked || S.paused || S.ended) return; busy = true;
          const secs = S.secs(); S.stopQ(); const ok = T.ok(S, q, v); S.record(q, ok, v, secs); S.hud();
          if (ok) done(true); else S.explain(q, v, () => done(false), v == null ? K.wrongTitle(null) : null);
        };
        if (q.type === 'order') {
          page().innerHTML = head + '<p class="sub">📜 把咒語的字排好才能通過：</p><div id="op"></div>';
          T.order(S, $r('#op'), q, fin);
        } else {
          opts = T.opts(q, 4);
          let gone = [];
          if (elim && q.type !== 'tf') gone = shuffle(opts.map((v, k) => k).filter(k => !T.ok(S, q, opts[k]))).slice(0, elim);
          page().innerHTML = head + (gone.length ? '<p class="sub">🦊 小狐狸跳出來，叼走了一個錯誤答案！</p>' : '') +
            `<div class="objs9">${opts.map((v, k) => `<button class="obj9 ${gone.includes(k) ? 'gone' : ''}" data-k="${k}"><span>${obj}</span>${T.lab(v)}</button>`).join('')}</div>`;
          const btns = [...page().querySelectorAll('.obj9')]; btns.forEach((b, k) => b.onclick = () => fin(opts[k]));
          KEY.pad = e => { const k = +e.key - 1; if (opts[k] != null && !gone.includes(k)) fin(opts[k]); };
        }
        S.startQ(() => fin(null), '#tbar');
      }
      function bossFight() {
        let bhp = C.bossQ + bossUp, first = true; const max = bhp;
        who('boss');
        const round = msg => {
          if (S.ended) return;
          if (bhp <= 0) return ending(true);
          if (hearts <= 0) return ending(false);
          const helper = first && fl.fox ? C.helperElim : 0; first = false;
          quiz(`${msg ? msg + '　' : ''}⚔️ ${boss}（剩 ${bhp} / ${max}）：「想打倒我？先答出這題！」答對就能攻擊。`, '⚔️', ok => {
            if (ok) { bhp--; round('💥 打中了！'); } else { hearts--; S.hud(); round('😣 被魔王反擊了！'); }
          }, helper);
        };
        round(bossUp ? `魔王變強了（多了 ${bossUp} 點防護）。` : '');
      }
      function ending(won) {
        S.stopQ(); KEY.pad = null;
        const acc = S.total ? S.correct / S.total : 0;
        let t;
        if (!won) t = '🌙 撤退結局：你帶著傷回到村子。村長說：「沒關係，練得更強再去吧！」';
        else if (fl.fox && acc >= 0.8) t = '🌈 完美結局：魔王倒下時，小狐狸身上發出光芒——原來牠是山神的孩子！山神解開了魔王的詛咒，井水又湧了出來，連魔王也變回了守護森林的大熊。';
        else if (fl.fox) t = '🦊 夥伴結局：你打倒了魔王，小狐狸跟著你回到村子，成了村子的守護小狐。';
        else if (!bossUp) t = '⚡ 神速結局：你一路都答對，魔王還來不及準備就被你打敗了！村民說你是「閃電勇者」。';
        else if (fl.courage >= 2) t = '⚔️ 勇者結局：你走最危險的路、最快趕到，村民把你的故事刻在村口的石碑上。';
        else t = '🏆 勝利結局：井水又湧出來了，村子恢復了笑聲。';
        who(won ? '🎉' : '🌙');
        page().innerHTML = `<div class="ending9">${esc(t)}</div><p class="sub">你走過的路：${seen.filter(s => s !== 'boss').map(s => NODES[s].npc).join(' → ')} → ${won ? '🏆' : '🌙'}　（共有 6 種結局，換條路、換個選擇再玩看看！）</p><button class="btn" id="fin">看結算 ▶</button>`;
        S.note = t;
        $r('#fin').onclick = () => S.finish(won);
      }
      show('start');
    }
  });
})();
