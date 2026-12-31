<div class="bg" aria-hidden="true"></div>

<div class="wrap" dir="rtl" lang="ar" id="app"><p class="sub" style="text-align:center">كنحمّل الأسئلة...</p></div>
<script>
(function () {
  'use strict';
  var app = document.getElementById('app');
  var DB = null, S = null, openNotes = {}, term = '', view = 'levels';
  var OKS = ['مزيان!', 'برافو!', 'صحيت!', 'عندك صحيح أولد عمي!', 'زوين!', 'ممتاز!'];
  var SECC = { Grammatik: 'g', Lektionen: 'l', Vokabular: 'v' };
  var LATIN = /[A-Za-zÄÖÜäöüß]{2,}/;

  /* ---------- helpers ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var NEWID = '2026-12-26', NEWT = ['v7-duft', 'v7-beruf', 'v7-erstens', 'g-mit', 'l-koerper', 'g-tun', 'g-imperativ', 'l-schmerzen', 'v8-vogel', 'v8-krank', 'v8-verben', 'l-arzt', 'v8-arzt', 'v8-belohnen', 'v9-beschluss', 'v9-praxis', 'v9-treiben', 'v10-arzt', 'v10-bewegen', 'g-perfekt', 'g-perfekt2', 'g-perfekt3', 'v-artikel'], newSeen = store.get('dq-newseen', ''), newT = store.get('dq-newt', {});
  function isNewT(id) { return NEWT.indexOf(id) >= 0 && !newT[id]; }
  function seeT(id) { if (newT[id]) return; newT[id] = 1; store.set('dq-newt', newT); }
  var settings = store.get('dq-set', { count: 50, shuffle: true, timer: true });
  if (settings.timer === undefined) settings.timer = true;
  if (settings.dhikr === undefined) settings.dhikr = true;
  var best = store.get('dq-best', {});
  var bank = store.get('dq-bank', {});      // id -> {b: box 0..2}; leaves the bank after 3 correct answers in a row
  var stats = store.get('dq-stats', { ans: 0, ok: 0, fast: 0, bestStreak: 0, exams: 0, bestExam: 0, mem: 0, cardSessions: 0 });
  var ach = store.get('dq-ach', {});
  Object.keys(bank).forEach(function (k) { if (typeof bank[k] !== 'object') bank[k] = { b: 0 }; });
  var ts = store.get('dq-ts', 0), cloud = null, pushT = null;
  function saveAll() { ts = Date.now(); store.set('dq-set', settings); store.set('dq-best', best); store.set('dq-bank', bank); store.set('dq-stats', stats); store.set('dq-ach', ach); store.set('dq-ts', ts); schedulePush(); }
  // cloud copy (runtime "db" capability): progress follows the signed-in viewer across devices and reopenings
  function snapshot() { return { settings: settings, best: best, bank: bank, stats: stats, ach: ach, ts: ts }; }
  function schedulePush() { if (!cloud) return; clearTimeout(pushT); pushT = setTimeout(function () { try { cloud.set(JSON.parse(JSON.stringify(snapshot()))).catch(function () {}); } catch (e) {} }, 1200); }
  function cloudInit() {
    try {
      if (!window.claude || !window.claude.use) return;
      Promise.all([window.claude.use('db'), window.claude.use('user')]).then(function (r) {
        var db = r[0], u = r[1]; if (!db || !u) return;
        return u.id().then(function (id) {
          if (!id) return;
          var ref = db.doc('data/users/' + id + '/progress');
          return ref.get().then(function (snap) {
            var c = snap.exists ? snap.data() : null; cloud = ref;
            if (c && (c.ts || 0) > ts) {
              settings = Object.assign({ count: 50, shuffle: true, timer: true }, c.settings || {}); best = c.best || {}; bank = c.bank || {}; stats = Object.assign(stats, c.stats || {}); ach = c.ach || {}; ts = c.ts;
              var valid = {}; DB.questions.forEach(function (q) { valid[q.id] = 1; }); Object.keys(bank).forEach(function (k) { if (!valid[k]) delete bank[k]; });
              store.set('dq-set', settings); store.set('dq-best', best); store.set('dq-bank', bank); store.set('dq-stats', stats); store.set('dq-ach', ach); store.set('dq-ts', ts);
            } else if (ts) schedulePush();
            if (!S) { if (view === 'a1') home(); else if (view === 'levels') levels(); }
          });
        });
      }).catch(function () {});
    } catch (e) {}
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>').replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }
  function plain(s) { return String(s).replace(/\*\*|\{\{|\}\}/g, ''); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s) {
    return s.toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
      .replace(/[.,!?;:]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^es ist /, '');
  }
  function sn(s) { return String(s).toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue'); }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  var TODAY = store.get('dq-today', { d: '', r: {} });
  function todayRoll() { var k = dayKey(); if (!TODAY || TODAY.d !== k) TODAY = { d: k, r: {} }; }
  function nToday() { todayRoll(); return Object.keys(TODAY.r).length; }
  function nBank() { return Object.keys(bank).length; }

  /* ---------- adhkar ticker: 10s visible, 60s hidden, endless loop (setting settings.dhikr) ---------- */
  var DHIKR = ['سبحان الله وبحمده سبحان الله العظيم', 'أستغفر الله وأتوب إليه', 'سبحان الله', 'الحمد لله', 'لا إله إلا الله', 'الله أكبر', 'صلّ على محمد', 'لا حول ولا قوة إلا بالله'];
  var dhEl = null, dhIdx = 0, dhT0 = 0;
  function dhikrTick(reset) {
    if (!dhEl) { dhEl = document.createElement('div'); dhEl.id = 'dhk-box'; dhEl.setAttribute('aria-hidden', 'true'); document.body.appendChild(dhEl); }
    if (!settings.dhikr) { dhEl.classList.remove('on'); dhT0 = 0; return; }
    var now = Date.now();
    if (!dhT0 || reset) { dhT0 = now; dhEl.textContent = DHIKR[dhIdx % DHIKR.length]; }
    var el = (now - dhT0) / 1000;
    if (el >= 70) { dhT0 = now; el = 0; dhIdx++; dhEl.textContent = DHIKR[dhIdx % DHIKR.length]; }
    dhEl.classList.toggle('on', el < 10);
  }
  setInterval(dhikrTick, 500);

  /* ---------- timer / toast ---------- */
  var tmI = null;
  function stopTimer() { if (tmI) { clearInterval(tmI); tmI = null; } }
  function tmClass(s) { return s < 15 ? 'g' : s < 30 ? 'o' : 'r'; }
  function tmShow(s) { var el = $('#tmr'); if (!el) return; el.textContent = '⏱ ' + Math.floor(s) + 's'; el.className = 'tmr ' + tmClass(s); }
  function startTimer() {
    stopTimer(); S.t0 = Date.now(); if (!settings.timer) return;
    tmShow(0); tmI = setInterval(function () { tmShow((Date.now() - S.t0) / 1000); }, 250);
  }
  var toastT = null;
  function toast(msg) {
    var el = $('#toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { el.hidden = true; }, 3600);
  }

  /* ---------- achievements / stars ---------- */
  function starsOf(id) { var b = best[id]; return b >= 95 ? 3 : b >= 80 ? 2 : b >= 60 ? 1 : 0; }
  function starsHTML(id) { var n = starsOf(id); return '<span class="stars" aria-label="' + n + ' نجوم">' + '★★★'.slice(0, n) + '<span class="off">' + '★★★'.slice(0, 3 - n) + '</span></span>'; }
  var ACH = [
    { id: 'first', ic: '🌱', t: 'البداية', d: 'جاوبتي على أول سؤال', f: function () { return stats.ans >= 1; } },
    { id: 'a100', ic: '💯', t: '100 جواب', d: 'جاوبتي على 100 سؤال', f: function () { return stats.ans >= 100; } },
    { id: 'a500', ic: '📚', t: '500 جواب', d: 'جاوبتي على 500 سؤال', f: function () { return stats.ans >= 500; } },
    { id: 'a1000', ic: '🏔️', t: '1000 جواب', d: 'جاوبتي على 1000 سؤال', f: function () { return stats.ans >= 1000; } },
    { id: 's10', ic: '🔥', t: 'سلسلة 10', d: '10 أجوبة صحيحة ورا بعضها', f: function () { return stats.bestStreak >= 10; } },
    { id: 's25', ic: '🚀', t: 'سلسلة 25', d: '25 جواب صحيح ورا بعضها', f: function () { return stats.bestStreak >= 25; } },
    { id: 'fast', ic: '⚡', t: 'السريع', d: '50 جواب صحيح فأقل من 10 ثواني', f: function () { return stats.fast >= 50; } },
    { id: 'star3', ic: '⭐', t: '3 نجوم', d: 'نتيجة 95% فموضوع', f: function () { return Object.keys(best).some(function (k) { return best[k] >= 95; }); } },
    { id: 'mem', ic: '🧠', t: 'الحافظ', d: 'حفظتي 10 أسئلة كنتي كتغلط فيهم', f: function () { return stats.mem >= 10; } },
    { id: 'exam', ic: '📝', t: 'الامتحان', d: 'كملتي امتحان', f: function () { return stats.exams >= 1; } },
    { id: 'exam90', ic: '🎓', t: 'ممتاز فالامتحان', d: 'امتحان بنقطة 90% وفوق', f: function () { return stats.bestExam >= 90; } },
  ];
  function checkAch() {
    var got = [];
    ACH.forEach(function (a) { if (!ach[a.id] && a.f()) { ach[a.id] = 1; got.push(a); } });
    if (got.length) { saveAll(); toast('🏆 إنجاز جديد: ' + got.map(function (a) { return a.ic + ' ' + a.t; }).join(' · ')); if (S) S.newAch = (S.newAch || []).concat(got); }
    return got;
  }

  /* ---------- data ---------- */
  var TP = {}, IDX = {};
  function ready(d) {
    DB = d; d.topics.forEach(function (t) { TP[t.id] = t; });
    d.questions.forEach(function (q, i) { q._i = i; });
    var valid = {}; d.questions.forEach(function (q) { valid[q.id] = 1; });
    Object.keys(bank).forEach(function (k) { if (!valid[k]) delete bank[k]; });
    levels(); cloudInit(); sessRestore();
  }
  function fail() {
    app.innerHTML = '<div class="err"><p>ما قدرناش نحمّلو الأسئلة.</p><p><button class="btn" id="retry" type="button">عاود جرّب</button></p></div>';
    $('#retry').addEventListener('click', load);
  }
  function load() {
    var el = document.getElementById('qdata');
    if (el) { try { ready(JSON.parse(el.textContent)); return; } catch (e) {} }
    fetch('questions.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(ready).catch(fail);
  }
  function qText(q) {
    var s = [q.q || '', (q.o || []).join(' '), (q.a && q.a.join ? q.a.join(' ') : ''), (q.w || []).join(' '), (q.p || []).map(function (x) { return x.join(' '); }).join(' '), plain(q.y || '')];
    return sn(s.join(' '));
  }
  function tIndex(t) { if (!IDX[t.id]) IDX[t.id] = sn(t.title + ' ' + t.ar + ' ' + String(t.n).replace(/<[^>]+>/g, ' ')); return IDX[t.id]; }
  function matchQs(tm, tpId) { return DB.questions.filter(function (q) { return (!tpId || q.tp === tpId) && (q._s || (q._s = qText(q))).indexOf(tm) >= 0; }); }

  /* ---------- levels ---------- */
  function levels() {
    view = 'levels'; S = null; stopTimer();
    var tps = DB.topics, withStar = tps.filter(function (t) { return starsOf(t.id) > 0; }).length;
    var starsT = tps.reduce(function (a, t) { return a + starsOf(t.id); }, 0);
    var done = Object.keys(ach).length;
    app.innerHTML =
      '<header class="top"><span class="kicker">Deutsch</span><h1>Das große <span class="swipe">Quiz</span></h1><p class="sub">اختار المستوى باش تبدا' + (cloud ? ' · ☁️ التقدم ديالك محفوظ' : '') + '</p></header>' +
      '<div class="fnote" style="margin:0 auto 16px;grid-column:1/-1;width:100%;box-sizing:border-box">💬 الكويز كيتحسن بمساعدتكم. إيلا لقيتو شي غلط ولا شي حاجة ما مفهوماش، قولو لينا فين، ومرحبا بتصحيحكم<div style="margin-top:6px;font-size:12px;opacity:.75">' + (newSeen !== NEWID ? '<span class="newb">🆕 جديد</span> ' : '') + '🕒 آخر تحديث: 26 دجنبر 2026 (زدنا eine Tasse Kaffee فدرس Gewichte)</div></div>' +
      '<button class="lvl" type="button" data-act="a1"><span class="lv-h"><span class="lv-t">A1</span><span class="lv-s">المستوى الأول</span></span>' +
      '<span class="de lv-p">Grammatik · Lektionen · Vokabular</span>' +
      '<span class="sub">' + DB.questions.length + ' سؤال · ' + tps.length + ' موضوع</span>' +
      '<span class="bar"><span style="width:' + Math.round(withStar / tps.length * 100) + '%"></span></span>' +
      '<span class="sub lv-n">⭐ ' + starsT + ' · 🔥 ' + stats.bestStreak + ' · 🏆 ' + done + '/' + ACH.length + '</span></button>' +
      '<div class="lvl locked"><span class="lv-h"><span class="lv-t">A2</span><span class="lv-s">قريبا</span></span></div>' +
      '<div class="lvl locked"><span class="lv-h"><span class="lv-t">B1</span><span class="lv-s">قريبا</span></span></div>' +
      '<div class="lvl locked"><span class="lv-h"><span class="lv-t">B2</span><span class="lv-s">قريبا</span></span></div>' +
      '';
  }

  /* ---------- A1 home ---------- */
  var curSec = null;
  var SSEX = { Grammatik: 'Akkusativ', Lektionen: 'Hallo', Vokabular: 'Banane' };
  /* ---------- in-section search (notes only) ---------- */
  var secTerm = { Grammatik: '', Lektionen: '', Vokabular: '' };
  function hlRe(t) {
    var r = t.trim().toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    r = r.replace(/ae|ä/g, '(?:ae|ä)').replace(/oe|ö/g, '(?:oe|ö)').replace(/ue|ü/g, '(?:ue|ü)').replace(/ss|ß/g, '(?:ss|ß)');
    return new RegExp(r, 'gi');
  }
  function hl(html, re) {
    var d = document.createElement('div'); d.innerHTML = html;
    var w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT), nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(function (n) {
      var v = n.nodeValue, f, last = 0, m, hit = false;
      re.lastIndex = 0; f = document.createDocumentFragment();
      while ((m = re.exec(v))) {
        if (!m[0]) break; hit = true;
        f.appendChild(document.createTextNode(v.slice(last, m.index)));
        var k = document.createElement('mark'); k.className = 'shl'; k.textContent = m[0]; f.appendChild(k);
        last = m.index + m[0].length;
      }
      if (!hit) return;
      f.appendChild(document.createTextNode(v.slice(last))); n.parentNode.replaceChild(f, n);
    });
    return d.innerHTML;
  }
  function secSearchHTML(sec) {
    var raw = secTerm[sec] || '', tm = sn(raw.trim());
    if (tm.length < 2) return secBlock(sec, DB.topics, '', true);
    var list = DB.topics.filter(function (t) { return t.sec === sec && tIndex(t).indexOf(tm) >= 0; });
    if (!list.length) return '<p class="sub" style="text-align:center">ما لقينا «' + esc(raw.trim()) + '» فدروس ' + sec + '.</p>';
    return '<p class="sub" style="text-align:center">' + list.length + ' درس فيه «' + esc(raw.trim()) + '»</p>' + secBlock(sec, list, '', true, raw);
  }
  function secBlock(sec, list, tm, fold, st) {
    var tps = list.filter(function (t) { return t.sec === sec; }), hre = st ? hlRe(st) : (tm && term.trim().length > 1 ? hlRe(term) : null);
    if (!tps.length) return '';
    var n = tps.reduce(function (a, t) { return a + t.c; }, 0), c = SECC[sec];
    return '<section class="sec-' + c + '"><div class="sechead ' + c + '">' + (fold ? '' : '<h2>' + sec + ' <small class="inc">(غير مكتمل)</small></h2>') + (tm ? '' : '<button class="btn sm" type="button" data-act="sec" data-sec="' + sec + '">ابدا القسم كامل</button>') +
      '<span class="n">' + tps.length + ' مواضيع · ' + n + ' سؤال</span></div><ul class="tlist" style="margin-top:12px">' +
      tps.map(function (t) {
        var mq = tm ? matchQs(tm, t.id).length : 0;
        return '<li class="trow"><div class="main"><div class="info"><span class="tt">' + esc(t.title) + (isNewT(t.id) ? ' <span class="newb">🆕 جديد</span>' : '') + '</span><span class="ar">' + esc(t.ar) + '</span>' +
          '<span class="meta">' + t.c + ' سؤال ' + starsHTML(t.id) + (best[t.id] != null ? ' · ' + best[t.id] + '%' : '') + (tm && mq ? ' · <b>' + mq + ' مطابق</b>' : '') + '</span></div><div class="act">' +
          '<button class="btn ghost sm" type="button" data-act="notes" data-id="' + t.id + '" aria-expanded="' + !!(openNotes[t.id] || st) + '">الدرس</button>' +
          '<button class="btn sm" type="button" data-act="topic" data-id="' + t.id + '">ابدا</button></div></div>' +
          ((openNotes[t.id] || st) ? '<div class="tnotes">' + (hre ? hl(t.n.replace('[[ENV]]', '\u0001'), hre) : t.n.replace('[[ENV]]', '\u0001')).replace('\u0001', (window.__env ? '<div class="pic env">' + window.__env() + '</div>' : '')) + '</div>' : '') + '</li>';
      }).join('') + '</ul></section>';
  }
  function listHTML() {
    var tm = sn(term.trim()), list = DB.topics, qn = 0;
    if (tm.length >= 2) {
      list = DB.topics.filter(function (t) { return tIndex(t).indexOf(tm) >= 0 || matchQs(tm, t.id).length > 0; });
      qn = matchQs(tm).length;
      if (!list.length) return '<p class="sub" style="text-align:center">ما لقينا والو. جرّب كلمة خرى.</p>';
      return '<button class="btn full" type="button" data-act="searchgo">ابدا ' + qn + ' سؤال فيهم «' + esc(term.trim()) + '»</button>' + secBlock('Grammatik', list, tm) + secBlock('Lektionen', list, tm) + secBlock('Vokabular', list, tm);
    }
    return ['Grammatik', 'Lektionen', 'Vokabular'].map(function (sec) {
      var tps = list.filter(function (t) { return t.sec === sec; }), n = tps.reduce(function (x, t) { return x + t.c; }, 0), open = curSec === sec, c = SECC[sec];
      return '<div class="fold-w"><button class="fold f-' + c + '" type="button" data-act="fold" data-sec="' + sec + '" aria-expanded="' + open + '"><span class="ft"><b>' + sec + '</b> <small class="inc">(غير مكتمل)</small></span>' +
        '<span class="fm">' + tps.length + ' مواضيع · ' + n + ' سؤال</span><span class="fa" aria-hidden="true">' + (open ? '▴' : '▾') + '</span></button>' + (open ? '<input class="srch ssrch" id="ssrch" data-sec="' + sec + '" type="search" placeholder="🔎 قلّب فدروس ' + sec + ' (مثلا: ' + SSEX[sec] + ')" value="' + esc(secTerm[sec]) + '" autocomplete="off" aria-label="بحث فـ ' + sec + '"><div id="sres">' + secSearchHTML(sec) + '</div>' : '') + '</div>';
    }).join('');
  }
  function focusTopic(id) {
    var t = TP[id]; if (!t || !$('#tl')) return;
    curSec = t.sec; $('#tl').innerHTML = listHTML();
    var bt = $('#tl').querySelector('[data-act="topic"][data-id="' + id + '"]'); if (!bt) return;
    var row = bt.closest('.trow'); if (!row) return;
    row.scrollIntoView({ block: 'center' }); row.classList.add('tflash');
    setTimeout(function () { row.classList.remove('tflash'); }, 2500);
  }
  function home() {
    view = 'a1'; S = null; stopTimer();
    var nb = nBank(), nt = nToday(), total = DB.questions.length, counts = [20, 50, 100, 'all'];
    app.innerHTML =
      '<div class="navrow"><button class="btn ghost sm" type="button" data-act="levels">← المستويات</button><span class="lvbadge">A1</span></div>' +
      '<header class="top"><span class="kicker">Deutsch A1</span><h1>Das große <span class="swipe">Quiz</span></h1>' +
      '<p class="sub">' + total + ' سؤال · ' + DB.topics.length + ' موضوع · تصحيح فوري بالدارجة</p></header>' +
      '<div class="card set"><div><p class="lab">شحال د الأسئلة فكل جلسة</p><div class="seg" role="group" aria-label="عدد الأسئلة">' +
      counts.map(function (c) { return '<button type="button" data-act="count" data-n="' + c + '" aria-pressed="' + (String(settings.count) === String(c)) + '">' + (c === 'all' ? 'الكل' : c) + '</button>'; }).join('') +
      '</div></div><div class="chks"><label class="chk"><input type="checkbox" id="shuf"' + (settings.shuffle ? ' checked' : '') + '><span>ترتيب عشوائي</span></label>' +
      '<label class="chk"><input type="checkbox" id="tmo"' + (settings.timer ? ' checked' : '') + '><span>التايمر ⏱</span></label>' +
      '<label class="chk"><input type="checkbox" id="dhk"' + (settings.dhikr ? ' checked' : '') + '><span>الأذكار 📿</span></label></div>' +
      '<div class="bigs"><button class="btn full" type="button" data-act="all">الكويز الشامل (كلشي)</button>' +
      '<button class="btn ghost" type="button" data-act="exam">📝 امتحان (20 سؤال)</button>' +
      '<button class="btn ghost' + (nb ? '' : ' dim') + '" type="button" data-act="bank"' + (nb ? '' : ' disabled') + '>🔁 راجع غلطاتي (' + nb + ')</button>' +
      '<button class="btn ghost' + (nt ? '' : ' dim') + '" type="button" data-act="today"' + (nt ? '' : ' disabled') + '>📅 مراجعة اليوم (' + nt + ')</button>' +
      '<button class="btn ghost" type="button" data-act="ach">🏆 الإنجازات (' + Object.keys(ach).length + '/' + ACH.length + ')</button></div></div>' +
      '<input class="srch" id="srch" type="search" placeholder="🔎 قلّب على موضوع أو كلمة (مثلا: Akkusativ، Banane، mein)" value="' + esc(term) + '" autocomplete="off" aria-label="بحث">' +
      '<div id="tl" class="tl">' + listHTML() + '</div>';
  }

  /* ---------- events ---------- */
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b || !DB) return;
    var a = b.dataset.act, y;
    if (a === 'a1' || a === 'home') { sessClear(); newSeen = NEWID; store.set('dq-newseen', NEWID); home(); }
    else if (a === 'backlist') { var bid = S && TP[S.label] ? S.label : null; sessClear(); newSeen = NEWID; store.set('dq-newseen', NEWID); home(); if (bid) focusTopic(bid); }
    else if (a === 'levels') levels();
    else if (a === 'count') { settings.count = b.dataset.n === 'all' ? 'all' : +b.dataset.n; saveAll(); y = window.pageYOffset; home(); window.scrollTo(0, y); }
    else if (a === 'fold') { curSec = curSec === b.dataset.sec ? null : b.dataset.sec; $('#tl').innerHTML = listHTML(); var fb = $('#tl').querySelector('.fold[data-sec="' + b.dataset.sec + '"]'); if (fb && curSec) fb.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    else if (a === 'notes') { seeT(b.dataset.id); openNotes[b.dataset.id] = !openNotes[b.dataset.id]; y = window.pageYOffset; $('#tl').innerHTML = listHTML(); window.scrollTo(0, y); }
    else if (a === 'all') start(DB.questions, 'all');
    else if (a === 'sec') start(DB.questions.filter(function (q) { return TP[q.tp].sec === b.dataset.sec; }), b.dataset.sec);
    else if (a === 'topic') { seeT(b.dataset.id); start(DB.questions.filter(function (q) { return q.tp === b.dataset.id; }), b.dataset.id); }
    else if (a === 'searchgo') start(matchQs(sn(term.trim())), 'search');
    else if (a === 'bank') startBank();
    else if (a === 'exam') start(DB.questions, 'exam', { exam: true });
    else if (a === 'again') { if (S.label === 'exam') start(DB.questions, 'exam', { exam: true }); else start(S.pool, S.label); }
    else if (a === 'wrongs') { var w = S.wrong.map(function (x) { return x.q; }); start(w, 'wrongs', { whole: true }); }
    else if (a === 'ach') achScreen();
    else if (a === 'today') todayScreen();
    else if (a === 'todayall' || a === 'todaywrong') startToday(a === 'todaywrong');
  });
  app.addEventListener('change', function (e) {
    if (e.target.id === 'shuf') { settings.shuffle = e.target.checked; saveAll(); }
    if (e.target.id === 'tmo') { settings.timer = e.target.checked; saveAll(); }
    if (e.target.id === 'dhk') { settings.dhikr = e.target.checked; saveAll(); dhikrTick(true); }
  });
  var srchT = null;
  app.addEventListener('input', function (e) {
    if (e.target.id === 'ssrch') {
      var sc = e.target.dataset.sec; secTerm[sc] = e.target.value; clearTimeout(srchT);
      srchT = setTimeout(function () {
        var el = $('#sres'); if (!el) return; el.innerHTML = secSearchHTML(sc);
        var mk = el.querySelector('mark.shl'); if (mk) mk.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }, 180);
      return;
    }
    if (e.target.id !== 'srch') return;
    term = e.target.value; clearTimeout(srchT);
    srchT = setTimeout(function () { var el = $('#tl'); if (el) el.innerHTML = listHTML(); }, 180);
  });

  /* ---------- session ---------- */
  function pickQs(pool, n, sh) {
    var by = {}, order = [];
    pool.forEach(function (q) { if (!by[q.tp]) { by[q.tp] = []; order.push(q.tp); } by[q.tp].push(q); });
    if (sh) { order = shuffle(order); order.forEach(function (t) { by[t] = shuffle(by[t]); }); }
    var out = [], i = 0;
    while (out.length < n) {
      var any = false;
      order.forEach(function (t) { if (out.length < n && by[t][i]) { out.push(by[t][i]); any = true; } });
      if (!any) break; i++;
    }
    return out;
  }
  // questions you got wrong come back more often: make sure ~25% of a session are due-for-review ones
  function inject(qs, pool, n) {
    var revs = shuffle(pool.filter(function (q) { return bank[q.id]; })).sort(function (a, b) { return bank[a.id].b - bank[b.id].b; });
    var want = Math.min(revs.length, Math.ceil(n * 0.25)), have = qs.filter(function (q) { return bank[q.id]; }).length;
    if (have >= want) return qs;
    var add = revs.filter(function (q) { return qs.indexOf(q) < 0; }).slice(0, want - have);
    add.forEach(function (q) {
      for (var i = qs.length - 1; i >= 0; i--) { if (!bank[qs[i].id]) { qs[i] = q; break; } }
    });
    return qs;
  }
  /* ---------- time spent today (counts only while a quiz question screen is open and visible) ---------- */
  var DAY = store.get('dq-day', { d: '', s: 0 }), dayLast = Date.now(), dayN = 0;
  function dayKey() { var n = new Date(); return n.getFullYear() + '-' + (n.getMonth() + 1) + '-' + n.getDate(); }
  function dayFmt(s) { s = Math.floor(s); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60, p = function (n) { return (n < 10 ? '0' : '') + n; }; return (h ? h + ':' + p(m) : m) + ':' + p(x); }
  function dayShow() { var el = $('#dayt'); if (el) el.textContent = '🕐 ' + dayFmt(DAY.s); }
  function daySave() { store.set('dq-day', DAY); }
  function dayRoll() { var k = dayKey(); if (DAY.d !== k) { DAY = { d: k, s: 0 }; daySave(); } }
  function dayTick() {
    var now = Date.now(), dt = Math.min((now - dayLast) / 1000, 5); dayLast = now;
    dayRoll();
    if (document.hidden || !document.getElementById('qb')) { dayShow(); return; }
    DAY.s += dt; dayShow(); if (++dayN % 10 === 0) daySave();
  }
  (function () { var d = document.createElement('div'); d.id = 'dayt'; d.className = 'dayt'; d.title = 'وقت اليوم'; d.setAttribute('dir', 'ltr'); document.body.appendChild(d); })();
  dayRoll(); dayShow(); setInterval(dayTick, 1000);
  document.addEventListener('visibilitychange', function () { dayLast = Date.now(); if (document.hidden) daySave(); });
  window.addEventListener('pagehide', daySave);
  /* ---------- resume an unfinished session after a reload (within 30 days) ---------- */
  var SESS_MAX = 30 * 24 * 60 * 60 * 1000;
  function sessSave() {
    if (!S || S.i >= S.qs.length) return;
    var ids = function (a) { return a.map(function (q) { return q.id; }); };
    store.set('dq-sess', { t: Date.now(), label: S.label, exam: S.exam, i: S.i, score: S.score, streak: S.streak, maxStreak: S.maxStreak || 0, mem: S.mem, fast: S.fast,
      qs: ids(S.qs), pool: S.pool.length === DB.questions.length ? 'ALL' : ids(S.pool), wrong: S.wrong.map(function (w) { return { id: w.q.id, ans: w.ans }; }), per: S.per, times: S.times });
  }
  function sessClear() { try { localStorage.removeItem('dq-sess'); } catch (e) {} }
  function sessRestore() {
    if (S) return;
    var s = store.get('dq-sess', null);
    if (!s || !s.qs || Date.now() - s.t > SESS_MAX) { sessClear(); return; }
    var m = {}; DB.questions.forEach(function (q) { m[q.id] = q; });
    var get = function (id) { return m[id]; }, qs = s.qs.map(get);
    if (qs.some(function (q) { return !q; }) || s.i >= qs.length) { sessClear(); return; }
    var pool = s.pool === 'ALL' ? DB.questions : s.pool.map(get).filter(Boolean);
    S = { pool: pool, label: s.label, qs: qs, i: s.i, score: s.score, wrong: (s.wrong || []).filter(function (w) { return m[w.id]; }).map(function (w) { return { q: m[w.id], ans: w.ans }; }), per: s.per || {}, done: false, streak: s.streak || 0,
      exam: !!s.exam, times: s.times || [], mem: s.mem || 0, fast: s.fast || 0, maxStreak: s.maxStreak || 0, newAch: [], cur: null };
    quiz();
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) sessSave(); });
  window.addEventListener('pagehide', sessSave);
  function start(pool, label, o) {
    o = o || {};
    if (!pool.length) return;
    var n = o.exam ? Math.min(20, pool.length) : (o.whole || settings.count === 'all') ? pool.length : Math.min(+settings.count, pool.length);
    var qs = pickQs(pool, n, o.exam ? true : settings.shuffle);
    if (!o.exam && !o.whole) qs = inject(qs, pool, n);
    qs = (o.exam || settings.shuffle) ? shuffle(qs) : qs.sort(function (a, b) { return a._i - b._i; });
    S = { pool: pool, label: label, qs: qs, i: 0, score: 0, wrong: [], per: {}, done: false, streak: 0, exam: !!o.exam, times: [], mem: 0, fast: 0, maxStreak: 0, newAch: [], cur: null };
    quiz(); window.scrollTo(0, 0);
  }
  function startBank() {
    var qs = DB.questions.filter(function (q) { return bank[q.id]; });
    if (!qs.length) return;
    qs = shuffle(qs).sort(function (a, b) { return bank[a.id].b - bank[b.id].b; });
    var n = settings.count === 'all' ? qs.length : Math.min(+settings.count, qs.length);
    S = { pool: qs, label: 'bank', qs: shuffle(qs.slice(0, n)), i: 0, score: 0, wrong: [], per: {}, done: false, streak: 0, exam: false, times: [], mem: 0, fast: 0, maxStreak: 0, newAch: [], cur: null };
    quiz(); window.scrollTo(0, 0);
  }
  function quiz() {
    app.innerHTML = '<div class="qtop"><button class="btn ghost sm" type="button" data-act="backlist">← الرئيسية</button>' +
      '<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="' + S.qs.length + '" aria-valuenow="0"><span id="bar"></span></div>' +
      '<div class="stat"><span id="tmr" class="tmr' + '"' + (settings.timer ? '' : ' hidden') + '></span><span id="cnt"></span><span id="scr"></span></div></div><article class="card" id="qcard"></article>';
    show();
  }
  function counters() {
    $('#cnt').innerHTML = '<b>' + Math.min(S.i + 1, S.qs.length) + '</b> / ' + S.qs.length;
    scoreHTML();
    $('#bar').style.width = (S.i / S.qs.length * 100) + '%';
    $('.meter').setAttribute('aria-valuenow', S.i);
  }
  function scoreHTML() { $('#scr').innerHTML = (S.streak >= 3 ? '<span class="stk">🔥 ' + S.streak + '</span> ' : '') + (S.exam ? '' : '✓ <b>' + S.score + '</b>'); }
  function show() {
    var q = S.qs[S.i]; if (!q) return results();
    S.done = false; S.cur = q;
    var tp = TP[q.tp], card = $('#qcard');
    card.className = 'card sec-' + SECC[tp.sec];
    card.innerHTML = '<div class="crumb"><span class="sec">' + tp.sec + (S.exam ? ' · امتحان' : '') + '</span><span class="tp">' + esc(tp.title) + (bank[q.id] && !S.exam ? ' <span class="rev">🔁 مراجعة</span>' : '') + '</span><span class="arg">' + esc(tp.ar) + '</span></div>' +
      '<div id="qb"></div><div id="fb" aria-live="polite"></div><div id="nav"></div>';
    counters(); startTimer(); sessSave(); dayShow();
    R[q.t](q, $('#qb'));
  }
  function settle(q, ok, ans) {
    if (S.done) return; S.done = true;
    var secs = (Date.now() - S.t0) / 1000; stopTimer(); if (settings.timer) tmShow(secs);
    S.times.push(secs);
    stats.ans++; if (ok) { stats.ok++; if (secs <= 10) { stats.fast++; S.fast++; } }
    S.streak = ok ? S.streak + 1 : 0; if (S.streak > (S.maxStreak || 0)) S.maxStreak = S.streak; if (S.streak > stats.bestStreak) stats.bestStreak = S.streak;
    if (ok) {
      S.score++;
      if (bank[q.id]) { bank[q.id].b++; if (bank[q.id].b >= 3) { delete bank[q.id]; stats.mem++; S.mem++; } }
    } else { S.wrong.push({ q: q, ans: ans }); bank[q.id] = { b: 0 }; }
    var p = S.per[q.tp] || (S.per[q.tp] = { c: 0, n: 0 }); p.n++; if (ok) p.c++;
    todayRoll(); TODAY.r[q.id] = ok ? 1 : 0; store.set('dq-today', TODAY);
    saveAll();
    var fb = $('#fb'), sp = '';
    if (S.exam) { fb.className = 'fb'; fb.innerHTML = '<strong>تسجّل الجواب ✓</strong>'; }
    else {
      fb.className = 'fb ' + (ok ? 'ok' : 'no');
      fb.innerHTML = '<strong>' + (ok ? OKS[Math.floor(Math.random() * OKS.length)] : 'راك غالط أ ولد عمي') + '</strong>' +
        (ok ? '' : '<p>الجواب الصحيح: <bdi class="ans" dir="auto">' + esc(ans) + '</bdi></p>') + '<p>' + fmt(q.y) + '</p>' + sp;
    }
    var last = S.i === S.qs.length - 1;
    $('#nav').innerHTML = (q.tr2 ? '<p class="mean" dir="rtl"><b>المعنى:</b> ' + fmt(q.tr2) + '</p>' : '') + '<div class="row"><button class="btn" id="next" type="button">' + (last ? 'شوف النتيجة' : 'السؤال الجاي') + '</button></div>';
    var nx = $('#next'); nx.addEventListener('click', function () { S.i++; show(); window.scrollTo(0, 0); });
    scoreHTML(); checkAch();
    nx.focus({ preventScroll: true });
    (function () {
      function go() {
        try {
          var vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight, r = nx.getBoundingClientRect();
          var need = r.bottom - (vh - 110);
          if (need > 4) window.scrollBy({ top: need, left: 0, behavior: 'smooth' });
        } catch (e) { try { nx.scrollIntoView(false); } catch (e2) {} }
      }
      setTimeout(go, 120); setTimeout(go, 600);
    })();
  }

  function todayQs() { todayRoll(); var m = {}; DB.questions.forEach(function (q) { m[q.id] = q; }); return Object.keys(TODAY.r).filter(function (id) { return m[id]; }).map(function (id) { return { q: m[id], ok: TODAY.r[id] === 1 }; }); }
  function todayScreen() {
    view = 'today';
    var L = todayQs(), okn = L.filter(function (x) { return x.ok; }).length, no = L.length - okn;
    app.innerHTML = '<div class="navrow"><button class="btn ghost sm" type="button" data-act="home">← الرئيسية</button><span class="lvbadge">📅</span></div>' +
      '<header class="top"><h1>مراجعة اليوم</h1><p class="sub">' + L.length + ' سؤال جاوبتي عليهم اليوم · <span class="tok">✓ ' + okn + '</span> · <span class="tno">✗ ' + no + '</span></p></header>' +
      '<div class="bigs"><button class="btn" type="button" data-act="todayall"' + (L.length ? '' : ' disabled') + '>🔁 راجع كلشي (' + L.length + ')</button>' +
      '<button class="btn ghost' + (no ? '' : ' dim') + '" type="button" data-act="todaywrong"' + (no ? '' : ' disabled') + '>❌ راجع الغلطات (' + no + ')</button></div>' +
      '<ul class="tdl">' + L.slice().reverse().map(function (x) {
        var q = x.q, txt = q.t === 'match' ? 'ربط الكلمات' : q.t === 'ord' ? 'ترتيب الجملة' : plain(q.q);
        return '<li class="' + (x.ok ? 'ok' : 'no') + '"><span class="ic" aria-label="' + (x.ok ? 'صحيح' : 'غلط') + '">' + (x.ok ? '✓' : '✗') + '</span><span class="tt">' + esc(TP[q.tp].title) + '</span><span class="tq" dir="auto">' + esc(txt) + '</span></li>';
      }).join('') + '</ul>';
    window.scrollTo(0, 0);
  }
  function startToday(onlyWrong) {
    var L = todayQs().filter(function (x) { return !onlyWrong || !x.ok; }).map(function (x) { return x.q; });
    if (!L.length) return;
    start(L, 'today', { whole: true });
  }
  function achScreen() {
    view = 'ach';
    app.innerHTML = '<div class="navrow"><button class="btn ghost sm" type="button" data-act="home">← الرئيسية</button><span class="lvbadge">🏆</span></div>' +
      '<header class="top"><h1>الإنجازات</h1><p class="sub">' + Object.keys(ach).length + ' من ' + ACH.length + ' · أحسن سلسلة 🔥 ' + stats.bestStreak + ' · جاوبتي على ' + stats.ans + ' سؤال</p></header>' +
      '<div class="ach">' + ACH.map(function (a) { return '<div class="a' + (ach[a.id] ? '' : ' off') + '"><div class="ic">' + a.ic + '</div><b>' + a.t + '</b><div class="sub">' + a.d + '</div></div>'; }).join('') + '</div>';
    window.scrollTo(0, 0);
  }
