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
// extra nouns added 21 Dec (found in lessons/sentences but missing in the training)
var EXTRA_N = [["der Schlüssel", "المفتاح"], ["der Schluck", "الجغمة"], ["die Suppe", "الشوربة"], ["der Salat", "السلطة"], ["der Brief", "الرسالة"], ["das Buch", "الكتاب"], ["der Lehrer", "المعلم"], ["die Medizin", "الدواء"], ["der Fußball", "كرة القدم"], ["das Fußballspiel", "مباراة كرة القدم"], ["der Duft", "الرائحة"], ["der Rauch", "الدخان"], ["der Berg", "الجبل"], ["das Flugzeug", "الطائرة"], ["das Gebäude", "المبنى"], ["das Glück", "الحظ / السعادة"], ["der Mensch", "الإنسان"], ["die Stunde", "الساعة (60 دقيقة)"], ["der Fisch", "الحوت"], ["der Roman", "الرواية"], ["die Geschichte", "القصة"], ["die Oma", "الجدة"], ["die Pizza", "البيتزا"], ["der Podcast", "البودكاست"], ["die Regel", "القاعدة"], ["der Film", "الفيلم"], ["das Geld", "الفلوس"], ["der Bruder", "الأخ"], ["der Ball", "الكرة"], ["die Mutter", "الأم"], ["der Koffer", "الفاليزة"], ["das Lied", "الأغنية"], ["das Spiel", "اللعبة / المباراة"], ["das Passwort", "كلمة السر"], ["die Aufgabe", "التمرين / المهمة"], ["die Hausaufgabe", "الواجب المنزلي"], ["der Unterricht", "الدرس / الحصة"], ["der Bus", "الطوبيس"], ["das Taxi", "الطاكسي"], ["der Zug", "القطار"], ["die Blume", "الوردة"], ["der Vater", "الأب"], ["die Schwester", "الأخت"], ["die Tochter", "البنت"], ["der Teller", "الصحن"], ["der Löffel", "الملعقة"], ["der Topf", "القدرة"], ["die Pfanne", "المقلاة"], ["der Hund", "الكلب"], ["die Katze", "القطة"], ["die Tasche", "الشنطة"], ["der Kurs", "الكورس (الدرس)"], ["der Termin", "الموعد"], ["der Name", "الاسم"], ["die Familie", "العائلة"], ["die Arbeit", "الخدمة"], ["die Ausbildung", "التكوين"], ["die Karte", "البطاقة / الخريطة"], ["das Licht", "الضو"], ["das Paket", "الباكيط"], ["die Situation", "الوضعية"], ["der Stress", "الستريس"], ["das Essen", "الماكلة"], ["der Weg", "الطريق"], ["der Tag", "النهار"], ["die Seite", "الصفحة / الجنب"], ["der Euro", "الأورو"], ["der Cent", "السنتيم"], ["das Kilo", "الكيلو"], ["der Liter", "اللتر"], ["die Uhr", "الساعة"], ["das Jahr", "العام"], ["das Bild", "الصورة"], ["der Norden", "الشمال"], ["der Süden", "الجنوب"], ["der Osten", "الشرق"], ["der Westen", "الغرب"], ["die Küste", "الساحل"], ["die Wüste", "الصحراء"], ["die Grenze", "الحدود"], ["die Lust", "الرغبة"], ["die Pause", "الاستراحة"], ["die Vorspeise", "المقبلات"], ["das Verb", "الفعل"], ["der Scherz", "المزحة"], ["das Schild", "اللافتة"], ["der Meister", "المعلم / الأستاذ"], ["der Patient", "المريض"], ["der Nacken", "العنق (من الخلف)"], ["der Anfang", "البداية"], ["der Abschied", "الوداع"], ["die Freizeit", "وقت الفراغ"], ["der Grad", "الدرجة"], ["die Lage", "الوضع / الموقع"], ["der Mangel", "النقص"], ["die Bemerkung", "الملاحظة"], ["die Verspätung", "التأخير"], ["die Ausnahme", "الاستثناء"]];
EXTRA_N.forEach(function (e) { var p = e[0].split(' '), art = p[0], n = p[1]; if (nouns[n] || have[n.toLowerCase()]) return; nouns[n] = { art: art, ar: e[1] }; order.push(n); });
var q = order.map(function (n) {
  var e = nouns[n];
  return mc('شنو هو الـ Artikel ديال {{' + n + '}}؟', e.art, ['der', 'die', 'das'].filter(function (x) { return x !== e.art; }), '{{' + e.art + ' ' + n + '}} = ' + e.ar + '. عاود قولها مع الـ Artikel: {{' + e.art + ' ' + n + '}}.');
});
function grp(a) { return order.filter(function (n) { return nouns[n].art === a; }).map(function (n) { return '<tr><td><b class="de">' + a + ' ' + n + '</b></td><td>' + nouns[n].ar + '</td></tr>'; }).join(''); }
var tbl = '<table class="mini">' + grp('der') + grp('die') + grp('das') + '</table>';
if (process.env.ADEBUG) console.log(order.length, order.slice(0, 40).map(function (n) { return nouns[n].art + ' ' + n; }).join(', '));
module.exports = [{ id: 'v-artikel', sec: V, title: 'Artikel-Training', ar: 'شنو هو الـ Artikel ديال كل اسم', n: tbl, q: q }];
