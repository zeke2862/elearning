/* =========================================================
 * 角色 Canvas 2D 繪製版（Eric 12-15：用 Canvas 2D 畫角色，比 three.js 省記憶體、不用 WebGL）
 *   K.hero2D(prof, wear, size, view)  → <canvas>（view: 'front' 正面｜'back' 背面）
 *   K.heroSnap(prof, cb, size, wear)  → 取代原本的 3D 拍照：同步畫好，回傳透明背景 PNG
 *   K.mkHero(prof, wear)              → 給 3D 遊戲用：一張永遠面向鏡頭的角色圖（THREE.Sprite，背面圖），有 anim() 可上下跳動
 * 換回原本 3D 版：cartridge-config.js 的 avatar.render 改成 '3d'（原本的 mkHero／heroSnap 都還在）。
 * 做法：用漸層（左上打光）、輪廓線、腳下陰影做出立體感；所有選項（髮型、臉型、身形、服裝、種族、配件、換裝店的穿戴）和 3D 版一致。
 * ========================================================= */
(function () {
  const K = window.CART_KIT;
  if (!K || !K.HERO_OPT) return;
  const mode = () => ((window.CART_CFG || {}).avatar || {}).render || '2d';
  const hex = n => '#' + (n >>> 0).toString(16).padStart(6, '0').slice(-6);
  const mix = (c, t, a) => { const n = parseInt(c.slice(1), 16), m = parseInt(t.slice(1), 16), f = (s, i) => Math.round(((n >> s) & 255) * (1 - a) + ((m >> s) & 255) * a); return '#' + [16, 8, 0].map(s => f(s).toString(16).padStart(2, '0')).join(''); };
  const lite = (c, a) => mix(c, '#ffffff', a), dark = (c, a) => mix(c, '#000000', a);
  const OUT = 'rgba(92,60,44,.75)';   // 修仙風：細細的暖棕色墨線
  const pas = c => mix(c, '#fff3df', .16);   // 水彩的粉嫩感：每個顏色都稍微調淡、偏暖
  /* 水彩紙紋：一張會重複貼的小雜訊（只做一次） */
  let grain = null;
  const mkGrain = () => { const t = document.createElement('canvas'); t.width = t.height = 128; const x = t.getContext('2d'); for (let i = 0; i < 26; i++) { const gx = Math.random() * 128, gy = Math.random() * 128, r = 14 + Math.random() * 30, gr = x.createRadialGradient(gx, gy, 0, gx, gy, r); const dk = Math.random() < .5; gr.addColorStop(0, dk ? 'rgba(120,80,60,.16)' : 'rgba(255,250,240,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); } const im = x.getImageData(0, 0, 128, 128); for (let i = 0; i < im.data.length; i += 4) { const n = (Math.random() - .5) * 26; im.data[i] += n; im.data[i + 1] += n; im.data[i + 2] += n; im.data[i + 3] = Math.max(im.data[i + 3], 18); } x.putImageData(im, 0, 0); return t; };
  /* 完成：加水彩紙紋，再外加一圈白色貼紙邊（和修仙的人物圖同一個味道） */
  function finish(cv, noGrain) {
    const n = cv.width, k = n / 200; grain = grain || mkGrain();
    const w = document.createElement('canvas'); w.width = w.height = n; const wx = w.getContext('2d');
    wx.drawImage(cv, 0, 0); if (!noGrain) { wx.globalCompositeOperation = 'source-atop'; wx.fillStyle = wx.createPattern(grain, 'repeat'); wx.globalAlpha = .55; wx.fillRect(0, 0, n, n); }
    const sil = document.createElement('canvas'); sil.width = sil.height = n; const sx = sil.getContext('2d'); sx.drawImage(cv, 0, 0); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = '#ffffff'; sx.fillRect(0, 0, n, n);
    const out = document.createElement('canvas'); out.width = out.height = n; const ox = out.getContext('2d');
    ox.shadowColor = 'rgba(90,70,60,.28)'; ox.shadowBlur = 5 * k; ox.shadowOffsetY = 1.5 * k;
    for (let a = 0; a < 20; a++) { const r = 3.4 * k; ox.drawImage(sil, Math.cos(a / 20 * 6.2832) * r, Math.sin(a / 20 * 6.2832) * r); }
    ox.shadowColor = 'transparent'; ox.drawImage(w, 0, 0);
    return out;
  }

  /* ---------- AI 水彩零件（cartridge/heroparts/*.png）：有零件的部位用零件，沒做的部位照舊用程式畫 ---------- */
  const PNAMES = ['outfitb_hero', 'outfitb_uniform', 'outfitb_robe', 'head_back', 'hairb_short', 'hairb_spiky', 'hairb_bun', 'hairb_ponytail', 'hairb_twin', 'hairb_long', 'head_round', 'head_oval', 'head_square', 'outfit_hero', 'outfit_uniform', 'outfit_robe', 'outfit_pirate', 'outfit_sport', 'cape', 'hair_short', 'hair_spiky', 'hair_bun', 'hair_ponytail', 'hair_twin', 'hair_long', 'hair_long_back', 'hat_crown', 'hat_bow', 'hat_top', 'hat_grad', 'hat_helm', 'hat_cap', 'hat_party', 'hat_straw', 'glasses_round', 'glasses_square', 'glasses_sun', 'ears_elf', 'ears_cat', 'ears_bunny', 'horns_dragon', 'pack_wings', 'pack_school', 'hand_sword', 'hand_umb', 'hand_lan', 'hand_wand', 'hand_shield', 'pet_chick', 'pet_cat', 'pet_dog', 'pet_owl', 'pet_dragon'];
  const PI = {}; let pending = 0, readyCbs = [];
  const loadParts = () => { if (K._partsLoading) return; K._partsLoading = true; PNAMES.forEach(n => { const i = new Image(); pending++; const done = () => { if (--pending === 0) { const l = readyCbs; readyCbs = []; l.forEach(f => f()); } }; i.onload = i.onerror = done; i.src = 'heroparts/' + n + '.png'; PI[n] = i; }); };
  K.heroPartsReady = cb => { loadParts(); if (pending === 0) cb(); else readyCbs.push(cb); };
  const okp = n => PI[n] && PI[n].complete && PI[n].naturalWidth > 0;
  const smask = (r, g2, b) => (r > g2 + 6) && (g2 >= b - 2) && (r > 170) && ((r - b) < 95);       // 偏橘的淺色＝膚色像素
  const cache = {};
  const recolor = (name, key, fn, srcImg) => { const k = name + '|' + key; if (cache[k]) return cache[k]; const im = srcImg || PI[name], c = document.createElement('canvas'); const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height; c.width = iw; c.height = ih; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height), a = d.data; for (let i = 0; i < a.length; i += 4) if (a[i + 3]) fn(a, i); x.putImageData(d, 0, 0); return (cache[k] = c); };
  const recolorOld = (name, key, fn) => { const k = name + '|' + key; if (cache[k]) return cache[k]; const im = PI[name], c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height), a = d.data; for (let i = 0; i < a.length; i += 4) if (a[i + 3]) fn(a, i); x.putImageData(d, 0, 0); return (cache[k] = c); };
  const rgbOf = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const tinted = (name, col, skipSkin) => { const c = rgbOf(col); return recolor(name, 't' + col + skipSkin, (a, i) => { if (skipSkin && smask(a[i], a[i + 1], a[i + 2])) return; for (let j = 0; j < 3; j++) a[i + j] = Math.min(255, a[i + j] * (c[j] / 255 * .9 + .1)); }); };
  const skinned = (name, col, srcImg, tag) => { const c = rgbOf(col), base = [255, 226, 204]; return recolor(name, 's' + col + (tag || ''), (a, i) => { if (!smask(a[i], a[i + 1], a[i + 2])) return; for (let j = 0; j < 3; j++) a[i + j] = Math.min(255, a[i + j] * c[j] / base[j]); }, srcImg); };
  const HAIRMAP = { short: 'short', spiky: 'spiky', bun: 'bun', ponytail: 'ponytail', twin: 'twin', long: 'long' };
  const HAIRFIT = { short: [104, 9], spiky: [112, 3], bun: [84, -4], ponytail: [110, 4], twin: [118, 7], long: [96, 1] };   // [放上去的寬度, 圖的頂邊 y]
  const HATFIT = { bow: [34, 46, 128, 0], top: [66, 44, 100, 0], grad: [72, 42, 100, 0], helm: [62, 64, 100, 0], cap: [66, 50, 100, 1], party: [36, 46, 100, 1], straw: [118, 46, 100, 0] };   // [寬, 底邊 y, 中心 x, 要不要染配件色]
  const HAIRFITB = { short: [112, 8], spiky: [112, 6], bun: [94, -4], ponytail: [82, 6], twin: [128, 10], long: [88, 8] };
  const PETW = { chick: 36, cat: 44, dog: 46, owl: 40, dragon: 48 };

  function draw(prof, wear, size, view) {
    prof = prof || (window.CART_AVATAR && window.CART_AVATAR.d().profile) || { gender: 'm' };
    const fem = prof.gender === 'f', P = Object.assign({}, K.HERO_OPT.preset(fem ? 'f' : 'm'), prof);
    const W = wear || (window.CART_AVATAR && window.CART_AVATAR.d().wear) || {}, wk = sl => W[sl] ? String(W[sl]).replace(/^[a-z]+-/, '') : null;
    if (wk('outfit')) P.outfit = wk('outfit'); if (wk('glasses')) P.glasses = wk('glasses'); if (wk('hat')) P.hat = wk('hat'); if (wk('pack')) P.pack = wk('pack');
    const back = view === 'back', cv = document.createElement('canvas'); cv.width = cv.height = size || 256; let g = cv.getContext('2d'); g.scale(cv.width / 200, cv.height / 200);
    const gReal = g, nullG = document.createElement('canvas').getContext('2d'), mute = on => { g = on ? nullG : gReal; };
    const usePA = mode() === 'parts', useParts = usePA && !back; if (usePA) { loadParts(); g.translate(10, 20); g.scale(.9, .9); }
    const PT = {}; const HKEY = HAIRMAP[P.hair || 'short'], OKEY = P.outfit || 'hero';
    PT.crown = usePA && okp('hat_crown');
    if (usePA && back) { PT.head = okp('head_back'); PT.hair = okp('hairb_' + HKEY); PT.outfitName = okp('outfitb_' + OKEY) ? 'outfitb_' + OKEY : (OKEY !== 'robe' && okp('outfitb_hero')) ? 'outfitb_hero' : okp('outfit_' + OKEY) ? 'outfit_' + OKEY : null; PT.outfit = !!PT.outfitName; PT.capeB = OKEY === 'hero' && (okp('capeb') ? 'capeb' : okp('cape') ? 'cape' : null); }
    if (useParts) { PT.outfitName = 'outfit_' + OKEY; PT.head = okp('head_' + (P.face || 'round')); PT.outfit = okp('outfit_' + (P.outfit || 'hero')); PT.cape = (P.outfit || 'hero') === 'hero' && okp('cape'); PT.hair = okp('hair_' + HAIRMAP[P.hair || 'short']); PT.crown = okp('hat_crown'); }
    const putW = (img, x, y, w, anchor) => { const h = img.height * w / img.width; gReal.drawImage(img, x - w / 2, anchor === 'b' ? y - h : anchor === 't' ? y : y - h / 2, w, h); };
    const putH = (img, x, y, h, wmul) => { const w = img.width * h / img.height * (wmul || 1); gReal.drawImage(img, x - w / 2, y - h, w, h); };
    g.lineJoin = 'round'; g.lineCap = 'round';
    const skin = hex(P.skin), hairC = hex(P.hairColor), tun = hex(P.outfit === 'uniform' ? 0xffffff : P.outfitColor), AC = hex(P.accColor == null ? 0xe63946 : P.accColor);
    const BW = { slim: .82, normal: 1, sturdy: 1.25 }[P.body] || 1, O = P.outfit || 'hero', SP = P.species || 'human', noHat = !P.hat || P.hat === 'none';
    const cx = 100, headY = 60, headR = 38, bodyTop = 94, bodyBot = 146, legBot = 180;
    // ---- 小工具 ----
    const ball = (x, y, rx, ry, c, o) => { c = pas(c); const gr = g.createRadialGradient(x - rx * .35, y - ry * .4, Math.min(rx, ry) * .1, x, y, Math.max(rx, ry) * 1.05); gr.addColorStop(0, lite(c, .42)); gr.addColorStop(.62, c); gr.addColorStop(1, dark(c, .16)); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rx, ry, (o && o.rot) || 0, 0, 7); g.fill(); if (!o || o.line !== false) { g.strokeStyle = OUT; g.lineWidth = 1.15; g.stroke(); } };
    const rrect = (x, y, w, h, r, c, o) => { c = pas(c); const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, lite(c, .38)); gr.addColorStop(.55, c); gr.addColorStop(1, dark(c, .14)); g.fillStyle = gr; g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); g.fill(); if (!o || o.line !== false) { g.strokeStyle = OUT; g.lineWidth = 1.15; g.stroke(); } };
    const poly = (pts, c, line) => { g.fillStyle = pas(c); g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); if (line !== false) { g.strokeStyle = OUT; g.lineWidth = 1.15; g.stroke(); } };
    // ---- 腳下陰影／光環 ----
    if (!PT.outfit) { g.fillStyle = 'rgba(0,0,0,.22)'; g.beginPath(); g.ellipse(cx, legBot + 2, 46 * BW, 9, 0, 0, 7); g.fill(); }
    const aura = wk('aura');
    if (aura) { const col = { gold: '#ffcf3a', blue: '#4cc3ff', pink: '#ff7fc8', green: '#5be08a' }[aura] || '#fff'; g.strokeStyle = col; g.lineWidth = 6; g.globalAlpha = .85; g.beginPath(); g.ellipse(cx, legBot + 1, 56, 13, 0, 0, 7); g.stroke(); g.globalAlpha = .25; g.fillStyle = col; g.beginPath(); g.ellipse(cx, legBot + 1, 56, 13, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
    // ---- 夥伴（站在旁邊） ----
    const pet = document.body.classList.contains('cc2-lobby-active') ? null : wk('pet'); // 大廳由獨立夥伴立繪呈現，避免與角色紙娃娃重複
    if (pet && usePA && okp('pet_' + pet)) putW(PI['pet_' + pet], 160, 182, PETW[pet], 'b');
    else if (pet) {
      const px = back ? 158 : 160, py = 160, eye = (x, y) => { g.fillStyle = '#111'; g.beginPath(); g.arc(x, y, 1.8, 0, 7); g.fill(); };
      if (pet === 'chick') { ball(px, py, 15, 14, '#ffd43b'); poly([[px - 4, py - 2], [px + 4, py - 2], [px, py + 4]], '#ff922b', false); eye(px - 6, py - 5); eye(px + 6, py - 5); }
      else if (pet === 'cat') { ball(px, py + 4, 14, 12, '#b0a090'); poly([[px - 12, py - 6], [px - 6, py - 22], [px, py - 8]], '#b0a090'); poly([[px + 12, py - 6], [px + 6, py - 22], [px, py - 8]], '#b0a090'); ball(px, py - 6, 12, 11, '#b0a090'); eye(px - 4, py - 7); eye(px + 4, py - 7); }
      else if (pet === 'dog') { ball(px, py + 4, 15, 12, '#c68642'); ball(px, py - 6, 12, 11, '#c68642'); ball(px - 12, py - 5, 5, 9, '#7a4a1e'); ball(px + 12, py - 5, 5, 9, '#7a4a1e'); eye(px - 4, py - 8); eye(px + 4, py - 8); ball(px, py - 1, 3, 2.4, '#222', { line: false }); }
      else if (pet === 'owl') { ball(px, py, 14, 17, '#8b6b4a'); ball(px - 5, py - 5, 5.5, 5.5, '#fff3d6'); ball(px + 5, py - 5, 5.5, 5.5, '#fff3d6'); eye(px - 5, py - 5); eye(px + 5, py - 5); poly([[px - 2, py - 1], [px + 2, py - 1], [px, py + 4]], '#ff922b', false); }
      else if (pet === 'dragon') { ball(px, py + 3, 16, 14, '#3d9a5b'); ball(px, py - 9, 12, 11, '#3d9a5b'); poly([[px - 8, py - 17], [px - 5, py - 26], [px - 2, py - 17]], '#f0e6c8'); poly([[px + 8, py - 17], [px + 5, py - 26], [px + 2, py - 17]], '#f0e6c8'); eye(px - 4, py - 10); eye(px + 4, py - 10); poly([[px + 14, py + 8], [px + 30, py + 12], [px + 14, py + 14]], '#3d9a5b'); }
    }
    // ---- 背後的東西：翅膀、披風（正面時在身體後面） ----
    if (P.pack === 'wings' && !back && useParts && okp('pack_wings')) putW(PI.pack_wings, 100, 112, 184, 'c');
    else if (P.pack === 'wings' && !back) [-1, 1].forEach(sd => poly([[cx + sd * 26 * BW, bodyTop + 6], [cx + sd * 78, bodyTop - 26], [cx + sd * 70, bodyTop + 22], [cx + sd * 40, bodyTop + 40]], '#ffffff'));
    if (P.pack === 'school' && useParts && okp('pack_school')) putW(tinted('pack_school', AC, false), 100, 126, 86, 'c');
    if (PT.cape) putW(tinted('cape', fem ? '#f4b942' : '#d94f3d', false), 100, 98, 108 * Math.min(1.1, BW), 't'); else if (O === 'hero' && !back) poly([[cx - 30 * BW, bodyTop + 4], [cx + 30 * BW, bodyTop + 4], [cx + 40 * BW, bodyBot + 22], [cx - 40 * BW, bodyBot + 22]], fem ? '#f4b942' : '#d94f3d');
    if (useParts && P.hair === 'long' && okp('hair_long_back')) putW(tinted('hair_long_back', hairC, false), 100, 1, 96, 't');
    mute(!!PT.outfit);
    // ---- 腿 ----
    const legC = O === 'uniform' ? '#2c3e66' : O === 'pirate' ? '#3a2a1a' : O === 'sport' ? '#222222' : fem && O === 'hero' ? '#f1e4d0' : '#2c3e50', LX = 15 * (BW > 1 ? 1.15 : BW < 1 ? .9 : 1);
    [-1, 1].forEach(sd => { rrect(cx + sd * LX - 8, bodyBot - 8, 16, legBot - bodyBot, 5, legC); ball(cx + sd * LX + sd * 1, legBot - 2, 11, 6.5, '#5a3a22'); });
    // ---- 軀幹 ----
    const tw = 54 * BW, tx = cx - tw / 2;
    if (O === 'robe') poly([[cx - 26 * BW, bodyTop + 4], [cx + 26 * BW, bodyTop + 4], [cx + 48 * BW, legBot - 4], [cx - 48 * BW, legBot - 4]], tun);
    else rrect(tx, bodyTop, tw, bodyBot - bodyTop + 2, 10, O === 'pirate' ? '#b02a37' : tun);
    if (O === 'hero') { rrect(tx - 2, bodyBot - 14, tw + 4, 8, 3, '#e0a100'); if (fem) poly([[tx + 2, bodyBot - 6], [tx + tw - 2, bodyBot - 6], [tx + tw + 12, bodyBot + 14], [tx - 12, bodyBot + 14]], tun); }
    else if (O === 'uniform') { if (!back) { poly([[cx - 4, bodyTop + 6], [cx + 4, bodyTop + 6], [cx + 5, bodyTop + 30], [cx, bodyTop + 36], [cx - 5, bodyTop + 30]], '#d94f3d', false); } rrect(tx - 2, bodyBot - 14, tw + 4, 14, 3, '#2c3e66'); if (fem) poly([[tx, bodyBot - 8], [tx + tw, bodyBot - 8], [tx + tw + 12, bodyBot + 14], [tx - 12, bodyBot + 14]], '#2c3e66'); }
    else if (O === 'robe') { rrect(tx - 2, bodyTop + 36, tw + 4, 8, 3, '#ffd43b'); g.fillStyle = '#ffd43b'; [-1, 0, 1].forEach(i => { g.beginPath(); g.arc(cx + i * 14, bodyTop + 62, 2.4, 0, 7); g.fill(); }); }
    else if (O === 'pirate') { rrect(tx - 2, bodyBot - 14, tw + 4, 8, 3, '#e0a100'); if (!back) { g.strokeStyle = '#f3d98b'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(cx - 14, bodyTop + 6); g.lineTo(cx + 14, bodyTop + 44); g.stroke(); } }
    else if (O === 'sport') { if (!back) rrect(cx - 4, bodyTop, 8, bodyBot - bodyTop, 2, '#ffffff', { line: false }); rrect(tx - 2, bodyBot - 12, tw + 4, 14, 3, '#222222'); }
    if (O === 'hero' && back) { poly([[cx - 30 * BW, bodyTop + 2], [cx + 30 * BW, bodyTop + 2], [cx + 38 * BW, bodyBot + 24], [cx - 38 * BW, bodyBot + 24]], fem ? '#f4b942' : '#d94f3d'); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(cx, bodyTop + 6); g.lineTo(cx, bodyBot + 20); g.stroke(); }
    mute(false); if (PT.outfit) { const on = PT.outfitName, col = (PT.outfitName === 'outfitb_hero' || P.outfit === 'hero' || P.outfit === 'robe') ? tinted(on, (back && OKEY === 'uniform') ? '#ffffff' : (back && OKEY === 'pirate') ? '#b02a37' : tun, true) : null; putH(skinned(on, skin, col, col ? 'T' + tun : ''), 100, 182, P.outfit === 'robe' ? 92 : 86, BW); }
    if (back && PT.capeB) putW(tinted(PT.capeB, fem ? '#f4b942' : '#d94f3d', false), 100, 96, 100, 't');
    // ---- 背包（背面時在身上；正面時露出肩帶） ----
    if (P.pack === 'school' && useParts && okp('pack_school')) { /* 已在身體後面畫好 */ }
    else if (P.pack === 'school') { if (back) { rrect(cx - 24 * BW, bodyTop + 4, 48 * BW, 46, 8, AC); rrect(cx - 16 * BW, bodyTop + 30, 32 * BW, 14, 4, '#ffffff'); } else [-1, 1].forEach(sd => rrect(cx + sd * 16 * BW - 3, bodyTop, 6, 42, 3, '#333', { line: false })); }
    if (P.pack === 'wings' && back) [-1, 1].forEach(sd => poly([[cx + sd * 18 * BW, bodyTop + 8], [cx + sd * 74, bodyTop - 24], [cx + sd * 66, bodyTop + 24], [cx + sd * 34, bodyTop + 42]], '#ffffff'));
    // ---- 手臂＋手上拿的 ----
    const sleeve = O === 'uniform' ? '#ffffff' : O === 'pirate' ? '#b02a37' : tun, AXo = 27 * BW + 6, hand = wk('hand');
    const armR = PT.outfit ? () => {} : () => { rrect(cx + AXo - 6, bodyTop + 4, 13, 38, 6, sleeve); ball(cx + AXo, bodyTop + 46, 7, 7, skin); };
    const armL = PT.outfit ? () => {} : () => { rrect(cx - AXo - 7, bodyTop + 4, 13, 38, 6, sleeve); ball(cx - AXo, bodyTop + 46, 7, 7, skin); };
    const hx = cx + AXo, hy = bodyTop + 46;                     // 畫面右邊那隻手
    const heldBehind = false;
    if (hand === 'shield' && usePA && okp('hand_shield')) { armL(); putW(PI.hand_shield, cx - AXo - 2, bodyTop + 38, 40, 'c'); }
    else if (hand === 'shield') { armL(); ball(cx - AXo - 6, bodyTop + 38, 17, 21, '#3d8fb0'); ball(cx - AXo - 6, bodyTop + 38, 6, 7, '#ffd43b'); } else armL();
    armR();
    if (hand && hand !== 'shield' && usePA && okp('hand_' + hand)) { const hi = PI['hand_' + hand]; if (hand === 'lan') putW(hi, hx, hy - 4, 28, 't'); else putH(hi, hx, hy + 10, hand === 'sword' ? 66 : 72); }
    else if (hand && hand !== 'shield') {
      if (hand === 'sword') { rrect(hx - 3, hy - 70, 7, 66, 2, '#dfe6ee'); rrect(hx - 11, hy - 6, 23, 5, 2, '#e0a100'); rrect(hx - 2.5, hy - 2, 6, 14, 2, '#6b4423'); }
      else if (hand === 'umb') { rrect(hx - 1.5, hy - 54, 3, 62, 1, '#6b4423', { line: false }); g.fillStyle = '#4c8dff'; g.beginPath(); g.moveTo(hx - 34, hy - 50); g.quadraticCurveTo(hx, hy - 96, hx + 34, hy - 50); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.15; g.stroke(); }
      else if (hand === 'lan') { rrect(hx - 1, hy - 12, 2, 12, 1, '#444', { line: false }); rrect(hx - 10, hy - 12 + 8, 20, 24, 5, '#e63946'); ball(hx, hy + 20, 5, 5, '#fff3a0', { line: false }); g.globalAlpha = .3; g.fillStyle = '#ffd43b'; g.beginPath(); g.arc(hx, hy + 20, 18, 0, 7); g.fill(); g.globalAlpha = 1; }
      else if (hand === 'wand') { rrect(hx - 2, hy - 52, 4, 58, 2, '#8b5a2b'); g.fillStyle = '#c77dff'; g.beginPath(); g.moveTo(hx, hy - 76); g.lineTo(hx + 10, hy - 62); g.lineTo(hx, hy - 50); g.lineTo(hx - 10, hy - 62); g.closePath(); g.fill(); g.strokeStyle = OUT; g.stroke(); g.globalAlpha = .35; g.fillStyle = '#9d4edd'; g.beginPath(); g.arc(hx, hy - 62, 16, 0, 7); g.fill(); g.globalAlpha = 1; }
    }
    // ---- 頭（先畫頭髮後層：長髮、雙辮、馬尾、包子頭在頭後面） ----
    const hy0 = headY - (P.face === 'oval' ? 3 : 0), rx = headR * (P.face === 'oval' ? .92 : P.face === 'square' ? 1.04 : 1), ry = headR * (P.face === 'oval' ? 1.1 : P.face === 'square' ? .96 : 1);
    mute(!!PT.hair);
    if (P.hair === 'long') rrect(cx - rx - 8, hy0 - 10, rx * 2 + 16, 84, 18, hairC);
    if (P.hair === 'twin') [-1, 1].forEach(sd => { rrect(cx + sd * (rx + 8) - 8, hy0 + 4, 16, 52, 8, hairC); ball(cx + sd * (rx + 8), hy0 + 6, 9, 9, '#e63946', { line: false }); });
    if (P.hair === 'ponytail') { if (back) { rrect(cx - 8, hy0 - 4, 16, 62, 8, hairC); } else { ball(cx + rx + 6, hy0 + 14, 9, 22, hairC, { rot: -.3 }); } }
    if (P.hair === 'bun') ball(cx, hy0 - ry - 10, 14, 14, hairC);
    mute(false);
    // 種族（頭後面的耳朵／角）
    const earY = hy0 - 4;
    const earName = useParts && ({ elf: 'ears_elf', cat: 'ears_cat', bunny: 'ears_bunny', dragon: 'horns_dragon' }[SP]), PE = earName && okp(earName);
    if (PE && SP === 'elf') putW(skinned('ears_elf', hex(P.skin)), 100, 70, 112, 'c');
    if (SP === 'bunny' && !PE) [-1, 1].forEach(sd => { ball(cx + sd * 15, hy0 - ry - 22, 8, 28, hairC, { rot: sd * .12 }); ball(cx + sd * 15, hy0 - ry - 20, 4, 22, '#ffb3c1', { rot: sd * .12, line: false }); });
    if (SP === 'cat' && !PE) [-1, 1].forEach(sd => { poly([[cx + sd * 10, hy0 - ry + 6], [cx + sd * 30, hy0 - ry - 18], [cx + sd * 32, hy0 - ry + 12]], hairC); poly([[cx + sd * 16, hy0 - ry + 4], [cx + sd * 28, hy0 - ry - 10], [cx + sd * 29, hy0 - ry + 8]], '#ffb3c1', false); });
    if (SP === 'dragon' && !PE) { [-1, 1].forEach(sd => poly([[cx + sd * 14, hy0 - ry + 6], [cx + sd * 22, hy0 - ry - 16], [cx + sd * 26, hy0 - ry + 8]], '#f0e6c8')); if (!back) { poly([[cx + 36, legBot - 20], [cx + 70, legBot - 6], [cx + 36, legBot - 6]], '#3d9a5b'); } }
    if (SP === 'elf' && !PE) [-1, 1].forEach(sd => poly([[cx + sd * (rx - 4), earY - 6], [cx + sd * (rx + 26), earY - 14], [cx + sd * (rx - 2), earY + 12]], skin));
    if (PT.head) { const hn = back ? 'head_back' : 'head_' + (P.face || 'round'); putW(skinned(hn, hex(P.skin)), 100, back ? 62 : 66, 86); }
    else { ball(cx, hy0, rx, ry, skin);
    if (P.face === 'square') rrect(cx - rx * .8, hy0 + ry * .25, rx * 1.6, ry * .72, 8, skin, { line: false }); }
    // ---- 頭髮前層 ----
    const top = hy0 - ry;
    mute(!!PT.hair);
    if (back) { ball(cx, hy0 - 2, rx + 2, ry + 2, hairC); if (P.hair === 'long') rrect(cx - rx, hy0 + 4, rx * 2, 64, 14, hairC); }
    else {
      g.fillStyle = hairC; g.beginPath(); g.ellipse(cx, hy0 - 2, rx + 2, ry + 1, 0, Math.PI * 1.02, Math.PI * 1.98); g.closePath(); g.fill();
      const gr = g.createLinearGradient(0, top, 0, top + 30); gr.addColorStop(0, lite(hairC, .3)); gr.addColorStop(1, hairC); g.fillStyle = gr; g.beginPath(); g.ellipse(cx, hy0 - 2, rx + 2, ry + 1, 0, Math.PI, Math.PI * 2); g.fill();
      g.fillStyle = hairC; g.beginPath(); g.moveTo(cx - rx, hy0 - 4); g.quadraticCurveTo(cx - rx * .4, hy0 + 14, cx, hy0 - 8); g.quadraticCurveTo(cx + rx * .4, hy0 + 14, cx + rx, hy0 - 4); g.quadraticCurveTo(cx + rx, hy0 - ry, cx, hy0 - ry - 2); g.quadraticCurveTo(cx - rx, hy0 - ry, cx - rx, hy0 - 4); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.4; g.stroke();
    }
    if (P.hair === 'spiky') for (let i = 0; i < 7; i++) { const a = (i / 6 - .5) * 2.4, bx = cx + Math.sin(a) * (rx - 2), by = top + 8 - Math.abs(Math.sin(a)) * -6; poly([[bx - 9, by + 6], [bx + Math.sin(a) * 12, by - 22 - Math.cos(a) * 6], [bx + 9, by + 6]], hairC); }
    mute(false); if (back && PT.hair) { const bf = HAIRFITB[HKEY] || HAIRFITB.short; putW(tinted('hairb_' + HKEY, hairC, false), 100, bf[1], bf[0], 't'); }
    if (PT.hair && !back) { const hk = HAIRMAP[P.hair || 'short']; const hf = HAIRFIT[hk] || HAIRFIT.short; putW(tinted('hair_' + hk, hairC, false), 100, hf[1], hf[0], 't');
      if (PE && SP !== 'elf') { if (SP === 'cat') putW(tinted('ears_cat', hairC, false), 100, 36, 66, 'b'); else if (SP === 'bunny') putW(tinted('ears_bunny', hairC, false), 100, 36, 50, 'b'); else putW(PI.horns_dragon, 100, 34, 50, 'b'); } }
    // ---- 臉 ----
    if (!back) {
      const ey = hy0 + 2 + (PT.head ? 6 : 0);
      if (!PT.head) [-1, 1].forEach(sd => { const ex = cx + sd * 13; const rg = g.createRadialGradient(cx + sd * 23, ey + 10, 0, cx + sd * 23, ey + 10, 9); rg.addColorStop(0, 'rgba(255,125,130,.55)'); rg.addColorStop(1, 'rgba(255,125,130,0)'); g.fillStyle = rg; g.beginPath(); g.arc(cx + sd * 23, ey + 10, 9, 0, 7); g.fill();
        const eg = g.createRadialGradient(ex - 1, ey - 2, 0, ex, ey, 6.5); eg.addColorStop(0, '#6b4a3a'); eg.addColorStop(.6, '#33221c'); eg.addColorStop(1, '#201410'); g.fillStyle = eg; g.beginPath(); g.ellipse(ex, ey, 4.6, 6.2, 0, 0, 7); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(ex - 1.6, ey - 2.4, 1.9, 0, 7); g.fill(); g.beginPath(); g.arc(ex + 1.4, ey + 2, 1, 0, 7); g.fill();
        g.strokeStyle = '#4a3026'; g.lineWidth = 1.5; g.beginPath(); g.arc(ex, ey - .5, 6.4, Math.PI * 1.12, Math.PI * 1.88); g.stroke(); });
      if (!PT.head) {      g.strokeStyle = '#b0594a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx - 4.5, ey + 15); g.quadraticCurveTo(cx, ey + 19, cx + 4.5, ey + 15); g.stroke(); }
      if (SP === 'cat') { g.strokeStyle = 'rgba(60,40,40,.55)'; g.lineWidth = 1.2; [-1, 1].forEach(sd => [-3, 3].forEach(d => { g.beginPath(); g.moveTo(cx + sd * 22, ey + 10 + d); g.lineTo(cx + sd * 38, ey + 8 + d * 2); g.stroke(); })); }
      if (useParts && P.glasses && P.glasses !== 'none' && okp('glasses_' + P.glasses)) putW(P.glasses === 'sun' ? PI.glasses_sun : tinted('glasses_' + P.glasses, AC, false), 100, ey + 1, 66, 'c');
      else if (P.glasses === 'round') { g.strokeStyle = AC; g.lineWidth = 2.6; [-1, 1].forEach(sd => { g.beginPath(); g.arc(cx + sd * 13, ey, 10, 0, 7); g.stroke(); }); g.beginPath(); g.moveTo(cx - 3, ey - 1); g.lineTo(cx + 3, ey - 1); g.stroke(); }
      else if (P.glasses === 'square') { g.strokeStyle = AC; g.lineWidth = 2.6; [-1, 1].forEach(sd => g.strokeRect(cx + sd * 13 - 9.5, ey - 8, 19, 16)); g.beginPath(); g.moveTo(cx - 3, ey - 1); g.lineTo(cx + 3, ey - 1); g.stroke(); }
      else if (P.glasses === 'sun') { g.fillStyle = '#111'; [-1, 1].forEach(sd => { g.beginPath(); g.roundRect ? g.roundRect(cx + sd * 13 - 10, ey - 7, 20, 14, 4) : g.rect(cx + sd * 13 - 10, ey - 7, 20, 14); g.fill(); }); g.fillRect(cx - 3, ey - 3, 6, 3); }
      if (O === 'pirate' && !useParts) { g.fillStyle = '#111'; g.fillRect(cx - 24, ey - 8, 20, 14); g.strokeStyle = '#111'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(cx - 24, ey - 4); g.lineTo(cx + rx - 2, ey - 14); g.stroke(); }
    }
    if (fem && !prof.hair && !back) { [-1, 1].forEach(sd => ball(cx + sd * 22, top + 4, 8, 8, '#e63946', { line: false })); }
    // ---- 帽子（頭上最後畫） ----
    const hat = P.hat;
    const hatTop = top - 2;
    if (usePA && hat && hat !== 'none' && HATFIT[hat] && !(back && hat === 'cap') && okp('hat_' + hat)) { const hf = HATFIT[hat]; putW(hf[3] ? tinted('hat_' + hat, AC, false) : PI['hat_' + hat], hf[2], hf[1], hf[0], 'b'); }
    else if (hat === 'bow') { [-1, 1].forEach(sd => ball(cx + sd * 14, hatTop + 4, 12, 8, '#ff6b9d', { rot: sd * .4 })); ball(cx, hatTop + 4, 5, 5, '#e63975'); }
    else if (hat === 'top') { rrect(cx - 40, hatTop + 4, 80, 8, 4, '#1a1a1a'); rrect(cx - 22, hatTop - 34, 44, 40, 4, '#1a1a1a'); rrect(cx - 22, hatTop - 4, 44, 8, 2, '#e63946', { line: false }); }
    else if (hat === 'grad') { poly([[cx - 40, hatTop - 2], [cx, hatTop - 14], [cx + 40, hatTop - 2], [cx, hatTop + 8]], '#222'); rrect(cx - 22, hatTop + 4, 44, 12, 4, '#222'); g.strokeStyle = '#ffd43b'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, hatTop - 3); g.lineTo(cx + 36, hatTop + 8); g.stroke(); ball(cx + 36, hatTop + 12, 3, 5, '#ffd43b', { line: false }); }
    else if (hat === 'helm') { g.fillStyle = '#e0a100'; g.beginPath(); g.ellipse(cx, hy0 - 4, rx + 4, ry + 2, 0, Math.PI, Math.PI * 2); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.15; g.stroke(); rrect(cx - 4, hatTop - 12, 8, 18, 2, '#e63946'); rrect(cx - rx - 6, hy0 - 6, rx * 2 + 12, 6, 2, '#c98f00'); }
    else if (hat === 'cap') { g.fillStyle = AC; g.beginPath(); g.ellipse(cx, hy0 - 6, rx + 3, ry, 0, Math.PI, Math.PI * 2); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.15; g.stroke(); if (!back) ball(cx, hatTop + 22, 34, 6, dark(AC, .1)); }
    else if (hat === 'crown' && PT.crown) putW(skinned('hat_crown', '#ffffff'), 100, 44, 60, 'b');
    else if (hat === 'crown') { poly([[cx - 28, hatTop + 8], [cx - 28, hatTop - 16], [cx - 14, hatTop - 2], [cx, hatTop - 22], [cx + 14, hatTop - 2], [cx + 28, hatTop - 16], [cx + 28, hatTop + 8]], '#ffd43b'); [-1, 0, 1].forEach(i => ball(cx + i * 14, hatTop - (i ? 14 : 20) * (i ? 1 : 1) + 24, 3, 3, i ? '#e63946' : '#4cc3ff', { line: false })); }
    else if (hat === 'party') { poly([[cx - 22, hatTop + 8], [cx + 2, hatTop - 52], [cx + 24, hatTop + 8]], AC); ball(cx + 2, hatTop - 54, 6, 6, '#ffd43b', { line: false }); g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 14, hatTop - 6); g.lineTo(cx + 10, hatTop - 22); g.stroke(); }
    else if (hat === 'straw') { ball(cx, hatTop + 6, 54, 10, '#e8c872'); g.fillStyle = '#f0d890'; g.beginPath(); g.ellipse(cx, hatTop + 6, 30, 26, 0, Math.PI, Math.PI * 2); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.15; g.stroke(); rrect(cx - 30, hatTop - 4, 60, 8, 2, '#e63946', { line: false }); }
    else if (O === 'robe' && noHat && !usePA) { poly([[cx - 40, hatTop + 8], [cx, hatTop - 62], [cx + 40, hatTop + 8]], '#4b2e83'); rrect(cx - 56, hatTop + 4, 112, 8, 4, '#4b2e83'); ball(cx + 2, hatTop - 54, 5, 5, '#ffd43b', { line: false }); }
    else if (O === 'pirate' && noHat && !usePA) { rrect(cx - 50, hatTop + 2, 100, 10, 4, '#1a1a1a'); g.fillStyle = '#1a1a1a'; g.beginPath(); g.ellipse(cx, hatTop + 2, 32, 26, 0, Math.PI, Math.PI * 2); g.fill(); if (!back) { ball(cx, hatTop - 8, 6, 6, '#ffffff', { line: false }); } }
    else if (O === 'sport' && noHat && !usePA) rrect(cx - rx - 3, hy0 - ry * .45, rx * 2 + 6, 9, 3, tun);
    return finish(cv, !!(PT.head || PT.outfit));
  }
  K.hero2D = draw;
  K.heroSnap3D = K.heroSnap; K.mkHero3D = K.mkHero;
  K.heroSnap = (prof, cb, size, wear) => {
    if (mode() === '3d') return K.heroSnap3D(prof, cb, size, wear);
    const go = () => { let url = null; try { url = draw(prof, wear, size || 256, 'front').toDataURL('image/png'); } catch (e) {} cb(url); };
    if (mode() === 'parts') K.heroPartsReady(go); else go();
  };
  /* 3D 遊戲裡的角色：一張永遠面向鏡頭的圖（背面圖，因為鏡頭在角色後面）。比建立整個 3D 模型省很多記憶體 */
  K.mkHero = (prof, wear) => {
    if (mode() === '3d' || !window.THREE) return K.mkHero3D(prof, wear);
    const T = window.THREE, tex = new T.CanvasTexture(draw(prof, wear, 256, 'back'));
    if (mode() === 'parts') K.heroPartsReady(() => { tex.image = draw(prof, wear, 256, 'back'); tex.needsUpdate = true; });
    const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true })); sp.scale.set(3.3, 3.3, 1); sp.position.y = 1.55;
    const g = new T.Group(); g.add(sp);
    const onAv = () => { if (g.parent) { g.__att = true; tex.image = draw(prof, wear, 256, 'back'); tex.needsUpdate = true; } else if (g.__att) window.removeEventListener('avatar-changed', onAv); };
    if (!prof && !wear) window.addEventListener('avatar-changed', onAv);   // 沒指定造型＝用目前的角色：換裝後跟著更新
    g.u = { aL: new T.Object3D(), aR: new T.Object3D(), lL: new T.Object3D(), lR: new T.Object3D(), cape: new T.Object3D() };
    g.anim = (t, run) => { const w = Math.sin(t * 14), s = Math.abs(w) * run; sp.position.y = 1.55 + s * .42; sp.scale.set(3.3 * (1 - s * .05 + (w > 0 ? .03 : 0) * run), 3.3 * (1 + s * .06), 1); sp.material.rotation = w * .09 * run; };
    return g;
  };
})();
