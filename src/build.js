var fs = require('fs'), path = require('path');
var g = require('./data-grammar.js'), l1 = require('./data-l1.js'), l2 = require('./data-l2.js'), l3 = require('./data-l3.js'), l4 = require('./data-l4.js'), gp = require('./data-possessiv.js'), vk = require('./data-vokab.js'), vk2 = require('./data-vokab2.js'), vk3 = require('./data-vokab3.js'), vk4 = require('./data-vokab4.js'), vka = require('./data-artikel.js'), g2 = require('./data-grammar2.js'), g3 = require('./data-grammar3.js'), l5 = require('./data-l5.js'), l6 = require('./data-l6.js'), g4 = require('./data-g4.js'), v6 = require('./data-v6.js'), g5 = require('./data-g5.js'), v7 = require('./data-v7.js'), g6 = require('./data-g6.js'), l7 = require('./data-l7.js'), g7 = require('./data-g7.js'), v8 = require('./data-v8.js'), l8 = require('./data-l8.js'), v9 = require('./data-v9.js'), v10 = require('./data-v10.js'), g8 = require('./data-g8.js'), g9 = require('./data-g9.js'), g10 = require('./data-g10.js');
var TR = require('./tr.js'), trUsed = {};
var topics = [].concat(g, gp, g2, g3, g4, l5, l6, l1, l2, l3, l4, vk, vk2, vk3, vk4, vka, v6, g5, v7, g6, l7, g7, v8, l8, v9, v10, g8, g9, g10);
// notebook order for Lektionen
var order = ['g-trennbar', 'g-artikel', 'g-praesens', 'g-possessiv', 'g-gross', 'g-konj', 'g-dt', 'g-hilfs', 'g-wieder', 'g-starke', 'g-fragen', 'g-zeit', 'g-pron', 'g-neg', 'g-akk', 'g-modal', 'g-satz', 'g-konn', 'g-indef', 'l-vorstellung', 'l-alphabet', 'l-zahlen', 'l-rechnen', 'l-adresse', 'l-laender', 'l-alter', 'l-beruf', 'l-adverbien', 'l-richtungen',
  'l-adjektive', 'l-moebel', 'l-farben', 'l-preis', 'l-angebot', 'l-obst', 'l-fleisch', 'l-mahlzeiten', 'l-geschmack', 'l-gewichte', 'l-zeit', 'l-tage', 'l-monate', 'l-begruessung', 'l-termin', 'l-brief', 'l-wohnen', 'v-ausdruecke', 'v-verben', 'v-zeit', 'v-gegensaetze', 'v-wohnen', 'v-einkaufen', 'v-nomen', 'v-orte', 'v-unterricht', 'v-woerter', 'v2-restaurant', 'v2-essen', 'v2-gesundheit', 'v2-familie', 'v2-verben', 'v2-nomen', 'v2-adjektive', 'v2-natur', 'v2-woerter', 'v2-unterricht', 'v3-verben', 'v3-nomen', 'v3-adjektive', 'v3-saetze', 'v4-verben', 'v4-nomen', 'v4-adjektive', 'v4-saetze', 'v5-redewendungen', 'v6-miete', 'v6-kosten', 'v6-anzeigen', 'v-artikel', 'v7-duft', 'v7-beruf', 'v7-erstens', 'g-mit', 'l-koerper', 'g-tun', 'g-imperativ', 'l-schmerzen', 'v8-vogel', 'v8-krank', 'v8-verben', 'l-arzt', 'v8-arzt', 'v8-belohnen', 'v9-beschluss', 'v9-praxis', 'v9-treiben', 'v10-arzt', 'v10-bewegen', 'g-perfekt', 'g-perfekt2', 'g-perfekt3'];
var NN = require('./notes-new.js'); topics.forEach(function (t) { if (NN[t.id]) t.n = NN[t.id]; });
var EX = require('./data-extra.js');
topics.forEach(function (t) { var x = EX[t.id]; if (!x) return; if (x.q) t.q = t.q.concat(x.q); if (x.rows && t.n && t.n.indexOf('</table>') >= 0) { var add = x.rows.map(function (r) { return '<tr><td><b class="de">' + r[0] + '</b></td><td>' + r[1] + '</td></tr>'; }).join(''); var k = t.n.lastIndexOf('</table>'); t.n = t.n.slice(0, k) + add + t.n.slice(k); } });
topics.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });

function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
var errs = [], out = { v: 1, topics: [], questions: [] }, total = 0, dups = 0;
topics.forEach(function (tp) {
  var seen = {}, kept = [];
  tp.q.forEach(function (q, i) {
    var where = tp.id + '#' + i + ' ';
    var key = q.t + '|' + (q.q || '') + '|' + (q.t === 'match' ? JSON.stringify(q.p) : q.t === 'ord' ? q.w.join(' ') : (q.o ? q.o[0] : '')) + '|' + (q.img || q.im || '') + (q.env || '');
    if (seen[key]) { dups++; return; }
    seen[key] = 1;
    if (q.t === 'mcq') {
      if (!q.o || q.o.length < 2 || q.o.length > 5) errs.push(where + 'mcq options count ' + (q.o && q.o.length));
      else if (new Set(q.o).size !== q.o.length) errs.push(where + 'mcq duplicate options: ' + q.q + ' → ' + q.o.join(' | '));
      if (q.o && q.o.some(function (x) { return !x || x === 'undefined' || x === 'NaN'; })) errs.push(where + 'bad option');
    } else if (q.t === 'fill') {
      if (q.q.indexOf('___') < 0 || !q.a.length) errs.push(where + 'fill malformed: ' + q.q);
    } else if (q.t === 'ord') {
      if (q.w.length < 3) errs.push(where + 'ord too short');
    } else if (q.t === 'match') {
      var L = q.p.map(function (x) { return x[0]; }), R = q.p.map(function (x) { return x[1]; });
      if (q.p.length < 4 || q.p.length > 5 || new Set(L).size !== L.length || new Set(R).size !== R.length) errs.push(where + 'match malformed: ' + JSON.stringify(q.p));
    } else if (q.t === 'tf') {
      if (typeof q.a !== 'boolean') errs.push(where + 'tf malformed');
    } else errs.push(where + 'unknown type ' + q.t);
    if (!q.y) errs.push(where + 'missing explanation');
    if (/undefined|NaN/.test(JSON.stringify(q))) errs.push(where + 'undefined/NaN in ' + JSON.stringify(q).slice(0, 120));
    if (/^g-(trennbar|praesens)$/.test(tp.id)) { var tk = q.t === 'ord' ? q.w.join(' ') : q.t === 'fill' ? q.q : null; if (tk && TR[tk]) { q = Object.assign({}, q, { tr: TR[tk] }); trUsed[tk] = 1; } }
    var hq = Object.assign({}, q); delete hq.tr2; var o = { id: tp.id.charAt(0) + hash(tp.id + JSON.stringify(hq)), tp: tp.id };
    Object.keys(q).forEach(function (k) { o[k] = q[k]; });
    kept.push(o);
  });
  out.topics.push({ id: tp.id, sec: tp.sec, title: tp.title, ar: tp.ar, n: tp.n, c: kept.length });
  kept.forEach(function (k) { out.questions.push(k); });
  total += kept.length;
  console.log((tp.id + '                    ').slice(0, 16) + kept.length);
});
// ---- merge topics that were split into parts (question ids stay the same, only the topic changes) ----
var MERGE = [
  { id: 'vm-verben', title: 'Verben', ar: 'أفعال', from: ['v-verben', 'v2-verben', 'v3-verben', 'v4-verben'] },
  { id: 'vm-nomen', title: 'Nomen', ar: 'أسماء', from: ['v-nomen', 'v2-nomen', 'v3-nomen', 'v4-nomen'] },
  { id: 'vm-adjektive', title: 'Adjektive', ar: 'صفات', from: ['v2-adjektive', 'v3-adjektive', 'v4-adjektive'] },
  { id: 'vm-woerter', title: 'Kleine Wörter', ar: 'كلمات صغيرة', from: ['v-woerter', 'v2-woerter'] },
  { id: 'vm-unterricht', title: 'Im Unterricht', ar: 'فالقسم', from: ['v-unterricht', 'v2-unterricht'] },
  { id: 'vm-saetze', title: 'Sätze & Ausdrücke', ar: 'جمل وتعابير', from: ['v3-saetze', 'v4-saetze'] }
];
if (process.env.NOMERGE !== '1') MERGE.forEach(function (m) {
  var src = m.from.map(function (id) { return out.topics.filter(function (t) { return t.id === id; })[0]; });
  src.forEach(function (t, i) { if (!t) errs.push('merge: missing topic ' + m.from[i]); });
  if (src.some(function (t) { return !t; })) return;
  var n = src.map(function (t) { return t.n; }).join('');
  n = n.replace(/<\/table>\s*<table class="mini">/g, '');
  var merged = { id: m.id, sec: src[0].sec, title: m.title, ar: m.ar, n: n, c: 0 };
  var firstIdx = out.topics.indexOf(src[0]);
  out.topics = out.topics.filter(function (t) { return m.from.indexOf(t.id) < 0; });
  out.topics.splice(Math.min(firstIdx, out.topics.length), 0, merged);
  out.questions.forEach(function (q) { if (m.from.indexOf(q.tp) >= 0) { q.tp = m.id; merged.c++; } });
});
var ids = {}; out.questions.forEach(function (q) { if (ids[q.id]) errs.push('duplicate id ' + q.id); ids[q.id] = 1; });
out.images = JSON.parse(fs.readFileSync(path.join(__dirname, 'images.json'), 'utf8')); out.questions.forEach(function (q) { if (q.im && !out.images[q.im]) errs.push('missing image ' + q.im); });
fs.writeFileSync(path.join(__dirname, 'questions.json'), JSON.stringify(out));
console.log('translations applied', Object.keys(trUsed).length, 'of', Object.keys(TR).length, Object.keys(TR).filter(function (k) { return !trUsed[k]; }));
console.log('TOTAL', total, 'dups removed', dups, 'bytes', fs.statSync(path.join(__dirname, 'questions.json')).size);
var types = {}; out.questions.forEach(function (q) { types[q.t] = (types[q.t] || 0) + 1; }); console.log(JSON.stringify(types));
console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no validation errors');
