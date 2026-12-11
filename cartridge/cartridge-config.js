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
  race:     { goal: 10, ai: [0.95, 1.05, 1.15], nitro: 1.6, nitroT: 0.35, spinMul: 0.35, spinT: 0.2, timeMul: 0.6, teachSlow: 1.6, band: [0.12, 0.7, 1.5], mood: [0.65, 1.25] },  // I 賽車：加速板數、電腦車速度倍率、噴射倍率、噴射時間（× 每塊間隔）、打滑速度倍率、打滑時間、間隔＝每題限時×timeMul；band＝橡皮筋［強度（每差一塊加速板改變多少）, 最慢倍率, 最快倍率］、mood＝電腦車隨機快慢範圍
  zombie:   { total: 10, maxOnField: 3, gap: 3, slowMul: 2, rage: 2.5, rageMul: 2.6, lunge: 6 },   // J 殭屍：總數、同時最多幾隻、出現間隔秒、走完全程＝每題限時×slowMul；答錯：暴衝秒數、暴衝速度倍率、往前跳幾 %
  redlight: { questions: 8, walk: 7, greenMin: 3, greenMax: 6, warn: 1, teachWarn: 2, red: 2.2 },  // K 木頭人：幾個題目路牌（隨機距離出現）、走路速度（全程 100）、綠燈秒數範圍、「一二三」預告秒數（教學模式較長）、紅燈秒數
  climb:    { goal: 10, slip: 1, gap: 3, spiderMul: 1.3, timeMul: 0.6 },   // L 爬升：爬幾格過關、判斷錯滑幾格、蜘蛛一開始在下面幾格、蜘蛛爬一格秒數＝每題限時×timeMul×spiderMul
  monopoly: { rounds: 15, cash: 1500, pass: 200, price: 150, priceStep: 12, rentRate: 0.4, upCost: 0.5, maxLv: 3, chance: 150, chest: [50, 150], aiBuy: 0.75, aiSkill: 0.6 },  // M 大富翁：回合、起始金、過起點獎金、地價、過路費比例、加蓋費比例、最高層數、機會格獎金、寶箱範圍、電腦買地機率、電腦答對率
  escape:   { rooms: 3 },                                             // N 密室：幾個房間（每間 3 張紙條）
  koi:      { size: 8, goal: 10, maxLen: 8, tick: 0.38, tickTeach: 0.6 },  // O 錦鯉：池子格數、吃幾朵過關、最長幾節、每格秒數
  islands:  { count: 4, perIsle: 3, need: 2, bossQ: 4, bossNeed: 3 }, // P 群島：幾座島、每島幾題、答對幾題拿島章、魔王島題數與門檻
  explore:  { w: 11, h: 9, pages: 7, monsters: 2, monStep: 1.1, monStepTeach: 1.8, wander: 0.25, inv: 2 },  // Q 撿書頁：地圖寬高、書頁數、執念魔數量、走一步秒數（牠會慢慢追你）、亂走機率、被抓後無敵秒數（被抓：扣血＋搶走一頁）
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
  runner3d: { gates: 10, spawn: 60, timeMul: 0.7, jumpV: 9, grav: 24, obsGap: 2.2, obsDmg: 40 },  // H 3D 跑酷：看板數、看板出現距離、看板跑到面前時間（× 每題秒數）、跳躍力、重力、柵欄最短間隔秒、撞柵欄扣血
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
  capture: { bestOf: 3, shardsNeeded: 3 }
};
