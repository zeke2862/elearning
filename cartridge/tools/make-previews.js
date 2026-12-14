/* =========================================================
 * 重做「選玩法」畫面的預覽圖：用真的瀏覽器把每個玩法開起來，截遊戲畫面存成 previews/代號.jpg
 * 用法（專案根目錄先開伺服器 python3 -m http.server 8765；需要 playwright）：
 *   NODE_PATH=... node cartridge/tools/make-previews.js [代號,代號…]      ← 不給代號就全部重做
 * 3D 玩法需要 WebGL（headless chromium 加 --use-gl=swiftshader）。
 * ========================================================= */
const { chromium } = require('playwright'); const path = require('path');
const IDS = (process.argv[2] || 'A,B,C,D,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,TD,SV,SB').split(',');
const D3 = ['H', 'I', 'P', 'S', 'X'];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const id of IDS) {
    const pg = await b.newPage({ viewport: { width: 900, height: 1100 } }); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.addInitScript(() => { try { const k = 'cartridge_v1', d = JSON.parse(localStorage.getItem(k) || '{}'); d.avatar = Object.assign({ own: [], wear: {} }, d.avatar, { profile: { gender: 'm', name: '小勇者' } }); localStorage.setItem(k, JSON.stringify(d)); } catch (e) {} });
    await pg.goto(`http://localhost:8765/cartridge/index.html?m=${id}&c=add&mode=battle`); await pg.waitForTimeout(D3.includes(id) ? 4200 : 2600);
    if (id === 'P') { for (let i = 0; i < 4; i++) { if (await pg.locator('.sail3 #nx').count()) { await pg.evaluate(() => document.querySelector('.sail3 #nx').click()); await pg.waitForTimeout(250); } } await pg.waitForTimeout(800); }
    if (id === 'X') { await pg.evaluate(() => { const x = window.__X3; if (!x) return; x.inv.brick = 40; x.inv.window = 6; x.inv.roof = 12; x.inv.door = 2; x.inv.tree = 6; x.setSel('brick'); }); const cv = await pg.locator('#cv').boundingBox();
      const cell = (i, j) => [cv.x + cv.width / 2 + (i - 3) * 34, cv.y + cv.height / 2 + 6 + (j - 2) * 26];
      for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const [px, py] = cell(i, j); await pg.mouse.click(px, py); await pg.waitForTimeout(60); }
      await pg.evaluate(() => window.__X3.setSel('roof')); for (let i = 0; i < 6; i++) { const [px, py] = cell(i, 1); await pg.mouse.click(px, py - 20); await pg.waitForTimeout(60); }
      await pg.evaluate(() => window.__X3.setSel('tree')); await pg.mouse.click(cv.x + 80, cv.y + cv.height - 70); await pg.waitForTimeout(600); }
    if (id === 'Y') await pg.waitForTimeout(500);
    const el = pg.locator('#qfig.on, #arena').first(); const arena = await pg.locator('#arena').boundingBox();
    const top = await pg.locator('#hud').boundingBox();
    const clip = { x: arena.x, y: top ? top.y : arena.y, width: arena.width, height: Math.min(arena.height + (arena.y - (top ? top.y : arena.y)), arena.width * 0.62) };
    await pg.screenshot({ path: path.join(__dirname, '../previews', id + '.png'), clip });
    console.log(id, errs.length ? errs.slice(0, 2) : 'ok'); await pg.close();
  }
  await b.close();
  // PNG → 16:10 的 640×400 JPG（需要 python3 + Pillow）
  require('child_process').execFileSync('python3', ['-c', `
from PIL import Image
import glob, os
for f in glob.glob(${JSON.stringify(path.join(__dirname, '../previews') + '/*.png')}):
    im = Image.open(f).convert('RGB'); w, h = im.size; th = int(w * 10 / 16)
    if h > th: im = im.crop((0, 0, w, th))
    im.resize((640, 400), Image.LANCZOS).save(f[:-4] + '.jpg', quality=82, optimize=True); os.remove(f)
`]);
})();
