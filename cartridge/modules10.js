/* =========================================================
 * 遊戲模組（第五批，Eric 12-13）：P 群島冒險 v2「海盜尋寶航行」
 *   3D 海上航行：你的角色當船長，開著海盜船在海上找 4 座知識島；
 *   靠近島嶼上岸答題拿「寶藏地圖碎片」，集滿後迷霧散開，露出失落的「知識寶藏島」。
 *   海上還有漩渦、海盜船、漂流寶箱，碰到都要答一題。
 * 3D 用 vendor/three.min.js；角色用 K.mkHero（建立角色時選的男／女）。
 * 可調數字在 cartridge-config.js 的 islands。圖片全部用程式畫（之後可換成 Canva／Gemini 生成的圖）。
 * ========================================================= */
(function () {
  const K = window.CART_KIT, { shuffle, esc, R, lb, put, hint } = K;

  const css = document.createElement('style');
  css.textContent = `
  .sail3{position:relative;height:min(60vh,480px);border-radius:16px;overflow:hidden;background:#9fd3ef;touch-action:none;user-select:none}
  .sail3 canvas.cv{width:100%;height:100%;display:block}
  .sail3 .mini3{position:absolute;right:8px;top:8px;width:120px;height:120px;background:#0a3a6acc;border:2px solid #fff8;border-radius:12px;z-index:5}
  .sail3 .tip3{position:absolute;left:50%;top:10px;transform:translateX(-50%);background:#3b3a4aee;color:#fff;border-radius:14px;padding:5px 14px;font-weight:900;z-index:5;white-space:nowrap;pointer-events:none;max-width:70%;overflow:hidden;text-overflow:ellipsis}
  .sail3 .card3{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(94%,460px);background:#fffdf8;border-radius:16px;padding:12px;z-index:8;box-shadow:0 10px 30px #0008;text-align:center;max-height:96%;overflow:auto}
  .sail3 .load{position:absolute;inset:0;display:grid;place-items:center;font-weight:900;color:#3b3a4a}
  `;
  document.head.appendChild(css);

  put({
    id: 'P', code: 'P', name: '群島冒險', emoji: '🏴‍☠️', src: '國文群島冒險、國文勇者學院（浮島）；12-13 改成 3D 海盜尋寶航行',
    desc: '你是小船長！開著海盜船在 3D 海上航行，找到每一座知識島上岸答題，拿「寶藏地圖碎片」。集滿碎片，迷霧散開，失落的知識寶藏島就會出現！海上有漩渦、海盜船、漂流寶箱，碰到都要答一題。',
    fits: ['單元複習', '3D 探險', '有探險感'],
    deferred: true,
    start(S, root) {
      const C = CFG.islands;
      /* ---------- 劇情：每座島一個小任務（答對一題＝找到一個任務物品），收齊就拿到地圖碎片 ---------- */
      const who = () => (window.CART_AVATAR && window.CART_AVATAR.profile() && window.CART_AVATAR.profile().name) || '小船長';
      const PROLOGUE = () => [`老船長留給${who()}一張撕成四片的藏寶圖，說海上藏著一個「失落的知識寶藏」。`, '四片地圖分別交給了四座島上的居民保管。他們都有一件麻煩事，幫他們解決，就能換到地圖碎片。', '記得小心海上的漩渦、調皮的海盜船，還有可以撈的漂流寶箱。出發吧，小船長！⛵'];
      const ST = [
        { npc: '🧜 人魚艾拉', quest: '幫人魚找回散落的珍珠', item: '🦪', intro: ['哎呀，是小船長！我的珍珠項鍊被海浪打散了……', '每一顆珍珠都藏在一個問題後面，答對就能把它撈回來，可以幫幫我嗎？'], win: ['太好了，珍珠都找回來了！項鍊又閃閃發亮了✨', '這是我保管的地圖碎片，送給你，謝謝你！'], lose: ['珍珠還沒找齊……沒關係，休息一下再來試試吧。'] },
        { npc: '🦜 鸚鵡船長', quest: '幫鸚鵡拼回被風吹散的口訣', item: '🥥', intro: ['呱！我是這座島的鸚鵡船長，地圖口訣被風吹散，藏進椰子裡啦！', '打開椰子要先答對問題，幫我找出口訣的字條吧，呱！'], win: ['呱呱！字條都湊齊了，口訣想起來了！', '地圖碎片就在椰子樹下，拿去吧！'], lose: ['字條還不夠呢，呱……再來一次吧！'] },
        { npc: '🤖 燈塔機器人', quest: '幫燈塔機器人修好燈塔', item: '🔧', intro: ['嗶嗶，燈塔的燈壞了，夜裡的船都看不到路。', '修燈需要零件，每個零件都鎖在一道題目後面。請幫我解開它們，嗶！'], win: ['嗶嗶！燈亮了！船隻再也不會迷路了。', '這片地圖碎片是燈塔的備用能源，請收下，嗶！'], lose: ['零件還不夠，燈還是暗的……再試一次吧，嗶。'] },
        { npc: '🐢 老海龜', quest: '幫老海龜找回走散的龜蛋', item: '🥚', intro: ['孩子，我的龜蛋被潮水沖散在沙灘上了，我年紀大，走不快……', '每一顆蛋都要答對一題才找得到，拜託你了。'], win: ['謝謝你，蛋都找回來了，小海龜們要出生囉！', '這片地圖碎片很久以前就由我們家保管，現在交給你。'], lose: ['還有蛋沒找到呢……慢慢來，再試一次吧。'] },
        { npc: '🧙 彩虹魔法師', quest: '幫魔法師找回彩虹的顏色', item: '🌈', intro: ['彩虹島的顏色全被偷走了！只剩下灰灰的天空。', '每答對一題，就能找回一種顏色。幫我把彩虹變回來吧！'], win: ['彩虹回來了，真漂亮！', '作為謝禮，這片地圖碎片是你的。'], lose: ['顏色還沒找齊……再來一次吧。'] },
        { npc: '🧑‍🌾 火山島居民', quest: '幫居民撲滅小火苗', item: '💧', intro: ['火山又在冒煙了，小火苗點燃了我們的果園！', '每答對一題就能灑出一桶水，幫我把火苗撲滅！'], win: ['火撲滅了，果園保住了！', '這片地圖碎片就送給你當謝禮。'], lose: ['火還沒滅完……再試一次吧！'] }
      ];
      const BOSSST = { npc: '🏴‍☠️ 知識守衛', quest: '打開知識寶箱', item: '🗝️', intro: ['你竟然集齊了四片地圖！我是守護寶藏的知識守衛。', '寶箱只認真正會的人，答對題目，鑰匙就會一把一把出現。'], win: ['寶箱打開了！裡面不是金幣，是閃閃發亮的知識。', '你學到的東西，才是最珍貴的寶藏，小船長。'], lose: ['鑰匙還沒集齊……再來挑戰吧。'] };
      const NAME = ['貝殼島', '椰子島', '燈塔島', '珊瑚島', '彩虹島', '火山島'], NPC = ST.map(x => x.npc);
      let got = 0, chests = 0, asking = false, cool = 0, t = 0, yaw = 0, px = 0, pz = 78;
      const keys = {};
      /* ---------- 島會成長：答對的題目在島上蓋東西（記在這支手機上，下次來島還在），材料也會送進「沙盒建造」 ---------- */
      const SLOTS = [['tree', -2.8, 1.5], ['house', 2.6, -1.4], ['tree', 1.2, 3.2], ['harbor', 0, 0], ['house', -3, -2.2], ['flower', 3.6, 2.4], ['tree', -1, -3.8], ['light', 4.6, 0.4]];
      const PIECE = { tree: ['🌳', '種了一棵樹', { tree: 2, wood: 1, 'c-green': 3 }], house: ['🏠', '蓋好一間房子', { brick: 4, roof: 2, door: 1, window: 1, 'c-red': 2, 'c-white': 2 }], harbor: ['⚓', '建好了港口', { wood: 6, water: 2, 'c-blue': 3 }], flower: ['🌷', '開出一片花園', { flower: 3, 'c-pink': 2, 'c-yellow': 2 }], light: ['🗼', '蓋好了燈塔', { rock: 4, light: 1, star: 1, 'c-white': 2, 'c-red': 2 }] };
      const BN = { tree: '樹葉', wood: '木頭', brick: '磚塊', roof: '屋瓦', door: '門', window: '玻璃', water: '水', flower: '花', rock: '石頭', light: '燈', star: '星星', 'c-red': '紅色方塊', 'c-orange': '橘色方塊', 'c-yellow': '黃色方塊', 'c-green': '綠色方塊', 'c-blue': '藍色方塊', 'c-purple': '紫色方塊', 'c-pink': '粉紅方塊', 'c-white': '白色方塊', 'c-black': '黑色方塊', 'c-brown': '棕色方塊' };
      const growth = Save.get('isleGrow', []), built = () => growth.reduce((a, b) => a + (b || 0), 0);
      S.hudExtra = () => `<span class="pill">🗺️ 地圖碎片 ${got} / ${C.count}</span><span class="pill">💰 寶箱 ${chests}</span><span class="pill">🏗️ 島上建設 ${built()}</span>`;
      root.innerHTML = `<div class="sail3" id="sl"><canvas class="cv" id="cv"></canvas><canvas class="mini3" id="mini" width="240" height="240"></canvas><div class="tip3" id="tip">找一座島靠過去上岸 🏝️</div><div class="load" id="ld">載入 3D 中…</div></div>
        <div class="ctrl"><button data-k="L">↺ 左轉</button><button data-k="U">▲ 加速</button><button data-k="D">▼ 減速</button><button data-k="R">↻ 右轉</button></div>
        <small class="sub" style="display:block;text-align:center">電腦：←→ 轉向、↑ 加速、↓ 減速（或 WASD）｜手機：按住下面的按鈕｜靠近島嶼、漩渦、海盜船、寶箱就會出題</small>`;
      const host = root.querySelector('#sl');
      K.need3D(err => { if (S.ended) return; if (err || !window.THREE) return K.no3D(root); init(); });
      function init() {
        const v3 = K.mk3D(S, host, root.querySelector('#cv')); if (!v3) return K.no3D(root);
        root.querySelector('#ld').remove();
        const { ren, cam } = v3, scene = new THREE.Scene(), tip = root.querySelector('#tip');
        scene.background = new THREE.Color(0xbfe6ff); scene.fog = new THREE.Fog(0xbfe6ff, 40, 150);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x4a90c0, .95)); const sun = new THREE.DirectionalLight(0xfff2cc, .85); sun.position.set(30, 50, 20); scene.add(sun);
        const M = (c, o) => new THREE.MeshLambertMaterial(Object.assign({ color: c }, o || {}));
        // 海
        const sea = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), M(0x2b8fd6)); sea.rotation.x = -Math.PI / 2; scene.add(sea);
        const fc = document.createElement('canvas'); fc.width = fc.height = 128; const fx = fc.getContext('2d'); fx.strokeStyle = '#ffffffaa'; fx.lineWidth = 3;
        for (let i = 0; i < 9; i++) { const x = Math.random() * 120, y = Math.random() * 120; fx.beginPath(); fx.moveTo(x, y); fx.quadraticCurveTo(x + 10, y - 6, x + 22, y); fx.stroke(); }
        const ftex = new THREE.CanvasTexture(fc); ftex.wrapS = ftex.wrapT = THREE.RepeatWrapping; ftex.repeat.set(40, 40);
        const foam = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshBasicMaterial({ map: ftex, transparent: true, opacity: .5 })); foam.rotation.x = -Math.PI / 2; foam.position.y = .05; scene.add(foam);

        // ---------- 船（小船長開的海盜船）----------
        function mkShip(dark, st) {          // st：船塢買的外觀 { hull, sail, flag }；海盜船不用
          const HC = dark ? 0x2b2b3a : (st ? st.hull.color : 0x8b5a2b), SC = '#' + (st ? st.sail.color : 0xfffdf8).toString(16).padStart(6, '0');
          const g = new THREE.Group(), add = (geo, m, x, y, z, rot) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); if (rot) o.rotation.set(rot[0], rot[1], rot[2]); g.add(o); return o; };
          add(new THREE.BoxGeometry(2.4, 1, 5), M(HC), 0, .5, 0);
          add(new THREE.BoxGeometry(2.4, 1, 2), M(HC), 0, .5, -3.1).rotation.y = 0;
          add(new THREE.ConeGeometry(1.2, 2.2, 4), M(HC), 0, .5, -4.2, [-Math.PI / 2, Math.PI / 4, 0]);
          add(new THREE.BoxGeometry(2.6, .25, 5.2), M(dark ? 0x14141c : 0xc9a26b), 0, 1.05, 0);
          add(new THREE.CylinderGeometry(.12, .12, 5, 8), M(0x5a3a22), 0, 3.4, -.3);
          const sail = add(new THREE.PlaneGeometry(3.2, 3.4), new THREE.MeshBasicMaterial({ map: K.textTex(dark ? '☠️' : (st ? st.flag.emoji : '⚓'), dark ? '#222' : SC, dark ? '#fff' : '#3b6a9a', 128, 128), side: THREE.DoubleSide }), 0, 3.6, -.3);
          g.sail = sail; return g;
        }
        const GS = window.CART_GARAGE && window.CART_GARAGE.style('boat'), ship = mkShip(false, GS); scene.add(ship);   // 穿上在「船塢」買的外觀
        const cap = K.mkHero(); cap.scale.setScalar(1.0); cap.position.set(0, 1.0, 1.3); cap.rotation.y = 0; ship.add(cap);

        // ---------- 島 ----------
        function mkIsle(done, boss, grow) {
          const g = new THREE.Group(), add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
          add(new THREE.CylinderGeometry(7, 9, 1.4, 20), M(boss ? 0xf2d45c : 0xf0d890), 0, .2, 0);
          add(new THREE.CylinderGeometry(4.2, 6.2, 1.6, 14), M(boss ? 0xd9b13a : 0x6cc24a), 0, 1.2, 0);
          const palm = (x, z, s) => { add(new THREE.CylinderGeometry(.22 * s, .3 * s, 3.4 * s, 6), M(0x7a5230), x, 3 * s, z); [0, 1, 2, 3, 4].forEach(i => { const l = add(new THREE.ConeGeometry(.5 * s, 2.4 * s, 4), M(0x2f9e44), x + Math.cos(i * 1.256) * 1.1 * s, 4.7 * s, z + Math.sin(i * 1.256) * 1.1 * s); l.rotation.set(Math.sin(i * 1.256) * 1.2, 0, -Math.cos(i * 1.256) * 1.2); }); };
          palm(-1.5, 1, 1); palm(1.6, -1.2, 1.15); palm(.4, 2.4, .85);
          for (let i = 0; i < Math.min(grow || 0, SLOTS.length); i++) {          // 答對的題目蓋出來的東西
            const [t, x, z] = SLOTS[i];
            if (t === 'tree') { add(new THREE.CylinderGeometry(.2, .28, 1.4, 6), M(0x6b4a2b), x, 2.3, z); add(new THREE.ConeGeometry(1.1, 2.6, 8), M(0x2f9e44), x, 4, z); }
            else if (t === 'house') { add(new THREE.BoxGeometry(2.2, 1.6, 2), M(0xf3e2c7), x, 2.2, z); add(new THREE.ConeGeometry(1.8, 1.2, 4), M(0xc0392b), x, 3.6, z).rotation.y = Math.PI / 4; add(new THREE.BoxGeometry(.5, .9, .1), M(0x6b4423), x, 1.95, z + 1.02); }
            else if (t === 'harbor') { for (let k = 0; k < 4; k++) add(new THREE.BoxGeometry(2, .25, 1.4), M(0x9b6a3a), 7.2 + k * 2, .55, 0); add(new THREE.CylinderGeometry(.15, .15, 1.2, 6), M(0x5a3a22), 7.4, .9, .9); add(new THREE.CylinderGeometry(.15, .15, 1.2, 6), M(0x5a3a22), 13, .9, -.9); add(new THREE.BoxGeometry(1.6, .5, .9), M(0xe0a100), 12, .9, 1.9); }
            else if (t === 'flower') { [0, 1, 2, 3, 4].forEach(k => add(new THREE.SphereGeometry(.3, 8, 8), M([0xf06595, 0xffd43b, 0xff8787, 0xda77f2, 0xffa94d][k]), x + Math.cos(k * 1.3) * 1.1, 2.2, z + Math.sin(k * 1.3) * 1.1)); }
            else if (t === 'light') { add(new THREE.CylinderGeometry(.55, .8, 3.4, 10), M(0xffffff), x, 3.6, z); add(new THREE.CylinderGeometry(.58, .58, .7, 10), M(0xe63946), x, 4.4, z); add(new THREE.SphereGeometry(.55, 10, 10), M(0xfff3a0, { emissive: 0xfff3a0, emissiveIntensity: .8 }), x, 5.6, z); }
          }
          if (boss) { const ch = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.4, 1.6), M(0xb5651d)); b.position.y = .7; ch.add(b); const lid = new THREE.Mesh(new THREE.BoxGeometry(2.5, .5, 1.7), M(0xffd43b, { emissive: 0xffa500, emissiveIntensity: .5 })); lid.position.y = 1.55; ch.add(lid); ch.position.set(0, 2, 0); g.add(ch); g.chest = ch; }
          if (done) { add(new THREE.CylinderGeometry(.08, .08, 4, 6), M(0x777777), 3, 4, 3); add(new THREE.PlaneGeometry(1.6, 1), new THREE.MeshBasicMaterial({ color: 0xe63946, side: THREE.DoubleSide }), 3.8, 5.5, 3); }
          return g;
        }
        const label = (txt, c) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: K.textTex(txt, c || '#fffdf8', '#3b3a4a', 256, 96), transparent: true })); sp.scale.set(9, 3.4, 1); return sp; };
        const isles = Array.from({ length: C.count }, (_, i) => { const a = i / C.count * Math.PI * 2 + .4 + Math.random() * .4, r = 52 + Math.random() * 14; return { name: NAME[i], npc: NPC[i], st: ST[i], x: Math.sin(a) * r, z: -Math.cos(a) * r + 6, done: false, mesh: null, lab: null }; });
        isles.forEach((o, i) => { o.idx = i; o.grow = growth[i] || 0; o.mesh = mkIsle(false, false, o.grow); o.mesh.position.set(o.x, 0, o.z); scene.add(o.mesh); o.lab = label('🏝️ ' + o.name); o.lab.position.set(o.x, 10, o.z); scene.add(o.lab); });
        const boss = { name: '知識寶藏島', npc: BOSSST.npc, st: BOSSST, x: 0, z: -4, boss: true, done: false, mesh: null, lab: null };
        boss.mesh = mkIsle(false, true); boss.mesh.position.set(0, 0, boss.z); boss.mesh.visible = false; scene.add(boss.mesh);
        boss.lab = label('💎 知識寶藏島', '#fff3b0'); boss.lab.position.set(0, 11, boss.z); boss.lab.visible = false; scene.add(boss.lab);
        const fog = label('❓ 迷霧中…', '#dfe8f0'); fog.position.set(0, 9, boss.z); scene.add(fog);

        // ---------- 漩渦、海盜船、寶箱 ----------
        const place = (minR, maxR) => { for (let k = 0; k < 40; k++) { const a = Math.random() * 6.283, r = minR + Math.random() * (maxR - minR), x = Math.sin(a) * r, z = -Math.cos(a) * r; if (isles.every(o => Math.hypot(o.x - x, o.z - z) > 16) && Math.hypot(x, z - 78) > 18 && Math.hypot(x, z - boss.z) > 14) return [x, z]; } return [30, -30]; };
        const whirls = Array.from({ length: C.whirl }, () => { const [x, z] = place(25, 75), m = new THREE.Mesh(new THREE.RingGeometry(1.2, 5, 24, 4), new THREE.MeshBasicMaterial({ color: 0x0b3d66, transparent: true, opacity: .7, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(x, .12, z); scene.add(m); return { x, z, m }; });
        const pirates = Array.from({ length: C.pirates }, () => { const [x, z] = place(30, 80), m = mkShip(true); m.position.set(x, 0, z); scene.add(m); return { x, z, m, yaw: Math.random() * 6.28, cool: 0 }; });
        const boxes = Array.from({ length: C.chests }, () => { const [x, z] = place(20, 80), m = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 1.2), M(0xffb300, { emissive: 0xff8800, emissiveIntensity: .4 })); m.position.set(x, .6, z); scene.add(m); return { x, z, m, on: true }; });

        // ---------- 答題卡（上岸、漩渦、海盜、寶箱共用）----------
        const kd = e => { const k = KM[e.key]; if (k) { e.preventDefault(); keys[k] = 1; } }, ku = e => { const k = KM[e.key]; if (k) keys[k] = 0; };
        const KM = { ArrowUp: 'U', w: 'U', ArrowDown: 'D', s: 'D', ArrowLeft: 'L', a: 'L', ArrowRight: 'R', d: 'R' };
        document.addEventListener('keyup', ku); KEY.pad = kd;
        root.querySelectorAll('.ctrl button').forEach(b => K.hold(b, on => { keys[b.dataset.k] = on ? 1 : 0; }));
        function quiz(o, done) {          // o: { title, total, need, hurt }
          asking = true; keys.U = keys.D = keys.L = keys.R = 0; let qi = 0, ok0 = 0, q, opts;
          const card = document.createElement('div'); card.className = 'card3'; host.appendChild(card);
          function next() {
            q = S.gen(); opts = K.opts(q);
            card.innerHTML = `<b>${o.title}</b>${o.item ? `<div style="font-size:1.5rem;letter-spacing:4px">${o.item.repeat(ok0)}${'○'.repeat(Math.max(0, o.total - ok0))}</div>` : ''}${o.total > 1 ? `　第 ${qi + 1} / ${o.total} 題（要答對 ${o.need} 題）` : ''}<div class="qtext" style="font-size:1.6rem;margin:4px 0">${esc(window.CART_KIT.ask(q))}</div>${hint(S, q)}<div class="choices" style="margin:6px 0">${opts.map((v, i) => `<button data-k="${i}"><small style="color:#aaa;font-size:.75rem">${i + 1}</small> ${lb(v)}</button>`).join('')}</div>${K.timeBar(S)}`;
            card.querySelectorAll('.choices button').forEach(b => b.onclick = () => pick(opts[+b.dataset.k]));
            KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= opts.length) pick(opts[n - 1]); };
            S.startQ(() => pick(null), '.card3 #tbar');
          }
          function pick(v) {
            if (S.locked || S.paused || S.ended) return; const secs = S.secs(); S.stopQ();
            const ok = v != null && S.same(v, q.ans); S.record(q, ok, v, secs); qi++; if (ok) { ok0++; o.onOk && o.onOk(ok0); }
            const fin = () => { if (o.fixed) return qi >= o.total ? end(true) : next(); if (ok0 >= o.need) return end(true); if (ok0 + (o.total - qi) < o.need) return end(false); next(); };
            if (ok) { S.pop(host, '⭐ 答對！', '#e0a100', '45%', '30%'); setTimeout(fin, 300); }
            else { const hd = o.hurt ? S.hurt() : 0; S.hud(); S.explain(q, v, () => S.hp <= 0 ? S.finish(false) : fin(), (v == null ? '⏰ 時間到' : '✘ 答錯了') + (hd ? `（勇者 −${hd}）` : '')); }
          }
          function end(win) { card.remove(); asking = false; KEY.pad = kd; cool = 3; done(win); }
          next();
        }
        const push = (x, z, d) => { const dx = px - x, dz = pz - z, l = Math.hypot(dx, dz) || 1; px = x + dx / l * d; pz = z + dz / l * d; };
        /* 劇情卡：一頁一頁看，最後一頁按「開始」 */
        function story(lines, who, done) {
          asking = true; keys.U = keys.D = keys.L = keys.R = 0; let i = 0;
          const card = document.createElement('div'); card.className = 'card3'; host.appendChild(card);
          const em = who.split(' ')[0], nm = who.split(' ').slice(1).join(' ');
          const show = () => {
            const last = i >= lines.length - 1;
            card.innerHTML = `<div style="font-size:3rem;line-height:1">${em}</div><b>${esc(nm)}</b><p style="font-size:1.15rem;line-height:1.8;margin:8px 4px;min-height:4.5em">${esc(lines[i])}</p><button class="btn ${last ? 'green' : 'blue'}" id="nx">${last ? '▶ 好！' : '下一頁 ▶'}</button><div class="sub">${i + 1} / ${lines.length}</div>`;
            card.querySelector('#nx').onclick = () => { if (S.locked || S.paused) return; if (last) { card.remove(); KEY.pad = kd; done && done(); } else { i++; show(); } };
          };
          KEY.pad = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const b = card.querySelector('#nx'); b && b.click(); } };
          show();
        }
        /* 島上長出一樣東西，同時把材料送進沙盒建造的背包 */
        function growIsle(o) {
          if (o.boss || o.grow >= SLOTS.length) return false;
          const t = SLOTS[o.grow][0], P = PIECE[t]; o.grow++; growth[o.idx] = o.grow; Save.set('isleGrow', growth);
          const keyS = CFG.sandbox.saveKey, sv = Save.get(keyS, null) || {}; sv.inv = sv.inv || {};
          Object.entries(P[2]).forEach(([k, n]) => { sv.inv[k] = (sv.inv[k] || 0) + n; }); Save.set(keyS, sv);
          scene.remove(o.mesh); o.mesh = mkIsle(o.done, false, o.grow); o.mesh.position.set(o.x, 0, o.z); scene.add(o.mesh); S.hud();
          S.pop(host, `${P[0]} ${o.name}${P[1]}！`, '#fff', '30%', '28%');
          setTimeout(() => S.pop(host, `📦 沙盒建造多了：${Object.entries(P[2]).map(([k, n]) => BN[k] + n).join('、')}`, '#ffde59', '30%', '40%'), 700);
          return true;
        }
        /* 已經完成的島：再靠近就可以繼續建設（每題答對蓋一樣，不扣血） */
        function build(o) {
          if (o.grow >= SLOTS.length) { cool = 3; return S.pop(host, `🏝️ ${o.name}已經建設完成了！`, '#fff', '35%', '40%'); }
          quiz({ title: `🏗️ 建設${o.name}：每答對一題，島上就多蓋一樣東西`, item: '🧱', total: 3, fixed: true, need: 0, hurt: false, onOk: () => growIsle(o) }, () => { cool = 3; push(o.x, o.z, 14); });
        }
        function dock(o) {
          const st = o.st;
          story(st.intro, st.npc, () => quiz({ title: `${o.boss ? '💎' : '🏝️'} 任務：${st.quest}`, item: st.item, total: o.boss ? C.bossQ : C.perIsle, need: o.boss ? C.bossNeed : C.need, hurt: !!o.boss, onOk: () => growIsle(o) }, win => {
            story(win ? st.win : st.lose, st.npc, () => { asking = false; cool = 3;
              if (win) {
                o.done = true;
                if (o.boss) return story(['你把四片地圖拼在一起，順著海圖找到了失落的知識寶藏。', `${who()}成了真正的小船長，${chests ? '還撈到了 ' + chests + ' 個漂流寶箱，' : ''}冒險還會繼續！`], '🏴‍☠️ 旁白', () => { S.note = `🏴‍☠️ 找到失落的知識寶藏了！一共撿了 ${chests} 個漂流寶箱`; S.finish(true); });
                got++; scene.remove(o.mesh); o.mesh = mkIsle(true, false, o.grow); o.mesh.position.set(o.x, 0, o.z); scene.add(o.mesh); S.hud();
                S.pop(host, `🗺️ 拿到地圖碎片 ${got} / ${C.count}`, '#e0a100', '40%', '35%');
                if (got >= C.count) { scene.remove(fog); boss.mesh.visible = boss.lab.visible = true; S.pop(host, '🌟 迷霧散開了！知識寶藏島出現在海中央！', '#fff', '30%', '45%'); tip.textContent = '💎 前往海中央的知識寶藏島！'; }
              } else { push(o.x, o.z, 16); S.pop(host, '😅 這次沒拿到，再試一次吧', '#fff', '38%', '40%'); }
            });
          }));
        }
        window.__P3 = { st: () => ({ px, pz, yaw, asking, got, isles: isles.map(o => ({ x: o.x, z: o.z, done: o.done })), whirls: whirls.length, pirates: pirates.length, boxes: boxes.length }), tp: (x, z) => { px = x; pz = z; cool = 0; }, bossVisible: () => boss.mesh.visible };   // 自動測試用
        const mini = root.querySelector('#mini'), mx = mini.getContext('2d');
        function drawMini() {
          mx.clearRect(0, 0, 240, 240); const sc = 240 / 220, cx = 120, cy = 120, P = (x, z) => [cx + x * sc, cy + z * sc];
          isles.forEach(o => { const [a, b] = P(o.x, o.z); mx.fillStyle = o.done ? '#5be08a' : '#f0d890'; mx.beginPath(); mx.arc(a, b, 9, 0, 7); mx.fill(); });
          if (boss.mesh.visible) { const [a, b] = P(boss.x, boss.z); mx.fillStyle = '#ffd43b'; mx.beginPath(); mx.arc(a, b, 11, 0, 7); mx.fill(); mx.fillStyle = '#000'; mx.font = '16px sans-serif'; mx.fillText('💎', a - 9, b + 6); }
          whirls.forEach(w => { const [a, b] = P(w.x, w.z); mx.strokeStyle = '#7fc8ff'; mx.beginPath(); mx.arc(a, b, 6, 0, 7); mx.stroke(); });
          pirates.forEach(w => { const [a, b] = P(w.x, w.z); mx.fillStyle = '#e63946'; mx.fillRect(a - 4, b - 4, 8, 8); });
          boxes.forEach(w => { if (!w.on) return; const [a, b] = P(w.x, w.z); mx.fillStyle = '#ffb300'; mx.fillRect(a - 3, b - 3, 6, 6); });
          const [a, b] = P(px, pz); mx.fillStyle = '#fff'; mx.save(); mx.translate(a, b); mx.rotate(-yaw); mx.beginPath(); mx.moveTo(0, -9); mx.lineTo(6, 7); mx.lineTo(-6, 7); mx.closePath(); mx.fill(); mx.restore();
        }
        const speed0 = C.speed * (S.mode === 'teach' ? .8 : 1);
        S.cleanup = (() => { const stop = K.Loop(S, dt => {
          t += dt; cool -= dt; ftex.offset.x += dt * .02; ftex.offset.y += dt * .035;
          if (!asking) {
            yaw += ((keys.L ? 1 : 0) - (keys.R ? 1 : 0)) * 1.5 * dt;
            const sp = speed0 * (keys.U ? 1.6 : keys.D ? .45 : 1); px += -Math.sin(yaw) * sp * dt; pz += -Math.cos(yaw) * sp * dt;
            const r = Math.hypot(px, pz); if (r > 92) { px *= 92 / r; pz *= 92 / r; }
            if (cool <= 0) {
              for (const o of isles.concat(boss.mesh.visible ? [boss] : [])) if (Math.hypot(px - o.x, pz - o.z) < 12) { if (!o.done) dock(o); else if (!o.boss) build(o); break; }
              if (!asking) for (const w of whirls) if (Math.hypot(px - w.x, pz - w.z) < 4.5) { quiz({ title: '🌀 掉進漩渦了！答對才逃得出去', total: 1, need: 1, hurt: true }, win => { push(w.x, w.z, 10); if (win) S.pop(host, '💨 成功逃出漩渦！', '#fff', '38%', '40%'); }); break; }
              if (!asking) for (const p of pirates) if (Math.hypot(px - p.x, pz - p.z) < 5) { quiz({ title: '🏴‍☠️ 海盜攔路！答對才能把他們趕跑', total: 1, need: 1, hurt: true }, win => { push(p.x, p.z, 14); if (win) { const [x, z] = place(40, 85); p.x = x; p.z = z; S.pop(host, '🎉 海盜被趕跑了！', '#fff', '40%', '40%'); } }); break; }
              if (!asking) for (const b of boxes) if (b.on && Math.hypot(px - b.x, pz - b.z) < 3.2) { b.on = false; scene.remove(b.m); quiz({ title: '💰 撈到一個漂流寶箱！答對才打得開', total: 1, need: 1, hurt: false }, win => { if (win) { chests++; S.hud(); S.pop(host, '💰 寶箱打開了！', '#e0a100', '40%', '40%'); } }); break; }
            }
            pirates.forEach(p => {              // 海盜：靠近就追你，不然亂晃
              const d = Math.hypot(px - p.x, pz - p.z), sp2 = speed0 * (S.mode === 'teach' ? .35 : .6);
              if (d < 35) p.yaw = Math.atan2(-(px - p.x), -(pz - p.z)); else p.yaw += (Math.random() - .5) * dt;
              p.x += -Math.sin(p.yaw) * sp2 * dt; p.z += -Math.cos(p.yaw) * sp2 * dt; const rr = Math.hypot(p.x, p.z); if (rr > 90) { p.x *= 90 / rr; p.z *= 90 / rr; p.yaw += 3.14; }
              p.m.position.set(p.x, Math.sin(t * 2 + p.x) * .12, p.z); p.m.rotation.y = p.yaw;
            });
          }
          ship.position.set(px, Math.sin(t * 2.2) * .12, pz); ship.rotation.y = yaw; ship.rotation.z = Math.sin(t * 1.7) * .03 + ((keys.R ? 1 : 0) - (keys.L ? 1 : 0)) * .06; cap.anim(t, 0);
          whirls.forEach(w => { w.m.rotation.z += dt * 2; }); boxes.forEach(b => { if (b.on) { b.m.position.y = .6 + Math.sin(t * 2 + b.x) * .25; b.m.rotation.y += dt; } });
          if (boss.mesh.visible && boss.mesh.chest) boss.mesh.chest.rotation.y += dt * .8;
          const fx2 = -Math.sin(yaw), fz2 = -Math.cos(yaw);
          cam.position.lerp(new THREE.Vector3(px - fx2 * 13, 7.5, pz - fz2 * 13), Math.min(1, dt * 5)); cam.lookAt(px + fx2 * 8, 1.5, pz + fz2 * 8);
          const nearest = isles.filter(o => !o.done).concat(boss.mesh.visible && !boss.done ? [boss] : []).sort((a, b) => Math.hypot(px - a.x, pz - a.z) - Math.hypot(px - b.x, pz - b.z))[0];
          if (nearest && !asking) tip.textContent = `${nearest.boss ? '💎' : '🏝️'} ${nearest.name} 還有 ${Math.max(0, Math.round(Math.hypot(px - nearest.x, pz - nearest.z) - 10))} 公尺`;
          drawMini(); ren.render(scene, cam);
        }); return () => { stop(); v3.dispose(); document.removeEventListener('keyup', ku); }; })();
        drawMini();
        story(PROLOGUE(), '🧭 老船長的信', () => { asking = false; cool = 1; });   // 開場劇情
      }
    }
  });
  window.CART_MODULES.sort((a, b) => a.code.localeCompare(b.code));
})();
