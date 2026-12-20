/* =========================================================
 * 角色骨架規格（紙娃娃／樂高式）：每個零件放哪裡、多大、誰在前面誰在後面。
 * 畫布固定 200×200（單位），角色站在地面 y=182，頭在上方。
 * 每張零件圖先去背、裁到剛好貼邊，再依這裡的「錨點＋寬度」縮放放上去——
 * 所以 AI 畫出來的圖不管原本多大，都會被這份規格對齊，零件才能任意搭配。
 *   cx,cy ＝ 零件中心（或指定錨點）　w ＝ 放上去的寬度　anchor ＝ 圖上哪一點對準 (cx,cy)
 *     'c' 中心　'b' 底邊中點　't' 頂邊中點
 * 顏色：tint:'hair' 用髮色、'outfit' 用衣服色、'acc' 用配件色、'skin' 用膚色（只染膚色像素），沒寫＝照原圖。
 * ========================================================= */
window.HERO_RIG = {
  size: 200, floorY: 182, headC: [100, 62],
  /* 由後往前的畫法順序（layer 愈前面愈後畫） */
  order: ['aura', 'pet', 'wings', 'pack_back', 'cape', 'tail', 'hair_back', 'ears_behind', 'body', 'outfit', 'pack_front', 'head', 'ears', 'face_extra', 'hair', 'glasses', 'hat', 'hand_left', 'hand_right'],
  slots: {
    aura:      { cx: 100, cy: 182, w: 124, anchor: 'c', note: '腳下的發光圈（程式畫，不用 AI 圖）' },
    pet:       { cx: 160, cy: 182, w: 46,  anchor: 'b', note: '夥伴站在右下角，腳貼地面' },
    wings:     { cx: 100, cy: 118, w: 190, anchor: 'c', note: '小翅膀，在身體後面，左右對稱展開' },
    pack_back: { cx: 100, cy: 120, w: 84,  anchor: 'c', note: '書包從肩膀兩側探出一點點' },
    cape:      { cx: 100, cy: 100, w: 112, anchor: 't', tint: 'cape', note: '披風：頂邊貼肩膀，往下垂到腿邊' },
    tail:      { cx: 128, cy: 160, w: 46,  anchor: 'c', note: '貓尾／龍尾，從身體右後方露出來' },
    hair_back: { cx: 100, cy: 62,  w: 118, anchor: 'c', tint: 'hair', note: '長髮、雙辮子在頭後面的那一層' },
    ears_behind: { cx: 100, cy: 62, w: 116, anchor: 'c', note: '' },
    body:      { cx: 100, cy: 182, w: 78,  anchor: 'b', tint: 'skin', note: '裸身人偶（只有皮膚）：脖子到腳，身形 slim ×0.85、sturdy ×1.2 只拉寬度' },
    outfit:    { cx: 100, cy: 182, w: 96,  anchor: 'b', tint: 'outfit', note: '衣服連手臂、褲子、鞋子一整件，蓋在人偶上（膚色像素會跟著膚色換）' },
    pack_front: { cx: 100, cy: 118, w: 60, anchor: 'c', note: '背帶（從正面看到的兩條肩帶）' },
    head:      { cx: 100, cy: 62,  w: 88,  anchor: 'c', tint: 'skin', note: '光頭＋臉（圓／鵝蛋／方三種），膚色換色' },
    ears:      { cx: 100, cy: 66,  w: 112, anchor: 'c', tint: 'skin', note: '精靈耳：左右兩邊露出來' },
    face_extra: { cx: 100, cy: 72, w: 72,  anchor: 'c', note: '貓鬍鬚等臉上的裝飾' },
    hair:      { cx: 100, cy: 56,  w: 112, anchor: 'c', tint: 'hair', note: '前髮／頭髮主體：蓋住頭頂，臉的部分要鏤空。圖的高度依髮型不同' },
    glasses:   { cx: 100, cy: 66,  w: 70,  anchor: 'c', tint: 'acc', note: '眼鏡對準兩眼' },
    hat:       { cx: 100, cy: 36,  w: 96,  anchor: 'b', tint: 'acc', note: '帽子底邊貼在頭頂（y≈36）；皇冠 w=66、派對帽 w=60、草帽 w=134、禮帽 w=84、頭盔 w=104' },
    hand_left: { cx: 56,  cy: 140, w: 40,  anchor: 'c', note: '左手（畫面左邊）拿盾牌' },
    hand_right: { cx: 144, cy: 146, w: 36, anchor: 'b', note: '右手（畫面右邊）握劍／傘／燈籠／魔杖：圖的「握把」對準手的位置，往上長' }
  },
  /* 各零件的細部寬度（覆寫 slots 的 w）和髮型的垂直位置 */
  fit: {
    hat: { bow: 56, top: 84, grad: 92, helm: 104, crown: 66, cap: 100, party: 60, straw: 134 },
    hair: { short: { w: 112, cy: 54 }, spiky: { w: 116, cy: 48 }, bun: { w: 112, cy: 46 }, ponytail: { w: 118, cy: 58 }, twin: { w: 130, cy: 72 }, long: { w: 124, cy: 84 } },
    hand: { sword: { w: 30 }, umb: { w: 80 }, lan: { w: 26 }, wand: { w: 26 }, shield: { w: 44 } },
    pet: { chick: 36, cat: 44, dog: 46, owl: 40, dragon: 48 },
    glasses: { round: 66, square: 68, sun: 70 },
    bodyW: { slim: .86, normal: 1, sturdy: 1.2 }
  }
};
