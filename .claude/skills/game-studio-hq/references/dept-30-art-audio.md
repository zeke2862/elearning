# 30-美術音效
版本 v1.2｜2026-11-06｜（v1.2：新增「C 繪圖工具選用」；v1.1：補回圖片規則）由舊「總監 SKILL」「知識總匯 SKILL」v0.5 拆分而來（Eric 10-19 決定：專案只放各科、各部門資料，不放遊戲檔案）

# 部門/30　人物、怪物、道具與卡片（game-character-card-generator，全水彩）

## A1 核心畫風（全專案統一）
- 日式手繪水彩、溫暖繪本風，柔和水彩暈染，清晰手繪輪廓線，明亮溫暖的色調。
- 角色、怪物、商店物品、卡片、地圖都用同一種水彩畫風，不用像素風。
- 負數章等暗色主題用「暗色水彩」（低彩度、深色背景、仍是手繪水彩質感）。
- 畫面中嚴禁任何文字、字母、數字、標籤、印章、血條或介面。文字由遊戲程式疊上去。

## A2 兩種呈現型態
**型態 A：獨立去背素材（Sprite）**
- 主體外圍一圈明顯的白色粗外框，方便去背。
- 背景用單一純色：角色與頭目用純黑 #000000；道具與裝備用深綠；地圖元件用純白或純黑。
- 同一角色多種姿態時，固定描述外觀（髮色、服裝、配色），每次都重複。

**型態 B：通用集換式卡牌**
- 適用任何主題：主角、怪物、頭目、道具、地形、寵物。
- 卡框：水彩質感的奇幻金屬、木紋或石板邊框。
- 構圖：主體置中放大，關鍵部位可微微突破卡框，產生立體感。
- 卡面背景：符合屬性的水彩場景（火山、森林、古城、水底宮殿、聖光等）。

## A3 主題分類
- A 主角與職業：戰鬥姿態＋職業背景（法師配魔法陣、戰士配遺跡）。
- B 怪物與頭目：有壓迫感的爆框構圖＋屬性氛圍（火、雷、聖光、幽冥）。
- C 物件與道具：裝備、飾品、寶箱、水晶、碑文；懸浮於卡面中央、有柔光。商店物品與「穿戴在怪物身上的配件」也屬於這一類。
- D 地形與環境：以微縮景觀（Diorama）呈現。
- E 組合與拆解：Boss＋部位／掉落物、全套裝備拆解矩陣（4×2、3×2 格）。

## A4 提示詞範本（輸出英文）
**Sprite**
> A [subject description, fixed appearance details], Japanese hand-drawn watercolor illustration, warm cozy picture book style, soft watercolor wash with delicate hand-drawn outlines, thick white outline around the subject, solid [black / dark green] background for easy cutout, full body, centered.
> Constraints: no text, no letters, no numbers, no labels, no seals, no UI, no HP bars.

**Card**
> A [category] trading card, watercolor storybook style, [frame style] card frame, the [subject] large in the center slightly breaking out of the frame, [themed watercolor background], warm lighting.
> Constraints: no text, no letters, no numbers, no labels, no seals, no UI.

## A5 動畫素材（讓角色圖變成會動的對戰）
結論：用純黑背景 JPG 生圖→腳本自動去背→四姿勢換圖，或分層（身體＋手臂）讓手臂繞肩甲圓心連續旋轉，得到影片般的揮劍。不需要透明 PNG，不需要逐格畫。

| | A 四姿勢圖 | B 分層圖（身體＋手臂） |
|---|---|---|
| 內容 | 一張橫排 4 姿勢：待機／揮擊／受擊／勝利 | 一張放 2 零件：沒有持劍手臂的身體＋持劍手臂 |
| 動畫 | 換圖（像翻書） | 手臂連續旋轉（像影片） |
| 擅長 | 表情、受擊、勝利、倒下 | 揮劍、蓄力、連擊、防禦 |
| 輸出 | pose-idle／attack／hit／win.png | body.png、arm.png |

生圖規則（缺一個就容易失敗）：
1. 背景純黑 #000000，不要地面、陰影、漸層。
2. 角色有白色描邊（用來分開角色與腳下泥土、不殘留黑邊）。
3. 角色之間留空隙，不互相碰到。
4. 腳下小泥土塊可以有（腳本會去掉），不要大片草地岩石。
5. 風格、比例、服裝與現有勇者一致（把現有勇者圖當參考圖）。
6. 寬 1500 px 以上。
7. A、B 混用前必須同一造型、同一種握法（雙手持劍就兩邊都雙手）。怪物與非人形只用 A。

四姿勢提示詞：
```
水彩風格 RPG 角色設定圖，與參考圖同一個角色（髮型、服裝、武器、比例完全一致）。
一張圖由左到右橫排 4 個姿勢，每個姿勢完整全身、同樣大小、腳底在同一條水平線：
1 待機站立；2 揮劍攻擊（劍高舉過頭準備劈下）；3 受到攻擊（身體後仰、表情痛苦）；4 勝利（舉劍歡呼）。
角色朝右。每個角色都有白色外框描邊。
背景是純黑色 #000000，沒有地面、沒有陰影、沒有任何其他物件。四個姿勢之間留有明顯空隙，互不重疊。
```
分層提示詞：
```
水彩風格 RPG 角色零件圖，與參考圖同一個角色、同一個畫風、同一個比例。
一張圖放兩個零件，左右分開、互不接觸：
左邊：角色的身體（站立，朝右），但持劍的手臂從肩膀處完全拿掉，肩膀位置露出圓形的肩甲接口；
右邊：那隻持劍的手臂，含肩甲、護腕、手套與劍，自然向右下伸出，劍朝右上。
所有零件都有白色外框描邊。背景是純黑色 #000000，沒有地面、沒有陰影。
```
（注意：原稿提示詞是像素風；已依「全水彩」決定改成水彩。Eric 實測成功的原版句子請貼回此處保存。）

處理與校準：
- tools/cut_poses.py（四姿勢圖→透明、同比例、腳底對齊、置中的四張）；tools/cut_rig.py（分層圖→body.png、arm.png、swing.gif）。需要 Python 3＋pillow numpy scipy。
- 揮劍模組 rig.js：參數全是比例，換新角色圖時重新對位轉軸與劍尖；0° 待機時手臂肩甲要剛好蓋住身體上的圓形肩甲，舉劍下劈時肩甲不能滑動。
- 姿勢圖畫布統一 320×380，腳底在 y=360。檔名 rankN-idle／attack／hit／win.png；檔名空白＝沿用原頭像，可以一個軍階一個軍階慢慢補。

## A6 工作流程
1. 判斷是素材（A）還是卡牌（B），以及屬於哪一類主題。
2. 把中文需求轉成具體水彩視覺特徵，固定角色外觀細節以保持一致。
3. 套用範本，輸出英文提示詞；附建議尺寸、背景色、檔名（英文）。
4. 交給 Eric 貼到繪圖 AI；成果回來後檢查：畫風一致、沒有文字、去背乾淨。

## A7 勇者小屋壁紙與飾品（有程式座標的素材）
- 壁紙 1600×814（建議畫 2 倍），地板線 y=624；壁紙自己要畫牆、踢腳板、地板；不畫家具、窗、壁爐、地毯、植物、人物、文字；中間 x 630～970 最平靜（勇者站的位置）；重要圖案放 x 200～1400、y 160～800（不同螢幕會裁邊）。
- 飾品為透明 PNG，比例要和程式位置框一致；沒放 PNG 的飾品會用內建向量圖。
- 詳細座標表以專案文件 room-wallpaper-spec.md 為準（新專案沒有此檔時，請 Eric 提供）。

---

# 部門/30　地圖與戰鬥場景（game-map-generator，全水彩）

## B1 核心畫風
- 日式手繪水彩、溫暖繪本風：柔和水彩暈染、清晰手繪輪廓線、溫暖明亮的色調。
- 氛圍可依主題調整：溫暖療癒、奇幻冒險；暗色主題（如負數章冥界）用「暗色水彩」，仍保持手繪水彩質感。
- 與人物、卡片、商店物品畫風一致。

## B2 地圖類型
- 大局／攻略地圖：微俯瞰等角透視；竹節邊框、櫻花角飾、羊皮紙質感、指南針、和風扇子（可依主題替換裝飾）；用腳印、石子路連接各區，呈現通關路線。
- 戰鬥地圖／場景：橫向戰鬥視角或 45 度戰術俯視角；前景障礙物、中景戰鬥舞台、背景主題景觀。可指定「純背景，沒有角色與怪物」。
- 已畫過的主題可直接沿用：海底樂園、魔法石器時代、東海龍宮、白堊紀恐龍森林、上古神獸大地、煉獄熔岩區、大腳雪怪雪山。

## B3 完全無文字（硬性規定）
畫面上不得有任何文字、中日文字、印章、數字、HP/MP 條、關卡標籤、按鈕或介面。關卡名稱與編號由程式疊加。需要程式放關卡節點時，提示詞中保留清楚的路徑與空地，交付時附「節點大致位置表」（左上為原點的百分比座標）。

## B4 提示詞範本（輸出英文）
**大地圖**
> A detailed Japanese hand-drawn game strategy map, watercolor storybook illustration, [warm cozy / dark moody] fantasy atmosphere. Decorated with [frame and corner decorations].
> Layout: [zone arrangement]. Zones connected by a winding path with tiny footprints showing progression.
> Zone 1 ([theme]): [terrain, structures, creatures]. Zone 2 ([theme]): [...]. Zone 3 ([theme]): [...]
> Constraints: completely textless, no words, no characters, no kanji, no seals, no numbers, no UI elements, no icons.

**戰鬥背景**
> A Japanese hand-drawn 2D game battle scene, watercolor storybook style, [warm / dark] fantasy lighting. Perspective: [side-view arena / isometric 45-degree]. Clear foreground elements, spacious center battleground, rich themed background.
> Environment: [theme]. Features: [key elements]. Creatures: [specific creatures / pure background scene without any creatures or characters].
> Constraints: no text, no Asian characters, no seals, no numbers, no status icons, no HP/MP bars, no interface.

## B5 工作流程
1. 判斷類型：多關卡路線→大地圖；單一戰鬥區或背景→戰鬥背景。
2. 提取主題與要不要生物；把中文需求轉成水彩視覺特徵（例如 glowing lava waterfalls、snow-covered pine trees、underwater dragon palace with glowing pearls）。
3. 套用範本，並在最後重申無文字規定。
4. 輸出英文提示詞、建議尺寸、檔名（英文，例如 bg-章-關.jpg）；回來後檢查有沒有偷偷出現文字或印章。

---

# 部門/30　C 繪圖工具選用（Copilot Designer／Google ImageFX／Adobe Firefly，Eric 11-06 加入）

## C1 先講清楚：誰來按「生成」
- 這三個都是要登入的網頁工具，總監（Claude）**不能直接操作**。分工固定：總監寫好英文提示詞＋尺寸＋背景色＋英文檔名 → Eric 貼到工具生成、下載 → 圖片傳回對話 → 體驗員檢查（A6 第 4 步）。
- 畫風、無文字、檔名規則一律照 A1～A6、B1～B5；工具只是「換一台印表機」，不改規矩。Canva 製作的圖仍照 10-20 的決定可用；SVG 手繪圖仍不用。

## C2 三個工具的定位（名稱與功能常改版，開用前以工具現況為準）
| 工具 | 登入 | 適合先試的用途 | 要小心 |
|---|---|---|---|
| Adobe Firefly | Adobe 帳號 | 角色、怪物、卡片；可用參考圖鎖定同一個勇者造型（要實測效果） | 免費額度有限；商用條款以 Adobe 當時官方頁面為準 |
| Google ImageFX（Google Labs） | Google 帳號 | 地圖、戰鬥背景、道具；提示詞可短、可反覆微調 | 是不是開放給泰國帳號、有沒有額度限制，Eric 實測後回填 |
| Copilot Designer（微軟，名稱常變：Image Creator／Designer） | 微軟帳號 | 快速出多張草稿、挑構圖 | 名稱與入口常換；每日快速生成次數有限 |
- 想先選工具時：要「同一角色多姿勢」→ 先試有參考圖功能的；要「大量草稿」→ 先試額度多的；要「地圖背景」→ 任一個都可，挑畫風最接近水彩的。

## C3 每個工具都要先實測的 5 題（Eric 測完把結果填在 C5）
1. 純黑 #000000 背景、沒有地面陰影（A5 規則 1）能不能做到？
2. 「no text, no letters, no numbers」有沒有偷偷出現文字或印章？
3. 主體外圍白色粗描邊（A2、A5 規則 2）有沒有？
4. 一張圖橫排 4 個姿勢、互不重疊、同一角色（A5 四姿勢）穩不穩？
5. 拿現有勇者圖當參考圖，造型像不像（A5 規則 5）？
- 做不到的項目不要硬用該工具做那一類素材；改交給能做到的工具，或由 Eric 用 Canva。

## C4 使用規則（交付前必過）
1. 不上傳學生照片、姓名、班級等個資到這些工具（鐵律見部門/40）。素材一律用虛構角色與場景。
2. 每張圖登記：用哪個工具、生成日期、提示詞、授權／使用條款依據（比照音樂素材的登記規則）。
3. 工具生出來的圖要檢查：畫風與現有素材一致、沒有文字、去背乾淨（跑 cut_poses.py／cut_rig.py 後再看一次）、檔案大小（建議 WebP、單張 ≤150KB）。
4. 三個工具的提示詞語言：用本部門範本的英文版；中文需求先由總監轉成英文視覺特徵，不要直接貼中文。
5. 同一款遊戲的同一類素材（例如全部怪物）盡量固定用同一個工具，畫風才不會跳。

## C5 實測紀錄（待 Eric 回填）
| 工具 | 純黑背景 | 無文字 | 白描邊 | 四姿勢橫排 | 參考圖一致 | 泰國可用／額度 | 結論 |
|---|---|---|---|---|---|---|---|
| Adobe Firefly | | | | | | | |
| Google ImageFX | | | | | | | |
| Copilot Designer | | | | | | | |

---

### 15. 美術素材規格【美】【包】

#### 15.1 共同畫風【S5】
- 全水彩（暗場景用暗色水彩）、白描邊、**圖上不放文字**（文字由程式疊）、PNG 透明背景。

#### 15.2 JB1 圖檔清單【S4】
- `images/shop/`：53 張商店圖示，256×256（檔名＝商品 `file` 欄位，例 potion-heal-small.png）。
- `images/lobby/`：大廳實景圖 — 主題背景 1600×900（theme-default/seaside/starry-attic/snow-cabin/magic-study）、夥伴與擺飾 256×256、翅膀／光輪 600×600（左右對稱）、魔法陣 600×300（橢圓）、環繞物 256×256。
- `images/ui/`：大廳下方 7 個圓按鈕 128×128（hero、duel、wrong-practice、adventure、daily-quest、shop、bag）。
- 目前 JB1 實際已有：shop 53、lobby、ui 7、rig 身體＋手臂、軍階 0 四姿勢、頭像、裝備圖。
- ⚠ 清單只有 53 張，商店有 57 項：軍營／森林樹屋／糖果屋／城堡 4 個主題沒有正式圖檔名（file 是 1、2、3、6）。
- 環繞物分前後兩層繞勇者；神聖光輪放頭頂（依各勇者頭部位置）；翅膀走「圖片規格 A 案」【S7 放置說明】。

#### 15.3 對戰姿勢與揮劍動畫【S2】【S6】
- 每個軍階 4 張姿勢：idle 待機、attack 出招、hit 受擊、win 勝利（`poses.0～6`，空白沿用頭像）。
- 揮劍骨架 rig：身體圖＋獨立手臂圖，參數 height 72、肩點 (0.6945, 0.4)、轉軸 (0.165, 0.482)、手臂比例 1.86、舉劍 −72°／下劈 58°、260／130／300 毫秒、劍尖與護手座標、拖尾；`cut_poses.py`／`cut_rig.py` 切圖。
- 完整流程見 舊總監 部門/305。

#### 15.4 整數勇者資源命名【S1】
- 勇者 `assets/hero/hero-{idle,run-right,run-left,attack,hurt,lose}`；魔王 `assets/bosses/章名/monster-大關-小關.png`；背景 `assets/stages/章名/bg-1-1.jpg`；商店主題 1600×814；新角色六張狀態圖；配件透明 PNG＋錨點 `{cx,cy,w}`；壁紙規格見 舊總監 部門/307。

#### 15.5 JB2 圖檔【S3】
- `images/battle/<ID>.png`、`images/cards/<ID>.png`（400～500px 以上、正方形）；目前只有第 1 章有圖，15 張約 15MB → 建議 WebP、單張 ≤150KB。

#### 15.6 視覺代幣【S3】
- CSS 變數 `--ink #161a2e、--ink2 #20264a、--line #3a4270、--bronze #d2a24c、--paper #f1e8d2、--red #d24a33、--jade #43a58f、--txt #e9e4d4`；標題 Noto Serif TC、內文 Noto Sans TC；支援 prefers-reduced-motion。JB1 也用 `--bronze` 同一套色。

#### 15.7 提示詞來源【S5】【S6】
- 人物卡片與地圖的水彩提示詞規則已收進 舊總監 的部門/30、B。

---

### 16. 音樂音效【工】【美】
- 整數勇者：地圖 Town & Hub、各大關一首；可在修改器換 mp3，找不到就即時合成；音效用 Web Audio 合成【S1】。
- JB1：`bgm.js`（BGM.play('battle')、BGM.clang 打鐵聲），右上 🔊 靜音存 `ms-mute`【S2】。
- 外部評分有「音樂音效製作策略」段落【S7】；音樂授權規則已定：自製或免費素材，需登記來源與授權。

---

## 通用規則表（原通用規則全文）
| 項目 | 決定 | 日期 |
|---|---|---|
| 畫風 | 全水彩：角色、商店物品、卡片、地圖一致；暗色主題用「暗色水彩」；角色輪廓有白邊；圖上不放文字，文字由程式疊；缺圖自動退回 emoji／向量圖 | 10-17 |
| 介面色 | 預設用深藍＋金銅色代幣（--ink #161a2e、--ink2、--line、--bronze #d2a24c、--paper、--red、--jade、--txt） | 10-19 |
| 音樂 | 只用自製或免費素材；每個世界觀 4 首（大廳／戰鬥／Boss／勝利），音效全系列共用一套；每個素材登記來源與授權 | 10-19 |

## v1.1 新增（2026-10-21）
| 項目 | 決定 | 日期 |
|---|---|---|
| 圖片 | 不用 SVG 手繪圖；Canva 製作的圖可以（不一定要水彩） | 10-20 |
| JB2 待補圖 | ch2～6 戰鬥圖（images/battle/*.png）與手機版地圖背景由 Eric 用 Canva 製作；現用 emoji 備援 | 10-21 |
