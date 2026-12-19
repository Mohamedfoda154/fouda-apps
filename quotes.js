(function () {
  var KEY = 'fouda-quotes-seen-v1';
  function pool() { return window.FOUDA_QUOTES || []; }
  function seen() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(raw) ? raw.filter(function (n) { return typeof n === 'number'; }) : [];
    } catch (e) { return []; }
  }
  function save(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }
  function nextIndex() {
    var p = pool();
    if (!p.length) return -1;
    var s = seen();
    if (s.length >= p.length) { s = []; save(s); }
    var free = [];
    for (var i = 0; i < p.length; i++) if (s.indexOf(i) < 0) free.push(i);
    var idx = free[Math.floor(Math.random() * free.length)];
    s.push(idx);
    save(s);
    return idx;
  }
  function show() {
    var card = document.getElementById('quoteCard');
    var text = document.getElementById('quoteText');
    var author = document.getElementById('quoteAuthor');
    if (!card || !text || !author) return;
    var idx = nextIndex();
    if (idx < 0) return;
    var q = pool()[idx];
    text.textContent = '«' + q.t + '»';
    if (q.a) { author.textContent = '— ' + q.a; author.hidden = false; }
    else { author.textContent = ''; author.hidden = true; }
    card.hidden = false;
  }
  function init() {
    var card = document.getElementById('quoteCard');
    if (!card) return;
    var btn = document.getElementById('quoteNext');
    if (btn) btn.addEventListener('click', function (e) { e.preventDefault(); show(); });
    show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
