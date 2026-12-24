// Grammatik: Das Perfekt - schwache Verben mit sein (table photo Dec 23; only the 7 verbs the user chose)
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt;
function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }
function tbl(head, rows) {
  var t = '<table class="mini wrap" dir="ltr" style="width:100%;direction:ltr"><tr>' + head.map(function (h) { return '<td class="de"><b>' + h + '</b></td>'; }).join('') + '</tr>';
  rows.forEach(function (r) { t += '<tr>' + r.map(function (c, i) { return '<td class="de">' + (i === 0 ? '<b>' + c + '</b>' : c) + '</td>'; }).join('') + '</tr>'; });
  return t + '</table>';
}
// [infinitive, Partizip II, tag, Arabic]
var VB = [
  ['reisen', 'gereist', '', 'يسافر'], ['wandern', 'gewandert', '', 'يتنزّه / يدير رحلة مشياً'], ['joggen', 'gejoggt', '', 'يركض / يجري رياضياً'],
  ['spazieren', 'spaziert', '-ieren (بلا ge)', 'يتمشّى'], ['starten', 'gestartet', '', 'ينطلق'],
  ['passieren', 'passiert', '-ieren (بلا ge)', 'يقع / يحدث'], ['flüchten', 'geflüchtet', '', 'يهرب']
];
// verb, sentence, translation
var S = [
  ['reisen', 'Ich bin nach Deutschland gereist.', 'سافرت لألمانيا.'],
  ['reisen', 'Letztes Jahr bin ich nach Deutschland gereist.', 'العام اللي فات سافرت لألمانيا.'],
  ['reisen', 'Seid ihr letztes Jahr nach Deutschland gereist?', 'واش نتوما سافرتو لألمانيا العام اللي فات؟'],
  ['wandern', 'Wir sind in den Bergen gewandert.', 'درنا رحلة مشياً فالجبال.'],
  ['wandern', 'Ich bin gestern in den Bergen gewandert.', 'البارح تنزّهت فالجبال.'],
  ['wandern', 'Wir sind am Wochenende im Wald gewandert.', 'تنزّهنا فالغابة فنهاية الأسبوع.'],
  ['wandern', 'Er ist zwei Stunden gewandert.', 'هو مشى فالطبيعة لمدة ساعتين.'],
  ['joggen', 'Er ist heute Morgen gejoggt.', 'هو جرى (ركض) اليوم فالصباح.'],
  ['spazieren', 'Ich bin im Park spaziert.', 'تمشّيت فالحديقة.'],
  ['spazieren', 'Wir sind am Strand spaziert.', 'تمشّينا (ضربنا دورة) فالشاطئ.'],
  ['spazieren', 'Meine Eltern sind am Abend spaziert.', 'الوالدين ديالي تمشّاو (ضربو دورة) فالعشية.'],
  ['spazieren', 'Bist du heute schon spaziert?', 'واش تمشّيتي اليوم؟'],
  ['starten', 'Das Flugzeug ist pünktlich gestartet.', 'الطائرة انطلقت فالوقت المحدد.'],
  ['passieren', 'Was ist gestern passiert?', 'شنو وقع البارح؟'],
  ['passieren', 'Was ist passiert?', 'شنو وقع؟'],
  ['passieren', 'Es ist gestern etwas passiert.', 'وقع شي حاجة البارح.'],
  ['passieren', 'Was ist hier passiert?', 'شنو وقع هنا؟'],
  ['passieren', 'Zum Glück ist nichts passiert.', 'لحسن الحظ، ما وقع والو.'],
  ['passieren', 'Ein Unfall ist passiert.', 'وقع حادث.'],
  ['flüchten', 'Die Menschen sind aus dem Gebäude geflüchtet.', 'الناس هربو من المبنى.'],
  ['flüchten', 'Warum bist du geflüchtet?', 'علاش هربتي؟'],
  ['flüchten', 'Er ist aus dem Haus geflüchtet.', 'هو هرب من الدار.']
];
var VBm = {}; VB.forEach(function (v) { VBm[v[0]] = v; });
var rows = VB.map(function (v, i) { return [String(i + 1), v[0] + '<span class="gtr" dir="rtl">' + v[3] + '</span>', '<b>ist ' + v[1] + '</b>', v[2]]; });
var ROW = '<div dir="rtl" style="display:flex;align-items:center;gap:12px;margin:10px 0;line-height:1.5;border-bottom:1px solid rgba(255,255,255,.1);padding-bottom:8px"><bdi dir="ltr" class="de" style="flex:1.8;text-align:right;display:block">';
var bsp = '<div dir="ltr" style="margin:18px 0 6px;text-align:right;font-weight:700">Beispiele</div>';
S.forEach(function (s) { bsp += ROW + s[1].replace(VBm[s[0]][1], '<b>' + VBm[s[0]][1] + '</b>') + '</bdi><div dir="rtl" style="flex:1;font-size:.8em;opacity:.8;text-align:left">' + s[2] + '</div></div>'; });
var NOTE = fm('<div class="gp8"><div class="gp8h" dir="ltr"><b>Das Perfekt (Teil 3): schwache Verben mit sein</b><small dir="rtl">الجزء الثالث · الأفعال المنتظمة مع sein</small></div>' +
  '<p dir="rtl">الأفعال المنتظمة (<bdi class="de" dir="ltr"><b>schwache Verben</b></bdi>) فهاد الدرس كتجي مع <bdi class="de" dir="ltr"><b>sein</b></bdi> ماشي مع <bdi class="de" dir="ltr">haben</bdi>: <bdi class="de" dir="ltr"><b>ist + Partizip II</b></bdi>.</p>' +
  '<p dir="rtl">الـ Partizip II كيتكون بنفس القاعدة: <bdi class="de" dir="ltr">ge + Stamm + t</bdi> (<bdi class="de" dir="ltr">reisen → gereist</bdi>)، وكيمشي فـ <b>آخر الجملة</b>: <bdi class="de" dir="ltr">Ich <b>bin</b> nach Deutschland <b>gereist</b>.</bdi></p>' +
  '<p dir="rtl">كنستعملو <bdi class="de" dir="ltr">sein</bdi> مع الأفعال ديال الحركة وتبدل البلاصة (سفر، مشي، هروب) ومع الأحداث (<bdi class="de" dir="ltr">passieren</bdi>).</p>' +
  tbl(['', 'sein', ''], [['ich', 'bin', 'Ich <b>bin</b> gereist.'], ['du', 'bist', 'Du <b>bist</b> gereist.'], ['er / sie / es', 'ist', 'Er <b>ist</b> gereist.'], ['wir', 'sind', 'Wir <b>sind</b> gereist.'], ['ihr', 'seid', 'Ihr <b>seid</b> gereist.'], ['sie / Sie', 'sind', 'Sie <b>sind</b> gereist.']]) +
  tbl(['#', 'Infinitiv', 'Perfekt', 'ملاحظة'], rows) +
  '<p dir="rtl"><b>إمتى ما كنزيدوش ge؟</b> الأفعال اللي كيساليو بـ <bdi class="de" dir="ltr"><b>-ieren</b></bdi>: <bdi class="de" dir="ltr">spazieren → <b>spaziert</b> · passieren → <b>passiert</b></bdi>.</p>' +
  bsp + '</div>');
var q = [];
function wrongs(inf, pp, k) {
  var stem = inf.replace(/e?n$/, ''), c = [];
  if (!/^ge/.test(pp)) c.push('ge' + pp);
  c.push(stem + 't', 'ge' + stem + 'en', inf, 'ge' + inf);
  var seen = {}, out = [];
  c.forEach(function (x) { if (x !== pp && !seen[x]) { seen[x] = 1; out.push(x); } });
  var r = out.slice(0, 4); return [r[k % r.length], r[(k + 1) % r.length], r[(k + 2) % r.length]];
}
VB.forEach(function (v, i) {
  var m1 = mc('شنو هو الـ Partizip II ديال {{' + v[0] + '}}؟', v[1], wrongs(v[0], v[1], i), '{{' + v[0] + ' → ist ' + v[1] + '}}' + (v[2] ? ' (' + v[2] + ')' : '') + '.'); m1.tr2 = v[3] + ' ({{' + v[0] + '}})'; q.push(m1);
  var f0 = fl('{{' + v[0] + '}} → Partizip II: ___', [v[1]], '{{' + v[0] + ' → ' + v[1] + '}}.', v[1].charAt(0) + '...'); f0.tr2 = v[3] + ' ({{' + v[0] + '}})'; q.push(f0);
  var m2 = mc('شنو معنى {{' + v[0] + '}}؟', v[3], ['يأكل', 'يكتب', 'يشرب'].slice(0, 3), '{{' + v[0] + '}} = ' + v[3] + '.'); q.push(m2);
});
var AUX = { bin: ['habe', 'ist', 'hat'], bist: ['hast', 'bin', 'ist'], ist: ['hat', 'bin', 'sind'], sind: ['haben', 'ist', 'seid'], seid: ['habt', 'sind', 'bist'] };
S.forEach(function (s) {
  var v = VBm[s[0]], sent = s[1];
  var f1 = fl('{{' + sent.replace(v[1], '___') + '}} (' + v[0] + ')', [v[1]], '{{' + sent + '}}', v[1].charAt(0) + '...'); f1.tr2 = s[2]; q.push(f1);
  var t = sent.replace(/[?.]$/, '').split(' '); if (t.length >= 3 && t.length <= 7) { var o1 = od(sent.split(' '), '{{' + sent + '}}'); o1.tr2 = s[2]; q.push(o1); }
  var m = sent.match(/\b(bin|bist|ist|sind|seid)\b/);
  if (m) { var a = mc('{{' + sent.replace(m[1], '___') + '}}', m[1], AUX[m[1]], '{{' + sent + '}}'); a.tr2 = s[2]; q.push(a); }
});
q = q.concat([
  mc('مع شنو Hilfsverb كيجيو هاد الأفعال (reisen، wandern، passieren...)؟', 'sein', ['haben', 'werden', 'können'], '{{Ich bin nach Deutschland gereist.}}'),
  mc('شنو هي الصيغة ديال هاد الأفعال فالـ Perfekt؟', 'sein + Partizip II', ['haben + Partizip II', 'sein + Infinitiv', 'werden + Partizip II'], '{{Er ist gejoggt.}}'),
  mc('أي وحد فيهم الصحيح؟', 'Wir sind in den Bergen gewandert.', ['Wir haben in den Bergen gewandert.', 'Wir sind in den Bergen wandern.', 'Wir sind gewandert in den Bergen.'], '{{sein + Partizip II (am Ende)}}.'),
  mc('علاش {{passieren}} ← {{passiert}} (بلا ge)؟', 'حيت كيسالي بـ -ieren', ['حيت عندو Präfix be-', 'حيت هو trennbar', 'حيت كيجي مع haben'], 'كل فعل كيسالي بـ {{-ieren}}: بلا ge.'),
  mc('أي وحد فيهم الصحيح؟', 'spaziert', ['gespaziert', 'spazieren', 'gespazieren'], '{{spazieren → spaziert}}.'),
  tf('{{gepassiert}} صحيحة.', false, '{{passieren → passiert}}.'),
  tf('{{geflüchtet}} هو الـ Partizip II ديال {{flüchten}}.', true, '{{ge + flücht + et}}.'),
  tf('{{Ich habe nach Deutschland gereist.}} صحيحة.', false, '{{Ich bin nach Deutschland gereist.}}'),
  tf('{{Was ist passiert?}} = شنو وقع؟', true, '{{passieren}} = وقع / حدث.'),
  tf('{{Er ist gejoggt.}} جملة صحيحة.', true, '{{sein + Partizip II}}.'),
  mt([['reisen', 'gereist'], ['wandern', 'gewandert'], ['joggen', 'gejoggt'], ['starten', 'gestartet'], ['flüchten', 'geflüchtet']], 'ge + Stamm + t / et.'),
  mt([['reisen', 'يسافر'], ['wandern', 'يتنزّه'], ['joggen', 'يركض / يجري رياضياً'], ['spazieren', 'يتمشّى'], ['flüchten', 'يهرب']], 'معاني الأفعال.')
]);
module.exports = [{ id: 'g-perfekt3', sec: 'Grammatik', title: 'Das Perfekt (Teil 3): schwache Verben mit sein', ar: 'الماضي (Perfekt) · الجزء الثالث', n: NOTE, q: q }];
