/* =========================================================
 * 自學島名單（學部、科目、外部連結）— 規格見 PACK-SPEC.md
 * 加一個科目＝在 subjects 加一行；加一個外部練習＝在 links 加一行。
 * 教材包自己用 where 說明放在哪個學部、年級、科目，不用寫在這裡。
 * 年級用全校連續編號：國小 1～6、國中 7～9、高中 10～12。
 * ========================================================= */
window.CART_CATALOG = {
  storageKey: 'island',                 // 記住學生上次選的學部、年級（存在卡帶存檔裡）
  levels: [
    { id: 'es', name: '國小', emoji: '🏝️', island: '童趣島', color: '#81b29a', grades: [1, 2, 3, 4, 5, 6], gradeNames: ['一年級', '二年級', '三年級', '四年級', '五年級', '六年級'], edition: '南一' },
    { id: 'jh', name: '國中', emoji: '🌋', island: '探險島', color: '#e07a5f', grades: [7, 8, 9], gradeNames: ['中一', '中二', '中三'], edition: '南一' },
    { id: 'sh', name: '高中', emoji: '🏔️', island: '登峰島', color: '#3d8fb0', grades: [10, 11, 12], gradeNames: ['高一', '高二', '高三'], edition: '龍騰' }
  ],
  // 島的圖：放一張 islands/學部代號.jpg（例如 islands/es.jpg，Canva 做的就可以）就會顯示，沒有圖就用上面的 emoji
  islandImg: id => ({ es: 'assets/elementary-island.webp', jh: 'assets/junior-high-island.webp', sh: 'assets/senior-high-island.webp' }[id] || ''),

  subjects: [
    { id: 'chinese', name: '國語（華文）', emoji: '📜' },
    { id: 'math', name: '數學', emoji: '🔢' },
    { id: 'it', name: '資訊', emoji: '💻' }
  ],

  // 不是答題卡帶、但要出現在某個學部／年級／科目裡的練習（點了會開新頁）
  links: [
    { id: 'typing', level: ['jh', 'sh'], subject: 'it', emoji: '⌨️', name: '輸入法卡帶', desc: '英打／中打：跑酷、塔防、卡牌、小店、全班生存＋檢定之路（目標 30 WPM）', href: '../typing-cartridge/index.html' }
  ]
};
