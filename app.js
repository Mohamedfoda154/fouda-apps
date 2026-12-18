(function () {
  var ICONS = {
    chat: '<path d="M4 5.5h16v10H9l-5 4v-14z"/><path d="M12 7.2l2.6 2.4-2.6 2.4-2.6-2.4 2.6-2.4z" stroke-width="1.2"/>',
    browser: '<rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="M3 9h18"/><circle cx="6.4" cy="6.8" r=".7" fill="currentColor" stroke="none"/><circle cx="8.8" cy="6.8" r=".7" fill="currentColor" stroke="none"/><path d="M7 13.5h10M7 16.5h6"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.2 8.8l-2 5.2-5.2 2 2-5.2 5.2-2z"/>',
    calendar: '<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/><circle cx="8" cy="14" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="14" r=".9" fill="currentColor" stroke="none"/><circle cx="16" cy="14" r=".9" fill="currentColor" stroke="none"/>',
    ai: '<path d="M12 3.5l1.6 4.2 4.2 1.6-4.2 1.6L12 15.1l-1.6-4.2L6.2 9.3l4.2-1.6L12 3.5z"/><path d="M17.8 15.2l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z" stroke-width="1.1"/>',
    music: '<circle cx="7.5" cy="17.5" r="2.8"/><circle cx="18" cy="15.5" r="2.5"/><path d="M10.3 17.5V6.2l10.2-2v11.3"/><path d="M10.3 9.6l10.2-2" stroke-width="1.1"/>',
    settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3.2v2.2M12 18.6v2.2M4.8 12H2.6M21.4 12h-2.2M6.9 6.9L5.3 5.3M18.7 18.7l-1.6-1.6M17.1 6.9l1.6-1.6M5.3 18.7l1.6-1.6"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.2 7.5h7.6"/><circle cx="9" cy="12.2" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="12.2" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="12.2" r=".9" fill="currentColor" stroke="none"/><circle cx="9" cy="16.4" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="16.4" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="16.4" r=".9" fill="currentColor" stroke="none"/>'
  };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function iconHTML(a) {
    if (a.img) return '<img class="ico" src="' + esc(a.img) + '" alt="">';
    var p = ICONS[a.icon] || ICONS.calendar;
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + p + '</svg>';
  }
  function ready(a) { return !!(a.ready && a.file); }
  function soon(a) { return !!a.soon; }
  function dlHref(a) { return ready(a) ? encodeURIComponent(a.file) : 'app.html?id=' + encodeURIComponent(a.id); }
  function cardHTML(a) {
    var btn = soon(a)
      ? '<span class="dl soon">قريبًا</span>'
      : '<span class="dl' + (ready(a) ? '' : ' off') + '">' + (ready(a) ? 'تحميل التطبيق' : 'صفحة التطبيق') + '</span>';
    var inner = '<div class="card-head"><span class="ico-wrap">' + iconHTML(a) + '</span><div><h3>' + esc(a.name) + '</h3><span class="tag">' + esc(a.tag) + '</span></div></div>' +
      '<p>' + esc(a.short) + '</p>' + btn;
    return soon(a) ? '<div class="card">' + inner + '</div>' : '<a class="card" href="' + dlHref(a) + '"' + (ready(a) ? ' download' : '') + '>' + inner + '</a>';
  }
  function fail(el, e) {
    el.innerHTML = '<div class="warn">مقدرتش أقرا ملف <b>apps.json</b>. لو بتفتح الموقع من جهازك مباشرة، ارفعه على الاستضافة أو شغّله من سيرفر محلي، وبعدها هيفتح عادي. (' + esc(e && e.message ? e.message : e) + ')</div>';
  }
  function getData() {
    return fetch('apps.json', { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }
  function boot() {
    var grid = document.getElementById('appsGrid');
    var detail = document.getElementById('appContent');
    getData().then(function (data) {
      var site = data.site || {}, apps = data.apps || [];
      if (document.getElementById('footerText')) document.getElementById('footerText').textContent = site.footer || '';
      if (grid) {
        document.title = (site.title || '') + ' — ' + (site.subtitle || '');
        var ht = document.getElementById('heroTitle');
        if (ht) ht.innerHTML = esc(site.title || '') + '<br>' + esc(site.subtitle || '');
        if (document.getElementById('tagline')) document.getElementById('tagline').textContent = site.tagline || '';
        if (document.getElementById('aboutText')) document.getElementById('aboutText').textContent = site.about || '';
        var contact = document.getElementById('contact');
        contact.textContent = site.contact || '';
        contact.hidden = !site.contact && !site.support;
        var support = site.support;
        if (support && /^01[0-9]{9}$/.test(support.number)) {
          var display = document.getElementById('supportNumber');
          display.textContent = support.number;
          document.getElementById('supportWhatsApp').href = 'https://wa.me/20' + support.number.slice(1);
          var contactNum = document.createElement('bdi');
          contactNum.dir = 'ltr';
          contactNum.textContent = support.number;
          contact.append(' ', contactNum);
          document.getElementById('supportTitle').textContent = support.title;
          document.getElementById('supportBody').textContent = support.body;
          document.getElementById('supportNote').textContent = support.note;
          var copy = document.getElementById('copyWallet');
          var status = document.getElementById('walletStatus');
          copy.textContent = support.copy;
          copy.addEventListener('click', async function () {
            status.textContent = '';
            try {
              await navigator.clipboard.writeText(support.number);
              status.textContent = 'اتنسخ الرقم.';
            } catch (_) {
              var selection = window.getSelection();
              var range = document.createRange();
              range.selectNodeContents(display);
              selection.removeAllRanges();
              selection.addRange(range);
              status.textContent = document.execCommand('copy') ? 'اتنسخ الرقم.' : 'الرقم متحدد. انسخه من قائمة الموبايل.';
            }
          });
          document.getElementById('support').hidden = false;
          document.getElementById('supportNav').hidden = false;
        }
        grid.innerHTML = apps.map(cardHTML).join('');
        if (location.hash === '#support' && !document.getElementById('support').hidden) document.getElementById('support').scrollIntoView();
        return;
      }
      if (detail) {
        var id = new URLSearchParams(location.search).get('id');
        var a = null;
        for (var i = 0; i < apps.length; i++) if (apps[i].id === id) a = apps[i];
        if (!a && apps.length) a = apps[0];
        if (!a) { fail(detail, 'مفيش تطبيقات في الملف'); return; }
        document.title = a.name + ' — ' + (site.title || '');
        var feats = (a.features || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
        detail.innerHTML =
          '<section class="apphero"><span class="ico-wrap">' + iconHTML(a) + '</span><h1>' + esc(a.name) + '</h1><span class="tag">' + esc(a.tag) + '</span></section>' +
          '<p>' + esc(a.long || a.short) + '</p>' +
          (feats ? '<ul class="feats">' + feats + '</ul>' : '') +
          (soon(a)
            ? '<span class="dl big soon">قريبًا</span><span class="dl-note">التطبيق لسه في الشغل، مش جاهز للنزول</span>'
            : ready(a)
              ? '<a class="dl big" download href="' + encodeURIComponent(a.file) + '">تحميل التطبيق (APK)</a>'
              : '<span class="dl big off">التحميل لسه مش متاح</span><span class="dl-note">ملف الـAPK لسه بيتحط هنا قبل النشر</span>') +
          '<p style="font-size:12.5px;color:#8FA79A;margin-top:18px">أندرويد فقط · التثبيت من خارج المتجر يحتاج السماح بالتثبيت من مصدر غير معروف.</p>';
      }
    }).catch(function (e) {
      var target = grid || detail;
      if (target) fail(target, e);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
