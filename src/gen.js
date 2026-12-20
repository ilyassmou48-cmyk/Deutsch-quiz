// Helpers shared by the data files. Question schema (short keys):
//  mcq:   {t:'mcq', q, o:[correct, wrong...], y, clock?}
//  tf:    {t:'tf', q, a:true|false, y}
//  fill:  {t:'fill', q (with ___), a:[accepted...], y, h? (hint)}
//  ord:   {t:'ord', w:[words], y}
//  match: {t:'match', p:[[de, ar]...], y}
// Inline markup: **x** = highlight, {{x}} = German/LTR isolate.
var seed = 20261127;
function R() {
  seed |= 0; seed = seed + 0x6D2B79F5 | 0;
  var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
function pick(a) { return a[Math.floor(R() * a.length)]; }
function uniq(a) { var s = {}, o = []; a.forEach(function (x) { if (!s[x]) { s[x] = 1; o.push(x); } }); return o; }

// ---- German numbers (0-99) ----
var ones = ["null","eins","zwei","drei","vier","fünf","sechs","sieben","acht","neun","zehn","elf","zwölf","dreizehn","vierzehn","fünfzehn","sechzehn","siebzehn","achtzehn","neunzehn"];
var tens = ["zwanzig","dreißig","vierzig","fünfzig","sechzig","siebzig","achtzig","neunzig"];
function num(n) {
  if (n < 20) return ones[n];
  var t = Math.floor(n / 10), u = n % 10;
  return u ? (u == 1 ? "ein" : ones[u]) + "und" + tens[t - 2] : tens[t - 2];
}

// ---- vocabulary generator ----
// items: 'der Herd|الفران' (article optional) ; opts: {dar, rev, art, match}
function parseItems(lines) {
  return lines.map(function (l) {
    var p = l.split('|'), de = p[0].trim(), ar = p[1].trim();
    var m = de.match(/^(der|die|das) (.+)$/);
    return { full: de, art: m ? m[1] : null, noun: m ? m[2] : de, ar: ar };
  });
}
function distract(items, it, key, n) {
  var pool = uniq(items.filter(function (x) { return x !== it && x[key] !== it[key]; }).map(function (x) { return x[key]; }));
  return shuffle(pool).slice(0, n);
}
function vocab(lines, o) {
  var items = parseItems(lines), out = [];
  var order = shuffle(items), idx = 0;
  function next() { if (idx >= order.length) { order = shuffle(items); idx = 0; } return order[idx++]; }
  var i, it, d;
  for (i = 0; i < (o.dar || 0); i++) {
    it = next(); d = distract(items, it, 'ar', 3);
    out.push({ t: 'mcq', q: 'شنو معنى {{' + it.full + '}}؟', o: [it.ar].concat(d), y: '{{' + it.full + '}} = ' + it.ar });
  }
  for (i = 0; i < (o.rev || 0); i++) {
    it = next(); d = distract(items, it, 'full', 3);
    out.push({ t: 'mcq', q: 'كيفاش كنقولو بالألمانية: **' + it.ar + '**؟', o: [it.full].concat(d), y: it.ar + ' = {{' + it.full + '}}' });
  }
  var withArt = items.filter(function (x) { return x.art; });
  var ao = shuffle(withArt), ai = 0;
  for (i = 0; i < (o.art || 0); i++) {
    it = ao[ai++ % ao.length];
    var others = ['der', 'die', 'das'].filter(function (x) { return x !== it.art; });
    out.push({ t: 'mcq', q: 'شنو هو الـ Artikel ديال {{' + it.noun + '}} (' + it.ar + ')؟', o: [it.art].concat(others), y: '{{' + it.full + '}}' + (o.artWhy ? ' ' + o.artWhy(it) : '') });
  }
  var mo = shuffle(items);
  for (i = 0; i < (o.match || 0); i++) {
    var grp = mo.slice(i * 5, i * 5 + 5);
    if (grp.length < 4) grp = shuffle(items).slice(0, 5);
    out.push({ t: 'match', p: grp.map(function (x) { return [x.full, x.ar]; }), y: 'ربط الكلمات الألمانية بمعانيها.' });
  }
  return out;
}


// ---- picture (emoji) questions. lines: '🍎|der Apfel|التفاحة'; o: {mcq, fill, art, cats:{word:cat}} ----
function pics(lines, o) {
  var items = lines.map(function (l) { var p = l.split('|'), m = p[1].match(/^(der|die|das) (.+)$/); return { img: p[0], full: p[1], art: m ? m[1] : null, noun: m ? m[2] : p[1], ar: p[2], grp: p[3] || '' }; });
  var out = [], i, it;
  function tag(q, it) { if (it.img.charAt(0) === '@') q.im = it.img.slice(1); else q.img = it.img; return q; }
  function lab(it) { return it.img.charAt(0) === '@' ? '' : it.img + ' '; }
  var order = shuffle(items), k = 0;
  function nxt() { return order[(k++) % order.length]; }
  for (i = 0; i < (o.mcq || 0); i++) {
    it = nxt();
    var same = shuffle(items.filter(function (x) { return x !== it && it.grp && x.grp === it.grp; }));
    var rest = shuffle(items.filter(function (x) { return x !== it && !(it.grp && x.grp === it.grp); }));
    var bad = same.concat(rest).slice(0, 3).map(function (x) { return x.full; });
    out.push(tag({ t: 'mcq', q: 'شنو سميّة هاد الحاجة بالألمانية؟', o: [it.full].concat(bad), y: lab(it) + '{{' + it.full + '}} = ' + it.ar }, it));
  }
  for (i = 0; i < (o.fill || 0); i++) {
    it = nxt();
    out.push(tag({ t: 'fill', q: 'هادي ___', a: [it.full, it.noun], h: 'اكتب الاسم بالألمانية مع الـ Artikel (' + it.ar + ')', y: lab(it) + '{{' + it.full + '}} = ' + it.ar }, it));
  }
  for (i = 0; i < (o.art || 0); i++) {
    it = nxt();
    out.push(tag({ t: 'mcq', q: 'شنو هو الـ Artikel ديال هاد الحاجة؟', o: [it.art || 'die'].concat(['der', 'die', 'das'].filter(function (x) { return x !== (it.art || 'die'); })), y: lab(it) + '{{' + it.full + '}}' }, it));
  }
  return out;
}

// ---- Uhrzeit helpers (ported from the old Uhrzeit quiz) ----
function mw(k) { return k == 1 ? "eine Minute" : num(k); }
function norm(s) { return s.toLowerCase().replace(/ß/g, "ss").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/[.,!?]/g, " ").replace(/\s+/g, " ").trim(); }
function timeForms(h, m) {
  var H = h == 1 ? "ein" : num(h);
  var off = m == 0 ? H + " Uhr" : H + " Uhr " + num(m);
  var h12 = h % 12 || 12, nx = (h + 1) % 12 || 12;
  var X = h12 == 1 ? "eins" : num(h12), N = nx == 1 ? "eins" : num(nx), c;
  if (m == 0) c = (h12 == 1 ? "ein" : num(h12)) + " Uhr";
  else if (m == 15) c = "viertel nach " + X;
  else if (m == 30) c = "halb " + N;
  else if (m == 45) c = "viertel vor " + N;
  else if (m <= 20) c = mw(m) + " nach " + X;
  else if (m < 30) c = mw(30 - m) + " vor halb " + N;
  else if (m < 40) c = mw(m - 30) + " nach halb " + N;
  else c = mw(60 - m) + " vor " + N;
  var valid = [c];
  if (m == 15) valid.push("fünfzehn nach " + X);
  if (m == 45) valid.push("fünfzehn vor " + N, "dreiviertel " + N);
  if (m == 20) valid.push("zehn vor halb " + N);
  if (m == 40) valid.push("zehn nach halb " + N);
  if (m > 20 && m < 30) valid.push(mw(m) + " nach " + X);
  if (m > 30 && m < 40) valid.push(mw(60 - m) + " vor " + N);
  if (m == 0) valid.push("punkt " + X);
  return { off: off, col: c, valid: valid, X: X, N: N, h12: h12, nx: nx };
}
function two(n) { return (n < 10 ? "0" : "") + n; }

module.exports = { pics: pics, R: R, shuffle: shuffle, pick: pick, uniq: uniq, num: num, vocab: vocab, parseItems: parseItems, timeForms: timeForms, norm: norm, two: two, mw: mw };
