/* feedback-fab.js —— 每款遊戲共用的「💬 給作者建議」小按鈕（不用改學生的遊戲程式）
 * 作用：玩的人隨時可以留下建議 → 送到老師的試算表「作品回饋」（老師在成績後台「💬 學生回饋」看全部；
 *       遊戲作者用老師給的專屬連結 my-feedback.html 看自己遊戲的回饋，看不到是誰寫的）。
 * 前提：頁面已載入 sync-client.js 並有 GAME_KEY（接好教師後台的遊戲都有）；沒有就不出現。
 * 用法：在遊戲頁面最後面加  <script src="../../feedback-fab.js"></script>
 * 已經有自己意見回饋表的遊戲，頁面上設  window.NO_FEEDBACK_FAB = true  就不會再出現。 */
(function () {
  if (window.__fbFab || window.parent !== window || window.NO_FEEDBACK_FAB) return; window.__fbFab = true;
  function key() { try { return typeof GAME_KEY !== 'undefined' ? GAME_KEY : ''; } catch (e) { return ''; } }
  function send(o) { try { return typeof keyagentSendFeedback === 'function' ? keyagentSendFeedback(key(), o) : Promise.resolve({ success: false }); } catch (e) { return Promise.resolve({ success: false }); } }
  var CATS = ['遊戲有問題', '題目有問題', '我的建議', '其他'], cat = 2, stars = 0, last = 0, busy = false, root = null;
  function css(el, s) { el.style.cssText = s; return el; }
  function mk(tag, s, txt) { var e = document.createElement(tag); if (s) e.style.cssText = s; if (txt != null) e.textContent = txt; return e; }

  function open() {
    if (root) { root.style.display = 'flex'; return; }
    root = mk('div', 'position:fixed;inset:0;z-index:2147483640;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:14px;font:15px/1.6 system-ui,-apple-system,"Noto Sans TC","Microsoft JhengHei",sans-serif');
    var box = mk('div', 'width:min(440px,100%);max-height:92vh;overflow:auto;background:#fff;color:#222;border-radius:14px;padding:16px;box-shadow:0 10px 40px rgba(0,0,0,.4);touch-action:auto;user-select:auto;-webkit-user-select:auto');
    box.appendChild(mk('div', 'font-weight:700;font-size:18px;margin-bottom:4px', '💬 給作者的建議'));
    box.appendChild(mk('div', 'color:#666;font-size:13px;margin-bottom:10px', '作者會看到你寫的內容，但看不到你是誰。'));
    var cw = mk('div', 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px');
    function drawCats() { cw.textContent = ''; CATS.forEach(function (c, i) { var b = mk('button', 'border:1.5px solid ' + (i === cat ? '#3b6fd4' : '#ccc') + ';background:' + (i === cat ? '#e6eeff' : '#fff') + ';color:#222;border-radius:99px;padding:5px 12px;font:inherit;font-size:14px;cursor:pointer', c); b.type = 'button'; b.onclick = function () { cat = i; drawCats(); }; cw.appendChild(b); }); }
    drawCats(); box.appendChild(cw);
    var sw = mk('div', 'margin-bottom:8px;font-size:26px;letter-spacing:4px;cursor:pointer;color:#e0a000');
    function drawStars() { sw.textContent = ''; for (var i = 1; i <= 5; i++) { (function (n) { var s = mk('span', '', n <= stars ? '★' : '☆'); s.onclick = function () { stars = stars === n ? 0 : n; drawStars(); }; sw.appendChild(s); })(i); } sw.appendChild(mk('span', 'font-size:12px;color:#888;letter-spacing:0;margin-left:8px', stars ? '' : '（選填：給幾顆星？）')); }
    drawStars(); box.appendChild(sw);
    var ta = mk('textarea', 'width:100%;min-height:110px;font:inherit;font-size:16px;border:1.5px solid #ccc;border-radius:10px;padding:10px;color:#222;background:#fff;box-sizing:border-box;resize:vertical'); ta.maxLength = 500; ta.placeholder = '哪裡好玩？哪裡看不懂？哪一題怪怪的？寫下來吧（至少 2 個字）'; box.appendChild(ta);
    var cnt = mk('div', 'text-align:right;color:#888;font-size:12px', '0 / 500'); ta.oninput = function () { cnt.textContent = ta.value.length + ' / 500'; }; box.appendChild(cnt);
    var msg = mk('div', 'min-height:1.6em;font-size:14px;margin:4px 0'); box.appendChild(msg);
    var row = mk('div', 'display:flex;gap:8px');
    var cancel = mk('button', 'flex:1;border:1.5px solid #ccc;background:#fff;color:#222;border-radius:10px;padding:11px;font:inherit;cursor:pointer', '關閉'); cancel.type = 'button'; cancel.onclick = function () { root.style.display = 'none'; };
    var ok = mk('button', 'flex:2;border:0;background:#3b6fd4;color:#fff;border-radius:10px;padding:11px;font:inherit;font-weight:700;cursor:pointer', '送出'); ok.type = 'button';
    ok.onclick = function () {
      var t = ta.value.trim(); msg.style.color = '#c33';
      if (t.length < 2) { msg.textContent = '請多寫一點（至少 2 個字）'; return; }
      if (busy) return;
      if (Date.now() - last < 15000) { msg.textContent = '送太快了，請等幾秒再送'; return; }
      busy = true; ok.disabled = true; msg.style.color = '#666'; msg.textContent = '送出中…';
      send({ stars: stars, fun: CATS[cat], reason: t }).then(function (r) {
        busy = false; ok.disabled = false;
        if (r && r.success) { last = Date.now(); ta.value = ''; cnt.textContent = '0 / 500'; stars = 0; drawStars(); msg.style.color = '#1a8a4a'; msg.textContent = '✅ 已送出，謝謝你的建議！'; }
        else { msg.style.color = '#c33'; msg.textContent = '送出失敗，請稍後再試（建議先留著，等一下再按一次）'; }
      });
    };
    row.appendChild(cancel); row.appendChild(ok); box.appendChild(row);
    root.appendChild(box); root.addEventListener('click', function (e) { if (e.target === root) root.style.display = 'none'; });
    ['keydown', 'keyup', 'keypress'].forEach(function (n) { root.addEventListener(n, function (e) { e.stopPropagation(); }); });   // 打字時不要觸發遊戲的快捷鍵
    document.body.appendChild(root);
  }

  function build() {
    if (!key()) return;                                  // 沒有接後台的頁面不顯示
    var b = mk('button', 'position:fixed;left:max(4px,env(safe-area-inset-left));top:50%;transform:translateY(-50%);z-index:2147483000;width:38px;height:38px;padding:0;font-size:18px;line-height:1;border-radius:50%;border:1px solid rgba(255,255,255,.5);background:rgba(30,30,40,.55);color:#fff;cursor:pointer;opacity:.7', '💬');
    b.type = 'button'; b.setAttribute('aria-label', '給作者建議'); b.title = '給作者建議';
    b.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); b.addEventListener('click', function (e) { e.stopPropagation(); open(); });
    document.body.appendChild(b);
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
})();
