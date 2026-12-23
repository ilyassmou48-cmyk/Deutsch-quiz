// Grammatik: Das Perfekt - starke (unregelmäßige) Verben mit haben (Teil 2, Dec 20)
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt;
function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }
function tbl(head, rows) {
  var t = '<table class="mini wrap" dir="ltr" style="width:100%;direction:ltr"><tr>' + head.map(function (h) { return '<td class="de"><b>' + h + '</b></td>'; }).join('') + '</tr>';
  rows.forEach(function (r) { t += '<tr>' + r.map(function (c, i) { return '<td class="de">' + (i === 0 ? '<b>' + c + '</b>' : c) + '</td>'; }).join('') + '</tr>'; });
  return t + '</table>';
}
var VB = [
  ["sprechen", "gesprochen", "", "Du hast laut gesprochen."],
  ["treffen", "getroffen", "", "Er hat seinen Freund getroffen."],
  ["nehmen", "genommen", "", "Du hast einen Kaffee genommen."],
  ["essen", "gegessen", "", "Sie hat einen Salat gegessen."],
  ["lesen", "gelesen", "", "Er hat ein Buch gelesen."],
  ["schlafen", "geschlafen", "", "Du hast früh geschlafen."],
  ["schreiben", "geschrieben", "", "Er hat einen Brief geschrieben."],
  ["gießen", "gegossen", "", "Er hat Blumen gegossen."],
  ["genießen", "genossen", "Präfix ge- ديجا كاين", "Ich habe Urlaub genossen."],
  ["trinken", "getrunken", "", "Sie hat Wasser getrunken."],
  ["sehen", "gesehen", "", "Ich habe einen Film gesehen."],
  ["geben", "gegeben", "", "Sie hat viel Geld gegeben."],
  ["helfen", "geholfen", "(helfen ديما يحتاج Dativ)", "Er hat gestern geholfen."],
  ["finden", "gefunden", "", "Ich habe meinen Schlüssel gefunden."],
  ["singen", "gesungen", "", "Er hat ein Lied gesungen."],
  ["gewinnen", "gewonnen", "", "Wir haben das Spiel gewonnen."],
  ["verlieren", "verloren", "untrennbar (ver-)", "Er hat sein Handy verloren."],
  ["beginnen", "begonnen", "untrennbar (be-)", "Der Unterricht hat um acht Uhr begonnen."],
  ["werfen", "geworfen", "", "Er hat den Ball geworfen."],
  ["vergessen", "vergessen", "untrennbar (ver-)", "Ich habe das Passwort vergessen."],
  ["verstehen", "verstanden", "untrennbar (ver-)", "Ich habe die Aufgabe verstanden."],
  ["empfehlen", "empfohlen", "untrennbar (emp-)", "Der Arzt hat mir Tabletten empfohlen."],
  ["entscheiden", "entschieden", "untrennbar (ent-)", ""],
  ["schneiden", "geschnitten", "", "Ich habe das Brot geschnitten."],
  ["schließen", "geschlossen", "", "Sie hat die Tür geschlossen."],
  ["bitten", "gebeten", "", "Ich habe um Hilfe gebeten."],
  ["ziehen", "gezogen", "", "Er hat den Koffer gezogen."],
  ["riechen", "gerochen", "", "Ich habe Kaffee gerochen."],
  ["backen", "gebacken", "", "Sie hat einen Kuchen gebacken."]
];
var TR = {"sprechen": "يتكلم", "treffen": "يلتقي", "nehmen": "يأخذ", "essen": "يأكل", "lesen": "يقرأ", "schreiben": "يكتب", "gießen": "يسقي / يصب", "genießen": "يستمتع بـ", "trinken": "يشرب", "sehen": "يرى", "geben": "يعطي", "helfen": "يساعد", "finden": "يجد", "singen": "يغني", "gewinnen": "يربح", "verlieren": "يخسر", "beginnen": "يبدأ", "werfen": "يرمي", "vergessen": "ينسى", "verstehen": "يفهم", "empfehlen": "ينصح بـ", "entscheiden": "يقرر", "schneiden": "يقطع", "schließen": "يغلق", "bitten": "يطلب", "ziehen": "يجر", "riechen": "يشم", "backen": "يخبز", "schlafen": "ينعس"};
var TR2 = {"Meine Mutter hat Fisch gegessen.": "أمي أكلت السمك.", "Hast du schon gegessen?": "واش كليتي ديجا؟", "Ich habe noch nichts gegessen.": "ما زال ما كليت والو.", "Ich habe ein schönes Buch gelesen.": "قرأت كتاباً جميلاً.", "Ich habe einen schönen Roman gelesen.": "قرأت رواية جميلة.", "Ich habe eine schöne Geschichte gelesen.": "قرأت قصة جميلة.", "Ich habe das Essen genossen.": "استمتعت بالأكل.", "Wir haben den Urlaub genossen.": "استمتعنا بالعطلة.", "Er hat seinen Kaffee genossen.": "استمتع بشرب قهوته.", "Ich habe das Fenster schon geschlossen.": "سديت الشرجم ديجا.", "Real Madrid hat gestern verloren.": "ريال مدريد انهزم / خسر البارح.", "Ahmed hat das Essen gerochen.": "أحمد شمّ الماكلة.", "Ich habe einen schönen Duft gerochen.": "شميت رائحة زوينة.", "Hast du den Rauch gerochen?": "واش شميتي الدخان؟", "Wir haben Kaffee gerochen.": "شمّينا ريحة القهوة.", "Das Spiel hat um sieben Uhr begonnen.": "المباراة بدات مع 7.", "Das Fußballspiel hat schon begonnen.": "مباراة كرة القدم بدات ديجا.", "Hast du genug Wasser getrunken?": "واش شربت الماء بما فيه الكفاية؟", "Ich habe meinen Schlüssel gefunden.": "لقيت المفتاح ديالي.", "Wir haben das Spiel gewonnen.": "ربحنا المباراة.", "Er hat sein Handy verloren.": "هو ضيع التيليفون ديالو (il a perdu).", "Der Unterricht hat um acht Uhr begonnen.": "الدرس بدا على 8.", "Er hat den Ball geworfen.": "هو رمى الكرة.", "Ich habe das Passwort vergessen.": "نسيت كلمة السر.", "Ich habe die Aufgabe verstanden.": "فهمت التمرين.", "Ich habe das Brot geschnitten.": "قطعت الخبز.", "Sie hat die Tür geschlossen.": "هي سدات الباب.", "Er hat den Koffer gezogen.": "هو جر الفاليزة.", "Ich habe Kaffee gerochen.": "شميت القهوة.", "Sie hat einen Kuchen gebacken.": "هي خبزات كيك.", "Du hast laut gesprochen.": "هضرتي بصوت عالي.", "Er hat seinen Freund getroffen.": "هو تلاقى صاحبو.", "Du hast einen Kaffee genommen.": "خديتي قهوة.", "Sie hat einen Salat gegessen.": "هي كلات سلطة.", "Er hat ein Buch gelesen.": "هو قرا كتاب.", "Du hast früh geschlafen.": "نعستي بكري.", "Er hat einen Brief geschrieben.": "هو كتب رسالة.", "Er hat Blumen gegossen.": "هو سقى الورد.", "Ich habe Urlaub genossen.": "استمتعت بالعطلة.", "Sie hat Wasser getrunken.": "هي شربات الماء.", "Ich habe einen Film gesehen.": "شفت فيلم.", "Sie hat viel Geld gegeben.": "هي عطات بزاف ديال الفلوس.", "Er hat gestern geholfen.": "هو عاون البارح.", "Er hat ein Lied gesungen.": "هو غنى أغنية.", "Der Arzt hat mir Tabletten empfohlen.": "الطبيب نصحني بالكنانين.", "Ich habe um Hilfe gebeten.": "طلبت المساعدة.", "Wir haben den Bus genommen.": "ركبنا الطوبيس / خذينا الطوبيس.", "Wir haben ein Taxi genommen.": "خذينا طاكسي.", "Ich habe den Zug genommen.": "خديت القطار.", "Er hat ein Taxi genommen.": "خدا طاكسي.", "Ich habe meinem Bruder geholfen.": "عاونت خويا.", "Ich habe meinen Freunden einen Film empfohlen.": "نصحت أصدقائي بفيلم."};
var EXTRA = {"lesen": ["Ich habe ein schönes Buch gelesen.", "Ich habe einen schönen Roman gelesen.", "Ich habe eine schöne Geschichte gelesen."], "essen": ["Meine Mutter hat Fisch gegessen.", "Hast du schon gegessen?", "Ich habe noch nichts gegessen."], "riechen": ["Ahmed hat das Essen gerochen.", "Ich habe einen schönen Duft gerochen.", "Hast du den Rauch gerochen?", "Wir haben Kaffee gerochen."], "verlieren": ["Real Madrid hat gestern verloren."], "schließen": ["Ich habe das Fenster schon geschlossen."], "genießen": ["Ich habe das Essen genossen.", "Wir haben den Urlaub genossen.", "Er hat seinen Kaffee genossen."], "beginnen": ["Das Spiel hat um sieben Uhr begonnen.", "Das Fußballspiel hat schon begonnen."], "trinken": ["Hast du genug Wasser getrunken?"], "nehmen": ["Wir haben den Bus genommen.", "Wir haben ein Taxi genommen.", "Ich habe den Zug genommen.", "Er hat ein Taxi genommen."], "helfen": ["Ich habe meinem Bruder geholfen."], "empfehlen": ["Ich habe meinen Freunden einen Film empfohlen."]};
function dv(n) { return n === 'helfen' ? ' (ديما يحتاج Dativ)' : ''; }
var rows = VB.map(function (v, i) { return [String(i + 1), v[0] + '<span class="gtr" dir="rtl">' + TR[v[0]] + '</span>', '<b>' + v[1] + '</b>', v[2]]; });
var GR = [
  ['Gruppe 1', 'e → o', ['sprechen', 'treffen', 'nehmen', 'helfen', 'empfehlen', 'werfen']],
  ['Gruppe 2', 'ei → ie', ['schreiben', 'entscheiden']],
  ['Gruppe 3', 'ei → i', ['schneiden']],
  ['Gruppe 4', 'i → u', ['trinken', 'finden', 'singen']],
  ['Gruppe 5', 'i → o', ['gewinnen', 'beginnen']],
  ['Gruppe 6', 'e → a', ['verstehen']],
  ['Gruppe 7', 'i → e', ['bitten']],
  ['Gruppe 8', 'ie → o', ['gießen', 'genießen', 'schließen', 'ziehen', 'riechen', 'verlieren']],
  ['Keine Änderung', '', ['essen', 'lesen', 'sehen', 'geben', 'vergessen', 'backen', 'schlafen']]
];
function grp() {
  var h = '<p dir="rtl"><b>Klassifizierung nach Vokalwechsel</b> (تصنيف حسب تغيير الحرف):</p>', c = 0;
  GR.forEach(function (g) {
    h += '<p dir="ltr" style="margin:12px 0 4px"><b>' + g[0] + (g[1] ? ': ' + g[1] : '') + '</b></p>' +
      tbl(['#', 'Infinitiv', 'Partizip II', 'ملاحظة'], g[2].map(function (n) { var v = VB.filter(function (x) { return x[0] === n; })[0]; c++; return [String(c), n + '<span class="gtr" dir="rtl">' + TR[n] + '</span>', '<b>' + v[1] + '</b>', v[2]]; }));
  });
  return h;
}
var NOTE = fm('<div class="gp8"><div class="gp8h" dir="ltr"><b>Das Perfekt: starke Verben mit haben</b><small dir="rtl">الجزء الثاني · الأفعال الشاذة (unregelmäßige) مع haben</small></div>' +
  '<p dir="rtl"><bdi class="de" dir="ltr"><b>starke Verben</b></bdi> = <bdi class="de" dir="ltr"><b>unregelmäßige Verben</b></bdi> (الأفعال الشاذة).</p>' +
  '<p dir="rtl">القاعدة: <bdi class="de" dir="ltr"><b>ge + Stamm + en</b></bdi>، ولكن الـ Stamm <b>كيتبدل</b> (غالبا الحرف الصوتي): <bdi class="de" dir="ltr">sprechen → <b>gesprochen</b></bdi>. ماشي بحال schwache Verben (<bdi class="de" dir="ltr">ge…t</bdi>)، هنا الـ Partizip II كيسالي بـ <bdi class="de" dir="ltr"><b>-en</b></bdi>.</p>' +
  '<p dir="rtl">هاد الأفعال خصك <b>تحفظهم</b> (ما كاينش قاعدة وحدة للتبديل). والـ Partizip II كيمشي فـ <b>آخر الجملة</b>، والـ Hilfsverb هو <bdi class="de" dir="ltr"><b>haben</b></bdi>: <bdi class="de" dir="ltr">Ich <b>habe</b> einen Brief <b>geschrieben</b>.</bdi></p>' +
  '<p dir="rtl"><b>Präsens ← Perfekt</b> (من الدرس):</p>' +
  tbl(['Präsens', 'Perfekt mit haben'], [['Du sprichst laut.', 'Du hast laut <b>gesprochen</b>.'], ['Er trifft seinen Freund.', 'Er hat seinen Freund <b>getroffen</b>.'], ['Du nimmst einen Kaffee.', 'Du hast einen Kaffee <b>genommen</b>.'], ['Sie isst einen Salat.', 'Sie hat einen Salat <b>gegessen</b>.'], ['Er liest ein Buch.', 'Er hat ein Buch <b>gelesen</b>.'], ['Du schläfst früh.', 'Du hast früh <b>geschlafen</b>.'], ['Er schreibt einen Brief.', 'Er hat einen Brief <b>geschrieben</b>.'], ['Er gießt Blumen.', 'Er hat Blumen <b>gegossen</b>.'], ['Ich genieße Urlaub.', 'Ich habe Urlaub <b>genossen</b>.'], ['Sie trinkt Wasser.', 'Sie hat Wasser <b>getrunken</b>.']]) +
  grp() +
  '<p dir="rtl"><b>إمتى ما كنزيدوش ge؟</b></p>' +
  '<p dir="rtl">1) إلا كان الفعل ديجا فيه <bdi class="de" dir="ltr"><b>Präfix ge-</b></bdi> (ماشي غير حرف <bdi class="de" dir="ltr">ge</bdi> فالجذع): <bdi class="de" dir="ltr"><span style="color:#ff4d4d;text-decoration:underline;text-decoration-color:#ff4d4d;text-decoration-thickness:2px;text-underline-offset:3px">ge</span>nießen → <b><span style="color:#ff4d4d;text-decoration:underline;text-decoration-color:#ff4d4d;text-decoration-thickness:2px;text-underline-offset:3px">ge</span>nossen</b></bdi>.<br>ولكن إلا كان <bdi class="de" dir="ltr">ge</bdi> غير جزء من الجذع (<bdi class="de" dir="ltr">Stamm</bdi>) بحال <bdi class="de" dir="ltr">gehen</bdi> و<bdi class="de" dir="ltr">geben</bdi>، كنزيدو <bdi class="de" dir="ltr">ge</bdi> عادي: <bdi class="de" dir="ltr"><span style="white-space:nowrap">geben → <b>gegeben</b></span> · <span style="white-space:nowrap">gehen → <b>gegangen</b></span></bdi></p>' +
  '<p dir="rtl">2) <bdi class="de" dir="ltr"><b>untrennbare Verben</b></bdi> (<bdi class="de" dir="ltr">be-, ver-, emp-, ent-</bdi>): ما كنزيدوش ge:<br><bdi class="de" dir="ltr">verlieren → <b>verloren</b> · beginnen → <b>begonnen</b> · verstehen → <b>verstanden</b> · empfehlen → <b>empfohlen</b> · entscheiden → <b>entschieden</b></bdi></p>' +
  '<p dir="rtl">3) <bdi class="de" dir="ltr">vergessen → <b>vergessen</b></bdi>: الـ Partizip II بحال الـ Infinitiv بالضبط.</p>'
);

var q = [];
function wrongs(inf, pp, k) {
  var stem = inf.replace(/e?n$/, ''), c = [];
  c.push('ge' + stem + 't', 'ge' + inf, inf);
  if (!/^ge/.test(pp)) c.push('ge' + pp);
  var seen = {}, out = [];
  c.forEach(function (x) { if (x !== pp && !seen[x]) { seen[x] = 1; out.push(x); } });
  while (out.length < 3) out.push(pp + 'e'.repeat(out.length + 1));
  var r = out.slice(0, 4); return [r[k % r.length], r[(k + 1) % r.length], r[(k + 2) % r.length]];
}
VB.forEach(function (v, i) {
  var m1 = mc('شنو هو الـ Partizip II ديال {{' + v[0] + '}}' + dv(v[0]) + '؟', v[1], wrongs(v[0], v[1], i), '{{' + v[0] + ' → ' + v[1] + '}}' + (v[2] ? (v[2].charAt(0) === '(' ? ' ' + v[2] : ' (' + v[2] + ')') : '') + '.'); m1.tr2 = TR[v[0]] + ' ({{' + v[0] + '}})' + dv(v[0]); q.push(m1);
});
['sprechen', 'treffen', 'nehmen', 'essen', 'lesen', 'schlafen', 'schreiben', 'trinken', 'sehen', 'geben', 'helfen', 'finden', 'singen', 'werfen', 'schneiden', 'schließen', 'ziehen', 'backen'].forEach(function (nm) {
  var v = VB.filter(function (x) { return x[0] === nm; })[0]; var f0 = fl('{{' + v[0] + '}}' + dv(v[0]) + ' → Partizip II: ___', [v[1]], '{{' + v[0] + ' → ' + v[1] + '}}' + dv(v[0]) + '.', v[1].charAt(0) + '...'); f0.tr2 = TR[v[0]] + ' ({{' + v[0] + '}})' + dv(v[0]); q.push(f0);
});

// Beispiele (sentences used in the questions)
(function () {
  var h = '<div dir="ltr" style="margin:18px 0 6px;text-align:right;font-weight:700">Beispiele</div>';
  VB.forEach(function (v) {
    if (!v[3]) return;
    var sent = v[3].replace(v[1], '<b>' + v[1] + '</b>');
    h += '<div dir="rtl" style="display:flex;align-items:center;gap:12px;margin:10px 0;line-height:1.5;border-bottom:1px solid rgba(255,255,255,.1);padding-bottom:8px"><bdi dir="ltr" class="de" style="flex:1.8;text-align:right;display:block">' + sent + '</bdi><div dir="rtl" style="flex:1;font-size:.8em;opacity:.8;text-align:left">' + (TR2[v[3]] || '') + (v[0] === 'helfen' ? ' (helfen ديما يحتاج Dativ)' : '') + '</div></div>';
    (EXTRA[v[0]] || []).forEach(function (e) { h += '<div dir="rtl" style="display:flex;align-items:center;gap:12px;margin:10px 0;line-height:1.5;border-bottom:1px solid rgba(255,255,255,.1);padding-bottom:8px"><bdi dir="ltr" class="de" style="flex:1.8;text-align:right;display:block">' + e.replace(v[1], '<b>' + v[1] + '</b>') + '</bdi><div dir="rtl" style="flex:1;font-size:.8em;opacity:.8;text-align:left">' + TR2[e] + (v[0] === 'helfen' ? ' (helfen ديما يحتاج Dativ)' : '') + '</div></div>'; });
  });
  NOTE += h;
})();
VB.forEach(function (v) {
  if (!v[3]) return;
  var s = v[3], blank = s.replace(v[1], '___');
  var f1 = fl('{{' + blank + '}} (' + v[0] + (v[0] === 'helfen' ? ' · ديما يحتاج Dativ' : '') + ')', [v[1]], '{{' + s + '}}', v[1].charAt(0) + '...'); f1.tr2 = TR2[s] + dv(v[0]); q.push(f1);
  var t = s.split(' '); if (t.length >= 3 && t.length <= 7) { var o1 = od(t, '{{' + s + '}}'); o1.tr2 = TR2[s] + dv(v[0]); q.push(o1); }
});
Object.keys(EXTRA).forEach(function (nm) {
  var v = VB.filter(function (x) { return x[0] === nm; })[0];
  EXTRA[nm].forEach(function (sx) {
    var blank = sx.replace(v[1], '___');
    var f1 = fl('{{' + blank + '}} (' + v[0] + (v[0] === 'helfen' ? ' · ديما يحتاج Dativ' : '') + ')', [v[1]], '{{' + sx + '}}', v[1].charAt(0) + '...'); f1.tr2 = TR2[sx] + dv(v[0]); q.push(f1);
    var t = sx.split(' '); if (t.length >= 3 && t.length <= 7) { var o1 = od(t, '{{' + sx + '}}'); o1.tr2 = TR2[sx] + dv(v[0]); q.push(o1); }
  });
});
q = q.concat([
  mc('شنو هي القاعدة ديال الـ Partizip II مع starke Verben؟', 'ge + Stamm (كيتبدل) + en', ['ge + Stamm + t', 'Stamm + en', 'ge + Infinitiv + t'], '{{sprechen → gesprochen}}.'),
  mc('شنو كنسميو الأفعال الشاذة بالألمانية؟', 'starke Verben (unregelmäßige Verben)', ['schwache Verben', 'Modalverben', 'trennbare Verben'], '{{starke Verben = unregelmäßige Verben}}.'),
  mc('مع شنو Hilfsverb كيجيو هاد الأفعال فهاد الدرس؟', 'haben', ['sein', 'werden', 'können'], '{{Ich habe einen Brief geschrieben.}}'),
  mc('بأي حرف كيسالي الـ Partizip II ديال starke Verben؟', '-en', ['-t', '-ge', '-ieren'], '{{gesprochen, geschrieben, getrunken}}.'),
  mc('علاش {{verlieren}} ← {{verloren}} (بلا ge)؟', 'حيت هو untrennbares Verb (ver-)', ['حيت كيسالي بـ -ieren', 'حيت هو Modalverb', 'حيت كيجي مع sein'], '{{untrennbare Verben}} ما كيزيدوش ge.'),
  mc('علاش {{genießen}} ← {{genossen}} (ما بقاش gegenossen)؟', 'حيت Präfix ge- ديجا كاين فالفعل', ['حيت هو Modalverb', 'حيت عندو Präfix ver-', 'حيت كيسالي بـ -ieren'], '{{genießen ⇒ genossen}}.'),
  mc('شنو هو الـ Partizip II ديال {{vergessen}}؟', 'vergessen', ['gevergessen', 'vergesst', 'gevergesst'], 'بحال الـ Infinitiv بالضبط.'),
  tf('{{gesprecht}} صحيحة.', false, '{{sprechen → gesprochen}}.'),
  tf('{{gesprochen}} هو الـ Partizip II ديال {{sprechen}}.', true, '{{ge + sproch + en}}.'),
  tf('{{gegenossen}} صحيحة.', false, '{{genießen → genossen}}.'),
  tf('{{verloren}} هو الـ Partizip II ديال {{verlieren}}.', true, '{{ver-}} untrennbar ← بلا ge.'),
  tf('{{gebeginnen}} صحيحة.', false, '{{beginnen → begonnen}}.'),
  tf('{{gegessen}} هو الـ Partizip II ديال {{essen}}.', true, '{{ge + gess + en}}.'),
  tf('الـ Partizip II ديال starke Verben كيسالي بـ {{-t}}.', false, 'كيسالي بـ {{-en}}.'),
  tf('الـ Partizip II كيجي فآخر الجملة.', true, '{{Ich habe einen Brief geschrieben.}}'),
  mt([['sprechen', 'gesprochen'], ['treffen', 'getroffen'], ['nehmen', 'genommen'], ['essen', 'gegessen'], ['lesen', 'gelesen']], 'starke Verben.'),
  mt([['schreiben', 'geschrieben'], ['trinken', 'getrunken'], ['sehen', 'gesehen'], ['geben', 'gegeben'], ['helfen (ديما يحتاج Dativ)', 'geholfen']], 'starke Verben.'),
  mt([['finden', 'gefunden'], ['singen', 'gesungen'], ['schlafen', 'geschlafen'], ['gewinnen', 'gewonnen'], ['werfen', 'geworfen']], 'starke Verben.'),
  mt([['verlieren', 'verloren'], ['beginnen', 'begonnen'], ['verstehen', 'verstanden'], ['empfehlen', 'empfohlen'], ['entscheiden', 'entschieden']], 'untrennbare Verben ← بلا ge.'),
  mt([['schneiden', 'geschnitten'], ['schließen', 'geschlossen'], ['bitten', 'gebeten'], ['ziehen', 'gezogen'], ['backen', 'gebacken']], 'starke Verben.')
]);
module.exports = [{ id: 'g-perfekt2', sec: 'Grammatik', title: 'Das Perfekt: starke Verben mit haben', ar: 'الماضي (Perfekt) · الجزء الثاني', n: NOTE, q: q }];
