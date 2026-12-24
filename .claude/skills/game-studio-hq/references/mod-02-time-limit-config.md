版本 v1.0｜2026-12-24（從 SKILL.md v1.17 原文搬出，內容未改）

# 模組 02：每題限時要能在修改器調整（Eric 10-30，JB2 已完成並測過）
起因：學生發現實戰只有 15 秒、修羅 10 秒，修改器卻沒有這兩項——秒數寫死在 31 個關卡檔裡。鐵律 24。
- game-config.js 的 stage 區塊加 realTime、hardTime（0＝沿用各關原本值；JB2 原本實戰 15 秒為主、第 1 章有 18～25 秒，修羅 10 秒為主、有 12～18 秒），labels 補說明。
- 地圖 stageURL 的 K 對照表加 realtime:'realTime'、hardtime:'hardTime'；mode-system.js 的網址對照表加 realtime/hardtime，在 init 裡、記錄 S.orig（無極限用）之前，把 MODES.real.t／hard.t 覆蓋掉，並把模式按鈕上的「每題 N 秒」文字改成新秒數。關卡檔本身不用動。
- config-editor.html：載入後若舊 game-config.js 沒這兩欄，自動補預設值與標籤，老師不必重貼整份設定。
- 驗證：Playwright 開關卡，確認 MODES 秒數與按鈕文字隨網址改變、填 0 維持原值、修改器兩個舊／新設定檔都看得到欄位、無 JS 錯誤。
- 還沒做：「時間凍結 10 秒」道具秒數仍寫死。
- 以後新遊戲或中改，凡是計時、血量、獎勵數字，開工就放進 game-config.js＋修改器。
