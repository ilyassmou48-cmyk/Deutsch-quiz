
  /* ---------- renderers ---------- */
  var R = {};
  function clockHTML(t) {
    var p = t.split(':'), h = +p[0], m = +p[1], tk = '';
    for (var i = 0; i < 60; i++) {
      var a = i * 6 * Math.PI / 180, big = i % 5 === 0, r1 = big ? 80 : 86;
      tk += '<line x1="' + (100 + r1 * Math.sin(a)).toFixed(1) + '" y1="' + (100 - r1 * Math.cos(a)).toFixed(1) + '" x2="' + (100 + 91 * Math.sin(a)).toFixed(1) + '" y2="' + (100 - 91 * Math.cos(a)).toFixed(1) + '" stroke="var(--ink)" stroke-width="' + (big ? 3.5 : 1.2) + '"/>';
    }
    function hand(deg, len, w) { var a = deg * Math.PI / 180; return '<line x1="100" y1="100" x2="' + (100 + len * Math.sin(a)).toFixed(1) + '" y2="' + (100 - len * Math.cos(a)).toFixed(1) + '" stroke="var(--ink)" stroke-width="' + w + '" stroke-linecap="round"/>'; }
    return '<div class="clockbox"><svg viewBox="0 0 200 200" role="img" aria-label="ساعة تناظرية تشير إلى ' + t + '"><circle cx="100" cy="100" r="95" fill="var(--card)" stroke="var(--ink)" stroke-width="6"/>' + tk +
      hand(((h % 12) + m / 60) * 30, 48, 8) + hand(m * 6, 76, 5) + '<circle cx="100" cy="100" r="6" fill="var(--rule)"/></svg><div class="dig">' + t + '</div></div>';
  }


  var ENVP = { // key: [x, y, w, h] highlight boxes on the 360x230 envelope
    vorname: [23, 108, 56, 22], nachname: [82, 108, 72, 22], strasse: [23, 136, 128, 22], hausnummer: [152, 136, 26, 22], stadt: [246, 160, 58, 22], plz: [23, 182, 58, 22], land: [246, 182, 78, 22], briefmarke: [294, 76, 48, 38]
  };
  function envHTML(hl) {
    var o = '<svg class="env" viewBox="0 0 360 230" role="img" aria-label="ظرف فيه عنوان: Ilyass Moumen، Bahnhofstraße 15، Oujda، 60000، Marokko">';
    if (hl && ENVP[hl]) { var b = ENVP[hl]; o += '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="4" fill="#fde047" opacity=".75"/>'; }
    o += '<polygon points="10,70 180,10 350,70" fill="var(--card)" stroke="var(--rule)" stroke-width="2" stroke-linejoin="round"' + (hl === 'umschlag' ? ' style="stroke:#d4a600;stroke-width:5"' : '') + '/>' +
      '<rect x="10" y="70" width="340" height="140" rx="3" fill="var(--card)" stroke="var(--rule)" stroke-width="2"' + (hl === 'umschlag' ? ' style="stroke:#d4a600;stroke-width:5"' : '') + '/>';
    if (hl && ENVP[hl]) { var c = ENVP[hl]; o += '<rect x="' + c[0] + '" y="' + c[1] + '" width="' + c[2] + '" height="' + c[3] + '" rx="4" fill="#fde047" opacity=".75"/>'; }
    o += '<rect x="298" y="80" width="40" height="32" fill="#fffdf2" stroke="var(--rule)" stroke-width="2" stroke-dasharray="3 2"/><circle cx="318" cy="96" r="9" fill="none" stroke="var(--rule)" stroke-width="2"/><path d="M312 96 H324 M318 90 V102" stroke="var(--rule)" stroke-width="1.5"/>' +
      '<g font-family="Bricolage Grotesque, system-ui, sans-serif" font-size="17" fill="var(--ink)" direction="ltr">' +
      '<text x="26" y="125" textLength="50" lengthAdjust="spacingAndGlyphs">Ilyass</text><text x="85" y="125" textLength="66" lengthAdjust="spacingAndGlyphs">Moumen</text>' +
      '<text x="26" y="153" textLength="124" lengthAdjust="spacingAndGlyphs">Bahnhofstraße</text><text x="155" y="153" textLength="20" lengthAdjust="spacingAndGlyphs">15</text>' +
      '<text x="250" y="177" textLength="52" lengthAdjust="spacingAndGlyphs">Oujda</text><text x="26" y="199" textLength="52" lengthAdjust="spacingAndGlyphs">60000</text><text x="250" y="199" textLength="72" lengthAdjust="spacingAndGlyphs">Marokko</text></g></svg>';
    return o;
  }
  window.__env = function () { return envHTML(''); };
  function picHTML(q) { if (q.env) return '<div class="pic env">' + envHTML(q.env) + '</div>'; if (q.im && DB.images && DB.images[q.im]) return '<div class="pic photo"><img src="' + DB.images[q.im] + '" alt=""></div>'; return q.img ? '<div class="pic" aria-hidden="true">' + q.img + '</div>' : ''; }

  R.mcq = function (q, box) {
    var opts = shuffle(q.o.map(function (x, i) { return { x: x, i: i }; }));
    var short = q.o.length <= 4 && q.o.every(function (x) { return x.length <= 16; });
    box.innerHTML = (q.clock ? clockHTML(q.clock) : '') + picHTML(q) + '<p class="q" dir="auto">' + fmt(q.q) + '</p><div class="opts' + (short ? ' two' : '') + '">' +
      opts.map(function (o) { return '<button type="button" class="opt" data-i="' + o.i + '"><span dir="auto">' + esc(o.x) + '</span></button>'; }).join('') + '</div>';
    var bs = box.querySelectorAll('.opt');
    each(bs, function (b) {
      b.addEventListener('click', function () {
        if (S.done) return;
        var ok = b.dataset.i === '0';
        each(bs, function (x) { x.disabled = true; if (!S.exam && x.dataset.i === '0') x.classList.add('ok'); });
        if (S.exam) b.classList.add('sel'); else if (!ok) b.classList.add('no');
        settle(q, ok, q.o[0]);
      });
    });
  };

  R.tf = function (q, box) {
    box.innerHTML = '<p class="q" dir="auto">' + fmt(q.q) + '</p><div class="opts two tfb"><button type="button" class="opt" data-v="1">صحيح</button><button type="button" class="opt" data-v="0">غلط</button></div>';
    var bs = box.querySelectorAll('.opt'), want = q.a ? '1' : '0';
    each(bs, function (b) {
      b.addEventListener('click', function () {
        if (S.done) return;
        var ok = b.dataset.v === want;
        each(bs, function (x) { x.disabled = true; if (!S.exam && x.dataset.v === want) x.classList.add('ok'); });
        if (S.exam) b.classList.add('sel'); else if (!ok) b.classList.add('no');
        settle(q, ok, q.a ? 'صحيح' : 'غلط');
      });
    });
  };

  R.fill = function (q, box) {
    var parts = q.q.split('___');
    if (parts.length > 1 && (parts[0].match(/\{\{/g) || []).length > (parts[0].match(/\}\}/g) || []).length) { parts[0] += '}}'; parts[1] = '{{' + parts[1]; }
    box.innerHTML = picHTML(q) + '<p class="sent" dir="auto">' + fmt(parts[0]) + '<span class="blank" id="blank">&nbsp;&nbsp;&nbsp;</span>' + fmt(parts.slice(1).join('___')) + '</p>' + (q.tr ? '<p class="tr" dir="rtl">' + fmt(q.tr) + '</p>' : '') +
      (q.h ? '<p class="hint" dir="auto">' + esc(q.h) + '</p>' : '') +
      '<input class="inp" id="inp" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="الجواب">' +
      '<div class="chars">' + ['ä', 'ö', 'ü', 'ß'].map(function (c) { return '<button type="button" class="chr" data-c="' + c + '" aria-label="' + c + '">' + c + '</button>'; }).join('') + '</div>' +
      '<div class="row"><button class="btn" id="chk" type="button">تحقق</button></div>';
    var inp = $('#inp');
    each(box.querySelectorAll('.chr'), function (b) {
      b.addEventListener('click', function () {
        var s = inp.selectionStart == null ? inp.value.length : inp.selectionStart, e = inp.selectionEnd == null ? s : inp.selectionEnd;
        inp.value = inp.value.slice(0, s) + b.dataset.c + inp.value.slice(e); inp.focus(); inp.setSelectionRange(s + 1, s + 1);
      });
    });
    function check() {
      if (S.done) return;
      if (!inp.value.trim()) { inp.focus(); return; }
      var cn = function (t) { return t.replace(/[.,!?;:]/g, ' ').replace(/\s+/g, ' ').trim(); };
      var ok = q.cs ? q.a.some(function (x) { return cn(x) === cn(inp.value); }) : q.a.some(function (x) { return norm(x) === norm(inp.value); });
      inp.disabled = true; $('#chk').disabled = true;
      each(box.querySelectorAll('.chr'), function (b) { b.disabled = true; });
      var bl = $('#blank'); bl.textContent = (ok || S.exam) ? inp.value.trim() : q.a[0]; if (!S.exam) bl.classList.add(ok ? 'ok' : 'no');
      settle(q, ok, q.a[0]);
    }
    $('#chk').addEventListener('click', check);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    inp.focus({ preventScroll: true });
  };

  R.ord = function (q, box) {
    var first = q.w[0], rest = q.w.slice(1), order = shuffle(rest.map(function (_, i) { return i; })), placed = [], locked = false;
    if (rest.length > 1 && order.every(function (v, i) { return v === i; })) order = order.slice().reverse();
    box.innerHTML = '<p class="q">رتّب الكلمات باش تجيب جملة صحيحة. الكلمة الأولى معروفة.</p>' + (q.tr ? '<p class="tr" dir="rtl">' + fmt(q.tr) + '</p>' : '') + '<div class="line" id="line"></div><div class="pool" id="pool"></div>' +
      '<div class="row"><button class="btn" id="chk" type="button" disabled>تحقق</button><button class="btn ghost" id="clr" type="button">مسح</button></div>';
    function draw() {
      $('#line').innerHTML = '<span class="chip fixed">' + esc(first) + '</span>' + placed.map(function (i) { return '<button type="button" class="chip" data-i="' + i + '"' + (locked ? ' disabled' : '') + '>' + esc(rest[i]) + '</button>'; }).join('');
      $('#pool').innerHTML = order.filter(function (i) { return placed.indexOf(i) < 0; }).map(function (i) { return '<button type="button" class="chip" data-i="' + i + '"' + (locked ? ' disabled' : '') + '>' + esc(rest[i]) + '</button>'; }).join('');
      $('#chk').disabled = locked || placed.length !== rest.length;
      each($('#line').querySelectorAll('button.chip'), function (b) { b.addEventListener('click', function () { placed.splice(placed.indexOf(+b.dataset.i), 1); draw(); }); });
      each($('#pool').querySelectorAll('button.chip'), function (b) { b.addEventListener('click', function () { placed.push(+b.dataset.i); draw(); }); });
    }
    $('#clr').addEventListener('click', function () { if (!locked) { placed = []; draw(); } });
    $('#chk').addEventListener('click', function () {
      var got = [first].concat(placed.map(function (i) { return rest[i]; })).join(' '), want = q.w.join(' ');
      locked = true; $('#clr').disabled = true; draw(); settle(q, got === want, want);
    });
    draw();
  };

  R.match = function (q, box) {
    var left = q.p.map(function (x, i) { return { t: x[0], i: i }; }), right = shuffle(q.p.map(function (x, i) { return { t: x[1], i: i }; }));
    var sel = null, done = 0, mist = 0;
    box.innerHTML = '<p class="q">ربط الكلمات: ضغط على كلمة من هنا وكلمة من هنا.</p><div class="mcols"><div class="col" id="cl">' +
      left.map(function (o) { return '<button type="button" class="mb l" data-i="' + o.i + '">' + esc(o.t) + '</button>'; }).join('') + '</div><div class="col" id="cr">' +
      right.map(function (o) { return '<button type="button" class="mb r" data-i="' + o.i + '"><span dir="auto">' + esc(o.t) + '</span></button>'; }).join('') + '</div></div>';
    var L = box.querySelectorAll('.mb.l'), Rr = box.querySelectorAll('.mb.r');
    each(L, function (b) {
      b.addEventListener('click', function () {
        if (S.done || b.classList.contains('ok')) return;
        each(L, function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); sel = b;
      });
    });
    each(Rr, function (b) {
      b.addEventListener('click', function () {
        if (S.done || b.classList.contains('ok') || !sel) return;
        if (sel.dataset.i === b.dataset.i) {
          sel.classList.remove('sel'); sel.classList.add('ok'); b.classList.add('ok'); sel = null; done++;
          if (done === q.p.length) settle(q, mist === 0, q.p.map(function (x) { return x[0] + ' = ' + x[1]; }).join(' · '));
        } else {
          mist++; b.classList.add('no'); var s = sel; sel = null; s.classList.remove('sel'); s.classList.add('no');
          setTimeout(function () { b.classList.remove('no'); s.classList.remove('no'); }, 600);
        }
      });
    });
  };

  /* ---------- results ---------- */
  function results() {
    sessClear();
    var n = S.qs.length, p = Math.round(S.score / n * 100);
    stopTimer();
    if (S.exam) { stats.exams++; if (p > stats.bestExam) stats.bestExam = p; }
    if (!S.exam) Object.keys(S.per).forEach(function (t) { var r = S.per[t]; if (r.n >= Math.min(5, TP[t].c)) { var v = Math.round(r.c / r.n * 100); if (!(best[t] >= v)) best[t] = v; } });
    saveAll(); checkAch();
    var avg = S.times.length ? S.times.reduce(function (a, b) { return a + b; }, 0) / S.times.length : 0;
    var tstat = settings.timer ? '<div class="tstats"><span>⏱ المعدل: <b>' + avg.toFixed(1) + 's</b></span><span>⚡ فأقل من 10s: <b>' + S.times.filter(function (x) { return x <= 10; }).length + '</b></span><span>🔥 أحسن سلسلة: <b>' + S.maxStreak + '</b></span></div>' : '<div class="tstats"><span>🔥 أحسن سلسلة: <b>' + S.maxStreak + '</b></span></div>';
    var memo = S.mem ? '<p class="msg" style="margin-top:8px">🧠 حفظتي ' + S.mem + ' سؤال كنتي كتغلط فيهم</p>' : '';
    var achs = S.newAch && S.newAch.length ? '<p class="msg" style="margin-top:8px">🏆 ' + S.newAch.map(function (a) { return a.ic + ' ' + a.t; }).join(' · ') + '</p>' : '';
    var stars = (!S.exam && TP[S.label]) ? '<p class="msg" style="margin-top:8px">' + starsHTML(S.label) + '</p>' : '';
    var msg = p >= 90 ? 'ممتاز! الموضوع ديالك.' : p >= 70 ? 'مزيان بزاف، شوية د المراجعة وصافي.' : p >= 50 ? 'كتقدّم مزيان، عاود الغلطات.' : 'ما تخافش، عاود وغادي تتحسن.';
    var per = Object.keys(S.per).sort(function (a, b) { return DB.topics.indexOf(TP[a]) - DB.topics.indexOf(TP[b]); }).map(function (t) {
      var r = S.per[t], v = Math.round(r.c / r.n * 100);
      return '<div class="r"><div class="h"><span>' + esc(TP[t].title) + '</span><span>' + r.c + ' / ' + r.n + '</span></div><div class="bar' + (v < 60 ? ' low' : '') + '"><span style="width:' + v + '%"></span></div></div>';
    }).join('');
    var miss = S.wrong.length ? '<h3>الغلطات ديالك</h3><ul class="miss">' + S.wrong.map(function (w) {
      var q = w.q, txt = q.t === 'match' ? 'ربط الكلمات' : q.t === 'ord' ? 'ترتيب الجملة' : plain(q.q);
      return '<li><span class="t">' + esc(TP[q.tp].sec + ' · ' + TP[q.tp].title) + '</span><span dir="auto">' + esc(txt) + '</span><span class="a">الجواب الصحيح: <b dir="auto">' + esc(w.ans) + '</b></span><span class="ar" style="color:var(--soft);font-size:.9rem">' + fmt(q.y) + '</span></li>';
    }).join('') + '</ul>' : '<p class="msg" style="margin-top:14px">ما غلطتي حتى فواحد! 🎯</p>';
    app.innerHTML = '<div class="qtop" style="grid-template-columns:1fr"><div class="meter"><span style="width:100%"></span></div></div><article class="card"><div class="score">' + S.score + '<small> / ' + n + '</small></div><p class="msg">' + (S.exam ? '📝 امتحان · ' : '') + p + '% · ' + msg + '</p>' +
      tstat + memo + achs + stars + '<div class="pt">' + per + '</div>' + miss +
      '<div class="row">' + (S.wrong.length ? '<button class="btn" type="button" data-act="wrongs">عاود غير الغلطات</button>' : '') +
      '<button class="btn ' + (S.wrong.length ? 'ghost' : '') + '" type="button" data-act="again">عاود بأسئلة جداد</button><button class="btn ghost" type="button" data-act="home">الرئيسية</button>' + (TP[S.label] ? '<button class="btn ghost" type="button" data-act="backlist">↩ رجع للدروس</button>' : '') + '</div></article>';
    window.scrollTo(0, 0);
  }

  /* سطور عربية فيها كلمات ألمانية: ترتيب صحيح (من اليمين لليسار) */
  (function () {
    var AR = /[\u0600-\u06FF]/, LA = /[A-Za-z]/, BLK = /^(TD|P|LI|DIV|TABLE|TR|UL|OL|BR)$/, q = false;
    function fix() {
      q = false;
      var els = app.querySelectorAll('.tnotes td, .tnotes p, .tnotes li, .tnotes div');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el.getAttribute('data-bx')) continue;
        var bad = false;
        for (var j = 0; j < el.children.length; j++) if (BLK.test(el.children[j].tagName)) { bad = true; break; }
        if (bad) continue;
        el.setAttribute('data-bx', '1');
        var t = el.textContent, m = t.match(/[A-Za-z\u0600-\u06FF]/);
        if (m && AR.test(m[0]) && LA.test(t) && window.getComputedStyle(el).direction === 'ltr') { el.setAttribute('dir', 'rtl'); el.style.textAlign = 'left'; }
      }
    }
    new MutationObserver(function () { if (!q) { q = true; window.requestAnimationFrame(fix); } }).observe(app, { childList: true, subtree: true });
  })();

  /* لوحة المفاتيح (PC): أسهم للتنقل، Enter للتأكيد، Backspace للتراجع */
  document.addEventListener('keydown', function (e) {
    if (!S || !$('#qb') || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target, k = e.key;
    if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    var nx = $('#next');
    if (S.done) {
      if ((k === 'Enter' || k === ' ') && nx && document.activeElement !== nx) { e.preventDefault(); nx.click(); }
      return;
    }
    var qb = $('#qb');
    var cands = [].slice.call(qb.querySelectorAll('.opt,.chip:not(.fixed),.mb,#chk,#clr')).filter(function (b) { return !b.disabled && !b.classList.contains('ok') && b.offsetParent !== null; });
    var cur = document.activeElement && cands.indexOf(document.activeElement) >= 0 ? document.activeElement : null;
    if (k === 'Backspace') {
      var ch = qb.querySelectorAll('#line button.chip'); if (ch.length) { e.preventDefault(); ch[ch.length - 1].click(); }
      return;
    }
    if (k === 'Enter') {
      if (cur) return;
      var ck = $('#chk'); if (ck && !ck.disabled) { e.preventDefault(); ck.click(); }
      return;
    }
    var dir = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[k];
    if (!dir || !cands.length) return;
    e.preventDefault();
    if (!cur) { cands[0].focus(); return; }
    var r0 = cur.getBoundingClientRect(), cx = r0.left + r0.width / 2, cy = r0.top + r0.height / 2, best = null, bs = 1e9;
    cands.forEach(function (c) {
      if (c === cur) return;
      var r = c.getBoundingClientRect(), dx = r.left + r.width / 2 - cx, dy = r.top + r.height / 2 - cy;
      var main = dir[0] ? dx * dir[0] : dy * dir[1], cross = dir[0] ? Math.abs(dy) : Math.abs(dx);
      if (main < 4) return;
      var sc = main + cross * 2.5; if (sc < bs) { bs = sc; best = c; }
    });
    if (best) best.focus();
  });

  load();
})();

/* phone keyboard: keep the question + input visible above the keyboard */
(function () {
  if (!window.addEventListener) return;
  var root = document.documentElement, t1, t2, t3;
  function small() { return Math.min(window.innerWidth, (window.screen && screen.width) || 9999) < 820; }
  function bring(inp) {
    try {
      var box = (inp.closest && inp.closest('.card')) || inp.parentElement; if (!box) return;
      box.style.scrollMarginTop = '10px';
      box.scrollIntoView({ block: 'start', behavior: 'smooth' });
    } catch (e) {}
  }
  document.addEventListener('focusin', function (e) {
    var el = e.target;
    if (!small() || !el || el.id !== 'inp') return;
    clearTimeout(t3); root.classList.add('kbd');
    clearTimeout(t1); clearTimeout(t2);
    t1 = setTimeout(function () { bring(el); }, 250);
    t2 = setTimeout(function () { bring(el); }, 700);
  });
  document.addEventListener('focusout', function () {
    clearTimeout(t3);
    t3 = setTimeout(function () {
      var a = document.activeElement;
      if (a && (a.id === 'inp' || (a.classList && a.classList.contains('chr')))) return;
      root.classList.remove('kbd');
    }, 400);
  });
})();
</script>
