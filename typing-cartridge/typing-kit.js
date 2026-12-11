// =============================================================
// 輸入法卡帶 共用工具 TK
//   ‧ 教材：依「語言＋教材」出短題（一個字/詞）或長題（一整句/一行）
//   ‧ 輸入：英文逐鍵判斷；中文等輸入法「選完字」(compositionend) 才判斷
//   ‧ 鎖定：打第一個字就鎖定那個目標，打完才換下一個（Backspace 取消鎖定）
//   ‧ 盲打提示：螢幕鍵盤＋手指位置（新手）／打錯才閃（進階）／隱藏（高手）
//   ‧ 計速：英文 WPM＝打對字元 ÷ 5 ÷ 分鐘；中文＝打對字數 ÷ 分鐘
// =============================================================
(function () {
  const C = window.TYPING_CONFIG, D = window.TYPING_DATA;
  const TK = window.TK = {};
  const $ = (s, r) => (r || document).querySelector(s);
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  TK.$ = $; TK.rand = rand; TK.pick = pick;
  TK.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------------- 目前選擇 ----------------
  TK.sel = { lang: 'en', mat: 'words', keyset: 'home', blind: 'onerror', mode: null };

  TK.MATERIALS = {
    en: [
      { id: 'keys',      icon: '⌨️', name: '鍵位練習', desc: '只出這幾排按鍵組成的字，先把手指位置練熟' },
      { id: 'words',     icon: '📝', name: '單字',     desc: '看打文章裡的常用英文單字' },
      { id: 'sentences', icon: '💬', name: '句子',     desc: '整句含大寫、標點，練 Shift 與標點' },
      { id: 'articles',  icon: '📄', name: '文章段落', desc: '英文看打題庫的文章，照順序一段段打' },
      { id: 'menu',      icon: '🍜', name: '餐廳菜單', desc: '情境單字：pizza、noodles、juice…' }
    ],
    zh: [
      { id: 'chars',     icon: '🔤', name: '常用字',   desc: '中文看打文章裡最常出現的 450 個字' },
      { id: 'words',     icon: '📝', name: '詞語成語', desc: '生活詞語、學校用語、四字成語' },
      { id: 'clauses',   icon: '💬', name: '短句',     desc: '從看打文章切出來的 5～12 字短句' },
      { id: 'articles',  icon: '📄', name: '文章段落', desc: '中文看打題庫的文章，照順序一行行打' },
      { id: 'menu',      icon: '🍜', name: '菜名',     desc: '情境詞：牛肉麵、珍珠奶茶、打拋豬…' }
    ]
  };
  TK.KEYSETS = {
    home:   { name: '中排基準鍵', chars: 'asdfghjkl', hint: 'A S D F G ／ H J K L' },
    top:    { name: '＋上排',     chars: 'asdfghjklqwertyuiop', hint: '再加 Q W E R T Y U I O P' },
    bottom: { name: '＋下排',     chars: 'asdfghjklzxcvbnm', hint: '中排加 Z X C V B N M' },
    all:    { name: '全部字母',   chars: 'abcdefghijklmnopqrstuvwxyz', hint: '26 個字母混合' }
  };
  // 教材 → 盲打預設等級的分類
  TK.matKind = id => ({ chars: 'keys', clauses: 'sentences' }[id] || id);
  TK.matName = () => {
    const m = TK.MATERIALS[TK.sel.lang].find(x => x.id === TK.sel.mat);
    let n = (TK.sel.lang === 'en' ? '英文・' : '中文・') + (m ? m.name : '');
    if (TK.sel.lang === 'en' && TK.sel.mat === 'keys') n += '（' + TK.KEYSETS[TK.sel.keyset].name + '）';
    return n;
  };

  // ---------------- 教材來源 ----------------
  const fitCache = {};
  function fitWords(chars) {
    if (fitCache[chars]) return fitCache[chars];
    const list = D.enWords.filter(w => w.length <= 7 && [...w].every(c => chars.includes(c)));
    return (fitCache[chars] = list);
  }
  function seq(chars, min, max) { let s = ''; const n = Math.round(rand(min, max)); for (let i = 0; i < n; i++) s += pick(chars); return s; }
  const isHan = c => /\p{Script=Han}/u.test(c);

  // 依序讀文章（每次開一局換一篇）
  function articleReader(list) {
    const art = pick(list); let li = 0, wi = 0; let words = [];
    const lineAt = () => art.lines[li % art.lines.length];
    return {
      title: art.title,
      line() { const l = lineAt(); li++; wi = 0; words = []; return l; },
      chunk(lang) {
        if (!words.length || wi >= words.length) {
          const l = lineAt(); li++; wi = 0;
          words = lang === 'en' ? l.split(/\s+/).filter(Boolean)
            : (l.match(/\p{Script=Han}+/gu) || []).flatMap(run => { const a = [...run], out = []; for (let i = 0; i < a.length;) { const n = Math.min(a.length - i, 2 + Math.floor(Math.random() * 3)); out.push(a.slice(i, i + n).join('')); i += n; } return out; });
          if (!words.length) return this.chunk(lang);
        }
        return words[wi++];
      }
    };
  }

  TK.makeSource = function (o) {
    const { lang, mat, keyset } = Object.assign({}, TK.sel, o || {});
    let short, long, reader = null;
    if (lang === 'en') {
      if (mat === 'keys') {
        const cs = TK.KEYSETS[keyset].chars, real = fitWords(cs);
        short = () => (real.length >= 8 && Math.random() < 0.6) ? pick(real) : seq(cs, 2, 5);
        long = () => Array.from({ length: 5 }, short).join(' ');
      } else if (mat === 'words') {
        short = () => { let w; do { w = pick(D.enWords); } while (w.length > 8); return w; };
        long = () => Array.from({ length: 5 }, short).join(' ');
      } else if (mat === 'sentences') {
        long = () => pick(D.enSentences);
        short = () => { const toks = pick(D.enSentences).split(' ').filter(t => /^[A-Za-z']{2,9}$/.test(t)); return toks.length ? pick(toks) : pick(D.enWords); };
      } else if (mat === 'articles') {
        reader = articleReader(D.enArticles); long = () => reader.line(); short = () => reader.chunk('en');
      } else { // menu
        short = () => pick(D.menuEn); long = () => Array.from({ length: 3 }, short).join(' ');
      }
    } else {
      if (mat === 'chars') {
        short = () => pick(D.zhChars); long = () => Array.from({ length: 8 }, short).join('');
      } else if (mat === 'words') {
        short = () => pick(D.zhWords); long = () => Array.from({ length: 3 }, short).join('');
      } else if (mat === 'clauses') {
        long = () => pick(D.zhClauses);
        short = () => { const a = [...pick(D.zhClauses)]; const n = 2 + Math.floor(Math.random() * 3); const s = Math.floor(Math.random() * Math.max(1, a.length - n)); return a.slice(s, s + n).join(''); };
      } else if (mat === 'articles') {
        reader = articleReader(D.zhArticles); long = () => reader.line(); short = () => reader.chunk('zh');
      } else {
        short = () => pick(D.menuZh); long = () => Array.from({ length: 2 }, short).join('、');
      }
    }
    // avoid：畫面上已經有的開頭字，盡量不要重複（打第一個字才知道要鎖哪一個）
    const shortAvoid = avoid => { let s = short(); for (let i = 0; i < 12 && avoid && avoid.has([...s][0]); i++) s = short(); return s; };
    return { short: shortAvoid, long, title: reader ? reader.title : '' };
  };

  // 速度：英文 WPM（5 個字元算 1 字）、中文每分鐘字數
  TK.speedOf = (okChars, secs, lang) => {
    const min = Math.max(secs, 1) / 60;
    return (lang || TK.sel.lang) === 'en' ? okChars / 5 / min : okChars / min;
  };
  TK.unit = lang => ((lang || TK.sel.lang) === 'en' ? 'WPM' : '字/分');

  // ---------------- 勇者幣、紀錄 ----------------
  TK.store = {
    get(k, d) { try { const v = localStorage.getItem('typingCart_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('typingCart_' + k, JSON.stringify(v)); } catch (e) { } }
  };

  // ---------------- 螢幕鍵盤與手指 ----------------
  const ROWS = [
    ['`1234567890-=', 0], ['qwertyuiop[]\\', 1], ["asdfghjkl;'", 2], ['zxcvbnm,./', 3]
  ];
  const FINGER = {};
  const assign = (keys, f) => [...keys].forEach(k => FINGER[k] = f);
  assign('`1qaz', 'L5'); assign('2wsx', 'L4'); assign('3edc', 'L3'); assign('45rtfgvb', 'L2');
  assign('67yuhjnm', 'R2'); assign('8ik,', 'R3'); assign('9ol.', 'R4'); assign("0-=p[]\\;'/", 'R5'); FINGER[' '] = 'T';
  const FINGER_NAME = { L5: '左手小指', L4: '左手無名指', L3: '左手中指', L2: '左手食指', R2: '右手食指', R3: '右手中指', R4: '右手無名指', R5: '右手小指', T: '大拇指' };
  const SHIFTED = { '~': '`', '!': '1', '@': '2', '#': '3', '$': '4', '%': '5', '^': '6', '&': '7', '*': '8', '(': '9', ')': '0', '_': '-', '+': '=', '{': '[', '}': ']', '|': '\\', ':': ';', '"': "'", '<': ',', '>': '.', '?': '/' };
  TK.keyFor = ch => {
    if (ch === ' ') return { key: ' ', shift: false };
    if (/[A-Z]/.test(ch)) return { key: ch.toLowerCase(), shift: true };
    if (SHIFTED[ch]) return { key: SHIFTED[ch], shift: true };
    if (FINGER[ch]) return { key: ch, shift: false };
    return null;
  };
  TK.buildKeyboard = function (host) {
    let h = '<div class="kb">';
    ROWS.forEach(([keys, r]) => {
      h += `<div class="kr r${r}">`;
      if (r === 3) h += '<span class="k wide f-L5" data-k="shiftL">Shift</span>';
      [...keys].forEach(k => { h += `<span class="k f-${FINGER[k]}${k === 'f' || k === 'j' ? ' bump' : ''}" data-k="${TK.esc(k)}">${TK.esc(k.toUpperCase())}</span>`; });
      if (r === 3) h += '<span class="k wide f-R5" data-k="shiftR">Shift</span>';
      h += '</div>';
    });
    h += '<div class="kr"><span class="k space f-T" data-k=" ">空白鍵</span></div></div>';
    h += '<div class="hands"><span class="f-L5">小</span><span class="f-L4">無</span><span class="f-L3">中</span><span class="f-L2">食</span><span class="gap">✋ 左手｜右手 🤚</span><span class="f-R2">食</span><span class="f-R3">中</span><span class="f-R4">無</span><span class="f-R5">小</span></div>';
    host.innerHTML = h;
  };
  TK.highlightKey = function (host, ch) {
    host.querySelectorAll('.k.on').forEach(e => e.classList.remove('on'));
    const kf = ch == null ? null : TK.keyFor(ch);
    if (!kf) return '';
    const el = host.querySelector(`.k[data-k="${CSS.escape(kf.key)}"]`);
    if (el) el.classList.add('on');
    const f = FINGER[kf.key];
    let txt = FINGER_NAME[f] || '';
    if (kf.shift) {
      const sh = f && f[0] === 'L' ? 'shiftR' : 'shiftL';
      const se = host.querySelector(`.k[data-k="${sh}"]`); if (se) se.classList.add('on');
      txt += '＋' + (sh === 'shiftR' ? '右手小指按 Shift' : '左手小指按 Shift');
    }
    return txt;
  };
  // 多音字：換成課文裡最常見的讀音（例如「乾淨」的乾）
  const PY_FIX = { '乾': 'gān', '長': 'cháng' };
  TK.pinyinOf = ch => PY_FIX[ch] || (D.pinyin && D.pinyin[ch]) || '';
  TK.plainPinyin = p => p.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ü/g, 'v');

  // =============================================================
  // 遊戲引擎：建立一局、目標管理、輸入、計分、結算
  // =============================================================
  TK.Game = function (mode, opts) {
    opts = opts || {};
    const lang = opts.lang || TK.sel.lang;
    const G = this;
    G.mode = mode; G.lang = lang; G.opts = opts;
    G.arena = $('#arena'); G.arena.innerHTML = ''; G.arena.className = 'arena m-' + mode.id;
    G.W = () => G.arena.clientWidth || 900; G.H = () => G.arena.clientHeight || 460;
    G.src = opts.source || TK.makeSource();
    G.t = 0; G.score = 0; G.hearts = mode.hearts || 0; G.maxHearts = G.hearts;
    G.ok = 0; G.bad = 0; G.done = 0; G.errLog = []; G.targets = []; G.locked = null;
    G.running = false; G.over = false; G.blind = opts.blind || TK.sel.blind;
    G.timeLimit = mode.seconds || 0;

    // ---- HUD ----
    G.hud = $('#hud');
    G.setHud = function () {
      const spd = TK.speedOf(G.ok, G.t, lang);
      const acc = G.ok + G.bad ? Math.round(G.ok / (G.ok + G.bad) * 100) : 100;
      let left = '';
      if (G.maxHearts) left += '<span class="hearts">' + '❤️'.repeat(Math.max(0, G.hearts)) + '🤍'.repeat(Math.max(0, G.maxHearts - G.hearts)) + '</span>';
      if (mode.hudExtra) left += mode.hudExtra(G);
      const tm = G.timeLimit ? Math.max(0, Math.ceil(G.timeLimit - G.t)) : Math.floor(G.t);
      G.hud.innerHTML = `<div class="hl">${left}</div><div class="hr"><span>⏱ ${tm}s</span><span>⭐ ${Math.round(G.score)}</span>` +
        `<span class="spd ${spd >= C.goalSpeed ? 'good' : ''}">🚀 ${spd.toFixed(1)} ${TK.unit(lang)}</span><span>🎯 ${acc}%</span>` +
        `<span class="bl">${{ show: '👀 新手', onerror: '🙈 進階', hide: '🕶️ 高手' }[G.blind]}</span></div>`;
    };

    // ---- 目標 ----
    G.firstChars = () => new Set(G.targets.filter(t => t.alive && t.pos === 0).map(t => t.chars[0]));
    G.addTarget = function (text, data) {
      const t = Object.assign({ text, chars: Array.from(text), pos: 0, alive: true, x: 0, y: 0, prio: 0, targetable: true }, data || {});
      const el = document.createElement('div');
      el.className = 'tg ' + (t.free ? 'free ' : '') + (t.cls || '');
      el.innerHTML = (t.sprite ? `<div class="sp">${t.sprite}</div>` : '') + '<div class="lb"></div>' + (t.extra || '');
      t.el = el; t.lb = el.querySelector('.lb');
      (t.parent || G.arena).appendChild(el);
      G.targets.push(t); G.drawLabel(t); G.place(t);
      return t;
    };
    G.drawLabel = function (t) {
      const a = t.chars;
      t.lb.innerHTML = '<span class="dn">' + TK.esc(a.slice(0, t.pos).join('')) + '</span>' +
        (t.pos < a.length ? '<span class="nx">' + TK.esc(a[t.pos] === ' ' ? '␣' : a[t.pos]) + '</span>' : '') +
        '<span class="rs">' + TK.esc(a.slice(t.pos + 1).join('')) + '</span>';
      t.el.classList.toggle('lock', G.locked === t);
    };
    G.place = t => { if (t.free) return; t.el.style.left = t.x + 'px'; t.el.style.top = t.y + 'px'; };
    G.remove = function (t, cls) {
      t.alive = false; if (G.locked === t) G.locked = null;
      G.targets = G.targets.filter(x => x !== t);
      if (cls) { t.el.classList.add(cls); setTimeout(() => t.el.remove(), 600); } else t.el.remove();
      G.updateHint();
    };

    // ---- 輸入判斷 ----
    G.feed = function (ch) {
      if (!G.running) return;
      if (mode.ignoreInput && mode.ignoreInput(G)) return;
      let t = G.locked && G.locked.alive ? G.locked : null;
      if (!t) {
        if (ch === ' ' && lang === 'en') return;           // 還沒鎖定目標時按空白不算錯
        const cand = G.targets.filter(x => x.alive && x.targetable && x.pos === 0 && x.chars[0] === ch).sort((a, b) => b.prio - a.prio);
        if (!cand.length) { G.miss(null, ch); return; }
        t = cand[0]; G.locked = t;
        G.targets.forEach(x => x.el.classList.toggle('lock', x === t));
      }
      if (t.chars[t.pos] === ch) {
        t.pos++; G.ok++;
        G.drawLabel(t);
        if (mode.onProgress) mode.onProgress(G, t);
        if (t.pos >= t.chars.length) {
          G.locked = null; G.done++; t.el.classList.remove('lock');
          mode.onComplete(G, t);
        }
      } else G.miss(t, ch);
      G.updateHint(); G.setHud();
    };
    G.miss = function (t, ch) {
      G.bad++;
      if (G.errLog.length < 60) G.errLog.push({ want: t ? t.text : '（沒有以這個字開頭的目標）', at: t ? t.pos : -1, got: ch });
      G.arena.classList.remove('shake'); void G.arena.offsetWidth; G.arena.classList.add('shake');
      if (t) { t.el.classList.remove('err'); void t.el.offsetWidth; t.el.classList.add('err'); }
      if (G.blind === 'onerror') G.flashHint();
      if (mode.onError) mode.onError(G, t, ch);
      G.setHud();
    };
    G.unlock = function () {
      if (G.locked && !mode.keepLock) { G.locked.pos = 0; G.drawLabel(G.locked); G.locked.el.classList.remove('lock'); G.locked = null; G.updateHint(); }
    };

    // ---- 盲打提示（螢幕鍵盤＋手指／中文顯示拼音）----
    G.hint = $('#hint'); G.compose = '';
    G.hint.className = 'hint ' + (G.blind === 'show' ? 'on' : 'float');
    G.hint.innerHTML = '<div class="hinttxt"></div><div class="kbhost"></div>';
    TK.buildKeyboard(G.hint.querySelector('.kbhost'));
    G.nextChar = function () {
      const t = G.locked && G.locked.alive ? G.locked : (mode.suggest ? mode.suggest(G) : G.targets.filter(x => x.alive && x.targetable).sort((a, b) => b.prio - a.prio)[0]);
      return t ? t.chars[t.pos] : null;
    };
    G.updateHint = function () {
      const ch = G.nextChar(), host = G.hint.querySelector('.kbhost'), tx = G.hint.querySelector('.hinttxt');
      if (lang === 'en') {
        const f = TK.highlightKey(host, ch);
        tx.innerHTML = ch == null ? '' : `下一個鍵：<b>${TK.esc(ch === ' ' ? '空白鍵' : ch)}</b>　${f}`;
      } else {
        const py = ch ? TK.pinyinOf(ch) : '', plain = TK.plainPinyin(py);
        let k = null;
        if (plain) {
          const c = (G.compose || '').toLowerCase().replace(/[^a-z]/g, '');
          k = c.length < plain.length && plain.startsWith(c) ? plain[c.length] : (c.length >= plain.length ? ' ' : plain[0]);
        }
        const f = TK.highlightKey(host, k);
        tx.innerHTML = ch == null ? '' : `下一個字：<b class="zh">${TK.esc(ch)}</b>${py ? `　拼音 <b>${py}</b>　→ 按 <b>${k === ' ' ? '空白鍵選字' : TK.esc(k || '')}</b>（${f}）` : '（標點符號：用輸入法打出全形符號）'}`;
      }
    };
    let flashT = 0;
    G.flashHint = function () { G.hint.classList.add('on'); clearTimeout(flashT); flashT = setTimeout(() => { if (G.blind !== 'show') G.hint.classList.remove('on'); }, C.blindFlashMs); };

    // ---- 迴圈 ----
    let last = 0, raf = 0;
    const loop = now => {
      if (!G.running) return;
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      if (!document.hidden) {
        G.t += dt;
        mode.update(G, dt);
        G.targets.forEach(G.place);
        if (G.timeLimit && G.t >= G.timeLimit && !G.over) { mode.onTimeUp ? mode.onTimeUp(G) : G.end(true); }
        if (Math.floor(G.t * 4) !== Math.floor((G.t - dt) * 4)) G.setHud();
      }
      raf = requestAnimationFrame(loop);
    };
    G.toast = function (msg, cls) {
      const el = document.createElement('div'); el.className = 'toast ' + (cls || ''); el.innerHTML = msg;
      G.arena.appendChild(el); setTimeout(() => el.remove(), 1600);
    };
    G.floatText = function (x, y, msg, cls) {
      const el = document.createElement('div'); el.className = 'ft ' + (cls || ''); el.textContent = msg;
      el.style.left = x + 'px'; el.style.top = y + 'px'; G.arena.appendChild(el); setTimeout(() => el.remove(), 1000);
    };
    G.start = function () {
      mode.setup(G);
      G.running = true; G.setHud(); G.updateHint();
      TK.Input.attach(G); last = 0; raf = requestAnimationFrame(loop);
    };
    G.stop = function () { G.running = false; cancelAnimationFrame(raf); TK.Input.detach(); };
    G.end = function (win, info) {
      if (G.over) return; G.over = true; G.stop();
      setTimeout(() => TK.showResult(G, win, info || {}), 400);
    };
    TK.current = G;
  };

  // =============================================================
  // 輸入框：英文逐字；中文輸入法組字中不判斷，compositionend 才送出
  // =============================================================
  TK.Input = {
    el: null, G: null, composing: false,
    init() {
      const el = this.el = $('#tin');
      el.addEventListener('compositionstart', () => {
        this.composing = true;
        if (this.G && this.G.lang === 'en') this.warn('現在是<b>中文輸入法</b>，請切換成英文（Windows：按 Shift 或 Ctrl＋空白）');
      });
      el.addEventListener('compositionupdate', e => { if (this.G) { this.G.compose = e.data || ''; this.G.updateHint(); } });
      el.addEventListener('compositionend', () => { this.composing = false; if (this.G) this.G.compose = ''; this.flush(); });
      el.addEventListener('input', e => { if (e.isComposing || this.composing) return; this.flush(); });
      el.addEventListener('keydown', e => {
        if (!this.G) return;
        if (e.key === 'Enter' || e.key === 'Tab') { if (!e.isComposing && e.keyCode !== 229) e.preventDefault(); }
        if (e.key === 'Backspace' && !this.composing && !el.value) { this.G.unlock(); e.preventDefault(); }
        if (e.key === 'Escape') TK.pause();
      });
      el.addEventListener('blur', () => { if (this.G && this.G.running) $('#focusTip').classList.add('on'); });
      el.addEventListener('focus', () => $('#focusTip').classList.remove('on'));
      $('#s-play').addEventListener('pointerdown', e => { if (this.G && !e.target.closest('button,select,input')) setTimeout(() => el.focus(), 0); });
    },
    flush() {
      const v = this.el.value; this.el.value = '';
      if (!v || !this.G) return;
      for (const ch of v) {
        if (this.G.lang === 'zh' && /[A-Za-z]/.test(ch)) { this.warn('現在是<b>英文</b>，請切換成中文輸入法（選好字才會判斷）'); continue; }
        this.G.feed(ch);
      }
    },
    warn(msg) { const w = $('#imeTip'); w.innerHTML = '⚠️ ' + msg; w.classList.add('on'); clearTimeout(this._w); this._w = setTimeout(() => w.classList.remove('on'), 3500); },
    attach(G) {
      this.G = G; this.composing = false; this.el.value = '';
      const box = $('#tinBox');
      box.classList.toggle('zh', G.lang === 'zh');
      $('#tinLabel').innerHTML = G.lang === 'zh' ? '✍️ 中文輸入框：用輸入法打字，<b>選好字</b>才會判斷' : '⌨️ 英文：直接打，眼睛看畫面不看鍵盤';
      setTimeout(() => this.el.focus(), 50);
    },
    detach() { this.G = null; this.el.blur(); }
  };

  TK.pause = function () { /* 保留：之後可加暫停選單 */ };
})();
