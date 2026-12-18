(function () {
  var ICONS = {
    chat: '<path d="M4 5.5h16v10H9l-5 4v-14z"/><path d="M12 7.2l2.6 2.4-2.6 2.4-2.6-2.4 2.6-2.4z" stroke-width="1.2"/>',
    browser: '<rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="M3 9h18"/><path d="M7 13.5h10M7 16.5h6"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.2 8.8l-2 5.2-5.2 2 2-5.2 5.2-2z"/>',
    calendar: '<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/>',
    ai: '<path d="M12 3.5l1.6 4.2 4.2 1.6-4.2 1.6L12 15.1l-1.6-4.2L6.2 9.3l4.2-1.6L12 3.5z"/>',
    music: '<circle cx="7.5" cy="17.5" r="2.8"/><circle cx="18" cy="15.5" r="2.5"/><path d="M10.3 17.5V6.2l10.2-2v11.3"/>',
    settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3.2v2.2M12 18.6v2.2M4.8 12H2.6M21.4 12h-2.2M6.9 6.9L5.3 5.3M18.7 18.7l-1.6-1.6M17.1 6.9l1.6-1.6M5.3 18.7l1.6-1.6"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.2 7.5h7.6"/><circle cx="9" cy="12.2" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="12.2" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="12.2" r=".9" fill="currentColor" stroke="none"/><circle cx="9" cy="16.4" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="16.4" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="16.4" r=".9" fill="currentColor" stroke="none"/>'
  };
  var ICONNAMES = { chat: 'شات', browser: 'متصفح', compass: 'بوصلة', calendar: 'تقويم', ai: 'ذكاء اصطناعي', music: 'موسيقى', settings: 'إعدادات', calc: 'حاسبة' };
  var state = null;
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function iconHTML(a) {
    if (a.img) return '<img class="ico" src="' + esc(a.img) + '" alt="">';
    var p = ICONS[a.icon] || ICONS.calendar;
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">' + p + '</svg>';
  }
  function ready(a) { return !!(a.ready && a.file); }
  function soon(a) { return !!a.soon; }

  function renderSite() {
    ['title', 'subtitle', 'tagline', 'about', 'contact', 'footer'].forEach(function (k) {
      var input = $('s_' + k);
      if (!input) return;
      input.value = state.site[k] || '';
      input.oninput = function () { state.site[k] = input.value; renderPreview(); };
    });
  }

  function renderSupport() {
    var support = state.site.support || (state.site.support = {});
    ['title','body','number','note','copy'].forEach(function (k) {
      var input = $('support_' + k);
      input.value = support[k] || '';
      input.oninput = function () {
        support[k] = input.value.trim();
        renderPreview();
      };
    });
  }
  function appRow(a, i) {
    var d = document.createElement('div');
    d.className = 'approw';
    d.innerHTML =
      '<div class="hd"><strong>' + esc(a.name || 'تطبيق جديد') + '</strong><div class="tools">' +
      '<button class="btn ghost sm" data-act="up" type="button">↑</button>' +
      '<button class="btn ghost sm" data-act="down" type="button">↓</button>' +
      '<button class="btn danger sm" data-act="del" type="button">حذف</button></div></div>' +
      '<div class="grid2">' +
      '<label class="row"><span>الاسم</span><input type="text" data-k="name" value="' + esc(a.name) + '"></label>' +
      '<label class="row"><span>الشريط الصغير (وسم)</span><input type="text" data-k="tag" value="' + esc(a.tag) + '"></label>' +
      '<label class="row"><span>الأيقونة</span><select data-k="icon">' +
      Object.keys(ICONNAMES).map(function (k) { return '<option value="' + k + '"' + (a.icon === k ? ' selected' : '') + '>' + ICONNAMES[k] + '</option>'; }).join('') +
      '</select></label>' +
      '<label class="row"><span>صورة الأيقونة (اختياري: img/chat.png)</span><input type="text" data-k="img" value="' + esc(a.img || '') + '"></label>' +
      '<label class="row"><span>اسم ملف الـAPK</span><input type="text" data-k="file" value="' + esc(a.file || '') + '"></label>' +
      '<label class="row"><span>حالة التطبيق</span><select data-k="status"><option value="pending"' + (!a.ready && !a.soon ? ' selected' : '') + '>لسه (الملف مش مرفوع)</option><option value="ready"' + (a.ready ? ' selected' : '') + '>مرفوع على الموقع</option><option value="soon"' + (a.soon ? ' selected' : '') + '>قريبًا (مش جاهز للنشر)</option></select></label>' +
      '</div>' +
      '<label class="row"><span>وصف قصير (بيظهر في الكارت)</span><textarea data-k="short">' + esc(a.short) + '</textarea></label>' +
      '<label class="row"><span>الوصف الكامل (صفحة التطبيق)</span><textarea data-k="long">' + esc(a.long) + '</textarea></label>' +
      '<label class="row"><span>المميزات — كل ميزة في سطر</span><textarea data-k="features">' + esc((a.features || []).join('\n')) + '</textarea></label>';
    d.querySelectorAll('[data-k]').forEach(function (input) {
      input.addEventListener('input', function () {
        var k = input.dataset.k, v = input.value;
        if (k === 'features') a.features = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
        else if (k === 'status') { a.ready = (v === 'ready'); a.soon = (v === 'soon'); }
        else a[k] = v;
        if (k === 'name') d.querySelector('.hd strong').textContent = a.name || 'تطبيق جديد';
        renderPreview();
      });
    });
    d.querySelector('[data-act=up]').onclick = function () { move(i, -1); };
    d.querySelector('[data-act=down]').onclick = function () { move(i, 1); };
    d.querySelector('[data-act=del]').onclick = function () {
      if (!confirm('تحذف "' + (a.name || 'التطبيق') + '"؟')) return;
      state.apps.splice(i, 1); renderApps(); renderPreview();
    };
    return d;
  }
  function move(i, dir) {
    var j = i + dir;
    if (j < 0 || j >= state.apps.length) return;
    var t = state.apps[i]; state.apps[i] = state.apps[j]; state.apps[j] = t;
    renderApps(); renderPreview();
  }
  function renderApps() {
    var box = $('appsList');
    box.innerHTML = '';
    state.apps.forEach(function (a, i) { box.appendChild(appRow(a, i)); });
  }
  function autoGrow() {
    document.querySelectorAll('textarea').forEach(function (t) {
      t.style.height = 'auto';
      t.style.height = Math.max(70, t.scrollHeight + 12) + 'px';
    });
  }
  function renderPreview() {
    var box = $('preview');
    box.innerHTML = state.apps.map(function (a) {
      return '<div class="card"><div class="card-head"><span class="ico-wrap">' + iconHTML(a) + '</span><div><h3>' + esc(a.name) + '</h3><span class="tag">' + esc(a.tag) + '</span></div></div>' +
        '<p>' + esc(a.short) + '</p>' + (soon(a) ? '<span class="dl soon">قريبًا</span>' : '<span class="dl' + (ready(a) ? '' : ' off') + '">' + (ready(a) ? 'تحميل التطبيق' : 'صفحة التطبيق') + '</span>') + '</div>';
    }).join('') || '<p style="font-size:13px;color:#A9BDB1">مفيش تطبيقات.</p>';
    var btn = $('saveBtn');
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    if (btn._url) URL.revokeObjectURL(btn._url);
    btn._url = URL.createObjectURL(blob);
    btn.href = btn._url;
    autoGrow();
  }
  function setData(d) {
    state = d;
    if (!state.site) state.site = {};
    if (!Array.isArray(state.apps)) state.apps = [];
    $('importPanel').hidden = true;
    renderSite(); renderSupport(); renderApps(); renderPreview();
  }
  function boot() {
    fetch('apps.json', { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(setData).catch(function () {
      $('importPanel').hidden = false;
    });
    $('addApp').onclick = function () {
      if (!state) return;
      state.apps.push({ id: 'app-' + Date.now(), name: 'تطبيق جديد', tag: '', icon: 'calendar', img: '', file: '', ready: false, soon: false, short: '', long: '', features: [] });
      renderApps(); renderPreview();
    };
    $('fileIn').onchange = function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () { try { setData(JSON.parse(r.result)); } catch (err) { alert('الملف مش JSON صالح'); } };
      r.readAsText(f);
    };
  }
  window.addEventListener('load', function () { if (state) autoGrow(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (state) autoGrow(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
