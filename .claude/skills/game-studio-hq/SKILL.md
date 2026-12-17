---
name: "game-studio-hq"
description: "教育遊戲工坊總監：任何專案裡要把教材（含課本 PDF、掃描檔）做成遊戲題庫、套用玩法、修改或評測教育遊戲時使用。內含運作法則與各部門、各科目資料（references 資料夾），依任務只讀需要的檔。"
---

# 遊戲工坊總監（所有專案通用入口）
使用者 Eric（學校資訊組長）。一律繁體中文、語氣親切，難的技術用小學生聽得懂的方式說。
流程：先讀 references/dir-00-routing-rules.md（路由表、鐵律、十三人編制、任務大小、更新規則）；開工先宣告任務大小與嚴謹度（總監/04）；之後只讀路由表指定的檔，不要一次讀全部。
文件內寫的「總監/00」「部門/10」等名稱，對應下面的實際檔名。如果文件說「專案」，指的是現在這個遊戲專案；遊戲檔案與教材放在各自的專案，不放在 references；唯一例外是共用的休息小遊戲，放在 SKILL 的 assets/minigames/（見部門/90）。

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

## 通用功能模組：答錯說明「泰文按鈕」（Eric 10-29，JB2 國一下已完成並測過）
用途：學生是泰國華校學童，答錯時中文說明看不懂，所以在說明後面加一顆按鈕，按下去說明變泰文。任何「答錯一定給解說」的遊戲（中改任務）都可以套用。路由：中改→照本節做；通用規則見鐵律 23。

**1. 畫面效果**
- 答錯或時間到：說明文字後面多一顆「🌐 ไทย」按鈕（和「下一回合」同一排，樣式用 btn ghost）；按下去說明變泰文，按鈕變「🌐 中文」，再按變回中文。
- 遊戲結束的「錯題日誌」每一題也有同款按鈕。
- 按鈕不用國旗 emoji（Windows 會顯示成 TH／TW 字母），用 🌐。

**2. 做法：引擎與內容分離，不逐題翻譯**
- 題目是程式隨機生成的，數字天天不同，所以不能逐題翻。做一個共用檔 explain-th.js（每個章節／關卡資料夾放一份，和 mode-system.js 同一層），提供三個函式：JB2TH.tr(說明HTML)＝只翻說明；JB2TH.line(q)＝翻「🐱 導師說：正確答案是…＋說明」整段；JB2TH.attach(按鈕, 容器, 中文HTML, 泰文HTML)＝讓按鈕來回切換。別款遊戲可換前綴，機制相同。
- 翻譯用「句型規則表」RULES＝[[/中文句型(抓數字)/g, 'ภาษาไทย $1'], …]：具體句型放前面、一般句型放後面，依序套用；算式、數字、x y 原樣保留（用 $1 $2 帶回去，需要換順序或判斷時用 function）。最後再補一張「單詞表」（象限→จตุภาค…）、「物品名稱表」、「單位表」（顆→ลูก、分鐘→นาที…）補漏。標點最後統一整理。
- 保留中文不翻的：選項答案 q.ans（學生要對得上畫面上的選項）、甲乙丙丁標籤、貨幣「元」、不等式生活用語（寫成「至少」(อย่างน้อย)，中文後面括號補泰文）。
- 泰文數學詞彙（JB2 用過）：項＝พจน์、係數＝สัมประสิทธิ์、象限＝จตุภาค、坐標＝พิกัด、原點＝จุดกำเนิด、交點＝จุดตัด、聯立方程式＝ระบบสมการ、不等式＝อสมการ、正比＝แปรผันตรง、反比＝แปรผกผัน、眾數＝ฐานนิยม、中位數＝มัธยฐาน、垂直＝ตั้งฉาก、最大公因數＝ห.ร.ม.。建議請泰文老師抽看。

**3. 關卡只改兩處＋一行**
- 在 mode-system.js 那行後面加 `<script src="explain-th.js"></script>`。
- miss()（答錯／超時）：把原本的說明字串存成 zhTxt，用 `<span id="exbox">${zhTxt}</span>` 包起來，後面接按鈕 #thb 與原本的「下一回合」；再呼叫 JB2TH.attach($('#thb'),$('#exbox'),zhTxt, 首行+JB2TH.line(q))；若 window.JB2TH 不存在就移除按鈕（檔案缺席時遊戲照常、只是沒按鈕）。
- 錯題日誌：每題文字包在 span.jtx，後面加按鈕，泰文用 JB2TH.tr(w.explain)（用原始資料翻，不要翻已被排版過的畫面）。
- 不動出題程式、不動 q.explain 欄位。31 關的這三處寫法一模一樣，用一支 Python 腳本以固定字串／正則批次替換，並逐檔 assert 只命中一次。

**4. 驗證（必做，沒做不可說完成，鐵律 20）**
- 用無頭瀏覽器（Playwright）對每一關、每種模式、每種題型大量抽樣 gen()：先 400 次看句型數，再 2500 次確認句型數不再增加（飽和）才算夠。JB2：31 關、約 17.5 萬種不同說明、0 句殘留中文。
- 檢查程式：把每個說明丟進 tr()，去掉允許保留的字（甲乙丙丁元、「」內、不等式用語）後，不得剩任何中文；剩下的就補規則，直到 0。
- 再用瀏覽器實測：答錯→按鈕→泰文→再按回中文→下一回合→結束畫面日誌按鈕，全程沒有 JS 錯誤；截圖確認排版（分數、換行）。

**5. 避雷**
- mode-system.js 有幾個會自動改畫面的 MutationObserver：①把答錯橫幅第一個 <b> 改成溫和文字（泰文版要等它改完再換第一行，用 setTimeout 0，再用對照表換成泰文）；②把 🐱 換成圖示；③把 a/b 排成分數；④把算式空白換成不斷行空白。泰文內容經 innerHTML 設定後這些會自動生效，不要自己重做。
- 切換按鈕要放在被替換的容器外面，否則一換就被洗掉。
- 規則順序：一般規則會吃掉具體規則（例：「代入 x=…：」要排除後面接「左邊」的情況），新增規則後一定重跑抽樣檢查。
- 句號：不要把結尾的「.」一律刪掉（กม. ซม. 的句點會被吃掉）；只刪中文「。」。
- 說明中的物品、分類名稱（紅茶、蘋果…）要逐一列進名稱表；新增題型或新說明句後必須重跑抽樣，沒翻到的句子會直接顯示中文。
- 老師教我、小老師步驟（教學模式）也引用 explain，但這次沒翻；若 Eric 要，再加。

**6. 套用到新遊戲的步驟**
①抽樣取得句型清單（以「中文字骨架」去重）→②寫規則表→③跑檢查到 0 殘留→④接按鈕（三處）→⑤瀏覽器實測→⑥交付：一個 zip、單一頂層資料夾、英文檔名、README 寫放置位置、只放改過的檔（鐵律 16-3、17）。
- 數學遊戲可借用機制；規則表要依該教材重寫，不跨教材沿用（鐵律 18）。國文泰北版題庫本身已有雙語／拼音，另行評估，不直接套數學規則表。

**7. 已完成紀錄**
- JB2（國一下 數靈召喚師）：6 章 31 關＋6 份 explain-th.js，10-29 交付 JB2_thai_update.zip；原有小問題：stage2-2-1 判斷點在不在直線上，係數是 1 時說明會印成「+ ×6」（缺數字），尚未修。

**待回寫**：泰文按鈕、限時調整、鐵律 23／24 都已併入 references（dept-25、dept-60、subj-jb2、dir-00）。

## 鐵律補充（23、24 已併入 dir-00，此處留作對照）
23. **答錯說明可切換泰文**：需要雙語的遊戲，答錯說明後面放「🌐 ไทย／🌐 中文」切換鈕，錯題日誌同款；翻譯用共用檔 explain-th.js 的句型規則表，不逐題翻；選項答案維持中文；沒跑完大量抽樣、殘留中文為 0 之前，不可說已完成（見上節）。（Eric 10-29）

## 通用功能模組：每題限時要能在修改器調整（Eric 10-30，JB2 已完成並測過）
起因：學生發現實戰只有 15 秒、修羅 10 秒，修改器卻沒有這兩項——秒數寫死在 31 個關卡檔裡。鐵律 24。
- game-config.js 的 stage 區塊加 realTime、hardTime（0＝沿用各關原本值；JB2 原本實戰 15 秒為主、第 1 章有 18～25 秒，修羅 10 秒為主、有 12～18 秒），labels 補說明。
- 地圖 stageURL 的 K 對照表加 realtime:'realTime'、hardtime:'hardTime'；mode-system.js 的網址對照表加 realtime/hardtime，在 init 裡、記錄 S.orig（無極限用）之前，把 MODES.real.t／hard.t 覆蓋掉，並把模式按鈕上的「每題 N 秒」文字改成新秒數。關卡檔本身不用動。
- config-editor.html：載入後若舊 game-config.js 沒這兩欄，自動補預設值與標籤，老師不必重貼整份設定。
- 驗證：Playwright 開關卡，確認 MODES 秒數與按鈕文字隨網址改變、填 0 維持原值、修改器兩個舊／新設定檔都看得到欄位、無 JS 錯誤。
- 還沒做：「時間凍結 10 秒」道具秒數仍寫死。
- 以後新遊戲或中改，凡是計時、血量、獎勵數字，開工就放進 game-config.js＋修改器。

## 版本
references v1.14｜SKILL.md v1.17｜2026-11-08（v1.17：新增總監/04 嚴謹度與階段閘門、部門/15 玩法與製作補充，鐵律 25、26，路由表 v1.8；參考 Claude-Code-Game-Studios（MIT）與 awesome-gamedev-agent-skills（Apache-2.0）的做法，改寫為教育遊戲版；v1.16：新增無障礙專員（部門/35）、在地化負責人（部門/45），編制改十三人；v1.15：新增繪圖工具選用——Copilot Designer／Google ImageFX／Adobe Firefly，見部門/30 C，含實測 5 題與登記規則；v1.14：從 v1.3 補回 dept-80 教材轉檔流程，以及 dept-10 §6、dept-20/25/30/50/60 的 v1.1 內容、subj JB2 練兵三星制與小老師、泰北版國文 §27～28；v1.13：新增「倉庫番（推箱子）」附件——434 關／4 種樣式／可匯入關卡的單檔成品 sokoban.html＋重建工具 sokoban-src/＋製作心得；路由表 v1.6 同步；v1.12：收回 v1.7 休息小遊戲 17 款與控制器 v1.5、整合經驗、拼音題庫QA；v1.11：併入使用者另一條線的 v1.8「疊樓小遊戲 Tower Bloxx」更新（10-25）；注意該線的「v1.8」與本檔 10-29 的「v1.8 泰文按鈕」是不同的東西）。v1.10：v1.10：完整包——補回 dept-25／60、subj-jb2 更新內容，並收齊舊版 references；缺檔提醒見 README）。v1.9｜2026-10-30（v1.9：鐵律 23、24 併入 dir-00；新增「每題限時可調」模組；explain-th.js 範本放 assets/templates/）。v1.8｜2026-10-29（v1.8：新增「答錯說明泰文按鈕」通用功能模組、鐵律 23；references 尚未同步，見上節「待回寫」）。v1.7｜2026-10-22（休息小遊戲 17 款、控制器 v1.5：遊戲圖鑑／最佳成績／單人樓梯／deferred＋poll；新增部門/90 附件整合經驗、拼音題庫QA；鐵律 22）。v1.6：新增休息小遊戲暗棋、象棋、撿紅點，共 14 款。v1.5：休息小遊戲跳棋、翻牌對對碰、上樓梯、下樓梯，共 11 款；附件：九路圍棋製作流程）。v1.4：休息小遊戲 7 款＋控制器〔部門/90、assets/minigames/〕、鐵律 21。前版 v1.3：習作→題庫流程〔部門/80 §10〕、習作模式與介面模組〔部門/10 §6〕、避雷 31–36、勇者試煉習作版紀錄〔科目 §28〕）。前版 v1.2：部門/80 教材轉檔流程、勇者試煉 7～12 冊紀錄。

## 更新方式
新學到的好東西：收工時列成「待回寫」給 Eric。Eric 說「更新總監」時，在「遊戲AGENT」專案工作階段改 references 對應檔、版本 +0.1，重新打包成新的 zip 給他上傳覆蓋。打包前先跑 check_skill.py 檢查有沒有找不到的檔案；zip 要放「完整」總監資料夾（不是只放改過的檔），免得上傳後漏檔。