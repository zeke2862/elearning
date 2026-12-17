# 部門/90-休息小遊戲（答題中場放鬆）
版本 v1.5｜2026-10-31｜v1.5：§9 加入倉庫番附件；v1.4：§9 加入疊樓小遊戲附件；Eric 10-21 拍板規則；v1.1 加入跳棋、翻牌對對碰、上樓梯、下樓梯；v1.2 加入暗棋、象棋、撿紅點；v1.3 加入打地鼠、抽鬼牌、排七（共 17 款），控制器 v1.5：解鎖／每款每日回數／遊戲圖鑑／最佳成績／單人樓梯／deferred＋poll（見 §11，整合經驗見部門/90 附件：整合經驗）

## 1. 這是什麼
學生每答 10 題（或連續答對 5 題）後，隨機跳出「某一款小遊戲的某一種玩法」讓他放鬆；一局決勝負，贏了拿寶箱或關卡獎勵。
**所有遊戲都可以直接使用，不用再請 Eric 另外附檔案。** 檔案都在 SKILL 的 `assets/minigames/`（與 references 同層）。

## 2. 規則（Eric 10-21 拍板）
1. 每答 N 題（預設 10）或連續答對 M 題（預設 5），先到先觸發，隨機抽「一款遊戲＋一種玩法」。
2. 一次一局，一局決勝負。
3. 平手 → 再玩一局；**連續平手，電腦失誤率提高**（每次 +0.25，上限 0.9）。贏、輸都會把連續平手歸零。
4. 贏 → 寶箱或關卡獎勵（由各遊戲自己決定怎麼發，見 §5）。輸或放棄 → 沒有獎勵，回去答題。
5. 之後會陸續增加小遊戲：照 §6 的步驟加。

## 3. 目前的小遊戲（17 款）
| id | 遊戲 | 玩法（variant） | 一局約 |
|---|---|---|---|
| go9 | 九路圍棋 | std | 5～10 分 |
| gomoku9 | 九路五子棋 | black／white（玩家執黑／白） | 2～5 分 |
| reversi | 黑白棋 | black／white | 4～8 分 |
| hexxagon | 六角寶石戰 | small37／random37／classic／square7／open61 | 3～8 分 |
| snake | 貪吃蛇對決 | 6-on／6-off／10-on／10-off（盤面大小＋有無邊界） | 1～2 分 |
| catmouse | 貓抓老鼠大迷宮 | std | 2～4 分 |
| minesweeper | 踩地雷 | 6,6,5／6,6,8／9,9,10 | 1～5 分 |
| checkers | 跳棋（2 人，你 vs 電腦） | 6（每人 6 顆）／10（每人 10 顆） | 5～12 分 |
| memory | 翻牌對對碰（輪流翻牌，比誰配對多） | 4x4／6x6 | 2～5 分 |
| banqi | 暗棋（你 vs 電腦） | me（你先手）／ai（電腦先手） | 5～12 分 |
| xiangqi | 象棋（你 vs 電腦） | red（你執紅先手）／black（你執黑） | 10～25 分（偏長） |
| pickupred | 撿紅點（紙牌，比紅點總分） | 2／3／4（人數，你＋電腦） | 3～6 分 |
| upstairs | 上樓梯大對決（你 vs 電腦同組樓梯） | std／heal（踩一般樓梯補血）（遊戲區解鎖後另有 solo 單人挑戰） | 1～3 分 |
| downstairs | 下樓梯大對決 | std／heal（遊戲區解鎖後另有 solo 單人挑戰） | 1～3 分 |
| whack | 打地鼠（你左電腦右，同樣的地鼠，比分數） | std（20 秒，時間說明用 timeText「約 20 秒」） | 0.5 分 |
| oldmaid | 抽鬼牌（你＋2 電腦） | std | 3～6 分 |
| sevens | 排七（4／3 人） | 4／3 | 4～8 分 |
電腦強度 level：easy／normal／hard，預設 normal（低年級建議 easy）。
各遊戲「電腦失誤率 err」的做法：棋類＝有 err 機率改走隨機合法步；翻牌＝電腦忘牌、漏配對的機率拉高到至少 err；樓梯＝電腦有 err 機率亂按方向。
注意：上、下樓梯和貓抓老鼠是即時反應遊戲，要用鍵盤或手機按鈕，低年級或觸控板環境先用 easy；樓梯雙方出局時比層數，層數相同才算平手（很少見）。
暗棋電腦失誤＝有 err 機率改走隨機合法步（或隨機翻棋）；象棋同樣。象棋最強度「專家」不開放（太慢），強度對照：easy→簡單、normal→中等、hard→困難。
撿紅點電腦失誤＝有機率隨機出牌／隨機選配對（另外 easy 本身有 35%、normal 有 10% 的失誤）；3、4 人時要「分數最高」才算贏，並列第一算平手（重玩）。
象棋有「步數上限」（雙方合計 200 步），超過就比子力：差距 15 分以內算平手，否則子力多的贏。
跳棋有「回合上限」（6 顆 80 回合、10 顆 110 回合），超過就比誰的棋子離終點比較近，避免雙方卡住玩不完。

## 4. 怎麼接進一款遊戲（工程 5 步）
1. 把 `assets/minigames/relax-break.bundle.js` 放進遊戲資料夾（遊戲本體已內嵌在裡面，單一檔案）。
2. 頁面載入它：`<script src="relax-break.bundle.js"></script>`。
3. 初始化（參數放進 game-config.js，不要寫死）：
```js
RelaxBreak.init({
  every: 10, streak: 5, level: 'easy', unlockWins: 3, dailyLimit: 2, storageKey: 'hy_relax_v1',
  rewards: {
    chest: function(ctx){ /* 發這款遊戲自己的寶箱 */ return '寶箱 +1'; },
    stage: function(ctx){ /* 發關卡獎勵 */ return '過關獎勵：金幣 +50'; }
  },
  onStart: function(){ /* 暫停答題計時 */ },
  onEnd:   function(info){ /* 恢復計時、出下一題 */ }
});
```
4. 每題答完、要出下一題之前呼叫：`if (RelaxBreak.answered(isCorrect)) return;`　回傳 true＝休息開始，先別出題，等 onEnd 再出。
   關卡制、波次制（不能在作答中途打斷）改用 `deferred:true`：answered 只計數，在關卡／波次開始前呼叫 `RelaxBreak.poll()`（true＝已彈出，等 onEnd 再繼續）。
5. 看 `assets/minigames/demo/relax-demo.html` 有完整可跑的範例。測試用網址：`?every=2&force=hexxagon:classic&lv=easy`。

常用設定：`rewardMode`（random／chest／stage）、`chestWeight`、`games`（限定哪些遊戲／玩法）、`allowSkip`、`countCorrectOnly`、`canTrigger`、`errStep`、`errMax`、`baseUrl`（改讀外部 games 檔）。完整清單看 relax-break.js 的 DEFAULTS。

## 5. 預設假設（Eric 沒明說，我先這樣定；可改）
- 不管答對答錯，每答一題都算「連續答題」一次（`countCorrectOnly:false`）。
- 寶箱／關卡獎勵預設各 50% 隨機；實際內容由各遊戲 rewards.chest／rewards.stage 自己發（符合「一款遊戲一種錢、一套價目」，部門/20）。
- 允許「先不玩」，視為沒贏、沒獎勵（可用 allowSkip:false 關掉）。
- 休息時間不算進答題時間指標（答題總時間、答對率排行）；onStart 暫停、onEnd 恢復計時。
- 休息期間鍵盤輸入被控制器擋住，不會打到後面的答題畫面。

## 6. 新增一款小遊戲（Eric 之後給新遊戲時照做）
1. 在遊戲 html 開頭放「RB 嵌入協定」區塊（照任一現有 games/*.html 最上面那段複製）。
2. 嵌入模式（RB.embed）時：略過選單與教學、依 RB.v 設玩法、RB.lv 設強度、RB.err 當「電腦隨機亂走的機率」；一局結束呼叫 `RB.done('win'|'lose'|'draw', info)`，不要顯示自己的重玩／回選單按鈕。
3. 放進 `assets/minigames/games/`，在 relax-break.js 的 REGISTRY 加一筆（id、file、name、emoji、mins、rule、variants）。
4. 執行 `python3 build_bundle.py` 重新打包，用 `demo/relax-demo.html?force=新id:玩法` 測：贏、輸、平手（連續平手 err 會變大）各跑一次。
5. 更新本檔 §3 表格、版本 +0.1。

## 7. 嵌入協定（給工程看的細節）
- 父頁用 iframe 載入遊戲（內嵌 srcdoc 或 baseUrl+檔名）；設定由 iframe 的 `name="RB:embed=1&id=..&v=..&lv=..&err=.."` 傳入（單獨開檔時 `?embed=1&...` 也行）。
- 遊戲結束：`parent.postMessage({source:'relax',type:'result',id,result,info},'*')`；控制器檢查 `e.source` 是這個 iframe 且 id 相符才收。
- err 是 0～1 的數字：電腦每步有 err 的機率改走隨機合法步。

## 8. 實測狀況（如實）
- v1.2 新增三款已測：載入無錯誤；暗棋亂走玩家玩到「連續 40 步無翻吃」正確回報平手；象棋用步數上限驗證了「平手」「判負（子力少）」回報、以及你執黑時電腦先手與棋盤翻轉；撿紅點 2／3／4 人整局玩完都有回報（得分加總＝210）。未測：暗棋、象棋的「你贏」自然路徑（象棋將死、暗棋吃光）、手機觸控。
- v1.1 新增四款已測：載入無錯誤；翻牌 4x4／6x6 玩家贏；跳棋贏／輸（含 10 顆）、一整局玩到電腦獲勝；上、下樓梯玩家不動時正常判輸並回報。未測：樓梯「贏」「平手」的自然路徑（只在程式裡確認回報邏輯）、跳棋回合上限、手機觸控。
- 已測（Chromium 無頭瀏覽器）：前七款遊戲載入無錯誤；控制器流程（計數、略過、贏的獎勵、連續平手升 err、輸、放棄）；打包檔；貪吃蛇平手；五子棋 err=1 可贏、err=0 hard 不會贏；黑白棋、六角寶石戰（四種盤面）、貓抓老鼠、踩地雷有跑出結果。
- 未測：真實手機觸控、圍棋「贏」的路徑、六角寶石 open61 與圍棋長局、各棋類「平手」的完整收尾。上線前請 2～3 位學生真機試玩。
- 原始 gomoku9.html 有啟動錯誤（resize 在棋盤建立前就畫圖），本版已修（先 newGame 再 resize）。
- 其他小遊戲只動了「嵌入模式」與結束回報，單獨開啟時行為與原檔相同。

## 9. 相關文件
- `references/dept-90-tower-bloxx-build-notes.md`：疊樓小遊戲（都市摩天樓）的玩法、製作心得與成品（檔案 `assets/minigames/standalone/tower-bloxx.html`，獨立檔，不在 17 款清單內）。
- `references/dept-90-sokoban-build-notes.md`：倉庫番（推箱子）的玩法、Eric 拍板（不要看示範、不要星等）、製作心得與驗證流程（成品 `assets/minigames/standalone/sokoban.html`，原始碼與重建工具 `assets/minigames/sokoban-src/`；獨立檔，尚未接 RB 嵌入協定）。
- `references/dept-90-go9-build-process.md`：Eric 提供的九路圍棋（go9.html）製作流程，做棋類小遊戲、驗證規則、交付習慣時參考；內含 go9 自己的 URL 參數與 postMessage 介面（休息小遊戲用的是 RB 嵌入協定，不是那一套）。

## 10. 避雷
- 休息期間要暫停答題計時，否則會被算成「答很久」。
- 不要把控制器的獎勵寫成固定金額；一律走各遊戲的 rewards 與 game-config.js。
- 長局遊戲（圍棋、象棋、跳棋 10 顆、六角寶石大盤）不適合低年級或課堂時間緊的場合，用 `games` 設定篩掉。

## 11. v1.7 新增規則與功能（Eric 10-22 拍板；控制器 v1.5）
- 年級：選定範圍的最高冊數，2 冊 1 年級（1-2 冊＝1 … 11-12 冊＝6）。各年級清單：1＝打地鼠、下樓梯、翻牌、貓抓老鼠；2＝黑白棋、貪吃蛇、上樓梯、翻牌；3＝五子棋、黑白棋、跳棋、翻牌；4＝五子棋、暗棋、Hexxagon、撿紅點、抽鬼牌、排七；5＝五子棋、象棋、暗棋、撿紅點、排七、踩地雷；6＝全部＋圍棋。Hexxagon 不給 open61。翻牌只用 4×4。
- 解鎖：「同一款」贏電腦 3 次（unlockWins:3）→ 首頁「🎮 遊戲區」可直接玩，不看冊數。遊戲區每一款每天各 2 回（dailyLimit，逐款計算）。進度存 localStorage（storageKey 'hy_relax_v1'，各練習共用）。
- 電腦強度：每款各自、一律從最簡單開始。d = min(1, 勝場/12) × (0.5 + 0.5×勝率)；d<0.3 easy、<0.7 normal、否則 hard；err = 0.3×(1−d)。
- 遊戲區＝圖鑑：全部遊戲都列出；未解鎖灰色＋🔒「贏 N／3」，點一下看玩法；已解鎖顯示「剩 N 回」，今天玩滿顯示「今天玩滿」。每款顯示勝／局；REGISTRY 有 best 的遊戲顯示最佳成績（打地鼠＝最高分；上、下樓梯單人＝最佳層數），破紀錄顯示「🌟 新紀錄！」。
- 上、下樓梯解鎖後在遊戲區變單人挑戰（variant solo，REGISTRY 以 solo:true 標示，不進隨機池）：只有玩家，層數越多速度越快（上 30＋層×2.5、下 42＋層×2.5，封頂 150）；結果用 RB.done('score', 層數)。
- REGISTRY 可用欄位：timeText（時間說明，如「20 秒」，優先於 mins）、best:{unit,solo}、variant 的 rule（玩法專屬說明）。
- 控制器 v1.5：init 的 deferred:true 與 RelaxBreak.poll()。
- 暗棋盤面上方有「大→小」棋子次序與吃子規則；撿紅點有教學提示（兩張加起來等於 10；10、J、Q、K 要配一模一樣的）。
- 排七修正：玩家在 AI 出牌 0.9 秒內操作會雙出牌——用 humanReady 旗標擋住。

## 12. 實測狀況（v1.7 補充，如實）
- 已測（無頭 Chromium）：三款新遊戲載入無錯誤；遊戲區圖鑑（未解鎖／已解鎖／玩滿）、每款每天 2 回、上下樓梯單人挑戰與最佳成績、勝利後獎勵、deferred＋poll 的關卡／波次之間彈出。
- 未測：真實手機觸控、整局人工遊玩、暗棋與撿紅點的完整對局（只確認畫面提示）。上線前請 2～3 位學生真機試玩。
