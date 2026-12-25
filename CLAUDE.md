# elearning — Claude 工作說明（每次開對話自動讀）

Eric（華雲學校資訊組長）的自學遊戲平台，GitHub Pages 直接從 `main` 上線：
`https://zeke2862.github.io/elearning/`。學生每天在用，**main 就是正式版**。

回覆 Eric：繁體中文、語氣親切，技術用小學生聽得懂的話說。已經談好的事一次做完，不重複確認。

## 鐵則 1：不能影響學生紀錄傳輸（最重要）
學生的成績、存檔、回饋、作品，靠下面這些程式送到 Google 試算表／Apps Script／Supabase／學校主機。改壞了 Eric 就收不到學生資料。
- **核心郵差（整檔不可改）**：`sync-client.js`、`雲端同步-Code.gs`、`math/JB2/report.js`、`math/JB2/jb2-sync.js`、`math/JB2/report-apps-script.gs`、`math/JB2/jb2-feedback.js`、`math/math-game-common.js`、`cartridge/learn/learn-cloud.js`、`cartridge/learn/learn-recorder.js`
- **其他頁面裡的傳輸行**：`<script src=…sync-client.js>`、`keyagentXxx(...)` 呼叫、`finishRound(...)`、`GAME_KEY`、Apps Script／Supabase 網址、`sendBeacon`。可以在旁邊加程式，這些行要一字不改。
- `tools/record-guard/` 的 hook 會自動擋下違規修改；`record-paths.lock.json` 是基準。被擋下時**換別的做法**，不要想辦法繞過。
- 真的非改不可：停下來用一句話告訴 Eric 要改哪行、為什麼；Eric 打字同意後才可 `node tools/record-guard/unlock.mjs`，改完跑 `node tools/record-guard/check-record-paths.mjs --update`。
- 改了 `.gs` 一定要在回報最上面寫清楚 Eric 的 Apps Script 部署步驟（他要手動做）。

## 鐵則 2：上線與交付
- 一般修改：開分支 → 測 → **直接合併到 main**（Eric 偏好直接上線），不用停下來問「要合併嗎」。用 `/ship`。
- 合併後要用 `curl` 看線上頁面真的換新，才可以說「已上線」；沒確認就說「已合併，線上未確認」。
- 交付給 Eric：**一個 zip、單一頂層資料夾、全英文檔名、只放改過的檔、附放置說明**。用 `/pack`（`python3 tools/pack-changed.py`），中文檔名會自動改存並附對照。
- 交付清單分「已實測／未實測」。沒實測不可說完成。
- 要停下來問的：刪除檔案、改傳輸程式、改 `.gs`、會改到別人正在用的共用檔（sync-client、mode-system 等）。

## 資料夾地圖
| 位置 | 是什麼 | 先讀 |
|---|---|---|
| `index.html`、`student.html`、`admin.html` | 學生登入首頁、學生頁、老師後台 | — |
| `game-report.html`、`class-report.html` | 教師遊戲報告後台（收資料的那一端） | `遊戲接入規格-給AI.md` |
| `cartridge/` | 勇者綜合卡帶：選玩法＋選教材、自學島、學習系統 | `cartridge/README.md`、`cartridge/PACK-SPEC.md` |
| `cartridge/packs/` | 教材包（華文 zh-n2-b01..b12、南一數學…） | `PACK-SPEC.md` |
| `typing-cartridge/` | 輸入法卡帶（英／中打字） | `typing-cartridge/README.md` |
| `math/JB1`、`math/JB2` | 國一上戰略地圖、國一下數靈召喚師 | `math/JB2/project-notes.md` |
| `math/nanyi/` | 南一國小數學 | `math/nanyi/README.md` |
| `math/*.html` | 加減乘除負數分數勇者等單檔遊戲（中文檔名，網址已在用，不要改名） | — |
| `CHINESE/` | 華文題庫與生詞資料 | `CHINESE/README.txt` |
| `work/` | 學生作品（高一～高三） | 見下方「學生作品」 |
| `God/`、`CarRace/`、`COMPUTER/`、`MOCC*`、`Cells/`、`pet/` | 打字修仙、打字賽車、系統修復師、MOCC 測驗、駭客養成、寵物 | 各資料夾說明檔 |
| `.claude/skills/game-studio-hq/` | 遊戲工坊總監技能（做遊戲題庫、玩法、評測時用） | 它的 `SKILL.md` |

## 常見情況
- **JB2 兩份**：召喚師版在 `math/JB2/`，保衛戰在另一個 repo `zeke2862/MATHTESTJB2`（Vercel）。Eric 說「JB2 和保衛戰都要」時用 `/jb2-both`。
- **學生作品（work/）**：不改學生原檔內容，只做安全檢查，背景接上次數、成績、回饋。後台代號（GAME_KEY）定了就不再改。用 `/student-work`。
- **做遊戲、改玩法、出題庫**：讀總監技能；鐵律（教學／挑戰／極限、數字放 game-config.js、答錯一定給解說、泰文按鈕、休息小遊戲）以總監為準。
- **畫圖**：不要用 SVG／向量畫遊戲圖；Canva 圖可以。圖片缺席時用漸層＋emoji 兜底。
- **快取**：改了 js/css，記得在引用處加版本參數（`?v=日期`），學生才不用強制重新整理。

## 檢查指令
- `node tools/record-guard/check-record-paths.mjs` — 學生紀錄傳輸（CI 也會跑）
- `node cartridge/tests/learn-system.test.js` — 卡帶學習系統
- 改完 .js／.html，hook 會自動做語法檢查。

## 決定紀錄（新的拍板寫在這裡，讓下一個對話知道）
- 12-11 自學入口：自學遊戲區 → 國小／國中／高中島 → 年級 → 科目 → 範圍 → 玩法；科目先只有國語、數學、資訊。
- 12-12 教材包格式以 `cartridge/PACK-SPEC.md` 為準，各科不另訂格式。
- 12-13 國一 JB1/JB2 玩法放在章節裡，不另開大廳入口；選章從第一節開始，過關解鎖下一節，章節不鎖。
