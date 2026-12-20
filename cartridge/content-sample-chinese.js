/* =========================================================
 * 教材包（示範）：華文生詞小練習・國小
 * 用來示範「題型標籤」：同一份教材可以出 單選、填空、是非、配對、排序（句子重組）。
 * 每章寫明自己會出哪些題型（types）；卡帶外殼會依「玩法吃得下的題型」只列出配得起來的玩法。
 *
 * gen(stage, mode, opts) → 一題
 *   opts.types：這個玩法這次可以用的題型（外殼算好的）
 *   opts.concept：錯題複習時要同一個觀念（這裡用「詞語」當觀念）
 * 題目格式：
 *   choice / fill：{ type, q, ans, wrong:[三個], hint, explain, concept }
 *   tf：{ type:'tf', q, ans:true/false, hint, explain, concept }
 *   pairs：{ type:'pairs', q, pairs:[[左,右]…], ans:'全部配對', explain }
 *   order：{ type:'order', q, items:[打亂前的正確順序], ans:[同 items], explain }
 * 舊玩法會在 q 後面自動加「 = ?」，所以 q 寫成「等號左邊」的樣子，例如「「勇敢」的意思」。
 * ========================================================= */
(function () {
  const A = '../math/assets/';
  const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = arr => arr[R(0, arr.length - 1)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- 生詞與意思 ----------
  const WORDS = [
    ['高興', '心裡很快樂'], ['安靜', '沒有聲音、不吵鬧'], ['勇敢', '不怕困難和危險'], ['整齊', '有次序、一點也不亂'],
    ['美麗', '好看、漂亮'], ['認真', '做事用心、不馬虎'], ['熱鬧', '人很多、聲音很多，很熱烈'], ['害怕', '心裡怕、覺得不安'],
    ['準時', '在約好的時間做到'], ['感謝', '謝謝別人的幫忙'], ['乾淨', '沒有髒東西'], ['仔細', '很小心，連小地方都注意到']
  ];
  const meaning = w => WORDS.find(x => x[0] === w)[1];
  const others = (w, n) => shuffle(WORDS.filter(x => x[0] !== w)).slice(0, n);

  // ---------- 選詞填空（誤答只放「放進去不通順」的詞）----------
  const FILL = [
    ['上課了，教室裡很＿＿', '安靜', ['熱鬧', '害怕', '美麗'], '上課時大家不說話，教室沒有聲音，所以是「安靜」。'],
    ['他不怕黑，是個＿＿的孩子', '勇敢', ['害怕', '安靜', '乾淨'], '不怕黑、不怕困難，就是「勇敢」。'],
    ['過年時街上人很多，非常＿＿', '熱鬧', ['安靜', '仔細', '準時'], '人很多、聲音很多，就是「熱鬧」。'],
    ['寫作業要＿＿，不可以馬虎', '認真', ['熱鬧', '害怕', '美麗'], '「不馬虎」就是做事用心，也就是「認真」。'],
    ['打雷的時候，妹妹覺得很＿＿', '害怕', ['整齊', '準時', '感謝'], '打雷讓人心裡不安，所以是「害怕」。'],
    ['明天七點集合，請大家＿＿到', '準時', ['美麗', '安靜', '仔細'], '在約好的七點到，就是「準時」。'],
    ['花園裡的花開了，真＿＿', '美麗', ['害怕', '準時', '認真'], '花開得好看，就是「美麗」。'],
    ['同學幫我撿鉛筆，我要＿＿他', '感謝', ['害怕', '整齊', '熱鬧'], '別人幫忙，我們要謝謝他，也就是「感謝」。'],
    ['考試時要＿＿看題目，才不會看錯', '仔細', ['熱鬧', '高興', '美麗'], '小心看、連小地方都注意，就是「仔細」。'],
    ['弟弟收到生日禮物，笑得很＿＿', '高興', ['害怕', '整齊', '準時'], '收到禮物心裡快樂，就是「高興」。']
  ];

  // ---------- 用詞對不對（是非）----------
  const TF = [
    ['小明每天都準時到學校', true, '準時', '每天在上課前到學校，「準時」用得對。'],
    ['圖書館裡很熱鬧，大家都不說話', false, '熱鬧', '大家都不說話應該是「安靜」，不是「熱鬧」。'],
    ['他做功課很認真，一題一題慢慢寫', true, '認真', '一題一題慢慢寫，就是做事用心，「認真」用得對。'],
    ['教室打掃得很髒，老師說很乾淨', false, '乾淨', '很髒就不是「乾淨」，前後意思相反。'],
    ['妹妹看到大狗很害怕，躲到媽媽後面', true, '害怕', '躲起來是因為心裡怕，「害怕」用得對。'],
    ['他很勇敢，看到小蟲就哭了', false, '勇敢', '看到小蟲就哭是「害怕」，不是「勇敢」。'],
    ['我的房間收拾得很整齊', true, '整齊', '東西放好、不亂，就是「整齊」。'],
    ['他看書很仔細，常常漏看好幾行', false, '仔細', '漏看好幾行是不小心，和「仔細」意思相反。'],
    ['媽媽幫了我很多忙，我要感謝她', true, '感謝', '別人幫忙要謝謝她，「感謝」用得對。'],
    ['這朵花很美麗，大家都說它很醜', false, '美麗', '「美麗」是好看，和「醜」意思相反。']
  ];

  // ---------- 句子重組（排序）：只選排法唯一的句子 ----------
  const ORDER = [
    [['妹妹', '把', '玩具', '收', '好了'], '先說「誰」（妹妹），再說「把什麼」（把玩具），最後說「怎麼了」（收好了）。'],
    [['我們', '一起', '去', '打', '籃球'], '「我們」是誰，「一起」放在動作前面，「去打籃球」是要做的事。'],
    [['他', '的', '房間', '很', '整齊'], '「他的房間」是在說什麼，「很整齊」說它怎麼樣。'],
    [['哥哥', '勇敢地', '救', '了', '小貓'], '「哥哥」是誰，「勇敢地」形容動作，「救了小貓」是做了什麼。'],
    [['媽媽', '正在', '廚房', '裡', '煮飯'], '「媽媽」是誰，「正在廚房裡」說在哪裡，「煮飯」是在做什麼。'],
    [['謝謝', '你', '幫', '我', '的', '忙'], '「謝謝你」先說，再說謝什麼：「幫我的忙」。']
  ];

  // ---------- 出題 ----------
  function mkChoice(word) {
    const [w, m] = word || pick(WORDS);
    if (Math.random() < .5) {
      return { type: 'choice', concept: w, q: `「${w}」的意思`, ans: m, wrong: others(w, 3).map(x => x[1]),
        hint: '把詞語放進句子裡想一想。', explain: `「${w}」的意思是「${m}」。` };
    }
    return { type: 'choice', concept: w, q: `意思是「${m}」的詞`, ans: w, wrong: others(w, 3).map(x => x[0]),
      hint: '想一想哪個詞最符合這個意思。', explain: `意思是「${m}」的詞語是「${w}」。` };
  }
  function mkFill(concept) {
    const it = (concept && FILL.find(f => f[1] === concept)) || pick(FILL);
    return { type: 'fill', concept: it[1], q: it[0], ans: it[1], wrong: it[2].slice(), hint: '把每個詞放進空格念念看，哪個最通順？', explain: it[3] };
  }
  function mkTf(concept) {
    const it = (concept && pick(TF.filter(t => t[2] === concept).concat([]))) || pick(TF);
    return { type: 'tf', concept: it[2], q: `「${it[0]}」用詞對嗎`, ans: it[1], hint: '先想想這個詞的意思，再看句子前後有沒有矛盾。', explain: it[3] };
  }
  function mkPairs() {
    const ws = shuffle(WORDS).slice(0, 5);
    return { type: 'pairs', q: '把詞語和意思配起來', pairs: ws.map(x => [x[0], x[1]]), ans: '全部配對',
      explain: ws.map(x => `${x[0]}：${x[1]}`).join('；') };
  }
  function mkOrder(concept) {
    const it = (concept && ORDER.find(o => o[0].join('') === concept)) || pick(ORDER);
    return { type: 'order', concept: it[0].join(''), q: '把詞語排成通順的句子', items: it[0].slice(), ans: it[0].slice(),
      hint: '先找「誰」，再找「做什麼」。', explain: `正確的句子是「${it[0].join('')}」。${it[1]}` };
  }
  const MAKERS = { choice: () => mkChoice(), fill: c => mkFill(c), tf: c => mkTf(c), pairs: () => mkPairs(), order: c => mkOrder(c) };
  function makeGen(types) {
    return (st, mode, opts) => {
      const allow = (opts && opts.types && opts.types.length ? opts.types : types).filter(t => types.includes(t));
      const t = pick(allow.length ? allow : types);
      let c = opts && opts.concept;
      if (t === 'choice' && c) { const w = WORDS.find(x => x[0] === c); return mkChoice(w); }
      return MAKERS[t](c);
    };
  }

  const stg = (id, boss, desc, mon, bg, t) => ({ id, boss, desc, t: t || 20, img: A + mon, bg: A + bg });
  window.CONTENT_PACKS = window.CONTENT_PACKS || [];
  window.CONTENT_PACKS.push({
    id: 'zh-demo', series: '華文生詞示範包', subject: '國文・國小', emoji: '📜',
    heroImg: A + 'addition-hero/hero-idle.png',
    heroAtk: A + 'addition-hero/hero-attack.gif',
    heroHurt: A + 'addition-hero/hero-hurt.gif',
    chapters: [
      { id: 'zh-mean', name: '詞語意思', emoji: '📖', color: '#e07a5f', types: ['choice', 'pairs'], gen: makeGen(['choice', 'pairs']),
        stages: [stg('1-1', '字詞小精靈', '看詞語選意思・詞語配對', 'addition-hero/monster-1-1.png', 'addition-hero/bg-1-1.jpg')] },
      { id: 'zh-fill', name: '選詞填空', emoji: '✏️', color: '#3d8fb0', types: ['fill'], gen: makeGen(['fill']),
        stages: [stg('1-1', '空格怪', '把最通順的詞放進空格', 'addition-hero/monster-1-2.png', 'addition-hero/bg-1-2.jpg')] },
      { id: 'zh-tf', name: '用詞對不對', emoji: '⭕', color: '#81b29a', types: ['tf'], gen: makeGen(['tf']),
        stages: [stg('1-1', '顛倒魔', '判斷句子用詞對不對', 'multiply-hero/monster-1-1.png', 'multiply-hero/bg-1-1.jpg', 15)] },
      { id: 'zh-order', name: '句子重組', emoji: '🧱', color: '#b08bd6', types: ['order'], gen: makeGen(['order']),
        stages: [stg('1-1', '亂序石像', '把詞語排成通順的句子', 'addition-hero/monster-2-1.png', 'addition-hero/bg-2.jpg', 30)] },
      { id: 'zh-mix', name: '綜合挑戰', emoji: '🌈', color: '#f2a541', types: ['choice', 'fill', 'tf', 'pairs', 'order'], gen: makeGen(['choice', 'fill', 'tf', 'pairs', 'order']),
        stages: [stg('1-1', '詞語大魔王', '五種題型混在一起', 'addition-hero/monster-3-1.png', 'addition-hero/bg-3.jpg', 25)] }
    ]
  });
})();
