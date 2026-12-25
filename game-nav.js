// game-nav.js — 遊戲畫面左下角的「回選遊戲／回首頁」按鈕（電腦、手機都看得到）
(function () {
  if (window.parent !== window) return;
  var base = new URL('.', document.currentScript.src).href;
  var box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:2147483000;display:flex;gap:8px';
  [['⬅ 選遊戲', 'index.html#panelKeys'], ['🏠 回首頁', 'index.html']].forEach(function (item) {
    var b = document.createElement('button');
    b.type = 'button';
    b.tabIndex = -1;   // 打字時按空白鍵／Enter 不會誤按到
    b.textContent = item[0];
    b.style.cssText = 'font-size:14px;padding:8px 12px;border-radius:8px;border:1px solid rgba(255,255,255,.6);background:rgba(15,23,42,.85);color:#fff;cursor:pointer';
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function () {
      if (window.confirm('要離開遊戲嗎？（還沒結束的這一局可能不會儲存）')) location.href = base + item[1];
    });
    box.appendChild(b);
  });
  document.body.appendChild(box);
})();
