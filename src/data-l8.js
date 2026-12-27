// Lektionen + Vokabular (notebook Dec 17): In der Apotheke · Beim Arzt (Untersuchung) · Untersuchungsmethoden
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt, V = L.V, parse = L.parse, table = L.table, gen = L.gen;
function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }

// ---- word lists (feed Vokabular + Artikel-Training) ----
var eA = parse([
  'der Hustensaft|sirop ديال الكحة', 'das Antibiotikum|l\'antibiotique', 'die Salbe|pommade',
  'die Tablette|comprimé (كنينة)', 'die Filmtablette|comprimé pelliculé (كنينة غليظة)', 'das Zäpfchen|un suppositoire (الشميعة)',
  'die Impfung|التلقيح', 'das Pflaster|sparadrap (pansement adhésif)'
]);
var eB = parse([
  'der Puls|le pouls (النبض)', 'der Blutdruck|la tension artérielle (ضغط الدم)', 'die Temperatur|درجة الحرارة',
  'das Gewicht|le poids (الوزن)', 'die Größe|la taille (الطول)', 'messen|يقيس (mesurer)',
  'das Blutdruckmessgerät|جهاز قياس الضغط', 'Ich messe den Blutdruck mit einem Blutdruckmessgerät|أنا كنقيس ضغط الدم بجهاز قياس الضغط'
]);
var eC = parse([
  'das Herz|القلب', 'das Stethoskop|le stéthoscope', 'mit dem Stethoskop abhören|فحص الرئة والقلب بالاستماع الطبي',
  'den Bauch abtasten|palper l\'abdomen / palper le ventre', 'das Blut|الدم', 'das Blut abnehmen|prélèvement sanguin (أخذ عينة من الدم)',
  'das Röntgenbild|radio', 'ein Röntgenbild machen|يدير راديو : radio', 'der Ultraschall|l\'échographie', 'den Ultraschall machen|يدير الإيكوغرافي (l\'échographie)',
  'die Krankenversicherung|التأمين الصحي'
]);

// ---- lesson note (bordered tables, German left) ----
var BD = 'border:1px solid rgba(255,255,255,.28);padding:8px 10px';
function tbl(rows, head) {
  return '<table dir="ltr" style="direction:ltr;padding:0;border-collapse:collapse;border:1px solid rgba(255,255,255,.28);width:100%;margin:6px 0 14px">' +
    '<tr>' + head.map(function (h) { return '<th style="' + BD + ';background:rgba(255,255,255,.07);text-align:left">' + h + '</th>'; }).join('') + '</tr>' +
    rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td style="' + BD + (i === 0 ? ';text-align:left' : '') + '"' + (i > 0 ? ' dir="rtl"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') +
    '</table>';
}
function h(t, ar) { return '<p dir="rtl" style="margin-top:18px"><bdi class="de" dir="ltr"><b>' + t + '</b></bdi> = <b>' + ar + '</b></p>'; }
var T1 = tbl([
  ['<b>der Hustensaft</b>', 'sirop ديال الكحة'], ['<b>das Antibiotikum</b>', 'l\'antibiotique'], ['<b>der Verband</b>', 'le pansement'],
  ['<b>die Salbe</b>', 'pommade'], ['<b>die Tablette</b>', 'comprimé (كنينة)'], ['<b>die Filmtablette</b>', 'comprimé pelliculé (كنينة غليظة)'],
  ['<b>das Zäpfchen</b>', 'un suppositoire (الشميعة)'], ['<b>die Impfung</b>', 'التلقيح'], ['<b>das Pflaster</b>', 'sparadrap']
], ['Deutsch', 'المعنى']);
var T2 = tbl([
  ['➜ <b>den Puls</b> messen', 'قياس النبض'], ['➜ <b>den Blutdruck</b> messen', 'قياس ضغط الدم'],
  ['➜ <b>das Fieber</b> messen', 'قياس الحرارة'], ['➜ <b>die Temperatur</b> messen', 'قياس درجة الحرارة'],
  ['➜ <b>das Gewicht</b> messen', 'قياس الوزن'], ['➜ <b>die Größe</b> messen', 'قياس الطول']
], ['Deutsch', 'المعنى']);
var T3 = tbl([
  ['<b>die Lunge</b> + <b>das Herz</b> <i>mit dem Stethoskop abhören</i>', 'فحص الرئة والقلب بالاستماع الطبي'],
  ['<b>den Bauch</b> abtasten', 'palper l\'abdomen / palper le ventre'],
  ['<b>das Blut</b> abnehmen', 'prélèvement sanguin · أخذ عينة من الدم'],
  ['ein <b>Röntgenbild</b> machen', 'يدير راديو : radio'],
  ['den <b>Ultraschall</b> machen', 'l\'échographie · يدير الإيكوغرافي'],
  ['<b>die Krankenversicherung</b>', 'التأمين الصحي']
], ['Deutsch', 'المعنى']);
var NOTE = fm(
  h('In der Apotheke', 'فالصيدلية') + T1 +
  h('Beim Arzt bei der Untersuchung', 'عند الطبيب خلال الفحص') +
  '<p dir="rtl"><bdi class="de" dir="ltr"><b>messen</b></bdi> = <bdi class="de" dir="ltr"><b>mesurer</b></bdi> = يقيس</p>' + T2 +
  '<p dir="rtl">{{Ich messe den Blutdruck mit einem Blutdruckmessgerät.}}<br>أنا كنقيس ضغط الدم بجهاز قياس الضغط.</p>' +
  h('Untersuchungsmethoden', 'طرق الفحص') + T3);

// ---- lesson questions ----
var q = [
  mc('شنو معنى {{den Puls messen}}؟', 'يقيس النبض', ['يقيس الوزن', 'يقيس الطول', 'يأخذ عينة من الدم'], '{{messen}} = يقيس.'),
  mc('شنو معنى {{das Gewicht messen}}؟', 'يقيس الوزن', ['يقيس النبض', 'يقيس الطول', 'يدير راديو'], '{{das Gewicht}} = الوزن.'),
  mc('شنو معنى {{die Größe messen}}؟', 'يقيس الطول', ['يقيس الوزن', 'يقيس ضغط الدم', 'يقيس النبض'], '{{die Größe}} = الطول (la taille).'),
  mc('شنو معنى {{die Temperatur}}؟', 'درجة الحرارة', ['الوزن', 'الطول', 'النبض'], '{{die Temperatur}} = درجة الحرارة.'),
  mc('كيفاش كنقولو «ضغط الدم» بالألمانية؟', 'der Blutdruck', ['der Puls', 'das Gewicht', 'die Größe'], '{{der Blutdruck}} = la tension artérielle.'),
  mc('شنو كنقيسو بـ {{Blutdruckmessgerät}}؟', 'ضغط الدم', ['الوزن', 'الطول', 'الحرارة'], '{{Blutdruck + Messgerät}} = جهاز قياس ضغط الدم.'),
  mc('شنو معنى {{Ich messe den Blutdruck mit einem Blutdruckmessgerät.}}؟', 'أنا كنقيس ضغط الدم بجهاز قياس الضغط', ['أنا كنقيس الوزن بالميزان', 'أنا كنخلص التأمين الصحي', 'أنا كنأخذ دوا ضد السعلة'], '{{mit + Dativ}}: {{mit einem Blutdruckmessgerät}}.'),
  mc('شنو كيدير الطبيب فاش كيدير {{das Blut abnehmen}}؟', 'كياخد عينة من الدم', ['كيدير راديو', 'كيسمع القلب', 'كيقيس الطول'], '{{abnehmen}} = ياخد.'),
  mc('شنو معنى {{ein Röntgenbild machen}}؟', 'يدير راديو : radio', ['يدير الإيكوغرافي', 'يقيس الوزن', 'يلصق الجبس'], '{{das Röntgenbild}} = radio.'),
  mc('شنو معنى {{den Ultraschall machen}}؟', 'يدير الإيكوغرافي', ['يدير راديو', 'يأخذ عينة من الدم', 'يقيس النبض'], '{{der Ultraschall}} = l\'échographie.'),
  mc('شنو كنستعملو باش نسمعو الرئة والقلب؟', 'das Stethoskop', ['das Pflaster', 'die Salbe', 'der Hustensaft'], '{{mit dem Stethoskop abhören}} = l\'auscultation.'),
  mc('شنو معنى {{den Bauch abtasten}}؟', 'palper l\'abdomen / palper le ventre', ['prélèvement sanguin', 'mesurer la taille', 'faire une radio'], '{{abtasten}} = palper.'),
  mc('شنو كتشري فالصيدلية للكحة (السعلة)؟', 'der Hustensaft', ['das Röntgenbild', 'der Blutdruck', 'die Größe'], '{{der Hustensaft}} = sirop ديال الكحة.'),
  mc('شنو كنلصقو على الجرح؟', 'das Pflaster', ['die Impfung', 'der Hustensaft', 'die Tablette'], '{{das Pflaster}} = sparadrap.'),
  mc('شنو الفرق بين {{die Tablette}} و {{die Salbe}}؟', '{{Tablette}} = كنينة · {{Salbe}} = pommade', ['{{Tablette}} = pommade · {{Salbe}} = كنينة', 'نفس المعنى', '{{Tablette}} = sirop · {{Salbe}} = التلقيح'], '{{die Tablette}} = comprimé، {{die Salbe}} = pommade.'),
  mc('شنو معنى {{die Impfung}}؟', 'التلقيح', ['الكنينة', 'الراديو', 'التأمين'], '{{die Impfung}} = التلقيح.'),
  mc('شنو معنى {{die Krankenversicherung}}؟', 'التأمين الصحي', ['التلقيح', 'الراديو', 'ضغط الدم'], '{{die Krankenversicherung}} = التأمين الصحي.'),
  fl('Ich ___ den Puls. (كنقيس: messen)', ['messe'], '{{Ich messe den Puls.}}', 'm...'),
  fl('Der Arzt ___ das Gewicht. (كيقيس)', ['misst'], '{{er misst}}: messen ← ich messe، er misst.', 'm...'),
  fl('Ich messe den Blutdruck ___ einem Blutdruckmessgerät. (بـ)', ['mit'], '{{mit}} + Dativ.', 'm..'),
  fl('Der Arzt macht ein ___. (راديو)', ['Röntgenbild'], '{{das Röntgenbild}}.', 'R...'),
  fl('Der Arzt macht den ___. (الإيكوغرافي)', ['Ultraschall'], '{{der Ultraschall}}.', 'U...'),
  fl('Der Arzt nimmt ___ ab. (الدم)', ['Blut'], '{{das Blut abnehmen}}.', 'B...'),
  fl('Der Arzt hört die Lunge mit dem ___ ab. (السماعة)', ['Stethoskop'], '{{das Stethoskop}}.', 'S...'),
  tf('{{die Größe}} = الوزن.', false, '{{das Gewicht}} = الوزن · {{die Größe}} = الطول.'),
  tf('{{der Puls}} = النبض.', true, '{{der Puls}} = le pouls.'),
  tf('{{die Temperatur}} = درجة الحرارة.', true, '{{die Temperatur}} = درجة الحرارة.'),
  tf('{{die Salbe}} = pommade.', true, '{{die Salbe}} = pommade.'),
  mt([['der Puls', 'النبض'], ['das Gewicht', 'الوزن'], ['die Größe', 'الطول'], ['die Temperatur', 'درجة الحرارة'], ['der Blutdruck', 'ضغط الدم']], 'كلها كنقيسوها بـ {{messen}}.'),
  mt([['die Tablette', 'comprimé'], ['die Salbe', 'pommade'], ['das Pflaster', 'sparadrap'], ['das Antibiotikum', 'l\'antibiotique'], ['die Impfung', 'التلقيح']], 'الصيدلية.'),
  mt([['das Blut abnehmen', 'prélèvement sanguin'], ['den Bauch abtasten', 'palper l\'abdomen'], ['ein Röntgenbild machen', 'يدير راديو : radio'], ['den Ultraschall machen', 'يدير الإيكوغرافي']], 'طرق الفحص.'),
  od(['Ich', 'messe', 'den', 'Puls.'], 'أنا كنقيس النبض.'),
  od(['Ich', 'messe', 'die', 'Temperatur.'], 'أنا كنقيس درجة الحرارة.'),
  od(['Ich', 'messe', 'den', 'Blutdruck', 'mit', 'einem', 'Blutdruckmessgerät.'], 'أنا كنقيس ضغط الدم بجهاز قياس الضغط.'),
  od(['Der', 'Arzt', 'macht', 'ein', 'Röntgenbild.'], 'الطبيب كيدير راديو.'),
  od(['Der', 'Arzt', 'nimmt', 'Blut', 'ab.'], 'الطبيب كياخد عينة من الدم.')
];

// ---- Vokabular (words only) ----
var qv = gen(eA.concat(eB.filter(function (e) { return e.d.length < 40; }), eC), { match: 5 });


// ---- extra Vokabular (Dec 17): verwöhnen, Belohnung, verbreiten ----
var eD = parse([
  'verwöhnen|يفشش / يدلل', 'die Belohnung|المكافأة', 'belohnen|يكافئ / يجازي',
  'verbreiten|ينشر معلومة للناس (خبر)'
]);
var NOTED = fm('<p><b>{{die Belohnung}}</b> = المكافأة · <b>{{belohnen}}</b> = يكافئ / يجازي.</p>' +
  '<p><b>{{verbreiten}}</b> = ينشر معلومة للناس (خبر) · <b>{{veröffentlichen}}</b> = ينشر للعموم (صورة، كتاب ...).</p>');
var qd = gen(eD, { match: 4 }).concat([
  mc('شنو معنى {{verwöhnen}}؟', 'يفشش / يدلل', ['يكافئ / يجازي', 'ينشر معلومة للناس', 'يتشاجر'], '{{verwöhnen}} = يفشش / يدلل.'),
  mc('شنو معنى {{belohnen}}؟', 'يكافئ / يجازي', ['يفشش / يدلل', 'ينشر معلومة للناس', 'يدير إضراب'], '{{belohnen}} ← {{die Belohnung}} = المكافأة.'),
  mc('شنو معنى {{verbreiten}}؟', 'ينشر معلومة للناس (خبر)', ['يكافئ', 'يدلل', 'ينتمي'], '{{verbreiten}} = ينشر معلومة / خبر.'),
  mc('الأب كيدلل بنتو. شنو كنقول؟', 'Der Vater verwöhnt seine Tochter.', ['Der Vater belohnt seine Tochter nicht.', 'Der Vater verbreitet seine Tochter.', 'Der Vater streikt seine Tochter.'], '{{verwöhnen}} = يفشش / يدلل.'),
  fl('Die ___ ist ein Geschenk. (المكافأة)', ['Belohnung'], '{{die Belohnung}} = المكافأة.', 'B...'),
  fl('Der Lehrer ___ den Schüler. (يكافئ: belohnen)', ['belohnt'], '{{er belohnt}}', 'b...'),
  tf('{{die Belohnung}} = المكافأة.', true, '{{die Belohnung}} = المكافأة.'),
  tf('{{verwöhnen}} = يكافئ.', false, '{{verwöhnen}} = يفشش / يدلل · {{belohnen}} = يكافئ.'),
  od(['Der', 'Lehrer', 'belohnt', 'den', 'Schüler.'], 'الأستاذ كيكافئ التلميذ.'),
  od(['Die', 'Eltern', 'verwöhnen', 'ihr', 'Kind.'], 'الوالدين كيدللو الطفل ديالهم.')
]);

module.exports = [
  { id: 'l-arzt', sec: 'Lektionen', title: 'Beim Arzt & in der Apotheke', ar: 'عند الطبيب وفي الصيدلية', n: NOTE, q: q },
  { id: 'v8-arzt', sec: V, title: 'Arzt, Apotheke & Untersuchung', ar: 'الطبيب، الصيدلية والفحص', n: table(eA) + table(eB) + table(eC), q: qv },
  { id: 'v8-belohnen', sec: V, title: 'verwöhnen, belohnen, verbreiten', ar: 'يدلل، يكافئ، ينشر', n: NOTED + table(eD), q: qd }
];
