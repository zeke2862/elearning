/* =========================================================
 * 教材包（範例）：華文泰北版 N2 第1冊（一年級上冊）生字生詞
 * 照 cartridge/PACK-SPEC.md 寫的第一個「正式」教材包。
 * 題目不另外抄一份：直接讀 CHINESE/ESHENGZI/character-books-data.js 的 CHAR_BOOKS
 * （index.html 要先載入那個檔，再載入這個檔）。
 *
 * 一課＝一個練習範圍，另外多一個「第1冊綜合」。每課會出：
 *   choice 看拼音選國字、看詞語選這個字的拼音（聲調誘答）
 *   fill   詞語填字（題目附拼音，誘答不會湊成課本裡的另一個詞、也不會同音）
 *   tf     詞語拼音對不對
 *   pairs  詞語配拼音
 *
 * 換成別冊：把 BOOK 改成 '02'～'12'，下面 PACK 的 id、series、where 跟著改即可。
 * ========================================================= */
(function () {
  const BOOK = '01';
  const PACK = { id: 'zh-n2-b01', series: '華文泰北版 N2 第1冊', grades: [1], bookName: '第1冊（一年級上冊）' };

  if (typeof CHAR_BOOKS === 'undefined') { console.warn('[zh-n2-b01] 找不到 CHAR_BOOKS，請先載入 ../CHINESE/ESHENGZI/character-books-data.js'); return; }
  const B = CHAR_BOOKS.find(b => b.book === BOOK); if (!B) return;

  const A = '../math/assets/';
  const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = arr => arr[R(0, arr.length - 1)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- 拼音修正：資料檔的拼音是自動產生的，這幾個在課文裡的念法不對 ----------
   * 只在這個教材包裡修，不改原資料檔。國文科老師對過後，可以直接改原檔，這裡就能刪掉。 */
  const FIX_CHAR = { '長': 'cháng', '得': 'de', '漂': 'piào', '背': 'bēi' };
  const FIX_WORD = { '很長': 'hěn cháng', '長又長': 'cháng yòu cháng', '跑得快': 'pǎo de kuài', '數著': 'shù zhe', '帶著': 'dài zhe' };
  // 含「一」「不」的詞會變調、疊字（媽媽、哥哥）第二個字常念輕聲，課本標法不一定一樣，先不拿來考拼音
  const SKIP_PY = { test: w => /[一不]/.test(w) || /(.)\1/.test(w) };

  /* ---------- 聲調小工具 ---------- */
  const MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
  function toneInfo(s) {
    for (const [base, m] of Object.entries(MARKS)) { const k = [...m].findIndex(ch => s.includes(ch)); if (k >= 0) return { base, mark: m[k], tone: k + 1 }; }
    return null;
  }
  const toneName = s => { const t = toneInfo(s); return t ? `第${'一二三四'[t.tone - 1]}聲` : '輕聲'; };
  const toneVariants = s => { const t = toneInfo(s); return t ? [...MARKS[t.base]].filter(m => m !== t.mark).map(m => s.replace(t.mark, m)) : []; };

  /* ---------- 整理資料 ---------- */
  const lessons = B.lessons.map(L => ({
    id: L.lesson, title: L.title,
    chars: L.chars.map(([c, py]) => ({ c, py: FIX_CHAR[c] || py })),
    words: L.words.map(([w, py]) => ({ w, py: (FIX_WORD[w] || py).trim().split(/\s+/) }))
      .filter(x => x.w.length === x.py.length)
  }));
  const allChars = []; lessons.forEach(L => L.chars.forEach(x => { if (!allChars.find(y => y.c === x.c)) allChars.push(x); }));
  const wordSet = new Set(); lessons.forEach(L => L.words.forEach(x => wordSet.add(x.w)));
  const src = L => `第${+BOOK}冊第${+L.id}課`;

  /* 誘答：先從同一課找，不夠再從整冊找 */
  function pool(L) { return shuffle(L.chars).concat(shuffle(allChars.filter(x => !L.chars.includes(x)))); }
  function takeDistinct(cands, n, bad) {
    const out = [];
    for (const v of cands) { if (out.length >= n) break; if (v == null || bad(v) || out.includes(v)) continue; out.push(v); }
    return out;
  }
  const wordWith = (L, c) => shuffle(L.words.filter(x => x.w.includes(c) && !SKIP_PY.test(x.w)))[0];

  /* ---------- 題目產生器 ---------- */
  // 看拼音選國字
  function py2char(L, x) {
    x = x || pick(L.chars);
    const wrong = takeDistinct(pool(L).map(y => y.c), 3, c => c === x.c || allChars.find(y => y.c === c).py === x.py);
    const w = wordWith(L, x.c);
    return { type: 'choice', concept: x.c, py: x.py, src: src(L), q: `「${x.py}」是哪個字`, ans: x.c, wrong,
      hint: '先把拼音念出來，聲調也要念對，再想想課文裡哪個字這樣念。',
      explain: `「${x.py}」（${toneName(x.py)}）是「${x.c}」${w ? `，例如「${w.w}」` : ''}。` };
  }
  // 看詞語選字的拼音（放在詞裡問，多音字才不會有兩個答案）
  function char2py(L, x) {
    x = x || pick(L.chars);
    const w = wordWith(L, x.c);
    const ans = w ? w.py[w.w.indexOf(x.c)] : x.py;
    const cands = toneVariants(ans).concat(shuffle(pool(L).map(y => y.py)));
    const wrong = takeDistinct(cands, 3, p => p === ans);
    return { type: 'choice', concept: x.c, py: ans, src: src(L), q: w ? `「${w.w}」的「${x.c}」怎麼念` : `「${x.c}」的拼音`, ans, wrong,
      hint: '先想想這個字的聲母、韻母，再特別注意聲調。',
      explain: `${w ? `在「${w.w}」裡，` : ''}「${x.c}」念 ${ans}，是${toneName(ans)}。` };
  }
  // 詞語填字
  function fillWord(L, w) {
    const ws = L.words.filter(x => x.w.length >= 2 && !SKIP_PY.test(x.w));
    w = w || pick(ws.length ? ws : L.words.filter(x => x.w.length >= 2));
    const i = R(0, w.w.length - 1), c = w.w[i], blank = w.w.slice(0, i) + '＿＿' + w.w.slice(i + 1);
    const wrong = takeDistinct(pool(L).map(y => y.c), 3, d => w.w.includes(d) || (allChars.find(y => y.c === d) || {}).py === w.py[i]
      || wordSet.has(w.w.slice(0, i) + d + w.w.slice(i + 1)));
    return { type: 'fill', concept: w.w, py: w.py.join(' '), src: src(L), q: `${blank}（${w.py.join(' ')}）`, ans: c, wrong,
      hint: '先念念看括號裡的拼音，再想想課本裡的這個詞。',
      explain: `「${w.w}」念 ${w.py.join(' ')}，空格的字是「${c}」（${w.py[i]}）。` };
  }
  // 拼音對不對
  function tfWord(L, w) {
    const ws = L.words.filter(x => !SKIP_PY.test(x.w));
    w = w || pick(ws.length ? ws : L.words);
    const real = w.py.join(' ');
    if (Math.random() < 0.5) {
      return { type: 'tf', concept: w.w, py: real, src: src(L), q: `「${w.w}」念作 ${real}，對嗎`, ans: true,
        hint: '一個字一個字念，聲調也要對。', explain: `對！「${w.w}」念 ${real}。` };
    }
    const k = shuffle(w.py.map((p, j) => j)).find(j => toneVariants(w.py[j]).length);
    let shown;
    if (k != null) { const p = w.py.slice(); p[k] = pick(toneVariants(p[k])); shown = p.join(' '); }
    else { const o = shuffle(L.words.concat(...lessons.map(x => x.words))).find(x => x.w !== w.w && x.py.length === w.py.length && x.py.join(' ') !== real); shown = o ? o.py.join(' ') : real; }
    if (shown === real) return { type: 'tf', concept: w.w, py: real, src: src(L), q: `「${w.w}」念作 ${real}，對嗎`, ans: true,
      hint: '一個字一個字念，聲調也要對。', explain: `對！「${w.w}」念 ${real}。` };
    return { type: 'tf', concept: w.w, py: real, src: src(L), q: `「${w.w}」念作 ${shown}，對嗎`, ans: false,
      hint: '一個字一個字念，特別注意聲調。', explain: `不對。「${w.w}」要念 ${real}，不是 ${shown}。` };
  }
  // 詞語配拼音
  function pairWords(L) {
    let ws = shuffle(L.words.filter(x => !SKIP_PY.test(x.w)));
    if (ws.length < 4) ws = ws.concat(shuffle([].concat(...lessons.map(x => x.words)).filter(x => !SKIP_PY.test(x.w) && !ws.includes(x))));
    const seenW = new Set(), seenP = new Set(), out = [];
    for (const x of ws) { const p = x.py.join(' '); if (seenW.has(x.w) || seenP.has(p)) continue; seenW.add(x.w); seenP.add(p); out.push([x.w, p]); if (out.length >= 5) break; }
    return { type: 'pairs', q: '把詞語和拼音配起來', pairs: out, ans: '全部配對', src: src(L), explain: out.map(x => `${x[0]}：${x[1]}`).join('；') };
  }

  const TYPES = ['choice', 'fill', 'tf', 'pairs'];
  /* Ls：這個練習範圍包含哪幾課（一課，或綜合時整冊） */
  function makeGen(Ls) {
    return (st, mode, opts) => {
      const allow = (opts && opts.types && opts.types.length ? opts.types : TYPES).filter(t => TYPES.includes(t));
      const types = allow.length ? allow : TYPES;
      const concept = opts && opts.concept;
      if (concept) {                       // 錯題複習：同一個字或詞，換一種問法
        for (const L of Ls) {
          const x = L.chars.find(y => y.c === concept);
          if (x && types.includes('choice')) return Math.random() < .5 ? py2char(L, x) : char2py(L, x);
          const xw = x && L.words.find(y => y.w.includes(x.c) && y.w.length >= 2 && !SKIP_PY.test(y.w));
          if (xw && types.includes('fill')) return fillWord(L, xw);
          if (xw && types.includes('tf')) return tfWord(L, xw);
          const w = L.words.find(y => y.w === concept);
          if (w) { const t = types.filter(t => t === 'fill' || t === 'tf'); if (t.length) return pick(t) === 'fill' ? fillWord(L, w) : tfWord(L, w);
                   if (types.includes('choice')) { const c = allChars.find(y => w.w.includes(y.c)); if (c) return py2char(L, c); } }
        }
      }
      const L = pick(Ls), t = pick(types);
      if (t === 'choice') return Math.random() < .5 ? py2char(L) : char2py(L);
      if (t === 'fill') return fillWord(L);
      if (t === 'tf') return tfWord(L);
      return pairWords(L);
    };
  }

  const MON = ['1-1', '1-2', '2-1', '2-2', '2-3', '3-1', '3-2', '3-3', '3-4', '3-5', '4-1', '4-2', '4-3', '4-4', '4-5', '4-6', '4-7', '5-1'];
  const BG = ['1-1', '1-2', '2', '3', '4', '5'];
  const COLORS = ['#e07a5f', '#3d8fb0', '#81b29a', '#b08bd6', '#f2a541', '#6c6f93'];
  const stage = (i, boss, desc, t) => ({ id: '1-1', boss, desc, t: t || 20, img: A + `addition-hero/monster-${MON[i % MON.length]}.png`, bg: A + `addition-hero/bg-${BG[i % BG.length]}.jpg` });

  const chapters = lessons.map((L, i) => ({
    id: `${PACK.id}-l${L.id}`, unit: L.id, name: `第${+L.id}課 ${L.title}`, emoji: '📖', color: COLORS[i % COLORS.length], types: TYPES.slice(),
    gen: makeGen([L]), stages: [stage(i, `${L.title}・字詞精靈`, `${L.chars.length} 個生字・${L.words.length} 個詞語`)]
  }));
  chapters.push({ id: `${PACK.id}-mix`, unit: '99', name: `第${+BOOK}冊綜合`, emoji: '🌈', color: '#f2a541', types: TYPES.slice(),
    gen: makeGen(lessons), stages: [stage(lessons.length, '整冊字詞大魔王', `全冊 ${allChars.length} 個生字一起複習`, 25)] });

  window.CONTENT_PACKS = window.CONTENT_PACKS || [];
  window.CONTENT_PACKS.push({
    id: PACK.id, series: PACK.series, subject: '國文・國小', emoji: '📜',
    where: { level: 'es', grades: PACK.grades, subject: 'chinese', book: BOOK, bookName: PACK.bookName, edition: '泰北版 N2' },
    types: TYPES.slice(),
    heroImg: A + 'addition-hero/hero-idle.png', heroAtk: A + 'addition-hero/hero-attack.gif', heroHurt: A + 'addition-hero/hero-hurt.gif',
    chapters
  });
})();
