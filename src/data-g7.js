// Grammatik: Konjugation tun, Imperativ  ·  Lektionen: Die Schmerzen = Das Weh  (notebook Dec 15)
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt;
function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }
function tbl(head, rows) {
  var t = '<table class="mini wrap" dir="ltr" style="width:100%;direction:ltr"><tr>' + head.map(function (h) { return '<td class="de"><b>' + h + '</b></td>'; }).join('') + '</tr>';
  rows.forEach(function (r) { t += '<tr>' + r.map(function (c, i) { return '<td class="de">' + (i === 0 ? '<b>' + c + '</b>' : c) + '</td>'; }).join('') + '</tr>'; });
  return t + '</table>';
}

/* ---------- 1. tun ---------- */
var TUN = [['ich', 'tue'], ['du', 'tust'], ['er / sie / es / man', 'tut'], ['wir', 'tun'], ['ihr', 'tut'], ['Sie / sie', 'tun']];
var NT = fm('<p dir="rtl"><bdi class="de" dir="ltr"><b>tun = machen</b></bdi> (يدير / يعمل)</p>' + tbl(['Pronomen', 'tun'], TUN));
var qt = [];
var OTH = ['tue', 'tust', 'tut', 'tun', 'tuen', 'tuet'];
TUN.forEach(function (r, i) {
  var p = r[0].split(' / ')[0];
  qt.push(fl('{{' + r[0] + '}} ___ (tun)', [r[1]], '{{' + r[0] + ' ' + r[1] + '}}.', r[1].charAt(0) + '..'));
  qt.push(mc('شنو هي الصيغة ديال tun مع {{' + r[0] + '}}؟', r[1], OTH.filter(function (x) { return x !== r[1]; }).slice(i % 2, (i % 2) + 3), '{{' + r[0] + ' ' + r[1] + '}}.'));
});
qt = qt.concat([
  fl('Was ___ du? (tun)', ['tust'], '{{du tust}}.', 't...'),
  fl('Was ___ er? (tun)', ['tut'], '{{er tut}}.', 't..'),
  fl('Was ___ wir? (tun)', ['tun'], '{{wir tun}}.', 't..'),
  fl('Was ___ ihr? (tun)', ['tut'], '{{ihr tut}}.', 't..'),
  fl('Was ___ Sie? (tun)', ['tun'], '{{Sie tun}}.', 't..'),
  tf('{{tun}} = {{machen}}.', true, '{{tun = machen}}.'),
  tf('{{er tun}} جملة صحيحة.', false, '{{er tut}}.'),
  tf('{{ihr tut}} جملة صحيحة.', true, '{{ihr tut}}.'),
  tf('{{du tut}} جملة صحيحة.', false, '{{du tust}}.'),
  tf('{{wir tun}} و {{Sie tun}} بنفس الصيغة.', true, 'الجمع {{wir / Sie / sie}} ← {{tun}}.'),
  tf('{{er tut}} و {{ihr tut}} بنفس الصيغة.', true, 'الجوج {{tut}}.'),
  mt([['ich', 'tue'], ['du', 'tust'], ['er / sie / es / man', 'tut'], ['wir', 'tun']], 'كل ضمير مع الصيغة ديالو.'),
  od(['Was', 'tust', 'du', 'heute?'], '{{du tust}}.'),
  od(['Ich', 'tue', 'nichts.'], '{{ich tue}}.'),
  od(['Wir', 'tun', 'viel.'], '{{wir tun}}.')
]);

/* ---------- 2. Imperativ ---------- */
var IMP = [['lernen', 'lern', 'lernt', 'lernen'], ['arbeiten', 'arbeite', 'arbeitet', 'arbeiten'], ['einkaufen', 'kauf ein', 'kauft ein', 'kaufen ein'], ['fahren', 'fahr', 'fahrt', 'fahren'], ['haben', 'hab', 'habt', 'haben'], ['sein', 'sei', 'seid', 'seien']];
var NI = fm('<p dir="rtl"><bdi class="de" dir="ltr"><b>Imperativ</b></bdi></p>' + tbl(['', 'du', 'ihr', 'Sie'], IMP) +
  '<p dir="rtl"><b>ملاحظة:</b> فـ {{Imperativ}} كنحيدو {{st}} ديال {{du}}، وكنحيدو الأوملاوت ({{ä}})، وكنحيدو حتى الضمير {{ihr}} و {{du}}.</p>' +
  '<p dir="rtl">بمعنى إلا بغينا نقولو لشي حد "كون هادئ"، ما كنقولوش:<br><bdi class="de" dir="ltr">du sei ruhig</bdi> ❌<br>ولكن كنقولو:<br><bdi class="de" dir="ltr">Sei ruhig</bdi> ✅</p>');
var qi = [];
var COL = ['du', 'ihr', 'Sie'];
IMP.forEach(function (r, i) {
  for (var c = 1; c <= 3; c++) {
    var opts = [];
    IMP.forEach(function (o, j) { [1, 2, 3].forEach(function (k) { if (o[k] !== r[c] && opts.indexOf(o[k]) < 0 && (j + k + i + c) % 3 === 0) opts.push(o[k]); }); });
    var wrong = IMP.map(function (o) { return o[c]; }).filter(function (x) { return x !== r[c]; });
    qi.push(mc('{{Imperativ}} ({{' + COL[c - 1] + '}}) ديال {{' + r[0] + '}}؟', r[c], wrong.slice(0, 3), '{{' + r[0] + ' → ' + COL[c - 1] + ': ' + r[c] + '}}.'));
    qi.push(fl('{{' + r[0] + '}} → Imperativ ({{' + COL[c - 1] + '}}): ___', [r[c]], '{{' + r[0] + ' → ' + COL[c - 1] + ': ' + r[c] + '}}.', r[c].charAt(0) + '...'));
  }
});
qi = qi.concat([
  mc('{{Imperativ}} ديال {{sein}} ({{du}})', 'sei', ['bist', 'seid', 'sein'], '{{sei}}.'),
  mc('{{Imperativ}} ديال {{haben}} ({{ihr}})', 'habt', ['hab', 'hat', 'haben'], '{{habt}}.'),
  tf('{{Du sei ruhig!}} جملة صحيحة.', false, 'فـ {{Imperativ}} كنحيدو الضمير: {{Sei ruhig!}}.'),
  tf('{{Sei ruhig!}} جملة صحيحة.', true, 'بلا {{du}}.'),
  tf('{{Fährst!}} هو {{Imperativ}} ديال {{fahren}} ({{du}}).', false, 'كنحيدو {{st}} والأوملاوت: {{fahr}}.'),
  mc('شنو هو {{Imperativ}} ديال {{fahren}} ({{du}})؟', 'fahr', ['fährst', 'fähr', 'fahrst'], 'كنحيدو {{st}} والأوملاوت ({{ä}}).'),
  tf('{{Lern!}} هو Imperativ ديال {{du}}.', true, '{{lernen → lern}}.'),
  tf('{{Fahrst!}} هو Imperativ ديال {{du}}.', false, '{{fahr}} (بلا {{st}}).'),
  tf('{{Arbeite!}} هو Imperativ ديال {{du}}.', true, '{{arbeite}}.'),
  tf('{{Kauf ein!}} هو Imperativ ديال {{du}}.', true, '{{kauf ein}}.'),
  tf('{{Seid!}} هو Imperativ ديال {{ihr}} من {{sein}}.', true, '{{seid}}.'),
  tf('{{Seien Sie!}} هو Imperativ ديال {{Sie}} من {{sein}}.', true, '{{seien}}.'),
  mt([['lernen (du)', 'lern'], ['arbeiten (du)', 'arbeite'], ['einkaufen (du)', 'kauf ein'], ['fahren (du)', 'fahr'], ['haben (du)', 'hab']], 'Imperativ ديال {{du}}.'),
  mt([['lernen (ihr)', 'lernt'], ['arbeiten (ihr)', 'arbeitet'], ['einkaufen (ihr)', 'kauft ein'], ['fahren (ihr)', 'fahrt'], ['sein (ihr)', 'seid']], 'Imperativ ديال {{ihr}}.'),
  mt([['lernen (Sie)', 'lernen'], ['einkaufen (Sie)', 'kaufen ein'], ['haben (Sie)', 'haben'], ['sein (Sie)', 'seien']], 'Imperativ ديال {{Sie}}.'),
  od(['Lern', 'bitte', 'Deutsch!'], '{{lernen → lern}}.'),
  od(['Kauf', 'Brot', 'ein!'], '{{einkaufen → kauf … ein}}.'),
  od(['Sei', 'bitte', 'ruhig!'], '{{sein → sei}}.'),
  od(['Kauft', 'Brot', 'ein!'], '{{ihr kauft … ein}}.'),
  od(['Seien', 'Sie', 'ruhig!'], '{{sein → seien Sie}}.')
]);

/* ---------- 3. Die Schmerzen = Das Weh ---------- */

var SCH = [['der', 'Kopf', 'الرأس', 'Kopfschmerzen'], ['das', 'Ohr', 'الأذن', 'Ohrenschmerzen'], ['die', 'Nase', 'الأنف', 'Nasenschmerzen'], ['der', 'Mund', 'الفم', 'Mundschmerzen'], ['der', 'Zahn', 'السن', 'Zahnschmerzen'], ['der', 'Hals', 'العنق / الحنجرة', 'Halsschmerzen'], ['der', 'Bauch', 'البطن', 'Bauchschmerzen'], ['der', 'Rücken', 'الظهر', 'Rückenschmerzen'], ['der', 'Fuß', 'القدم', 'Fußschmerzen'], ['die', 'Hand', 'اليد', 'Handschmerzen'], ['das', 'Auge', 'العين', 'Augenschmerzen'], ['das', 'Bein', 'الرجل', 'Beinschmerzen'], ['das', 'Knie', 'الركبة', 'Knieschmerzen'], ['der', 'Finger', 'الإصبع', 'Fingerschmerzen'], ['die', 'Schulter', 'الكتف', 'Schulterschmerzen'], ['die', 'Brust', 'الصدر', 'Brustschmerzen']];
var st = '<table class="mini wrap" dir="ltr" style="width:100%;direction:ltr"><tr><td class="de"><b>Körperteil</b></td><td dir="rtl"><b>المعنى</b></td><td class="de"><b>Schmerzen</b></td></tr>';
SCH.forEach(function (r) { st += '<tr><td class="de">' + r[0] + ' ' + r[1] + '</td><td dir="rtl">' + r[2] + '</td><td class="de"><b>' + r[3] + '</b></td></tr>'; });
st += '</table>';
var ART_SRC2 = ['die Schulter|الكتف', 'die Brust|الصدر'];
var NS = fm('<p dir="rtl"><bdi class="de" dir="ltr"><b>Die Schmerzen = Das Weh</b></bdi> (الألم / الأوجاع)</p>' +
  '<p dir="rtl">← <bdi class="de" dir="ltr"><b>wehtun</b></bdi> (يوجع)</p>' +
  '<p dir="rtl"><b>Singular:</b></p>' +
  '<p dir="ltr" style="text-align:left">→ Mein Kopf <b>tut</b> weh. (راسي كيوجعني)<br>→ Ich habe Kopfschmerzen. (عندي وجع الراس)</p>' +
  '<p dir="rtl"><b>Plural:</b></p>' +
  '<p dir="ltr" style="text-align:left">→ Meine Zähne <b>tun</b> weh. (سناني كيوجعوني)<br>→ Ich habe Zahnschmerzen. (عندي وجع الأسنان)</p>' +
  '<p dir="rtl"><b>Körperteil + Schmerzen</b> (وجع كل عضو):</p>' + st);
var ART_SRC = ['das Weh|الألم'];
var qs = [
  fl('Mein Kopf ___ weh.', ['tut'], 'مفرد ← {{tut}}.', 't..'),
  fl('Mein Bauch ___ weh.', ['tut'], 'مفرد ← {{tut}}.', 't..'),
  fl('Mein Rücken ___ weh.', ['tut'], 'مفرد ← {{tut}}.', 't..'),
  fl('Meine Hand ___ weh.', ['tut'], 'مفرد ← {{tut}}.', 't..'),
  fl('Meine Zähne ___ weh.', ['tun'], 'جمع ← {{tun}}.', 't..'),
  fl('Meine Augen ___ weh.', ['tun'], 'جمع ← {{tun}}.', 't..'),
  fl('Meine Füße ___ weh.', ['tun'], 'جمع ← {{tun}}.', 't..'),
  fl('Meine Ohren ___ weh.', ['tun'], 'جمع ← {{tun}}.', 't..'),
  fl('Ich habe Kopf___.', ['schmerzen'], '{{Kopfschmerzen}} = وجع الراس.', 's...'),
  fl('Ich habe Zahn___.', ['schmerzen'], '{{Zahnschmerzen}} = وجع الأسنان.', 's...'),
  fl('Ich habe Bauch___.', ['schmerzen'], '{{Bauchschmerzen}} = وجع البطن.', 's...'),
  fl('Ich habe Hals___.', ['schmerzen'], '{{Halsschmerzen}} = وجع الحلق.', 's...'),
  mc('شنو معنى {{Mein Kopf tut weh.}}؟', 'راسي كيوجعني', ['سناني كيوجعوني', 'عندي وجع البطن', 'يدي كتوجعني'], '{{wehtun}} = يوجع.'),
  mc('شنو معنى {{Ich habe Zahnschmerzen.}}؟', 'عندي وجع الأسنان', ['عندي وجع الراس', 'سناني كبار', 'كنغسل سناني'], '{{Zahn + schmerzen}}.'),
  mc('شنو هي الجملة الصحيحة؟', 'Meine Zähne tun weh.', ['Meine Zähne tut weh.', 'Meine Zähne tue weh.', 'Meine Zähne tust weh.'], 'جمع ← {{tun}}.'),
  mc('شنو هي الجملة الصحيحة؟', 'Mein Kopf tut weh.', ['Mein Kopf tun weh.', 'Mein Kopf tue weh.', 'Mein Kopf tust weh.'], 'مفرد ← {{tut}}.'),
  mc('شنو هي الكلمة الصحيحة؟', 'wehtun', ['wehmachen', 'wehsein', 'wehhaben'], '{{wehtun}} ✓، و {{wehmachen}} ما كنقولوهاش.'),
  mt([['Kopf', 'Kopfschmerzen'], ['Zahn', 'Zahnschmerzen'], ['Bauch', 'Bauchschmerzen'], ['Hals', 'Halsschmerzen']], '{{Körperteil + schmerzen}}.'),
  tf('{{Mein Kopf tut weh.}} جملة صحيحة.', true, 'مفرد ← {{tut}}.'),
  tf('{{Meine Zähne tut weh.}} جملة صحيحة.', false, 'جمع ← {{tun}}.'),
  tf('{{Ich habe Zahnschmerzen.}} جملة صحيحة.', true, '{{Zahnschmerzen}}.'),
  tf('{{wehmachen}} كلمة صحيحة.', false, 'نقولو {{wehtun}}.'),
  tf('{{Das Weh}} = {{Die Schmerzen}}.', true, '{{Die Schmerzen = Das Weh}}.'),
  od(['Mein', 'Kopf', 'tut', 'weh.'], '{{Mein Kopf tut weh.}}'),
  od(['Meine', 'Zähne', 'tun', 'weh.'], '{{Meine Zähne tun weh.}}'),
  od(['Ich', 'habe', 'Kopfschmerzen.'], '{{Ich habe Kopfschmerzen.}}'),
  od(['Ich', 'habe', 'Zahnschmerzen.'], '{{Ich habe Zahnschmerzen.}}'),
  od(['Mein', 'Bauch', 'tut', 'weh.'], '{{Mein Bauch tut weh.}}')
];

SCH.forEach(function (r, i) {
  var oth = [SCH[(i + 3) % 16], SCH[(i + 7) % 16], SCH[(i + 11) % 16]];
  qs.push(mc('شنو معنى {{' + r[3] + '}}؟', 'وجع ' + r[2], oth.map(function (o) { return 'وجع ' + o[2]; }), '{{' + r[1] + ' + schmerzen}} = ' + 'وجع ' + r[2] + '.'));
  qs.push(mc('شنو هو بالألمانية: وجع ' + r[2] + '؟', r[3], oth.map(function (o) { return o[3]; }), 'وجع ' + r[2] + ' = {{' + r[3] + '}}.'));
});
[0, 1, 2, 4, 6, 7, 10, 12, 14, 15].forEach(function (i) {
  var r = SCH[i];
  qs.push(fl('وجع ' + r[2] + ' = ___ (Ich habe ___.)', [r[3]], '{{' + r[3] + '}}.', r[3].charAt(0) + '...'));
});
qs = qs.concat([
  mt([['der Kopf', 'Kopfschmerzen'], ['der Zahn', 'Zahnschmerzen'], ['der Bauch', 'Bauchschmerzen'], ['der Rücken', 'Rückenschmerzen'], ['der Hals', 'Halsschmerzen']], 'Körperteil + {{schmerzen}}.'),
  mt([['das Ohr', 'Ohrenschmerzen'], ['das Auge', 'Augenschmerzen'], ['die Nase', 'Nasenschmerzen'], ['der Mund', 'Mundschmerzen'], ['die Brust', 'Brustschmerzen']], 'Körperteil + {{schmerzen}}.'),
  mt([['der Fuß', 'Fußschmerzen'], ['die Hand', 'Handschmerzen'], ['das Bein', 'Beinschmerzen'], ['das Knie', 'Knieschmerzen'], ['die Schulter', 'Schulterschmerzen']], 'Körperteil + {{schmerzen}}.'),
  mt([['Mein Kopf tut weh.', 'Ich habe Kopfschmerzen.'], ['Mein Bauch tut weh.', 'Ich habe Bauchschmerzen.'], ['Mein Rücken tut weh.', 'Ich habe Rückenschmerzen.'], ['Mein Hals tut weh.', 'Ich habe Halsschmerzen.'], ['Mein Knie tut weh.', 'Ich habe Knieschmerzen.']], 'نفس المعنى بجوج طرق.'),
  mt([['Meine Zähne tun weh.', 'Ich habe Zahnschmerzen.'], ['Meine Augen tun weh.', 'Ich habe Augenschmerzen.'], ['Meine Ohren tun weh.', 'Ich habe Ohrenschmerzen.'], ['Meine Füße tun weh.', 'Ich habe Fußschmerzen.'], ['Meine Hände tun weh.', 'Ich habe Handschmerzen.']], 'نفس المعنى بجوج طرق.'),
  tf('{{Bauchschmerzen}} = وجع البطن.', true, '{{Bauch + schmerzen}}.'),
  tf('{{Rückenschmerzen}} = وجع الركبة.', false, '{{Rücken}} = الظهر، والركبة {{Knieschmerzen}}.'),
  tf('{{Schulterschmerzen}} = وجع الكتف.', true, '{{die Schulter}} = الكتف.'),
  tf('{{Brustschmerzen}} = وجع الصدر.', true, '{{die Brust}} = الصدر.'),
  tf('{{Ich habe Kopfschmerzen.}} و {{Mein Kopf tut weh.}} عندهم نفس المعنى.', true, 'جوج طرق باش نقولو وجع الراس.'),
  od(['Ich', 'habe', 'Rückenschmerzen.'], '{{Rückenschmerzen}} = وجع الظهر.'),
  od(['Ich', 'habe', 'Augenschmerzen.'], '{{Augenschmerzen}} = وجع العين.'),
  od(['Mein', 'Knie', 'tut', 'weh.'], '{{das Knie}} مفرد ← {{tut}}.'),
  od(['Meine', 'Füße', 'tun', 'weh.'], '{{die Füße}} جمع ← {{tun}}.')
]);

module.exports = [
  { id: 'g-tun', sec: 'Grammatik', title: 'Konjugation Verb: tun', ar: 'tun = machen', n: NT, q: qt },
  { id: 'g-imperativ', sec: 'Grammatik', title: 'Imperativ', ar: 'lern, arbeite, kauf ein, fahr, hab, sei', n: NI, q: qi },
  { id: 'l-schmerzen', sec: 'Lektionen', title: 'Die Schmerzen = Das Weh', ar: 'الألم', n: NS, q: qs }
];
