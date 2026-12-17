/* =========================================================
 * 遊戲模組（第四輪，Eric 12-11）：7 種熱門新玩法
 *   國小：W 經營小店、X 沙盒建造、Y 換裝秀
 *   國中：Z 卡牌對戰、TD 塔防、SV 生存淘汰（單機版：你對電腦對手）、SB 劇情分支
 * 每個玩法的「作答」都在遊戲動作裡：拿商品給客人、開材料箱、挑衣架、出牌打符文、蓋塔、站到格子上、選故事裡的物件。
 * 可調數字都在 cartridge-config.js（shop、sandbox、dress、cards、tower、survive、story）。
 * 題型：除了單選（含數字、填空），也吃是非（tf）；沙盒建造、劇情分支還吃排序（order：句子重組）。
 * 圖片只沿用教材包裡原本的怪物與背景，其餘用 emoji 與 CSS，沒有新增圖檔。
 * ========================================================= */
(function () {
  const K = window.CART_KIT, put = K.put, esc = K.esc, R = K.R, shuffle = K.shuffle;
  const pick = a => a[R(0, a.length - 1)];
  const AV = () => window.CART_AVATAR;

  /* ---------- 共用：題目文字、選項、排序 ---------- */
  const T = {
    // 數學題後面加「= ?」；中文題加問號；填空題（有＿＿）原樣顯示
    ask(q) {
      const s = String(q.q);
      if (/[？?]$/.test(s) || /□/.test(s)) return s; if (/[=＝]/.test(s)) return s + '？';      // 填空（□）已經是完整的算式；有等號的是非題加「？」
      if (/[㐀-鿿]/.test(s) && /[是幾多少哪嗎呢]/.test(s) && !/[+−×÷]/.test(s)) return s + '？'; if (!/[㐀-鿿]/.test(s) || (q.type === 'number' && !/[？?：:。！]$/.test(s))) return s + ' = ?';   // 已經是問句（？結尾）就不再加
      if (q.type === 'order' || /[＿_]/.test(s) || /[？?：:。！]$/.test(s)) return s;
      return s + '？';
    },
    // 是非題只有 ○ ✕ 兩個；其他是「答案＋誘答」洗牌，最多 n 個
    opts: (q, n) => q.type === 'tf' ? [true, false] : shuffle([q.ans].concat((q.wrong || []).slice(0, Math.max(1, (n || 4) - 1)))),
    lab: v => esc(FMT(v)),
    ok: (S, q, v) => v != null && S.same(Array.isArray(v) ? v.join('') : v, Array.isArray(q.ans) ? q.ans.join('') : q.ans),
    keys: (btns, fn) => { KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= btns.length) fn(n - 1); }; },
    // 排序題（句子重組）：依序點詞，點錯可以點上面的詞拿回來
    order(S, host, q, done) {
      let pool = shuffle(q.items.map((w, i) => ({ w, i })));
      for (let t = 0; t < 6 && pool.every((p, k) => p.i === k); t++) pool = shuffle(pool);
      const picked = [];
      const draw = () => {
        host.innerHTML = `<div class="ord9"><div class="ordline9">${picked.length ? picked.map((p, k) => `<button data-k="${k}">${esc(p.w)}</button>`).join('') : '<span class="sub">依序點下面的詞</span>'}</div>
          <div class="ordpool9">${pool.map((p, k) => picked.includes(p) ? '' : `<button data-p="${k}">${esc(p.w)}</button>`).join('')}</div></div>`;
        host.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
          if (S.locked || S.paused || S.ended) return;
          picked.push(pool[+b.dataset.p]); draw();
          if (picked.length === pool.length) done(picked.map(p => p.w));
        });
        host.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (S.locked || S.ended) return; picked.splice(+b.dataset.k, 1); draw(); });
      };
      draw(); KEY.pad = null;
    }
  };
  window.CART_T9 = T;

  const css = document.createElement('style');
  css.textContent = `
  .g9tag{display:inline-block;background:#3b3a4a;color:#fff;border-radius:99px;padding:1px 10px;font-size:.8rem;margin-bottom:4px}
  .ord9{max-width:640px;margin:8px auto}
  .ordline9,.ordpool9{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:54px;padding:6px;border-radius:14px}
  .ordline9{background:#fff;border:2px dashed #c9bda6;margin-bottom:8px}
  .ord9 button{min-height:46px;padding:6px 14px;border-radius:12px;border:2px solid var(--line);background:#fffdf8;font-size:1.25rem;font-weight:800;box-shadow:0 3px 0 #e2d7c4}
  .ordline9 button{background:#e3f1f7;border-color:var(--b)}
  /* W 經營小店 */
  .shop9{border-radius:18px;padding:10px;background-size:cover;background-position:center;position:relative}
  .sign9{text-align:center;font-weight:900;font-size:1.3rem;background:#7a4b2a;color:#ffe9b8;border-radius:12px;padding:6px;box-shadow:0 4px 0 #4f2f18}
  .street9{display:flex;align-items:flex-end;gap:10px;min-height:150px;padding:10px 4px}
  .cust9{display:flex;align-items:flex-end;gap:8px;flex:1}
  .face9{font-size:4.2rem;line-height:1;transition:transform .4s}
  .face9.leave{transform:translateX(-120%);opacity:.2}
  .bub9{background:#fff;border:3px solid #3b3a4a;border-radius:18px;padding:8px 14px;font-size:1.05rem;position:relative;max-width:440px}
  .bub9 b{display:block;font-size:clamp(1.3rem,4.5vw,2rem)}
  .queue9{font-size:2rem;opacity:.7;letter-spacing:4px}
  .counter9{background:#c98b5a;color:#fff;border-radius:10px 10px 0 0;padding:4px 10px;font-weight:700;font-size:.9rem}
  .shelf9{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;background:#efd2b0;border-radius:0 0 14px 14px;padding:10px}
  .prod9{border:none;background:#fffdf8;border-radius:14px;padding:6px;min-height:96px;box-shadow:0 4px 0 #b98a5f;transition:transform .3s}
  .prod9 span{font-size:2.2rem;display:block}.prod9 b{font-size:1.3rem}.prod9 small{display:block;color:#8a5a00}
  .prod9.fly{transform:translateY(-140px) scale(.5);opacity:0}.prod9.bad{animation:shake .35s;background:#fbe4e2}
  /* W 經營小店（城市街景版：訂單在輸送帶上、商品在最下面選） */
  .shop9.city{background:linear-gradient(#bfe3ff,#eaf6ff 45%,#7ec1e8 45%,#4e9fd0);padding:0 0 10px;overflow:hidden}
  .sky9{height:96px;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 96' preserveAspectRatio='none'><g fill='%23cfe3f3'><rect x='10' y='30' width='26' height='66'/><rect x='44' y='10' width='22' height='86'/><rect x='74' y='38' width='30' height='58'/><rect x='116' y='2' width='24' height='94'/><rect x='150' y='28' width='34' height='68'/><rect x='194' y='16' width='22' height='80'/><rect x='226' y='36' width='30' height='60'/><rect x='266' y='6' width='26' height='90'/><rect x='300' y='24' width='30' height='72'/><rect x='342' y='40' width='24' height='56'/><rect x='372' y='18' width='26' height='78'/></g><g fill='%2395bfdc' opacity='.55'><rect x='54' y='26' width='8' height='6'/><rect x='54' y='44' width='8' height='6'/><rect x='124' y='20' width='8' height='6'/><rect x='124' y='40' width='8' height='6'/><rect x='274' y='24' width='8' height='6'/><rect x='274' y='46' width='8' height='6'/></g><path d='M0 96 Q30 70 60 90 T130 86 T200 92 T270 84 T340 90 T400 82 V96Z' fill='%2362b05a'/></svg>") center bottom/100% 100% no-repeat}
  .shop9.city .sign9{position:absolute;top:6px;left:50%;transform:translateX(-50%);font-size:1rem;padding:3px 14px;white-space:nowrap}
  .top9{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;padding:0 10px;margin-top:-34px;position:relative}
  .clock9{background:#fff;border:5px solid #c94a4a;border-radius:50%;width:74px;height:74px;display:grid;place-items:center;font-weight:900;font-size:1.7rem;color:#c0392b;box-shadow:0 4px 0 #0003;position:relative;margin-bottom:6px}
  .clock9 span{position:absolute;top:-22px;left:50%;transform:translateX(-50%);font-size:1.4rem}
  .keeper9{text-align:center;font-weight:800;font-size:.8rem;line-height:1.2}.keeper9 small{display:block;background:#fff;border-radius:8px;padding:0 6px}
  .person9{flex:1;text-align:center}.person9 .face9{font-size:5rem}
  .sold9{background:#fff;border:4px solid #f2b705;border-radius:18px;padding:4px 12px;font-weight:900;text-align:center;line-height:1.5;box-shadow:0 4px 0 #0003}
  .sold9 b{font-size:1.5rem;color:#c0392b}
  .belt9{position:relative;min-height:96px;margin:6px 0 4px;padding:8px 0;display:flex;align-items:center;justify-content:center;background:#3a4a5e;border-top:5px solid #8fa3b8;border-bottom:5px solid #243040;overflow:hidden}   /* 高度跟著題目長度長高，不會再把長題目擋住 */
  .beltrun{position:absolute;inset:0;background:repeating-linear-gradient(90deg,#46586f 0 26px,#3a4a5e 26px 52px);animation:belt9 1.2s linear infinite}
  @keyframes belt9{to{background-position:-52px 0}}
  .ticket9{position:relative;z-index:1;width:min(90%,560px);transform:translateX(130%);transition:transform .9s cubic-bezier(.2,.8,.3,1),opacity .4s;background:#fffdf3;border:3px dashed #c9a24a;border-radius:10px;padding:4px 14px;text-align:center;box-shadow:0 5px 0 #0004;opacity:0;word-break:break-word}
  .ticket9.in{transform:none;opacity:1}.ticket9.out{transform:translateX(-190%);opacity:0}
  .ticket9 small{display:block;color:#8a6d1a}.ticket9 b{display:block;font-size:clamp(1.15rem,4.2vw,1.8rem);line-height:1.35;color:#3b3a4a}
  .ticket9.long b{font-size:clamp(.98rem,3.4vw,1.3rem)}.ticket9.xlong b{font-size:clamp(.88rem,3vw,1.05rem);line-height:1.3}
  .hint9{text-align:center;color:#fff;font-weight:800;margin:4px 0;text-shadow:0 1px 2px #0006}
  .shop9.city .shelf9{background:#e9f4fc;border-radius:16px;margin:0 8px;box-shadow:inset 0 4px 0 #bcd7ea}
  .shop9.city .prod9{border:3px solid #bcd7ea;box-shadow:0 4px 0 #8fb7d1}
  /* X 沙盒建造 */
  .qz9{background:#fffdf8;border:2px solid var(--line);border-radius:16px;padding:8px 10px;text-align:center}
  .crates9{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:6px 0}
  .crate9{border:none;background:linear-gradient(#d9a066,#b07034);color:#fff;border-radius:12px;min-width:110px;min-height:84px;box-shadow:0 4px 0 #6d4220;font-weight:900;font-size:1.25rem}
  .crate9 span{font-size:1.8rem;display:block}
  .crate9.bad{animation:shake .35s;filter:grayscale(1)}
  .inv9{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:8px 0}
  .inv9 button{border:2px solid var(--line);background:#fff;border-radius:12px;min-width:54px;min-height:50px;font-size:1.3rem;position:relative}
  .inv9 button small{position:absolute;right:3px;bottom:1px;font-size:.7rem;font-weight:800}
  .invlab9{flex-basis:100%;text-align:center;font-weight:800;font-size:.85rem;color:var(--soft);margin-top:2px}
  .inv9 button.on{border-color:var(--a);box-shadow:0 0 0 3px #e07a5f55}.inv9 button.zero{opacity:.4}
  .sb3{position:relative;height:min(52vh,420px);max-width:760px;margin:0 auto;border-radius:16px;overflow:hidden;background:#a8dcf4;touch-action:none;user-select:none;border:3px solid #9ec6a6}
  .sb3 canvas{width:100%;height:100%;display:block;cursor:crosshair}
  .cam3{position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px;z-index:4}
  .cam3 button{width:42px;height:42px;border-radius:12px;border:2px solid #fff;background:#3b3a4acc;color:#fff;font-size:1.3rem;font-weight:900}
  /* Y 換裝秀 */
  .stage9{position:relative;border-radius:18px;background-size:cover;background-position:center;padding:10px;display:flex;gap:10px;align-items:flex-end;min-height:250px;overflow:hidden;flex-wrap:wrap}.stylist9{min-width:0;flex:1 1 200px}.fit9{flex:0 0 auto;max-width:100%}
  .stage9::before{content:"";position:absolute;inset:0;background:linear-gradient(#fffc,#fff6)}
  .stylist9,.fit9{position:relative;z-index:2}.stylist9{flex:1;display:flex;align-items:flex-end;gap:8px}
  .stylist9 .npc{font-size:4.4rem;line-height:1}.stylist9 .bub9 b{font-size:clamp(1.2rem,4vw,1.8rem)}.stylist9 .bub9 small{color:var(--soft)}
  .room9{position:relative;width:min(200px,100%);height:210px;border-radius:14px;background:#f6ecd6;border:4px solid #8b5e34;overflow:hidden;display:flex;align-items:flex-end;justify-content:center}
  .model9{position:relative;z-index:1;margin-bottom:14px}.model9.walk{animation:walk9 1.2s ease-in-out 2}
  @keyframes walk9{50%{transform:translateY(-10px) scale(1.06)}}
  .cur9{position:absolute;inset:0;z-index:3;background:repeating-linear-gradient(90deg,#c94c6a 0 22px,#a83a56 22px 44px);transform:translateX(-102%);transition:transform .55s}
  .cur9.closed{transform:translateX(0)}
  .meter9{position:absolute;top:-4px;left:0;right:0;text-align:center;z-index:4;font-weight:700;font-size:.85rem;background:#fffb;border-radius:0 0 10px 10px}
  .messy{position:relative;transform:rotate(-9deg) skewX(-5deg);filter:saturate(.35) sepia(.45) brightness(.92)}
  .messy .ava i{transform:rotate(170deg)}.messy .rag1{position:absolute;left:8px;top:40%;font-size:1.6rem}.messy .rag2{position:absolute;right:2px;bottom:6px;font-size:1.6rem;transform:rotate(30deg)}
  .rack9,.hang9{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:8px}
  .hg9{border:2px solid var(--line);background:#fff;border-radius:16px;min-width:116px;padding:6px 8px;box-shadow:0 4px 0 #e2d7c4;transition:transform .4s,opacity .4s}
  .hg9 .hook{display:block;font-size:1.2rem}.hg9 .gift{display:block;font-size:2.8rem;line-height:1.1}.hg9 .nm{display:block;color:var(--soft);font-size:.8rem}
  .hg9 .tag9{display:block;margin-top:4px;background:#fff3c4;border:2px dashed #e0a100;border-radius:8px;font-size:1.3rem;padding:1px 6px}
  .hg9.fall{opacity:.45;transform:translateY(6px)}.hg9.win{border-color:var(--ok);background:#e1f3e7}
  /* Z 卡牌對戰 */
  .pool9,.hand9{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:8px 0}
  .card9{width:128px;min-height:150px;border-radius:14px;border:3px solid #c9bda6;background:linear-gradient(#fffdf8,#f3e9d8);padding:8px;text-align:center;box-shadow:0 4px 0 #d8ccb6;transition:transform .15s}
  .card9 .ce{font-size:2.2rem;display:block}.card9 b{display:block}.card9 small{color:var(--soft);font-size:.78rem;line-height:1.3;display:block}
  .card9.on{border-color:var(--a);transform:translateY(-8px);box-shadow:0 0 0 4px #e07a5f55}
  .duel9{position:relative;height:260px;border-radius:18px;background-size:cover;background-position:center;overflow:hidden}
  .duel9::after{content:"";position:absolute;inset:0;background:linear-gradient(#0002,#0006)}
  .foe9{position:absolute;right:6%;top:6%;width:42%;z-index:2;text-align:center}
  .foe9 img{height:130px;max-width:100%;object-fit:contain;filter:drop-shadow(0 3px 0 #fff8)}
  .intent9{display:inline-block;background:#3b3a4aee;color:#fff;border-radius:99px;padding:2px 10px;font-weight:700;margin-top:4px}
  .me9{position:absolute;left:5%;bottom:10px;width:40%;z-index:2;display:flex;align-items:center;gap:8px}
  .me9 .bar{flex:1}
  .runes9{position:absolute;left:4%;top:8%;width:50%;z-index:3;display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .rune9{border:2px solid #ffde59;background:#2b2a4ae0;color:#ffde59;border-radius:14px;min-height:54px;font-size:1.25rem;font-weight:900;box-shadow:0 0 12px #ffde5966}
  .rune9.wait{opacity:.55}
  .rune9.bad{animation:shake .35s;border-color:var(--bad);color:#ffb3ad}
  /* TD 塔防 */
  .td9{position:relative;height:min(58vh,440px);border-radius:18px;overflow:hidden;background-size:cover;background-position:center}
  .td9 .lane9{position:absolute;left:0;right:0;height:22%;background:#c9a87266;border-top:2px dashed #fff8;border-bottom:2px dashed #fff8}
  .castle9{position:absolute;left:0;top:0;bottom:0;width:9%;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:2.4rem;background:#fff6;z-index:3}
  .castle9 b{font-size:.9rem;background:#3b3a4a;color:#fff;border-radius:8px;padding:0 6px}
  .slot9{position:absolute;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:14px;border:2px dashed #fff;background:#3b3a4a99;color:#fff;font-size:1.7rem;z-index:4;display:grid;place-items:center}
  .slot9.lv{border-style:solid;border-color:#ffde59;background:#3b3a4acc}.slot9.fire{box-shadow:0 0 14px #ffde59}
  .slot9 small{position:absolute;bottom:-4px;right:-4px;background:#ffde59;color:#333;border-radius:8px;font-size:.7rem;padding:0 4px;font-weight:900}
  .mon9{position:absolute;width:54px;margin:-27px 0 0 -27px;z-index:5;text-align:center;pointer-events:none}
  .mon9 img{width:50px;height:50px;object-fit:contain;filter:drop-shadow(0 0 3px #fff)}
  .mon9 i{display:block;height:5px;background:#0006;border-radius:9px;overflow:hidden}.mon9 i b{display:block;height:100%;background:#e8584b}
  .bp9{position:absolute;z-index:8;display:grid;grid-template-columns:1fr 1fr;gap:6px;width:220px;transform:translate(-20%,-50%);background:#fffdf8f2;border:3px solid #ffde59;border-radius:14px;padding:8px}
  .bp9 b{grid-column:span 2;font-size:.85rem;text-align:center}
  .bp9 button{min-height:48px;border-radius:12px;border:2px solid var(--line);background:#fff;font-size:1.15rem;font-weight:900}
  /* SV 生存淘汰 */
  .svhead{background:#3b3a4a;color:#fff;border-radius:12px;padding:6px 12px;font-size:.9rem;text-align:center}
  .plat9{position:relative;height:min(52vh,400px);border-radius:22px;overflow:hidden;background:#3d8fb0;margin-top:8px}
  .zone9{position:absolute;border:4px solid #fff;border-radius:16px;display:grid;place-items:center;font-size:clamp(1.2rem,4vw,1.9rem);font-weight:900;color:#3b3a4a;transition:opacity .6s,transform .6s;cursor:pointer}
  .zone9 span{background:#fffd;border-radius:12px;padding:2px 12px}
  .zone9.mine{box-shadow:inset 0 0 0 6px #ffde59}
  .zone9.fall{opacity:.08;transform:scale(.85)}
  .tok9{position:absolute;margin:-30px 0 0 -28px;width:56px;text-align:center;transition:left .45s,top .45s,opacity .6s;z-index:5;pointer-events:none;font-size:1.6rem;line-height:1}
  .tok9 small{display:block;font-size:.6rem;background:#0007;color:#fff;border-radius:6px;white-space:nowrap}
  .tok9.me{z-index:6}.tok9.out{opacity:0}
  /* SB 劇情分支 */
  .sbwrap{position:relative;width:100%;max-width:460px;margin:6px auto;border-radius:18px;overflow:hidden;box-shadow:0 6px 18px #0004;touch-action:none}
  .sbwrap canvas{display:block;width:100%;height:auto;image-rendering:auto;user-select:none}
  .sbgoal{position:absolute;left:8px;right:8px;top:8px;background:#3b3a4acc;color:#fff;border-radius:12px;padding:4px 10px;font-weight:800;font-size:.92rem;text-align:center;pointer-events:none}
  .sbp{position:absolute;inset:0;display:none;overflow-y:auto;border-radius:0!important;min-height:0!important;justify-content:flex-end;z-index:5}
  .sbpad{display:grid!important;grid-template-columns:repeat(4,1fr);max-width:460px;margin:6px auto}
  .story9{border-radius:18px;background-size:cover;background-position:center;min-height:380px;padding:14px;color:#fff;display:flex;flex-direction:column;gap:10px}
  .who9{display:flex;align-items:flex-end;gap:14px;min-height:96px}
  .who9 .npc9{font-size:3.6rem;line-height:1}.who9 img.boss9{height:120px;object-fit:contain;filter:drop-shadow(0 0 8px #f55)}
  .page9{background:#fffdf8f0;color:var(--ink);border-radius:16px;padding:12px 14px;line-height:1.8;font-size:1.08rem}
  .page9 .qtext{font-size:clamp(1.3rem,4.5vw,2rem)}
  .objs9{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:8px 0}
  .obj9{border:2px solid var(--line);background:#fff;border-radius:16px;min-width:110px;min-height:90px;box-shadow:0 4px 0 #e2d7c4;font-weight:900;font-size:1.2rem}
  .obj9 span{display:block;font-size:2rem}
  .obj9.gone{visibility:hidden}
  .pathbtn9{display:block;width:100%;text-align:left;margin:6px 0;border:2px solid var(--line);background:#fff;border-radius:14px;padding:10px 14px;font-size:1.05rem;font-weight:700}
  .ending9{font-size:1.15rem;background:#fff6d8;border:2px dashed #e0c36a;border-radius:14px;padding:10px}
  `;
  document.head.appendChild(css);

  /* =========================================================
   * W 經營小店（國小）：客人說出要什麼（題目），從貨架拿「寫著正確答案」的商品給他
   * ========================================================= */
  put({
    id: 'W', code: 'W', name: '經營小店', emoji: '🏪', src: '新玩法（國小熱門：開店、煮東西給客人）', accepts: ['choice', 'tf', 'figure'],
    desc: '客人來買東西，他要的就是題目的答案。從貨架上拿對的商品給他；答得越快、客人給的錢越多，賺營業額讓小店升級！',
    start(S, root) {
      const C = CFG.shop; S.noHp = true;
      const FOOD = ['🍙', '🍞', '🧃', '🍎', '🍩', '🍜', '🍦', '🥟', '🍪', '🧁', '🍉', '🥛', '🍓', '🌽'];
      const FACE = ['🧒', '👧', '👦', '👵', '👴', '🧑', '👩', '🐻', '🐰', '🐼', '🦊', '🐧', '🐨', '🐯'];
      const NAMES = ['勇者小舖', '勇者商店', '勇者超市', '勇者百貨'], DECO = ['', '🌷', '🌷🎈', '🌷🎈✨'];
      const faces = Array.from({ length: C.customers }, () => pick(FACE));
      let served = 0, money = 0, lv = 0, q = null, opts = [], busy = true;
      const base = S.qTime; S.qTime = () => Math.max(4, Math.round(base() * C.patienceMul));
      S.hudExtra = () => `<span class="pill">👥 ${served} / ${C.customers}</span><span class="pill">💰 ${money}</span><span class="pill">🏪 Lv.${lv + 1}</span>`;
      root.innerHTML = `<div class="shop9 city">
        <div class="sky9"></div>
        <div class="sign9" id="sign"></div>
        <div class="top9"><div class="clock9"><span>⏰</span><b id="sec">--</b></div>
          <div class="keeper9">${AV().html(110)}<small>店長 ${esc((AV().profile() && AV().profile().name) || '小勇者')}</small></div>
          <div class="person9"><span class="face9" id="face"></span><div class="queue9" id="queue"></div></div>
          <div class="sold9">你賣了 <b id="sold">0</b> 位<br>💰 <b id="mny">0</b></div></div>
        <div class="belt9"><div class="beltrun"></div><div class="ticket9" id="tk"><small>🧾 客人的訂單</small><b id="order"></b></div></div>
        ${K.timeBar(S)}
        <div class="hint9">👇 從下面的商品，選出訂單要的答案拿給客人（答得越快，客人給的錢越多）</div>
        <div class="shelf9" id="shelf"></div></div>
        <div id="soft"></div><div id="hint"></div>`;
      const $r = s => root.querySelector(s), soft = K.soft($r('#soft')), shop = root.querySelector('.shop9');
      const sign = () => { $r('#sign').textContent = `${DECO[lv]} 🏪 ${NAMES[lv]} Lv.${lv + 1} ${DECO[lv]}`; $r('#sold').textContent = served; $r('#mny').textContent = money; };
      const clock = setInterval(() => { if (S.ended) return; const e = $r('#sec'); if (!e) return; e.textContent = S.m.timer && S.qclock ? Math.max(0, Math.ceil(S.qTime() - S.elapsed(S.qclock))) : '∞'; }, 250);
      S.cleanup = () => clearInterval(clock);
      function next() {
        if (S.ended) return;
        if (served >= C.customers) {
          S.note = `🏪 今天營業額 💰 ${money}，小店升到 Lv.${lv + 1}「${NAMES[lv]}」！`;
          return S.finish(true);
        }
        q = S.gen(); opts = T.opts(q, 4);
        const face = $r('#face'); face.classList.remove('leave'); face.textContent = faces[served];
        const ot = T.ask(q); $r('#order').textContent = ot; const tk = $r('#tk'); tk.classList.remove('in', 'out'); tk.classList.toggle('long', ot.length > 28); tk.classList.toggle('xlong', ot.length > 56);   // 題目越長字越小 void tk.offsetWidth; tk.classList.add('in');    // 訂單從輸送帶右邊滑進來
        $r('#queue').textContent = faces.slice(served + 1, served + 1 + C.queue).join('');
        const foods = shuffle(FOOD);
        $r('#shelf').innerHTML = opts.map((v, k) => `<button class="prod9" data-k="${k}"><span>${q.type === 'tf' ? (v ? '⭕' : '❌') : foods[k]}</span><b>${T.lab(v)}</b></button>`).join('');
        const btns = [...root.querySelectorAll('.prod9')];
        btns.forEach((b, k) => b.onclick = () => serve(k));
        T.keys(btns, serve);
        $r('#hint').innerHTML = K.hint(S, q); sign(); S.hud(); busy = false;
        S.startQ(() => serve(null), '#tbar');
      }
      function serve(k) {
        if (busy || S.locked || S.paused || S.ended) return; busy = true;
        const secs = S.secs(); S.stopQ();
        const v = k == null ? null : opts[k], ok = T.ok(S, q, v), btn = k == null ? null : root.querySelectorAll('.prod9')[k], face = $r('#face');
        S.record(q, ok, v, secs);
        if (ok) {
          const lim = S.qTime(), fast = Math.max(0, Math.min(1, 1 - secs / lim));   // 思考時間越短、客人給得越多
          const pay = Math.round(C.pay[0] + (C.pay[1] - C.pay[0]) * fast) + (S.combo >= 2 ? C.tip : 0); money += pay;
          btn.classList.add('fly'); face.textContent = '😄';
          S.pop(shop, `+💰${pay}${S.combo >= 2 ? '（小費）' : ''}`, '#2e8b57', '40%', '30%');
          while (lv < C.lvUp.length && money >= C.lvUp[lv]) { lv++; S.pop(shop, `🎉 小店升級！${NAMES[lv]}`, '#e07a5f', '30%', '8%'); }
          $r('#soft').innerHTML = '';
        } else {
          if (btn) btn.classList.add('bad'); face.textContent = k == null ? '😤' : '😣';
          soft(q, v, k == null ? '⌛ 客人等太久，走掉了' : '✘ 拿錯了，客人不開心地走了');
        }
        served++; sign(); S.hud();
        setTimeout(() => { face.classList.add('leave'); $r('#tk').classList.add('out'); }, 350);
        setTimeout(next, ok ? 800 : 1300);
      }
      next();
    }
  });

  /* =========================================================
   * X 沙盒建造（國小）：打開寫著正確答案的材料箱拿積木，想蓋什麼就蓋什麼；作品會一直存著
   * ========================================================= */
  const BLOCKS = [['brick', '🧱', '磚塊', 0xc0583e], ['wood', '🪵', '木頭', 0xa8743f], ['rock', '🪨', '石頭', 0x8d9298], ['roof', '🔺', '屋瓦', 0xb03a48], ['door', '🚪', '門', 0x6b4423], ['window', '🪟', '窗戶', 0x9fd8f0],
                  ['tree', '🌳', '樹', 0x2f9e44], ['flower', '🌷', '花', 0xf06595], ['water', '💧', '水', 0x3b9edb], ['star', '⭐', '星星', 0xffd43b], ['light', '💡', '燈', 0xfff3a0], ['flag', '🚩', '旗子', 0xe03131]];
  /* 純色方塊（Eric 12-14）：讓孩子自由堆色做作品；一樣是答對拿到、可以一直累積 */
  const COLORS = [['c-red', '🟥', '紅色方塊', 0xe03131], ['c-orange', '🟧', '橘色方塊', 0xff922b], ['c-yellow', '🟨', '黃色方塊', 0xffd43b], ['c-green', '🟩', '綠色方塊', 0x51cf66], ['c-blue', '🟦', '藍色方塊', 0x339af0],
                  ['c-purple', '🟪', '紫色方塊', 0x9775fa], ['c-pink', '🩷', '粉紅方塊', 0xf783ac], ['c-white', '⬜', '白色方塊', 0xf8f9fa], ['c-black', '⬛', '黑色方塊', 0x343a40], ['c-brown', '🟫', '棕色方塊', 0x8b5a2b]];
  const ALL = BLOCKS.concat(COLORS);
  const BE = id => (ALL.find(b => b[0] === id) || ['', ''])[1];
  put({
    id: 'X', code: 'X', name: '沙盒建造', emoji: '🏗️', src: '新玩法（國小熱門：沙盒建造；12-13 改成 3D 方塊世界）', accepts: ['choice', 'tf', 'order', 'figure'],
    desc: '3D 方塊世界！答對就打開材料箱拿積木，在草地上一塊一塊往上疊，蓋房子、城堡、高塔。可以轉動視角、拆掉重蓋，作品會一直存著，下次接著蓋！',
    start(S, root) {
      const C = CFG.sandbox; S.noHp = true;
      const sv = Save.get(C.saveKey, null) || {};
      const world = new Map();                                             // "x,y,z" → 積木代號
      (Array.isArray(sv.blocks) ? sv.blocks : []).forEach(b => { if (ALL.some(t => t[0] === b[3])) world.set(b[0] + ',' + b[1] + ',' + b[2], b[3]); });
      const inv = Object.assign({}, sv.inv || {});
      let sel = sv.sel || 'brick', asked = 0, got = 0, q = null, opts = [], busy = true;
      const store = () => Save.set(C.saveKey, { blocks: [...world].map(([k, t]) => k.split(',').map(Number).concat(t)), inv, sel });
      S.hudExtra = () => `<span class="pill">📦 題目 ${asked} / ${C.questions}</span><span class="pill">🧱 這局拿到 ${got} 塊</span><span class="pill">🏠 已蓋 ${world.size} 塊</span>`;
      root.innerHTML = `<div class="sb9"><div class="qz9" id="qz"></div><div id="soft"></div>
        <div class="inv9" id="inv"></div>
        <div class="sb3" id="sb3"><canvas id="cv"></canvas><div class="cam3"><button id="rl" title="往左轉">⟲</button><button id="rr" title="往右轉">⟳</button><button id="zi" title="拉近">＋</button><button id="zo" title="拉遠">－</button><button id="tp" title="換成俯視／斜看">👁</button></div><div class="load" id="ld" style="position:absolute;inset:0;display:grid;place-items:center;font-weight:900">載入 3D 中…</div></div>
        <div class="row" style="justify-content:space-between;margin-top:8px"><small class="sub" style="flex:1">點上面的積木，再點方塊世界放上去（可以疊在別的積木上面）；選 🧽 點積木就拆掉。拖曳畫面可以轉視角，作品會自動存起來。</small><button class="btn green" id="done">🏁 完成作品</button></div></div>`;
      const $r = s => root.querySelector(s), soft = K.soft($r('#soft'));
      function drawInv() {
        const btn = b => `<button data-b="${b[0]}" class="${sel === b[0] ? 'on' : ''} ${inv[b[0]] ? '' : 'zero'}" title="${b[2]}">${b[1]}<small>${inv[b[0]] || 0}</small></button>`;
        $r('#inv').innerHTML = BLOCKS.map(btn).join('') + `<button data-b="erase" class="${sel === 'erase' ? 'on' : ''}" title="拆掉">🧽</button>` + '<span class="invlab9">🎨 純色方塊：自由堆色做成你的作品</span>' + COLORS.map(btn).join('');
        root.querySelectorAll('#inv button').forEach(b => b.onclick = () => { sel = b.dataset.b; drawInv(); store(); });
      }
      /* ---------- 3D 世界 ---------- */
      let ren, scene, cam, ray, meshes = new Map(), ground, yaw = Math.PI / 4, pitch = .75, dist = 14, stopLoop = null;
      const GW = C.cols, GD = C.rows, GH = C.height, cell = (x, y, z) => new THREE.Vector3(x - GW / 2 + .5, y + .5, z - GD / 2 + .5);
      /* 每一種材料都長成按鈕圖示的樣子：磚牆、木板、石頭、尖屋頂、門、窗、樹、花、水、星星、路燈、旗子（Eric 12-14） */
      const tex = (draw, sz) => { const c = document.createElement('canvas'); c.width = c.height = sz || 64; draw(c.getContext('2d'), c.width); const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; return t; };
      const TEX = {
        brick: () => tex((x, n) => { x.fillStyle = '#b5472f'; x.fillRect(0, 0, n, n); x.fillStyle = '#e9d8c0'; for (let r = 0; r < 4; r++) { x.fillRect(0, r * 16, n, 2); for (let k = 0; k < 2; k++) x.fillRect(((r % 2 ? 16 : 0) + k * 32) % n, r * 16, 2, 16); } }),
        wood: () => tex((x, n) => { x.fillStyle = '#b8803f'; x.fillRect(0, 0, n, n); x.fillStyle = '#8a5a26'; for (let r = 0; r < 4; r++) { x.fillRect(0, r * 16, n, 2); x.fillRect((r * 23) % 50 + 6, r * 16 + 6, 18, 2); } })
      };
      const meshOf = t => {
        const g = new THREE.Group(), Mt = (c, o) => new THREE.MeshLambertMaterial(Object.assign({ color: c }, o || {}));
        const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y - .5, z); g.add(o); return o; };       // y：從格子底部算起
        const Bx = (w, h, d) => new THREE.BoxGeometry(w, h, d);
        switch (t) {
          case 'brick': add(Bx(1, 1, 1), Mt(0xffffff, { map: TEX.brick() }), 0, .5, 0); break;
          case 'wood': add(Bx(1, 1, 1), Mt(0xffffff, { map: TEX.wood() }), 0, .5, 0); break;
          case 'rock': { const r = add(new THREE.DodecahedronGeometry(.55), Mt(0x8d9298), 0, .45, 0); r.scale.set(1, .85, 1); add(new THREE.DodecahedronGeometry(.25), Mt(0xa0a6ac), .3, .2, .3); break; }
          case 'roof': { const r = add(new THREE.ConeGeometry(.74, .95, 4), Mt(0xb03a48), 0, .48, 0); r.rotation.y = Math.PI / 4; add(Bx(.1, .12, .1), Mt(0x7a2430), 0, .98, 0); break; }
          case 'door': add(Bx(.9, 1, .14), Mt(0x6b4423), 0, .5, 0); add(Bx(.7, .8, .16), Mt(0x8b5a2b), 0, .5, 0); add(new THREE.SphereGeometry(.06, 8, 8), Mt(0xffd43b), .26, .5, .1); break;
          case 'window': add(Bx(.95, .95, .16), Mt(0x8b5a2b), 0, .5, 0); add(Bx(.72, .72, .18), Mt(0xbfe6ff, { transparent: true, opacity: .55 }), 0, .5, 0); add(Bx(.06, .72, .2), Mt(0x8b5a2b), 0, .5, 0); add(Bx(.72, .06, .2), Mt(0x8b5a2b), 0, .5, 0); break;
          case 'tree': add(new THREE.CylinderGeometry(.12, .17, .55, 8), Mt(0x6b4a2b), 0, .28, 0); add(new THREE.SphereGeometry(.42, 12, 10), Mt(0x2f9e44), 0, .8, 0); add(new THREE.SphereGeometry(.28, 10, 8), Mt(0x3bb356), .22, .62, .12); break;
          case 'flower': add(new THREE.CylinderGeometry(.03, .03, .45, 6), Mt(0x3a8f3a), 0, .22, 0); [0, 1, 2, 3, 4].forEach(i => add(new THREE.SphereGeometry(.13, 8, 8), Mt(0xf06595), Math.cos(i * 1.2566) * .17, .52, Math.sin(i * 1.2566) * .17)); add(new THREE.SphereGeometry(.1, 8, 8), Mt(0xffd43b), 0, .52, 0); add(new THREE.SphereGeometry(.22, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), Mt(0x4cae4c), 0, 0, 0); break;
          case 'water': add(Bx(1, .8, 1), Mt(0x3b9edb, { transparent: true, opacity: .68 }), 0, .4, 0); break;
          case 'star': { const s1 = add(new THREE.OctahedronGeometry(.42), Mt(0xffd43b, { emissive: 0xffa500, emissiveIntensity: .6 }), 0, .55, 0); s1.scale.set(1, 1, .5); s1.rotation.z = .3; break; }
          case 'light': add(new THREE.CylinderGeometry(.05, .07, .8, 8), Mt(0x555555), 0, .4, 0); add(new THREE.SphereGeometry(.24, 12, 10), Mt(0xfff3a0, { emissive: 0xffe066, emissiveIntensity: .9 }), 0, .88, 0); break;
          case 'flag': add(new THREE.CylinderGeometry(.04, .04, 1, 6), Mt(0xdddddd), -.25, .5, 0); { const f = add(new THREE.PlaneGeometry(.55, .36), Mt(0xe03131, { side: THREE.DoubleSide }), .05, .8, 0); f.rotation.y = 0; } add(Bx(.3, .08, .3), Mt(0x777777), -.25, .04, 0); break;
          default: { const col = (COLORS.find(c => c[0] === t) || [0, 0, 0, 0xcccccc])[3], cube = add(Bx(1, 1, 1), Mt(col), 0, .5, 0); cube.add(new THREE.LineSegments(new THREE.EdgesGeometry(cube.geometry), new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: .22 }))); }
        }
        const hit = new THREE.Mesh(Bx(1, 1, 1), new THREE.MeshBasicMaterial({ visible: false })); g.add(hit); g.userData.hit = hit;          // 看不見的整格方塊，用來點選與判斷放在哪一面
        return g;
      };
      function put3(x, y, z, t) {
        const k = x + ',' + y + ',' + z; if (meshes.has(k)) { scene.remove(meshes.get(k)); }
        const m = meshOf(t); m.position.copy(cell(x, y, z)); m.userData.hit.userData = { x, y, z }; scene.add(m); meshes.set(k, m); world.set(k, t);
      }
      function del3(x, y, z) { const k = x + ',' + y + ',' + z; if (meshes.has(k)) { scene.remove(meshes.get(k)); meshes.delete(k); } world.delete(k); }
      function toast(txt, color) { S.pop($r('#sb3'), txt, color || '#fff', '40%', '40%'); }
      function act(cx, cy) {                                              // 點到畫面上某一點
        if (S.ended || S.locked || S.paused) return;
        const r = $r('#cv').getBoundingClientRect(), v = new THREE.Vector2((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(v, cam);
        const hit = ray.intersectObjects([...meshes.values()].map(m => m.userData.hit).concat([ground]), false)[0]; if (!hit) return;
        if (sel === 'erase') {
          const u = hit.object.userData; if (!u || u.x === undefined) return;
          const t = world.get(u.x + ',' + u.y + ',' + u.z); del3(u.x, u.y, u.z); inv[t] = (inv[t] || 0) + 1; store(); drawInv(); return;
        }
        let x, y, z;
        if (hit.object === ground) { x = Math.floor(hit.point.x + GW / 2); z = Math.floor(hit.point.z + GD / 2); y = 0; }
        else { const u = hit.object.userData, n = hit.face.normal; x = u.x + Math.round(n.x); y = u.y + Math.round(n.y); z = u.z + Math.round(n.z); }
        if (x < 0 || z < 0 || x >= GW || z >= GD || y < 0 || y >= GH) return toast('這裡放不下了', '#fff');
        if (world.has(x + ',' + y + ',' + z)) return;
        if (!(inv[sel] > 0)) { $r('#soft').innerHTML = '<div class="soft">這種積木用完了，答題打開材料箱就能拿到！</div>'; return; }
        inv[sel]--; put3(x, y, z, sel); store(); drawInv(); S.hud();
      }
      function init() {
        let g; try { ren = new THREE.WebGLRenderer({ canvas: $r('#cv'), antialias: true }); } catch (e) { return $r('#sb3').innerHTML = '<div class="qbox"><h3>😢 這台裝置打不開 3D 畫面</h3><p class="sub">請換一種玩法，或用比較新的瀏覽器再試一次。</p></div>'; }
        $r('#ld').remove(); const host = $r('#sb3');
        ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        scene = new THREE.Scene(); scene.background = new THREE.Color(0xa8dcf4); scene.fog = new THREE.Fog(0xa8dcf4, 40, 90);
        cam = new THREE.PerspectiveCamera(50, 1, .1, 200); ray = new THREE.Raycaster();
        scene.add(new THREE.HemisphereLight(0xffffff, 0x88aa66, .85)); const sun = new THREE.DirectionalLight(0xffffff, .7); sun.position.set(8, 16, 6); scene.add(sun);
        ground = new THREE.Mesh(new THREE.PlaneGeometry(GW, GD), new THREE.MeshLambertMaterial({ color: 0x7ccf5c })); ground.rotation.x = -Math.PI / 2; scene.add(ground);
        const grid = new THREE.GridHelper(Math.max(GW, GD), Math.max(GW, GD), 0x4f9a3a, 0x4f9a3a); grid.position.y = .01; grid.material.transparent = true; grid.material.opacity = .45; scene.add(grid);
        const rim = new THREE.Mesh(new THREE.BoxGeometry(GW + 1.2, .6, GD + 1.2), new THREE.MeshLambertMaterial({ color: 0x8b6b3e })); rim.position.y = -.31; scene.add(rim);
        const fit = () => { const w = host.clientWidth, h = host.clientHeight; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
        fit(); window.addEventListener('resize', fit);
        const look = () => { cam.position.set(Math.sin(yaw) * Math.cos(pitch) * dist, Math.sin(pitch) * dist + 1.5, Math.cos(yaw) * Math.cos(pitch) * dist); cam.lookAt(0, 1.5, 0); };
        world.forEach((t, k) => { const [x, y, z] = k.split(',').map(Number); put3(x, y, z, t); });
        // 拖曳轉視角、點一下放積木
        const cv = $r('#cv'); let dn = null;
        cv.addEventListener('pointerdown', e => { dn = { x: e.clientX, y: e.clientY, yaw, pitch, moved: false }; cv.setPointerCapture(e.pointerId); });
        cv.addEventListener('pointermove', e => { if (!dn) return; const dx = e.clientX - dn.x, dy = e.clientY - dn.y; if (Math.abs(dx) + Math.abs(dy) > 8) dn.moved = true; if (dn.moved) { yaw = dn.yaw - dx * .01; pitch = Math.max(.25, Math.min(1.45, dn.pitch + dy * .008)); } });
        cv.addEventListener('pointerup', e => { if (dn && !dn.moved) act(e.clientX, e.clientY); dn = null; });
        cv.addEventListener('wheel', e => { e.preventDefault(); dist = Math.max(8, Math.min(34, dist + e.deltaY * .02)); }, { passive: false });
        $r('#rl').onclick = () => { yaw -= .5; }; $r('#rr').onclick = () => { yaw += .5; };
        $r('#zi').onclick = () => { dist = Math.max(8, dist - 3); }; $r('#zo').onclick = () => { dist = Math.min(34, dist + 3); };
        $r('#tp').onclick = () => { pitch = pitch > 1 ? .75 : 1.4; };
        window.__X3 = { act, world, inv, setSel: t => { sel = t; }, cam: () => cam, cell, GW, GD };    // 自動測試用
        stopLoop = K.Loop(S, () => { look(); ren.render(scene, cam); });
        S.cleanup = () => { stopLoop && stopLoop(); window.removeEventListener('resize', fit); ren.dispose(); };
      }
      function question() {
        if (S.ended) return;
        if (asked >= C.questions) { $r('#qz').innerHTML = '<b>🎉 題目都答完了！</b><div>繼續蓋你的作品，蓋好就按「🏁 完成作品」。</div>'; return; }
        q = S.gen(); busy = false;
        if (q.type === 'order') {
          $r('#qz').innerHTML = `<span class="g9tag">🧱 疊疊樂：排對就變成積木</span><div class="qtext" style="font-size:1.4rem">${esc(T.ask(q))}</div>${K.timeBar(S)}<div id="op"></div>${K.hint(S, q)}`;
          T.order(S, $r('#op'), q, v => answer(v));
        } else {
          opts = T.opts(q, 4);
          $r('#qz').innerHTML = `<span class="g9tag">📦 打開寫著正確答案的材料箱</span><div class="qtext" style="font-size:1.6rem">${esc(T.ask(q))}</div>${K.timeBar(S)}
            <div class="crates9">${opts.map((v, k) => `<button class="crate9" data-k="${k}"><span>📦</span>${T.lab(v)}</button>`).join('')}</div>${K.hint(S, q)}`;
          const btns = [...root.querySelectorAll('.crate9')];
          btns.forEach((b, k) => b.onclick = () => answer(opts[k], b)); T.keys(btns, k => answer(opts[k], btns[k]));
        }
        S.startQ(() => answer(null), '#tbar');
      }
      function answer(v, el) {
        if (busy || S.locked || S.paused || S.ended) return; busy = true;
        const secs = S.secs(); S.stopQ(); const ok = T.ok(S, q, v);
        S.record(q, ok, v, secs); asked++;
        if (ok) {
          const b = Math.random() < (C.colorChance == null ? .45 : C.colorChance) ? pick(COLORS) : pick(BLOCKS), n = b[0].startsWith('c-') ? C.reward * 2 : C.reward;     // 純色方塊一次給兩倍，才夠自由堆色
          inv[b[0]] = (inv[b[0]] || 0) + n; got += n; sel = b[0];
          $r('#qz').innerHTML = `<div style="font-size:2rem">${b[1].repeat(Math.min(n, 8))}</div><b>答對了！拿到 ${n} 個${b[2]}</b>`;
          $r('#soft').innerHTML = ''; store(); drawInv();
        } else {
          if (el) el.classList.add('bad');
          soft(q, v, v == null ? '⌛ 材料箱被收走了' : '✘ 這個箱子是空的');
        }
        S.hud(); setTimeout(question, ok ? 900 : 1200);
      }
      $r('#done').onclick = () => {
        if (S.ended) return;
        if (asked < C.questions && !confirm(`題目還有 ${C.questions - asked} 題沒答，確定要先完成作品嗎？（沒答完不算通關）`)) return;
        S.note = `🏗️ 你的作品用了 ${world.size} 塊積木，已經存起來了，下次玩「沙盒建造」可以接著蓋！`;
        S.finish(asked >= C.questions && asked > 0);
      };
      drawInv(); question();
      K.need3D(err => { if (S.ended) return; if (err || !window.THREE) return $r('#sb3').innerHTML = '<div class="qbox"><h3>😢 3D 載入失敗</h3></div>'; init(); });
    }
  });

  /* =========================================================
   * Y 換裝秀（國小）：造型師（NPC）出題，貨架上有很多件衣服，每件下面的「價碼牌」就是答案選項。
   * 挑對價碼的那一件 → 進試衣間 → 穿著新衣服帥氣走出來；挑錯 → 一樣進試衣間，但走出來穿得很邋遢。
   * 答對幾題，身上那件衣服就永久收進衣櫃（和上方「👕 換裝」同一個角色、同一個衣櫃）
   * ========================================================= */
  put({
    id: 'Y', code: 'Y', name: '換裝秀', emoji: '👗', src: '新玩法（國小熱門：換裝；12-13 改成造型師出題＋試衣間）', accepts: ['choice', 'tf', 'figure'],
    desc: '造型師出題，貨架上有好多件衣服，每件下面的價碼牌就是選項。挑對價碼的那一件，進試衣間換上新衣服；挑錯了一樣進去換，但是走出來會穿得很邋遢！答對越多，越多衣服收進衣櫃。',
    start(S, root) {
      const C = CFG.dress, A = AV(); S.noHp = true;
      const wear = Object.assign({}, A.d().wear), unlocked = [];
      const STYLIST = ['🧑‍🎤', '👩‍🎤', '🧑‍🎨', '💁'];
      let asked = 0, good = 0, fame = 0, last = null, q = null, opts = [], gifts = [], busy = true;
      S.hudExtra = () => `<span class="pill">👗 ${asked} / ${C.questions}</span><span class="pill">⭐ 時尚分 ${fame}</span><span class="pill">🔓 收進衣櫃 ${unlocked.length}</span>`;
      root.innerHTML = `<div class="stage9" style="background-image:url('${S.st.bg}')">
          <div class="stylist9"><span class="npc">${pick(STYLIST)}</span><div class="bub9"><small>造型師</small><b id="qt"></b></div></div>
          <div class="fit9"><div class="room9" id="room"><div class="model9" id="model"></div><div class="cur9" id="cur"></div></div><div class="meter9" id="meter"></div></div>
        </div>
        <div class="qbox"><span class="g9tag">🏷️ 看價碼牌：挑「答案」寫在價碼牌上的那件衣服</span>${K.timeBar(S)}<div id="hint"></div><div class="rack9" id="rack"></div></div>`;
      const $r = s => root.querySelector(s);
      /* 模特兒＝真的把這套穿搭套到 3D 角色上，再拍成圖（同一套穿搭只拍一次，之後用快取） */
      const snaps = {}; let tok = 0;
      const model = (w, messy) => {
        const ww = w || wear, key = JSON.stringify(ww), run = ++tok;
        const draw = url => { if (run !== tok || S.ended) return; $r('#model').innerHTML = `<div class="${messy ? 'messy' : ''}">${url ? `<img class="ava3d" src="${url}" width="150" height="150" alt="">` : A.html(150)}${messy ? '<span class="rag1">🩹</span><span class="rag2">🧦</span>' : ''}</div>`; };
        if (snaps[key]) return draw(snaps[key]);
        const prof = A.profile && A.profile();
        if (!prof || !K.heroSnap) return draw(null);
        draw(snaps.cur || null);                        // 先留著舊圖，新圖拍好再換
        K.heroSnap(prof, url => { if (url) { snaps[key] = snaps.cur = url; } draw(url); }, 256, ww);
      };
      const meter = () => { const n = good % C.unlockEvery; $r('#meter').innerHTML = `🎫 設計師徽章 ${'★'.repeat(n)}${'☆'.repeat(C.unlockEvery - n)}`; };
      function round() {
        if (S.ended) return;
        if (asked >= C.questions) return finale();
        q = S.gen(); opts = T.opts(q, C.hangers);
        const own = A.d().own, fresh = CFG.avatar.items.filter(i => !A.has(i) && !Object.values(wear).includes(i.id));
        gifts = shuffle((fresh.length >= opts.length ? fresh : CFG.avatar.items).slice()).slice(0, opts.length);
        $r('#qt').textContent = T.ask(q); $r('#hint').innerHTML = K.hint(S, q);
        $r('#rack').innerHTML = opts.map((v, k) => `<button class="hg9" data-k="${k}"><span class="hook">🪝</span><span class="gift">${gifts[k].emoji}</span><small class="nm">${esc(gifts[k].name)}</small><b class="tag9">🏷️ ${T.lab(v)}</b></button>`).join('');
        const btns = [...root.querySelectorAll('.hg9')]; btns.forEach((b, k) => b.onclick = () => choose(k)); T.keys(btns, choose);
        model(wear, false); busy = false;
        S.startQ(() => choose(null), '#tbar');
      }
      function fitting(after) {                         // 進試衣間：布簾拉上 → 換好 → 布簾打開
        const cur = $r('#cur'); cur.classList.add('closed');
        setTimeout(() => { after(); cur.classList.remove('closed'); }, 650);
      }
      function choose(k) {
        if (busy || S.locked || S.paused || S.ended) return; busy = true;
        const secs = S.secs(); S.stopQ();
        const v = k == null ? null : opts[k], ok = T.ok(S, q, v), btn = k == null ? null : root.querySelectorAll('.hg9')[k];
        S.record(q, ok, v, secs); asked++;
        const it = k == null ? null : gifts[k], tryWear = it ? Object.assign({}, wear, { [it.slot]: it.id }) : wear;
        if (btn) btn.classList.add(ok ? 'win' : 'fall');
        if (ok) {
          wear[it.slot] = it.id; last = it; good++; fame += 10 + S.combo * 2;
          fitting(() => { model(wear, false); const m = $r('#model'); m.classList.remove('walk'); void m.offsetWidth; m.classList.add('walk'); S.pop($r('.stage9'), `✨ 換上了：${it.name}`, '#e07a5f', '40%', '30%'); });
          if (good % C.unlockEvery === 0) { A.own(last.id); if (!unlocked.includes(last)) unlocked.push(last); setTimeout(() => { S.pop($r('.stage9'), `🔓 ${last.name} 收進衣櫃！`, '#2e8b57', '30%', '10%'); A.refresh(); }, 700); }
          meter(); S.hud(); setTimeout(round, 1700);
        } else {
          fame = Math.max(0, fame - 5);
          fitting(() => { model(tryWear, true); const m = $r('#model'); m.classList.remove('walk'); void m.offsetWidth; m.classList.add('walk'); });
          meter(); S.hud();
          setTimeout(() => { S.explain(q, v, round, v == null ? K.wrongTitle(null) : '✘ 走出試衣間，穿得亂七八糟…我們一起看一次'); }, 1500);
        }
      }
      function finale() {
        const own = A.d().own, a = A.d();
        Object.entries(wear).forEach(([slot, id]) => { if (own.includes(id)) a.wear[slot] = id; }); Save.set('avatar', a); A.refresh(); if (A.rebake) A.rebake();
        $r('#rack').innerHTML = `<div class="ending9">🌟 走秀時間！時尚分 ${fame}</div>`;
        $r('#model').classList.add('walk');
        S.note = unlocked.length ? `👗 這次收進衣櫃：${unlocked.map(i => i.emoji + i.name).join('、')}。按上面的「👕 換裝」就能穿！` : `每答對 ${C.unlockEvery} 題，身上那件衣服就會收進衣櫃喔！`;
        setTimeout(() => S.finish(true), 1500);
      }
      model(wear, false); meter(); round();
    }
  });

  /* =========================================================
   * Z 卡牌對戰（國中）：先組牌，對戰時「選一張牌 → 打在寫著正確答案的弱點符文上」才會發動
   * ========================================================= */
  put({
    id: 'Z', code: 'Z', name: '卡牌對戰', emoji: '🃏', src: '新玩法（國中熱門：卡牌對戰、組牌）', accepts: ['choice', 'tf', 'figure'],
    desc: '先從卡池挑牌組。對戰時選一張牌，打在魔王身上寫著正確答案的弱點符文上，牌才會發動。看魔王下一招決定出什麼牌！',
    start(S, root) {
      const C = CFG.cards, A = AV(); S.noHp = true;
      const POOL = C.pool.map(([id, emo, name, desc, mul]) => ({ id, emo, name, desc, mul }));
      const UNIT = 10, HPMAX = C.playerHp || 100, EATK = (C.enemyAtk || 8) * (S.mode === 'teach' ? (C.teachAtkMul || 0.6) : 1);
      const ehpMax = C.enemyHp * UNIT;
      let draw = [], disc = [], hand = [], php = HPMAX, ehp = ehpMax, focus = 1, guard = false, risk = 1, sel = null, q = null, opts = [], intent = null, busy = true, chosen = new Set();
      S.hudExtra = () => `<span class="pill">❤️ ${php} / ${HPMAX}</span><span class="pill">👹 ${Math.max(0, Math.round(ehp))} / ${ehpMax}</span>`;
      const cardHTML = (c, cls, k) => `<button class="card9 ${cls || ''}" data-k="${k}"><span class="ce">${c.emo}</span><b>${c.name}</b><small>${c.desc}</small></button>`;
      /* ---- 組牌 ---- */
      function build() {
        root.innerHTML = `<div class="qbox"><h3>🃏 組牌：從 ${POOL.length} 張裡挑 ${C.deckSize} 張帶上場</h3><p class="sub">看魔王下一招出牌：牠要重擊就出🛡️，牠防禦就出🔆蓄力……</p>
          <div class="pool9" id="pool"></div><div class="row" style="justify-content:center"><button class="btn ghost" id="rnd">🎲 幫我隨機挑</button><button class="btn" id="go">開始對戰 ▶</button></div></div>`;
        const draw0 = () => {
          root.querySelector('#pool').innerHTML = POOL.map((c, k) => cardHTML(c, chosen.has(k) ? 'on' : '', k)).join('');
          root.querySelectorAll('#pool .card9').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (chosen.has(k)) chosen.delete(k); else if (chosen.size < C.deckSize) chosen.add(k); draw0(); });
          const go = root.querySelector('#go'); go.disabled = chosen.size !== C.deckSize; go.textContent = `開始對戰 ▶（${chosen.size}/${C.deckSize}）`;
        };
        root.querySelector('#rnd').onclick = () => { chosen = new Set(shuffle(POOL.map((c, k) => k)).slice(0, C.deckSize)); draw0(); };
        root.querySelector('#go').onclick = () => { if (chosen.size === C.deckSize) battle(); };
        draw0(); S.hud();
      }
      /* ---- 對戰 ---- */
      function battle() {
        draw = shuffle([...chosen].map(k => POOL[k]));
        root.innerHTML = `<div class="duel9" id="duel" style="background-image:url('${S.st.bg}')">
          <div class="foe9"><img src="${S.st.img}" alt="${esc(S.st.boss)}" id="foe"><div class="bar mon"><i id="ehp"></i><em id="ehpt"></em></div><div class="intent9" id="intent"></div></div>
          <div class="runes9" id="runes"></div>
          <div class="me9">${A.html(100)}<div class="bar"><i id="php"></i><em id="phpt"></em></div></div></div>
          <div class="qbox"><span class="g9tag">✨ 魔王的弱點</span><div class="qtext" id="qt" style="font-size:1.6rem"></div>${K.timeBar(S)}<div id="hint"></div>
          <div class="sub" id="msg">先點一張手牌，再點上面寫著正確答案的符文</div><div class="hand9" id="hand"></div></div>`;
        turn();
      }
      const $r = s => root.querySelector(s);
      const bars = () => {
        $r('#ehp').style.width = Math.max(0, ehp / ehpMax * 100) + '%'; $r('#ehpt').textContent = `${S.st.boss} ${Math.max(0, Math.round(ehp))}`;
        $r('#php').style.width = Math.max(0, php / HPMAX * 100) + '%'; $r('#phpt').textContent = `我 ${php}${guard ? ' 🛡️' : ''}${focus > 1 ? ' 🔆' : ''}`; S.hud();
      };
      function refill() { while (hand.length < C.hand) { if (!draw.length) { draw = shuffle(disc); disc = []; } if (!draw.length) break; hand.push(draw.pop()); } }
      function turn() {
        if (S.ended) return;
        const r = Math.random(); intent = r < 0.5 ? C.intents[0] : r < 0.75 ? C.intents[1] : C.intents[2];
        $r('#intent').textContent = `下一招：${intent[1]}${intent[0] ? ' ' + Math.round(EATK * intent[0]) : ''}`;
        refill(); ask();
      }
      function ask() {
        sel = null; q = S.gen(); opts = T.opts(q, 4); busy = false;
        $r('#qt').textContent = T.ask(q); $r('#hint').innerHTML = K.hint(S, q);
        drawHand(); drawRunes(); bars();
        S.startQ(() => cast(null), '#tbar');
      }
      function drawHand() {
        $r('#hand').innerHTML = hand.map((c, k) => cardHTML(c, sel === k ? 'on' : '', k)).join('');
        root.querySelectorAll('#hand .card9').forEach(b => b.onclick = () => { if (busy) return; sel = +b.dataset.k; drawHand(); drawRunes(); $r('#msg').textContent = `選了「${hand[sel].name}」：點寫著正確答案的符文發動！`; });
        KEY.pad = e => { const n = +e.key; if (n >= 1 && n <= opts.length && sel != null) cast(n - 1); else if (n >= 1 && n <= hand.length && sel == null && !busy) { sel = n - 1; drawHand(); drawRunes(); } };
      }
      function drawRunes() {
        $r('#runes').innerHTML = opts.map((v, k) => `<button class="rune9 ${sel == null ? 'wait' : ''}" data-k="${k}">${T.lab(v)}</button>`).join('');
        root.querySelectorAll('.rune9').forEach(b => b.onclick = () => { if (busy) return; if (sel == null) { $r('#msg').textContent = '👆 先選一張手牌，再點符文'; return; } cast(+b.dataset.k); });
      }
      function cast(k) {
        if (busy || S.locked || S.paused || S.ended) return; busy = true;
        if (sel == null) sel = 0;
        const secs = S.secs(); S.stopQ();
        const v = k == null ? null : opts[k], ok = T.ok(S, q, v), card = hand.splice(sel, 1)[0];
        S.record(q, ok, v, secs); disc.push(card);
        const duel = $r('#duel');
        let extra = false;
        if (ok) {
          if (card.mul) {
            let d = UNIT * card.mul * focus; if (intent[0] === 0 && card.id !== 'pierce') d *= 0.5;
            d = Math.round(d); ehp -= d; focus = 1;
            if (card.id === 'drain') php = Math.min(HPMAX, php + d);
            if (card.id === 'heavy') risk = 1.5;
            if (card.id === 'swift') extra = true;
            S.pop(duel, `${card.emo} −${d}`, '#ffde59', '64%', '20%');
            const f = $r('#foe'); f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake');
          } else if (card.id === 'guard') { guard = true; S.pop(duel, '🛡️ 架好盾牌', '#9fd6f0', '12%', '55%'); }
          else if (card.id === 'heal') { php = Math.min(HPMAX, php + Math.round(HPMAX * 0.3)); S.pop(duel, '💚 +' + Math.round(HPMAX * 0.3), '#5be08a', '12%', '55%'); }
          else if (card.id === 'focus') { focus = 2; S.pop(duel, '🔆 蓄力！下一擊 2 倍', '#ffde59', '12%', '55%'); }
        } else {
          const rb = k == null ? null : root.querySelectorAll('.rune9')[k]; if (rb) rb.classList.add('bad');
          S.pop(duel, `💨 ${card.name} 失效了`, '#ffb3ad', '20%', '30%');
        }
        bars();
        if (ehp <= 0) { S.note = `🃏 用 ${[...chosen].map(i => POOL[i].emo).join('')} 牌組打倒了 ${S.st.boss}！`; return S.finish(true); }
        if (ok && extra) { $r('#msg').textContent = '💨 連擊！可以再出一張牌'; refill(); return setTimeout(ask, 600); }
        const after = () => {
          // 魔王行動
          if (intent[0] > 0) {
            const d = guard ? 0 : Math.round(EATK * intent[0] * risk); php = Math.max(0, php - d);
            S.pop(duel, guard ? '🛡️ 擋住了！' : `💥 −${d}`, guard ? '#9fd6f0' : '#e8584b', '15%', '45%');
          } else S.pop(duel, '🛡️ 魔王在防禦', '#ccc', '60%', '45%');
          guard = false; risk = 1; bars();
          if (php <= 0) { S.note = '🃏 這次被打倒了，換個牌組再試試！'; return S.finish(false); }
          setTimeout(turn, 700);
        };
        if (ok) setTimeout(after, 500);
        else S.explain(q, v, after, v == null ? K.wrongTitle(null) : '✘ 符文選錯，牌失效了');
      }
      build();
    }
  });

  /* =========================================================
   * TD 塔防（國中）：點塔位 → 選寫著正確答案的藍圖才蓋得起來／升級；怪一波比一波強
   * 即時遊戲：答錯不暫停，下方給簡短解說，結算有完整錯題日誌
   * ========================================================= */
  put({
    id: 'TD', code: 'TD', name: '塔防', emoji: '🏹', src: '新玩法（國中熱門：塔防）', accepts: ['choice', 'tf'],
    desc: '怪物沿著三條路衝向城堡。點空的塔位，選寫著正確答案的藍圖就能蓋塔；再點一次可以升級。守住三波就贏！',
    start(S, root) {
      const C = CFG.tower; S.noHp = true;
      const LY = [22, 50, 78], SX = [28, 52], TE = ['➕', '🏹', '🔮', '⚡'], TN = ['', '弓箭塔', '魔法塔', '雷電塔'];
      const slots = []; for (let l = 0; l < 3; l++) for (const x of SX) if (slots.length < C.slots) slots.push({ lane: l, x, lv: 0, el: null, fx: 0 });
      const slow = S.mode === 'teach' ? 0.6 : 1;
      let mons = [], wave = 0, spawned = 0, spawnT = -4, castle = C.castle, open = -1, q = null, opts = [], qAge = 0, brk = 0, done = false;
      S.hudExtra = () => `<span class="pill">🌊 第 ${Math.min(wave + 1, C.waves)} / ${C.waves} 波</span><span class="pill">🏰 ${castle}</span>`;
      root.innerHTML = `<div class="td9" id="td" style="background-image:url('${S.st.bg}')">
        ${LY.map(y => `<div class="lane9" style="top:${y - 11}%"></div>`).join('')}
        <div class="castle9">🏰<b id="cs">${castle}</b></div>
        <div class="qtop" id="qt">點一個 ➕ 塔位來蓋塔</div><div class="wave" id="wv" style="pointer-events:none"></div></div>
        <div id="soft"></div><div id="hint"></div>`;
      const td = root.querySelector('#td'), soft = K.soft(root.querySelector('#soft'));
      slots.forEach((s, i) => {
        const b = document.createElement('button'); b.className = 'slot9'; b.style.left = s.x + '%'; b.style.top = LY[s.lane] + '%';
        b.onclick = () => openSlot(i); td.appendChild(b); s.el = b; drawSlot(s);
      });
      function drawSlot(s) { s.el.innerHTML = TE[s.lv] + (s.lv ? `<small>${s.lv}</small>` : ''); s.el.classList.toggle('lv', s.lv > 0); s.el.title = s.lv ? `${TN[s.lv]}（點一下升級）` : '空塔位'; }
      function openSlot(i) {
        if (S.ended || S.paused || done) return;
        const s = slots[i];
        if (open >= 0) return;
        if (s.lv >= C.maxLv) { S.pop(td, '已經是最高級了！', '#fff', s.x + '%', LY[s.lane] + '%'); return; }
        open = i; q = S.gen(); opts = T.opts(q, 4); qAge = 0;
        root.querySelector('#qt').textContent = `🔨 ${s.lv ? '升級' : '蓋塔'}：${T.ask(q)}`;
        root.querySelector('#hint').innerHTML = K.hint(S, q);
        const bp = document.createElement('div'); bp.className = 'bp9'; bp.id = 'bp';
        bp.style.left = Math.min(s.x, 62) + '%'; bp.style.top = Math.min(Math.max(LY[s.lane], 26), 74) + '%';
        bp.innerHTML = `<b>選寫著正確答案的藍圖</b>` + opts.map((v, k) => `<button data-k="${k}">📜 ${T.lab(v)}</button>`).join('');
        td.appendChild(bp);
        const btns = [...bp.querySelectorAll('button')]; btns.forEach((b, k) => b.onclick = () => answer(k)); T.keys(btns, answer);
      }
      function answer(k) {
        if (open < 0 || S.ended) return;
        const s = slots[open], v = k == null ? null : opts[k], ok = T.ok(S, q, v);
        S.record(q, ok, v, Math.round(qAge * 10) / 10);
        const bp = root.querySelector('#bp'); if (bp) bp.remove(); open = -1; KEY.pad = null;
        if (ok) { s.lv++; drawSlot(s); K.boom(td, s.x, LY[s.lane], '✨'); S.pop(td, `${TN[s.lv]}！`, '#ffde59', s.x + '%', (LY[s.lane] - 10) + '%'); root.querySelector('#soft').innerHTML = ''; }
        else { K.boom(td, s.x, LY[s.lane]); soft(q, v, v == null ? '⌛ 藍圖燒掉了' : '✘ 藍圖畫錯，塔蓋不起來'); }
        root.querySelector('#qt').textContent = '點一個塔位來蓋塔或升級'; root.querySelector('#hint').innerHTML = '';
        S.hud();
      }
      function spawn() {
        const el = document.createElement('div'); el.className = 'mon9'; el.innerHTML = `<img src="${S.st.img}" alt=""><i><b style="width:100%"></b></i>`;
        const hp = 6 * C.hpMul[wave], m = { lane: R(0, 2), x: 100, hp, max: hp, el }; el.style.top = LY[m.lane] + '%'; el.style.left = '100%';
        td.appendChild(el); mons.push(m);
      }
      const say = t => { const w = root.querySelector('#wv'); w.textContent = t; setTimeout(() => { if (w.textContent === t) w.textContent = ''; }, 1600); };
      say('🌊 第 1 波快來了，先蓋塔！');
      const stop = K.Loop(S, dt => {
        if (done) return;
        if (open >= 0) { qAge += dt; if (S.m.timer && qAge > S.qTime() * C.optTime) answer(null); }
        // 出怪
        if (wave < C.waves) {
          if (brk > 0) brk -= dt;
          else {
            spawnT += dt;
            if (spawned < C.perWave[wave] && spawnT >= C.gap) { spawnT = 0; spawn(); spawned++; }
            if (spawned >= C.perWave[wave] && !mons.length) { wave++; spawned = 0; spawnT = 0; if (wave < C.waves) { brk = 3; say(`🌊 第 ${wave + 1} 波來了！怪物更強了`); } S.hud(); }
          }
        }
        // 塔攻擊
        slots.forEach(s => {
          if (!s.lv) return; s.fx -= dt;
          const t = mons.filter(m => m.lane === s.lane && m.x > s.x - 4 && m.x - s.x <= C.range).sort((a, b) => a.x - b.x)[0];
          if (t) { t.hp -= C.dps[s.lv] * dt; if (s.fx <= 0) { s.fx = 0.35; s.el.classList.add('fire'); setTimeout(() => s.el.classList.remove('fire'), 150); } }
        });
        // 怪物移動
        const sp = C.speed[Math.min(wave, C.speed.length - 1)] * slow;
        mons = mons.filter(m => {
          if (m.hp <= 0) { K.boom(td, m.x, LY[m.lane]); m.el.remove(); return false; }
          m.x -= sp * dt; m.el.style.left = m.x + '%'; m.el.querySelector('b').style.width = Math.max(0, m.hp / m.max * 100) + '%';
          if (m.x <= 9) { castle--; m.el.remove(); root.querySelector('#cs').textContent = castle; S.pop(td, '🏰 −1', '#e8584b', '4%', LY[m.lane] + '%'); S.hud(); return false; }
          return true;
        });
        if (castle <= 0) { done = true; S.note = `🏰 城堡被攻破了（撐到第 ${wave + 1} 波）。多蓋幾座塔、早點升級試試看！`; return S.finish(false); }
        if (wave >= C.waves) { done = true; S.note = `🏰 守住了 ${C.waves} 波！城堡還剩 ${castle} 點，蓋了 ${slots.filter(s => s.lv).length} 座塔。`; return S.finish(true); }
      });
      S.cleanup = () => stop();
    }
  });

  /* =========================================================
   * SV 生存淘汰（國中，單機版）：站到寫著正確答案的格子上，倒數結束錯的格子會塌掉
   * 這一版是你和電腦對手比；全班即時連線版要另外架伺服器，不在這次範圍
   * ========================================================= */
  put({
    id: 'SV', code: 'SV', name: '生存淘汰', emoji: '🏝️', src: '新玩法（國中熱門：全班生存淘汰；單機版對電腦）', accepts: ['choice', 'tf', 'figure'],
    desc: '你和 11 位電腦對手站在浮島上。每回合大家先回到中間，倒數結束前要跑到寫著正確答案的格子，錯的格子會塌掉！你要活到最後、成為唯一的生存者才通關；答錯 3 次就出局。剩下一對一時，連續答對 5 次，電腦就會失誤！（單機版，對手是電腦）',
    start(S, root) {
      const C = CFG.survive, A = AV(); S.noHp = true;
      const NAMES = ['小明', '小美', '阿傑', '小華', '小芳', '大雄', '小玉', '阿德', '小琪', '阿豪', '小安', '小樂', '小真', '阿凱'];
      const FACES = ['🙂', '😎', '🤓', '😺', '🐶', '🐸', '🐵', '🐼', '🦁', '🐯', '🐷', '🐹', '🐰', '🐻'];
      const cnt = S.mode === 'teach' ? C.teachCount : C.count;
      let lives = S.mode === 'teach' ? C.teachLives : C.lives, round = 0, q = null, opts = [], zones = [], mine = null, t = 0, phase = 'wait', age = 0, duelRound = false, streak = 0;
      const ps = [{ me: true, alive: true, x: 50, y: 50 }].concat(Array.from({ length: C.players - 1 }, (_, i) => ({ name: NAMES[i % NAMES.length], face: FACES[i % FACES.length], alive: true, x: R(42, 58), y: R(42, 58) })));
      const alive = () => ps.filter(p => !p.me && p.alive).length;
      S.hudExtra = () => `<span class="pill">❤️ ${lives}</span><span class="pill">👥 剩 ${alive() + 1} 人</span><span class="pill">🔄 第 ${round} 回合</span>${alive() === 1 ? `<span class="pill">⚔️ 一對一連對 ${streak} / ${C.duelStreak}</span>` : ''}`;
      root.innerHTML = `<div class="svhead">🖥️ 單機版：你和 ${C.players - 1} 位電腦對手比賽。活到最後、成為唯一的生存者才通關，答錯 ${C.lives} 次就出局</div>
        <div class="qbox" style="padding:8px"><div class="qtext" id="qt" style="font-size:1.6rem"></div><div class="bar time" id="cbar" style="max-width:520px;margin:4px auto"><i style="width:100%"></i><em></em></div><div id="hint"></div></div>
        <div class="plat9" id="plat"></div><div id="soft"></div>`;
      const plat = root.querySelector('#plat'), soft = K.soft(root.querySelector('#soft'));
      ps.forEach(p => { const e = document.createElement('div'); e.className = 'tok9' + (p.me ? ' me' : ''); e.innerHTML = p.me ? A.html(54) + '<small>我</small>' : `${p.face}<small>${p.name}</small>`; plat.appendChild(e); p.el = e; });
      const placeTok = p => { p.el.style.left = p.x + '%'; p.el.style.top = p.y + '%'; };
      ps.forEach(placeTok);
      const COL = ['#ffd6c9', '#cfe9f7', '#d8ead9', '#efe0fa'];
      function layout(n) {
        if (n === 2) return [[2, 2, 47, 96], [51, 2, 47, 96]];
        if (n === 3) return [[2, 2, 31, 96], [34.5, 2, 31, 96], [67, 2, 31, 96]];
        return [[2, 2, 47, 47], [51, 2, 47, 47], [2, 51, 47, 47], [51, 51, 47, 47]];
      }
      const inside = z => [z[0] + 6 + Math.random() * (z[2] - 12), z[1] + 8 + Math.random() * (z[3] - 16)];
      function next() {
        if (S.ended) return;
        if (!alive()) { S.note = '🏆 你是最後的生存者！'; return S.finish(true); }
        if (round >= C.rounds) { S.note = `🏝️ 撐了 ${C.rounds} 回合，還有 ${alive()} 位電腦對手活著，沒能成為唯一的生存者。`; return S.finish(false); }
        round++; q = S.gen(); opts = T.opts(q, 4); mine = null; t = cnt; age = 0;
        ps.forEach(p => { if (p.me || p.alive) { p.x = R(42, 58); p.y = R(42, 58); placeTok(p); } });          // 每回合大家都先回到中間
        root.querySelector('#qt').textContent = T.ask(q); root.querySelector('#hint').innerHTML = K.hint(S, q);
        const L = layout(opts.length); zones = L;
        plat.querySelectorAll('.zone9').forEach(z => z.remove());
        opts.forEach((v, k) => {
          const z = document.createElement('div'); z.className = 'zone9'; const r = L[k];
          Object.assign(z.style, { left: r[0] + '%', top: r[1] + '%', width: r[2] + '%', height: r[3] + '%', background: COL[k] });
          z.innerHTML = `<span>${k + 1}. ${T.lab(v)}</span>`; z.onclick = () => go(k); plat.insertBefore(z, plat.firstChild);
        });
        T.keys(opts, go);
        // 電腦對手：越後面的回合越容易答錯
        // 電腦對手：每個人心裡先決定答案，但倒數時會在各個格子之間亂跳，最後一刻才站定，所以看人數看不出答案
        const right = Math.max(0, opts.findIndex(v => T.ok(S, q, v))), f = Math.min(1, (round - 1) / 8), skill = C.aiSkill[0] + (C.aiSkill[1] - C.aiSkill[0]) * f;
        const wrongZ = () => { const w = opts.map((_, i) => i).filter(i => i !== right); return w.length ? pick(w) : right; };
        duelRound = alive() === 1; const forceWrong = duelRound && streak >= C.duelStreak - 1;   // 一對一：你連對 5 次，電腦就失誤
        if (duelRound && streak === 0 && round > 1) S.pop(plat, '⚔️ 一對一！連續答對 ' + C.duelStreak + ' 次，電腦就會失誤', '#fff', '12%', '40%');
        ps.forEach(p => { if (p.me || !p.alive) return; p.zone = forceWrong ? wrongZ() : duelRound ? right : (Math.random() < skill ? right : wrongZ()); p.hop = Math.random() * 0.6; p.moved = false; });
        phase = 'run'; S.hud();
      }
      function go(k) {
        if (phase !== 'run' || S.ended || S.paused) return;
        const me = ps[0]; mine = k; [me.x, me.y] = inside(zones[k]); placeTok(me);
        plat.querySelectorAll('.zone9').forEach((z, i) => z.classList.toggle('mine', opts.length - 1 - i === k));
      }
      function resolve() {
        phase = 'wait';
        const right = opts.findIndex(v => T.ok(S, q, v)), v = mine == null ? null : opts[mine], ok = mine != null && mine === right;
        S.record(q, ok, v, Math.round(age * 10) / 10);
        const zs = [...plat.querySelectorAll('.zone9')].reverse();
        zs.forEach((z, i) => { if (i !== right) z.classList.add('fall'); });
        let out = 0;
        ps.forEach(p => { if (!p.me && p.alive && p.zone !== right) { p.alive = false; p.el.classList.add('out'); out++; } });
        if (duelRound) streak = ok ? streak + 1 : 0;
        if (ok) { S.pop(plat, `✔ 站對了！${out ? `淘汰 ${out} 人` : ''}`, '#2e8b57', '35%', '40%'); root.querySelector('#soft').innerHTML = ''; }
        else {
          lives--; soft(q, v, mine == null ? '⌛ 你沒有站到任何格子上' : `✘ 格子塌了！${lives > 0 ? `還剩 ${lives} 條命` : ''}`);
          if (lives <= 0) { S.note = `🏝️ 你在第 ${round} 回合被淘汰，排第 ${alive() + 1} 名（共 ${C.players} 人）。`; S.hud(); return setTimeout(() => S.finish(false), 1200); }
        }
        S.hud(); setTimeout(next, 2600);
      }
      const stop = K.Loop(S, dt => {
        if (phase !== 'run') return;
        t -= dt; age += dt;
        ps.forEach(p => {
          if (p.me || !p.alive || p.moved) return;
          if (t > C.settle) { p.hop -= dt; if (p.hop <= 0) { p.hop = 0.7 + Math.random() * 0.8; [p.x, p.y] = inside(zones[R(0, zones.length - 1)]); placeTok(p); } }
          else { p.moved = true; [p.x, p.y] = inside(zones[p.zone]); placeTok(p); }          // 最後一刻才站到自己的答案上
        });
        const bar = root.querySelector('#cbar'); bar.querySelector('i').style.width = Math.max(0, t / cnt * 100) + '%'; bar.querySelector('em').textContent = '⏱ ' + Math.max(0, Math.ceil(t)) + ' 秒後格子會塌！';
        if (t <= 0) resolve();
      });
      S.cleanup = () => stop();
      setTimeout(next, 600);
    }
  });

  /* =========================================================
   * SB 劇情分支（國中）v2：2D 俯視冒險地圖。勇者自己走路，地形會擋路／拖慢／扎人，
   * 走到人物或機關前面才會觸發故事與題目；走哪條路由地形決定。總共有 6 種結局。
   * ========================================================= */
  const SBMAP = [
    '#############',
    '#,,,,,,,,,,,#',
    '#,,,,,,,,,,,#',
    '######,######',
    '^^^^.,,,.^^^^',
    '^^^..,,,..^^^',
    '~~~~~~=~~~~~~',
    '~~~~~~=~~~~~~',
    'TT...,,,...TT',
    'T..f.,,,.f..T',
    'T....,,,....T',
    'TTT..,,,..TTT',
    'TTT.TTTTT.TTT',
    'TTT.TT^^^.^^^',
    'TTT.TT^^^..^^',
    'TTT.TT^^^.x^^',
    'TTT.TT^^^x.^^',
    'TT..TT^^^..^^',
    'T...TT^^^x.^^',
    'T.mmTT^^^..^^',
    'T.mmTT^^^..^^',
    'T...TT^^^.x^^',
    'T...TT^^^..^^',
    'TT.........TT',
    'T...f...f...T',
    'T.....,.....T',
    'T....,,,....T',
    'TTTT.,,,.TTTT'
  ];
  put({
    id: 'SB', code: 'SB', name: '劇情分支', emoji: '📖', src: '新玩法（國中熱門：劇情分支、多結局；12-15 改成 2D 冒險地圖）', accepts: ['choice', 'tf', 'order', 'figure'],
    desc: '2D 冒險地圖！用方向鍵（或按鈕、手指拖曳）自己走路：左邊森林小路安全但有爛泥巴會走很慢，右邊山洞比較快但地上有尖刺。走到人物、大樹、石門、河上的石橋、城門前面，就會遇到故事和題目；救不救小狐狸、走哪條路，都會改變結局（共 6 種）。',
    start(S, root) {
      const C = CFG.story, A = AV(); S.noHp = true;
      const boss = S.st.boss, MW = 13, MH = SBMAP.length, TS = 48, VW = 9, VH = 11;
      let hearts = 3, bossUp = 0, q = null, opts = [], busy = true, mode = 'talk', spikeHits = 0;
      const fl = { courage: 0, wisdom: 0, kind: 0, fox: false }, seen = ['start'];
      S.hudExtra = () => `<span class="pill">${'❤️'.repeat(Math.max(0, hearts))}${'🤍'.repeat(Math.max(0, 3 - hearts))}</span>${fl.fox ? '<span class="pill">🦊 夥伴</span>' : ''}`;
      const NODES = {
        start: { npc: '👴', text: `「勇者啊！${boss}佔領了山上的城堡，村子的井水全都乾了。」村長緊緊握著你的手。「往北走，到岔路口你自己選：左邊是森林小路，比較安全但有爛泥巴（走很慢）；右邊是山洞，比較快但地上有尖刺。」` },
        forest: { npc: '🌳', text: '森林起霧了，三棵大樹上刻著奇怪的符號。只有刻著正確答案的那棵樹後面有路。', obj: '🌳', fx: { wisdom: 1 },
          ok: ['fox', '你繞過那棵樹，霧散開了，前面出現一條小路。'], bad: ['fox', '你走錯樹，在霧裡繞了好大一圈……魔王趁這段時間變強了。', { bossUp: 1 }] },
        cave: { npc: '🪨', text: '山洞深處有一扇石門，門上嵌著幾顆會發光的寶石。只有按下寫著正確答案的寶石，門才會打開。', obj: '💎', fx: { courage: 1 },
          ok: ['fox', '轟隆隆——石門打開了，你很快就穿過了山洞。'], bad: ['fox', '寶石射出一道光，你被彈到地上（體力 −1），還好門最後還是開了。', { hearts: -1 }] },
        fox: { npc: '🦊', text: '你看到一隻腳受傷的小狐狸，牠可憐地看著你。',
          choices: [['🩹 停下來幫牠包紮', 'river', { kind: 1, fox: true }], ['🏃 沒時間了，繼續趕路', 'river', { courage: 1 }]] },
        river: { npc: '🌊', text: '一條湍急的大河擋住去路，河面上浮著幾塊石頭，上面各寫著一個答案。', obj: '🪨',
          ok: ['gate', '你踩著正確的石頭，一步一步跳過了河！'], bad: ['gate', '石頭一翻，你掉進河裡，好不容易才游上岸（體力 −1）。', { hearts: -1 }] },
        gate: { npc: '🏯', text: `${boss}的城門上掛著幾個大鎖，只有一把鎖上寫著正確答案。`, obj: '🔒',
          ok: ['boss', '喀嚓！城門悄悄打開了，魔王還沒發現你。'], bad: ['boss', '鎖頭噴出紫色煙霧，魔王聽到聲音，做好了準備。', { bossUp: 1 }] }
      };
      const GOALS = { start: '🧭 往北走（↑），到岔路口選左邊森林或右邊山洞', forest: '🦊 繼續往北走，前面好像有動靜…', cave: '🦊 繼續往北走，前面好像有動靜…', fox: '🌊 往北找河上的石橋', river: `🏯 城堡就在前面！去敲城門`, gate: `👹 ${boss}就在城堡裡面！` };
      // 地圖上的人物／機關：走到旁邊就觸發（solid＝擋路，處理完就消失）
      const objs = [
        { id: 'elder', x: 6, y: 25, e: '👴', solid: true },
        { id: 'forest', x: 3, y: 13, e: '🌳', big: 1.25, solid: true },
        { id: 'cave', x: 9, y: 13, e: '🪨', big: 1.25, solid: true },
        { id: 'fox', x: 6, y: 9, e: '🦊', solid: true },
        { id: 'river', x: 6, y: 7, e: '🪨', big: 1.1, solid: true },
        { id: 'gate', x: 6, y: 3, e: '🔒', big: 1.2, solid: true },
        { id: 'boss', x: 6, y: 1, e: '', solid: true }
      ];
      let goalKey = 'start';
      root.innerHTML = `<div class="sbwrap"><canvas id="sbc" width="${VW * TS}" height="${VH * TS}"></canvas><div class="sbgoal" id="goal"></div>
          <div class="story9 sbp" id="sbp" style="background-image:linear-gradient(#0007,#000b),url('${S.st.bg}')"><div class="who9" id="who"></div><div class="page9" id="page"></div></div></div>
        <div class="ctrl sbpad"><button id="bl">◀</button><button id="bu">▲</button><button id="bd">▼</button><button id="br">▶</button></div>
        <small class="sub" style="display:block;text-align:center">電腦：方向鍵或 WASD 走路｜手機：按上面的按鈕，或在地圖上按住想去的方向</small>`;
      const $r = s => root.querySelector(s), page = () => $r('#page'), cv = $r('#sbc'), g = cv.getContext('2d');
      const setGoal = () => { $r('#goal').textContent = GOALS[goalKey] || ''; };
      const who = npc => { $r('#who').innerHTML = A.html(130) + (npc === 'boss' ? `<img class="boss9" src="${S.st.img}" alt="">` : `<span class="npc9">${npc || ''}</span>`) + (fl.fox ? '<span class="npc9" style="font-size:2.2rem">🦊</span>' : ''); };
      const openP = () => { $r('#sbp').style.display = 'flex'; mode = 'talk'; keys.clear(); };
      const closeP = () => { $r('#sbp').style.display = 'none'; KEY.pad = null; mode = 'walk'; setGoal(); };
      const apply = fx => { if (!fx) return; Object.entries(fx).forEach(([k, v]) => { if (k === 'fox') fl.fox = v; else if (k === 'bossUp') bossUp += v; else if (k === 'hearts') hearts += v; else fl[k] += v; }); S.hud(); };
      // ---- 地圖：地形 ----
      const tile = (x, y) => (x < 0 || y < 0 || x >= MW || y >= MH) ? '#' : SBMAP[y][x];
      const objAt = (x, y) => objs.find(o => o.solid && !o.done && o.x === x && o.y === y);
      const blocked = (x, y) => '^T~#'.includes(tile(x, y)) || !!objAt(x, y);
      const img = src => { const i = new Image(); i.src = src; return i; };
      let heroImg = Save.get('avatarImg', null) ? img(Save.get('avatarImg', null)) : null; const onAv = () => { if (S.ended) return window.removeEventListener('avatar-changed', onAv); const u = Save.get('avatarImg', null); if (u) heroImg = img(u); }; window.addEventListener('avatar-changed', onAv); const bossImg = img(S.st.img);
      // 先在記憶體裡把整張地形畫好（比每格即時畫快），之後只要剪出畫面範圍
      const bg = document.createElement('canvas'); bg.width = MW * TS; bg.height = MH * TS; const bx = bg.getContext('2d');
      const deco = (x, y, ch, sz, dy) => { bx.font = `${sz}px serif`; bx.textAlign = 'center'; bx.textBaseline = 'middle'; bx.fillText(ch, x * TS + TS / 2, y * TS + TS / 2 + (dy || 0)); };
      for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
        const t = tile(x, y), px = x * TS, py = y * TS, ck = (x + y) % 2;
        if (t === '~') { bx.fillStyle = ck ? '#3f8fc0' : '#4a9bcb'; bx.fillRect(px, py, TS, TS); bx.strokeStyle = '#ffffff55'; bx.beginPath(); bx.moveTo(px + 8, py + 18); bx.quadraticCurveTo(px + 20, py + 10, px + 32, py + 18); bx.stroke(); continue; }
        bx.fillStyle = t === ',' || t === '=' ? (ck ? '#d9c08a' : '#d2b87f') : t === '#' ? '#5b5478' : t === '^' ? '#8b8f98' : t === 'm' ? '#7a6a45' : t === 'x' ? '#8a7f6a' : (ck ? '#7cc36a' : '#72ba60');
        bx.fillRect(px, py, TS, TS);
        if (t === 'T') { bx.fillStyle = '#5fae52'; bx.fillRect(px, py, TS, TS); deco(x, y, '🌲', TS * .95); }
        else if (t === '^') deco(x, y, '⛰️', TS * .95);
        else if (t === '#') { bx.fillStyle = '#463f63'; bx.fillRect(px + 2, py + 2, TS - 4, TS - 4); }
        else if (t === 'm') { bx.fillStyle = '#5e5033'; bx.beginPath(); bx.ellipse(px + 24, py + 28, 14, 8, 0, 0, 7); bx.fill(); }
        else if (t === 'x') deco(x, y, '🔺', TS * .7);
        else if (t === 'f') { bx.fillStyle = ck ? '#7cc36a' : '#72ba60'; bx.fillRect(px, py, TS, TS); deco(x, y, '🌼', TS * .6); }
        else if (t === '=') { bx.fillStyle = '#a07a45'; bx.fillRect(px + 6, py, TS - 12, TS); bx.fillStyle = '#7d5a2e'; for (let k = 0; k < 4; k++) bx.fillRect(px + 6, py + k * 12 + 3, TS - 12, 2); }
        else if (t === ',') { bx.fillStyle = '#c4a96e'; bx.fillRect(px + 10, py + 22, 6, 4); }
      }
      // 城堡：城牆上加旗子、庭院
      for (let x = 1; x < MW - 1; x++) { bx.fillStyle = '#e8d9a0'; bx.fillRect(x * TS, TS, TS, TS * 2); }
      deco(1, 0, '🏴', TS * .8); deco(11, 0, '🏴', TS * .8); deco(6, 0, '🏯', TS * 1.1);
      // ---- 勇者 ----
      let hx = 6.5, hy = 26.5, face = 1, tstep = 0, lastKey = '', hurtCd = 0, tt = 0;
      const trail = [];
      const keys = new Set(); let pdir = null;
      const dirv = () => {
        let dx = 0, dy = 0;
        if (keys.has('L')) dx -= 1; if (keys.has('R')) dx += 1; if (keys.has('U')) dy -= 1; if (keys.has('D')) dy += 1;
        if (!dx && !dy && pdir) { dx = pdir.x; dy = pdir.y; }
        const l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l];
      };
      const KMAP = { ArrowLeft: 'L', a: 'L', A: 'L', ArrowRight: 'R', d: 'R', D: 'R', ArrowUp: 'U', w: 'U', W: 'U', ArrowDown: 'D', s: 'D', S: 'D' };
      const kd = e => { const k = KMAP[e.key]; if (k && mode === 'walk') { e.preventDefault(); keys.add(k); } };
      const ku = e => { const k = KMAP[e.key]; if (k) keys.delete(k); };
      document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
      [['bl', 'L'], ['br', 'R'], ['bu', 'U'], ['bd', 'D']].forEach(([id, k]) => K.hold($r('#' + id), on => { if (on && mode === 'walk') keys.add(k); else keys.delete(k); }));
      const ptr = e => { const r = cv.getBoundingClientRect(), sx = (e.clientX - r.left) / r.width * VW * TS, sy = (e.clientY - r.top) / r.height * VH * TS; const cx = hx * TS - camX(), cy = hy * TS - camY(); const dx = sx - cx, dy = sy - cy; pdir = Math.hypot(dx, dy) > 14 ? { x: dx, y: dy } : null; };
      cv.addEventListener('pointerdown', e => { if (mode !== 'walk') return; e.preventDefault(); cv.setPointerCapture && cv.setPointerCapture(e.pointerId); ptr(e); });
      cv.addEventListener('pointermove', e => { if (pdir) ptr(e); });
      const pend = () => { pdir = null; }; cv.addEventListener('pointerup', pend); cv.addEventListener('pointercancel', pend);
      const camX = () => Math.max(0, Math.min(MW * TS - VW * TS, hx * TS - VW * TS / 2)), camY = () => Math.max(0, Math.min(MH * TS - VH * TS, hy * TS - VH * TS / 2));
      const free = (x, y) => { const r = .28; return ![[x - r, y - r], [x + r, y - r], [x - r, y + r], [x + r, y + r]].some(([a, b]) => blocked(Math.floor(a), Math.floor(b))); };
      // ---- 故事流程 ----
      function finishObj(id) { const o = objs.find(o => o.id === id); if (o) o.done = true; }
      function resume(next) { closeP(); if (next) { goalKey = next; setGoal(); } }
      function touch(o) {
        if (mode !== 'walk' || o.done) return;
        if (o.id === 'elder') return;
        keys.clear(); pdir = null; openP();
        if (o.id === 'boss') { seen.push('boss'); return bossFight(); }
        seen.push(o.id); const n = NODES[o.id]; who(n.npc);
        if (n.fx) apply(n.fx);
        if (n.choices) {
          page().innerHTML = `<p>${esc(n.text)}</p>` + n.choices.map((c, k) => `<button class="pathbtn9" data-k="${k}">${esc(c[0])}</button>`).join('');
          const pickC = k => { const c = n.choices[k]; if (!c) return; apply(c[2]); finishObj(o.id); resume(o.id); };
          page().querySelectorAll('.pathbtn9').forEach(b => b.onclick = () => pickC(+b.dataset.k)); KEY.pad = e => pickC(+e.key - 1);
          return;
        }
        quiz(n.text, n.obj, ok => {
          const r = ok ? n.ok : n.bad; apply(r[2]); finishObj(o.id);
          page().innerHTML = `<p>${esc(r[1])}</p><button class="btn blue" id="cont">繼續 ▶</button>`;
          const go = () => { if (hearts <= 0) return ending(false); resume(o.id); };
          $r('#cont').onclick = go; KEY.pad = e => { if (e.key === 'Enter' || e.key === ' ') go(); };
        });
      }
      /* 出一題：選項是故事裡的物件（樹、寶石、石頭、鎖），排序題就把咒語排好 */
      function quiz(text, obj, done, elim) {
        q = S.gen(); busy = false;
        const head = `<p>${esc(text)}</p><div class="qtext">${esc(T.ask(q))}</div>${K.timeBar(S)}${K.hint(S, q)}`;
        const fin = v => {
          if (busy || S.locked || S.paused || S.ended) return; busy = true;
          const secs = S.secs(); S.stopQ(); const ok = T.ok(S, q, v); S.record(q, ok, v, secs); S.hud();
          if (ok) done(true); else S.explain(q, v, () => done(false), v == null ? K.wrongTitle(null) : null);
        };
        if (q.type === 'order') {
          page().innerHTML = head + '<p class="sub">📜 把咒語的字排好才能通過：</p><div id="op"></div>';
          T.order(S, $r('#op'), q, fin);
        } else {
          opts = T.opts(q, 4);
          let gone = [];
          if (elim && q.type !== 'tf') gone = shuffle(opts.map((v, k) => k).filter(k => !T.ok(S, q, opts[k]))).slice(0, elim);
          page().innerHTML = head + (gone.length ? '<p class="sub">🦊 小狐狸跳出來，叼走了一個錯誤答案！</p>' : '') +
            `<div class="objs9">${opts.map((v, k) => `<button class="obj9 ${gone.includes(k) ? 'gone' : ''}" data-k="${k}"><span>${obj}</span>${T.lab(v)}</button>`).join('')}</div>`;
          const btns = [...page().querySelectorAll('.obj9')]; btns.forEach((b, k) => b.onclick = () => fin(opts[k]));
          KEY.pad = e => { const k = +e.key - 1; if (opts[k] != null && !gone.includes(k)) fin(opts[k]); };
        }
        S.startQ(() => fin(null), '#tbar');
      }
      function bossFight() {
        let bhp = C.bossQ + bossUp, first = true; const max = bhp;
        who('boss');
        const round = msg => {
          if (S.ended) return;
          if (bhp <= 0) return ending(true);
          if (hearts <= 0) return ending(false);
          const helper = first && fl.fox ? C.helperElim : 0; first = false;
          quiz(`${msg ? msg + '　' : ''}⚔️ ${boss}（剩 ${bhp} / ${max}）：「想打倒我？先答出這題！」答對就能攻擊。`, '⚔️', ok => {
            if (ok) { bhp--; round('💥 打中了！'); } else { hearts--; S.hud(); round('😣 被魔王反擊了！'); }
          }, helper);
        };
        round(bossUp ? `魔王變強了（多了 ${bossUp} 點防護）。` : '');
      }
      function ending(won) {
        S.stopQ(); KEY.pad = null; openP(); mode = 'end';
        const acc = S.total ? S.correct / S.total : 0;
        let t;
        if (!won) t = '🌙 撤退結局：你帶著傷回到村子。村長說：「沒關係，練得更強再去吧！」';
        else if (fl.fox && acc >= 0.8) t = '🌈 完美結局：魔王倒下時，小狐狸身上發出光芒——原來牠是山神的孩子！山神解開了魔王的詛咒，井水又湧了出來，連魔王也變回了守護森林的大熊。';
        else if (fl.fox) t = '🦊 夥伴結局：你打倒了魔王，小狐狸跟著你回到村子，成了村子的守護小狐。';
        else if (!bossUp) t = '⚡ 神速結局：你一路都答對，魔王還來不及準備就被你打敗了！村民說你是「閃電勇者」。';
        else if (fl.courage >= 2) t = '⚔️ 勇者結局：你走最危險的路、最快趕到，村民把你的故事刻在村口的石碑上。';
        else t = '🏆 勝利結局：井水又湧出來了，村子恢復了笑聲。';
        who(won ? '🎉' : '🌙');
        const route = seen.includes('cave') ? '⛰️ 山洞捷徑' : seen.includes('forest') ? '🌲 森林小路' : '';
        page().innerHTML = `<div class="ending9">${esc(t)}</div><p class="sub">你走的路：${route}${spikeHits ? `（踩到尖刺 ${spikeHits} 次）` : ''}${fl.fox ? ' → 🦊 救了小狐狸' : ''} → ${won ? '🏆' : '🌙'}　（共有 6 種結局，換條路、換個選擇再玩看看！）</p><button class="btn" id="fin">看成績 ▶</button>`;
        S.note = t;
        $r('#fin').onclick = () => S.finish(won);
      }
      // ---- 主迴圈 ----
      const draw = () => {
        const cx = Math.round(camX()), cy = Math.round(camY());
        g.clearRect(0, 0, cv.width, cv.height); g.drawImage(bg, cx, cy, VW * TS, VH * TS, 0, 0, VW * TS, VH * TS);
        g.textAlign = 'center'; g.textBaseline = 'middle';
        const sp = (x, y, ch, sz, bob) => { g.font = `${sz}px serif`; g.fillText(ch, x * TS - cx, y * TS - cy + (bob || 0)); };
        objs.forEach(o => {
          if (o.done) return; const x = (o.x + .5) * TS - cx, y = (o.y + .5) * TS - cy; if (x < -TS || x > cv.width + TS || y < -TS || y > cv.height + TS) return;
          const near = Math.abs(hx - o.x - .5) < 3 && Math.abs(hy - o.y - .5) < 3 && o.id !== 'elder';
          if (near) { g.fillStyle = '#ffde5966'; g.beginPath(); g.arc(x, y + 6, TS * .55 + Math.sin(tt * 5) * 3, 0, 7); g.fill(); }
          if (o.id === 'boss') { if (bossImg.complete && bossImg.naturalWidth) g.drawImage(bossImg, x - TS * .9, y - TS * 1.1 + Math.sin(tt * 2) * 3, TS * 1.8, TS * 1.8); else sp(o.x + .5, o.y + .5, '👹', TS * 1.4); return; }
          g.fillStyle = '#000'; g.font = `${TS * (o.big || 1)}px serif`; g.fillText(o.e, x, y + Math.sin(tt * 3 + o.x) * 2);
          if (near) { g.font = `bold ${TS * .4}px sans-serif`; g.fillStyle = '#fff'; g.strokeStyle = '#000a'; g.lineWidth = 4; g.strokeText('❗', x + TS * .35, y - TS * .45); g.fillText('❗', x + TS * .35, y - TS * .45); }
        });
        g.fillStyle = '#000'; if (fl.fox && trail.length) { const f = trail[Math.max(0, trail.length - 14)]; g.save(); g.translate(f[0] * TS - cx, f[1] * TS - cy); g.font = `${TS * .85}px serif`; g.fillText('🦊', 0, Math.sin(tt * 9) * 2); g.restore(); }
        const hxp = hx * TS - cx, hyp = hy * TS - cy + (tstep > 0 ? Math.abs(Math.sin(tt * 12)) * -4 : 0);
        g.fillStyle = '#0003'; g.beginPath(); g.ellipse(hxp, hy * TS - cy + TS * .32, TS * .45, TS * .13, 0, 0, 7); g.fill();
        g.save(); g.translate(hxp, hyp); g.scale(face, 1);
        if (heroImg && heroImg.complete && heroImg.naturalWidth) g.drawImage(heroImg, -TS * .95, -TS * 1.5, TS * 1.9, TS * 1.9); else { g.fillStyle = '#000'; g.font = `${TS}px serif`; g.fillText('🧑', 0, 0); }
        g.restore();
        if (hurtCd > 0.55) { g.fillStyle = '#ff3b3b33'; g.fillRect(0, 0, cv.width, cv.height); }
      };
      setGoal(); closeP(); mode = 'talk';
      S.cleanup = (() => { const stop = K.Loop(S, dt => {
        tt += dt; hurtCd = Math.max(0, hurtCd - dt);
        if (mode === 'walk') {
          const [dx, dy] = dirv(), moving = dx || dy;
          const tc = tile(Math.floor(hx), Math.floor(hy)), spd = 3.4 * (tc === 'm' ? .4 : tc === ',' || tc === '=' ? 1.15 : 1);
          tstep = moving ? 1 : 0;
          if (moving) {
            if (dx) face = dx > 0 ? 1 : -1;
            const nx = hx + dx * spd * dt, ny = hy + dy * spd * dt;
            if (free(nx, hy)) hx = nx; if (free(hx, ny)) hy = ny;
            trail.push([hx, hy]); if (trail.length > 60) trail.shift();
          }
          const key = Math.floor(hx) + ',' + Math.floor(hy);
          if (key !== lastKey) { lastKey = key; if (tile(Math.floor(hx), Math.floor(hy)) === 'x' && hurtCd <= 0) { hurtCd = 1; hearts--; spikeHits++; S.hud(); S.pop($r('.sbwrap'), '🔺 被尖刺刺到了！−1', '#ff6b6b', '40%', '50%'); if (hearts <= 0) return ending(false); } }
          for (const o of objs) if (!o.done && o.id !== 'elder' && Math.abs(hx - o.x - .5) < 1.05 && Math.abs(hy - o.y - .5) < 1.05) { touch(o); break; }
        }
        draw();
      }); draw(); return () => { stop(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); }; })();
      window.__SB = { tp: (x, y) => { hx = x; hy = y; }, pos: () => [hx, hy, mode, hearts] };   // 自動測試用
      // 開場：村長說明
      openP(); who('👴');
      page().innerHTML = `<p>${esc(NODES.start.text)}</p><button class="btn blue" id="go">🚶 出發！</button>`;
      const go0 = () => { finishObj('elder'); closeP(); mode = 'walk'; };
      $r('#go').onclick = go0; KEY.pad = e => { if (e.key === 'Enter' || e.key === ' ') go0(); };
    }
  });

  /* =========================================================
   * Q 探索撿書頁 v2（2D 冒險地圖）：勇者在大森林裡自由走動，樹、湖會擋路，爛泥巴拖慢，花叢與石板路走起來順；
   * 走到散落的書頁旁邊就答一題，答對才收進背包。執念魔會在地圖上追你（牠也會被樹和湖擋住），被抓到扣血還搶走一頁。
   * ========================================================= */
  put({
    id: 'Q', code: 'Q', name: '探索撿書頁', emoji: '📜', src: '問道劍塚（12-15 改成 2D 自由走動地圖）',
    desc: '在大森林裡自己走路找書頁！樹和湖會擋路，爛泥巴會拖慢腳步，走到書頁旁邊就答一題，答對才能收進背包。小心！執念魔會繞過樹木追著你跑，被抓到會扣血、還會搶走一頁書頁。',
    fits: ['探索型', '自己決定路線', '有冒險感'],
    start(S, root) {
      const C = CFG.explore, MW = C.mapW || 20, MH = C.mapH || 16, TS = 48, VW = 9, VH = 11;
      let got = 0, q = null, asking = null, inv = 0, mode = 'walk';
      // ---- 隨機地形：外圍是樹，裡面有樹叢、湖、爛泥巴、花、石板路；保證每個空地都走得到 ----
      let G;
      for (let tries = 0; tries < 50; tries++) {
        G = Array.from({ length: MH }, (_, y) => Array.from({ length: MW }, (_, x) => (x === 0 || y === 0 || x === MW - 1 || y === MH - 1) ? 'T' : '.'));
        const blob = (ch, n, rmin, rmax) => { for (let i = 0; i < n; i++) { const cx = R(2, MW - 3), cy = R(2, MH - 3), r = R(rmin, rmax); for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) if (x > 0 && y > 0 && x < MW - 1 && y < MH - 1 && Math.hypot(x - cx, y - cy) <= r + Math.random() * .6) G[y][x] = ch; } };
        blob('~', 3, 1, 2); blob('T', 7, 1, 2); blob('m', 4, 1, 2); blob('f', 5, 1, 1);
        for (let x = 1; x < MW - 1; x++) if (G[2][x] !== '~') G[2][x] = ',';     // 一條石板路（起點出發）
        for (let y = 1; y < 6; y++) for (let x = 1; x < 6; x++) if (G[y][x] === '~' || G[y][x] === 'T') G[y][x] = '.';   // 起點附近淨空
        for (let i = 0; i < 18; i++) { const x = R(1, MW - 2), y = R(1, MH - 2); if (G[y][x] === '.') G[y][x] = 'T'; }   // 零星小樹
        // 連通性
        const seen = new Set(['1,1']), st = [[1, 1]];
        while (st.length) { const [x, y] = st.pop(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const nx = x + a, ny = y + b; if (nx > 0 && ny > 0 && nx < MW - 1 && ny < MH - 1 && !'T~'.includes(G[ny][nx]) && !seen.has(nx + ',' + ny)) { seen.add(nx + ',' + ny); st.push([nx, ny]); } }); }
        for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) if (!'T~'.includes(G[y][x]) && !seen.has(x + ',' + y)) G[y][x] = 'T';
        if (seen.size > MW * MH * .55) break;
      }
      const tile = (x, y) => (x < 0 || y < 0 || x >= MW || y >= MH) ? 'T' : G[y][x];
      const solid = (x, y) => 'T~'.includes(tile(x, y));
      const spots = []; for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) if (!solid(x, y) && Math.hypot(x - 1, y - 1) > 5) spots.push([x, y]);
      const takeSpot = far => { for (let t = 0; t < 200; t++) { const [x, y] = spots[R(0, spots.length - 1)]; if (pages.some(p => p.x === x && p.y === y) || mons.some(m => Math.hypot(m.x - x - .5, m.y - y - .5) < 2)) continue; if (far && Math.hypot(x + .5 - hx, y + .5 - hy) < far) continue; return [x, y]; } return spots[0]; };
      let hx = 1.5, hy = 1.5, face = 1, tt = 0, hurtCd = 0, tstep = 0;
      const pages = [], mons = [];
      for (let i = 0; i < C.pages; i++) { const [x, y] = takeSpot(0); pages.push({ x, y }); }
      for (let i = 0; i < C.monsters; i++) { const [x, y] = takeSpot(10); mons.push({ x: x + .5, y: y + .5, path: null, rep: 0 }); }
      S.hudExtra = () => `<span class="pill">📜 書頁 ${got} / ${C.pages}</span>`;
      root.innerHTML = `<div class="sbwrap"><canvas id="qc" width="${VW * TS}" height="${VH * TS}"></canvas><div class="sbgoal" id="goal">🧭 找出所有 📜 書頁！小心 👻 執念魔</div></div>
        <div class="ctrl sbpad" id="qpad"><button data-d="L">◀</button><button data-d="U">▲</button><button data-d="D">▼</button><button data-d="R">▶</button></div>
        <div class="qbox" id="ask" style="display:none">${K.timeBar(S)}<div class="qtext" id="qt"></div><div id="hint"></div><div class="ansdisp" id="ad"></div><div id="padh"></div></div>`;
      const $r = s => root.querySelector(s), cv = $r('#qc'), g = cv.getContext('2d');
      setTimeout(() => { const e = $r('#goal'); if (e) e.style.display = 'none'; }, 5000);
      const img = src => { const i = new Image(); i.src = src; return i; };
      let heroImg = Save.get('avatarImg', null) ? img(Save.get('avatarImg', null)) : null; const onAv = () => { if (S.ended) return window.removeEventListener('avatar-changed', onAv); const u = Save.get('avatarImg', null); if (u) heroImg = img(u); }; window.addEventListener('avatar-changed', onAv);
      // ---- 預先畫好整張地形 ----
      const bg = document.createElement('canvas'); bg.width = MW * TS; bg.height = MH * TS; const bx = bg.getContext('2d');
      const deco = (x, y, ch, sz) => { bx.font = `${sz}px serif`; bx.textAlign = 'center'; bx.textBaseline = 'middle'; bx.fillStyle = '#000'; bx.fillText(ch, x * TS + TS / 2, y * TS + TS / 2); };
      for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
        const t = G[y][x], px = x * TS, py = y * TS, ck = (x + y) % 2;
        if (t === '~') { bx.fillStyle = ck ? '#3f8fc0' : '#4a9bcb'; bx.fillRect(px, py, TS, TS); bx.strokeStyle = '#ffffff66'; bx.beginPath(); bx.moveTo(px + 8, py + 20); bx.quadraticCurveTo(px + 20, py + 12, px + 32, py + 20); bx.stroke(); continue; }
        bx.fillStyle = t === ',' ? (ck ? '#d9c08a' : '#d2b87f') : t === 'm' ? '#7a6a45' : t === 'T' ? '#5fae52' : (ck ? '#7cc36a' : '#72ba60'); bx.fillRect(px, py, TS, TS);
        if (t === 'T') deco(x, y, Math.random() < .25 ? '🌳' : '🌲', TS * .98);
        else if (t === 'm') { bx.fillStyle = '#5e5033'; bx.beginPath(); bx.ellipse(px + 24, py + 28, 15, 8, 0, 0, 7); bx.fill(); }
        else if (t === 'f') deco(x, y, '🌼', TS * .6);
        else if (t === '.' && Math.random() < .06) deco(x, y, Math.random() < .5 ? '🍄' : '🌿', TS * .5);
      }
      // ---- 操作 ----
      const keys = new Set(); let pdir = null;
      const KMAP = { ArrowLeft: 'L', a: 'L', A: 'L', ArrowRight: 'R', d: 'R', D: 'R', ArrowUp: 'U', w: 'U', W: 'U', ArrowDown: 'D', s: 'D', S: 'D' };
      const kd = e => { const k = KMAP[e.key]; if (k && mode === 'walk') { e.preventDefault(); keys.add(k); } };
      const ku = e => { const k = KMAP[e.key]; if (k) keys.delete(k); };
      document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
      root.querySelectorAll('#qpad button').forEach(b => K.hold(b, on => { const k = b.dataset.d; if (on && mode === 'walk') keys.add(k); else keys.delete(k); }));
      const camX = () => Math.max(0, Math.min(MW * TS - VW * TS, hx * TS - VW * TS / 2)), camY = () => Math.max(0, Math.min(MH * TS - VH * TS, hy * TS - VH * TS / 2));
      const ptr = e => { const r = cv.getBoundingClientRect(), sx = (e.clientX - r.left) / r.width * VW * TS, sy = (e.clientY - r.top) / r.height * VH * TS; const dx = sx - (hx * TS - camX()), dy = sy - (hy * TS - camY()); pdir = Math.hypot(dx, dy) > 14 ? { x: dx, y: dy } : null; };
      cv.addEventListener('pointerdown', e => { if (mode !== 'walk') return; e.preventDefault(); cv.setPointerCapture && cv.setPointerCapture(e.pointerId); ptr(e); });
      cv.addEventListener('pointermove', e => { if (pdir) ptr(e); });
      const pend = () => { pdir = null; }; cv.addEventListener('pointerup', pend); cv.addEventListener('pointercancel', pend);
      const walkable = (x, y) => { const r = .28; return ![[x - r, y - r], [x + r, y - r], [x - r, y + r], [x + r, y + r]].some(([a, b]) => solid(Math.floor(a), Math.floor(b))); };
      const dirv = () => { let dx = 0, dy = 0; if (keys.has('L')) dx--; if (keys.has('R')) dx++; if (keys.has('U')) dy--; if (keys.has('D')) dy++; if (!dx && !dy && pdir) { dx = pdir.x; dy = pdir.y; } const l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
      // ---- 執念魔：沿格子找最短路追玩家（被樹和湖擋住會繞路），偶爾亂晃 ----
      function chase(m) {
        const sx = Math.floor(m.x), sy = Math.floor(m.y), tx = Math.floor(hx), ty = Math.floor(hy), prev = new Map([[sx + ',' + sy, null]]), qu = [[sx, sy]];
        while (qu.length) { const [x, y] = qu.shift(); if (x === tx && y === ty) break; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + a, ny = y + b, k = nx + ',' + ny; if (!solid(nx, ny) && !prev.has(k)) { prev.set(k, x + ',' + y); qu.push([nx, ny]); } } }
        let k = tx + ',' + ty; if (!prev.has(k)) return null; let nxt = k; while (prev.get(k) && prev.get(k) !== sx + ',' + sy) { k = prev.get(k); nxt = k; } if (prev.get(nxt) === null) return null;
        const [a, b] = nxt.split(',').map(Number); return [a + .5, b + .5];
      }
      const monSpd = () => (S.mode === 'teach' ? (C.monSpdTeach || 1.0) : (C.monSpd || 1.7)) / S.m.timeMul;
      function caught(m) {
        const d = S.hurt(); inv = C.inv; let lost = '';
        if (got > 0) { got--; const [x, y] = takeSpot(0); pages.push({ x, y }); lost = '，被搶走一頁書頁！'; }
        S.hud(); S.pop($r('.sbwrap'), `👻 抓到你了 −${d}${lost}`, '#c0504d', '20%', '40%');
        const [x, y] = takeSpot(12); m.x = x + .5; m.y = y + .5; m.path = null;
        if (S.hp <= 0) S.finish(false);
      }
      // ---- 書頁作答（數字鍵盤） ----
      let val = '';
      const disp = () => { $r('#ad').textContent = val.replace(/-/g, '−') || ' '; };
      const padKeys = '1234567890'.split('').concat(S.ch.id === 'neg' || S.ch.neg ? ['-'] : [], S.st.remRate ? ['…'] : []);
      $r('#padh').innerHTML = '<div class="pad">' + padKeys.map(k => `<button data-k="${k}">${k === '-' ? '−' : k === '…' ? '餘' : k}</button>`).join('') + '<button data-k="del">⌫</button><button class="go" data-k="ok">確定 ✔</button></div>';
      const press = k => {
        if (!asking || S.locked || S.paused) return;
        if (k === 'ok') { if (val && val !== '-') answer(val.replace(/-/g, '−')); return; }
        if (k === 'del') val = val.slice(0, -1); else if (k === '-') { if (!val) val = '-'; } else if (k === '…') { if (val && !val.includes('…')) val += '…'; } else if (val.length < 9) val += k;
        disp();
      };
      root.querySelectorAll('#padh button').forEach(b => b.onclick = () => press(b.dataset.k));
      const askKeys = e => { if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('del'); else if (e.key === 'Enter') press('ok'); else if (e.key === '-') press('-'); else if (e.key === '.' || e.key === 'r') press('…'); };
      function ask(pi) {
        asking = { pi }; mode = 'ask'; keys.clear(); pdir = null; q = S.gen(); val = ''; disp();
        $r('#ask').style.display = ''; $r('#qpad').style.display = 'none';
        $r('#qt').textContent = '📜 ' + window.CART_KIT.ask(q); $r('#hint').innerHTML = K.hint(S, q);
        KEY.pad = askKeys; S.startQ(() => answer(null), '#tbar');
        $r('#ask').scrollIntoView({ block: 'nearest' });
      }
      function close() { asking = null; mode = 'walk'; $r('#ask').style.display = 'none'; $r('#qpad').style.display = ''; KEY.pad = null; }
      function answer(v) {
        if (!asking || S.locked || S.ended || S.paused) return;
        const secs = S.secs(); S.stopQ(); const ok = v != null && S.same(v, q.ans); S.record(q, ok, v, secs);
        if (ok) {
          pages.splice(asking.pi, 1); got++; S.hud(); close();
          if (got >= C.pages) return S.finish(S.hp > 0);
          S.afterAnswer(true, () => {});
        } else {
          const [x, y] = takeSpot(0); pages[asking.pi] = { x, y };           // 答錯：書頁被風吹到別的地方
          S.hud(); S.explain(q, v, () => { close(); S.afterAnswer(false, () => {}); }, v == null ? '⏰ 時間到，書頁被風吹走了' : '🍃 書頁被風吹到別的地方了');
          hx += 0; mode = 'ask';
        }
      }
      // ---- 畫面 ----
      const draw = () => {
        const cx = Math.round(camX()), cy = Math.round(camY());
        g.clearRect(0, 0, cv.width, cv.height); g.drawImage(bg, cx, cy, VW * TS, VH * TS, 0, 0, VW * TS, VH * TS);
        g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000';
        pages.forEach(p => { const x = (p.x + .5) * TS - cx, y = (p.y + .5) * TS - cy; if (x < -TS || x > cv.width + TS || y < -TS || y > cv.height + TS) return; g.fillStyle = '#ffde5977'; g.beginPath(); g.arc(x, y + 4, TS * .5 + Math.sin(tt * 4 + p.x) * 3, 0, 7); g.fill(); g.fillStyle = '#000'; g.font = `${TS * .85}px serif`; g.fillText('📜', x, y + Math.sin(tt * 3 + p.y) * 3); });
        let danger = false;
        mons.forEach(m => { const x = m.x * TS - cx, y = m.y * TS - cy; if (Math.hypot(m.x - hx, m.y - hy) < 3.5) danger = true; if (x < -TS || x > cv.width + TS || y < -TS || y > cv.height + TS) return; g.fillStyle = '#000'; g.font = `${TS * .95}px serif`; g.globalAlpha = .85; g.fillText('👻', x, y + Math.sin(tt * 3 + m.x) * 4); g.globalAlpha = 1; });
        const hxp = hx * TS - cx, hyp = hy * TS - cy + (tstep ? Math.abs(Math.sin(tt * 12)) * -4 : 0);
        g.fillStyle = '#0003'; g.beginPath(); g.ellipse(hxp, hy * TS - cy + TS * .32, TS * .3, TS * .1, 0, 0, 7); g.fill();
        g.save(); g.translate(hxp, hyp); g.scale(face, 1); if (inv > 0 && Math.floor(tt * 10) % 2) g.globalAlpha = .45;
        if (heroImg && heroImg.complete && heroImg.naturalWidth) g.drawImage(heroImg, -TS * .95, -TS * 1.5, TS * 1.9, TS * 1.9); else { g.fillStyle = '#000'; g.font = `${TS}px serif`; g.fillText(inv > 0 ? '😵' : '🧑‍🎓', 0, 0); }
        g.restore(); g.globalAlpha = 1;
        if (danger) { const gr = g.createRadialGradient(cv.width / 2, cv.height / 2, cv.height * .25, cv.width / 2, cv.height / 2, cv.height * .65); gr.addColorStop(0, '#ff000000'); gr.addColorStop(1, '#ff000044'); g.fillStyle = gr; g.fillRect(0, 0, cv.width, cv.height); }
      };
      window.__Q = { tp: (x, y) => { hx = x; hy = y; }, pos: () => [hx, hy, mode, got], pages, mons };   // 自動測試用
      S.cleanup = (() => { const stop = K.Loop(S, dt => {
        tt += dt; inv = Math.max(0, inv - dt);
        if (mode === 'walk') {
          const [dx, dy] = dirv(), moving = dx || dy, tc = tile(Math.floor(hx), Math.floor(hy)), spd = 3.4 * (tc === 'm' ? .42 : tc === ',' ? 1.2 : tc === 'f' ? .9 : 1);
          tstep = moving ? 1 : 0;
          if (moving) { if (dx) face = dx > 0 ? 1 : -1; const nx = hx + dx * spd * dt, ny = hy + dy * spd * dt; if (walkable(nx, hy)) hx = nx; if (walkable(hx, ny)) hy = ny; }
          const pi = pages.findIndex(p => Math.abs(hx - p.x - .5) < .75 && Math.abs(hy - p.y - .5) < .75);
          if (pi >= 0) { ask(pi); draw(); return; }
          mons.forEach(m => {
            m.rep -= dt; if (m.rep <= 0 || !m.path) { m.rep = .35; m.path = Math.random() < (C.wander || .2) ? [m.x + R(-1, 1), m.y + R(-1, 1)] : chase(m); }
            if (m.path) { const ddx = m.path[0] - m.x, ddy = m.path[1] - m.y, d = Math.hypot(ddx, ddy); if (d > .02) { const st = Math.min(d, monSpd() * dt), nx = m.x + ddx / d * st, ny = m.y + ddy / d * st; if (!solid(Math.floor(nx), Math.floor(ny))) { m.x = nx; m.y = ny; } else m.path = null; } }
            if (inv <= 0 && Math.hypot(m.x - hx, m.y - hy) < .65) caught(m);
          });
          if (S.ended) return;
        }
        draw();
      }); draw(); return () => { stop(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); }; })();
    }
  });
})();
