# 教材包規格（給國文科、數學課、資訊課照著做）

版本：2026-12-12｜適用：勇者綜合卡帶 `cartridge/` 與自學島入口（`cartridge/index.html?go=island`）

一句話：**一個教材包＝一個 `.js` 檔**。檔案裡寫清楚「它屬於哪個學部、年級、科目、哪一冊」，再提供每一課（單元）的出題函式。放進卡帶、加一行 `<script>`，自學島的選單就會自己長出來，玩法也會自己挑「吃得下這份題型」的。

---

## 1. 學生看到的路線

首頁（有「▶ 繼續上次」）→ 學部大島（國小／國中／高中）→ 年級 → 科目 → 練習範圍（冊 → 課／單元）→ 玩法（只列吃得下的，最近玩過、推薦排前面）→ 難度＋關卡 → 開始

學部、年級會記在學生的裝置上，下次打開直接從「科目」開始。

## 2. 三個名單（都在 `cartridge/catalog.js`）

| 名單 | 內容 | 要加東西時 |
|---|---|---|
| `levels` 學部 | `es` 國小（1～6 年級）、`jh` 國中（7～9，顯示中一～中三）、`sh` 高中（10～12，顯示高一～高三） | 通常不用動 |
| `subjects` 科目 | `chinese` 國語（華文）、`math` 數學、`it` 資訊 | **加一個科目＝加一行** |
| `links` 外部連結 | 不是答題卡帶、但要出現在某個年級科目裡的東西（例如輸入法卡帶） | 加一行 |

年級一律用全校連續編號：國小 1～6、國中 7～9、高中 10～12。這樣同一個教材包也能跨學部（例如負數放在中一）。

## 3. 教材包長什麼樣子

```js
(function () {
  window.CONTENT_PACKS = window.CONTENT_PACKS || [];
  window.CONTENT_PACKS.push({
    id: 'zh-n2-b01',                 // 全卡帶唯一，英文小寫＋數字＋減號
    series: '華文泰北版 N2 第1冊',      // 選單上顯示的名字
    subject: '國文・國小',              // 舊欄位，測試區用，照寫即可
    emoji: '📜',
    where: {                          // ★ 新：放在哪裡（自學島靠它長選單）
      level: 'es',                    // es 國小／jh 國中／sh 高中
      grades: [1],                    // 哪些年級看得到（可以多個）
      subject: 'chinese',             // 對到 catalog.js 的 subjects
      book: '01',                     // 冊別，排序用
      bookName: '第1冊（一年級上冊）',   // 選單上顯示
      edition: '泰北版 N2'             // 版本：國小國中 南一、高中 龍騰、華文 泰北版
    },
    types: ['choice', 'fill', 'tf', 'pairs'],   // 整包會出的題型
    heroImg: '../math/assets/addition-hero/hero-idle.png',   // 勇者圖（沿用即可）
    heroAtk: '../math/assets/addition-hero/hero-attack.gif',
    heroHurt: '../math/assets/addition-hero/hero-hurt.gif',
    chapters: [                       // ★ 一章＝一課或一個單元＝學生選的「練習範圍」
      {
        id: 'zh-n2-b01-l01',          // 全卡帶唯一（前面加包的 id 最保險）
        unit: '01',                   // 課次／單元編號，排序用
        name: '第1課 我起來了',
        emoji: '📖', color: '#e07a5f',
        types: ['choice', 'fill', 'tf', 'pairs'],   // 這一課會出的題型
        where: { grades: [1] },       // 選填：這一課的年級和整包不同時才寫（會蓋過整包的 where）
        stages: [ { id: '1-1', boss: '字詞小精靈', desc: '生字・生詞・拼音', t: 20,
                    img: '../math/assets/addition-hero/monster-1-1.png',
                    bg:  '../math/assets/addition-hero/bg-1-1.jpg' } ],
        gen: function (stage, mode, opts) { /* 回傳一題，見第 4 節 */ }
      }
    ]
  });
})();
```

- 沒寫 `where` 的包不會出現在自學島，只會在「測試區」卡帶裡（例如華文生詞示範包 `zh-demo`）。
- `stages`：每課至少 1 關。`t` 是挑戰模式每題秒數。怪物圖、背景先沿用 `math/assets/`，不用新畫。
- 一冊一個檔最好管理（例如 `packs/zh-n2-b01.js`、`packs/math-ny-g5a.js`）。

## 4. 每一題的格式

`gen(stage, mode, opts)` 每次回傳**一題**：

| 欄位 | 必填 | 說明 |
|---|---|---|
| `type` | ✔ | 題型，見下表 |
| `q` | ✔ | 題目。舊玩法會在後面自動加「 = ?」，所以寫成「等號左邊」的樣子，例如「「天亮」的拼音」 |
| `ans` | ✔ | 正確答案 |
| `wrong` | 單選類 ✔ | 剛好 3 個誘答，**不可以也是對的** |
| `hint` | ✔ | 教學模式的小老師提示（不能直接洩漏答案） |
| `explain` | ✔ | 答錯時的解說：要教會，不是只說「答案是 X」 |
| `concept` | ✔ | 這題考的觀念（某個字、某個詞、「進位」）。錯題複習靠它在別的玩法換一題同觀念的新題 |
| `py` | 選填 | 拼音（華文用）。外殼目前不會自動顯示，要讓學生看到拼音請直接寫進 `q` 或選項 |
| `src` | 選填 | 出處，例如「第1冊第1課」，之後做學習報告用 |

題型（和卡帶的題型標籤一致）：

| type | 名稱 | 格式重點 |
|---|---|---|
| `choice` | 單選 | `ans` ＋ `wrong` 三個 |
| `number` | 數字 | 跟單選一樣，答案是數字（數學）。打字輸入的玩法只吃這種 |
| `fill` | 填空 | 跟單選一樣，`q` 裡用「＿＿」標空格 |
| `tf` | 是非 | `ans: true` 或 `false` |
| `pairs` | 配對 | `pairs: [[左,右],…]`（4～6 組），`ans: '全部配對'` |
| `order` | 排序 | `items` 放正確順序（卡帶會自己打亂），`ans` 同 `items` |

`choice`、`number`、`fill` 三種互通，大部分玩法都吃得下。

### gen 一定要遵守

1. `opts.types`：這個玩法這次只吃這些題型，**只出裡面的**。
2. `opts.concept`：有值時是錯題複習，請出**同一個觀念的新題**（換數字、換句子）。
3. 每課至少 20 種不同的題，避免學生一直看到同一題。
4. 不要回傳 `null`；卡帶最多重試 30 次。
5. 誘答要像「學生真的會犯的錯」（數學：忘記進位；華文：形近字、同音字、聲調錯）。

## 5. 怎麼讓它出現在選單（註冊）

1. 把檔案放進 `cartridge/packs/`。
2. 在 `cartridge/index.html` 的「教材包」那一段加一行：
   `<script src="packs/你的檔名.js"></script>`
3. 完成。自學島會照 `where` 把它放進對的學部、年級、科目；玩法會照 `types` 自動過濾。

要用學校原有的資料檔時（例如 `CHINESE/ESHENGZI/character-books-data.js`），在你的包前面多加一行 `<script>` 載入它，包裡直接讀它的變數，不要複製一份資料。

## 6. 自己檢查

- 直接進某一課：`cartridge/index.html?m=B&c=章的id`（B＝泡泡封印，也可以換其他玩法代號）。
- 走一次完整路線：`cartridge/index.html?go=island`。
- 出包前用電腦和手機各玩一次：題目有沒有重複、誘答會不會也是對的、解說看不看得懂。

## 7. 範例

- `cartridge/packs/zh-n2-b01.js`：華文泰北版 N2 第1冊（一年級上冊）15 課，直接讀 `CHINESE/ESHENGZI/character-books-data.js` 的生字生詞和拼音出題（看拼音選字、看字選拼音、詞語填字、拼音對不對、詞語配拼音）。把檔案最上面的 `BOOK = '01'` 改成別冊、`id` 和 `where` 跟著改，就是另一冊。
- `cartridge/content-hero-math.js`：數學勇者六章，示範「每一章放在不同年級」（章裡的 `where`）。
