# 輸入法卡帶（typing-cartridge）

放置位置：把整個 `typing-cartridge` 資料夾放在 elearning 專案根目錄，和 `cartridge`、`God`、`Cells` 資料夾同一層。
放好後網址是：https://zeke2862.github.io/elearning/typing-cartridge/

這個資料夾全部是新檔案，沒有改動原本任何檔案（包含 cartridge 勇者卡帶）。

## 檔案

| 檔案 | 用途 |
|---|---|
| index.html | 卡帶主畫面（選玩法、選教材、遊戲畫面、結果畫面） |
| typing-config.js | 老師可調的設定：目標速度 30、每關秒數、血量、過關標準、盲打預設 |
| content-typing.js | 題庫：英文單字/句子/文章、中文單字/詞語/短句/文章、小店菜單、拼音提示（由原本 wordbank、看打文章資料整理而成） |
| scoring-engines.js | 從 look-type.html、chinese-look-type.html 原封不動抽出的看打計分規則 |
| typing-kit.js | 共用打字核心：螢幕鍵盤＋手指位置、中文選字完成才判斷、速度計算、提示面板 |
| modes-new.js | 五種新玩法：跑酷、塔防、卡牌對戰、經營小店、全班生存 |
| exam.js | 檢定之路：鍵位 → 單字 → 句子 → 文章看打 |
| app.js | 畫面切換、小提醒、結果畫面、原有五款遊戲的入口 |

## 原本五款遊戲

修仙（簡易版）、末日、射擊、ETP、特工：卡帶主畫面點了會開啟原本的遊戲頁（放在專案裡時直接在卡帶內開；單獨開時會給線上連結）。

## 快速網址（給老師上課直接開某一關）

- `index.html?m=parkour&l=en&c=words&go=1`：英文單字跑酷
- `index.html?m=tower&l=zh&c=chars&go=1`：中文單字塔防
- `index.html?road=en`、`index.html?road=zh`：英文／中文檢定之路

m 可用 parkour、tower、cards、shop、survival；l 是 en 或 zh；
c（英文）keys、words、sentences、articles、menu；c（中文）chars、words、clauses、articles、menu；
b 是盲打設定 show（顯示鍵盤）、onerror（打錯才顯示）、hide（隱藏）。

## 速度算法

英文：WPM＝打對的字元數 ÷ 5 ÷ 分鐘。中文：字/分＝打對的中文字數 ÷ 分鐘。
檢定之路第 4 關文章看打用學校原本看打（TQC）的計分規則，練習版限時 3 分鐘，正式檢定仍請用原本看打網頁。
