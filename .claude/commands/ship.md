---
description: 檢查 → 合併上線 → 確認網站真的換新 → 打包 zip，一次做完
argument-hint: [這次改了什麼，一句話]
---
把目前分支的修改上線，全程不要停下來問「要合併嗎」（Eric 已經同意這個流程），除非碰到下面「要停」的情況。

1. `git fetch origin main && git rebase origin/main`；有衝突就照兩邊都保留的原則解掉。
2. 檢查（全部要過）：
   - `node tools/record-guard/check-record-paths.mjs` （學生紀錄傳輸沒被改）
   - 改到 cartridge/ 時：`node cartridge/tests/learn-system.test.js`
   - 改到的 .js 都跑 `node --check`
3. commit（訊息用中文寫清楚改了什麼：$ARGUMENTS），push 到目前分支，開 PR 並直接 squash 合併到 main。
4. 等 GitHub Pages 更新（最多約 3 分鐘），用 `curl -s https://zeke2862.github.io/elearning/<改過的頁面>` 確認新內容真的出現在線上；看不到就說「已合併，線上還沒確認」，不可以說已上線。
5. 如果這次也改了 JB2，提醒自己 MATHTESTJB2（保衛戰）是不是也要同步（見 CLAUDE.md「JB2 兩份」）。
6. 如果改了任何 `.gs`（Apps Script），在回報最上面寫清楚 Eric 要做的部署步驟（哪個檔、貼到哪個專案、要不要新版本）。
7. 跑 `python3 tools/pack-changed.py --name <英文名>`，把 zip 交給 Eric。
8. 回報：一句話結果＋已實測／未實測清單＋zip 名稱。

要停下來問 Eric 的情況：record-guard 擋下、測試失敗修不好、要刪除檔案、要改 `.gs` 或任何傳輸程式。
