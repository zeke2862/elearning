/* =========================================================
 * 中一數學題目抽取（jsdom 版，不需要瀏覽器）：把原本遊戲每一關的出題程式跑很多次，存成 JSON
 * 用法（在專案根目錄）：
 *   python3 -m http.server 8765 &
 *   npm i jsdom（裝在任何資料夾都可以，NODE_PATH 指過去）
 *   N=40 node cartridge/tools/harvest-jh7-jsdom.js /tmp/h.json            ← 不給網址就抽全部中一的關卡
 *   node cartridge/tools/build-jh7-packs.js /tmp/h.json
 * 只在本機建教材包時用：不載入「答案保護」jb2-seal.js，才拿得到答案與解說；不會改到遊戲本身。
 * ========================================================= */
const { JSDOM, ResourceLoader, VirtualConsole } = require('jsdom'); const fs = require('fs');
const out = process.argv[2], N = +process.env.N || 40, ROOT = require("path").join(__dirname, "../.."), FS = require("fs");
let urls = process.argv.slice(3);
if (!urls.length) {   // 預設：第1冊三章＋第2冊六章的每一關
  urls = ["I", "II", "III", "IV"].flatMap(a => [1, 2, 3, 4].map(b => `math/JB1/stage-int.html?id=${a}-1-${b}`)).filter(u => !/=II-1-4$/.test(u))
    .concat(["5-1", "5-2", "6-1", "6-2", "6-3", "6-4", "6-5", "7-1", "7-2", "7-3"].map(x => "math/JB1/algebra-stage.html?id=" + x))
    .concat(FS.readdirSync(ROOT + "/math/JB1").filter(f => /^stage[1-4]-[1-4]-.*\.html$/.test(f)).map(f => "math/JB1/" + f))
    .concat([1, 2, 3, 4, 5, 6].flatMap(n => FS.readdirSync(ROOT + `/math/JB2/grade7-vol2-ch${n}`).filter(f => /^stage\d-\d-\d\.html$/.test(f)).map(f => `math/JB2/grade7-vol2-ch${n}/` + f)));
}
class RL extends ResourceLoader { fetch(url, o) { if (/jb2-seal\.js|supabase|cdn\.|googleapis|youtube/.test(url)) return Promise.resolve(Buffer.from('')); return super.fetch(url, o); } }
const CODE = `(function(N){
 const res={items:[],kind:''};
 const strip=s=>String(s==null?'':s);
 try{
  if (typeof STAGE_DEFS!=='undefined' && typeof SID!=='undefined' && STAGE_DEFS[SID]) { res.kind='alg';
    const seen=new Set(); for(let i=0;i<N*6&&res.items.length<N;i++){ let q; try{q=STAGE_DEFS[SID].gen();}catch(e){res.err=String(e);break}
      const k=q.promptHTML+'|'+q.correctIndex+'|'+(q.opts||[]).join(); if(seen.has(k))continue; seen.add(k);
      res.items.push({m:'',t:q.qtype||'',text:q.promptHTML,ans:(q.opts||[])[q.correctIndex],options:q.opts,hint:q.hint||'',explain:q.explain||'',extra:Object.keys(q)}); }
    return res; }
  if (typeof G!=='undefined' && typeof SID!=='undefined' && G[SID] && typeof gen==='function') { res.kind='int';
    let modes=[]; try{modes=Object.keys(MODES)}catch(e){}
    const ts=Object.keys(G[SID]); const seen=new Set();
    for(const t of ts){ let n=0; for(let i=0;i<N*4&&n<N;i++){ let q; try{q=gen(t)}catch(e){res.err=(res.err||'')+t+':'+String(e).slice(0,60)+';';break}
      const k=q.text+'|'+q.ans; if(seen.has(k))continue; seen.add(k); n++;
      res.items.push({m:'',t,text:q.text,ans:q.ans,options:q.options,hint:q.hint,explain:q.explain,vis:q.vis?String(q.vis).slice(0,300):'',extra:Object.keys(q).filter(k=>!['text','ans','options','hint','explain','type','steps'].includes(k))}); } }
    return res; }
  if (typeof gen!=='function') return {err:'no gen'};
  res.kind='gen';
  const src=gen.toString(); let types=[...new Set([...src.matchAll(/\\bt\\s*===?\\s*['"]([^'"]+)['"]/g)].map(m=>m[1]))];
  try{ if(typeof PLAN!=='undefined'&&Array.isArray(PLAN)) PLAN.flat(3).forEach(x=>{if(typeof x==='string'&&!types.includes(x))types.push(x)}) }catch(e){}
  try{ if(window.G131&&G131.TYPES) [].concat(G131.TYPES).forEach(x=>{if(typeof x==='string'&&!types.includes(x))types.push(x)}) }catch(e){}
  res.types=types;
  let modes=[]; try{modes=Object.keys(MODES)}catch(e){}
  const seen=new Set(); const tryT=types.length?types:[undefined];
  for(const m of (modes.length?modes:[null])){ if(m!==null){try{mode=m}catch(e){}}
    for(const t of tryT){ for(let i=0;i<N*3&&res.items.filter(x=>x.m===m&&x.t===(t||'')).length<N;i++){ let q; try{q=gen(t)}catch(e){break}
      if(!q||q.text===undefined)continue; const k=q.text+'|'+q.ans; if(seen.has(k))continue; seen.add(k);
      res.items.push({m,t:t||'',text:q.text,ans:q.ans,options:q.options,hint:q.hint,explain:q.explain,extra:Object.keys(q).filter(k=>!['text','ans','options','hint','explain'].includes(k))}); } } }
  return res;
 }catch(e){return {err:String(e).slice(0,200)}}
})(${N})`;
(async () => {
  const all = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {};
  for (const u of urls) {
    const vc = new VirtualConsole(); const errs = []; vc.on('jsdomError', e => errs.push(String(e.message).slice(0, 80)));
    let dom; try {
      dom = await JSDOM.fromURL('http://localhost:8765/' + u, { runScripts: 'dangerously', resources: new RL(), pretendToBeVisual: true, virtualConsole: vc,
        beforeParse(w) { w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: () => () => ({}) }); w.matchMedia = () => ({ matches: false, addListener() {}, addEventListener() {} }); w.AudioContext = function () { return new Proxy({}, { get: () => () => ({}) }); }; w.scrollTo = () => {}; } });
    } catch (e) { console.log(u, 'LOADERR', e.message); continue; }
    await new Promise(r => setTimeout(r, 1500));
    let r; try { r = dom.window.eval(CODE); } catch (e) { r = { err: String(e) }; }
    all[u] = Object.assign(r || {}, { errs: errs.slice(0, 3) });
    console.log(u.padEnd(48), r.err ? 'ERR ' + r.err : `${r.kind} items=${r.items.length}`, errs.length ? '(page errs ' + errs.length + ': ' + errs[0] + ')' : '');
    dom.window.close();
  }
  fs.writeFileSync(out, JSON.stringify(all));
  process.exit(0);
})();
