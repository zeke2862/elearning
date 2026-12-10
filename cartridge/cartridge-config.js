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
  seal:    { questions: 10, eliminate: 1 },              // B 四選一封印：一局題數、刪去法次數
  puzzle:  { size: 3 },                                  // C 機關拼圖：3×3＝答對 9 題
  match:   { pairs: 5, boards: 2 },                      // F 連連看：每盤幾對、幾盤
  runner:   { gates: 10, rockGap: 2.4, rockDmg: 40, timeMul: 0.6 },   // H 跑酷：看板數、石頭間隔秒、撞石頭扣血、看板跑過來的時間（× 每題秒數）
  race:     { goal: 10, ai: [0.55, 0.75, 1.0], teachSlow: 1.6 },      // I 賽車：答對幾題到終點、三台電腦車速度（× 每題秒數）、教學模式電腦變慢
  zombie:   { total: 10, maxOnField: 3, gap: 3, slowMul: 2 },         // J 殭屍：總數、同時最多幾隻、出現間隔秒、走路變慢倍率
  redlight: { goal: 20, stepOk: 2, stepWrong: 1, redBack: 1, greenMin: 5, greenMax: 9, red: 2.5 },  // K 木頭人：終點步數、答對前進、答錯後退、紅燈亂動後退、綠燈秒數範圍、紅燈秒數
  climb:    { goal: 10, slip: 1, timeMul: 0.6 },                      // L 蜘蛛絲：爬幾格到頂、答錯滑幾格、是非題時間倍率
  monopoly: { rolls: 10 },                                            // M 大富翁：回合數
  escape:   { locks: 3 },                                             // N 密室：幾道鎖（每道 3 題）
  koi:      { size: 8, goal: 10, maxLen: 8, tick: 0.38, tickTeach: 0.6 },  // O 錦鯉：池子格數、吃幾朵過關、最長幾節、每格秒數
  islands:  { count: 4, perIsle: 3, need: 2, bossQ: 4, bossNeed: 3 }, // P 群島：幾座島、每島幾題、答對幾題拿島章、魔王島題數與門檻
  explore:  { w: 11, h: 9, pages: 7, monsters: 2, monDmg: 80, monStep: 0.9, monStepTeach: 1.6 },  // Q 撿書頁：地圖寬高、書頁數、執念魔數量、碰到扣血、走一步秒數
  multi:    { boards: 6, cards: 6, minRight: 2, maxRight: 4, timeMul: 0.5 },   // R 多選：幾盤、每盤幾張卡、算對的卡幾張、限時倍率（× 每題秒數 × 卡數）
  maze:     { size: 7, minQ: 6, maxQ: 10 },                             // S 答案迷宮：迷宮邊長（格）、岔路題數下限／上限
  cultivate:{ realms: ['練氣', '築基', '金丹', '元嬰', '化神', '合體', '大乘', '飛升'], need: 30, perOk: 6, perCombo: 2, perWrong: 4, trialLen: 3, trialTime: 0.7, failKeep: 0.6, goal: 2 },  // T 修仙：境界名、修為上限、答對＋修為、連對加成、答錯扣、雷劫題數、雷劫限時倍率、失敗保留比例、本關要突破幾次
  restore:  { goal: 10, guiltMax: 5, dirtyBack: 1 },                  // U 恢復真身：清幾次恢復、愧疚上限、答錯變髒幾格
  rpg: {                                                              // D 養成對戰：職業、成長、魔王、經驗、裝備（+%）
    classes: {
      paladin:   { name: '聖騎士', emoji: '🛡️', hp: 1300, atk: 45, def: 30, desc: '血厚防高；被打有機會格擋一半傷害' },
      assassin:  { name: '刺客',   emoji: '🗡️', hp: 900,  atk: 60, def: 15, desc: '攻擊高；答對有機會爆擊 2 倍' },
      berserker: { name: '狂戰士', emoji: '🪓', hp: 1100, atk: 55, def: 15, desc: '答錯被打時會狂怒回血' },
      mage:      { name: '大魔導士', emoji: '🔮', hp: 850, atk: 50, def: 15, desc: '每連對 3 題放一次大魔法' }
    },
    growHp: 60, growAtk: 4, growDef: 2, bossAtk: 110, bossDef: 18, hitsToWin: 8,
    critRate: 0.3, blockRate: 0.35, rageHeal: 0.06, mageBurst: 2.5,
    expWin: 30, expPerOk: 3, expNeed: 60, gearVal: [5, 10, 18, 30]
  },
  shooter: { waves: [5, 5], speed: 5, speedStep: 1.25, teachSlow: 0.5, spawnGap: 2.6 },  // G 射擊：每波敵人數、下降速度（畫面高度 %／秒）、每波加快倍率、教學放慢、出怪間隔秒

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
