// =============================================================
// 輸入法卡帶：所有可以調的數字都在這裡（改這個檔就好，不用動程式）
// =============================================================
window.TYPING_CONFIG = {
  // 檢定目標：英文 WPM、中文「每分鐘字數」都以 30 為合格線
  goalSpeed: 30,

  // 盲打等級的預設（依教材自動選，玩家仍可自己改）
  //   show＝顯示螢幕鍵盤＋手指位置　onerror＝打錯才閃一下鍵盤　hide＝完全隱藏
  blindDefault: { keys: 'show', words: 'onerror', sentences: 'hide', articles: 'hide', menu: 'onerror' },
  blindFlashMs: 1600,          // 「打錯才提示」時，鍵盤亮多久（毫秒）

  // 星等：過關後依正確率給星
  stars: { three: 95, two: 85 },   // 正確率 ≥95% 三星、≥85% 兩星、過關一星
  coinsPerScore: 0.1,              // 分數 × 這個值 ＝ 拿到的勇者幣

  parkour: { seconds: 90, hearts: 3, startSpeed: 110, speedUpPerSec: 0.9, gapSec: [2.6, 1.5] },
  tower:   { castleHp: 10, waves: [5, 7, 9, 11, 1], walkSec: [16, 11], bossWords: 3 },
  cards:   { playerHp: 30, enemies: [ { name: '史萊姆王', icon: '🟢', hp: 24, atk: [3, 5], every: 7 },
                                       { name: '石像鬼',   icon: '🗿', hp: 34, atk: [4, 7], every: 6.5 },
                                       { name: '暗黑龍',   icon: '🐲', hp: 48, atk: [5, 9], every: 6 } ] },
  shop:    { seconds: 100, seats: 3, patienceSec: [16, 10], reputation: 3, goal: [120, 200, 280] },
  survival:{ classmates: 9, rounds: 6, errorsOut: 4, slackStart: 2.0, slackEnd: 1.25, aiWpm: [12, 42] },

  // 輸入法檢定（看打題庫）：題目在 exam-bank.js，和學校英文／中文看打網頁同一套
  //   seconds＝預設考試時間；choices＝學生可以選的時間（秒）
  //   articleSeconds＝新玩法選「文章段落」時，有計時的玩法（跑酷、小店）改成玩這麼久
  exam: { seconds: 600, choices: [180, 300, 600], articleSeconds: 600 },

  // 檢定之路：每一關多久、要多快、正確率多少才過關
  road: {
    en: [
      { id: 'keys',      name: '鍵位',     seconds: 60,  pass: 10, acc: 90, blind: 'show' },
      { id: 'words',     name: '單字',     seconds: 60,  pass: 18, acc: 90, blind: 'onerror' },
      { id: 'sentences', name: '句子',     seconds: 90,  pass: 24, acc: 92, blind: 'hide' },
      { id: 'articles',  name: '文章看打', seconds: 600, pass: 30, acc: 90, blind: 'hide' }
    ],
    zh: [
      { id: 'chars',     name: '常用字',   seconds: 60,  pass: 10, acc: 90, blind: 'show' },
      { id: 'words',     name: '詞語',     seconds: 60,  pass: 18, acc: 90, blind: 'onerror' },
      { id: 'clauses',   name: '短句',     seconds: 90,  pass: 24, acc: 92, blind: 'hide' },
      { id: 'articles',  name: '文章看打', seconds: 600, pass: 30, acc: 90, blind: 'hide' }
    ]
  },

  // 原本的五款打字遊戲（相對於 typing-cartridge 資料夾的位置）
  // 卡帶不在 elearning 網站裡時（例如單獨試玩），會改開 onlineBase 上的同一個檔案
  onlineBase: 'https://zeke2862.github.io/elearning/',
  classics: [
    { id: 'god',    icon: '🧘', name: '打字修仙傳（簡易版）', path: 'God/index-simple.html',          lang: '英文／中文', desc: '武俠闖關，無 F/J 防禦、無大招，專心打字' },
    { id: 'zombie', icon: '🧟', name: '末日生存',             path: 'COMPUTER/zombie/index.html',     lang: '英文／中文', desc: '殭屍來襲，打字擊退；中文可用內建拼音輸入' },
    { id: 'ztype',  icon: '🚀', name: '射擊（TypeStrike）',   path: 'COMPUTER/ztype/index.html',      lang: '英文／中文拼音', desc: '太空打字射擊，打中敵艦上的字' },
    { id: 'etp',    icon: '📋', name: 'ETP 英打檢定',         path: '英打測試36線上功能.html',         lang: '英文', desc: '4 篇固定文章、正式評分' },
    { id: 'agent',  icon: '🕵️', name: '鍵位特工：最後的防火牆', path: 'Cells/鍵位特工-8線上功能.html', lang: '英文', desc: '塔防打字，從鍵位一路練到大小寫符號' }
  ]
};
