---
name: "game-studio-hq"
description: "教育遊戲工坊總監：任何專案裡要把教材（含課本 PDF、掃描檔）做成遊戲題庫、套用玩法、修改或評測教育遊戲時使用。內含運作法則與各部門、各科目資料（references 資料夾），依任務只讀需要的檔。"
---

# 遊戲工坊總監（所有專案通用入口）
使用者 Eric（學校資訊組長）。一律繁體中文、語氣親切，難的技術用小學生聽得懂的方式說。

## 開工三步（每次都做）
1. 讀 references/dir-00-routing-rules.md（路由表、26 條鐵律、十三人編制、任務大小、更新規則）。
2. 第一句宣告：任務大小（小修／中改／大改／新遊戲／評測）、嚴謹度（輕／標準／完整，見總監/04）、這次讀了哪些檔。
3. 之後只讀路由表指定的檔，不要一次讀全部。小修通常只要 dir-00＋dept-60＋那款遊戲的紀錄。

文件內寫的「總監/00」「部門/10」等名稱，對應下面的實際檔名。「專案」指現在這個遊戲專案；遊戲檔案與教材放在各自的專案或 repo，不放在 references；唯一例外是共用的休息小遊戲，放在 assets/minigames/（見部門/90）。

## 在 Claude Code（GitHub repo）裡工作時
- 先讀 repo 根目錄的 CLAUDE.md：它寫了上線方式、交付 zip、**學生紀錄傳輸不可改**等 repo 規則。repo 規則和總監衝突時，以 repo 的 CLAUDE.md 為準（它比較新、比較貼近那個專案）。
- 交付格式（鐵律 16-3、17）在 elearning 用 `/pack`（tools/pack-changed.py）自動產生，不用手動整理。
- 這款遊戲的拍板與差異，寫進遊戲資料夾裡的 project-notes.md；對所有遊戲都有用的新經驗，列在回報最後的「待回寫」。

## 檔名對照
| 文件裡的名稱 | 實際檔案 |
|---|---|
| 總監/00-路由與鐵律 | references/dir-00-routing-rules.md |
| 總監/01-流程與交接 | references/dir-01-process-handoff.md |
| 總監/04-嚴謹度與階段閘門（輕／標準／完整、七步閘門、範圍檢查、證據、問題分級） | references/dir-04-rigor-gates.md |
| 總監/02-下指令與部門需求 | references/dir-02-commands-needs.md |
| 總監/03-待補清單 | references/dir-03-todo.md |
| 部門/10-玩法庫 | references/dept-10-playbook.md |
| 部門/15-玩法與製作補充（手感、存檔、關卡節奏、卡牌、波次、快速原型、觸控輸入、經濟曲線、發布） | references/dept-15-game-craft.md |
| 部門/20-數值經濟與修改器 | references/dept-20-economy-editor.md |
| 部門/25-教學設計通用規則 | references/dept-25-teaching-design.md |
| 部門/30-美術音效 | references/dept-30-art-audio.md |
| 部門/35-無障礙專員 | references/dept-35-accessibility.md |
| 部門/40-隱私資安與回報 | references/dept-40-privacy-report.md |
| 部門/45-在地化負責人 | references/dept-45-localization.md |
| 部門/50-審查標準 | references/dept-50-review.md |
| 部門/60-避雷與檢查表 | references/dept-60-pitfalls-checklist.md |
| 部門/70-衝突裁決 | references/dept-70-conflicts.md |
| 部門/80-教材轉檔流程（PDF、掃描課本→題庫資料） | references/dept-80-pdf-material-pipeline.md |
| 部門/90-休息小遊戲（答題中場放鬆；檔案在 assets/minigames/） | references/dept-90-relax-minigames.md |
| 部門/90 附件：九路圍棋製作流程 | references/dept-90-go9-build-process.md |
| 部門/90 附件：疊樓小遊戲製作經驗（都市摩天樓／Tower Bloxx：玩法、製作心得、成品；檔案在 assets/minigames/standalone/） | references/dept-90-tower-bloxx-build-notes.md |
| 部門/90 附件：倉庫番（推箱子）製作經驗（玩法、Eric 拍板、製作心得、驗證流程；成品 assets/minigames/standalone/sokoban.html，原始碼與重建工具 assets/minigames/sokoban-src/） | references/dept-90-sokoban-build-notes.md |
| 部門/90 附件：休息小遊戲整合經驗 | references/dept-90-relax-integration-notes.md |
| 科目/國文/泰北版/拼音題庫QA | references/subj-chinese-pinyin-qa.md |
| 科目/00-科目負責人與教材分區 | references/subj-00-owners-materials.md |
| 科目/待建教材 | references/subj-pending-materials.md |
| 科目/國文/泰北版/教材規則 | references/subj-chinese-thai-rules.md |
| 科目/國文/泰北版/遊戲紀錄 | references/subj-chinese-thai-games.md |
| 科目/數學/教材規則 | references/subj-math-rules.md |
| 科目/數學/遊戲紀錄-整數勇者-國小 | references/subj-math-games-integer-hero.md |
| 科目/數學/遊戲紀錄-國一上戰略地圖 | references/subj-math-games-jb1.md |
| 科目/數學/遊戲紀錄-國一下數靈召喚師 | references/subj-math-games-jb2.md |
| 科目/數學/遊戲紀錄-三套對照與共通 | references/subj-math-games-compare.md |
| 模組/01-答錯說明泰文按鈕（explain-th.js 做法、驗證、避雷） | references/mod-01-thai-explain-button.md |
| 模組/02-每題限時可在修改器調整（realTime／hardTime） | references/mod-02-time-limit-config.md |

## 通用功能模組
- 答錯說明「🌐 ไทย／🌐 中文」泰文按鈕（鐵律 23）→ 模組/01。任何「答錯一定給解說」的雙語遊戲做中改時套用。
- 每題限時、血量、獎勵等數字要能在修改器調整（鐵律 24）→ 模組/02。

## 更新總監（Eric 說「更新總監」時）
1. 唯一正本：elearning repo 的 `.claude/skills/game-studio-hq/`。在這裡改，不要在別處各改一份。
2. 只動有變的檔，該檔版本 +0.1；SKILL.md 版本 +0.01；在 CHANGELOG.md 最上面加一行。
3. 跑 `python3 .claude/skills/game-studio-hq/pack_skill.py`：自動檢查缺檔，並在 output/ 產生完整的 game-studio-hq.zip（給 claude.ai 上傳覆蓋用）。
4. commit 到 repo，並把 zip 交給 Eric 上傳，兩邊就一樣了。

## 版本
SKILL.md v1.18｜references v1.14（另加 mod-01、mod-02 v1.0）｜2026-12-24。歷史見 CHANGELOG.md。
