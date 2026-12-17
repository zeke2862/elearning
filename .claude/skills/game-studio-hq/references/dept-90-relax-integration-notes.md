# 部門/90 附件：休息小遊戲整合經驗
版本 v1.0｜2026-10-22｜從勇者試煉（EKEWEN）、生詞大挑戰（ESHENGCI 有怪物版）、生字 TypeStrike（ESHENGZI）三個練習整合實作整理。規則本體看 dept-90-relax-minigames.md；這份只記「怎麼接、踩過的坑、怎麼測」。

## 1. 三種練習的接法
| 練習 | 答題單位 | 彈出時機 | 寶箱 | 關卡獎勵 |
|---|---|---|---|---|
| 勇者試煉 | 每題 | 每題後（go 流程） | 金幣 +40 | 對怪獸一次雙倍魔法傷害（怪獸已倒則金幣 +20） |
| 生詞大挑戰 | 每個拼對／拼錯 | 關卡之間（deferred＋poll） | 多抽 1 隻怪物（召喚儀式；在 onEnd 依 info.rewardType 執行） | 生命 +1（滿命改 BONUS 抽卡） |
| 生字 TypeStrike | 每次選答案／被敵艦撞到 | 每一波之間（deferred＋poll） | 生命 +1（滿命改加分數） | 下一波敵艦少 4 艘 |
共通：onStart 暫停背景音樂與語音；onEnd 還原；info.zone 為真（遊戲區）時不給獎勵、不走續玩流程。

## 2. 接入通則
1. 載入 relax-break.bundle.js，RelaxBreak.init（參數：every 10、streak 5、level easy、unlockWins 3、dailyLimit 2、storageKey 'hy_relax_v1'）。
2. 每個「作答結果」呼叫 answered(ok)。不能打斷作答的遊戲用 deferred:true＋poll()：把原本的 nextLevel／startWave 改名，新入口先 rbHold(cont)；彈出時把 cont 存起來，onEnd 再執行。
3. 彈出前 configure({games: 年級清單})；遊戲區用 6 年級清單。年級＝練習範圍最高冊數（含補課預習加入的課）。常錯題模式用「錯題所在最高冊」。
4. 開新局呼叫 RelaxBreak.reset()。
5. 首頁加「🎮 遊戲區」按鈕 → openZone()。
6. 波次制遊戲新增一個 state（如 MINI），遊戲迴圈把它當暫停處理，避免畫面與計時繼續跑。
7. 修改控制器後：python3 build_bundle.py 重新打包，再把 bundle 複製到各練習資料夾。

## 3. 題庫一輪不重複＋補課／預習
- 一輪內每題只出一次（used 集合）；題庫全部出完才算一輪，顯示「第 N 輪」。
- 答完一輪、勇者還活著 → 自動多加一課：先往前補課（一課課加到第 1 冊第 1 課），補完再往後預習（加到最後一課）。加課後重算題庫、最高冊數與年級。
- 課別索引陷阱：勇者試煉的 sel 第二個值是「陣列索引（0 起算）」，不是課號；課號是 BOOKS[b][i].lesson。生詞是 BOOKS[bi].L[li]，TypeStrike 是 CHAR_BOOKS[bi].lessons[li]，動手前先讀資料結構。
- 找 min／max 時用「全課文清單的全域順序」，再 ±1。
- 常錯題模式不做補課預習（維持加權出題）。
- 簡單版（2 字詞）小範圍會每 1～2 關就補一課，屬預期；想放慢可把觸發條件改成「題庫剩餘 < 門檻」的比例。

## 4. 內嵌新遊戲的坑
- 一律要有 RB 嵌入協定（name='RB:embed=1&id=..&v=..&lv=..&err=..'；結束 postMessage {source:'relax',type:'result',id,result,info}）；一局結束呼叫 RB.done，不顯示自己的重玩鈕。
- 即時反應遊戲（樓梯、打地鼠、貓抓老鼠）低年級先用 easy。
- 時間說明若遊戲不到 1 分鐘，REGISTRY 用 timeText，不要用 mins 湊（曾出現「20 秒對戰（約 1 分鐘）」說明矛盾）。
- 暗棋要在盤面提供棋子大小次序；撿紅點要有教學提示，學生才看得懂。

## 5. 測試方式（無頭 Chromium＋python3 -I）
- Playwright 開 file:// 練習頁；測試資料夾要複製資料檔（character-books-data.js、style.css、monsters.js）；開始遊戲後選課畫面會消失，每個情境都要 reload。
- 預寫 localStorage hy_relax_v1（wins／day／plays／games{id:{p,w,b}}）驗證圖鑑、每款每天 2 回、單人樓梯與最佳成績。
- 驗證獎勵：進 iframe 執行 RB.done('win','100')，檢查獎勵卡與 onEnd 後狀態（生命、敵艦數、#rit 抽卡是否顯示）；用 configure({rewardMode:'chest'|'stage'}) 兩種都測。
- 驗證補課預習：直接迴圈呼叫出題函式直到輪數增加，檢查加入的課與年級。
- 不要一次輸出巨量內容到工具結果（曾因傾印整個題庫而爆量）。

## 6. 已整合的練習遊戲紀錄（待回寫到 科目/國文/泰北版/遊戲紀錄）
- 勇者試煉（EKEWEN，index.html，12 冊）：小遊戲＋遊戲區、題目一輪不重複＋補課預習。
- 生詞大挑戰（ESHENGCI\有怪物\index.html，最新版；index.html、生詞無限版、生詞-跨冊與錯誤 為舊版未改）：小遊戲＋補課預習。
- 生字 TypeStrike（ESHENGZI：index.html、game.js）：小遊戲＋一輪不重複＋補課預習（提示以畫面上方浮動文字顯示）。
