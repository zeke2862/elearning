// =============================================================
// 檢定之路：鍵位 → 單字 → 句子 → 文章看打（英文、中文各一條路）
//   第 1～3 關：逐句練習（用卡帶的打字引擎，盲打提示逐關變少）
//   第 4 關：文章看打，用 scoring-engines.js（和學校看打網頁同一套規則）計分
//   進度存在這台電腦（localStorage：typingCart_road_en / _zh）
// =============================================================
(function () {
  const C = window.TYPING_CONFIG, D = window.TYPING_DATA, TK = window.TK;
  const { $, esc } = TK;
  const Road = TK.Road = {};
  const MAT = { en: { keys: { mat: 'keys', keyset: 'top' }, words: { mat: 'words' }, sentences: { mat: 'sentences' } },
                zh: { chars: { mat: 'chars' }, words: { mat: 'words' }, clauses: { mat: 'clauses' } } };
  const ICON = ['⌨️', '📝', '💬', '📄'];

  Road.load = lang => TK.store.get('road_' + lang, { best: [], passed: [] });
  Road.save = (lang, p) => TK.store.set('road_' + lang, p);

  Road.render = function () {
    const lang = TK.sel.lang, st = C.road[lang], p = Road.load(lang);
    const free = $('#roadFree').checked;
    const goal = C.goalSpeed, unit = TK.unit(lang);
    const final = p.best[3] || 0;
    $('#roadLang').innerHTML = ['en', 'zh'].map(l => `<button class="seg ${l === lang ? 'on' : ''}" data-l="${l}">${l === 'en' ? '🔤 英文' : '🀄 中文'}</button>`).join('');
    $('#roadGoal').innerHTML = `<div class="goalrow"><b>目標：${goal} ${unit}</b>（文章看打成績）　目前最好：<b>${final ? final.toFixed(1) : '—'}</b>　` +
      (final >= goal ? '🎉 已達檢定標準！' : `還差 <b>${(goal - final).toFixed(1)}</b> ${unit}`) +
      `</div><div class="bar big"><i style="width:${Math.min(100, final / goal * 100)}%"></i><span>${Math.min(100, Math.round(final / goal * 100))}%</span></div>`;
    $('#roadPath').innerHTML = st.map((s, i) => {
      const open = free || i === 0 || p.passed[i - 1];
      const done = p.passed[i];
      return `<button class="rnode ${done ? 'done' : ''} ${open ? '' : 'lock'}" data-i="${i}" ${open ? '' : 'disabled'}>
        <div class="rn-n">第 ${i + 1} 關</div><div class="rn-ic">${open ? ICON[i] : '🔒'}</div><div class="rn-t">${s.name}</div>
        <div class="rn-d">${s.seconds >= 120 ? s.seconds / 60 + ' 分鐘' : s.seconds + ' 秒'}・過關 ${s.pass} ${unit}＋正確率 ${s.acc}%</div>
        <div class="rn-d">${{ show: '👀 顯示鍵盤', onerror: '🙈 打錯才提示', hide: '🕶️ 完全盲打' }[s.blind]}</div>
        <div class="rn-b">${p.best[i] ? '最好 ' + p.best[i].toFixed(1) + ' ' + unit : '還沒挑戰'}${done ? ' ✅' : ''}</div></button>`;
    }).join('<div class="rarrow">➜</div>');
  };

  Road.start = function (i) {
    const lang = TK.sel.lang, s = C.road[lang][i];
    TK.examCtx = { lang, i, cfg: s };
    if (i < 3) {
      const src = TK.makeSource(Object.assign({ lang }, MAT[lang][s.id]));
      const mode = Object.assign({}, TK.MODES.drill, { seconds: s.seconds, name: `檢定之路 第 ${i + 1} 關：${s.name}` });
      TK.go('s-play');
      $('#playTitle').textContent = `🏁 ${mode.name}（${lang === 'en' ? '英文' : '中文'}）`;
      const G = new TK.Game(mode, { lang, blind: s.blind, source: src, exam: TK.examCtx });
      TK.countdown(() => G.start());
    } else Road.article(lang, s);
  };

  // 記錄成績；回傳 {pass, best}
  Road.record = function (lang, i, speed, acc, ok) {
    const s = C.road[lang][i], p = Road.load(lang);
    const pass = ok && speed >= s.pass && acc >= s.acc;
    p.best[i] = Math.max(p.best[i] || 0, speed);
    if (pass) p.passed[i] = true;
    Road.save(lang, p);
    return { pass, cfg: s };
  };

  // ---------------------------------------------------------- 文章看打（輸入法檢定題庫）
  //   檢定之路第 4 關、首頁「輸入法檢定」共用這個畫面
  //   題目＝exam-bank.js（英文 42 篇、中文 28 篇），可以選「隨機」或指定哪一篇，從第一段第一個字開始
  let A = null;
  Road.article = (lang, s) => Road.openExam({ lang, road: true, seconds: s.seconds, cfg: s, want: TK.sel.article[lang] });
  TK.openExam = lang => {
    lang = lang || TK.sel.lang;
    Road.openExam({ lang, road: false, seconds: TK.store.get('examSecs', C.exam.seconds), want: TK.sel.article[lang] });
  };
  Road.openExam = function (o) {
    if (A && A.timer) clearInterval(A.timer);
    const id = TK.resolveArticle(o.lang, o.want);
    A = Object.assign({}, o, { id, lines: TK.examLines(o.lang, id), start: 0, timer: 0, ended: false, maxLine: 0, active: 0 });
    TK.examCtx = o.road ? { lang: o.lang, i: 3, cfg: o.cfg } : null;
    TK.sel.mode = null;
    TK.go('s-exam');
    renderExam();
  };
  TK.examSet = function (k, v) {
    if (!A || A.start) return;
    const o = { lang: A.lang, road: A.road, seconds: A.seconds, cfg: A.cfg, want: A.want };
    if (k === 'lang') { o.lang = v; TK.sel.lang = v; o.want = TK.sel.article[v]; }
    if (k === 'article') { o.want = v; TK.sel.article[o.lang] = v; }
    if (k === 'secs') { o.seconds = +v; TK.store.set('examSecs', +v); }
    Road.openExam(o);
  };
  function renderExam() {
    const lang = A.lang, list = TK.bankList(lang);
    $('#exTitle').textContent = A.road ? `📄 檢定之路 第 4 關：文章看打（${lang === 'en' ? '英文' : '中文'}）` : `📝 輸入法檢定練習（${lang === 'en' ? '英文看打' : '中文看打'}）`;
    let h = '';
    if (!A.road) h += ['en', 'zh'].map(l => `<button class="seg ${l === lang ? 'on' : ''}" onclick="TK.examSet('lang','${l}')">${l === 'en' ? '🔤 英文' : '🀄 中文'}</button>`).join('');
    h += `<label>題目 <select id="exPick" onchange="TK.examSet('article',this.value)"><option value="random" ${A.want === 'random' ? 'selected' : ''}>🎲 隨機抽一篇</option>` +
      list.map(x => `<option value="${x.id}" ${A.want === x.id ? 'selected' : ''}>${esc(TK.articleTitle(lang, x.id))}</option>`).join('') + '</select></label>';
    if (A.want === 'random') h += `<button class="tbtn" onclick="TK.examSet('article','random')">🎲 換一篇</button>`;
    if (!A.road) h += `<label>時間 <select onchange="TK.examSet('secs',this.value)">` + C.exam.choices.map(sec => `<option value="${sec}" ${sec === A.seconds ? 'selected' : ''}>${sec / 60} 分鐘</option>`).join('') + '</select></label>';
    $('#exSetup').innerHTML = h;
    $('#exInfo').innerHTML = `這次的題目：<b>${esc(A.id)}</b>　｜　時間 ${A.seconds / 60} 分鐘　｜　從第一行開始，照紅字打在下面那一行，<b>打完一行按 Enter</b> 換下一行，段落開頭按 <b>Tab</b> 縮排` +
      (lang === 'zh' ? '　｜　中文用輸入法打，標點也要打全形' : '　｜　大小寫、標點都要一樣，一個單字錯就扣 10 分');
    $('#exLines').innerHTML = A.lines.map((l, i) => `<div class="exrow"><div class="exorig">${esc(l)}</div><input class="exin" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" ${i ? 'disabled' : ''}></div>`).join('');
    $('#exClock').textContent = fmt(A.seconds);
    $('#exStart').style.display = ''; $('#exEnd').style.display = 'none';
    const ins = [...document.querySelectorAll('.exin')];
    ins.forEach((inp, i) => {
      inp.addEventListener('focus', () => { A.active = i; });
      inp.addEventListener('input', () => { if (!A.start) Road.go(); A.maxLine = Math.max(A.maxLine, i); });
      inp.addEventListener('keydown', e => {
        if (e.isComposing || e.keyCode === 229) return;          // 輸入法選字中按 Enter 是選字，不是換行
        if (e.key === 'Enter') {
          e.preventDefault();
          if (i === ins.length - 1) { Road.finish(false); return; }
          ins[i + 1].disabled = false; ins[i + 1].focus(); A.maxLine = Math.max(A.maxLine, i + 1);
        }
        if (e.key === 'Tab') {   // 段落縮排：英文打進一個 Tab（算 5 擊），中文打進和原文一樣的全形空白
          e.preventDefault();
          const ind = lang === 'en' ? '\t' : ((A.lines[i].match(/^[　 ]+/) || ['　　'])[0]);
          const a = inp.selectionStart, b = inp.selectionEnd;
          inp.value = inp.value.slice(0, a) + ind + inp.value.slice(b);
          inp.selectionStart = inp.selectionEnd = a + ind.length;
          inp.dispatchEvent(new Event('input'));
        }
      });
    });
  }
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, '0')}`;
  Road.go = function () {
    if (A.start) return;
    A.start = Date.now();
    document.querySelectorAll('#exSetup select,#exSetup button').forEach(x => x.disabled = true);
    $('#exStart').style.display = 'none'; $('#exEnd').style.display = '';
    document.querySelector('.exin').disabled = false; document.querySelector('.exin').focus();
    A.timer = setInterval(() => {
      const left = A.seconds - (Date.now() - A.start) / 1000;
      $('#exClock').textContent = fmt(left);
      if (left <= 0) Road.finish(true);
    }, 250);
  };
  Road.finish = function (incomplete) {
    if (!A || A.ended || !A.start) return;
    A.ended = true; clearInterval(A.timer);
    const ins = [...document.querySelectorAll('.exin')];
    ins.forEach(x => x.disabled = true);
    const secs = Math.min(A.seconds, (Date.now() - A.start) / 1000);
    const minutes = Math.max(secs / 60, 1 / 60);
    const lastLine = Math.max(A.maxLine, A.active);
    let r;
    if (A.lang === 'en') {
      const E = window.LOOKTYPE_EN;
      const orig = A.lines.map((l, i) => ({ index: i, rawContent: l }));
      const typed = ins.map((x, i) => (i <= lastLine ? x.value : undefined));
      const sc = E.scoreLookTypeArticle(orig, typed, incomplete, lastLine);
      const m = E.computeLookTypeMetrics(sc.totalStrokes, sc.errorWords, minutes);
      r = { speed: m.speed, acc: m.accuracy, errRate: m.errorRate, level: m.level, disq: m.disqualified,
        lines: [`總打擊數 ${m.totalStrokes}　錯誤單字 ${m.errorWords}`, `得分 ${m.score.toFixed(1)} − 扣分 ${m.deduction} ＝ 實得 ${m.netScore.toFixed(1)}`, `速度＝實得 ÷ ${minutes.toFixed(2)} 分鐘`],
        marks: sc.lineReports.filter(x => x.errors).map(x => `第 ${x.line + 1} 行錯 ${x.errors} 個單字`) };
    } else {
      const Z = window.LOOKTYPE_ZH;
      const typed = ins.map((x, i) => (i <= lastLine ? x.value : undefined));
      const sc = Z.scoreArticle(A.lines, typed, lastLine, incomplete);
      const speed = sc.totalNet / minutes;
      const wrongRate = sc.totalRequired > 0 ? sc.totalErrors / sc.totalRequired * 100 : 0;
      const disq = wrongRate >= 10;
      r = { speed: Math.round(speed * 100) / 100, acc: Math.max(0, 100 - wrongRate), errRate: Math.round(wrongRate * 100) / 100, level: Z.computeLevel(speed, disq), disq,
        lines: [`打對 ${sc.totalCorrect} 字　錯 ${sc.totalErrors} 字（每錯扣 0.5 字）`, `淨字數 ${sc.totalNet} ÷ ${minutes.toFixed(2)} 分鐘`],
        marks: sc.lineReports.filter(x => x.errors).map(x => `第 ${x.line + 1} 行錯 ${x.errors} 字`) };
    }
    const rec = A.road ? Road.record(A.lang, 3, r.disq ? 0 : r.speed, r.acc, !r.disq) : null;
    TK.showExamResult(A, r, rec, secs);
  };
})();
