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
  .gw{position:relative;height:min(56vh,440px);overflow:hidden;touch-action:none;user-select:none;perspective:320px;background:#2b2545}
  .gw .sky{position:absolute;left:0;right:0;top:0;height:34%;background:linear-gradient(#2b2545,#7a5c8f 70%,#c99a7a)}
  .gw .ground{position:absolute;inset:0;width:100%;height:100%}
  .gw .ghost{position:absolute;left:50%;transform:translate(-50%,-100%);z-index:2;transition:filter .2s;filter:drop-shadow(0 0 8px #fff8);width:1em;height:1em;line-height:1;perspective:700px}
  .gw .ghost.look{filter:drop-shadow(0 0 14px #ff4040)}
  .gw .gt{display:block;width:1em;height:1em;position:relative;transform-style:preserve-3d;transition:transform .35s}
  .gw .gt svg{position:absolute;left:0;top:0;width:1em;height:1em;backface-visibility:hidden;-webkit-backface-visibility:hidden}
  .gw .gt .gb{transform:rotateY(180deg)}
  .gw .ghost.away .gt{transform:rotateY(180deg)}.gw .ghost.turn .gt{transform:rotateY(145deg)}.gw .ghost.look .gt{transform:rotateY(0)}
  .gw .ghost.away::after{content:'背對你';position:absolute;left:50%;bottom:-1.2em;transform:translateX(-50%);font-size:12px;color:#fff;white-space:nowrap}
  .gw .me{position:absolute;left:50%;top:80%;font-size:2.6rem;z-index:4}
  .gw .ai{position:absolute;transform:translate(-50%,-100%);z-index:3;text-align:center;line-height:1;pointer-events:none}
  .gw .ai small{display:block;font-size:11px;background:#0007;color:#fff;border-radius:6px;padding:0 4px;white-space:nowrap;margin-top:1px}
  .gw .rank9k{position:absolute;right:6px;top:6px;z-index:6;background:#fffdf8ee;border-radius:12px;padding:4px 8px;font-size:.78rem;font-weight:800;box-shadow:0 3px 10px #0004;min-width:150px}
  .gw .rank9k div{display:flex;align-items:center;gap:4px;margin:2px 0}.gw .rank9k b{width:1.3em;text-align:center}
  .gw .rank9k i{flex:1;height:6px;background:#ddd;border-radius:4px;overflow:hidden;position:relative;display:block}.gw .rank9k i em{position:absolute;left:0;top:0;bottom:0;background:#e0a100;border-radius:4px}
  .gw .rank9k .you{color:#c0504d}
  .gw .light{position:absolute;top:8px;left:8px;font-weight:900;padding:4px 12px;border-radius:99px;color:#fff;z-index:5}
  .gw .say:empty{display:none}
  .gw .say{position:absolute;top:8px;right:8px;font-weight:900;background:#fff;border-radius:12px;padding:4px 10px;z-index:5}
  .gw .sign{position:absolute;left:50%;top:58%;transform:translate(-50%,-50%) scale(0);background:#f3e2b8;border:4px solid #8a6a3a;border-radius:10px;padding:6px 16px;font-size:clamp(1.15rem,4.6vw,2rem);font-weight:900;color:#3b3a4a;z-index:6;transition:transform .25s;white-space:normal;width:max-content;max-width:90%;box-sizing:border-box;text-align:center;line-height:1.35;word-break:break-word}   /* 會換行，不再衝出螢幕 */
  .gw .sign.long{font-size:clamp(.98rem,3.6vw,1.45rem)}.gw .sign.xlong{font-size:clamp(.86rem,3.1vw,1.15rem);line-height:1.3}
  .gw .sign.on{transform:translate(-50%,-50%) scale(1)}
  .gw .dist{position:absolute;left:10%;right:10%;bottom:6px;height:6px;background:#0004;border-radius:6px;z-index:5}.gw .dist i{display:block;height:100%;background:#ffde59;border-radius:6px}
  .gw.caught{animation:flashr .5s}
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
  .silk2 .web{position:absolute;inset:0;width:100%;height:100%;cursor:pointer}
  .silk2 .rope{position:absolute;top:0;bottom:0;width:4px;background:#eee;opacity:.8;cursor:pointer}
  .silk2 .rope::before{content:"";position:absolute;left:-40px;right:-40px;top:0;bottom:0}
  .silk2 .lbl{position:absolute;bottom:8px;transform:translateX(-50%);font-size:1.4rem;font-weight:900;color:#fff;background:#0006;border-radius:10px;padding:2px 12px}
  .silk2 .who{position:absolute;font-size:2.4rem;transform:translate(-50%,-50%);transition:left .25s,top .3s;z-index:3}
  .silk2 .spd{position:absolute;left:50%;font-size:3rem;transform:translate(-50%,-50%);z-index:2}
  .silk2 .lotus{position:absolute;left:50%;font-size:2.4rem;transform:translate(-50%,-50%)}
  .silk2 .stmt{position:absolute;top:8px;left:50%;transform:translateX(-50%);background:#fffdf8;border-radius:14px;padding:6px 16px;font-size:clamp(1rem,4.2vw,1.5rem);font-weight:900;z-index:5;white-space:normal;width:max-content;max-width:92%;box-sizing:border-box;text-align:center;line-height:1.3;word-break:break-word}
  .silk2 .gapw{position:absolute;right:8px;top:56px;color:#fff;font-weight:900;background:#c0504d;border-radius:10px;padding:2px 8px;z-index:5}
  .w3.race{height:min(74vh,580px)}
  .rank9{position:absolute;top:8px;left:50%;transform:translateX(-50%);z-index:6;display:flex;gap:4px;background:rgba(255,255,255,.55);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);border-radius:99px;padding:3px 8px;font-weight:900;font-size:.9rem;white-space:nowrap;box-shadow:0 2px 8px #0003}
  .rank9 span{padding:0 6px;border-radius:99px}.rank9 span.me{background:#ffde59}
  .rpanel{position:absolute;z-index:6;background:rgba(255,255,255,.55);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);border-radius:16px;padding:8px;box-shadow:0 4px 14px #0003}
  .rq{left:8px;top:48px;width:min(42%,320px);max-height:calc(100% - 64px);overflow:auto;text-align:center}
  .rq .choices{display:grid;grid-template-columns:1fr;gap:6px;margin:4px 0 0}
  .rq .choices button{min-height:44px;padding:4px 8px;font-size:1.15rem;background:rgba(255,255,255,.75)}
  .rq .bar{max-width:100%!important;margin:0 0 4px!important}
  .rq .hintline{font-size:.8rem;margin:2px 0;padding:2px 6px}
  @media(max-width:600px){.rq{width:46%;top:40px;padding:6px}.rq .qtext{font-size:1.02rem!important}.rq .choices button{min-height:38px;font-size:1rem}.rq .hintline{display:none}.rc button{width:72px;height:72px}}
  .rc{right:8px;bottom:12px;display:flex;gap:12px;background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;padding:0}
  .rc button{width:88px;height:88px;border-radius:22px;border:2px solid #fff9;background:rgba(255,255,255,.5);font-size:2.2rem;box-shadow:0 4px 12px #0003;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
  .rc button:active{background:rgba(255,222,89,.8)}
  .mono-top{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:4px 0}
  .mono-top span{border:2px solid var(--line);border-radius:12px;padding:3px 10px;background:#fff;font-weight:800}
  .mono-top span.turn{border-color:var(--a);background:#fff3ee}
  .board .sq.o0{box-shadow:inset 0 0 0 4px #e07a5f}.board .sq.o1{box-shadow:inset 0 0 0 4px #3d8fb0}.board .sq.o2{box-shadow:inset 0 0 0 4px #e0a100}
  .board .sq .pr{position:absolute;top:1px;left:3px;font-size:.6rem;color:#888}
  .board .sq .lv{position:absolute;top:0;right:2px;font-size:.7rem}
  .board .sq .toks{position:absolute;bottom:-2px;left:0;right:0;text-align:center;font-size:1.1rem;line-height:1}
  .board{position:relative}
  .board .mid:has(.qtext){position:absolute;grid-column:auto;grid-row:auto;inset:1.5%;z-index:6;justify-content:flex-start;overflow-y:auto;padding:10px 12px;box-shadow:0 8px 24px #0005;border-style:solid}
  .board .mid .qtext{font-size:clamp(1.1rem,4.6vw,1.5rem)!important;line-height:1.45;word-break:break-word}
  .board .mid .choices{width:100%}
  .board .mid .choices button{white-space:normal}
  .board .mid .choices{grid-template-columns:1fr 1fr;gap:6px;margin:0}
  .board .mid .choices button{min-height:42px;font-size:1.1rem}
  .mlog{max-width:420px;margin:4px auto;font-size:.9rem;color:var(--soft);min-height:1.4em;text-align:center}
  `;
  document.head.appendChild(css);

  /* =========================================================
   * I 答題賽車
   * ========================================================= */
  put({
    id: 'I', code: 'I', name: '答題賽車', emoji: '🏎️', src: '打字賽車（12-13 改成 3D 第一人稱；12-14 改成「題目下面直接選答案」）',
    desc: '3D 賽車！題目和答案就在畫面下面：答對車子噴射加速，答錯打滑變慢。跑道上的電腦車如果被你撞到，要答一題——答對把他撞飛，答錯換你拋錨！整條賽道要答完 10 題，終點才會出現。按 🔭 可以切成從上往下看（看到車頂）。',
    fits: ['反應型', '換車道', '有競爭感'],
    start(S, root) {
      const C = CFG.race; S.noHp = true;
      const per = K.travel(S, C.timeMul) * (S.mode === 'teach' ? C.teachSlow : 1), v0 = C.speed, LXW = [-3, 0, 3], FIN = C.finishGap || 140;
      const me = { d: 0, lane: 1, x: 0, boost: 0, spin: 0, broke: 0 };
      const ai = C.ai.map((f, k) => ({ name: ['小藍', '小綠', '小黃'][k], color: [0x2f6fdb, 0x2ea44f, 0xf2c200][k], d: [12, 6, -6][k], x: LXW[k], lane: k, v: v0 * f * (0.96 + Math.random() * 0.08), done: 0, fly: 0, dcd: 4 }));
      let rankKey = '', asked = 0, finishD = null, fin = false, tt = 0, top = false, q = null, opts = [], duel = null, qAge = 0, busy = false;
      let rankNow = 1;
      S.hudExtra = () => `<span class="pill">🏁 第 ${rankNow} 名</span><span class="pill">❓ 已答 ${asked} / ${C.goal}</span>`;
      root.innerHTML = `<div class="w3 race" id="w3"><div class="rank9" id="rk"></div><canvas id="cv"></canvas><button class="vbtn" id="vw">🔭 從上面看</button><div class="load" id="ld">載入 3D 中…</div>
          <div class="rpanel rq" id="qp"><div id="dl" style="font-weight:900;color:#c0392b;min-height:1.2em;font-size:.9rem"></div><div class="qtext" id="qt" style="font-size:1.35rem;margin:0 0 4px">準備出發…</div>${K.timeBar(S)}<div id="hint"></div><div class="choices" id="ch"></div></div>
          <div class="rpanel rc"><button id="bl">◀</button><button id="br">▶</button></div></div>
        <div id="soft"></div><small class="sub" style="display:block;text-align:center">← → 或右邊的按鈕換車道｜左邊選答案（按 1～4 或直接點）｜撞到電腦車畫面會暫停，答完題才繼續｜🔭 切換視角</small>`;
      const host = root.querySelector('#w3'), soft = K.soft(root.querySelector('#soft')), $q = s => root.querySelector(s);
      K.need3D(err => { if (S.ended) return; if (err || !window.THREE) return K.no3D(root); init(); });
      function init() {
        const v3 = K.mk3D(S, host, $q('#cv')); if (!v3) return K.no3D(root);
        $q('#ld').remove();
        const { ren, cam } = v3, scene = new THREE.Scene();
        scene.background = new THREE.Color(0x9fd3ef); scene.fog = new THREE.Fog(0x9fd3ef, 70, 230);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x88aa66, .95)); const sun = new THREE.DirectionalLight(0xffffff, .8); sun.position.set(20, 40, 10); scene.add(sun);
        const M = c => new THREE.MeshLambertMaterial({ color: c });
        const total = 4000;
        const grass = new THREE.Mesh(new THREE.PlaneGeometry(400, total + 80), M(0x6cc24a)); grass.rotation.x = -Math.PI / 2; grass.position.z = -(total / 2 - 40); scene.add(grass);
        const rc = document.createElement('canvas'); rc.width = 64; rc.height = 64; const rx = rc.getContext('2d'); rx.fillStyle = '#4d5170'; rx.fillRect(0, 0, 64, 64); rx.fillStyle = '#ffffffcc'; rx.fillRect(20, 6, 3, 30); rx.fillRect(41, 6, 3, 30); rx.fillStyle = '#ffde59'; rx.fillRect(0, 0, 4, 64); rx.fillRect(60, 0, 4, 64);
        const rtex = new THREE.CanvasTexture(rc); rtex.wrapS = rtex.wrapT = THREE.RepeatWrapping; rtex.repeat.set(1, total / 8);
        const road = new THREE.Mesh(new THREE.PlaneGeometry(10, total), new THREE.MeshLambertMaterial({ map: rtex })); road.rotation.x = -Math.PI / 2; road.position.set(0, .02, -(total / 2 - 40)); scene.add(road);
        // 終點線＋拱門：答滿題數才會出現
        const finG = new THREE.Group(); finG.visible = false; scene.add(finG);
        const fc = document.createElement('canvas'); fc.width = 128; fc.height = 32; const fx = fc.getContext('2d'); for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { fx.fillStyle = (i + j) % 2 ? '#fff' : '#222'; fx.fillRect(i * 8, j * 8, 8, 8); }
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(10, 2.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(fc) })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, .04, 0); finG.add(fl);
        [-5.2, 5.2].forEach(x => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, 7, 8), M(0xdddddd)); p.position.set(x, 3.5, 0); finG.add(p); });
        const ban = new THREE.Mesh(new THREE.BoxGeometry(10.8, 1.6, .3), [M(0xe0a100), M(0xe0a100), M(0xe0a100), M(0xe0a100), new THREE.MeshBasicMaterial({ map: K.textTex('🏁 終點', '#fffdf8', '#3b3a4a', 320, 96) }), M(0xe0a100)]); ban.position.set(0, 6.6, 0); finG.add(ban);
        // 路邊的樹
        const tkG = new THREE.CylinderGeometry(.3, .4, 2, 6), lfG = new THREE.ConeGeometry(1.6, 4, 8), tkM = M(0x6b4a2b), lfM = M(0x2f9e44);
        for (let z = 20; z > -2600; z -= 13) [-1, 1].forEach(sd => { const tr = new THREE.Group(), a = new THREE.Mesh(tkG, tkM), b = new THREE.Mesh(lfG, lfM); a.position.y = 1; b.position.y = 4; tr.add(a, b); tr.position.set(sd * (8.5 + Math.random() * 7), 0, z + Math.random() * 6); tr.scale.setScalar(.9 + Math.random() * .5); scene.add(tr); });
        // 賽車：車身顏色＋比較亮的車頂（從上面看會看到車頂）；自己的車穿車庫買的外觀
        function mkCar(color, st) {
          const g = new THREE.Group(), add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
          add(new THREE.BoxGeometry(1.9, .7, 3.8), M(color), 0, .6, 0);
          add(new THREE.BoxGeometry(1.5, .55, 1.9), new THREE.MeshLambertMaterial({ color, emissive: 0xffffff, emissiveIntensity: .22 }), 0, 1.15, .25);
          add(new THREE.BoxGeometry(1.3, .12, 1.5), M(0xffffff), 0, 1.46, .25);
          if (st && st.stripe.color != null) add(new THREE.BoxGeometry(.38, .04, 3.8), M(st.stripe.color), 0, 1.53, 0);
          if (st && st.stripe.color != null) add(new THREE.BoxGeometry(.38, .04, 3.6), M(st.stripe.color), 0, .96, 0);
          if (st && st.deco.emoji) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.font = '96px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(st.deco.emoji, 64, 70); const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true })); pl.rotation.x = -Math.PI / 2; pl.position.set(0, 1.58, .25); g.add(pl); }
          [[-1, -1.2], [1, -1.2], [-1, 1.2], [1, 1.2]].forEach(([sx, z]) => { const w = add(new THREE.CylinderGeometry(.42, .42, .35, 12), M(0x222222), sx * .95, .42, z); w.rotation.z = Math.PI / 2; });
          return g;
        }
        const GS = window.CART_GARAGE && window.CART_GARAGE.style('car'), car = mkCar(GS ? GS.paint.color : 0xe03131, GS); scene.add(car);
        const aiMesh = ai.map(a => { const m = mkCar(a.color); scene.add(m); return m; });
        const lane = d => { me.lane = Math.max(0, Math.min(2, me.lane + d)); };
        $q('#bl').onclick = () => lane(-1); $q('#br').onclick = () => lane(1);
        host.addEventListener('pointerdown', e => { if (e.target.closest('.vbtn, .rpanel')) return; const r = host.getBoundingClientRect(); lane(e.clientX - r.left < r.width / 2 ? -1 : 1); });
        const vw = $q('#vw'); vw.onclick = e => { e.stopPropagation(); top = !top; vw.textContent = top ? '🚗 坐在車裡' : '🔭 從上面看'; };
        K.swipe(host, d => d === 'L' ? lane(-1) : d === 'R' ? lane(1) : 0);

        /* ---------- 題目：答案在題目下面直接選 ---------- */
        function nextQ() {
          if (S.ended || fin) return;
          if (asked >= C.goal) { $q('#qp').style.display = 'none'; return; }
          q = S.gen(); opts = K.opts(q); qAge = 0; busy = false;
          $q('#qt').textContent = K.ask(q); $q('#hint').innerHTML = K.hint(S, q);
          $q('#dl').textContent = duel ? `💥 撞到 ${duel.name} 了！畫面暫停，答對把他撞飛，答錯換你拋錨！` : '';
          const ch = $q('#ch'); ch.innerHTML = opts.map((o, i) => `<button data-k="${i}"><small style="color:#aaa;font-size:.75rem">${i + 1}</small> ${K.lb(o)}</button>`).join('');
          ch.querySelectorAll('button').forEach(b => b.onclick = () => answer(opts[+b.dataset.k]));
          S.startQ(() => answer(null), '#tbar');
        }
        function answer(v) {
          if (busy || !q || S.locked || S.paused || S.ended) return; busy = true;
          const secs = S.secs(); S.stopQ(); const cq = q, ok = v != null && S.same(v, cq.ans); q = null; S.record(cq, ok, v, secs); asked++; S.hud();
          $q('#ch').innerHTML = ''; $q('#dl').textContent = '';
          if (duel) {
            const a = duel; duel = null; a.dcd = 5;
            if (ok) { a.fly = 1.8; a.d = Math.max(0, a.d - 45); S.pop(host, `💥 把 ${a.name} 撞飛了！`, '#ffde59', '40%', '40%'); me.boost = per * C.nitroT * .6; }
            else { me.broke = 3.6; me.boost = 0; S.pop(host, '🔧 拋錨了！', '#c0504d', '45%', '45%'); soft(cq, v, '💥 撞車答錯，車子拋錨了！'); }
          } else if (ok) { me.boost = per * C.nitroT; me.spin = 0; S.pop(host, '🔥 噴射加速！', '#ffde59', '45%', '55%'); }
          else { me.spin = per * C.spinT; me.boost = 0; soft(cq, v, '💦 答錯了，車子打滑變慢！'); }
          if (asked >= C.goal) { finishD = me.d + FIN; finG.position.z = -finishD; finG.visible = true; $q('#qp').style.display = 'none'; S.pop(host, '🏁 終點就在前方！', '#fff', '40%', '30%'); return; }
          setTimeout(nextQ, ok ? 600 : 900);
        }
        KEY.pad = e => { if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); lane(-1); } if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); lane(1); } if (e.key === 'v' || e.key === 'ArrowUp') { e.preventDefault(); vw.click(); } const n = +e.key; if (q && n >= 1 && n <= opts.length) answer(opts[n - 1]); };
        window.__I3 = { st: () => ({ me, asked, finishD, duel: duel && duel.name, top, ai: ai.map(a => ({ d: a.d, lane: a.lane })) }), lane, correct: () => q ? opts.findIndex(o => S.same(o, q.ans)) : -1, ask: () => q && q.q, hitAI: k => { me.lane = ai[k].lane; me.d = ai[k].d; } };   // 自動測試用
        let fov = 66;
        nextQ();
        S.cleanup = (() => { const stop = K.Loop(S, dt => {
          // 即時名次：自己和三台電腦車，誰跑得遠誰在前面
          { const all = [{ n: '你', d: me.d, me: 1 }].concat(ai.map(a => ({ n: a.name, d: a.d }))).sort((p, q2) => q2.d - p.d), key = all.map(x => x.n).join(','), MD = ['🥇', '🥈', '🥉', '4️⃣'];
            if (key !== rankKey) { rankKey = key; const r = all.findIndex(x => x.me) + 1; $q('#rk').innerHTML = all.map((x, i) => `<span class="${x.me ? 'me' : ''}">${MD[i]} ${x.n}</span>`).join(''); if (r !== rankNow) { rankNow = r; S.hud(); } } }
          if (duel) { ren.render(scene, cam); return; }   // 撞到對手：畫面暫停，答完題才繼續
          tt += dt; me.boost -= dt; me.spin -= dt; me.broke -= dt; if (q) qAge += dt;
          const v = v0 * (me.broke > 0 ? .12 : me.boost > 0 ? C.nitro : me.spin > 0 ? C.spinMul : 1);
          me.d += v * dt; me.x += (LXW[me.lane] - me.x) * Math.min(1, dt * 10);
          ai.forEach(a => {
            // 橡皮筋：電腦車領先太多會慢下來、落後會追上來，再加上隨機「衝刺／失誤」，像一群人在比賽
            a.mt = (a.mt || 0) - dt; if (a.mt <= 0) { a.mt = 3 + Math.random() * 5; a.mood = C.mood[0] + Math.random() * (C.mood[1] - C.mood[0]); }
            a.dcd -= dt; a.fly -= dt;
            const diff = (a.d - me.d) / (v0 * 6); let band = Math.max(C.band[1], Math.min(C.band[2], 1 - C.band[0] * diff * 6)); if (a.fly > 0) band = .25;
            a.d += a.v * (a.mood || 1) * band * dt; if (Math.random() < dt * 0.25) a.lane = R(0, 2); a.x += (LXW[a.lane] - a.x) * Math.min(1, dt * 3);
            // 撞到對手：同一條車道、距離很近 → 要答一題
            if (!duel && !finishD && a.dcd <= 0 && a.fly <= 0 && Math.abs(a.d - me.d) < 4 && Math.abs(a.x - me.x) < 1.6) { duel = a; $q('#dl').textContent = `💥 撞到 ${a.name} 了！畫面暫停，答對把他撞飛，答錯換你拋錨！`; if (!q && !busy) nextQ(); }
          });
          if (!q && !busy && asked < C.goal && !fin && $q('#ch').innerHTML === '') { /* 等 nextQ 的計時 */ }
          const nb = null; void nb;
          car.position.set(me.x, 0, -me.d); car.rotation.y = (me.broke > 0 ? Math.sin(tt * 40) * .15 : me.spin > 0 ? Math.sin(tt * 30) * .5 : (LXW[me.lane] - me.x) * -.08); car.visible = top;
          ai.forEach((a, k) => { const m = aiMesh[k]; m.position.set(a.x + (a.fly > 0 ? (k % 2 ? 4 : -4) * (1.8 - a.fly) : 0), a.fly > 0 ? Math.sin((1.8 - a.fly) / 1.8 * Math.PI) * 5 : 0, -a.d); m.rotation.set(0, (LXW[a.lane] - a.x) * -.08, a.fly > 0 ? (1.8 - a.fly) * 7 : 0);
            });
          const tf = (me.boost > 0 ? 82 : 66); fov += (tf - fov) * Math.min(1, dt * 6); if (Math.abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); }
          if (top) { cam.position.set(me.x * .4, 30, -me.d + 11); cam.lookAt(me.x * .4, 0, -me.d - 20); }
          else { cam.position.set(me.x, 1.4 + (me.spin > 0 || me.broke > 0 ? 0 : Math.sin(tt * 40) * .015), -me.d + .4); cam.lookAt(me.x * .5, 1.25, -me.d - 14); if (me.spin > 0 || me.broke > 0) cam.rotation.z += Math.sin(tt * 28) * .12; }
          ren.render(scene, cam);
          if (!fin && finishD && me.d >= finishD) {
            fin = true; const rank = 1 + ai.filter(a => a.d >= finishD).length;
            S.note = `🏁 你是第 <b>${rank}</b> 名衝過終點！（前 ${rank - 1} 位：${ai.filter(a => a.d >= finishD).map(a => a.name).join('、') || '沒有'}）${rank === 1 ? '冠軍！🏆' : '答對越多、噴射越多，撞飛對手更能領先，下次拿第一！'}`; S.finish(true);
          }
        }); return () => { stop(); v3.dispose(); }; })();
      }
    }
  });

  /* =========================================================
   * K 一二三木頭人（Eric 12-11 改版）：遠方有一隻鬼，我們在平地往前走；
   * 走到隨機的距離會冒出題目路牌，答對才能繼續走。鬼回頭（紅燈）時在動就退回上一個路牌。
   * ========================================================= */
  put({
    id: 'K', code: 'K', name: '一二三木頭人', emoji: '👻', src: '貓咪木頭人',
    desc: '遠方有一隻鬼背對著你（只看得到它的背影）。按住「走」往前走，鬼喊完「一二三木頭人」回頭時要停！走一段路會冒出題目路牌，答對才能繼續走。被鬼看到在動，就退回上一個路牌。走到鬼面前拍牠一下就贏了！',
    fits: ['反應型', '要專心看燈號', '低年級友善'],
    start(S, root) {
      const C = CFG.redlight; S.noHp = true;
      const seg = 88 / C.questions, STOP = Array.from({ length: C.questions }, (_, i) => 4 + seg * i + seg * (0.25 + Math.random() * 0.65));
      const AIS = [['🤖', '小藍', -.55], ['🦊', '小狐', .55], ['🐱', '小橘', 0]].map(([e, n, ln], i) => ({ e, n, ln, p: 0, safe: 0, qi: 0, wait: 0, pend: false, go: true, done: false, spd: (S.mode === 'teach' ? [.62, .7, .78] : S.mode === 'extreme' ? [.98, 1.06, 1.14] : [.84, .92, 1.0])[i], acc: (S.mode === 'teach' ? [.55, .65, .75] : S.mode === 'extreme' ? [.8, .88, .94] : [.65, .75, .85])[i], el: null }));
      let fin = 0, myRank = 0;
      let p = 0, walking = false, light = 'g', tl = R(C.greenMin, C.greenMax), si = 0, q = null, vals = [], caught = 0, qAge = 0, safe = 0, t = 0;
      const warn = S.mode === 'teach' ? C.teachWarn : C.warn;
      S.hudExtra = () => `<span class="pill">🏁 第 ${rankOf()} 名</span><span class="pill">🪧 路牌 ${si} / ${C.questions}</span><span class="pill">👀 被抓 ${caught}</span>`;
      root.innerHTML = `<div class="gw" id="rl"><div class="sky"></div><svg class="ground" id="gd" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>
        <span class="ghost" id="gh"><span class="gt"><svg class="gf" viewBox="0 0 100 110"><path d="M8 102V46a42 42 0 0 1 84 0v56l-14-10-14 10-14-10-14 10-14-10z" fill="#fff" stroke="#c9c9e6" stroke-width="3"/><ellipse cx="35" cy="48" rx="7" ry="11" fill="#222"/><ellipse cx="65" cy="48" rx="7" ry="11" fill="#222"/><ellipse cx="50" cy="75" rx="8" ry="10" fill="#222"/><circle cx="35" cy="44" r="2.5" fill="#ff4040"/><circle cx="65" cy="44" r="2.5" fill="#ff4040"/></svg><svg class="gb" viewBox="0 0 100 110"><path d="M8 102V46a42 42 0 0 1 84 0v56l-14-10-14 10-14-10-14 10-14-10z" fill="#d6d6ee" stroke="#9a9ac4" stroke-width="3"/><path d="M50 12V92" stroke="#9a9ac4" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M42 8q8-10 16 0" fill="none" stroke="#9a9ac4" stroke-width="4" stroke-linecap="round"/><path d="M26 66q12 8 24 0M50 66q12 8 24 0" fill="none" stroke="#b5b5da" stroke-width="2.5"/></svg></span></span><span class="say" id="say"></span><span class="light" id="lt"></span>
        <div class="sign" id="sign"></div><span class="me" id="me">${window.CART_AVATAR ? window.CART_AVATAR.html(130) : '🧒'}</span><div class="rank9k" id="rk"></div><div class="dist"><i id="dbar"></i></div></div>
        <div id="hint"></div><div class="choices" id="ch" style="max-width:520px;margin:6px auto"></div>
        <div class="ctrl"><button class="walk" id="walk" style="max-width:260px">🚶 按住往前走</button></div><small class="sub" style="display:block;text-align:center">電腦：按住空白鍵或 ↑ 走；路牌題目按 1～4 或點選項</small>`;
      const rl = root.querySelector('#rl'), me = root.querySelector('#me'), wb = root.querySelector('#walk'), gh = root.querySelector('#gh'), gd = root.querySelector('#gd');
      const setWalk = on => { walking = on && !S.locked && !S.paused && !q; wb.classList.toggle('on', walking); };
      K.hold(wb, setWalk);
      KEY.pad = e => { if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); setWalk(true); } const n = +e.key; if (n >= 1 && n <= 4) pick(n - 1); };
      const up = e => { if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') setWalk(false); };
      document.addEventListener('keyup', up);
      const rankOf = () => 1 + AIS.filter(a => a.done || a.p > p).length;
      /* 電腦玩家也是水彩小人：隨機搭配髮型、髮色、衣服、種族，畫成「背面」（因為牠們在你前面跑向鬼） */
      const rndProf = i => { const O = K.HERO_OPT, pk = k => O[k][R(0, O[k].length - 1)][0]; return { gender: i === 1 ? 'f' : i === 0 ? 'm' : (Math.random() < .5 ? 'f' : 'm'), hair: pk('hair'), hairColor: pk('hairColor'), face: pk('face'), skin: pk('skin'), body: pk('body'), outfit: pk('outfit'), outfitColor: pk('outfitColor'), species: ['human', 'human', 'elf', 'cat', 'bunny'][R(0, 4)], accColor: pk('accColor') }; };
      AIS.forEach((a, i) => {
        a.el = document.createElement('div'); a.el.className = 'ai'; a.el.innerHTML = `<img alt="" style="height:4rem;width:auto;display:block;margin:0 auto" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="><small>${a.n}</small>`; rl.appendChild(a.el);
        const prof = rndProf(i); K.heroPartsReady(() => { try { a.img = K.hero2D(prof, {}, 160, 'back').toDataURL('image/png'); a.el.firstChild.src = a.img; } catch (e) {} });
      });
      function aiLight(l) {                     // 燈號變了，電腦玩家各自決定要不要停（有時候會來不及停，被鬼抓到）
        AIS.forEach(a => {
          if (a.done) return;
          if (l === 'w') a.go = Math.random() > (S.mode === 'teach' ? .9 : .78);
          else if (l === 'r') { if (a.go && a.wait <= 0 && !a.pend) { a.p = a.safe; a.wait = 1.6; a.go = false; } }
          else a.go = true;
        });
      }
      function aiStep(dt) {
        AIS.forEach(a => {
          if (a.done) return;
          if (a.wait > 0) { a.wait -= dt; if (a.wait <= 0 && a.pend) { if (Math.random() < a.acc) { a.pend = false; a.safe = a.p; a.qi++; } else a.wait = 2 + Math.random() * 3; } return; }
          if (!a.go || light === 'r') return;
          a.p += C.walk * a.spd * dt;
          if (a.qi < C.questions && a.p >= STOP[a.qi]) { a.p = STOP[a.qi]; a.pend = true; a.wait = 2.5 + Math.random() * 4 * (S.mode === 'teach' ? 1.4 : 1); }
          if (a.p >= 100) { a.p = 100; a.done = true; a.rank = ++fin; S.pop(rl, `${a.n} 先拍到鬼了（第 ${a.rank} 名）`, '#c0504d', '60%', '12%'); }
        });
      }
      let rkT = 0;
      function showRank(dt) {
        rkT -= dt; if (rkT > 0) return; rkT = .25;
        { const r = rankOf(); if (r !== myRank) { myRank = r; S.hud(); } }
        const rows = [{ n: '你', e: '🧒', v: p, me: true }].concat(AIS.map(a => ({ n: a.n, e: a.e, img: a.img, v: a.done ? 100 : a.p }))).sort((x, y) => y.v - x.v);
        root.querySelector('#rk').innerHTML = rows.map((r, i) => `<div class="${r.me ? 'you' : ''}"><b>${['🥇', '🥈', '🥉', '4'][i]}</b><span>${r.img ? `<img src="${r.img}" style="height:1.4em;vertical-align:middle" alt="">` : (r.me ? '🧒' : r.e)}${r.n}</span><i><em style="width:${Math.min(100, r.v)}%"></em></i></div>`).join('');
      }
      function drawAI() {
        const HZ = 33, yz = z => HZ + (100 - HZ) / z, hw = y => 1.2 + (y - HZ) / (100 - HZ) * 22;
        AIS.forEach(a => {
          const d = a.p - p; if (d <= 0.5 || d > 95) { a.el.style.display = 'none'; return; }
          const z = 1 + d * 0.16, y = yz(z) - 4, sc = 1 / z; a.el.style.display = ''; a.el.style.left = (50 + a.ln * hw(y) * .85) + '%'; a.el.style.top = y + '%';
          a.el.firstChild.style.height = (8 * Math.max(.4, sc)) + 'rem'; a.el.style.opacity = a.done ? .5 : 1; a.el.style.zIndex = 3;
        });
      }
      function ui() {
        const lt = root.querySelector('#lt'); lt.textContent = light === 'r' ? '🔴 鬼回頭了！不要動' : light === 'w' ? '🟡 一、二、三……' : '🟢 鬼沒在看 快走'; lt.style.background = light === 'r' ? '#c0504d' : light === 'w' ? '#e0a100' : '#2e8b57';
        root.querySelector('#say').textContent = light === 'w' ? '一二三～木頭人！' : light === 'r' ? '👀 我看到你囉～' : '';
        gh.classList.toggle('look', light === 'r'); gh.classList.toggle('turn', light === 'w'); gh.classList.toggle('away', light === 'g');   // 綠燈背對、預告時慢慢轉、紅燈才回頭
      }
      function ask() {
        q = S.gen(); qAge = 0; vals = K.opts(q).slice(0, 4); setWalk(false);
        { const sg = root.querySelector('#sign'), tx = window.CART_KIT.ask(q); sg.innerHTML = `🪧 ${esc(tx)}`; sg.classList.toggle('long', tx.length > 18); sg.classList.toggle('xlong', tx.length > 40); sg.classList.add('on'); }   // 題目越長字越小
        const ch = root.querySelector('#ch'); ch.innerHTML = vals.map((v, k) => `<button data-k="${k}"><small style="color:#aaa;font-size:.75rem">${k + 1}</small> ${lb(v)}</button>`).join('');
        ch.querySelectorAll('button').forEach(b => b.onclick = () => pick(+b.dataset.k));
        root.querySelector('#hint').innerHTML = hint(S, q);
      }
      function back(msg) {
        caught++; rl.classList.remove('caught'); void rl.offsetWidth; rl.classList.add('caught'); setWalk(false);
        p = safe; S.pop(rl, msg || '👀 被鬼看到了！退回上一個路牌', '#c0504d', '20%', '45%'); S.hud();
      }
      function pick(k) {
        if (!q || S.locked || S.paused || S.ended) return;
        const cq = q, v = vals[k], ok = S.same(v, cq.ans); S.record(cq, ok, v, Math.round(qAge * 10) / 10);
        root.querySelector('#ch').innerHTML = ''; root.querySelector('#sign').classList.remove('on'); q = null;
        if (ok) { si++; safe = p; S.hud(); S.pop(rl, '✨ 答對！繼續走', '#2e8b57', '35%', '55%'); return; }
        S.explain(cq, v, () => { if (!S.ended) ask(); }, '😵 答錯了，路牌不讓你過，再答一題！');
      }
      const doCleanup = K.Loop(S, dt => {
        t += dt; if (q) qAge += dt;
        if (!q) { tl -= dt; if (tl <= 0) { light = light === 'g' ? 'w' : light === 'w' ? 'r' : 'g'; tl = light === 'w' ? warn : light === 'r' ? C.red : R(C.greenMin, C.greenMax); ui(); aiLight(light); } }
        aiStep(dt); drawAI(); showRank(dt);
        if (walking && light === 'r') back();
        if (walking && !q) {
          p += C.walk * dt;
          if (si < C.questions && p >= STOP[si]) { p = STOP[si]; ask(); }
          if (p >= 100) { const rk = rankOf(); S.note = `👻 拍到鬼了！你是第 ${rk} 名（共 4 位），被抓到 ${caught} 次`; return S.finish(true); }
        }
        const k = p / 100;
        gh.style.fontSize = (3.4 + k * k * 6) + 'rem'; gh.style.top = (30 + k * 6) + '%';
        const HZ = 33, yz = z => HZ + (100 - HZ) / z, hw = y => 1.2 + (y - HZ) / (100 - HZ) * 22, off = (p * 0.9) % 2; let dk = '', rd = '';
        for (let j = 0; j < 30; j++) { const z0 = Math.max(1, 1 + 2 * j - off), z1 = 2 + 2 * j - off; if (z1 <= 1) continue; const yb = yz(z0), yt = yz(z1);
          dk += `M0 ${yt}H100V${yb}H0Z`; rd += `M${50 - hw(yt)} ${yt}H${50 + hw(yt)}L${50 + hw(yb)} ${yb}H${50 - hw(yb)}Z`; }
        gd.innerHTML = `<rect y="${HZ}" width="100" height="${100 - HZ}" fill="#8fb36a"/><path d="${dk}" fill="#7da55a"/><path d="M${50 - hw(HZ)} ${HZ}H${50 + hw(HZ)}L${50 + hw(100)} 100H${50 - hw(100)}Z" fill="#e8d9b5"/><path d="${rd}" fill="#d9c49a"/>`;
        me.style.transform = `translate(-50%,-50%) translateY(${walking ? Math.abs(Math.sin(t * 12)) * -8 : 0}px)`;
        root.querySelector('#dbar').style.width = Math.min(100, p) + '%';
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
    desc: '你掉在一張超大的蜘蛛網上，大蜘蛛順著你爬過的絲一路追上來！看上面的算式：對就往左上爬（⭕），錯就往右上爬（❌）。判斷正確往上爬一格，錯了往下滑。爬到網子頂端的蓮花就逃脫！',
    fits: ['概念型', '快速判斷', '被追很刺激'],
    start(S, root) {
      const C = CFG.climb; S.noHp = true;
      const spd = 1 / (travel(S, C.timeMul) * C.spiderMul) * (S.mode === 'teach' ? 0.5 : 1), Uy = 11;
      const XS = [12, 31, 50, 69, 88], TOP = C.goal + 3, BOT = -C.gap - 6;
      let side = 0, h = 0, sp = -C.gap, cam = 0, col = 2, q = null, qAge = 0, wait = 0; const trail = {}; trail[0] = 2;
      S.hudExtra = () => `<span class="pill">🕸️ ${h} / ${C.goal}</span>`;
      root.innerHTML = `<div class="silk2" id="sk"><div class="stmt" id="qt"></div><div class="gapw" id="gw"></div>
<svg class="web" id="web" preserveAspectRatio="none" viewBox="0 0 100 90"></svg>
        <span class="lbl" style="left:22%">↖ ⭕ 對</span><span class="lbl" style="left:78%">❌ 錯 ↗</span>
        <span class="lotus" id="lo">🪷</span><span class="spd" id="sp">🕷️</span><span class="who" id="who">${window.CART_AVATAR ? window.CART_AVATAR.html(100) : '🧗'}</span></div>
        <div id="soft"></div><div id="hint"></div>
        <div class="tf"><button id="t1">⭕ 對（←）</button><button id="t2">❌ 錯（→）</button></div>`;
      const sk = root.querySelector('#sk'), soft = K.soft(root.querySelector('#soft'));
      function next() {
        const b = S.gen(), yes = Math.random() < .5, shown = yes ? b.ans : b.wrong && b.wrong[R(0, 2)];
        q = b.type === 'tf' ? { q: b.q, ans: b.ans ? '對' : '錯', explain: b.explain, hint: b.hint, _ch: b._ch, _st: b._st, _rv: b._rv, concept: b.concept }   // 是非題直接用
          : { q: `${b.q} = ${FMT(shown)}`, ans: yes ? '對' : '錯', explain: `${b.q} 的正確答案是 ${FMT(b.ans)}，所以這句「${yes ? '對' : '錯'}」。${b.explain}`, hint: b.hint, _ch: b._ch, _st: b._st, _rv: b._rv, concept: b.concept };
        qAge = 0; root.querySelector('#qt').textContent = q.q + '　？'; root.querySelector('#hint').innerHTML = hint(S, q);
      }
      function pick(v) {
        if (!q || S.locked || S.paused || S.ended) return;
        const cq = q, ok = v === cq.ans; q = null; side = v === '對' ? -1 : 1; S.record(cq, ok, v, Math.round(qAge * 10) / 10);
        if (ok) { h++; col = Math.max(0, Math.min(4, col + side)); S.pop(sk, '⬆ 往上爬！', '#5be08a', XS[col] + '%', '50%'); }
        else { h = Math.max(0, h - C.slip); soft(cq, v, '✘ 判斷錯了，滑下來！'); }
        trail[h] = col;
        S.hud(); S.afterAnswer(ok, () => {});
        if (h >= C.goal) { S.note = '🪷 爬到蓮花了，成功逃脫！'; return S.finish(true); }
        wait = 0.3;
      }
      root.querySelector('#t1').onclick = () => pick('對'); root.querySelector('#t2').onclick = () => pick('錯');
      sk.addEventListener('pointerdown', e => { if (e.target.closest('.stmt')) return; const r = sk.getBoundingClientRect(); pick(e.clientX - r.left < r.width / 2 ? '對' : '錯'); });
      /* 畫一整張大蜘蛛網：直絲＋每層下垂的橫絲＋斜絲（座標：每格高 10） */
      (function drawWeb() {
        let d = '';
        XS.forEach(x => { d += `M${x} ${-TOP * 10}L${x} ${-BOT * 10}`; });
        for (let r = BOT; r <= TOP; r++) {
          const y = -r * 10; d += `M0 ${y}`; XS.concat([100]).forEach((x, i) => { const px = i ? XS[i - 1] : 0; d += `Q${(px + x) / 2} ${y + 3} ${x} ${y}`; });
          if (r < TOP) XS.forEach((x, i) => { if (i < 4) d += `M${x} ${y}L${XS[i + 1]} ${y - 10}M${XS[i + 1]} ${y}L${x} ${y - 10}`; });
        }
        root.querySelector('#web').innerHTML = `<path d="${d}" fill="none" stroke="#e8e8f0" stroke-opacity=".75" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`;
      })();
      const tc = r => { const lo = Math.floor(r), f = r - lo, a = trail[lo] != null ? trail[lo] : 2, b = trail[lo + 1] != null ? trail[lo + 1] : a; return XS[a] + (XS[b] - XS[a]) * f; };
      KEY.pad = e => { if (e.key === 'ArrowLeft' || e.key === 'o' || e.key === '1') pick('對'); if (e.key === 'ArrowRight' || e.key === 'x' || e.key === '2') pick('錯'); };
      K.swipe(sk, d => d === 'L' ? pick('對') : d === 'R' ? pick('錯') : 0);
      S.cleanup = K.Loop(S, dt => {
        if (q) qAge += dt; if (!q && wait > 0) { wait -= dt; if (wait <= 0) next(); }
        sp += spd * dt; cam += (h - cam) * Math.min(1, dt * 4);
        const y = v => 66 - (v - cam) * Uy, Y0 = -cam * 10 - 66 / Uy * 10;
        root.querySelector('#web').setAttribute('viewBox', `0 ${Y0} 100 ${1000 / Uy}`);
        root.querySelector('#who').style.top = y(h) + '%'; root.querySelector('#who').style.left = XS[col] + '%';
        root.querySelector('#sp').style.top = y(sp) + '%'; root.querySelector('#sp').style.left = tc(sp) + '%'; root.querySelector('#lo').style.top = y(C.goal + 0.6) + '%';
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
        draw(`<b style="font-size:.85rem">${title}</b><div class="qtext" style="font-size:1.4rem;margin:2px 0">${esc(window.CART_KIT.ask(q))}</div>${hint(S, q)}<div class="choices" id="ch">${opts.map((o, k) => `<button data-k="${k}">${lb(o)}</button>`).join('')}</div>`);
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
