/* =========================================================
 * 綜合卡帶：所有可調數字（修改器只改這一個檔）
 * 鐵律 9：數字一個都不能寫死。鐵律 24：限時也要能調。
 * ========================================================= */
window.CART_CFG = {
  version: '0.1-試玩版',
  storageKey: 'cartridge_v1',
  trialFirstStageOnly: true,          // 試玩版：每章只開放第一關

  // ---------- 三種模式（鐵律 1～4）----------
  modes: {
    teach:   { name: '教學', emoji: '🎓', starCap: 2, timer: false, timeMul: 1,   atkMul: 1,   coinMul: 0.5, hint: true,  desc: '不計時・有小老師提示' },
    battle:  { name: '挑戰', emoji: '⚔️', starCap: 4, timer: true,  timeMul: 1,   atkMul: 1,   coinMul: 1,   hint: false, desc: '每題限時・連擊加倍' },
    extreme: { name: '極限', emoji: '🔥', starCap: 5, timer: true,  timeMul: 0.6, atkMul: 1.5, coinMul: 1.5, hint: false, desc: '時間 ×0.6・怪物攻擊 ×1.5' }
  },
  starRates: [1.0, 0.9, 0.8, 0.7, 0.6],   // 答對率 ≥ 這些值 → 5～1★；< 最後一個不通關
  failHintAfter: 3,                       // 連續失敗幾次溫柔提示去教學

  // ---------- 勇者數值（整數勇者 5.1 公式，1 級）----------
  hero: { hp: 1000, atk: 50, def: 20 },
  combat: {
    monAtkMul: 2, monDefMul: 0.5, stageGrowth: 0.03,
    comboStep: 0.2, dmgMul: 1.1, hurtStep: 0.2, healRate: 0.5,
    comboForHp: 10                       // 怪物血量＝連對幾題剛好打倒
  },

  // ---------- 各模組 ----------
  seal:    { questions: 10, eliminate: 1 },              // B 泡泡封印：一局題數、刪去法次數（泡泡飄完全程＝每題限時）
  puzzle:  { size: 3, maxQ: 24 },                        // C 機關拼圖：3×3＝答對 9 題拿 9 塊；一局最多幾題（修正券也要靠答題拿）
  match:   { pairs: 5, boards: 2 },                      // F 連連看：每盤幾對、幾盤
  runner:   { gates: 10, rockGap: 2.4, rockDmg: 40, timeMul: 0.6 },   // H 跑酷：看板數、石頭間隔秒、撞石頭扣血、看板跑過來的時間（× 每題秒數）
  race:     { speed: 34, goal: 10, finishGap: 140, ai: [0.95, 1.05, 1.15], nitro: 1.6, nitroT: 0.35, spinMul: 0.35, spinT: 0.2, timeMul: 0.4, teachSlow: 1.6, band: [0.12, 0.7, 1.5], mood: [0.65, 1.25] },  // I 賽車（3D）：車速（單位／秒）、整條賽道要答幾題才出現終點、答滿後終點在前方多遠、電腦車速度倍率、噴射倍率、噴射時間（× 每塊間隔）、打滑速度倍率、打滑時間、間隔＝每題限時×timeMul；band＝橡皮筋［強度（每差一塊加速板改變多少）, 最慢倍率, 最快倍率］、mood＝電腦車隨機快慢範圍
  zombie:   { total: 10, maxOnField: 3, gap: 3, slowMul: 2, rage: 2.5, rageMul: 2.6, lunge: 6 },   // J 殭屍：總數、同時最多幾隻、出現間隔秒、走完全程＝每題限時×slowMul；答錯：暴衝秒數、暴衝速度倍率、往前跳幾 %
  redlight: { questions: 8, walk: 7, greenMin: 3, greenMax: 6, warn: 1, teachWarn: 2, red: 2.2 },  // K 木頭人：幾個題目路牌（隨機距離出現）、走路速度（全程 100）、綠燈秒數範圍、「一二三」預告秒數（教學模式較長）、紅燈秒數
  climb:    { goal: 10, slip: 1, gap: 3, spiderMul: 1.3, timeMul: 0.6 },   // L 爬升：爬幾格過關、判斷錯滑幾格、蜘蛛一開始在下面幾格、蜘蛛爬一格秒數＝每題限時×timeMul×spiderMul
  monopoly: { rounds: 15, cash: 1500, pass: 200, price: 150, priceStep: 12, rentRate: 0.4, upCost: 0.5, maxLv: 3, chance: 150, chest: [50, 150], aiBuy: 0.75, aiSkill: 0.6 },  // M 大富翁：回合、起始金、過起點獎金、地價、過路費比例、加蓋費比例、最高層數、機會格獎金、寶箱範圍、電腦買地機率、電腦答對率
  escape:   { rooms: 3 },                                             // N 密室：幾個房間（每間 3 張紙條）
  koi:      { size: 8, goal: 10, maxLen: 8, tick: 0.38, tickTeach: 0.6 },  // O 錦鯉：池子格數、吃幾朵過關、最長幾節、每格秒數
  islands:  { count: 4, perIsle: 3, need: 2, bossQ: 4, bossNeed: 3, speed: 14, whirl: 3, pirates: 2, chests: 4 }, // P 群島（3D 海盜航行）：幾座知識島、每島幾題、答對幾題拿地圖碎片、寶藏島題數與門檻、船速、漩渦數、海盜船數、漂流寶箱數
  explore:  { w: 11, h: 9, mapW: 20, mapH: 16, monSpd: 1.7, monSpdTeach: 1.0, pages: 7, monsters: 2, monStep: 1.1, monStepTeach: 1.8, wander: 0.25, inv: 2 },  // Q 撿書頁：地圖寬高、書頁數、執念魔數量、走一步秒數（牠會慢慢追你）、亂走機率、被抓後無敵秒數（被抓：扣血＋搶走一頁）
  multi:    { boards: 6, cards: 6, minRight: 2, maxRight: 4, timeMul: 0.5 },   // R 多選：幾盤、每盤幾張卡、算對的卡幾張、限時倍率（× 每題秒數 × 卡數）
  maze:     { size: 7, minQ: 6, maxQ: 10 },                             // S 答案迷宮：迷宮邊長（格）、岔路題數下限／上限
  cultivate:{ realms: ['練氣', '築基', '金丹', '元嬰', '化神', '合體', '大乘', '飛升'], need: 30, perOk: 6, perCombo: 2, perWrong: 4, trialLen: 3, trialTime: 0.7, failKeep: 0.6, goal: 2, spin: 0.5 },  // T 修仙：境界名、修為上限、答對＋修為、連對加成、答錯扣、雷劫題數、雷劫限時倍率、失敗保留比例、本關要突破幾次
  restore:  { goal: 10, guiltMax: 5, dirtyBack: 1, scrub: 260 },      // U 恢復真身：清幾次恢復、愧疚上限、答錯變髒幾格、要刷多少距離（像素）
  rpg: {                                                              // D 養成對戰：職業、成長、魔王、經驗、裝備（+%）
    classes: {
      paladin:   { name: '聖騎士', emoji: '🛡️', hp: 1300, atk: 45, def: 30, desc: '血厚防高；被打有機會格擋一半傷害' },
      assassin:  { name: '刺客',   emoji: '🗡️', hp: 900,  atk: 60, def: 15, desc: '攻擊高；答對有機會爆擊 2 倍' },
      berserker: { name: '狂戰士', emoji: '🪓', hp: 1100, atk: 55, def: 15, desc: '答錯被打時會狂怒回血' },
      mage:      { name: '大魔導士', emoji: '🔮', hp: 850, atk: 50, def: 15, desc: '每連對 3 題放一次大魔法' }
    },
    growHp: 60, growAtk: 4, growDef: 2, bossAtk: 110, bossDef: 18, hitsToWin: 9,
    intent: [0.5, 0.25, 0.15], heavyMul: 2, bossHeal: 0.1,          // 魔王下一招機率：普攻、重擊（其餘：回血／防禦各半）
    skillMul: 2.5, defCut: 0.7, healPct: 0.3, healUses: 2,
    skillName: { paladin: '聖光斬', assassin: '影襲', berserker: '旋風斧', mage: '流星火雨' },
    critRate: 0.3, blockRate: 0.35, rageHeal: 0.06, mageBurst: 2.5,
    expWin: 30, expPerOk: 3, expNeed: 60, gearVal: [5, 10, 18, 30]
  },
  runner3d: { gates: 10, spawn: 60, speed: 26, timeMul: 0.42, jumpV: 9, grav: 24, obsGap: 2.2, obsDmg: 40 },  // H 3D 跑酷：看板數、看板出現距離、看板跑到面前時間（× 每題秒數）、跳躍力、重力、柵欄最短間隔秒、撞柵欄扣血
  maze3d:   { size: 6, minForks: 4, maxForks: 7, speed: 5, turn: 2.4 },        // S 3D 迷宮：邊長（格）、岔路口數量範圍（每個岔路口的每條路都有題目門）、走路速度、轉身速度
  frog:     { lanes: [[4, 1], [6, -1], [5, 1], [7, -1], [5.5, 1], [8, -1]], pads: 3, reach: 15, lives: 3, teachSlow: 0.6, stageGrow: 0.06 },  // V 青蛙過河：6 排荷葉［流速（畫面寬 %／秒）, 方向 1 往右 −1 往左］、每排幾片、跳得到的左右距離（%）、機會數、教學模式流速倍率、每關加快比例
  shooter: { waves: [6, 6], speed: 4, speedStep: 1.25, teachSlow: 0.5, push: 10, bulletSpeed: 160 },  // G 射擊：每波幾題、怪物整隊下降速度（畫面高度 %／秒）、每波加快倍率、教學放慢、打對震退幾 %、子彈速度

  // ---------- 勇者幣（一款遊戲一種錢，整數勇者 9.1）----------
  coin: { perCorrect: 2, clearBase: 10, perStar: 3, firstClear: 30, relaxChest: 30, relaxStage: 50 },

  // ---------- 休息小遊戲（鐵律 21、22；部門/90）----------
  relax: {
    enabled: true, every: 10, streak: 5, level: 'easy', unlockWins: 3, dailyLimit: 2,
    storageKey: 'hy_relax_v1',
    // 國小勇者系列：只放短局、低年級友善的玩法
    games: { whack: null, memory: ['4x4'], downstairs: ['std', 'heal'], upstairs: ['std', 'heal'],
             reversi: null, snake: ['6-on', '6-off'], catmouse: null, gomoku9: null,
             checkers: ['6'], minesweeper: ['6,6,5'], oldmaid: null, pickupred: ['2'] }
  },

  // ---------- E 收服（打倒魔王後）----------
  capture: { bestOf: 3, shardsNeeded: 3 },

  // ================= 第四輪（Eric 12-11）：題型、分類、共用角色、錯題複習、7 種新玩法 =================
  // ---------- 題型標籤：教材每題帶 type，玩法寫明吃哪些題型 ----------
  // choice 單選（一個答案＋三個誘答，沒寫 type 就是它）、number 數字填答（也能當單選用）、fill 填空（也能當單選用）
  // tf 是非、pairs 配對、order 排序（句子重組）
  qtypes: { choice: '單選', number: '數字', fill: '填空', tf: '是非', pairs: '配對', order: '排序', figure: '看圖題' },

  // ---------- 玩法分類：四區＋推薦＋最近玩過 ----------
  moduleCats: [['action', '⚡', '動作'], ['puzzle', '🧩', '益智'], ['adventure', '🗺️', '冒險'], ['strategy', '♟️', '策略']],
  // 每個玩法：分區（cat）、吃哪些題型（accepts，沒寫＝choice）、適合年級（grade，只顯示用）
  moduleInfo: {
    A: { cat: 'adventure', accepts: ['number'] }, B: { cat: 'action', accepts: ['choice', 'figure'] }, C: { cat: 'puzzle', accepts: ['choice', 'figure'] }, D: { cat: 'strategy' },
    F: { cat: 'puzzle', accepts: ['choice', 'pairs'] }, G: { cat: 'action' }, H: { cat: 'action', accepts: ['choice', 'figure'] }, I: { cat: 'action', accepts: ['choice', 'figure'] },
    J: { cat: 'action', accepts: ['number'] }, K: { cat: 'action', accepts: ['choice', 'figure'] }, L: { cat: 'action', accepts: ['choice', 'tf'] }, M: { cat: 'strategy', accepts: ['choice', 'figure'] },
    N: { cat: 'puzzle', accepts: ['number'] }, O: { cat: 'action', accepts: ['choice', 'figure'] }, P: { cat: 'adventure', accepts: ['choice', 'figure'] }, Q: { cat: 'adventure', accepts: ['choice', 'figure'] },
    R: { cat: 'puzzle', accepts: ['choice', 'figure'] }, S: { cat: 'adventure', accepts: ['choice', 'figure'] }, T: { cat: 'adventure', accepts: ['choice', 'figure'] }, U: { cat: 'puzzle', accepts: ['choice', 'figure'] }, V: { cat: 'action', accepts: ['choice', 'figure'] },
    W: { cat: 'strategy', accepts: ['choice', 'figure'], grade: '國小' }, X: { cat: 'puzzle', accepts: ['choice', 'figure'], grade: '國小' }, Y: { cat: 'adventure', accepts: ['choice', 'figure'], grade: '國小' },
    Z: { cat: 'strategy', accepts: ['choice', 'figure'], grade: '國中' }, TD: { cat: 'strategy', grade: '國中' }, SV: { cat: 'action', accepts: ['choice', 'figure'], grade: '國中' }, SB: { cat: 'adventure', accepts: ['choice', 'figure'], grade: '國中' }
  },
  recommend: ['A', 'B', 'W', 'Y', 'X', 'V', 'Z', 'SB'],   // 「推薦」分頁放哪些玩法
  recentMax: 6,                                           // 「最近玩過」最多記幾個

  // ---------- 錯題跨玩法回來（同一個觀念換一題新的）----------
  // rate：每次出題有多少機率改出複習題；clearAfter：複習答對幾次才算清掉；max：最多記幾個觀念；
  // gap：同一局裡答錯後至少隔幾題才回來；scope：'chapter' 只從同一章找、'pack' 整份教材都可以
  review: { enabled: true, rate: 0.25, clearAfter: 2, max: 30, gap: 4, scope: 'chapter' },

  // ---------- 共用角色換裝（用勇者幣買，所有玩法都看得到）----------
  // ---------- 船塢與車庫（勇者幣互通；基本款免費，花錢買外觀）----------
  garage: {
    boat: {
      name: '🚢 船塢', slots: { hull: '🛶 船身', sail: '⛵ 船帆', flag: '🏴 帆上的圖案' },
      items: [
        { id: 'hull-wood', slot: 'hull', name: '原木船身', color: 0x8b5a2b, price: 0 }, { id: 'hull-white', slot: 'hull', name: '白色船身', color: 0xf1e4d0, price: 60 },
        { id: 'hull-blue', slot: 'hull', name: '海藍船身', color: 0x2f6fdb, price: 80 }, { id: 'hull-red', slot: 'hull', name: '紅色船身', color: 0xc0392b, price: 80 },
        { id: 'hull-black', slot: 'hull', name: '黑珍珠船身', color: 0x2b2b3a, price: 120 }, { id: 'hull-gold', slot: 'hull', name: '黃金船身', color: 0xe0a100, price: 250 },
        { id: 'sail-white', slot: 'sail', name: '白帆', color: 0xfffdf8, price: 0 }, { id: 'sail-red', slot: 'sail', name: '紅帆', color: 0xff8a8a, price: 60 },
        { id: 'sail-blue', slot: 'sail', name: '藍帆', color: 0x8fd3ff, price: 60 }, { id: 'sail-yellow', slot: 'sail', name: '黃帆', color: 0xffe27a, price: 80 },
        { id: 'sail-pink', slot: 'sail', name: '粉紅帆', color: 0xffb3cf, price: 80 }, { id: 'sail-green', slot: 'sail', name: '綠帆', color: 0xa8e6a1, price: 80 },
        { id: 'flag-anchor', slot: 'flag', name: '船錨', emoji: '⚓', price: 0 }, { id: 'flag-skull', slot: 'flag', name: '海盜旗', emoji: '🏴‍☠️', price: 40 },
        { id: 'flag-star', slot: 'flag', name: '星星', emoji: '⭐', price: 60 }, { id: 'flag-heart', slot: 'flag', name: '愛心', emoji: '💖', price: 60 },
        { id: 'flag-dragon', slot: 'flag', name: '神龍', emoji: '🐉', price: 150 }, { id: 'flag-crown', slot: 'flag', name: '王冠', emoji: '👑', price: 200 }
      ]
    },
    car: {
      name: '🏎️ 車庫', slots: { paint: '🎨 車漆', stripe: '🏁 車頂賽車條紋', deco: '✨ 車頂貼紙' },
      items: [
        { id: 'paint-red', slot: 'paint', name: '勇者紅', color: 0xe03131, price: 0 }, { id: 'paint-blue', slot: 'paint', name: '天空藍', color: 0x2f6fdb, price: 60 },
        { id: 'paint-yellow', slot: 'paint', name: '閃電黃', color: 0xf2c200, price: 60 }, { id: 'paint-green', slot: 'paint', name: '森林綠', color: 0x2ea44f, price: 60 },
        { id: 'paint-pink', slot: 'paint', name: '粉紅', color: 0xff6fa8, price: 80 }, { id: 'paint-white', slot: 'paint', name: '珍珠白', color: 0xf5f5f5, price: 80 },
        { id: 'paint-black', slot: 'paint', name: '暗夜黑', color: 0x222233, price: 120 }, { id: 'paint-gold', slot: 'paint', name: '黃金', color: 0xe0a100, price: 300 },
        { id: 'stripe-none', slot: 'stripe', name: '沒有條紋', color: null, price: 0 }, { id: 'stripe-white', slot: 'stripe', name: '白色條紋', color: 0xffffff, price: 40 },
        { id: 'stripe-black', slot: 'stripe', name: '黑色條紋', color: 0x222222, price: 40 }, { id: 'stripe-gold', slot: 'stripe', name: '金色條紋', color: 0xffd43b, price: 100 },
        { id: 'deco-none', slot: 'deco', name: '沒有貼紙', emoji: '', price: 0 }, { id: 'deco-star', slot: 'deco', name: '星星', emoji: '⭐', price: 50 },
        { id: 'deco-flame', slot: 'deco', name: '火焰', emoji: '🔥', price: 80 }, { id: 'deco-bolt', slot: 'deco', name: '閃電', emoji: '⚡', price: 80 },
        { id: 'deco-crown', slot: 'deco', name: '王冠', emoji: '👑', price: 150 }
      ]
    }
  },

  avatar: {
    render: 'parts',                         // 角色畫法：'parts'＝AI 水彩零件拼裝（試用中，沒做的零件用程式補）｜'2d'＝Canvas 2D 程式繪製｜'3d'＝原本的 three.js 3D 模型
    // 這裡賣的每一樣，都會真的穿／拿在角色身上（3D 模型和 2D 圖都一樣）；id 的後半段就是 3D 造型的名字（見 modules8.js 的 mkHero）
    slots: { outfit: '👕 衣服', hat: '🎩 帽子', glasses: '👓 眼鏡', pack: '🎒 背包', hand: '🗡️ 手上拿的', pet: '🐾 夥伴', aura: '✨ 光環' },
    items: [
      { id: 'outfit-hero', slot: 'outfit', emoji: '🦸', name: '勇者服', price: 0 },
      { id: 'outfit-uniform', slot: 'outfit', emoji: '🎒', name: '學校制服', price: 60 },
      { id: 'outfit-sport', slot: 'outfit', emoji: '⚽', name: '運動服', price: 80 },
      { id: 'outfit-robe', slot: 'outfit', emoji: '🧙', name: '魔法袍', price: 120 },
      { id: 'outfit-pirate', slot: 'outfit', emoji: '🏴‍☠️', name: '海盜裝', price: 150 },
      { id: 'glasses-round', slot: 'glasses', emoji: '👓', name: '圓框眼鏡', price: 40 },
      { id: 'glasses-square', slot: 'glasses', emoji: '🤓', name: '方框眼鏡', price: 40 },
      { id: 'glasses-sun', slot: 'glasses', emoji: '🕶️', name: '墨鏡', price: 70 },
      { id: 'pack-school', slot: 'pack', emoji: '🎒', name: '書包', price: 60 },
      { id: 'pack-wings', slot: 'pack', emoji: '🪽', name: '小翅膀', price: 150 },
      { id: 'hat-cap', slot: 'hat', emoji: '🧢', name: '棒球帽', price: 50 },
      { id: 'hat-party', slot: 'hat', emoji: '🥳', name: '派對帽', price: 40 },
      { id: 'hat-straw', slot: 'hat', emoji: '👒', name: '草帽', price: 60 },
      { id: 'hat-bow', slot: 'hat', emoji: '🎀', name: '蝴蝶結', price: 40 },
      { id: 'hat-top', slot: 'hat', emoji: '🎩', name: '紳士帽', price: 50 },
      { id: 'hat-grad', slot: 'hat', emoji: '🎓', name: '學士帽', price: 80 },
      { id: 'hat-helm', slot: 'hat', emoji: '⛑️', name: '冒險頭盔', price: 90 },
      { id: 'hat-crown', slot: 'hat', emoji: '👑', name: '小王冠', price: 150 },
      { id: 'hand-umb', slot: 'hand', emoji: '🌂', name: '小雨傘', price: 30 },
      { id: 'hand-lan', slot: 'hand', emoji: '🏮', name: '燈籠', price: 50 },
      { id: 'hand-sword', slot: 'hand', emoji: '🗡️', name: '小短劍', price: 70 },
      { id: 'hand-shield', slot: 'hand', emoji: '🛡️', name: '小圓盾', price: 70 },
      { id: 'hand-wand', slot: 'hand', emoji: '🪄', name: '魔法杖', price: 110 },
      { id: 'pet-chick', slot: 'pet', emoji: '🐣', name: '小雞', price: 40 },
      { id: 'pet-cat', slot: 'pet', emoji: '🐱', name: '小貓', price: 80 },
      { id: 'pet-dog', slot: 'pet', emoji: '🐶', name: '小狗', price: 80 },
      { id: 'pet-owl', slot: 'pet', emoji: '🦉', name: '貓頭鷹', price: 120 },
      { id: 'pet-dragon', slot: 'pet', emoji: '🐉', name: '小龍', price: 220 },
      { id: 'aura-gold', slot: 'aura', emoji: '🌟', name: '金色光環', price: 100, color: '#ffcf3a' },
      { id: 'aura-blue', slot: 'aura', emoji: '💠', name: '藍色光環', price: 100, color: '#4cc3ff' },
      { id: 'aura-pink', slot: 'aura', emoji: '🌸', name: '粉紅光環', price: 100, color: '#ff7fc8' },
      { id: 'aura-green', slot: 'aura', emoji: '🍀', name: '森林光環', price: 100, color: '#5be08a' }
    ]
  },

  // ---------- 7 種新玩法（modules9.js）----------
  shop:    { customers: 10, queue: 3, pay: [20, 40], tip: 10, lvUp: [80, 200, 360], patienceMul: 1.2 },   // W 經營小店：一天幾位客人、排隊顯示幾位、商品價格範圍、連對小費、店升級門檻（營業額）、耐心＝每題限時×patienceMul
  sandbox: { questions: 10, cols: 12, rows: 12, height: 8, reward: 3, colorChance: 0.45, saveKey: 'build3d' },   // X 沙盒建造（3D）：一局答幾題、地面寬×深（格）、最多疊幾層、答對一次拿幾塊積木（純色方塊給兩倍）、答對拿到純色方塊的機率、作品存檔名稱（會一直保留）
  dress:   { questions: 9, hangers: 3, unlockEvery: 3 },                         // Y 換裝秀：一局幾題、每輪幾個衣架、連對幾題把身上那件「永久收進衣櫃」
  cards:   { deckSize: 6, hand: 3, enemyHp: 7, playerHp: 100, enemyAtk: 8, teachAtkMul: 0.6, intents: [[1, '⚔️ 攻擊'], [1.6, '💥 重擊'], [0, '🛡️ 防禦']],
             pool: [['slash', '⚔️', '斬擊', '造成 1 倍傷害', 1], ['heavy', '🔨', '重擊', '造成 1.8 倍傷害，但這回合被打會多痛 50%', 1.8], ['guard', '🛡️', '鐵壁', '擋下這回合的攻擊', 0],
                    ['heal', '💚', '治療', '回復 30% 體力', 0], ['focus', '🔆', '蓄力', '下一張攻擊牌 2 倍', 0], ['pierce', '🗡️', '穿刺', '1.3 倍傷害、無視防禦', 1.3],
                    ['drain', '🩸', '吸血', '0.8 倍傷害並回復同樣體力', 0.8], ['swift', '💨', '連擊', '0.6 倍傷害，還能再出 1 張牌', 0.6]] },   // Z 卡牌對戰：牌組張數、手牌、魔王要被打幾「單位」、你的血量、魔王攻擊力、教學模式攻擊力倍率、魔王招式［倍率, 名稱］、卡池［代號, 圖示, 名稱, 說明, 傷害倍率］
  tower:   { waves: 3, perWave: [5, 7, 9], hpMul: [1, 1.4, 1.9], speed: [9, 11, 13], gap: 2.2, castle: 10, slots: 6, maxLv: 3, dps: [0, 1.0, 1.7, 2.6], range: 34, optTime: 1.4 },  // TD 塔防：幾波、每波怪數、每波血量倍率、怪速度（畫面寬 %／秒）、出怪間隔秒、城堡血量、塔位數、最高等級、每級每秒傷害、射程（%）、選項限時＝每題限時×optTime
  survive: { players: 12, lives: 3, teachLives: 3, count: 6, teachCount: 10, aiSkill: [0.75, 0.55], rounds: 40, duelStreak: 5, settle: 0.55 },   // SV 生存淘汰：總人數（含你）、你答錯幾次出局、倒數秒數、電腦答對率［第一回合, 之後穩定］、最多幾回合（超過就算沒能成為唯一生存者）、一對一時你連對幾次電腦就失誤、電腦倒數最後幾秒才站定
  story:   { bossQ: 3, helperElim: 1 }                                                // SB 劇情分支：魔王戰幾題、救過小狐狸可刪去幾個錯誤選項
};
