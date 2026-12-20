// Vokabular – built from the notebook photos (batch 1: 10 pages). Entries are 'de|ar'.
var seed = 888002;
function R() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
function mc(q, c, w, y) { return { t: 'mcq', q: q, o: [c].concat(w), y: y }; }
function fl(q, a, y, h) { var o = { t: 'fill', q: q, a: Array.isArray(a) ? a : [a], y: y }; if (h) o.h = h; return o; }
function tf(q, a, y) { return { t: 'tf', q: q, a: a, y: y }; }
function od(w, y) { return { t: 'ord', w: w, y: y }; }
function mt(p, y) { return { t: 'match', p: p, y: y || 'ربط الكلمات بمعانيها.' }; }
var V = 'Vokabular';
function parse(list) { return list.map(function (s) { var p = s.split('|'); return { d: p[0], a: p[1] }; }); }
function table(es) { return '<table class="mini">' + es.map(function (e) { return '<tr><td><b class="de">' + e.d + '</b></td><td dir="rtl">' + e.a + '</td></tr>'; }).join('') + '</table>'; }
function near(len, arr, k) { return shuf(arr).sort(function (x, y) { return Math.abs(x.length - len) - Math.abs(y.length - len); }).slice(0, 8).slice(0, k > 8 ? 8 : 8); }
function distract(pool, correct, k) {
  var c = shuf(pool.filter(function (x) { return x !== correct && x.indexOf(correct) < 0 && correct.indexOf(x) < 0; }));
  var u = []; c.forEach(function (x) { if (u.indexOf(x) < 0 && u.length < 12) u.push(x); });
  u = u.sort(function (x, y) { return Math.abs(x.length - correct.length) - Math.abs(y.length - correct.length); }).slice(0, 7);
  return shuf(u).slice(0, k);
}
function distractDe(pool, correct, k) {
  var cls = function (x) { var m = x.match(/^(der|die|das) /); return m ? 'N' : /\?|!/.test(x) ? 'S' : /^[a-zäöüß]/.test(x) ? 'L' : 'O'; };
  var same = pool.filter(function (x) { return x !== correct && cls(x) === cls(correct); });
  if (same.length >= 3) return shuf(same).slice(0, k);
  return distract(pool, correct, k);
}
// generic questions from a word list
function gen(es, o) {
  o = o || {}; var out = [], ars = es.map(function (e) { return e.a; }), des = es.map(function (e) { return e.d; });
  es.forEach(function (e, i) {
    out.push(mc('شنو معنى {{' + e.d + '}}؟', e.a, distract(ars, e.a, 3), '{{' + e.d + '}} = ' + e.a));
    var clash = ars.some(function (x, j) { return j !== i && (x.indexOf(e.a) >= 0 || e.a.indexOf(x) >= 0); });
    if (!clash) out.push(mc('كيفاش كنقولو «' + e.a + '» بالألمانية؟', e.d, distractDe(des, e.d, 3), '«' + e.a + '» = {{' + e.d + '}}'));
    if (i % 3 === 0) { var other = distract(ars, e.a, 1)[0], good = (i % 2 === 0); out.push(tf('{{' + e.d + '}} = ' + (good ? e.a : other) + '.', good, '{{' + e.d + '}} = ' + e.a + '.')); }
  });
  var short = es.filter(function (e) { return e.a.length <= 22 && e.d.length <= 24; }), sh = shuf(short), used = {};
  for (var k = 0; k + 5 <= sh.length && out.filter(function (q) { return q.t === 'match'; }).length < (o.match || 3); k += 5) {
    var grp = [], seenA = {};
    for (var j = k; j < sh.length && grp.length < 5; j++) { if (!seenA[sh[j].a]) { seenA[sh[j].a] = 1; grp.push(sh[j]); } }
    if (grp.length === 5) out.push(mt(grp.map(function (e) { return [e.d, e.a]; })));
  }
  return out;
}


module.exports = { getSeed: function () { return seed; }, setSeed: function (v) { seed = v; }, shuf: shuf, mc: mc, fl: fl, tf: tf, od: od, mt: mt, V: V, parse: parse, table: table, distract: distract, distractDe: distractDe, gen: gen };
