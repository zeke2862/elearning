/* =========================================================
 * 遊戲模組（第八批：3D 與新玩法）
 *   H 3D 答題跑酷（參考張芮琳「湯姆貓國文跑酷」的 3D 跑酷玩法；角色是我們自己做的「小勇者」）
 *   S 3D 答案迷宮（參考陳玉玲「数道登仙」的 3D 迷宮；每條岔路入口都有題目門）
 *   V 青蛙過河（新玩法：踩著漂流的荷葉跳到對岸）
 * 3D 用 vendor/three.min.js（three.js r128，MIT），要玩 3D 時才載入。
 * 學生原檔不動，只借玩法、程式全部重寫。
 * ========================================================= */
(function () {
  const K = window.CART_KIT, { shuffle, esc, R, lb, put, hint, travel } = K;

  K.need3D = cb => {
    if (window.THREE) return cb();
    let s = document.querySelector('script[data-three]');
    if (!s) { s = document.createElement('script'); s.src = 'vendor/three.min.js'; s.dataset.three = '1'; document.head.appendChild(s); }
    s.addEventListener('load', () => cb());
    s.addEventListener('error', () => cb(new Error('load')));
  };
  /* 3D 畫面共用：建立 renderer，失敗就顯示提示 */
  function mk3D(S, host, canvas) {
    let ren;
    try { ren = new THREE.WebGLRenderer({ canvas, antialias: true }); } catch (e) { return null; }
    ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const cam = new THREE.PerspectiveCamera(62, 1, 0.1, 300);
    const fit = () => { const w = host.clientWidth, h = host.clientHeight; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    fit(); window.addEventListener('resize', fit);
    return { ren, cam, fit, dispose() { window.removeEventListener('resize', fit); ren.dispose(); } };
  }
  K.mk3D = mk3D;   // 給賽車等 3D 玩法共用
  K.no3D = root => { root.innerHTML = '<div class="qbox"><h3>😢 這台裝置打不開 3D 畫面</h3><p class="sub">請換一種玩法，或用比較新的瀏覽器（Chrome、Edge、Safari）再試一次。</p></div>'; };
  const no3D = root => { root.innerHTML = '<div class="qbox"><h3>😢 這台裝置打不開 3D 畫面</h3><p class="sub">請換一種玩法，或用比較新的瀏覽器（Chrome、Edge、Safari）再試一次。</p></div>'; };
  /* 文字貼圖（看板、門上的字） */
  function textTex(txt, bg, fg, w, h) {
    const c = document.createElement('canvas'); c.width = w || 256; c.height = h || 128; const x = c.getContext('2d');
    x.fillStyle = bg || '#fffdf8'; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = '#e0a100'; x.lineWidth = 10; x.strokeRect(5, 5, c.width - 10, c.height - 10);
    x.fillStyle = fg || '#3b3a4a'; let f = 72; x.font = `900 ${f}px sans-serif`; while (x.measureText(txt).width > c.width - 30 && f > 20) { f -= 4; x.font = `900 ${f}px sans-serif`; }
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, c.width / 2, c.height / 2 + 4);
    return new THREE.CanvasTexture(c);
  }
  K.textTex = (...a) => textTex(...a);
  /* 我們自己的角色「小勇者」：圓頭、紅披風、背上一把木劍 */
  /* 角色的選項（建立角色畫面用；mkHero 依 profile 組出模型）。之後加身形、服裝、配件、種族就是在這裡多加一組 */
  K.HERO_OPT = {
    hair: [['short', '短髮'], ['spiky', '刺蝟頭'], ['bun', '包子頭'], ['ponytail', '馬尾'], ['twin', '雙辮子'], ['long', '長髮']],
    hairColor: [[0x2b1b12, '黑'], [0x6b4423, '棕'], [0xd9a441, '金'], [0xb5452c, '紅'], [0x3a6fc4, '藍'], [0xe58fb0, '粉']],
    face: [['round', '圓臉'], ['oval', '鵝蛋臉'], ['square', '方臉']],
    skin: [[0xffe0c4, '白皙'], [0xffd0a0, '一般'], [0xe0ac7a, '小麥'], [0x9a6a43, '深色']],
    body: [['slim', '纖細'], ['normal', '標準'], ['sturdy', '壯碩']],
    outfit: [['hero', '勇者服'], ['uniform', '校服'], ['robe', '魔法袍'], ['pirate', '海盜裝'], ['sport', '運動服']],
    outfitColor: [[0x3d8fb0, '藍'], [0xd9546f, '粉紅'], [0x3d9a5b, '綠'], [0xe0a100, '金黃'], [0x8b5fc7, '紫'], [0xd94f3d, '紅']],
    species: [['human', '人類'], ['elf', '精靈'], ['cat', '貓族'], ['bunny', '兔族'], ['dragon', '龍族']],
    glasses: [['none', '沒有'], ['round', '圓框眼鏡'], ['square', '方框眼鏡'], ['sun', '墨鏡']],
    hat: [['none', '沒有'], ['cap', '棒球帽'], ['crown', '皇冠'], ['party', '派對帽'], ['straw', '草帽']],
    pack: [['none', '沒有'], ['school', '書包'], ['wings', '小翅膀']],
    accColor: [[0xe63946, '紅'], [0x3d8fb0, '藍'], [0xffd43b, '黃'], [0x3d9a5b, '綠'], [0x8b5fc7, '紫'], [0x222222, '黑']],
    preset: g => g === 'f' ? { hair: 'long', hairColor: 0x6b4423, face: 'oval', skin: 0xffd9b3, body: 'normal', outfit: 'hero', outfitColor: 0xd9546f, species: 'human', glasses: 'none', hat: 'none', pack: 'none', accColor: 0xe63946 } : { hair: 'short', hairColor: 0x2b1b12, face: 'round', skin: 0xffd9b3, body: 'normal', outfit: 'hero', outfitColor: 0x3d8fb0, species: 'human', glasses: 'none', hat: 'none', pack: 'none', accColor: 0xe63946 }
  };
  function mkHero(prof, wear) {
    prof = prof || (window.CART_AVATAR && window.CART_AVATAR.d().profile) || { gender: 'm' };
    const fem = prof.gender === 'f', P = Object.assign({}, K.HERO_OPT.preset(fem ? 'f' : 'm'), prof);   // 沒選的欄位用該性別的預設
    /* 換裝店買的東西（Save('avatar').wear）：穿在身上的衣服、帽子、眼鏡、背包會蓋過「建立角色」時選的基本款；脫下就回到基本款 */
    const W = wear || (window.CART_AVATAR && window.CART_AVATAR.d().wear) || {}, wk = sl => W[sl] ? String(W[sl]).replace(/^[a-z]+-/, '') : null;
    if (wk('outfit')) P.outfit = wk('outfit'); if (wk('glasses')) P.glasses = wk('glasses'); if (wk('hat')) P.hat = wk('hat'); if (wk('pack')) P.pack = wk('pack');
    const g = new THREE.Group(), M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .65 }, o || {}));
    const add = (geo, m, x, y, z, p) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); (p || g).add(o); return o; };
    const skin = M(P.skin), tunic = M(P.outfit === 'uniform' ? 0xffffff : P.outfitColor), hair = M(P.hairColor), cape = M(fem ? 0xf4b942 : 0xd94f3d, { side: THREE.DoubleSide }), boot = M(0x5a3a22);
    // 臉型：圓／鵝蛋（比較長）／方（下巴比較寬）
    const head = add(new THREE.SphereGeometry(.55, 20, 16), skin, 0, 2.05, 0);
    if (P.face === 'oval') head.scale.set(.9, 1.12, .95); else if (P.face === 'square') { head.scale.set(1.04, .94, 1); add(new THREE.BoxGeometry(.78, .34, .8), skin, 0, 1.84, -.02); }
    const fy = P.face === 'oval' ? 1.12 : 1;
    const hairTop = add(new THREE.SphereGeometry(.58, 20, 16, 0, Math.PI * 2, 0, Math.PI * .5), hair, 0, 2.12 + (fy - 1) * .3, .03); if (P.face === 'oval') hairTop.scale.set(.92, 1.05, .98);
    [-.2, .2].forEach(x => add(new THREE.SphereGeometry(.07, 8, 8), M(0x222222), x, 2.08, -.5));
    [-.34, .34].forEach(x => add(new THREE.SphereGeometry(.07, 8, 8), M(0xff9aa8), x, 1.95, -.46));   // 腮紅
    const top = 2.12 + (fy - 1) * .3;
    switch (P.hair) {
      case 'spiky': for (let i = 0; i < 7; i++) { const a = (i / 6 - .5) * 2.4, c = add(new THREE.ConeGeometry(.17, .5, 5), hair, Math.sin(a) * .5, top + .42 + Math.cos(a) * .12, .03 + (Math.abs(a) < 1 ? 0 : .08)); c.rotation.z = -a * .55; } break;
      case 'bun': add(new THREE.SphereGeometry(.26, 12, 12), hair, 0, top + .68, .08); break;
      case 'ponytail': add(new THREE.SphereGeometry(.17, 10, 10), hair, 0, top + .38, .5); add(new THREE.CylinderGeometry(.14, .06, .8, 8), hair, 0, top - .05, .62).rotation.x = .35; break;
      case 'twin': [-.52, .52].forEach(x => add(new THREE.CylinderGeometry(.14, .1, .85, 8), hair, x, 1.62, .05)); [-.52, .52].forEach(x => add(new THREE.SphereGeometry(.17, 10, 10), M(0xe63946), x, 2.05, .02)); break;
      case 'long': add(new THREE.BoxGeometry(1.0, 1.05, .32), hair, 0, 1.82, .38); [-.5, .5].forEach(x => add(new THREE.BoxGeometry(.16, .8, .3), hair, x, 1.7, .1)); break;
      default: break;   // short：只有頭頂那一圈
    }
    if (fem && !prof.hair) { add(new THREE.SphereGeometry(.17, 10, 10), M(0xe63946), -.28, top + .5, -.05); add(new THREE.SphereGeometry(.17, 10, 10), M(0xe63946), .28, top + .5, -.05); add(new THREE.SphereGeometry(.09, 8, 8), M(0xc1121f), 0, top + .5, -.05); }   // 預設女生戴蝴蝶結
    // 身形：軀幹寬度、手臂位置、腿的間距
    const BW = { slim: .82, normal: 1, sturdy: 1.28 }[P.body] || 1, AX = .55 * BW, LX = .22 * (BW > 1 ? 1.15 : BW < 1 ? .9 : 1);
    const noHat = !P.hat || P.hat === 'none', O = P.outfit || 'hero', legC = O === 'uniform' ? 0x2c3e66 : O === 'pirate' ? 0x3a2a1a : O === 'sport' ? M(0x222222).color.getHex() : fem && O === 'hero' ? 0xf1e4d0 : 0x2c3e50;
    const torso = add(new THREE.BoxGeometry(.85, .95, .5), tunic, 0, 1.2, 0); torso.scale.x = BW;
    let cp = null;
    if (O === 'hero') {
      add(new THREE.BoxGeometry(.9, .14, .55), M(0xe0a100), 0, .8, 0).scale.x = BW;
      if (fem) add(new THREE.CylinderGeometry(.45 * BW, .78 * BW, .6, 16), tunic, 0, .62, 0);          // 小裙子
      cp = add(new THREE.PlaneGeometry(.9 * BW, 1.1), cape, 0, 1.25, .3); cp.rotation.x = .15;
      const sw = add(new THREE.BoxGeometry(.12, 1.1, .08), M(0xc9a26b), .25 * BW, 1.45, .36); sw.rotation.z = .5;
    } else if (O === 'uniform') {
      add(new THREE.BoxGeometry(.2, .55, .06), M(0xd94f3d), 0, 1.25, -.27);                                   // 領帶
      add(new THREE.BoxGeometry(.95, .32, .56), M(0x2c3e66), 0, .78, 0).scale.x = BW;                          // 褲頭／裙頭
      if (fem) add(new THREE.CylinderGeometry(.4 * BW, .7 * BW, .55, 16), M(0x2c3e66), 0, .6, 0);
    } else if (O === 'robe') {
      add(new THREE.CylinderGeometry(.5 * BW, .95 * BW, 1.4, 18), tunic, 0, .78, 0);                          // 長袍
      add(new THREE.BoxGeometry(.9, .12, .55), M(0xffd43b), 0, 1.0, 0).scale.x = BW;
      if (noHat) { add(new THREE.ConeGeometry(.55, 1, 16), M(0x4b2e83), 0, top + .75, 0); add(new THREE.CylinderGeometry(.85, .85, .08, 16), M(0x4b2e83), 0, top + .3, 0);   // 魔法帽
      add(new THREE.SphereGeometry(.1, 8, 8), M(0xffd43b), 0, top + .95, -.1); }
    } else if (O === 'pirate') {
      add(new THREE.BoxGeometry(.95, 1.05, .56), M(0xb02a37), 0, 1.15, 0).scale.x = BW;                       // 紅外套
      add(new THREE.BoxGeometry(.9, .14, .55), M(0xe0a100), 0, .8, 0).scale.x = BW;
      if (noHat) { add(new THREE.BoxGeometry(1.5, .12, .9), M(0x1a1a1a), 0, top + .38, -.05); add(new THREE.CylinderGeometry(.5, .6, .5, 14), M(0x1a1a1a), 0, top + .62, 0);     // 海盜帽
      add(new THREE.SphereGeometry(.12, 8, 8), M(0xffffff), 0, top + .62, -.52); }
      add(new THREE.BoxGeometry(.22, .18, .05), M(0x111111), -.2, 2.1, -.53);                                 // 眼罩
    } else if (O === 'sport') {
      add(new THREE.BoxGeometry(.1, .96, .52), M(0xffffff), 0, 1.2, 0);                                        // 球衣中線
      add(new THREE.BoxGeometry(.95, .3, .56), M(0x222222), 0, .8, 0).scale.x = BW;                            // 短褲
      add(new THREE.BoxGeometry(1.2, .14, .5), tunic, 0, top + .1, 0).scale.z = 1.2;                           // 頭帶
    }
    // ---- 種族：耳朵、角、尾巴 ----
    const AC = M(P.accColor == null ? 0xe63946 : P.accColor), hairM = hair, SP = P.species || 'human';
    if (SP === 'elf') [-1, 1].forEach(sd => { const e = add(new THREE.ConeGeometry(.13, .55, 6), skin, sd * .62, 2.12, 0); e.rotation.z = -sd * 1.25; });
    else if (SP === 'cat') { [-1, 1].forEach(sd => { add(new THREE.ConeGeometry(.2, .45, 4), hairM, sd * .33, top + .36, .02).rotation.z = -sd * .25; add(new THREE.ConeGeometry(.1, .25, 4), M(0xffb3c1), sd * .33, top + .32, -.05).rotation.z = -sd * .25; }); const t = add(new THREE.CylinderGeometry(.07, .05, .9, 6), hairM, 0, .75, .5); t.rotation.x = -.7; add(new THREE.SphereGeometry(.09, 8, 8), hairM, 0, 1.15, .78); }
    else if (SP === 'bunny') { [-1, 1].forEach(sd => { add(new THREE.CylinderGeometry(.12, .1, .95, 8), hairM, sd * .22, top + .75, 0).rotation.z = -sd * .12; add(new THREE.CylinderGeometry(.06, .05, .8, 8), M(0xffb3c1), sd * .22, top + .75, -.07).rotation.z = -sd * .12; }); add(new THREE.SphereGeometry(.2, 10, 10), M(0xffffff), 0, .85, .42); }
    else if (SP === 'dragon') { [-1, 1].forEach(sd => add(new THREE.ConeGeometry(.1, .4, 6), M(0xf0e6c8), sd * .26, top + .32, -.05).rotation.z = -sd * .3); const t = add(new THREE.ConeGeometry(.16, 1.1, 6), M(0x3d9a5b), 0, .8, .62); t.rotation.x = 1.9; add(new THREE.ConeGeometry(.2, .35, 4), M(0xd94f3d), 0, .55, 1.12).rotation.x = 1.9; }
    // ---- 配件：眼鏡、帽子、背包 ----
    if (P.glasses === 'round') [-.2, .2].forEach(x => add(new THREE.TorusGeometry(.13, .028, 8, 16), AC, x, 2.08, -.55)), add(new THREE.BoxGeometry(.12, .03, .03), AC, 0, 2.1, -.55);
    else if (P.glasses === 'square') { [-.2, .2].forEach(x => { [[0, .12, .3, .03], [0, -.12, .3, .03], [-.15, 0, .03, .24], [.15, 0, .03, .24]].forEach(([dx, dy, w, h]) => add(new THREE.BoxGeometry(w, h, .03), AC, x + dx, 2.08 + dy, -.55)); }); add(new THREE.BoxGeometry(.12, .03, .03), AC, 0, 2.1, -.55); }
    else if (P.glasses === 'sun') { [-.2, .2].forEach(x => add(new THREE.BoxGeometry(.3, .2, .04), M(0x111111), x, 2.08, -.55)); add(new THREE.BoxGeometry(.14, .04, .04), M(0x111111), 0, 2.12, -.55); }
    if (P.hat === 'bow') { [-1, 1].forEach(sd => add(new THREE.SphereGeometry(.2, 10, 8), M(0xff6b9d), sd * .22, top + .32, -.1).scale.set(1.2, .8, .6)); add(new THREE.SphereGeometry(.1, 8, 8), M(0xe63975), 0, top + .32, -.1); }
    else if (P.hat === 'top') { add(new THREE.CylinderGeometry(.85, .85, .07, 20), M(0x1a1a1a), 0, top + .22, 0); add(new THREE.CylinderGeometry(.42, .46, .7, 16), M(0x1a1a1a), 0, top + .58, 0); add(new THREE.CylinderGeometry(.47, .47, .12, 16), M(0xc1121f), 0, top + .36, 0); }
    else if (P.hat === 'grad') { add(new THREE.BoxGeometry(1.15, .08, 1.15), M(0x222222), 0, top + .3, 0); add(new THREE.CylinderGeometry(.42, .42, .22, 14), M(0x222222), 0, top + .2, 0); add(new THREE.CylinderGeometry(.02, .02, .45, 6), M(0xffd43b), .5, top + .08, 0); add(new THREE.SphereGeometry(.07, 6, 6), M(0xffd43b), .5, top - .15, 0); }
    else if (P.hat === 'helm') { add(new THREE.SphereGeometry(.62, 16, 10, 0, Math.PI * 2, 0, Math.PI * .5), M(0xe0a100), 0, top - .04, .02); add(new THREE.BoxGeometry(.14, .3, .08), M(0xe63946), 0, top + .32, -.5); add(new THREE.BoxGeometry(1.3, .08, .2), M(0xc98a00), 0, top - .06, -.3); }
    else if (P.hat === 'cap') { add(new THREE.SphereGeometry(.6, 16, 10, 0, Math.PI * 2, 0, Math.PI * .5), AC, 0, top - .02, .03); add(new THREE.BoxGeometry(.7, .06, .5), AC, 0, top - .02, -.62); }
    else if (P.hat === 'crown') { add(new THREE.CylinderGeometry(.5, .5, .25, 16, 1, true), M(0xffd43b), 0, top + .38, 0); [0, 1, 2, 3, 4].forEach(i => add(new THREE.ConeGeometry(.1, .3, 4), M(0xffd43b), Math.cos(i * 1.2566) * .5, top + .6, Math.sin(i * 1.2566) * .5)); add(new THREE.SphereGeometry(.07, 8, 8), M(0xe63946), 0, top + .4, -.5); }
    else if (P.hat === 'party') { add(new THREE.ConeGeometry(.38, .95, 14), AC, 0, top + .78, 0).rotation.z = .1; add(new THREE.SphereGeometry(.1, 8, 8), M(0xffd43b), .05, top + 1.28, 0); }
    else if (P.hat === 'straw') { add(new THREE.CylinderGeometry(.95, .95, .06, 20), M(0xe8c872), 0, top + .22, 0); add(new THREE.SphereGeometry(.5, 14, 10, 0, Math.PI * 2, 0, Math.PI * .5), M(0xf0d890), 0, top + .22, 0); add(new THREE.CylinderGeometry(.51, .51, .1, 14), AC, 0, top + .27, 0); }
    if (P.pack === 'school') { add(new THREE.BoxGeometry(.7 * BW, .85, .3), AC, 0, 1.2, .45); add(new THREE.BoxGeometry(.45 * BW, .3, .08), M(0xffffff), 0, 1.0, .62); [-.3, .3].forEach(x => add(new THREE.BoxGeometry(.1, .7, .06), M(0x222222), x * BW, 1.35, -.27)); }
    else if (P.pack === 'wings') [-1, 1].forEach(sd => { const w = add(new THREE.PlaneGeometry(.9, 1.2), new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, roughness: .5 }), sd * .55 * BW, 1.5, .42); w.rotation.set(.1, sd * .6, sd * .5); });
    const limb = (x, y, len, m, tip) => { const p = new THREE.Group(); p.position.set(x, y, 0); g.add(p); const th = BW > 1 ? 1.2 : BW < 1 ? .85 : 1; add(new THREE.CylinderGeometry(.13 * th, .13 * th, len, 10), m, 0, -len / 2, 0, p); add(new THREE.SphereGeometry(.16 * th, 10, 8), tip, 0, -len, 0, p); return p; };
    const sleeve = O === 'uniform' ? M(0xffffff) : tunic, pant = M(legC);
    g.u = { aL: limb(-AX, 1.6, .7, sleeve, skin), aR: limb(AX, 1.6, .7, sleeve, skin), lL: limb(-LX, .75, .6, pant, boot), lR: limb(LX, .75, .6, pant, boot), cape: cp || new THREE.Object3D() };
    // ---- 手上拿的：右手劍／傘／燈籠／魔法杖，左手盾牌 ----
    const hand = wk('hand');
    if (hand) {
      const rh = g.u.aR, lh = g.u.aL, hold = (grp, par) => { grp.position.set(0, -.7, -.12); par.add(grp); };
      const hg = new THREE.Group(), ad = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); hg.add(o); return o; };
      if (hand === 'sword') { ad(new THREE.BoxGeometry(.1, 1.15, .04), M(0xdfe6ee, { metalness: .6 }), 0, .62, -.1); ad(new THREE.BoxGeometry(.4, .08, .08), M(0xe0a100), 0, .05, -.1); ad(new THREE.CylinderGeometry(.045, .045, .3, 6), M(0x6b4423), 0, -.1, -.1); hg.rotation.x = -.5; hold(hg, rh); }
      else if (hand === 'umb') { ad(new THREE.CylinderGeometry(.03, .03, 1.2, 6), M(0x6b4423), 0, .5, -.1); ad(new THREE.ConeGeometry(.75, .45, 14), M(0x4c8dff), 0, 1.2, -.1); hg.rotation.x = -.35; hold(hg, rh); }
      else if (hand === 'lan') { ad(new THREE.CylinderGeometry(.015, .015, .5, 4), M(0x444444), 0, .25, -.1); ad(new THREE.BoxGeometry(.28, .34, .28), M(0xe63946), 0, -.05, -.1); ad(new THREE.SphereGeometry(.12, 8, 8), M(0xfff3a0, { emissive: 0xffd43b, emissiveIntensity: .9 }), 0, -.05, -.1); hg.rotation.x = -.3; hold(hg, rh); }
      else if (hand === 'wand') { ad(new THREE.CylinderGeometry(.03, .03, .95, 6), M(0x8b5a2b), 0, .35, -.1); ad(new THREE.OctahedronGeometry(.17), M(0xc77dff, { emissive: 0x9d4edd, emissiveIntensity: .8 }), 0, .92, -.1); hg.rotation.x = -.5; hold(hg, rh); }
      else if (hand === 'shield') { const sh = ad(new THREE.CylinderGeometry(.42, .42, .08, 18), M(0x3d8fb0), 0, 0, 0); sh.rotation.x = Math.PI / 2; ad(new THREE.CylinderGeometry(.14, .14, .1, 12), M(0xffd43b), 0, 0, -.05).rotation.x = Math.PI / 2; hg.position.set(-.1, -.6, -.25); lh.add(hg); }
    }
    // ---- 夥伴：站在腳邊 ----
    const pet = wk('pet');
    if (pet) {
      const pg = new THREE.Group(), pd = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); pg.add(o); return o; };
      const eyes = (y, z, r) => [-1, 1].forEach(sd => pd(new THREE.SphereGeometry(r, 6, 6), M(0x111111), sd * r * 2.4, y, z));
      if (pet === 'chick') { pd(new THREE.SphereGeometry(.38, 12, 10), M(0xffd43b), 0, .4, 0); pd(new THREE.ConeGeometry(.08, .2, 6), M(0xff922b), 0, .42, -.4).rotation.x = -Math.PI / 2; eyes(.52, -.33, .04); }
      else if (pet === 'cat') { pd(new THREE.SphereGeometry(.34, 12, 10), M(0xb0a090), 0, .34, 0); pd(new THREE.SphereGeometry(.26, 12, 10), M(0xb0a090), 0, .66, -.12); [-1, 1].forEach(sd => pd(new THREE.ConeGeometry(.09, .2, 4), M(0xb0a090), sd * .15, .9, -.1)); eyes(.7, -.34, .035); pd(new THREE.CylinderGeometry(.04, .03, .5, 5), M(0xb0a090), 0, .45, .38).rotation.x = -.8; }
      else if (pet === 'dog') { pd(new THREE.SphereGeometry(.36, 12, 10), M(0xc68642), 0, .36, 0); pd(new THREE.SphereGeometry(.27, 12, 10), M(0xc68642), 0, .68, -.12); [-1, 1].forEach(sd => pd(new THREE.SphereGeometry(.12, 8, 8), M(0x7a4a1e), sd * .27, .66, -.1).scale.set(.6, 1.3, .9)); eyes(.72, -.36, .035); pd(new THREE.SphereGeometry(.07, 8, 8), M(0x111111), 0, .64, -.4); }
      else if (pet === 'owl') { pd(new THREE.SphereGeometry(.4, 12, 10), M(0x8b6b4a), 0, .45, 0).scale.y = 1.2; [-1, 1].forEach(sd => pd(new THREE.SphereGeometry(.13, 10, 8), M(0xfff3d6), sd * .15, .6, -.34)); eyes(.6, -.46, .05); pd(new THREE.ConeGeometry(.05, .12, 4), M(0xff922b), 0, .52, -.42).rotation.x = -Math.PI / 2; }
      else if (pet === 'dragon') { pd(new THREE.SphereGeometry(.4, 12, 10), M(0x3d9a5b), 0, .42, 0); pd(new THREE.SphereGeometry(.26, 12, 10), M(0x3d9a5b), 0, .78, -.15); [-1, 1].forEach(sd => { pd(new THREE.ConeGeometry(.06, .2, 5), M(0xf0e6c8), sd * .12, 1.0, -.12); const w = pd(new THREE.PlaneGeometry(.5, .4), M(0xd94f3d, { side: THREE.DoubleSide }), sd * .4, .6, .1); w.rotation.set(0, sd * .7, sd * .4); }); eyes(.82, -.37, .04); pd(new THREE.ConeGeometry(.12, .5, 6), M(0x3d9a5b), 0, .25, .45).rotation.x = 1.9; }
      pg.position.set(1.15, 0, -.35); pg.scale.setScalar(.62); g.add(pg); g.u.pet = pg;
    }
    // ---- 光環：腳下的發光圈圈 ----
    const aura = wk('aura');
    if (aura) { const col = { gold: 0xffcf3a, blue: 0x4cc3ff, pink: 0xff7fc8, green: 0x5be08a }[aura] || 0xffffff; const ring = new THREE.Mesh(new THREE.RingGeometry(.95, 1.35, 36), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .85, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = .03; g.add(ring); const glow = new THREE.Mesh(new THREE.SphereGeometry(1.7, 16, 12), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .14 })); glow.position.y = 1.3; g.add(glow); g.u.aura = ring; }
    g.anim = (t, run) => { const s = Math.sin(t * 11) * .9 * run; g.u.aL.rotation.x = s; g.u.aR.rotation.x = -s; g.u.lL.rotation.x = -s; g.u.lR.rotation.x = s; if (cp) g.u.cape.rotation.x = .15 + Math.abs(s) * .3; };
    return g;
  }
  K.mkHero = mkHero;
  /* 把 3D 角色拍成一張透明背景的 2D 圖（所有 2D 玩法、選單都用這張）。cb(dataURL 或 null) */
  K.heroSnap = (prof, cb, size, wear) => K.need3D(err => {
    if (err || !window.THREE) return cb(null);
    let ren; try { const cv = document.createElement('canvas'); cv.width = cv.height = size || 256; ren = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); } catch (e) { return cb(null); }
    ren.setClearColor(0x000000, 0); ren.setSize(size || 256, size || 256, false);
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x998877, 1.05)); const sun = new THREE.DirectionalLight(0xffffff, .8); sun.position.set(3, 6, 8); sc.add(sun);
    const h = mkHero(prof, wear); h.rotation.y = Math.PI; sc.add(h);   // 轉成正面朝向鏡頭
    const cam = new THREE.PerspectiveCamera(28, 1, .1, 50); cam.position.set(0, 1.5, 8.6); cam.lookAt(0, 1.5, 0);
    ren.render(sc, cam); const url = ren.domElement.toDataURL('image/png'); ren.dispose(); try { ren.forceContextLoss(); } catch (e) {} cb(url);
  });

  const css = document.createElement('style');
  css.textContent = `
  .w3{position:relative;height:min(58vh,460px);border-radius:16px;overflow:hidden;background:#9fd3ef;touch-action:none;user-select:none}
  .w3 canvas{width:100%;height:100%;display:block}
  .w3 .tk3{position:absolute;left:50%;top:66px;transform:translateX(-50%);z-index:6;background:#fffdf8f5;border-radius:18px;padding:10px 12px;text-align:center;box-shadow:0 10px 30px #0008;width:min(94%,460px);font-weight:700;color:#3b3a4a}
  .w3 .tk3 .tq{font-size:clamp(1.05rem,4.4vw,1.4rem);font-weight:900;margin-bottom:6px;line-height:1.4}
  .w3 .tk3 .ans3{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
  .w3 .tk3 .ans3 button{margin:0;padding:16px 2px;font-size:clamp(1.2rem,5.2vw,1.9rem);border:3px solid #e0a100;border-radius:16px;background:#fff;color:#3b3a4a;font-weight:900;cursor:pointer;box-shadow:0 4px 0 #c98f00}
  .w3 .tk3 .ans3 button small{display:block;font-size:.7rem;color:#999;font-weight:700}
  .w3 .tk3 .ans3 button.sel{background:#fff3c4;border-color:#ff9f1c}
  .w3 .tk3 .cd{color:#c0504d;font-size:1.1rem}
  .w3 .q3{position:absolute;top:10px;left:50%;transform:translateX(-50%);background:#3b3a4aee;color:#fff;border-radius:14px;padding:6px 16px;font-size:clamp(1rem,4.2vw,1.45rem);font-weight:900;z-index:5;white-space:normal;width:max-content;max-width:92%;box-sizing:border-box;text-align:center;line-height:1.3;word-break:break-word;pointer-events:none}
  .w3 .mini3{position:absolute;right:8px;top:8px;width:110px;height:110px;background:#0007;border-radius:10px;z-index:5}
  .w3 .card3{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92%,440px);background:#fffdf8;border-radius:16px;padding:12px;z-index:8;box-shadow:0 10px 30px #0008;text-align:center}
  .w3 .vbtn{position:absolute;right:8px;top:8px;z-index:6;border:2px solid #fff;background:#3b3a4acc;color:#fff;border-radius:12px;padding:6px 12px;font-weight:900;font-size:.95rem}
  .w3 .load{position:absolute;inset:0;display:grid;place-items:center;font-weight:900;color:#3b3a4a}
  .river{position:relative;height:min(60vh,480px);border-radius:16px;overflow:hidden;touch-action:none;user-select:none;background:linear-gradient(#7cc36a 0 7%,#3f8fc0 7% 91%,#7cc36a 91%)}
  .river .ln{position:absolute;left:0;right:0;height:2px;background:#ffffff22}
  .river .pad{position:absolute;width:74px;height:52px;margin:-26px 0 0 -37px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#8fd16a,#3e9a3a);box-shadow:0 3px 0 #2a6a28;display:grid;place-items:center;cursor:pointer;z-index:2}
  .river .pad b{background:#fffdf8;border-radius:10px;padding:1px 7px;font-size:1.05rem;color:#3b3a4a}
  .river .pad.far{opacity:.55}.river .pad.near{box-shadow:0 0 0 4px #ffde59,0 3px 0 #2a6a28}
  .river .frog svg{display:block;width:clamp(48px,13vw,66px);height:auto;filter:drop-shadow(0 4px 2px #0004)}
  .river .frog.fly .fl1{transform:translate(-8px,-4px) rotate(18deg)}.river .frog.fly .fl2{transform:translate(8px,-4px) rotate(-18deg)}
  .river .pad.aim{box-shadow:0 0 0 4px #fff,0 0 12px 6px #ffde59,0 3px 0 #2a6a28}
  .river .frog{position:absolute;font-size:2.3rem;transform:translate(-50%,-60%);z-index:4;transition:top .25s}
  .river .frog.edge::after{content:'⚠️ 快漂走了！';position:absolute;left:50%;top:-14px;transform:translateX(-50%);font-size:.8rem;white-space:nowrap;background:#c0504d;color:#fff;border-radius:8px;padding:0 6px}
  .river .card3{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92%,440px);background:#fffdf8;border-radius:16px;padding:12px;z-index:8;box-shadow:0 10px 30px #0008;text-align:center}
  .river .frog.hop{animation:hop .4s}
  .river .frog.fly{transition:none;z-index:6;filter:drop-shadow(0 6px 3px #0004)}
  .river .frog.drown{transition:none;animation:drown 1s forwards}
  @keyframes drown{0%{transform:translate(-50%,-60%) rotate(0)}30%{transform:translate(-50%,-30%) rotate(-14deg) scale(1.05)}100%{transform:translate(-50%,40%) rotate(40deg) scale(.2);opacity:0}}
  .river .pad.sink{animation:padsink 1s forwards}
  @keyframes padsink{0%{transform:scale(1)}25%{transform:scale(1.08,.8) translateY(6px)}100%{transform:scale(.3) translateY(30px);opacity:0}}
  .river .bub{position:absolute;z-index:5;font-size:1.2rem;pointer-events:none;animation:bub 1s forwards}
  @keyframes bub{from{transform:translateY(0);opacity:1}to{transform:translateY(-34px);opacity:0}}
  @keyframes hop{50%{transform:translate(-50%,-120%) scale(1.2)}}
  .river .bank{position:absolute;left:8px;font-weight:900;color:#245a1f;z-index:3;font-size:.85rem}
  `;
  document.head.appendChild(css);

  /* =========================================================
   * H 3D 答題跑酷
   * ========================================================= */
  put({
    id: 'H', code: 'H', name: '3D 答題跑酷', emoji: '🏃', src: '中三張芮琳「湯姆貓國文跑酷」3D 版、乘法極速跑酷',
    desc: '3D 跑酷！小勇者在三條跑道上一直往前跑，左右換跑道衝進寫著正確答案的看板，看到柵欄要跳過去。',
    fits: ['3D 動作', '反應型', '學生最愛'],
    start(S, root) {
      const C = CFG.runner3d;
      root.innerHTML = `<div class="w3" id="w3"><canvas id="cv"></canvas><div class="q3" id="qt">準備起跑…</div><div class="tk3" id="tk" style="display:none"></div><div class="load" id="ld">載入 3D 中…</div></div>
        <div id="soft"></div><div id="hint"></div>
        <div class="ctrl"><button id="bl">◀</button><button id="bj">⤒ 跳</button><button id="br">▶</button></div>
        <small class="sub" style="display:block;text-align:center">電腦：← → 換跑道、↑ 或空白鍵跳｜手機：左右滑換跑道、往上滑跳</small>`;
      const host = root.querySelector('#w3'), soft = K.soft(root.querySelector('#soft'));
      K.need3D(err => { if (S.ended) return; if (err || !window.THREE) return no3D(root); init(); });
      function init() {
        const v3 = mk3D(S, host, root.querySelector('#cv')); if (!v3) return no3D(root);
        root.querySelector('#ld').remove();
        const { ren, cam } = v3, scene = new THREE.Scene(), LX = [-10.8, -3.6, 3.6, 10.8];   // 四條跑道（更寬的路）
        scene.background = new THREE.Color(0x9fd3ef); scene.fog = new THREE.Fog(0x9fd3ef, 30, 90);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x88aa66, .95)); const sun = new THREE.DirectionalLight(0xffffff, .8); sun.position.set(5, 12, 6); scene.add(sun);
        const M = c => new THREE.MeshStandardMaterial({ color: c, roughness: .8 });
        const grass = new THREE.Mesh(new THREE.PlaneGeometry(200, 400), M(0x6cc24a)); grass.rotation.x = -Math.PI / 2; grass.position.z = -150; scene.add(grass);
        const rc = document.createElement('canvas'); rc.width = 64; rc.height = 64; const rx = rc.getContext('2d'); rx.fillStyle = '#5a5f86'; rx.fillRect(0, 0, 64, 64); rx.fillStyle = '#ffffffaa'; rx.fillRect(15, 0, 2, 32); rx.fillRect(31, 0, 2, 32); rx.fillRect(47, 0, 2, 32);
        const rtex = new THREE.CanvasTexture(rc); rtex.wrapS = rtex.wrapT = THREE.RepeatWrapping; rtex.repeat.set(1, 60);
        const road = new THREE.Mesh(new THREE.PlaneGeometry(32, 400), new THREE.MeshStandardMaterial({ map: rtex })); road.rotation.x = -Math.PI / 2; road.position.set(0, .01, -150); scene.add(road);
        const hero = mkHero(); hero.rotation.y = 0; hero.scale.setScalar(3.1); scene.add(hero);   // 跑道很寬，角色放大才看得清楚   // 臉朝 -z（跑的方向），背對鏡頭
        cam.position.set(0, 10, 16); cam.lookAt(0, 5.3, -12);
        const HZ = 4;   // 角色站在畫面最下面（靠近鏡頭）；看板、柵欄跑到這裡才算數
        let lane = 1, hx = 0, hy = 0, vy = 0, t = 0, gates = 0, gate = null, obs = [], deco = [], wait = .8, since = 0;
        const v = () => (C.speed || 26) * (S.mode === 'teach' ? .8 : S.mode === 'extreme' ? 1.2 : 1);   // 跑速（單位／秒）：固定快速往前衝，想題目靠看板前的暫停
        S.hudExtra = () => `<span class="pill">🚩 看板 ${gates} / ${C.gates}</span>`; S.hud();
        const mv = d => { if (!S.locked && !S.paused) { lane = Math.max(0, Math.min(3, lane + d)); if (think) hlSel(); } };
        const jump = () => { if (think) return dash(); if (hy < .05 && !S.locked && !S.paused) vy = C.jumpV; };
        /* 看板跑到面前先暫停：想清楚、選好跑道再按「衝！」；極限模式倒數 60 秒，時間到＝答錯 */
        const STOP = 12, tk = root.querySelector('#tk'), LIM = S.mode === 'extreme' ? 60 : 0;
        let think = null;
        const hlSel = () => tk.querySelectorAll('.ans3 button').forEach((b, k) => b.classList.toggle('sel', k === lane));
        function startThink() {
          think = { left: LIM || 1e9 }; tk.style.display = '';
          tk.innerHTML = `${LIM ? '<div class="tq"><span class="cd" id="cd"></span></div>' : ''}<div class="ans3">${gate.vals.map((v, k) => `<button data-k="${k}"><small>${k + 1}</small>${esc(FMT(v))}</button>`).join('')}</div>`;
          tk.querySelectorAll('.ans3 button').forEach(b => b.onclick = e => { e.stopPropagation(); lane = +b.dataset.k; dash(); });
          { const qb = root.querySelector('#qt'); tk.style.top = (qb.offsetTop + qb.offsetHeight + 8) + 'px'; }   // 緊貼在題目下面，題目再長也不會被蓋住
          hlSel(); root.querySelector('#bj').textContent = '🏃 衝！';
        }
        function endThink() { think = null; tk.style.display = 'none'; root.querySelector('#bj').textContent = '⤒ 跳'; }
        function dash() { if (!think || S.locked || S.paused) return; endThink(); }
        const numKey = e => { if (think && /^[1-4]$/.test(e.key)) { lane = +e.key - 1; dash(); return true; } };
        root.querySelector('#bl').onclick = () => mv(-1); root.querySelector('#br').onclick = () => mv(1); root.querySelector('#bj').onclick = jump;
        KEY.pad = e => { if (numKey(e)) return; if (e.key === 'Enter') { e.preventDefault(); return jump(); } if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); mv(-1); } else if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); mv(1); } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === ' ') { e.preventDefault(); jump(); } };
        K.swipe(host, d => d === 'L' ? mv(-1) : d === 'R' ? mv(1) : d === 'U' ? jump() : 0);
        function newGate() {
          const q = S.gen(), vals = shuffle([q.ans, q.wrong[0], q.wrong[1], q.wrong[2] != null ? q.wrong[2] : q.wrong[0] + ' ']), g = new THREE.Group();
          vals.forEach((val, k) => {
            const b = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.2, .3), [M(0xe0a100), M(0xe0a100), M(0xe0a100), M(0xe0a100), new THREE.MeshBasicMaterial({ map: textTex(FMT(val)) }), M(0xe0a100)]);
            b.position.set(LX[k], 4.4, 0); g.add(b);
            [-3, 3].forEach(dx => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, 4.4, 6), M(0x777777)); p.position.set(LX[k] + dx, 2.2, 0); g.add(p); });
          });
          g.position.z = -C.spawn; scene.add(g); gate = { q, vals, g, age: 0 };
          root.querySelector('#qt').textContent = window.CART_KIT.ask(q); root.querySelector('#hint').innerHTML = hint(S, q);
        }
        window.__H = () => gate ? gate.vals.findIndex(x => S.same(x, gate.q.ans)) : null; window.__Hl = () => lane;   // 自動測試用
        function judge(timeout) {
          const G = gate; gate = null; scene.remove(G.g); gates++;
          const val = timeout ? null : G.vals[lane], ok = !timeout && S.same(val, G.q.ans); S.record(G.q, ok, val, Math.round(G.age * 10) / 10);
          if (ok) { S.pop(host, '⭐ 答對！', '#e0a100', '45%', '40%'); }
          else { const hd = S.hurt(); S.pop(host, '−' + hd, '#c0504d', '45%', '45%'); soft(G.q, val, '✘ 衝錯看板了！'); }
          S.hud(); root.querySelector('#qt').textContent = ok ? '✨ 答對！繼續跑' : '加油，下一題！'; wait = .7;
          if (S.hp <= 0) return S.finish(false);
          if (gates >= C.gates) return S.finish(true);
        }
        function addObs() {
          const l = R(0, 3), o = new THREE.Group();
          const bar = new THREE.Mesh(new THREE.BoxGeometry(5.6, .45, .3), M(0xe63946)); bar.position.y = .75; o.add(bar);
          [-2.6, 2.6].forEach(dx => { const p = new THREE.Mesh(new THREE.BoxGeometry(.2, .9, .2), M(0xffffff)); p.position.set(dx, .45, 0); o.add(p); });
          o.position.set(LX[l], 0, -C.spawn); scene.add(o); obs.push({ o, l });
        }
        function addTree() {
          const s = Math.random() < .5 ? -1 : 1, tr = new THREE.Group();
          const tk = new THREE.Mesh(new THREE.CylinderGeometry(.25, .35, 1.6, 6), M(0x6b4a2b)); tk.position.y = .8; tr.add(tk);
          const lf = new THREE.Mesh(new THREE.ConeGeometry(1.3, 3, 8), M(0x2f9e44)); lf.position.y = 3; tr.add(lf);
          tr.position.set(s * (19 + Math.random() * 10), 0, -C.spawn - 10); scene.add(tr); deco.push(tr);
        }
        for (let z = 0; z < C.spawn; z += 8) { addTree(); deco[deco.length - 1].position.z = -z; }
        S.cleanup = (() => { const stop = K.Loop(S, dt => {
          t += dt; const sp = v();
          if (think) {                                   // 暫停想題目：場景不動，只有倒數
            gate.age += dt; if (LIM) { think.left -= dt; const cd = tk.querySelector('#cd'); if (cd) cd.textContent = '⏱ ' + Math.max(0, Math.ceil(think.left)) + ' 秒'; }
            hx += (LX[lane] - hx) * Math.min(1, dt * 12); hero.position.set(hx, 0, HZ); hero.anim(t, .3);
            if (LIM && think.left <= 0) { endThink(); judge(true); if (S.ended) return; }
            ren.render(scene, cam); return;
          }
          if (!gate && gates < C.gates) { wait -= dt; if (wait <= 0) newGate(); }
          if (gate) { gate.g.position.z += sp * dt; gate.age += dt; if (!gate.thought && gate.g.position.z >= -STOP) { gate.g.position.z = -STOP; gate.thought = true; startThink(); } if (gate.g.position.z >= HZ) judge(); if (S.ended) return; }
          since += dt; if (since > C.obsGap && gate && gate.g.position.z < -C.spawn * .55 && gate.g.position.z > -C.spawn * .85) { since = 0; addObs(); }
          if (Math.random() < dt * 1.2) addTree();
          for (const ob of obs.slice()) {
            ob.o.position.z += sp * dt;
            if (!ob.hit && ob.l === lane && Math.abs(ob.o.position.z - HZ) < .6 && hy < .9) { ob.hit = 1; S.hp = Math.max(0, S.hp - C.obsDmg); S.hud(); S.pop(host, '💥 −' + C.obsDmg, '#c0504d', '45%', '55%'); if (S.hp <= 0) return S.finish(false); }
            if (ob.o.position.z > 10 + HZ) { scene.remove(ob.o); obs = obs.filter(x => x !== ob); }
          }
          deco = deco.filter(d => { d.position.z += sp * dt; if (d.position.z > 12) { scene.remove(d); return false; } return true; });
          rtex.offset.y += sp * dt / 400 * 60 * -1 / 6.6;
          vy -= C.grav * dt; hy = Math.max(0, hy + vy * dt); if (hy === 0) vy = Math.max(0, vy);
          hx += (LX[lane] - hx) * Math.min(1, dt * 12); hero.position.set(hx, hy, HZ); hero.anim(t, hy > 0 ? .3 : 1);
          ren.render(scene, cam);
        }); ren.render(scene, cam); return () => { stop(); v3.dispose(); }; })();
      }
    }
  });

  /* =========================================================
   * S 3D 答案迷宮：岔路口的每一條路都有題目門，答對門才打開，答錯要再答一題
   * ========================================================= */
  put({
    id: 'S', code: 'S', name: '3D 答案迷宮', emoji: '🌀', src: '中二陳玉玲「数道登仙」3D 迷宮、貓抓老鼠大迷宮',
    desc: '3D 迷宮探險！每個岔路口的每一條路（不管是不是死路）都有題目門，答對門才會打開；答錯打不開，要再答一題。看右上角的小地圖，找到出口 🏁！',
    fits: ['3D 探索', '自己找路', '有冒險感'],
    start(S, root) {
      const C = CFG.maze3d, N = C.size, CS = 6;
      // 隨機 Prim 迷宮（岔路多）
      let open;
      for (let tries = 0; tries < 200; tries++) {
        open = Array.from({ length: N * N }, () => []); const inM = new Set([0]), fr = [];
        const add = c => { const r = Math.floor(c / N), k = c % N; [[r - 1, k], [r + 1, k], [r, k - 1], [r, k + 1]].forEach(([a, b]) => { if (a >= 0 && b >= 0 && a < N && b < N && !inM.has(a * N + b)) fr.push([c, a * N + b]); }); };
        add(0); while (fr.length) { const [c, n] = fr.splice(R(0, fr.length - 1), 1)[0]; if (inM.has(n)) continue; inM.add(n); open[c].push(n); open[n].push(c); add(n); }
        const forks = open.filter(o => o.length >= 3).length; if (forks >= C.minForks && forks <= C.maxForks) break;
      }
      const ek = (a, b) => Math.min(a, b) + '-' + Math.max(a, b);
      const gates = {}; open.forEach((o, c) => { if (o.length >= 3) o.forEach(n => { if (!gates[ek(c, n)]) gates[ek(c, n)] = { a: c, b: n, open: false }; }); });
      delete gates[ek(0, open[0][0])];                     // 起點第一扇門不放，先讓學生熟悉操作
      const GOAL = N * N - 1, nGates = Object.keys(gates).length;
      let px = 0, pz = 0, yaw = Math.PI, asking = null, seen = new Set([0]), opened = 0, t = 0;
      const keys = {};
      S.hudExtra = () => `<span class="pill">🚪 開門 ${opened} / ${nGates}</span>`;
      root.innerHTML = `<div class="w3" id="w3"><canvas id="cv"></canvas><canvas class="mini3" id="mini" width="220" height="220"></canvas><div class="q3" id="qt">找到出口 🏁</div><div class="load" id="ld">載入 3D 中…</div></div>
        <div id="hint"></div>
        <div class="ctrl"><button data-k="L">↺ 左轉</button><button data-k="U">▲ 前進</button><button data-k="D">▼ 後退</button><button data-k="R">↻ 右轉</button></div>
        <small class="sub" style="display:block;text-align:center">電腦：↑↓ 前進後退、← → 轉向（或 WASD）｜手機：按住下面的按鈕</small>`;
      const host = root.querySelector('#w3');
      K.need3D(err => { if (S.ended) return; if (err || !window.THREE) return no3D(root); init(); });
      function init() {
        const v3 = mk3D(S, host, root.querySelector('#cv')); if (!v3) return no3D(root);
        root.querySelector('#ld').remove();
        const { ren, cam } = v3, scene = new THREE.Scene();
        scene.background = new THREE.Color(0x1d2240); scene.fog = new THREE.Fog(0x1d2240, 8, 34);
        scene.add(new THREE.HemisphereLight(0xc8d0ff, 0x30304a, .9)); const pl = new THREE.PointLight(0xffd9a0, 1.2, 18); scene.add(pl);
        const M = (c, e) => new THREE.MeshStandardMaterial({ color: c, roughness: .9, emissive: e || 0 });
        const floor = new THREE.Mesh(new THREE.PlaneGeometry(N * CS + 10, N * CS + 10), M(0x3a4a44)); floor.rotation.x = -Math.PI / 2; floor.position.set((N - 1) * CS / 2, 0, (N - 1) * CS / 2); scene.add(floor);
        const wm = M(0x6d6455), H = 3.6, T = .5;
        const wall = (x, z, w, d) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, H, d), wm); m.position.set(x, H / 2, z); scene.add(m); };
        for (let c = 0; c < N * N; c++) {
          const i = c % N, j = Math.floor(c / N), x = i * CS, z = j * CS;
          if (!open[c].includes(c + 1) || i === N - 1) wall(x + CS / 2, z, T, CS + T);
          if (!open[c].includes(c + N) || j === N - 1) wall(x, z + CS / 2, CS + T, T);
          if (i === 0) wall(x - CS / 2, z, T, CS + T); if (j === 0) wall(x, z - CS / 2, CS + T, T);
          if (Math.random() < .25) { const tc = new THREE.Mesh(new THREE.SphereGeometry(.15, 8, 8), M(0xff8a20, 0xff6a00)); tc.position.set(x + (Math.random() < .5 ? -1 : 1) * (CS / 2 - .4), 2.6, z); scene.add(tc); }
        }
        Object.values(gates).forEach(g => {
          const ax = g.a % N, az = Math.floor(g.a / N), bx = g.b % N, bz = Math.floor(g.b / N);
          const gx = (ax + bx) / 2 * CS, gz = (az + bz) / 2 * CS, horiz = az !== bz;
          const m = new THREE.Mesh(new THREE.BoxGeometry(horiz ? CS - .6 : .3, H - .4, horiz ? .3 : CS - .6), new THREE.MeshStandardMaterial({ color: 0x7a30d0, emissive: 0x3a1070, transparent: true, opacity: .85 }));
          m.position.set(gx, H / 2, gz); scene.add(m); g.mesh = m;
          const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .8), new THREE.MeshBasicMaterial({ map: textTex('？', '#2a1050', '#ffde59', 128, 72), side: THREE.DoubleSide }));
          sign.position.set(gx, 2.2, gz); if (!horiz) sign.rotation.y = Math.PI / 2; scene.add(sign); g.sign = sign;
        });
        const goal = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 10, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0x66ffcc, transparent: true, opacity: .35, side: THREE.DoubleSide }));
        goal.position.set((N - 1) * CS, 5, (N - 1) * CS); scene.add(goal);
        const hero = mkHero(); hero.scale.setScalar(.9); scene.add(hero);
        const cellOf = (x, z) => Math.round(z / CS) * N + Math.round(x / CS);
        // 撞牆檢查：回傳 true（牆）或擋路的門
        function block(x, z) {
          const i = Math.round(x / CS), j = Math.round(z / CS), c = j * N + i, lx = x - i * CS, lz = z - j * CS, lim = CS / 2 - T / 2 - .55;
          const side = (n, ok) => { if (!ok || !open[c].includes(n)) return true; const g = gates[ek(c, n)]; return g && !g.open ? g : false; };
          if (Math.abs(lx) > lim && Math.abs(lz) > lim) return true;
          if (lx > lim) { const r = side(c + 1, i < N - 1); if (r) return r; }
          if (lx < -lim) { const r = side(c - 1, i > 0); if (r) return r; }
          if (lz > lim) { const r = side(c + N, j < N - 1); if (r) return r; }
          if (lz < -lim) { const r = side(c - N, j > 0); if (r) return r; }
          return false;
        }
        const mini = root.querySelector('#mini'), mx = mini.getContext('2d');
        function drawMini() {
          const s = 220 / N; mx.clearRect(0, 0, 220, 220);
          for (let c = 0; c < N * N; c++) {
            if (!seen.has(c)) continue; const i = c % N, j = Math.floor(c / N);
            mx.fillStyle = c === GOAL ? '#66ffcc' : '#ffffff55'; mx.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
            open[c].forEach(n => { const g = gates[ek(c, n)]; const ni = n % N, nj = Math.floor(n / N); mx.fillStyle = g ? (g.open ? '#5be08a' : '#b040ff') : '#ffffff55'; mx.fillRect(Math.min(i, ni) * s + (i === ni ? s / 2 - 3 : s - 3), Math.min(j, nj) * s + (j === nj ? s / 2 - 3 : s - 3), i === ni ? 6 : 6, j === nj ? 6 : 6); });
          }
          mx.fillStyle = '#66ffcc'; mx.fillText('🏁', (N - 1) * s + s / 2 - 6, (N - 1) * s + s / 2 + 4);
          mx.fillStyle = '#ffde59'; mx.beginPath(); mx.arc(px / CS * s + s / 2, pz / CS * s + s / 2, 5, 0, 7); mx.fill();
        }
        function ask(g) {
          if (asking || S.ended) return; asking = g; keys.U = keys.D = keys.L = keys.R = 0;
          const q = S.gen(), opts = K.opts(q);
          const card = document.createElement('div'); card.className = 'card3';
          card.innerHTML = `<b>🚪 題目門：答對門就打開</b><div class="qtext" style="font-size:1.6rem;margin:4px 0">${esc(window.CART_KIT.ask(q))}</div>${hint(S, q)}<div class="choices" style="margin:6px 0">${opts.map((o, k) => `<button data-k="${k}"><small style="color:#aaa;font-size:.75rem">${k + 1}</small> ${lb(o)}</button>`).join('')}</div><button class="btn ghost" id="leave">↩ 先不開，退回去</button>${K.timeBar(S)}`;
          host.appendChild(card);
          const close = () => { card.remove(); asking = null; KEY.pad = moveKey; };
          const pick = v => {
            if (S.locked || S.paused) return; const secs = S.secs(); S.stopQ(); KEY.pad = null;
            const ok = v != null && S.same(v, q.ans); S.record(q, ok, v, secs); card.remove();
            if (ok) { g.open = true; opened++; scene.remove(g.mesh); scene.remove(g.sign); S.hud(); S.pop(host, '🔓 門開了！', '#5be08a', '40%', '40%'); asking = null; KEY.pad = moveKey; return; }
            const hd = S.hurt(); S.hud();
            S.explain(q, v, () => { if (S.hp <= 0) return S.finish(false); asking = null; ask(g); }, (v == null ? '⏰ 時間到' : '🔒 門打不開') + `，再答一題！（勇者 −${hd}）`);
          };
          card.querySelectorAll('.choices button').forEach(b => b.onclick = () => pick(opts[+b.dataset.k]));
          card.querySelector('#leave').onclick = () => { S.stopQ(); const fx = -Math.sin(yaw), fz = -Math.cos(yaw); px -= fx * 1.2; pz -= fz * 1.2; close(); };
          KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= 4) pick(opts[n - 1]); if (e.key === 'Escape') card.querySelector('#leave').click(); };
          S.startQ(() => pick(null), '.card3 #tbar');
        }
        window.__S3 = { st: () => ({ px, pz, yaw, asking: !!asking }), yaw: y => { yaw = y; }, keys, open, N, CS, GOAL };   // 自動測試用
        const KM = { ArrowUp: 'U', w: 'U', ArrowDown: 'D', s: 'D', ArrowLeft: 'L', a: 'L', ArrowRight: 'R', d: 'R' };
        const moveKey = e => { const k = KM[e.key]; if (k) { e.preventDefault(); keys[k] = 1; } };
        const up = e => { const k = KM[e.key]; if (k) keys[k] = 0; };
        document.addEventListener('keyup', up); KEY.pad = moveKey;
        root.querySelectorAll('.ctrl button').forEach(b => K.hold(b, on => { keys[b.dataset.k] = on ? 1 : 0; }));
        // 鍵盤只會送 keydown 給 KEY.pad，放開靠 keyup；保險起見每 0.25 秒沒有新 keydown 就停（避免卡住）
        let lastKey = 0; const kd = e => { if (KM[e.key]) lastKey = performance.now(); }; document.addEventListener('keydown', kd);
        S.cleanup = (() => { const stop = K.Loop(S, dt => {
          t += dt;
          if (!asking) {
            const turn = (keys.R ? 1 : 0) - (keys.L ? 1 : 0), fwd = (keys.U ? 1 : 0) - (keys.D ? 1 : 0);
            yaw -= turn * C.turn * dt;
            if (fwd) {
              const fx = -Math.sin(yaw) * fwd * C.speed * dt, fz = -Math.cos(yaw) * fwd * C.speed * dt;
              let b = block(px + fx, pz); if (!b) px += fx; else if (b !== true) ask(b);
              b = block(px, pz + fz); if (!b) pz += fz; else if (b !== true && !asking) ask(b);
              seen.add(cellOf(px, pz)); open[cellOf(px, pz)].forEach(n => seen.add(n));
            }
            hero.anim(t, fwd ? 1 : 0);
            if (cellOf(px, pz) === GOAL) { S.note = `🏁 走出迷宮了！打開了 ${opened} 扇題目門`; return S.finish(S.hp > 0); }
          }
          hero.position.set(px, 0, pz); hero.rotation.y = yaw;
          const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
          let back = 0.4; while (back < 4.2 && !block(px - fx * (back + 0.3), pz - fz * (back + 0.3))) back += 0.3;   // 鏡頭不要穿到牆後面
          cam.position.lerp(new THREE.Vector3(px - fx * back, 3.6, pz - fz * back), Math.min(1, dt * 6)); cam.lookAt(px + fx * 2, 1.2, pz + fz * 2);
          pl.position.set(px, 3, pz); goal.rotation.y += dt;
          drawMini(); ren.render(scene, cam);
        }); return () => { stop(); v3.dispose(); document.removeEventListener('keyup', up); document.removeEventListener('keydown', kd); }; })();
        cam.position.set(px, 3.6, pz); drawMini();
      }
    }
  });

  /* =========================================================
   * V 青蛙過河：寬寬的河上有 6 排漂流的荷葉，每排流速、方向都不一樣；
   * 下一排荷葉寫著答案，跳上正確答案的荷葉。答錯＝原地跳、少一次機會。
   * ========================================================= */
  put({
    id: 'V', code: 'V', name: '青蛙過河', emoji: '🐸', src: '新玩法（Eric 12-11 設計，12-13 改版）',
    desc: '小青蛙要踩著漂流的荷葉過河！🎓教學：下一排荷葉寫著答案，等正確的荷葉漂近就跳過去。⚔️挑戰／🔥極限：荷葉上沒有答案，先點一片荷葉，算對才跳得上去，算錯就掉進水裡。快漂走時可以按「退一排」躲開，但再往前還是要答題。',
    fits: ['看時機', '每排流速不同', '低年級喜歡'],
    start(S, root) {
      const C = CFG.frog; S.noHp = true;
      const blind = S.mode !== 'teach';                       // 挑戰、極限：荷葉上沒有答案
      const L = C.lanes.length, mul = (S.mode === 'teach' ? C.teachSlow : 1) / S.m.timeMul * (1 + C.stageGrow * S.idx);
      const Y = k => 91 - (k) * (84 / (L + 1));          // k＝0 起點岸，1..L 河道，L+1 對岸
      const lanes = C.lanes.map(([sp, dir], k) => ({ sp: sp * mul, dir, pads: Array.from({ length: C.pads }, (_, j) => ({ x: j * 116 / C.pads - 8 + R(0, 8), v: null, el: null })) }));
      let li = 0, fx = 50, on = null, lives = C.lives, q = null, qAge = 0, picking = null, fl = null, off = 0;
      S.hudExtra = () => `<span class="pill">🪷 ${li} / ${L}</span><span class="pill">🐸 機會 ${'❤️'.repeat(lives)}${'🤍'.repeat(Math.max(0, C.lives - lives))}</span>`;
      root.innerHTML = `<div class="qtext" id="qt" style="font-size:1.5rem;margin:0 0 6px;text-align:center"></div>
        <div class="river" id="rv"><span class="bank" style="top:1%">🏁 對岸</span><span class="bank" style="bottom:1%">起點岸</span>
        ${lanes.map((ln, k) => `<div class="ln" style="top:${Y(k + 1)}%"></div>`).join('')}<span class="frog" id="fg"><svg viewBox="0 0 120 100" width="64" height="53" aria-hidden="true"><defs><radialGradient id="fgb" cx="45%" cy="35%" r="75%"><stop offset="0" stop-color="#9be05a"/><stop offset=".55" stop-color="#4fa83a"/><stop offset="1" stop-color="#2d6f2a"/></radialGradient><radialGradient id="fge" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#d98a1a"/></radialGradient></defs><g class="fl fl1"><ellipse cx="28" cy="78" rx="20" ry="11" fill="#3f8f33" transform="rotate(-18 28 78)"/><path d="M8 88 l-6 6 M14 91 l-3 8 M22 92 l0 8" stroke="#3f8f33" stroke-width="4" stroke-linecap="round"/></g><g class="fl fl2"><ellipse cx="92" cy="78" rx="20" ry="11" fill="#3f8f33" transform="rotate(18 92 78)"/><path d="M112 88 l6 6 M106 91 l3 8 M98 92 l0 8" stroke="#3f8f33" stroke-width="4" stroke-linecap="round"/></g><ellipse cx="60" cy="62" rx="38" ry="27" fill="url(#fgb)"/><ellipse cx="60" cy="72" rx="24" ry="14" fill="#d9f2a6" opacity=".9"/><circle cx="42" cy="52" r="4" fill="#2a6a28" opacity=".7"/><circle cx="76" cy="50" r="5" fill="#2a6a28" opacity=".7"/><circle cx="60" cy="46" r="3" fill="#2a6a28" opacity=".7"/><ellipse cx="60" cy="42" rx="30" ry="20" fill="url(#fgb)"/><path d="M36 48 Q60 62 84 48" stroke="#1f4d1e" stroke-width="2.4" fill="none" stroke-linecap="round"/><g><circle cx="42" cy="26" r="13" fill="#5fb845"/><circle cx="42" cy="25" r="9.5" fill="url(#fge)"/><ellipse cx="42" cy="25" rx="3" ry="6.5" fill="#111"/><circle cx="39" cy="21" r="2.4" fill="#fff"/></g><g><circle cx="78" cy="26" r="13" fill="#5fb845"/><circle cx="78" cy="25" r="9.5" fill="url(#fge)"/><ellipse cx="78" cy="25" rx="3" ry="6.5" fill="#111"/><circle cx="75" cy="21" r="2.4" fill="#fff"/></g><circle cx="54" cy="40" r="1.4" fill="#1f4d1e"/><circle cx="66" cy="40" r="1.4" fill="#1f4d1e"/><g class="fa"><path d="M34 70 l-10 12 M30 82 l-5 5 M34 83 l0 6 M38 83 l4 5" stroke="#4fa83a" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M86 70 l10 12 M90 82 l5 5 M86 83 l0 6 M82 83 l-4 5" stroke="#4fa83a" stroke-width="6" stroke-linecap="round" fill="none"/></g></svg></span></div>
        <div id="soft"></div><div id="hint"></div>
        <div class="ctrl"><button id="bl">◀</button><button id="bf" style="white-space:nowrap;font-size:.95rem;padding:0 4px">⬆ 往前跳</button><button id="bb" style="white-space:nowrap;font-size:.95rem;padding:0 4px">⬇ 退一排</button><button id="br">▶</button></div>
        <small class="sub" style="display:block;text-align:center">${blind ? '◀ ▶ 移動青蛙，▲ 往前跳（或直接點荷葉），再回答題目：算對才跳得上去，算錯荷葉會沉' : '◀ ▶ 移動青蛙、▲ 往前跳到白框的荷葉（也可以直接點荷葉；鍵盤：← → ↑ ↓）'}｜荷葉快漂出畫面時按「退一排」（↓ 鍵）躲開；在岸上可以用 ← → 走動</small>`;
      const rv = root.querySelector('#rv'), fg = root.querySelector('#fg'), soft = K.soft(root.querySelector('#soft'));
      lanes.forEach((ln, k) => ln.pads.forEach(p => { p.el = document.createElement('div'); p.el.className = 'pad'; p.el.style.top = Y(k + 1) + '%'; p.el.addEventListener('pointerdown', e => { e.preventDefault(); tap(k, p); }); rv.appendChild(p.el); }));
      const reach = p => Math.abs(p.x - fx) <= C.reach;
      function ask() {
        if (S.ended) return; q = S.gen(); qAge = 0;
        const ln = lanes[li], vals = shuffle([q.ans].concat(q.wrong.slice(0, C.pads - 1)));
        lanes.forEach(l => l.pads.forEach(p => { p.v = null; p.el.innerHTML = ''; }));
        if (!blind) ln.pads.forEach((p, j) => { p.v = vals[j]; p.el.innerHTML = `<b>${lb(vals[j])}</b>`; });
        root.querySelector('#qt').textContent = '🐸 ' + window.CART_KIT.ask(q); root.querySelector('#hint').innerHTML = hint(S, q);
      }
      function hop() { fg.classList.remove('hop'); void fg.offsetWidth; fg.classList.add('hop'); }
      /* 看得見的跳躍：青蛙沿弧線跳向荷葉（荷葉還在漂，所以追著它跳）。成功＝穩穩落在荷葉上；失敗＝落上去太重，荷葉連青蛙一起沉下去 */
      function fly(p, ok, done) {
        const k = li, y0 = Y(li), x0 = on ? on.x + off : fx;
        fl = { p, y1: Y(k + 1), x0, y0, t: 0, dur: 0.62, ok, done, ph: 'jump', st: 0 };
        fg.classList.remove('hop', 'edge'); fg.classList.add('fly');
      }
      function flyStep(dt) {
        const f = fl; f.t += dt;
        if (f.ph === 'jump') {
          const u = Math.min(1, f.t / f.dur), e = u * u * (3 - 2 * u), x = f.x0 + (f.p.x - f.x0) * e, y = f.y0 + (f.y1 - f.y0) * e - Math.sin(Math.PI * u) * 13;
          fg.style.left = x + '%'; fg.style.top = y + '%'; fg.style.transform = `translate(-50%,-60%) scale(${1 + 0.35 * Math.sin(Math.PI * u)}) rotate(${(u - .5) * 18}deg)`;
          if (u < 1) return;
          fg.style.transform = '';
          if (f.ok) { fg.classList.remove('fly'); fl = null; f.done(); return; }
          f.ph = 'sink'; f.st = 0; f.p.el.classList.add('sink'); fg.classList.remove('fly'); fg.classList.add('drown');
          S.pop(rv, '💦 太重了！荷葉沉下去了', '#fff', Math.max(12, Math.min(70, f.p.x - 10)) + '%', f.y1 - 12 + '%');
          for (let i = 0; i < 4; i++) { const b = document.createElement('span'); b.className = 'bub'; b.textContent = '🫧'; b.style.left = (f.p.x - 4 + i * 3) + '%'; b.style.top = (f.y1 - 2 - i * 1.5) + '%'; b.style.animationDelay = i * .12 + 's'; rv.appendChild(b); setTimeout(() => b.remove(), 1400); }
          return;
        }
        f.st += dt; fg.style.left = f.p.x + '%'; fg.style.top = f.y1 + '%';
        if (f.st >= 1) { f.p.el.classList.remove('sink'); fg.classList.remove('drown'); fl = null; f.done(); }
      }
      function landOn(p) {
        fly(p, true, () => landDone(p));
      }
      function landDone(p) {
        on = p; off = 0; li++; hop(); S.hud(); S.afterAnswer(true, () => {});
        if (li >= L) { setTimeout(() => { on = null; li = L + 1; fx = 50; hop(); S.note = `🐸 安全到達對岸！剩下 ${lives} 次機會`; setTimeout(() => S.finish(true), 600); }, 500); return; }
        ask();
      }
      function splash(why) {                       // 掉進水裡：從起點岸重來
        lives--; S.hud(); on = null; li = 0; fx = 50;
        if (lives <= 0) { S.note = '🐸 機會用完了……換教學模式練一練再來！'; return S.finish(false); }
        S.pop(rv, '💦 掉進水裡了！回到起點', '#fff', '50%', '50%'); ask();
      }
      function tap(k, p) {
        if (!q || S.locked || S.paused || S.ended || picking || fl || k !== li) return;
        if (!reach(p)) return S.pop(rv, '太遠了！等它漂近一點', '#fff', Math.max(5, Math.min(70, p.x)) + '%', Y(k + 1) - 6 + '%');
        if (blind) return answerCard(p);
        const cq = q, ok = S.same(p.v, cq.ans); q = null; S.record(cq, ok, p.v, Math.round(qAge * 10) / 10);
        if (ok) return landOn(p);
        lives--; S.hud();
        fly(p, false, () => S.explain(cq, p.v, () => { if (lives <= 0) { S.note = '🐸 機會用完了……換教學模式練一練再來！'; return S.finish(false); } S.afterAnswer(false, ask); }, `🪷 跳錯了，荷葉太小載不動，青蛙落水又游回來（剩 ${lives} 次機會）`));
      }
      /* 挑戰／極限：選了荷葉才出題，答對才跳上去，答錯或超時就落水 */
      function answerCard(p) {
        const cq = q, opts = K.opts(cq); picking = p; KEY.pad = null;
        const card = document.createElement('div'); card.className = 'card3';
        card.innerHTML = `<b>🪷 算對才跳得上去！</b><div class="qtext" style="font-size:1.5rem;margin:4px 0">${esc(window.CART_KIT.ask(cq))}</div><div class="choices" style="margin:6px 0">${opts.map((o, i) => `<button data-k="${i}"><small style="color:#aaa;font-size:.75rem">${i + 1}</small> ${lb(o)}</button>`).join('')}</div><button class="btn ghost" id="leave">↩ 先不跳</button>${K.timeBar(S)}`;
        rv.appendChild(card);
        const done = v => {
          if (S.locked || S.paused) return; const secs = S.secs(); S.stopQ(); card.remove(); picking = null; KEY.pad = keyH; q = null;
          const ok = v != null && S.same(v, cq.ans); S.record(cq, ok, v, secs);
          if (ok) return landOn(p);
          fly(p, false, () => S.explain(cq, v, () => splash(), (v == null ? '⏰ 時間到' : '💦 算錯了') + '，小青蛙跳上去太重，連荷葉一起沉下去了！'));
        };
        card.querySelectorAll('.choices button').forEach(b => b.onclick = () => done(opts[+b.dataset.k]));
        card.querySelector('#leave').onclick = () => { S.stopQ(); card.remove(); picking = null; KEY.pad = keyH; };
        KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= opts.length) done(opts[n - 1]); if (e.key === 'Escape') card.querySelector('#leave').click(); };
        S.startQ(() => done(null), '.card3 #tbar');
      }
      function fall() {
        if (S.mode === 'teach') {                  // 教學：不扣機會，青蛙順著水流自動回到畫面
          soft({ q: '小青蛙差點被沖走', ans: '要在荷葉漂出河道前跳到下一片', explain: '教學模式不扣機會，青蛙會順著水流回到畫面。也可以按「退一排」先躲開喔！' }, null, '🌊 水流把小青蛙帶回畫面了！');
          const ln = lanes[li - 1]; on = ln.pads.reduce((a, b) => Math.abs(b.x - 50) < Math.abs(a.x - 50) ? b : a); return;
        }
        soft({ q: '小青蛙被河水沖走', ans: '荷葉快漂出畫面時，按「退一排」躲開', explain: '被沖走要回到起點重來。太靠邊時先按「退一排」，再重新答題前進。' }, null, '🌊 被沖走了！回到起點，少一次機會');
        splash();
      }
      function back() {                            // 退回上一排（不用答題），再往前要重新答題
        if (li === 0 || S.locked || S.paused || S.ended || picking || fl) return;
        li--; if (li === 0) on = null; else { const ln = lanes[li - 1]; on = ln.pads.reduce((a, b) => Math.abs(b.x - fx) < Math.abs(a.x - fx) ? b : a); }
        hop(); S.hud(); S.pop(rv, '↩ 退回上一排', '#fff', '50%', '50%'); ask();
      }
      const walk = d => { if (S.locked || S.paused || S.ended || picking || fl) return; if (li === 0) fx = Math.max(5, Math.min(95, fx + d * 6)); else if (on) off = Math.max(-13, Math.min(13, off + d * 5)); };
      /* 往前跳：跳向前面「離青蛙最近、構得到」的荷葉（會亮白框） */
      const nearest = () => { if (li >= L) return null; let best = null; lanes[li].pads.forEach(p => { if (reach(p) && (!best || Math.abs(p.x - fx) < Math.abs(best.x - fx))) best = p; }); return best; };
      const forward = () => { if (!q || S.locked || S.paused || S.ended || picking || fl || li >= L) return; const p = nearest(); if (!p) return S.pop(rv, '前面沒有荷葉構得到：左右移動，或等荷葉漂過來', '#fff', '50%', Y(li + 1) + '%'); tap(li, p); };
      root.querySelector('#bl').onclick = () => walk(-1); root.querySelector('#br').onclick = () => walk(1); root.querySelector('#bb').onclick = back; root.querySelector('#bf').onclick = forward;
      const keyH = KEY.pad = e => {
        if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); walk(-1); } else if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); walk(1); }
        else if (e.key === 'ArrowDown' || e.key === 's') { e.preventDefault(); back(); } else if (e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); forward(); }
        const n = +e.key; if (!blind && n >= 1 && n <= C.pads && li < L) { const ps = lanes[li].pads.slice().sort((a, b) => a.x - b.x); tap(li, ps[n - 1]); }
      };
      S.cleanup = K.Loop(S, dt => {
        if (q) qAge += dt;
        if (picking) { fg.style.left = fx + '%'; fg.style.top = Y(li) + '%'; return; }   // 答題時河水先停住
        lanes.forEach((ln, k) => ln.pads.forEach(p => {
          p.x += ln.sp * ln.dir * dt; if (p.x > 108) p.x -= 116; if (p.x < -8) p.x += 116;
          p.el.style.left = p.x + '%'; const nx = k === li && li < L; p.el.classList.toggle('near', nx && reach(p)); p.el.classList.toggle('far', nx && !reach(p));
        }));
        if (fl) { flyStep(dt); return; }
        if (on) { fx = on.x + off; fg.classList.toggle('edge', fx < 16 || fx > 84); if (fx < 3 || fx > 97) fall(); } else fg.classList.remove('edge');
        { const nb = (!picking && q) ? nearest() : null; lanes.forEach((l, k) => l.pads.forEach(p => p.el.classList.toggle('aim', p === nb))); }
        fg.style.left = fx + '%'; fg.style.top = Y(li) + '%';
      });
      ask();
    }
  });
  window.CART_MODULES.sort((a, b) => a.code.localeCompare(b.code));
})();
