# 輸入法卡帶（typing-cartridge）

放置位置：把整個 `typing-cartridge` 資料夾放在 elearning 專案根目錄，和 `cartridge`、`God`、`Cells` 資料夾同一層。
放好後網址是：https://zeke2862.github.io/elearning/typing-cartridge/

這個資料夾全部是新檔案，沒有改動原本任何檔案（包含 cartridge 勇者卡帶）。

## 檔案

| 檔案 | 用途 |
|---|---|
| index.html | 卡帶主畫面（選玩法、選教材、遊戲畫面、結果畫面） |
| typing-config.js | 老師可調的設定：目標速度 30、每關秒數、血量、過關標準、盲打預設 |
| content-typing.js | 題庫：英文單字/句子、中文單字/詞語/短句、小店菜單、拼音提示（由原本 wordbank、看打文章資料整理而成） |
| exam-bank.js | 輸入法檢定題庫：英文看打 42 篇（look-type.html）、中文看打 28 篇（chinese-look-type.html），原文照抄；另附每篇文章的中文讀音（多音字照課文讀法） |
| pearl-train.html | 彩珠列車：鍵盤練習／英打文章（一顆珠一個單字）／中打文章（含標點），速度 WPM 12／20／30；中文有拼音；鍵盤模式可切換練習（遊戲窗內浮動半透明鍵盤，不亮燈）／考試（沒有）；標點打錯記錯並跳過；整張地圖固定顯示（手機建議橫拿）；不另外顯示原文，輸入框在遊戲窗內；12 張地圖每局隨機（?map=1～12 可指定）；文章用 exam-bank.js；成績經 sync-client 回傳，代號 com-pearltrain；地圖在 pearl-maps.js（math/JB2/pearl-train-jb2.html 也用） |
| previews/ | 首頁玩法選單用的遊戲畫面截圖（玩法代號.jpg） |
| scoring-engines.js | 從 look-type.html、chinese-look-type.html 原封不動抽出的看打計分規則 |
| typing-kit.js | 共用打字核心：螢幕鍵盤＋手指位置、中文選字完成才判斷、速度計算、提示面板 |
| modes-new.js | 五種新玩法：跑酷、塔防、卡牌對戰、經營小店、全班生存 |
| exam.js | 檢定之路（鍵位 → 單字 → 句子 → 文章看打）＋輸入法檢定練習（選篇、計時、正式計分） |
| app.js | 畫面切換、小提醒、結果畫面、原有五款遊戲的入口 |

## 原本五款遊戲

修仙（簡易版）、末日、射擊、ETP、特工：卡帶主畫面點了會開啟原本的遊戲頁（放在專案裡時直接在卡帶內開；單獨開時會給線上連結）。

## 快速網址（給老師上課直接開某一關）

- `index.html?m=parkour&l=en&c=words&go=1`：英文單字跑酷
- `index.html?m=tower&l=zh&c=chars&go=1`：中文單字塔防
- `index.html?road=en`、`index.html?road=zh`：英文／中文檢定之路
- `index.html?exam=en`、`index.html?exam=zh`：英文／中文輸入法檢定練習（題目和學校看打一樣，可選隨機或指定篇）

m 可用 parkour、tower、cards、shop、survival；l 是 en 或 zh；
c（英文）keys、words、sentences、articles、menu；c（中文）chars、words、clauses、articles、menu；
b 是提示鍵盤 show（一直顯示）、onerror（平常淡淡的，打錯才變清楚）、hide（關閉）；玩的時候可以按右上角「提示鍵盤」切換。
提示鍵盤放在遊戲畫面下方（不會擋住要打的字），按鍵照真實鍵盤比例排列。

## 文章段落、中文出題

- 「文章段落」直接用輸入法檢定題庫，可選隨機或指定篇，從第一段第一個字照順序出；跑酷、小店這類有計時的玩法改成 10 分鐘（typing-config.js 的 exam.articleSeconds）。
- 中文一次出一個字；長題（全班生存、逐句練習）在逗號、句號這些標點處斷句，標點不用打。詞語成語、菜名維持完整的詞。

## 速度算法

英文：WPM＝打對的字元數 ÷ 5 ÷ 分鐘。中文：字/分＝打對的中文字數 ÷ 分鐘。
檢定之路第 4 關和「輸入法檢定」用學校原本看打（英文 TQC、中文輸入技能認證）的計分規則，預設 10 分鐘（練習可選 3／5／10 分鐘），正式檢定仍請用原本看打網頁。
