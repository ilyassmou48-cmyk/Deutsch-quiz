// Grammatik: Das Perfekt - regelmäßige (schwache) Verben  (notebook/poster Dec 18)
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt;
function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }
function tbl(head, rows) {
  var t = '<table class="mini wrap" dir="ltr" style="width:100%;direction:ltr"><tr>' + head.map(function (h) { return '<td class="de"><b>' + h + '</b></td>'; }).join('') + '</tr>';
  rows.forEach(function (r) { t += '<tr>' + r.map(function (c, i) { return '<td class="de">' + (i === 0 ? '<b>' + c + '</b>' : c) + '</td>'; }).join('') + '</tr>'; });
  return t + '</table>';
}
// [infinitive, Partizip II, tag, sentence (with Partizip II at the end), subject-free fill text]
var VB = [
  ['machen', 'gemacht', '', 'Ich habe die Hausaufgaben gemacht.'], ['lernen', 'gelernt', '', 'Ich habe Deutsch gelernt.'],
  ['kaufen', 'gekauft', '', 'Ich habe ein Brot gekauft.'], ['verkaufen', 'verkauft', 'untrennbar (ver-)', 'Er hat das Auto verkauft.'],
  ['bezahlen', 'bezahlt', 'untrennbar (be-)', 'Ich habe die Rechnung bezahlt.'], ['fragen', 'gefragt', '', 'Wir haben den Lehrer gefragt.'],
  ['sagen', 'gesagt', '', 'Sie hat nichts gesagt.'], ['spielen', 'gespielt', '', 'Die Kinder haben Fußball gespielt.'],
  ['arbeiten', 'gearbeitet', '', 'Ich habe gestern gearbeitet.'], ['wohnen', 'gewohnt', '', 'Er hat in Berlin gewohnt.'],
  ['leben', 'gelebt', '', ''], ['lieben', 'geliebt', '', ''], ['brauchen', 'gebraucht', '', ''],
  ['suchen', 'gesucht', '', 'Ich habe meinen Schlüssel gesucht.'], ['warten', 'gewartet', '', 'Wir haben lange gewartet.'],
  ['hören', 'gehört', '', 'Ich habe einen Podcast gehört.'], ['erklären', 'erklärt', 'untrennbar (er-)', 'Der Lehrer hat die Regel erklärt.'],
  ['vorbereiten', 'vorbereitet', 'trennbar (vor-) + be-', 'Ich habe das Essen vorbereitet.'], ['bedienen', 'bedient', 'untrennbar (be-)', ''],
  ['studieren', 'studiert', '-ieren', 'Sie hat Medizin studiert.'], ['telefonieren', 'telefoniert', '-ieren', 'Ich habe mit meiner Mutter telefoniert.'],
  ['zeigen', 'gezeigt', '', 'Er hat mir das Foto gezeigt.'], ['öffnen', 'geöffnet', '', 'Ich habe das Fenster geöffnet.'],
  ['besuchen', 'besucht', 'untrennbar (be-)', 'Wir haben unsere Oma besucht.'], ['putzen', 'geputzt', '', 'Ich habe das Bad geputzt.'],
  ['kochen', 'gekocht', '', 'Er hat Suppe gekocht.'], ['erzählen', 'erzählt', 'untrennbar (er-)', ''],
  ['haben', 'gehabt', 'Mischverb', ''], ['einkaufen', 'eingekauft', 'trennbar (ein-)', 'Ich habe heute eingekauft.'],
  ['bestellen', 'bestellt', 'untrennbar (be-)', 'Die Gäste haben Pizza bestellt.']
];
var TR = {"bestellen": "يطلب (commander)", "machen": "يدير", "lernen": "يتعلم", "kaufen": "يشري", "verkaufen": "يبيع", "bezahlen": "يخلص", "fragen": "يسول", "sagen": "يقول", "spielen": "يلعب", "arbeiten": "يخدم", "wohnen": "يسكن", "leben": "يعيش", "lieben": "يحب", "brauchen": "يحتاج", "suchen": "يقلب على", "warten": "ينتظر", "hören": "يسمع", "erklären": "يشرح", "vorbereiten": "يحضّر / يوجّد", "bedienen": "يخدم (الزبون)", "studieren": "يدرس (جامعي)", "telefonieren": "يتصل (بالهاتف)", "zeigen": "يوري", "öffnen": "يفتح", "besuchen": "يزور", "putzen": "ينظف", "kochen": "يطبخ", "erzählen": "يحكي", "haben": "عندو", "einkaufen": "يتسوق"};
var rows = VB.map(function (v, i) { return [String(i + 1), v[0] + '<span class="gtr" dir="rtl">' + TR[v[0]] + '</span>', '<b>' + v[1] + '</b>', v[2]]; });
var NOTE = fm('<div class="gp8"><div class="gp8h" dir="ltr"><b>Das Perfekt: schwache Verben mit haben</b><small dir="rtl">الجزء الأول · الأفعال المنتظمة مع haben</small></div>' +
  '<p dir="rtl"><bdi class="de" dir="ltr"><b>Das Perfekt</b></bdi> مع الأفعال المنتظمة = <bdi class="de" dir="ltr"><b>schwache Verben</b></bdi> (<bdi class="de" dir="ltr">regelmäßige Verben</bdi>).</p>' +
  '<p dir="rtl">القاعدة: <bdi class="de" dir="ltr"><b>Infinitiv → Partizip II</b></bdi>: كنحيدو <bdi class="de" dir="ltr">-en</bdi> ديال الـ Infinitiv، وكنزيدو <bdi class="de" dir="ltr"><b>ge</b></bdi> فالقدام و<bdi class="de" dir="ltr"><b>t</b></bdi> فالأخر: <bdi class="de" dir="ltr"><b>ge…t</b></bdi>.</p>' +
  '<p dir="rtl"><bdi class="de" dir="ltr">machen → <b>gemacht</b></bdi></p>' +
  '<p dir="rtl">الـ Partizip II كيمشي فـ <b>آخر الجملة</b> (<bdi class="de" dir="ltr">am Ende</bdi>)، وكلشي هاد الأفعال كيجيو مع <bdi class="de" dir="ltr"><b>haben</b></bdi>: <bdi class="de" dir="ltr">Ich <b>habe</b> Deutsch <b>gelernt</b>.</bdi></p>' +
  tbl(['#', 'Infinitiv', 'Partizip II', 'ملاحظة'], rows) +
  '<p dir="rtl"><b>إمتى ما كنزيدوش ge؟</b> (الـ Partizip II كيبقى غير بـ <bdi class="de" dir="ltr">t</bdi>)</p>' +
  '<p dir="rtl">1) إلا كان الفعل ديجا فيه <bdi class="de" dir="ltr"><b>Präfix ge-</b></bdi> (ماشي غير حرف <bdi class="de" dir="ltr">ge</bdi> فالجذع): <bdi class="de" dir="ltr"><span style="color:#ff4d4d;text-decoration:underline;text-decoration-color:#ff4d4d;text-decoration-thickness:2px;text-underline-offset:3px">ge</span>nießen ⇒ gegenossen ❌ ⇒ <span style="color:#ff4d4d;text-decoration:underline;text-decoration-color:#ff4d4d;text-decoration-thickness:2px;text-underline-offset:3px">ge</span>nossen ✅</bdi><br>ولكن إلا كان <bdi class="de" dir="ltr">ge</bdi> غير جزء من الجذع (<bdi class="de" dir="ltr">Stamm</bdi>) بحال <bdi class="de" dir="ltr">gehen</bdi> و<bdi class="de" dir="ltr">geben</bdi>، كنزيدو <bdi class="de" dir="ltr">ge</bdi> عادي: <bdi class="de" dir="ltr"><span style="white-space:nowrap">geben → <b>gegeben</b></span> · <span style="white-space:nowrap">gehen → <b>gegangen</b></span></bdi></p>' +
  '<p dir="rtl">2) <bdi class="de" dir="ltr"><b>untrennbare Verben</b></bdi>: الفعل عندو Präfix (بحال <bdi class="de" dir="ltr">be-, ver-, er-</bdi>)، حيت الـ Präfix هو بحال <bdi class="de" dir="ltr">ge</bdi> ديجا كاين. ما غاديش تزيد ge:<br><bdi class="de" dir="ltr">verkaufen → <b>verkauft</b> · bezahlen → <b>bezahlt</b> · erklären → <b>erklärt</b> · besuchen → <b>besucht</b></bdi></p>' +
  '<p dir="rtl">3) <bdi class="de" dir="ltr"><b>Präfix – Präfix – Stamm</b></bdi>: <bdi class="de" dir="ltr">vorbereiten</bdi> فعل <bdi class="de" dir="ltr">trennbar</bdi> (<bdi class="de" dir="ltr">vor</bdi>) ولكن عندو Präfix ثاني (<bdi class="de" dir="ltr">be</bdi>) قبل الـ Stamm (<bdi class="de" dir="ltr">reiten</bdi>)، حالة خاصة: ما كنزيدوش ge فالوسط ⇒ <bdi class="de" dir="ltr"><b>vorbereitet</b></bdi>.</p>' +
  '<p dir="rtl">4) الأفعال اللي كيساليو بـ <bdi class="de" dir="ltr"><b>-ieren</b></bdi>: <bdi class="de" dir="ltr">studieren → <b>studiert</b> · telefonieren → <b>telefoniert</b></bdi>.</p>' +
  '<p dir="rtl">والأفعال <bdi class="de" dir="ltr">trennbar</bdi> العادية كنزيدو <bdi class="de" dir="ltr">ge</bdi> فالوسط: <bdi class="de" dir="ltr">einkaufen → <b>ein<u>ge</u>kauft</b></bdi>.</p>'
);

var q = [];
// Partizip II per verb (deterministic distractors)
function wrongs(inf, pp, k) {
  var stem = inf.replace(/e?n$/, ''), c = [];
  if (!/^ge/.test(pp)) c.push('ge' + pp);
  c.push(stem + 't', 'ge' + stem + 'en', inf, 'ge' + inf);
  if (/^eingekauft$/.test(pp)) c = ['gekauft', 'geeinkauft', 'einkauft'];
  if (pp === 'vorbereitet') c = ['gevorbereitet', 'vorgebereitet', 'vorbereiten'];
  var seen = {}, out = [];
  c.forEach(function (x) { if (x !== pp && !seen[x]) { seen[x] = 1; out.push(x); } });
  while (out.length < 3) out.push(pp + 'e'.repeat(out.length + 1));
  var r = out.slice(0, 4); return [r[k % r.length], r[(k + 1) % r.length], r[(k + 2) % r.length]];
}
VB.forEach(function (v, i) {
  var m1 = mc('شنو هو الـ Partizip II ديال {{' + v[0] + '}}؟', v[1], wrongs(v[0], v[1], i), '{{' + v[0] + ' → ' + v[1] + '}}' + (v[2] ? ' (' + v[2] + ')' : '') + '.'); m1.tr2 = TR[v[0]] + ' ({{' + v[0] + '}})'; q.push(m1);
});
[0, 1, 2, 5, 6, 7, 8, 9, 13, 14, 15, 21, 24, 25].forEach(function (i) {
  var v = VB[i]; var f0 = fl('{{' + v[0] + '}} → Partizip II: ___', [v[1]], '{{' + v[0] + ' → ' + v[1] + '}}.', v[1].charAt(0) + '...'); f0.tr2 = TR[v[0]] + ' ({{' + v[0] + '}})'; q.push(f0);
});
var EXTRA = {"zeigen": ["Ich habe meiner Mutter mein Auto gezeigt."]};
var TR2 = {"Ich habe meiner Mutter mein Auto gezeigt.": "وريت أمي السيارة ديالي.", "Er hat mir das Foto gezeigt.": "هو وراني الصورة.", "Die Gäste haben Pizza bestellt.": "الضيوف طلبو بيتزا (commandé).", "Ich habe die Hausaufgaben gemacht.": "درت الواجبات المنزلية.", "Ich habe Deutsch gelernt.": "تعلمت الألمانية.", "Ich habe ein Brot gekauft.": "شريت خبزة.", "Er hat das Auto verkauft.": "هو باع الطوموبيل.", "Ich habe die Rechnung bezahlt.": "خلصت الفاتورة.", "Wir haben den Lehrer gefragt.": "سولنا الأستاذ.", "Sie hat nichts gesagt.": "هي ما قالت والو.", "Die Kinder haben Fußball gespielt.": "الأطفال لعبو كرة القدم.", "Ich habe gestern gearbeitet.": "خدمت البارح.", "Er hat in Berlin gewohnt.": "هو كان ساكن فبرلين.", "Ich habe meinen Schlüssel gesucht.": "قلبت على المفتاح ديالي.", "Wir haben lange gewartet.": "تسنينا بزاف.", "Ich habe einen Podcast gehört.": "سمعت بودكاست.", "Der Lehrer hat die Regel erklärt.": "الأستاذ شرح القاعدة.", "Sie hat Medizin studiert.": "هي قرات الطب.", "Ich habe mit meiner Mutter telefoniert.": "تكلمت مع ماما بالتيليفون.", "Ich habe das Fenster geöffnet.": "فتحت الشباك.", "Wir haben unsere Oma besucht.": "زرنا الجدة ديالنا.", "Ich habe das Bad geputzt.": "نظفت الحمام.", "Er hat Suppe gekocht.": "هو طيب الشوربة.", "Ich habe heute eingekauft.": "تسوقت اليوم.", "Ich habe das Essen vorbereitet.": "حضّرت الماكلة."};

// Beispiele (sentences used in the questions)
(function () {
  var h = '<div dir="ltr" style="margin:18px 0 6px;text-align:right;font-weight:700">Beispiele</div>';
  VB.forEach(function (v) {
    if (!v[3]) return;
    var sent = v[3].replace(v[1], '<b>' + v[1] + '</b>');
    h += '<div dir="rtl" style="display:flex;align-items:center;gap:12px;margin:10px 0;line-height:1.5;border-bottom:1px solid rgba(255,255,255,.1);padding-bottom:8px"><bdi dir="ltr" class="de" style="flex:1.8;text-align:right;display:block">' + sent + '</bdi><div dir="rtl" style="flex:1;font-size:.8em;opacity:.8;text-align:left">' + (TR2[v[3]] || '') + '</div></div>';
    (EXTRA[v[0]] || []).forEach(function (e) {
      h += '<div dir="rtl" style="display:flex;align-items:center;gap:12px;margin:10px 0;line-height:1.5;border-bottom:1px solid rgba(255,255,255,.1);padding-bottom:8px"><bdi dir="ltr" class="de" style="flex:1.8;text-align:right;display:block">' + e.replace(v[1], '<b>' + v[1] + '</b>') + '</bdi><div dir="rtl" style="flex:1;font-size:.8em;opacity:.8;text-align:left">' + (TR2[e] || '') + '</div></div>';
    });
  });
  NOTE += h;
})();
// sentences: fill + order
VB.forEach(function (v) {
  if (!v[3]) return;
  var s = v[3], blank = s.replace(v[1], '___');
  var f1 = fl('{{' + blank + '}} (' + v[0] + ')', [v[1]], '{{' + s + '}}', v[1].charAt(0) + '...'); f1.tr2 = TR2[s]; q.push(f1);
  var t = s.split(' '); if (t.length >= 3 && t.length <= 7) { var o1 = od(t, '{{' + s + '}}'); o1.tr2 = TR2[s]; q.push(o1); }
});
Object.keys(EXTRA).forEach(function (nm) {
  var v = VB.filter(function (x) { return x[0] === nm; })[0];
  EXTRA[nm].forEach(function (sx) {
    var f1 = fl('{{' + sx.replace(v[1], '___') + '}} (' + v[0] + ')', [v[1]], '{{' + sx + '}}', v[1].charAt(0) + '...'); f1.tr2 = TR2[sx]; q.push(f1);
    var tk = sx.split(' '); if (tk.length >= 3 && tk.length <= 7) { var o1 = od(tk, '{{' + sx + '}}'); o1.tr2 = TR2[sx]; q.push(o1); }
  });
});
q = q.concat([
  mc('شنو هي القاعدة ديال الـ Partizip II مع schwache Verben؟', 'ge + Stamm + t', ['Stamm + en', 'ge + Stamm + en', 'Stamm + ge + t'], '{{machen → ge + mach + t = gemacht}}.'),
  mc('مع شنو Hilfsverb كيجيو هاد الأفعال فالـ Perfekt؟', 'haben', ['sein', 'werden', 'können'], '{{Ich habe Deutsch gelernt.}}'),
  mc('فين كيمشي الـ Partizip II فالجملة؟', 'فآخر الجملة (am Ende)', ['فالبداية', 'بعد الفاعل', 'قبل haben'], '{{Ich habe Deutsch gelernt.}}'),
  mc('شنو كنسميو الأفعال المنتظمة بالألمانية؟', 'schwache Verben', ['starke Verben', 'Modalverben', 'trennbare Verben'], '{{schwache Verben = regelmäßige Verben}}.'),
  mc('علاش {{verkaufen}} ← {{verkauft}} (بلا ge)؟', 'حيت هو untrennbares Verb (عندو Präfix ver-)', ['حيت هو Modalverb', 'حيت كيسالي بـ -ieren', 'حيت هو Mischverb'], '{{untrennbare Verben}} ما كيزيدوش ge.'),
  mc('علاش {{studieren}} ← {{studiert}} (بلا ge)؟', 'حيت كيسالي بـ -ieren', ['حيت عندو Präfix be-', 'حيت هو trennbar', 'حيت كيجي مع sein'], 'كل فعل كيسالي بـ {{-ieren}}: بلا ge.'),
  mc('علاش {{vorbereiten}} ← {{vorbereitet}} (بلا ge فالوسط)؟', 'حيت عندو جوج Präfix: vor- و be-', ['حيت كيسالي بـ -ieren', 'حيت ماشي فعل', 'حيت هو Modalverb'], '{{Präfix – Präfix – Stamm}}.'),
  mc('أي وحد فيهم الصحيح؟', 'bezahlt', ['gebezahlt', 'bezahlen', 'gebezahlen'], '{{be-}} Präfix ← بلا ge.'),
  mc('أي وحد فيهم الصحيح؟', 'eingekauft', ['gekauft', 'geeinkauft', 'einkauft'], '{{einkaufen}} trennbar ← {{ein + ge + kauft}}.'),
  tf('{{geverkauft}} صحيحة.', false, '{{verkaufen → verkauft}}.'),
  tf('{{verkauft}} هو الـ Partizip II ديال {{verkaufen}}.', true, '{{ver-}} untrennbar.'),
  tf('{{gemacht}} هو الـ Partizip II ديال {{machen}}.', true, '{{ge + mach + t}}.'),
  tf('{{gestudiert}} صحيحة.', false, '{{studieren → studiert}}.'),
  tf('{{telefoniert}} صحيحة.', true, '{{-ieren}} ← بلا ge.'),
  tf('{{gebesucht}} صحيحة.', false, '{{besuchen → besucht}}.'),
  tf('{{eingekauft}} هو الـ Partizip II ديال {{einkaufen}}.', true, '{{ein + ge + kauft}}.'),
  tf('كلشي الأفعال فهاد الدرس كيجيو مع {{haben}}.', true, '{{haben + Partizip II}}.'),
  tf('الـ Partizip II كيجي فبداية الجملة.', false, 'كيجي فآخر الجملة.'),
  mt([['machen', 'gemacht'], ['lernen', 'gelernt'], ['kaufen', 'gekauft'], ['spielen', 'gespielt'], ['fragen', 'gefragt']], 'ge + Stamm + t.'),
  mt([['verkaufen', 'verkauft'], ['bezahlen', 'bezahlt'], ['erklären', 'erklärt'], ['besuchen', 'besucht'], ['erzählen', 'erzählt']], 'untrennbare Verben ← بلا ge.'),
  mt([['studieren', 'studiert'], ['telefonieren', 'telefoniert'], ['vorbereiten', 'vorbereitet'], ['einkaufen', 'eingekauft'], ['arbeiten', 'gearbeitet']], 'الحالات الخاصة.')
]);
module.exports = [{ id: 'g-perfekt', sec: 'Grammatik', title: 'Das Perfekt: schwache Verben mit haben', ar: 'الماضي (Perfekt) · الجزء الأول', n: NOTE, q: q }];
