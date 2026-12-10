# 勇者綜合卡帶（試玩版 v0.1）

一張「卡帶」，先選**遊戲模組**（玩法），再選**教材**，就能開始玩。
網址：`https://zeke2862.github.io/elearning/cartridge/`（合併到 main 之後才會生效）

## 流程
① 選遊戲模組 → ② 選教材（目前：勇者系列・國小數學六章）→ ③ 選關卡＋模式（教學／挑戰／極限）→ 開始

## 檔案
| 檔案 | 用途 |
|---|---|
| index.html | 卡帶外殼：選單、血量、計時、答錯解說、星等、勇者幣、收服、圖鑑 |
| modules.js | 遊戲模組：A 連擊打怪、B 四選一封印、C 機關拼圖、F 算式連連看、G 數字射擊（D 養成對戰下一版） |
| content-hero-math.js | 教材包：加法、減法、乘法、除法、四則、負數勇者的關卡與出題 |
| cartridge-config.js | 所有可調數字（模式、星等、血量公式、題數、射擊速度、勇者幣、休息小遊戲、收服） |
| relax-break.bundle.js | 休息小遊戲控制器＋17 款小遊戲（來自遊戲工坊 assets/minigames） |

圖片沿用 `math/assets/` 原本六款勇者遊戲的怪物與背景，沒有新增或修改圖檔。

## 新增教材
寫一個新的 `content-xxx.js`，推入 `window.CONTENT_PACKS`，每章提供 `gen(stage, mode)` 回傳
`{ q, ans, hint, explain, wrong:[三個誘答] }`，在 index.html 加一行 `<script>` 即可，模組不用改。

## 測試網址
`index.html?m=A&c=add&mode=battle&every=3`：直接進「連擊打怪 × 加法 1-1」，每 3 題跳一次休息小遊戲。
m＝A/B/C/F/G；c＝add/sub/mul/div/four/neg；mode＝teach/battle/extreme。
