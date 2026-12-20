(function () {
  var MY = '__VER__', shown = false;
  function bar() {
    if (shown) return; shown = true;
    var d = document.createElement('div');
    d.setAttribute('dir', 'rtl');
    d.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;display:flex;align-items:center;justify-content:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;background:#3b4a9e;color:#fff;font:600 15px -apple-system,BlinkMacSystemFont,sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.4)';
    var t = document.createElement('span'); t.textContent = '🔄 كاين تحديث جديد';
    var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Refresh';
    b.style.cssText = 'border:0;border-radius:8px;padding:6px 14px;font:700 14px -apple-system,sans-serif;background:#fff;color:#1d2a6b';
    b.onclick = function () { location.reload(); };
    var x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'close');
    x.style.cssText = 'border:0;background:transparent;color:#fff;font:400 22px/1 sans-serif;padding:0 4px';
    x.onclick = function () { d.remove(); };
    d.appendChild(t); d.appendChild(b); d.appendChild(x); document.body.appendChild(d);
  }
  function check() {
    if (shown || !window.fetch || location.protocol === 'file:') return;
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.v && j.v !== MY) bar(); }).catch(function () {});
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  window.addEventListener('pageshow', check);
  setInterval(check, 300000);
  setTimeout(check, 4000);
})();
