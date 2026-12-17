// 倉庫番驗證（純 node，不需安裝套件）
// 用法：node check_sokoban.js ../standalone/sokoban.html lib-levels.json
// 1) 取出 sokoban.html 裡 ENGINE-START～ENGINE-END 的純函式，把 lib-levels.json 每一關的解答重播，確認全部通關
// 2) 檢查頁面內建的每一關（所有關卡集）格式都合法（1 個工人、箱子數 = 目標數）
// 3) 檢查匯入解析：標準格式、用 - 代表地板、含 Title 行
const fs = require('fs');
const [, , htmlPath, libPath] = process.argv;
const html = fs.readFileSync(htmlPath, 'utf8');
const eng = html.split('/* ENGINE-START */')[1].split('/* ENGINE-END */')[0];
const data = JSON.parse(html.split('const DATA = ')[1].split(';\nconst PACKS')[0]);
const api = new Function(eng + ';return {parseXSB,step,isWin,parseCollection};')();
let bad = 0, total = 0;

data.packs.forEach(p => p.levels.forEach((l, i) => {
  total++;
  if (!api.parseXSB(l.x.replace(/\|/g, '\n')).ok) { bad++; console.log('格式不合法', p.id, i + 1); }
}));
console.log('內建關卡', total, '個，不合法', bad);

if (libPath) {
  const lib = JSON.parse(fs.readFileSync(libPath, 'utf8'));
  lib.forEach((d, i) => {
    const l = api.parseXSB(d.xsb);
    let s = { player: l.player, boxes: l.boxes.slice() };
    for (const ch of d.sol) {
      const r = api.step(l, s, ch);
      if (!r) { console.log('解答不合法', i + 1); bad++; return; }
      s = { player: r.player, boxes: r.boxes };
    }
    if (!api.isWin(l, s.boxes)) { console.log('沒通關', i + 1); bad++; }
  });
  console.log('原創關卡重播', lib.length, '關');
}

const imp = api.parseCollection('; x\n#####\n#.@ #\n# $ #\n#####\n\nTitle: two\n  ####\n###$.###\n#--@---#\n########\n');
console.log('匯入解析', imp.length, '關', imp.map(b => api.parseXSB(b.x.replace(/\|/g, '\n')).ok), imp.map(b => b.t));
console.log(bad ? '有問題！' : '全部通過');
process.exit(bad ? 1 : 0);
