// Artikel-Training: one "which article?" question for every noun found in the vocabulary / lesson data files.
var fs = require('fs'), L = require('./vokab-lib.js'), mc = L.mc, V = L.V;
var files = ['data-vokab.js', 'data-vokab2.js', 'data-vokab3.js', 'data-l1.js', 'data-l2.js', 'data-l3.js', 'data-l4.js', 'data-essen.js'];
var have = {}, nouns = {}, order = [];
function collect(files, arrays, skipPlurals) {
  var text = files.map(function (f) { return fs.readFileSync(__dirname + '/' + f, 'utf8'); }).join('\n');
  var m, rx = /Artikel ديال \{\{([^}]+)\}\}/g;
  while ((m = rx.exec(text))) have[m[1].trim().toLowerCase()] = 1;
  var re = arrays ? /\[\s*'((?:[^'\\|]|\\.)+)',\s*'((?:[^'\\]|\\.)*)'/g : /'((?:[^'\\|]|\\.)+)\|((?:[^'\\]|\\.)*)'/g;
  while ((m = re.exec(text))) {
    var head = m[1].replace(/\\'/g, "'"), ar = m[2].replace(/\\'/g, "'"), prev = null;
    head.split(' / ').forEach(function (p) {
      p = p.replace(/\(.*?\)/g, '').trim();
      var mm = /^(der|die|das) ([A-ZÄÖÜ][A-Za-zÄÖÜäöüß-]+)$/.exec(p);
      if (!mm) { return; }
      var art = mm[1], n = mm[2];
      if (prev && n.indexOf(prev) === 0 && n !== prev) return;      // plural form of the previous noun
      prev = n;
      if (skipPlurals && art === 'die') { var sg = order.some(function (s) { return n.indexOf(s) === 0 && n.length - s.length > 0 && n.length - s.length <= 2; }); if (sg) return; }
      if (nouns[n] || have[n.toLowerCase()] || have[(art + ' ' + n).toLowerCase()]) return;
      nouns[n] = { art: art, ar: ar.replace(/\s*\(.*?\)\s*/g, ' ').trim() || ar }; order.push(n);
    });
  }
}
// pass 1: the original set (unchanged, so existing question ids stay the same)
collect(files, false);
nouns['Krankenhaus'] = { art: 'das', ar: 'السبيطار' }; order.push('Krankenhaus'); // keeps the existing question id
// pass 2: every other noun found anywhere else in the quiz data (newer vocabulary + lesson word lists)
collect(['data-vokab4.js', 'data-extra.js', 'data-l5.js', 'data-l6.js', 'data-v6.js', 'data-v7.js', 'data-v8.js', 'data-l8.js', 'data-v9.js', 'data-v10.js', 'data-l7.js', 'data-g7.js', 'data-g4.js', 'data-grammar.js', 'data-grammar2.js', 'data-grammar3.js', 'data-possessiv.js'], false, true);
collect(['data-g5.js'], true, true);
var q = order.map(function (n) {
  var e = nouns[n];
  return mc('شنو هو الـ Artikel ديال {{' + n + '}}؟', e.art, ['der', 'die', 'das'].filter(function (x) { return x !== e.art; }), '{{' + e.art + ' ' + n + '}} = ' + e.ar + '. عاود قولها مع الـ Artikel: {{' + e.art + ' ' + n + '}}.');
});
function grp(a) { return order.filter(function (n) { return nouns[n].art === a; }).map(function (n) { return '<tr><td><b class="de">' + a + ' ' + n + '</b></td><td>' + nouns[n].ar + '</td></tr>'; }).join(''); }
var tbl = '<table class="mini">' + grp('der') + grp('die') + grp('das') + '</table>';
if (process.env.ADEBUG) console.log(order.length, order.slice(0, 40).map(function (n) { return nouns[n].art + ' ' + n; }).join(', '));
module.exports = [{ id: 'v-artikel', sec: V, title: 'Artikel-Training', ar: 'شنو هو الـ Artikel ديال كل اسم', n: tbl, q: q }];
