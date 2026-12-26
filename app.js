(function () {
  var ICONS = {
    chat: '<path d="M4 5.5h16v10H9l-5 4v-14z"/><path d="M12 7.2l2.6 2.4-2.6 2.4-2.6-2.4 2.6-2.4z" stroke-width="1.2"/>',
    browser: '<rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="M3 9h18"/><circle cx="6.4" cy="6.8" r=".7" fill="currentColor" stroke="none"/><circle cx="8.8" cy="6.8" r=".7" fill="currentColor" stroke="none"/><path d="M7 13.5h10M7 16.5h6"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.2 8.8l-2 5.2-5.2 2 2-5.2 5.2-2z"/>',
    calendar: '<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/><circle cx="8" cy="14" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="14" r=".9" fill="currentColor" stroke="none"/><circle cx="16" cy="14" r=".9" fill="currentColor" stroke="none"/>',
    ai: '<path d="M12 3.5l1.6 4.2 4.2 1.6-4.2 1.6L12 15.1l-1.6-4.2L6.2 9.3l4.2-1.6L12 3.5z"/><path d="M17.8 15.2l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z" stroke-width="1.1"/>',
    music: '<circle cx="7.5" cy="17.5" r="2.8"/><circle cx="18" cy="15.5" r="2.5"/><path d="M10.3 17.5V6.2l10.2-2v11.3"/><path d="M10.3 9.6l10.2-2" stroke-width="1.1"/>',
    settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3.2v2.2M12 18.6v2.2M4.8 12H2.6M21.4 12h-2.2M6.9 6.9L5.3 5.3M18.7 18.7l-1.6-1.6M17.1 6.9l1.6-1.6M5.3 18.7l1.6-1.6"/>',
    cash: '<rect x="3" y="5.5" width="18" height="13" rx="2.6"/><path d="M3 9.8h18"/><path d="M16.2 14.2h2.2"/>',
    chess: '<path d="M9.2 20h5.6M10 17.2h4"/><path d="M10.4 17.2c0-2.2.6-3.6 1.6-4.8 1-1.2 1.6-2 1.6-3.2 0-1.2-.9-2.1-2.1-2.1-1 0-1.8.6-2 1.4"/><circle cx="12.6" cy="6.6" r="2.2"/>',

    installments: '<path d="M7 3.5h10a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2z"/><path d="M9 7.5h6"/><path d="M9.2 11.4h.01M12 11.4h.01M14.8 11.4h.01M9.2 14.6h.01M12 14.6h.01M14.8 14.6h.01" stroke-width="2"/><path d="M9 17.6h6"/>',
    grades: '<rect x="4" y="3.5" width="16" height="17" rx="2.6"/><path d="M8 8.5h8M8 12h4"/><path d="M9.2 16.6l1.9 1.9 3.7-3.9" stroke-width="1.7"/>',
    exams: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.6"/><path d="M3.5 9.6h17M8 3.2v3.6M16 3.2v3.6"/><path d="M7.4 13h2M11 13h2M14.6 13h2M7.4 16.6h2M11 16.6h2"/>',
    tables: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M3.5 9h17M3.5 14.8h17M9 3.5v17M15 3.5v17" stroke-width="1.1"/><path d="M6.2 6.4l1.2 1.2 2-2.2" stroke-width="1.4"/>',
    bank: '<path d="M4 8.4h16"/><path d="M5.6 8.4V19M9.9 8.4V19M14.1 8.4V19M18.4 8.4V19"/><path d="M3.2 19.4h17.6"/><path d="M12 3.6l8.2 4.4H3.8L12 3.6z"/>',
    english: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M12 5v14M3.5 9.8h17"/><path d="M4.4 5.6l15.2 12.8M19.6 5.6L4.4 18.4" stroke-width=".8"/>',
    german: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M3.5 9.7h17M3.5 14.4h17"/>',
    italian: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M9.2 5v14M14.8 5v14"/><circle cx="12" cy="12" r="1.2" stroke-width="1.1"/>',
    spanish: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M3.5 9.4h17M3.5 14.6h17"/><rect x="6.2" y="10.4" width="2.5" height="3.1" rx=".6" stroke-width="1.1"/>',
    hindi: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M3.5 9.7h17M3.5 14.4h17"/><circle cx="12" cy="12" r="1.7" stroke-width="1.1"/><path d="M12 10.4v3.2M10.4 12h3.2" stroke-width=".8"/>',
    korean: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="12" cy="12" r="3"/><path d="M9.9 10.6c1.4 1.1 2.8 1.9 4.2 2.8" stroke-width="1"/>',
    japanese: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="12" cy="12" r="3.2"/>',
    chinese: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M8.6 8.3l.8 1.8 2 .2-1.5 1.4.4 2-1.7-1.1-1.7 1.1.4-2-1.5-1.4 2-.2z" stroke-width="1"/>',
    sci: '<rect x="4.5" y="2.8" width="15" height="18.4" rx="2.6"/><path d="M7.6 6.6h8.8"/><path d="M7.8 11.2h3.2M7.8 14.4h3.2M7.8 17.4h3.2"/><path d="M13.4 13.2c1.6-2.4 2.2.6 3.4-1.6M13.4 17.4l2.6-2.6M16 17.4l-2.6-2.6" stroke-width="1.2"/>',
    share: '<path d="M4.6 11.7l14.8-6.5-5.6 14.2-2.7-5.9-6.5-1.8z"/><path d="M11.1 13.5l3.3-3.3" stroke-width="1.1"/>',
    french: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M9.2 5v14M14.8 5v14"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.2 7.5h7.6"/><circle cx="9" cy="12.2" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="12.2" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="12.2" r=".9" fill="currentColor" stroke="none"/><circle cx="9" cy="16.4" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="16.4" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="16.4" r=".9" fill="currentColor" stroke="none"/>',
    quran: '<path d="M12 7c-1.6-1.2-3.7-1.9-6.2-2v11.5c2.5.1 4.6.8 6.2 2 1.6-1.2 3.7-1.9 6.2-2V5c-2.5.1-4.6.8-6.2 2z"/><path d="M12 7v11.5"/>',
    books: '<path d="M4 5.5h4.2v13H4zM10.4 5.5h4.2v13h-4.2z"/><path d="M17.1 6.6l3.6-1 2.1 12.3-3.6 1z"/>',
    manhua: '<rect x="3.5" y="4" width="17" height="16" rx="2.6"/><path d="M3.5 10.6h17M11.2 10.6V20"/><path d="M7.2 7.3h3.4M14.6 7.3h2.2" stroke-width="1.2"/>'
  };
  var CAT_ORDER = ['تعليم', 'تواصل', 'تصفح', 'أدوات', 'صلاة وأذكار', 'ذكاء اصطناعي', 'ترفيه'];
  var CAT_OTHER = 'تطبيقات تانية';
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
  function fileHref(f) { return /^https?:\/\//.test(f) ? f : encodeURIComponent(f); }
  function dlHref(a) { return ready(a) ? fileHref(a.file) : 'app-' + encodeURIComponent(a.id) + '.html'; }
  function cardHTML(a) {
    var ver = a.version ? '<span class="ver">' + esc(a.version) + '</span>' : '';
    var body = '<div class="card-head"><span class="ico-wrap">' + iconHTML(a) + '</span><div><h3>' + esc(a.name) + '</h3><span class="tag">' + esc(a.tag) + '</span>' + ver + '</div></div>' +
      '<p>' + esc(a.short) + '</p>';
    if (soon(a)) return '<div class="card">' + body + '<span class="dl soon">قريبًا</span></div>';
    var page = a.page ? String(a.page) : 'app-' + encodeURIComponent(a.id) + '.html';
    var btn = ready(a)
      ? '<a class="dl" download href="' + fileHref(a.file) + '">تحميل التطبيق</a>'
      : '<a class="dl off" href="' + page + '">صفحة التطبيق</a>';
    return '<div class="card"><a class="card-link" href="' + page + '">' + body + '</a>' + btn + '</div>';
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
  function norm(s) {
    return String(s == null ? '' : s)
      .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/[ىئ]/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ة/g, 'ه')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }
  function catOf(a) { return String(a.category || '').trim() || CAT_OTHER; }
  function orderedCats(apps) {
    var seen = {}, out = [];
    apps.forEach(function (a) { var c = catOf(a); if (!seen[c]) { seen[c] = 1; out.push(c); } });
    out.sort(function (x, y) {
      var ix = CAT_ORDER.indexOf(x), iy = CAT_ORDER.indexOf(y);
      if (ix < 0) ix = CAT_ORDER.length + 1;
      if (iy < 0) iy = CAT_ORDER.length + 1;
      if (ix !== iy) return ix - iy;
      return out.indexOf(x) - out.indexOf(y);
    });
    return out;
  }
  function renderCatalog(apps) {
    var list = document.getElementById('appsGrid');
    if (!list) return;
    var search = document.getElementById('appSearch');
    var chips = document.getElementById('catChips');
    var empty = document.getElementById('appsEmpty');
    var reset = document.getElementById('emptyReset');
    var cats = orderedCats(apps);
    var active = 'all', q = '';
    var rows = apps.map(function (a) {
      return { app: a, cat: catOf(a), hay: norm([a.name, a.tag, a.short, a.long, (a.features || []).join(' ')].join(' ')) };
    });
    if (chips) {
      chips.innerHTML = '<button class="chip on" type="button" data-cat="all" aria-pressed="true">الكل</button>' +
        cats.map(function (c) { return '<button class="chip" type="button" data-cat="' + esc(c) + '" aria-pressed="false">' + esc(c) + '</button>'; }).join('');
      chips.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('.chip') : null;
        if (!b) return;
        active = b.getAttribute('data-cat');
        Array.prototype.forEach.call(chips.querySelectorAll('.chip'), function (c) {
          var on = c === b;
          c.classList.toggle('on', on);
          c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        draw();
      });
    }
    function draw() {
      var words = q ? q.split(' ') : [];
      var shown = rows.filter(function (r) {
        if (active !== 'all' && r.cat !== active) return false;
        if (!words.length) return true;
        return words.every(function (w) { return r.hay.indexOf(w) !== -1; });
      });
      var groups = active === 'all' ? cats : [active];
      var html = '';
      groups.forEach(function (c, gi) {
        var items = shown.filter(function (r) { return r.cat === c; });
        if (!items.length) return;
        var hid = 'cat-h-' + gi;
        html += '<section class="cat-sec"><h3 class="cat-head" id="' + hid + '">' + esc(c) + '</h3>' +
          '<div class="grid">' + items.map(function (r) { return cardHTML(r.app); }).join('') + '</div></section>';
      });
      list.innerHTML = html;
      list.hidden = !html;
      if (empty) empty.hidden = !!html;
    }
    if (search) {
      search.addEventListener('input', function () { q = norm(search.value); draw(); });
    }
    if (reset) reset.addEventListener('click', function () {
      if (search) search.value = '';
      q = ''; active = 'all';
      if (chips) Array.prototype.forEach.call(chips.querySelectorAll('.chip'), function (c) {
        var on = c.getAttribute('data-cat') === 'all';
        c.classList.toggle('on', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      draw();
    });
    draw();
  }
  function waLink(number) { return 'https://wa.me/20' + String(number).slice(1); }
  function setupIdea(site) {
    var sec = document.getElementById('idea');
    if (!sec) return;
    var num = String((site.support && site.support.number) || '').trim();
    if (!/^01[0-9]{9}$/.test(num)) return;
    var idea = site.idea || {};
    var nameEl = document.getElementById('ideaName');
    var whatEl = document.getElementById('ideaWhat');
    var whoEl = document.getElementById('ideaWho');
    var send = document.getElementById('ideaSend');
    var copy = document.getElementById('ideaCopy');
    var note = document.getElementById('ideaNote');
    var status = document.getElementById('ideaStatus');
    document.getElementById('ideaTitle').textContent = idea.title || '';
    document.getElementById('ideaBody').textContent = idea.body || '';
    if (note) note.textContent = idea.note || '';
    function message() {
      var lines = ['فكرة تطبيق من موقع محمد فودة'];
      var n = nameEl.value.trim(), w = whatEl.value.trim(), t = whoEl.value.trim();
      if (n) lines.push('الاسم: ' + n);
      lines.push('التطبيق يعمل إيه: ' + (w || '—'));
      if (t) lines.push('لمين: ' + t);
      return lines.join('\n');
    }
    function refresh() {
      var ok = whatEl.value.trim().length > 0;
      send.href = waLink(num) + '?text=' + encodeURIComponent(message());
      send.setAttribute('aria-disabled', ok ? 'false' : 'true');
      send.classList.toggle('off', !ok);
      return ok;
    }
    [nameEl, whatEl, whoEl].forEach(function (el) {
      el.addEventListener('input', function () { status.textContent = ''; refresh(); });
    });
    send.addEventListener('click', function (e) {
      if (!refresh()) {
        e.preventDefault();
        status.textContent = 'اكتب الأول التطبيق يعمل إيه، وبعدها ابعت.';
        whatEl.focus();
      }
    });
    copy.addEventListener('click', function () {
      var text = message();
      function fallback() {
        var box = document.createElement('textarea');
        box.className = 'idea-copybox';
        box.value = text;
        box.setAttribute('readonly', '');
        sec.insertBefore(box, status);
        box.select();
        var done = false;
        try { done = document.execCommand('copy'); } catch (_) { done = false; }
        status.textContent = done ? 'اتنسخ الكلام.' : 'الكلام متحدد تحت، انسخه من قائمة الموبايل.';
        if (done) setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          status.textContent = 'اتنسخ الكلام. ابعته على واتساب أو بأي طريقة.';
        }).catch(fallback);
      } else fallback();
    });
    refresh();
    sec.hidden = false;
    var nav = document.getElementById('ideaNav');
    if (nav) nav.hidden = false;
  }
  var VISITS_DB = 'https://fouda-chat-default-rtdb.europe-west1.firebasedatabase.app';
  function visitPageId() {
    var page = location.pathname.split('/').pop() || 'index.html';
    var id = new URLSearchParams(location.search).get('id');
    return id ? page + '?id=' + id : page;
  }
  function geoCountry() {
    if (!window.fetch || !window.AbortController) return Promise.resolve('');
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 1200);
    return fetch('https://ipwho.is/', { signal: ctrl.signal }).then(function (r) {
      clearTimeout(timer);
      if (!r.ok) return '';
      return r.json();
    }).then(function (d) {
      var c = d && d.country_code ? String(d.country_code).toUpperCase() : '';
      return /^[A-Z]{2}$/.test(c) ? c : '';
    }).catch(function () { clearTimeout(timer); return ''; });
  }
  function isCheckVisit() {
    try {
      if (/(^|[?&])check=1(&|$)/.test(location.search || '')) return true;
      var dnt = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
      if (dnt === '1' || dnt === 'yes') return true;
      if (navigator.webdriver) return true;
    } catch (e) {}
    return false;
  }
  function deviceId() {
    try {
      var id = localStorage.getItem('fouda-device-id');
      if (id && /^[A-Za-z0-9-]{8,64}$/.test(id)) return id;
      var fresh = (window.crypto && crypto.randomUUID)
        ? crypto.randomUUID()
        : (Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10));
      localStorage.setItem('fouda-device-id', fresh);
      return fresh;
    } catch (e) { return ''; }
  }
  function brandLabel(model) {
    model = String(model == null ? '' : model).trim();
    if (!model || model.length < 2) return '';
    var words = { samsung: 'سامسونج', realme: 'ريلمي', redmi: 'شاومي', poco: 'شاومي', xiaomi: 'شاومي', mi: 'شاومي', infinix: 'إنفينكس', tecno: 'تكنو', vivo: 'فيفو', oppo: 'أوبو', huawei: 'هواوي', honor: 'هونر', nokia: 'نوكيا', oneplus: 'ون بلس', google: 'جوجل', pixel: 'جوجل بيكسل', motorola: 'موتورولا', moto: 'موتورولا', sony: 'سوني', lenovo: 'لينوفو' };
    var brand = '';
    var w = model.match(/^([A-Za-z]+)\b\s*/);
    if (w) {
      var key = w[1].toLowerCase();
      if (words[key]) { brand = words[key]; model = model.slice(w[0].length).trim(); }
    }
    if (!brand) {
      var up = model.toUpperCase();
      if (/^SM-/.test(up) || /^GT-/.test(up)) brand = 'سامسونج';
      else if (/^RMX/.test(up)) brand = 'ريلمي';
      else if (/^M2\d{3}/.test(up) || /^2\d{6,}/.test(up)) brand = 'شاومي';
      else if (/^CPH/.test(up)) brand = 'أوبو';
      else if (/^V\d{4}/.test(up)) brand = 'فيفو';
      else if (/^(ANE|JNY|MAR|ELE|VOG|LIO|ELS)-/.test(up)) brand = 'هواوي';
    }
    var label = brand ? (model ? brand + ' ' + model : brand) : model;
    return label.slice(0, 40);
  }
  function deviceLabelFromUA() {
    try {
      var ua = (navigator && navigator.userAgent) || '';
      if (/iPhone/i.test(ua)) return 'آيفون';
      if (/iPad/i.test(ua)) return 'آيباد';
      if (!/Android/i.test(ua)) return 'كمبيوتر';
      var m = ua.match(/Android[^;)]*;\s*([^;)]+)/i);
      var model = m ? m[1] : '';
      model = model.replace(/\s*Build\/.*$/i, '').replace(/\s*wv\b/i, '').trim();
      if (!model || model.length < 3 || /^(K|wv|Mobile|Tablet)$/i.test(model)) return 'أندرويد';
      return brandLabel(model) || 'أندرويد';
    } catch (e) { return ''; }
  }
  function deviceLabel() {
    var fallback = deviceLabelFromUA();
    return new Promise(function (resolve) {
      var done = false, timer = null;
      function finish(v) {
        if (done) return;
        done = true;
        if (timer) clearTimeout(timer);
        resolve(v || fallback);
      }
      try {
        var uad = navigator && navigator.userAgentData;
        if (!uad || typeof uad.getHighEntropyValues !== 'function') { finish(fallback); return; }
        timer = setTimeout(function () { finish(fallback); }, 1200);
        uad.getHighEntropyValues(['model']).then(function (v) {
          var model = v && v.model ? String(v.model).trim() : '';
          finish(model ? (brandLabel(model) || fallback) : fallback);
        }).catch(function () { finish(fallback); });
      } catch (e) { finish(fallback); }
    });
  }
  function dayStamp(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }
  function trackVisit() {
    try {
      if (isCheckVisit()) return Promise.resolve();
      var did = deviceId();
      if (!did) return Promise.resolve();
      var now = Date.now();
      var day = dayStamp(new Date(now));
      try {
        if (localStorage.getItem('fouda-visit-day') === day) return Promise.resolve();
        localStorage.setItem('fouda-visit-day', day);
      } catch (e) { return Promise.resolve(); }
      var key = did + '_' + day;
      var page = visitPageId();
      return Promise.all([geoCountry(), deviceLabel()]).then(function (r) {
        var c = r[0], dv = r[1];
        var body = { p: page, t: now, d: did };
        if (dv) body.dv = dv;
        if (ownerFlag()) body.me = true;
        if (selfFlag()) body.s = true;
        if (c) body.c = c;
        return fetch(VISITS_DB + '/visits/' + key + '.json', {
          method: 'PUT',
          body: JSON.stringify(body),
          keepalive: true
        });
      }).catch(function () {});
    } catch (_) { return Promise.resolve(); }
  }
  function showVisits() {
    var el = document.getElementById('visitsCount');
    if (!el) return;
    fetch(VISITS_DB + '/visits.json?shallow=true').then(function (r) {
      if (!r.ok) return null;
      return r.json();
    }).then(function (data) {
      var n = data ? Object.keys(data).length : 0;
      el.textContent = n.toLocaleString('ar-EG') + ' زيارة';
      el.hidden = false;
    }).catch(function () {});
  }
  var ADMIN_KEY_HASH = '9c97f632619e1c01b8f65b6d6595d2dfbd01026f96d35415828914afc8fe3704';
  var ME_KEY_HASH = '17699b92fa78fe1e781438027d3f998c04538aa5ac33a065b047ee50a668c193';
  var US_KEY_HASH = '2a4cea023bbd9885122e2fc10fed423fe772d7701c47ecf4d4b32f2771a6fd1b';
  function sha256Hex(text) {
    if (!(window.crypto && crypto.subtle)) return Promise.resolve('');
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ('0' + b.toString(16)).slice(-2);
      }).join('');
    }).catch(function () { return ''; });
  }
  function cairoTime(ts) {
    try {
      return new Date(ts).toLocaleString('ar-EG', { timeZone: 'Africa/Cairo', dateStyle: 'medium', timeStyle: 'short' });
    } catch (e) { return new Date(ts).toISOString(); }
  }
  function countryName(code) {
    try {
      if (window.Intl && Intl.DisplayNames) {
        var n = new Intl.DisplayNames(['ar'], { type: 'region' }).of(code);
        if (n && n !== code) return n;
      }
    } catch (e) {}
    return code;
  }
  function visitLabel(r) {
    if (r.me) return 'أنا';
    if (r.sf) return 'أنت';
    return r.dv || '';
  }
  function renderAdmin(main) {
    var wrap = document.createElement('section');
    wrap.id = 'adminVisits';
    wrap.className = 'admin-visits';
    wrap.innerHTML = '<h2 class="sec">الزيارات</h2>' +
      '<div class="admin-totals"><span>النهارده: <b id="adminToday">—</b></span><span>الإجمالي: <b id="adminTotal">—</b></span>' +
      '<button class="btn ghost admin-refresh" id="adminRefresh" type="button">تحديث</button></div>' +
      '<div id="adminList" class="admin-list"></div>';
    main.insertBefore(wrap, main.firstChild);
    function load() {
      var list = document.getElementById('adminList');
      list.textContent = 'بيحمّل…';
      fetch(VISITS_DB + '/visits.json').then(function (r) {
        if (!r.ok) throw new Error('read failed');
        return r.json();
      }).then(function (data) {
        var rows = [];
        if (data) Object.keys(data).forEach(function (k) {
          var v = data[k] || {};
          if (typeof v.t === 'number') rows.push({ t: v.t, p: String(v.p || ''), c: v.c ? String(v.c) : '', dv: v.dv ? String(v.dv) : '', me: !!v.me, sf: !!v.s || !!v.chk });
        });
        rows.sort(function (a, b) { return b.t - a.t; });
        var startOfDay = new Date(); startOfDay.setHours(0, 0, 0, 0);
        var today = rows.filter(function (r) { return r.t >= startOfDay.getTime(); }).length;
        document.getElementById('adminToday').textContent = today.toLocaleString('ar-EG');
        document.getElementById('adminTotal').textContent = rows.length.toLocaleString('ar-EG');
        if (!rows.length) { list.innerHTML = '<p class="admin-empty">مفيش زيارات لسه.</p>'; return; }
        list.innerHTML = rows.map(function (r) {
          return '<div class="admin-row"><span class="admin-time">' + esc(cairoTime(r.t)) + '</span>' +
            '<span class="admin-where"><span class="admin-page">' + esc(r.p || '—') + '</span>' +
            (r.c ? '<span class="admin-country">' + esc(countryName(r.c)) + '</span>' : '') +
            (visitLabel(r) ? '<span class="admin-country">' + esc(visitLabel(r)) + '</span>' : '') + '</span></div>';
        }).join('');
      }).catch(function () {
        list.innerHTML = '<p class="admin-empty">مقدرتش أقرا الزيارات دلوقتي. جرّب تحديث.</p>';
      });
    }
    document.getElementById('adminRefresh').addEventListener('click', load);
    load();
  }
  function ownerFlag() {
    try { return localStorage.getItem('fouda-owner') === '1'; } catch (e) { return false; }
  }
  function selfFlag() {
    try { return localStorage.getItem('fouda-self') === '1'; } catch (e) { return false; }
  }
  function claimFromUrl() {
    var q;
    try { q = new URLSearchParams(location.search || ''); } catch (e) { return Promise.resolve(''); }
    var me = q.get('me'), us = q.get('us');
    if (!me && !us) return Promise.resolve('');
    return sha256Hex(me || us).then(function (h) {
      if (!h) return '';
      if (me && h === ME_KEY_HASH) {
        try { localStorage.setItem('fouda-owner', '1'); } catch (e) {}
        return 'الجهاز ده متسجل باسم «أنا»';
      }
      if (us && h === US_KEY_HASH) {
        try { localStorage.setItem('fouda-self', '1'); } catch (e) {}
        return 'الجهاز ده متسجل كجهاز الموقع';
      }
      return '';
    }).catch(function () { return ''; });
  }
  function markTodayRecord() {
    try {
      var did = deviceId();
      if (!did) return Promise.resolve();
      var day = dayStamp(new Date());
      if (localStorage.getItem('fouda-visit-day') !== day) return Promise.resolve();
      return deviceLabel().then(function (dv) {
        var body = { p: visitPageId(), t: Date.now(), d: did };
        if (dv) body.dv = dv;
        if (ownerFlag()) body.me = true;
        if (selfFlag()) body.s = true;
        return fetch(VISITS_DB + '/visits/' + did + '_' + day + '.json', {
          method: 'PUT', body: JSON.stringify(body), keepalive: true
        }).catch(function () {});
      });
    } catch (e) { return Promise.resolve(); }
  }
  function showClaimNote(msg) {
    var f = document.getElementById('footerText');
    if (!f || !msg) return;
    var el = document.createElement('span');
    el.style.cssText = 'display:block;margin-top:6px;color:#C9A227;font-size:11.5px';
    el.textContent = msg;
    f.appendChild(el);
  }
  function mountVisits() {
    var f = document.getElementById('footerText');
    if (!f || document.getElementById('visitsCount')) return;
    var el = document.createElement('span');
    el.id = 'visitsCount';
    el.hidden = true;
    el.style.cssText = 'display:block;margin-top:6px;color:#8FA79A;font-size:11.5px';
    f.appendChild(el);
    Promise.resolve(trackVisit()).then(showVisits, showVisits);
  }
  function boot() {
    var grid = document.getElementById('appsGrid');
    var detail = document.getElementById('appContent');
    getData().then(function (data) {
      var site = data.site || {}, apps = data.apps || [];
      if (document.getElementById('footerText')) document.getElementById('footerText').textContent = site.footer || '';
      claimFromUrl().then(function (claimMsg) {
        if (claimMsg) { markTodayRecord(); showClaimNote(claimMsg); }
        mountVisits();
      }, function () { mountVisits(); });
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
        setupIdea(site);
        renderCatalog(apps);
        if (location.hash === '#support' && !document.getElementById('support').hidden) document.getElementById('support').scrollIntoView();
        return;
      }
      if (detail) {
        var id = new URLSearchParams(location.search).get('id');
        var a = null;
        for (var i = 0; i < apps.length; i++) if (apps[i].id === id) a = apps[i];
        if (!a) {
          document.title = 'التطبيق مش موجود — ' + (site.title || '');
          detail.innerHTML = '<section class="apphero"><h1>التطبيق مش موجود</h1></section>' +
            '<p>يمكن اللينك قديم أو التطبيق اتشال من الموقع. ارجع لقائمة التطبيقات وشوف الموجود.</p>' +
            '<a class="back" href="index.html">رجوع للتطبيقات</a>';
          return;
        }
        document.title = a.name + ' — ' + (site.title || '');
        var feats = (a.features || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
        detail.innerHTML =
          '<section class="apphero"><span class="ico-wrap">' + iconHTML(a) + '</span><h1>' + esc(a.name) + '</h1><span class="tag">' + esc(a.tag) + '</span>' + (a.version ? '<span class="ver">الإصدار ' + esc(a.version) + '</span>' : '') + '</section>' +
          '<p>' + esc(a.long || a.short) + '</p>' +
          (feats ? '<ul class="feats">' + feats + '</ul>' : '') +
          (soon(a)
            ? '<span class="dl big soon">قريبًا</span><span class="dl-note">التطبيق لسه في الشغل، مش جاهز للنزول</span>'
            : ready(a)
              ? '<a class="dl big" download href="' + fileHref(a.file) + '">تحميل التطبيق (APK)</a>' +
                (a.file32 ? '<a class="dl alt" download href="' + fileHref(a.file32) + '">للأجهزة القديمة 32-bit</a><span class="dl-note">لو النسخة الأساسية مش بتتثبت على تليفونك، نزّل النسخة دي.</span>' : '')
              : '<span class="dl big off">التحميل لسه مش متاح</span><span class="dl-note">ملف الـAPK لسه بيتحط هنا قبل النشر</span>') +
          '<p style="font-size:12.5px;color:#8FA79A;margin-top:18px">أندرويد فقط · التثبيت من خارج المتجر يحتاج السماح بالتثبيت من مصدر غير معروف.</p>';
      }
    }).catch(function (e) {
      var target = grid || detail;
      if (target) fail(target, e);
    });
  }
  document.addEventListener('contextmenu', function (e) {
    var t = e.target;
    while (t && t !== document) {
      if (t.classList && t.classList.contains('card')) { e.preventDefault(); return; }
      t = t.parentNode;
    }
  }, false);
  function maybeAdmin() {
    var key = new URLSearchParams(location.search).get('admin');
    if (!key) return;
    sha256Hex(key).then(function (h) {
      if (h !== ADMIN_KEY_HASH) return;
      var main = document.querySelector('main.wrap');
      if (!main) return;
      renderAdmin(main);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', maybeAdmin); else maybeAdmin();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
