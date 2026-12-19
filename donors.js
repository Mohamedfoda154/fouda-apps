(function () {
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function init() {
    var list = window.FOUDA_DONORS || [];
    var card = document.getElementById('donorsCard');
    if (!card) return;
    if (!list.length) { card.hidden = true; return; }
    var names = list.filter(function (n) { return n && String(n).trim(); });
    if (!names.length) { card.hidden = true; return; }
    var ul = document.getElementById('donorsList');
    ul.innerHTML = names.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');
    card.hidden = false;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
