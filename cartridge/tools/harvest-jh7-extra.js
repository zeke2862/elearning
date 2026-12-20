/* =========================================================
 * 補抽「看圖題」和「分步驟的互動題」（harvest-jh7-jsdom.js 沒抽的那兩種）
 * 用法（在專案根目錄開伺服器後）：
 *   N=40 node cartridge/tools/harvest-jh7-extra.js /tmp/h_extra.json
 *   node cartridge/tools/build-jh7-packs.js /tmp/h.json /tmp/h_extra.json
 * 需要 playwright（NODE_PATH 指到它）。建置時不載入答案保護 jb2-seal.js，只在本機用。
 * ========================================================= */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const out = process.argv[2], N = +process.env.N || 40, ROOT = path.join(__dirname, '../..');
const urls = ['I', 'II', 'III', 'IV'].flatMap(a => [1, 2, 3, 4].map(b => `math/JB1/stage-int.html?id=${a}-1-${b}`)).filter(u => !/=II-1-4$/.test(u))   // 整數王國：題目的圖放在 q.vis
  .concat(fs.readdirSync(ROOT + '/math/JB1').filter(f => /^stage[1-4]-[1-4]-.*\.html$/.test(f)).map(f => 'math/JB1/' + f))
  .concat([1, 2, 3, 4, 5, 6].flatMap(n => fs.readdirSync(ROOT + `/math/JB2/grade7-vol2-ch${n}`).filter(f => /^stage\d-\d-\d\.html$/.test(f)).map(f => `math/JB2/grade7-vol2-ch${n}/` + f)));
(async () => {
  const b = await chromium.launch(), res = {};
  for (const u of urls) {
    const pg = await b.newPage(); await pg.route(/jb2-seal\.js/, r => r.abort());
    await pg.goto('http://localhost:8765/' + u).catch(() => {}); await pg.waitForTimeout(700);
    const r = await pg.evaluate(N => {
      try {
        if (typeof gen !== 'function') return { items: [] };
        if (typeof G !== 'undefined' && typeof SID !== 'undefined' && G[SID]) {          // 整數王國（stage-int.html）：每種題型各抽，圖在 q.vis；只收題目文字提到「圖」的
          const items = [], seen = new Set();
          for (const t of Object.keys(G[SID])) { let n = 0; for (let i = 0; i < N * 4 && n < N; i++) { let q; try { q = gen(t); } catch (e) { break; }
            if (!q || !q.vis || !/圖中|如圖|下圖|上圖|圖上|看圖|下表|上表|表中/.test(String(q.text))) continue;
            const k = q.text + '|' + q.ans + '|' + String(q.vis).length; if (seen.has(k)) continue; seen.add(k); n++;
            items.push({ m: '', t, text: q.text, ans: q.ans, options: q.options, hint: q.hint, explain: q.explain, svg: String(q.vis), ansText: '', steps: null }); } }
          return { items };
        }
        const src = gen.toString(); let types = [...new Set([...src.matchAll(/\bt\s*===?\s*['"]([^'"]+)['"]/g)].map(m => m[1]))];
        try { if (window.G131 && G131.TYPES) [].concat(G131.TYPES).forEach(x => { if (typeof x === 'string' && !types.includes(x)) types.push(x); }); } catch (e) {}
        let modes = []; try { modes = Object.keys(MODES); } catch (e) {}
        const items = [], seen = new Set();
        for (const m of (modes.length ? modes : [null])) {
          if (m !== null) { try { mode = m; } catch (e) {} }
          for (const t of (types.length ? types : [undefined])) {
            let n = 0;
            for (let i = 0; i < N * 4 && n < N; i++) {
              let q; try { q = gen(t); } catch (e) { break; }
              if (!q || q.text === undefined) continue;
              const fig = q.svg && !q.draw, steps = (!q.options || !q.options.length) && Array.isArray(q.steps) && q.steps.length;
              if (!fig && !steps) continue;
              const k = q.text + '|' + (q.svg || '').length + '|' + q.ans; if (seen.has(k)) continue; seen.add(k); n++;
              items.push({ m, t: t || '', text: q.text, ans: q.ans, options: q.options, hint: q.hint, explain: q.explain, svg: fig ? String(q.svg) : '', ansText: q.ansText || '',
                steps: steps ? q.steps.map(s => ({ say: s.say, ok: s.ok, wr: s.wr, line: s.line })) : null });
            }
          }
        }
        return { items };
      } catch (e) { return { err: String(e).slice(0, 100), items: [] }; }
    }, N);
    res[u] = r; console.log(u.padEnd(48), r.err ? 'ERR ' + r.err : `figure=${r.items.filter(x => x.svg).length} steps=${r.items.filter(x => x.steps).length}`);
    await pg.close();
  }
  fs.writeFileSync(out, JSON.stringify(res)); await b.close();
})();
