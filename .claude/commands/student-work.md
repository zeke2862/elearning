---
description: 更新高三／學生作品（work/ 資料夾）：不改內容、接後台、安全檢查後上線
argument-hint: [學生名字或作品資料夾]
---
Eric 的學生作品規則：**學生原檔內容不改**，只做安全檢查，並在背景接上「次數、成績、回饋」回傳。
1. 找到 `work/` 裡對應的資料夾（$ARGUMENTS）。新作品照 `遊戲接入規格-給AI.md` 第 4 節接 sync-client.js，GAME_KEY 一旦定了就不要再改。
2. 安全檢查：不得有外部可疑網址、不得收真名／電話／住址、不得自動下載大檔（背景音樂改成按了才載入）。
3. 跑 `node tools/record-guard/check-record-paths.mjs`，確定其他作品的回傳沒被動到。
4. 走 /ship 上線，並在 `work/<資料夾>/後台說明.md` 寫上後台代號。
