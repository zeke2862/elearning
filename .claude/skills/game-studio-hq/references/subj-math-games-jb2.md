# 遊戲紀錄-國一下數靈召喚師
版本 v1.2｜2026-10-31（v1.1 為 2026-10-19 前）｜由舊「總監 SKILL」「知識總匯 SKILL」v0.5 拆分而來（Eric 10-19 決定：專案只放各科、各部門資料，不放遊戲檔案）

#### 2.3 JB2：三層結構【S3】
- 總地圖 `world-map-vol2-all.html`（換頁，不嵌 iframe）→ 章節地圖 `world-map-vol2chN.html`（iframe 開關卡）→ 關卡頁 `stageN-x-x.html`。
- 關卡 ⇄ 地圖用 `postMessage`：`stage-result`、`wave-log`、`endless-result`、`stage-exit`；地圖只收 `e.source === iframe.contentWindow` 且 id 相符的訊息。
- 每章獨立資料夾、各自存檔；缺點是 mode-system.js 複製 6 份、svgGrid 等工具在 24 個關卡檔各一份。
- 大型版建議：`engine/stage.html?sid=…`＋`mode-system.js`＋`math-utils.js`＋`svg-lib.js`＋`content/章.js`（引擎與內容分離）。

#### 4.3 JB2【S3】
- 練兵（不限時；v1.1 新制見下方「練兵三星制」）→ 實戰（該關 ≥2★ 解鎖、≥80% 得 4★）→ 修羅（≥4★ 解鎖、全對 5★）；≥3★ 解鎖無極限。
- 星數只存歷史最高值，失敗不扣星。
- 關卡解鎖：大關第 1 關開放；後續關需前一關 ≥1★；Boss 需前面非 Boss 關「基本星 min(3,星)」總和 ≥ 滿分 2/3（不必打修羅也能挑戰 Boss）。
- 章節解鎖：前一章達其滿星 50%（`UNLOCK_RATIO=.5`）。
- 網址參數：`?stars=N`（沒帶＝全解鎖，老師測試方便）、`?eb=N`、`?endless=1`。

#### 5.4 JB2：無數值戰鬥【S3】
- 每題答對 `100 + (連擊−1) × 20` 靈力；答錯／超時扣 1 心（共 5）；Boss 血條 = 100 − 答對比例×100。
- 道具（每局各限 1 次）：💡提示、✂️刪去法（藏 2 個錯誤選項）、⏳時間凍結 10 秒（練兵沒有）。

---

#### 9.3 JB2【S3】
- 無貨幣、無商店（擴充建議列在 18.3：每日任務、成就徽章、怪物進化）。

#### 10.2 JB2 數靈圖鑑【S3】
- 通關（星 > 0）才顯示卡片；卡片 `[ID, 名, 介紹, emoji]`；之後每做一題怪物升級（對 +10、錯 +4，每 50 升一級）。
- 收服條件（企劃 YAML）：10 題中守住至少 1 顆心。

#### 14.3 JB2 國一下（31 關）【S3】
- 第 1 章聯立 7 關、坐標 6、比例 6、不等式 6、統計 3、幾何 3；怪物名與觀念連結（雙變數蜥蜴、內外項天秤龍…）；世界觀「數理大陸 Arithema」六元素水晶。

---

---

## v1.1 新增（2026-10-21，update4～update15 對話整理）

#### 練兵三星制【S3】（取代上面 4.3 的練兵星等）
- 1⭐＝存活到最後（5 顆心沒扣光）；2⭐＝答對率 ≥70%；3⭐＝答對率 100% 且整局沒用提示。
- 「提示」包含 💡提示、✂️刪去法、小老師步驟裡的 💡；已作答（lock）之後才點不計。用「老師教我」最多 2⭐（TAUGHT_MAX＝2）。
- 小老師帶做的題：失誤 ≤1 次算答對；≥2 次算答錯（扣 1 心、進錯題本）；不降星數（Eric 10-21 決定維持）。
- 結算話術：1⭐「你完成這一局了！答對率達 70% 就能拿 2 ⭐，準備好增加答對率了嗎？」＋「重新挑戰」；2⭐「恭喜答對率達 70%，來挑戰完美通關吧！」＋「重新挑戰」；3⭐「完美通關！直接去實戰驗收吧！」＋「去實戰」（先選實戰模式再開局）。星星列練兵只顯示 3 格；出現新按鈕時隱藏原本「再戰一次」，下一局恢復。
- 實作：`MS.result()` 練兵段；提示計數是 document 層 click 監聽 `#t-hint, #st-hint, #t-cut`，`S.hints` 在 `MS.begin` 歸零。各關頁 `finish()` 仍留舊規則（錯題≤1→3⭐），實際由 mode-system.js 覆蓋，兩處要一致。70% 目前寫死在程式，建議放進 CFG。
- 答錯橫幅：練兵（直接作答與小老師題）統一「📝 這題先記答錯，再練一次就會了！」（MutationObserver，只在 mode==='easy'）；實戰／修羅維持「反擊」字樣（體驗員 A 建議實戰也改溫和，待 Eric 決定）。

#### 小老師（步驟教學）系統【S3】
- 只在練兵出現（`mode==='easy'`）；實戰、修羅、無極限、「老師教我」之後不出現。教學面板「取代」題目區（Eric 選 A）：隱藏 `.q/.opts/.tools/.timebar`，怪物留在右側／手機縮小；備援 `.ms-fixed`。
- 版面順序：題目（反白跳動 st-spot）→ 小老師氣泡 → 提示框 → 名詞小卡 → 歷程（每行 "→ " 開頭）→ 選項／晶片；下半部延遲 1.2 秒淡入。不顯示：「看好囉」、失誤次數條、「改用一般作答」、跳過鈕、頂端靜止貓圖示。
- 完成：訊息只寫「🎉 完成！答案是 …」，停留 1.5 秒後自動送出（不用按送出）；失誤 ≥2 次加一句「步驟做對了，但失誤超過 1 次，這題先記答錯，之後可以再練」；不把學生沒點的錯誤選項標紅；不重複「正確答案是」。
- 化簡流程 `stTutor`：pick（學生自己點一對括號前後）→ expand → classify（自己點同類項再按確認）→ merge（只把「正在合併」的那組上色）→ done；先乘除後加減、括號先做。
- 其他題型 `stRunPlan(plan)`＋`PLANNERS[type]`：每步 `{say,hint,opts,line}`，每個錯誤選項都要有針對性 `why`；禁用「大了／小了一點點」。`stPlanFor(q)` 先驗證 planner 的 final 與 `q.ans`（不符印 PLAN-MISMATCH 並放棄），使用全域 `CURQ`。
- 已有 planner：solve/find/findPoint/sub/elim/ratio/word/check/sumdiff/price/budgetMax/minCount/percentCalc/fractionCalc/findPercent/findMissing/checkOne/computeMean/targetScore/missingScore/findMedian/apply/identify、不等式系列；10-21 新增 3-1-1（simplify/value/word/equivalent）與 4-1-1（translate/reverse/symbol/setupWord：方向→含不含等於→合起來）。
- 仍無小老師（抽樣 0/80）：1-1-2 `is`、1-1-1 `expr/exprDiff`、1-2-3 elimMix 類、3-1-2 `cross`、3-1-3 `mapScale`、3-2-1 `findK/findY/findX/identify`、4-1-2 `checkMultiple/findBoundary`、4-1-3 全部、4-2-1 `flipOrNot/applyOp/conceptCheck` 等。

#### 分數係數寫法【S3】
- 全部「分子寫在字母上」：`x/3`、`2y/3`、`-5x/4`（stage1-1-1、1-2-3）；小數不變。`stParse` 同時認新舊寫法，`tTxt` 輸出新寫法，答案比對兩邊同格式。上下排真分數（HTML 排版）工程大，暫不做。

#### 本期題目修正【S3】
- 1-1-1：化簡題多樣化（同類不連續相鄰、不出現 ±1／0）、分數用不同分母、加量詞、移除「（係數：…）」括號說明、解說不替正數加括號、常數項解說強調正負號、小數解說不出現「2.0x」、列式提示補「30x＝30×x」。
- 1-1-2、1-2-2、1-2-3：誘答不與正解重複、非平行消去。3-1-1：比不出現 1:1、找相等的比正解不與題目相同。3-1-2（k2≠k1）、4-1-2（b≠0）、4-1-3（「或等於」只用於 ≥／≤）、4-2-2（不出現 +0）、4-2-3（新預算題）、5-1-2（需求 55–100）、5-1-3（不重複 mode 題型）。

#### 建置與測試【S3】
- `main-block.js ＋ back-block.js → mode-system.js`，複製到 grade7-vol2-ch1～6 各一份（內容相同）。測試用 `python3 -m http.server 8765` ＋ Playwright(chromium)；工作階段暫停後 server 會掛要重啟。
- 驗證腳本：planner 覆蓋與 MISMATCH、31 關 sweep、題型抽樣（選項重複、NaN/Infinity、小數過長、+0、解數量）、小老師流程驅動、結算星數情境（全對／用提示／錯 3／錯 4）。測試機器人過時會誤判「卡住」，先確認是腳本還是遊戲。

#### 素材待補
- ch2～6 `images/battle/*.png` 缺圖是刻意留給 Eric 用 Canva 做（現用 emoji 備援）；手機版地圖背景偏模糊，也待 Canva 圖。


#### 14.4 2026-10-29～30 更新（v1.1）
- 答錯說明泰文按鈕：6 章 31 關＋6 份 explain-th.js；JB2_thai_update.zip；31 關、約 17.5 萬種說明 0 句殘留中文。選項答案維持中文。已知小問題：stage2-2-1 判斷點在不在直線上，係數是 1 時說明印成「+ ×6」，尚未修。教學模式的「老師教我」未翻。
- 每題限時可調：game-config.js stage.realTime／hardTime（0＝沿用各關原值）；6 張地圖＋6 份 mode-system.js＋config-editor.html 已改，JB2_time_update.zip。各關原值：實戰 15 秒（26 關）、18／20／25（共 5 關，集中第 1 章）；修羅 10 秒（26 關）、12／14／18（共 5 關）。「時間凍結 10 秒」道具秒數仍寫死。
