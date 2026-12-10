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
