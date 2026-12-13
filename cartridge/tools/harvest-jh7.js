const { chromium } = require('playwright'); const fs=require('fs');
const files = process.argv.slice(3); const out = process.argv[2]; const N = +process.env.N || 60;
(async () => {
  const b = await chromium.launch(); const res = {};
  for (const f of files) {
    const pg = await b.newPage(); const errs=[]; await pg.route(/jb2-seal\.js/, r => r.abort());   // 建教材包時不載入「答案保護」，才能取得答案與解說（只在本機建置用，不影響遊戲本身）
     pg.on('pageerror',e=>errs.push(e.message.slice(0,80)));
    await pg.goto('http://localhost:8765/'+f).catch(()=>{}); await pg.waitForTimeout(700);
    const r = await pg.evaluate((N) => {
      try {
        if (typeof gen !== 'function') return { err: 'no gen' };
        const src = gen.toString(); const types = [...new Set([...src.matchAll(/\bt\s*===?\s*['"]([^'"]+)['"]/g)].map(m => m[1]))];
        const sub = [...src.matchAll(/\bt\s*===?\s*['"]([^'"]+)['"]/g)].length;
        let modes = []; try { modes = Object.keys(MODES); } catch (e) {}
        const items = [], seen = new Set(), keys = {};
        const tryT = types.length ? types : [undefined];
        const savedMode = (typeof mode !== 'undefined') ? mode : null;
        for (const m of (modes.length ? modes : [null])) {
          if (m !== null) { try { mode = m; } catch (e) {} }
          for (const t of tryT) {
            for (let i = 0; i < N * 3 && items.filter(x => x.m === m && x.t === t).length < N; i++) {
              let q; try { q = gen(t); } catch (e) { break; }
              if (!q || q.text === undefined) continue;
              Object.keys(q).forEach(k => keys[k] = (keys[k] || 0) + 1);
              const key = q.text + '|' + q.ans; if (seen.has(key)) continue; seen.add(key);
              items.push({ m, t: t || '', text: q.text, ans: q.ans, options: q.options, hint: q.hint, explain: q.explain, extra: Object.keys(q).filter(k => !['text','ans','options','hint','explain'].includes(k)) });
            }
          }
        }
        return { types, modes, keys, items };
      } catch (e) { return { err: String(e).slice(0, 100) }; }
    }, N);
    res[f] = Object.assign(r, { errs });
    console.log(f.split('/').pop().padEnd(26), r.err ? 'ERR ' + r.err : `modes=${r.modes} types=${r.types.length} items=${r.items.length} extra=${Object.keys(r.keys).filter(k=>!['text','ans','options','hint','explain'].includes(k)).join(',')}`);
    await pg.close();
  }
  fs.writeFileSync(out, JSON.stringify(res)); await b.close();
})();
