// =============================================================
// 輸入法卡帶：畫面切換、選單、結算、開啟原本的打字遊戲
// 測試網址：index.html?m=parkour&l=en&c=words&b=show
//   m＝parkour/tower/cards/shop/survival　l＝en/zh　c＝教材代號　k＝鍵位(home/top/bottom/all)　b＝show/onerror/hide
//   index.html?road=en　直接開檢定之路　index.html?exam=zh　直接開輸入法檢定
// =============================================================
(function () {
  const C = window.TYPING_CONFIG, TK = window.TK;
  const { $, esc } = TK;
  const NEW_MODES = ['parkour', 'tower', 'cards', 'shop', 'survival'];

  TK.go = function (id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id));
    if (id !== 's-play' && TK.current && TK.current.running) TK.current.stop();
    if (id !== 's-classic') { $('#clFrame').src = 'about:blank'; }
    TK.crumb(); window.scrollTo(0, 0);
  };
  TK.crumb = function () {
    const m = TK.sel.mode ? TK.MODES[TK.sel.mode] : null;
    $('#crumb').textContent = m ? `${m.icon} ${m.name}　·　${TK.matName()}` : '';
    $('#coins').textContent = '🪙 ' + TK.store.get('coins', 0);
  };

  // ---------------- 小提醒（盲打、中文輸入法）----------------
  const TIP_BLIND = `<b>⌨️ 盲打小提醒</b><ul>
    <li>手指放在 <b>A S D F</b>（左手）和 <b>J K L ;</b>（右手），<b>F、J 鍵上有小凸點</b>，不用看就摸得到。</li>
    <li>眼睛看螢幕、不看鍵盤；一開始慢一點沒關係，<b>先求正確再求快</b>。</li>
    <li>提示鍵盤在遊戲畫面<b>下方</b>，不會擋住字：<b>👀 新手</b>一直顯示 → <b>🙈 進階</b>平常淡淡的，打錯才變清楚 → <b>🕶️ 高手</b>關閉。玩的時候按右上角「提示鍵盤」可以隨時切換。</li></ul>`;
  const TIP_ZH = `<b>🀄 中文輸入法小提醒</b><ul>
    <li>先把電腦切換成<b>中文輸入法</b>（Windows：按 Shift 或 Ctrl＋空白鍵切換）。</li>
    <li>拼音打完要<b>選好字</b>（按空白鍵或數字鍵）才會判斷對錯，組字中不算錯。</li>
    <li>中文速度用「<b>每分鐘幾個字</b>」計算，檢定目標是 30 字/分。新手等級會顯示下一個字的拼音和要按的鍵。</li></ul>`;
  const TIP_EN = `<b>🔤 英文小提醒</b><ul><li>打第一個字母就會「鎖定」那個目標，要打完才換下一個；打錯想換目標按 <b>Backspace</b>。</li>
    <li>英文速度用 WPM（每 5 個字元算 1 個字）計算，檢定目標是 30 WPM。</li><li>電腦如果停在中文輸入法，畫面會提醒你切回英文。</li></ul>`;

  // ---------------- ① 選玩法 ----------------
  // 玩法選單：只放名稱，說明改用遊戲畫面截圖（previews/玩法代號.jpg）
  const pvCard = (cls, onclick, id, icon, name) =>
    `<button class="card pvcard ${cls}" onclick="${onclick}" title="${esc(name)}"><img class="pv" src="previews/${id}.jpg" alt="" loading="lazy" onerror="this.style.display='none'"><b>${icon} ${esc(name)}</b></button>`;
  function renderHome() {
    $('#newGrid').innerHTML = NEW_MODES.map(id => { const m = TK.MODES[id]; return pvCard('new', `TK.pickMode('${id}')`, id, m.icon, m.name); }).join('')
      + pvCard('new', "location.href='pearl-train.html'", 'pearl', '🚂', '彩珠列車');
    $('#classicGrid').innerHTML = C.classics.map(c => pvCard('classic', `TK.openClassic('${c.id}')`, c.id, c.icon, c.name)).join('');
    $('#examGrid').innerHTML = pvCard('exam', 'TK.openRoad()', 'road', '🏁', '檢定之路') + pvCard('exam', 'TK.openExam()', 'exam', '📝', '輸入法檢定');
    $('#tipsHome').innerHTML = TIP_BLIND + TIP_ZH;
  }
  TK.pickMode = function (id) {
    TK.sel.mode = id;
    if (id === 'shop') TK.sel.mat = 'menu';
    renderMat(); TK.go('s-mat');
  };

  // ---------------- ② 選教材 ----------------
  function renderMat() {
    const s = TK.sel, m = TK.MODES[s.mode];
    if (!TK.MATERIALS[s.lang].some(x => x.id === s.mat)) s.mat = TK.MATERIALS[s.lang][1].id;
    $('#matTitle').textContent = `② ${m.icon} ${m.name}：選教材`;
    $('#langSeg').innerHTML = ['en', 'zh'].map(l => `<button class="seg ${s.lang === l ? 'on' : ''}" onclick="TK.setSel('lang','${l}')">${l === 'en' ? '🔤 英文打字' : '🀄 中文輸入法'}</button>`).join('');
    $('#matGrid').innerHTML = TK.MATERIALS[s.lang].map(x =>
      `<button class="card ${s.mat === x.id ? 'sel' : ''}" onclick="TK.setSel('mat','${x.id}')"><div class="em">${x.icon}</div><b>${x.name}</b><small>${esc(x.desc)}</small></button>`).join('');
    $('#keysetRow').innerHTML = s.lang === 'en' && s.mat === 'keys'
      ? '<b>練哪幾排：</b>' + Object.entries(TK.KEYSETS).map(([k, v]) => `<button class="seg ${s.keyset === k ? 'on' : ''}" onclick="TK.setSel('keyset','${k}')" title="${v.hint}">${v.name}</button>`).join('')
      : s.mat === 'articles'
      ? `<span id="artRow"><b>📄 哪一篇：</b><select onchange="TK.setArticle(this.value)"><option value="random">🎲 隨機抽一篇</option>` +
        TK.bankList(s.lang).map(x => `<option value="${x.id}" ${s.article[s.lang] === x.id ? 'selected' : ''}>${esc(TK.articleTitle(s.lang, x.id))}</option>`).join('') +
        `</select>　從第一段第一個字開始，玩 ${C.exam.articleSeconds / 60} 分鐘</span>` : '';
    const BL = { show: '👀 新手：顯示鍵盤＋手指', onerror: '🙈 進階：打錯才提示', hide: '🕶️ 高手：完全盲打' };
    $('#blindSeg').innerHTML = Object.entries(BL).map(([k, v]) => `<button class="seg ${s.blind === k ? 'on' : ''}" onclick="TK.setSel('blind','${k}')">${v}</button>`).join('');
    $('#tipsMat').innerHTML = (s.lang === 'zh' ? TIP_ZH : TIP_EN) + TIP_BLIND +
      (s.mode === 'survival' ? '<b>👥 全班生存</b>：這一版是你和 9 位電腦同學比，太慢、打錯 4 次或該回合最慢的人出局。連線全班一起玩，要等接上學校伺服器。' : '');
    TK.crumb();
  }
  TK.setArticle = v => { TK.sel.article[TK.sel.lang] = v; };
  TK.setSel = function (k, v) {
    TK.sel[k] = v;
    if (k === 'lang') { TK.sel.mat = TK.sel.mode === 'shop' ? 'menu' : TK.MATERIALS[v][1].id; }
    if (k === 'lang' || k === 'mat') TK.sel.blind = C.blindDefault[TK.matKind(TK.sel.mat)] || 'onerror';
    renderMat();
  };

  // ---------------- 開始一局 ----------------
  TK.countdown = function (cb) {
    const cd = $('#cd'); let n = 3; cd.textContent = n; cd.classList.add('on');
    const iv = setInterval(() => { n--; if (n > 0) cd.textContent = n; else { clearInterval(iv); cd.classList.remove('on'); cb(); } }, 600);
  };
  TK.startSelected = function () {
    let m = TK.MODES[TK.sel.mode];
    // 文章段落：有計時的玩法改成 10 分鐘（和檢定一樣長）
    if (TK.sel.mat === 'articles' && m.seconds) m = Object.assign({}, m, { seconds: C.exam.articleSeconds });
    TK.examCtx = null;
    TK.go('s-play');
    $('#playTitle').textContent = `${m.icon} ${m.name}　·　${TK.matName()}`;
    const G = new TK.Game(m, {});
    TK.countdown(() => G.start());
  };
  TK.quitPlay = function () {
    if (TK.current) TK.current.stop();
    if (TK.examCtx) TK.openRoad(); else TK.go('s-mat');
  };

  // ---------------- 結算 ----------------
  function starsFor(win, acc) {
    if (!win) return 0;
    return acc >= C.stars.three ? 3 : acc >= C.stars.two ? 2 : 1;
  }
  function goalLine(speed, unit) {
    const g = C.goalSpeed;
    return `<div class="goalrow">${speed >= g ? `🎉 速度 <b>${speed.toFixed(1)} ${unit}</b>，已經達到檢定標準 ${g} ${unit}！` : `離檢定標準 ${g} ${unit} 還差 <b>${(g - speed).toFixed(1)}</b> ${unit}`}</div>
      <div class="bar big"><i style="width:${Math.min(100, speed / g * 100)}%"></i><span>${speed.toFixed(1)} / ${g} ${unit}</span></div>`;
  }
  TK.showResult = function (G, win, info) {
    const unit = TK.unit(G.lang), speed = TK.speedOf(G.ok, G.t, G.lang);
    const acc = G.ok + G.bad ? G.ok / (G.ok + G.bad) * 100 : 0;
    let head, stars = starsFor(win, acc), extra = '', btns;
    const coins = Math.floor(G.score * C.coinsPerScore);
    TK.store.set('coins', TK.store.get('coins', 0) + coins);
    if (G.opts.exam) {
      const ex = G.opts.exam, rec = TK.Road.record(ex.lang, ex.i, speed, acc, true);
      head = rec.pass ? '✅ 過關！' : '再練一次就過了！';
      stars = rec.pass ? starsFor(true, acc) : 0;
      extra = `<p>這一關要 <b>${rec.cfg.pass} ${unit}</b>＋正確率 <b>${rec.cfg.acc}%</b>　→　你是 ${speed.toFixed(1)} ${unit}、${acc.toFixed(1)}%</p>`;
      btns = `<button class="big-btn" onclick="TK.Road.start(${ex.i})">🔁 再挑戰</button> ${rec.pass && ex.i < 3 ? `<button class="big-btn" onclick="TK.Road.start(${ex.i + 1})">➜ 下一關</button>` : ''} <button class="big-btn alt" onclick="TK.openRoad()">🏁 回檢定之路</button>`;
    } else {
      head = win ? '🎉 過關！' : '💪 再試一次！';
      btns = `<button class="big-btn" onclick="TK.startSelected()">🔁 再玩一次</button> <button class="big-btn alt" onclick="TK.go('s-mat')">📚 換教材</button> <button class="big-btn alt" onclick="TK.go('s-home')">🎮 換玩法</button>`;
    }
    const log = G.errLog.length ? G.errLog.slice(0, 30).map(e => e.at < 0
      ? `<div>打了 <code>${esc(e.got === ' ' ? '空白' : e.got)}</code>，但畫面上沒有這個字開頭的目標</div>`
      : `<div>${esc(e.want)}：第 ${e.at + 1} 個字應該是 <b>${esc(e.want[e.at] === ' ' ? '空白' : [...e.want][e.at])}</b>，你打了 <code>${esc(e.got === ' ' ? '空白' : e.got)}</code></div>`).join('') : '<div>沒有打錯，太厲害了！</div>';
    $('#resBox').innerHTML = `<div class="big">${head}</div><div>${esc(info.reason || '')}</div>
      <div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <div class="stats"><div class="stat">速度<b>${speed.toFixed(1)}</b>${unit}</div><div class="stat">正確率<b>${acc.toFixed(1)}%</b></div>
      <div class="stat">打對<b>${G.ok}</b>${G.lang === 'en' ? '個字元' : '個字'}</div><div class="stat">打錯<b>${G.bad}</b>次</div>
      <div class="stat">分數<b>${Math.round(G.score)}</b>🪙 +${coins}</div></div>
      ${goalLine(speed, unit)}${extra}<h3>📒 錯字紀錄</h3><div class="errlog">${log}</div><div class="row" style="justify-content:center;margin-top:14px">${btns}</div>`;
    TK.go('s-result');
  };
  TK.showExamResult = function (A, r, rec, secs) {
    const unit = TK.unit(A.lang), ok = rec ? rec.pass : (!r.disq && r.speed >= C.goalSpeed);
    const head = r.disq ? '⚠️ 錯誤率 10% 以上，這次不予計算' : rec ? (rec.pass ? '🏆 文章看打過關！' : '再練一次就過了！') : (ok ? '🎉 達到檢定標準！' : '💪 再練一次！');
    const again = rec ? `<button class="big-btn" onclick="TK.Road.start(3)">🔁 再考一次</button><button class="big-btn alt" onclick="TK.openRoad()">🏁 回檢定之路</button>`
      : `<button class="big-btn" onclick="TK.Road.openExam({lang:'${A.lang}',road:false,seconds:${A.seconds},want:'${A.id}'})">🔁 同一篇再考</button><button class="big-btn alt" onclick="TK.openExam('${A.lang}')">📝 回輸入法檢定</button>`;
    $('#resBox').innerHTML = `<div class="big">${head}</div>
      <div>${esc(TK.articleTitle(A.lang, A.id))}　用時 ${Math.floor(secs / 60)} 分 ${Math.round(secs % 60)} 秒</div>
      <div class="stars">${ok ? '⭐⭐⭐' : '☆☆☆'}</div>
      <div class="stats"><div class="stat">速度<b>${r.speed.toFixed(2)}</b>${unit}</div><div class="stat">等級<b style="font-size:1.1rem">${esc(r.level)}</b></div>
      <div class="stat">錯誤率<b>${r.errRate.toFixed(2)}%</b></div><div class="stat">正確率<b>${r.acc.toFixed(2)}%</b></div></div>
      ${goalLine(r.disq ? 0 : r.speed, unit)}
      <p style="color:var(--soft)">${r.lines.map(esc).join('<br>')}<br>（和學校${A.lang === 'en' ? '英文看打（TQC）' : '中文看打（中文輸入技能認證）'}同一套計分規則；正式檢定請用正式看打網頁）</p>
      <h3>📒 錯在哪幾行</h3><div class="errlog">${r.marks.length ? r.marks.map(esc).join('<br>') : '全部正確！'}</div>
      <div class="row" style="justify-content:center;margin-top:14px">${again}</div>`;
    TK.go('s-result');
  };

  // ---------------- 檢定之路 ----------------
  TK.openRoad = function () {
    TK.sel.mode = null; TK.go('s-road'); TK.Road.render();
    $('#tipsRoad').innerHTML = TIP_BLIND + (TK.sel.lang === 'zh' ? TIP_ZH : TIP_EN);
  };
  document.addEventListener('click', e => {
    const l = e.target.closest('#roadLang .seg'); if (l) { TK.sel.lang = l.dataset.l; TK.openRoad(); }
    const n = e.target.closest('.rnode'); if (n && !n.disabled) TK.Road.start(+n.dataset.i);
  });

  // ---------------- 原本的打字遊戲 ----------------
  let localBase = null;
  async function findBase() {
    if (localBase !== null) return localBase;
    try { const r = await fetch('../God/index-simple.html', { method: 'HEAD' }); localBase = r.ok ? '../' : ''; } catch (e) { localBase = ''; }
    return localBase;
  }
  TK.openClassic = async function (id) {
    const c = C.classics.find(x => x.id === id);
    const base = await findBase();
    $('#clName').textContent = `${c.icon} ${c.name}`;
    $('#clTip').innerHTML = '💡 手指放 ASDF／JKL;，F、J 有小凸點；眼睛看螢幕。中文：先切換中文輸入法，選好字才算。';
    TK.go('s-classic');
    if (base) {
      $('#clFrame').style.display = ''; $('#clOut').style.display = 'none';
      $('#clFrame').src = base + encodeURI(c.path);
      setTimeout(() => { try { $('#clFrame').focus(); } catch (e) { } }, 300);
    } else {
      const url = C.onlineBase + encodeURI(c.path);
      $('#clFrame').style.display = 'none'; $('#clOut').style.display = '';
      $('#clOut').innerHTML = `<p>這一款是學校網站上原本的遊戲，題庫、存檔、排行榜都照原本的方式。</p>
        <p><a class="big-btn" style="text-decoration:none;display:inline-block" href="${url}" target="_blank" rel="noopener">▶ 開啟 ${esc(c.name)}（新分頁）</a></p>
        <p style="color:var(--soft)">卡帶放進 elearning 網站的 typing-cartridge 資料夾後，會直接在這個畫面裡開。</p>`;
    }
  };
  TK.closeClassic = function () { TK.go('s-home'); };

  // ---------------- 啟動 ----------------
  TK.Input.init();
  renderHome(); TK.crumb();
  const q = new URLSearchParams(location.search);
  if (q.get('l')) TK.sel.lang = q.get('l') === 'zh' ? 'zh' : 'en';
  if (q.get('exam')) TK.openExam(q.get('exam') === 'zh' ? 'zh' : 'en');
  else if (q.get('road')) { TK.sel.lang = q.get('road') === 'zh' ? 'zh' : 'en'; TK.openRoad(); }
  else if (q.get('m') && TK.MODES[q.get('m')]) {
    TK.pickMode(q.get('m'));
    if (q.get('c')) TK.setSel('mat', q.get('c'));
    if (q.get('k')) TK.setSel('keyset', q.get('k'));
    if (q.get('b')) TK.setSel('blind', q.get('b'));
    if (q.get('go')) TK.startSelected();
  }
})();
