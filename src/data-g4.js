// Grammatik (notebook Dec 10): Indefinitpronomen (einen / eine / eins / welche / keinen ...) + Redewendungen (Vokabular)
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt, V = L.V, parse = L.parse, table = L.table, gen = L.gen;

var RED = '#e5384c';
function s(w) { return '<s style="text-decoration:line-through;text-decoration-color:' + RED + ';text-decoration-thickness:1.5px;text-decoration-skip-ink:none">' + w + '</s>'; }
function r(w) { return '<b style="color:' + RED + '">' + w + '</b>'; }
function de(h) { return '<span class="de" dir="ltr">' + h + '</span>'; }
// a notebook-style fork: one sentence block, then 2-3 branches with a drawn trunk and arrow
function fork(lines, branches) {
  var h = '<div dir="ltr" style="margin:8px 0 18px;text-align:left"><p class="de" dir="ltr" style="margin:0 0 2px;text-align:left">' + lines.join('<br>') + '</p>';
  branches.forEach(function (b, i) {
    var first = i === 0, last = i === branches.length - 1;
    var path = last ? 'M2 0 V50 H26' : 'M2 0 V100 M2 50 H26';
    h += '<div style="display:flex;align-items:stretch"><div style="position:relative;width:30px;flex:none;color:' + RED + '"><svg viewBox="0 0 30 100" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible"><path d="' + path + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></div>' +
      '<div class="de" dir="ltr" style="padding:6px 0 6px 4px;line-height:1.4;text-align:left"><span style="color:' + RED + '">▸</span> ' + b + '</div></div>';
  });
  return h + '</div>';
}

var ex1 = fork(['Ich brauche einen Tisch.', 'Haben Sie einen ' + s('Tisch') + '?'], ['Ja. Ich habe einen ' + s('Tisch') + '.', 'Nein. Ich habe keinen ' + s('Tisch') + '.']);
var ex2 = fork(['Ich brauche eine Lampe.', 'Haben Sie eine ' + s('Lampe') + '?'], ['Ja. Ich habe eine ' + s('Lampe') + '.', 'Nein. Ich habe keine ' + s('Lampe') + '.']);
var ex3 = fork(['Ich brauche ein Bett.', 'Haben Sie ein' + r('s') + ' ' + s('Bett') + '?'], ['Ja. Ich habe ein' + r('s') + ' ' + s('Bett') + '.', 'Nein. Ich habe kein' + r('s') + ' ' + s('Bett') + '.']);
var ex4 = fork(['Ich brauche Stühle.', 'Haben Sie ' + s('Stühle') + ' ' + r('welche') + '?'], ['Ja. Ich habe ' + s('Stühle') + ' ' + r('welche') + '.', 'Nein. Ich habe keine ' + s('Stühle') + '.']);
var ex5 = fork(['Ich brauche meinen Kugelschreiber.', 'Haben Sie meinen?'], ['Ja. Ich habe deinen.', 'Nein. Ich habe deinen <u>nicht</u>.', '<span style="opacity:.8">(Nein. Ich habe keinen.)</span> <span dir="rtl" style="font-size:.85em;opacity:.8">أقل استعمالا</span>']);

var NOTE0 =
  '<p>باش ما نعاودوش الاسم (<b>Wiederholung</b>) كنعوضوه بـ <b>Indefinitpronomen</b>. الاسم كنشطبوه (<s>Tisch</s>) وكنخليو غير الـ <mark>einen / eine / eins / welche</mark>.</p>' +
  '<p><b>كيفاش؟</b> كنقولو {{ich brauche einen Tisch}} ← وملي كنسولو كنحيدو الاسم: {{Haben Sie einen?}} ماشي {{Haben Sie einen Tisch?}}</p>' +
  ex1 + ex2 + ex3 + ex4 +
  '<p><b>الخلاصة</b> (بعد {{haben}} كنستعملو الـ Akkusativ):</p>' +
  '<table class="mini wrap"><tr><td>الاسم</td><td class="de">Ja</td><td class="de">Nein</td></tr>' +
  '<tr><td>مذكر · der Tisch</td><td class="de">einen</td><td class="de">keinen</td></tr>' +
  '<tr><td>مؤنث · die Lampe</td><td class="de">eine</td><td class="de">keine</td></tr>' +
  '<tr><td>محايد · das Bett</td><td class="de">ein<mark>s</mark></td><td class="de">kein<mark>s</mark></td></tr>' +
  '<tr><td>جمع · die Stühle</td><td class="de"><mark>welche</mark></td><td class="de">keine</td></tr></table>' +
  '<p><b>Bemerkung: Mit Possessivartikel</b> (mein, dein ...) كنستعملو نفس الفكرة:</p>' + ex5 +
  '<p>مع الـ Possessivartikel كنقولو <mark>nicht</mark> (ماشي <s>kein</s>): {{Nein. Ich habe deinen nicht.}} وهذا هو الأكثر استعمالا. أما {{Nein. Ich habe keinen.}} فأقل استعمالا.</p>';

function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }
var NOTE = fm(NOTE0);

// ---------------- questions ----------------
var ITEMS = [
  { need: 'Ich brauche einen Tisch.', y: 'einen', n: 'keinen', art: 'der Tisch' },
  { need: 'Ich brauche eine Lampe.', y: 'eine', n: 'keine', art: 'die Lampe' },
  { need: 'Ich brauche ein Bett.', y: 'eins', n: 'keins', art: 'das Bett' },
  { need: 'Ich brauche Stühle.', y: 'welche', n: 'keine', art: 'die Stühle (جمع)' },
  { need: 'Ich brauche einen Stuhl.', y: 'einen', n: 'keinen', art: 'der Stuhl' },
  { need: 'Ich brauche eine Tasche.', y: 'eine', n: 'keine', art: 'die Tasche' },
  { need: 'Ich brauche ein Handy.', y: 'eins', n: 'keins', art: 'das Handy' },
  { need: 'Ich brauche ein Heft.', y: 'eins', n: 'keins', art: 'das Heft' },
  { need: 'Ich brauche einen Teppich.', y: 'einen', n: 'keinen', art: 'der Teppich' },
  { need: 'Ich brauche Kugelschreiber.', y: 'welche', n: 'keine', art: 'die Kugelschreiber (جمع)' },
  { need: 'Ich brauche ein Sofa.', y: 'eins', n: 'keins', art: 'das Sofa' }
];
var FORMS = ['einen', 'eine', 'eins', 'welche'];
function others(c) { return FORMS.filter(function (x) { return x !== c; }); }
var kind = { einen: 'مذكر', eine: 'مؤنث', eins: 'محايد', welche: 'جمع', keinen: 'مذكر', keine: 'مؤنث / جمع', keins: 'محايد' };

var q = [];
ITEMS.forEach(function (it, i) {
  q.push(mc(it.need + ' Haben Sie ___?', it.y, others(it.y), '{{' + it.art + '}} ← {{' + it.y + '}} (كنحيدو الاسم).'));
  q.push(fl(it.need + ' — Nein. Ich habe ___.', [it.n], 'الجواب بالنفي ← {{' + it.n + '}}.', it.n.charAt(0) + '...'));
});
ITEMS.forEach(function (it, i) {
  if (i < 7) q.push(fl(it.need + ' Haben Sie ' + it.y + '? — Ja. Ich habe ___.', [it.y], 'نفس الـ Indefinitpronomen ← {{' + it.y + '}}.', it.y.charAt(0) + '...'));
});

q = q.concat([
  mt([['Ja + der Tisch', 'einen'], ['Nein + der Tisch', 'keinen'], ['Ja + das Bett', 'eins'], ['Nein + das Bett', 'keins'], ['Ja + die Stühle', 'welche']], 'مذكر: einen / keinen · محايد: eins / keins · جمع: welche.'),
  mt([['der Tisch', 'einen'], ['die Lampe', 'eine'], ['das Bett', 'eins'], ['die Stühle', 'welche']], 'كل اسم وها الـ Indefinitpronomen ديالو.'),
  mc('شنو كنحيدو فالجملة {{Haben Sie einen Tisch?}} باش ما نعاودوش؟', 'الاسم Tisch', ['einen', 'Haben', 'Sie'], 'كنحيدو الاسم: {{Haben Sie einen?}}'),
  mc('شنو هو الـ Indefinitpronomen ديال {{das Bett}}؟', 'eins', ['einen', 'eine', 'welche'], '{{das Bett}} محايد ← {{eins}} / {{keins}}.'),
  mc('شنو هو الـ Indefinitpronomen ديال {{die Stühle}} (جمع) ملي الجواب Ja؟', 'welche', ['einen', 'eine', 'eins'], 'الجمع ← {{welche}}. وبالنفي ← {{keine}}.'),
  mc('الجواب بالنفي على {{Haben Sie eine Lampe?}}', 'Nein. Ich habe keine.', ['Nein. Ich habe keinen.', 'Nein. Ich habe keins.', 'Nein. Ich habe welche.'], '{{die Lampe}} مؤنث ← {{keine}}.'),
  mc('الجواب بالنفي على {{Haben Sie einen Tisch?}}', 'Nein. Ich habe keinen.', ['Nein. Ich habe keine.', 'Nein. Ich habe keins.', 'Nein. Ich habe welche.'], '{{der Tisch}} مذكر ← {{keinen}}.'),
  mc('الجواب بالنفي على {{Haben Sie Stühle?}}', 'Nein. Ich habe keine.', ['Nein. Ich habe welche.', 'Nein. Ich habe keinen.', 'Nein. Ich habe keins.'], 'الجمع ← {{keine}}.'),
  mc('شنو الفرق بين {{eins}} و {{einen}}؟', 'eins للمحايد (das) · einen للمذكر (der)', ['eins للمذكر · einen للمحايد', 'eins للجمع · einen للمؤنث', 'ما كاين فرق'], '{{das Bett}} ← {{eins}} · {{der Tisch}} ← {{einen}}.'),
  tf('{{Indefinitpronomen}} كيعوض الاسم باش ما نعاودوهش.', true, 'مثلا: {{Haben Sie einen?}} بلا {{Tisch}}.'),
  tf('{{Haben Sie einen Tisch?}} ← الأحسن: {{Haben Sie einen?}} (بلا تكرار).', true, 'الاسم معروف من قبل.'),
  tf('{{Ich brauche ein Bett. Haben Sie eins?}}', true, '{{das Bett}} ← {{eins}}.'),
  tf('{{Ich brauche ein Bett. Haben Sie einen?}}', false, '{{das Bett}} محايد ← {{eins}} ماشي {{einen}}.'),
  tf('{{Ich brauche Stühle. Haben Sie welche?}}', true, 'الجمع ← {{welche}}.'),
  tf('{{Ich brauche Stühle. Haben Sie eine?}}', false, 'الجمع ← {{welche}}.'),
  tf('{{Nein. Ich habe keine Lampe.}} ← بلا تكرار: {{Nein. Ich habe keine.}}', true, 'كنحيدو {{Lampe}}.'),
  tf('{{eins}} و {{keins}} فيهم الحرف {{s}} مع المحايد (das).', true, '{{das Bett}} ← {{eins}} / {{keins}}.'),
  od(['Haben', 'Sie', 'einen?'], '{{Haben Sie einen?}} بلا Tisch.'),
  od(['Ja.', 'Ich', 'habe', 'einen.'], 'جواب إيجابي بلا تكرار.'),
  od(['Nein.', 'Ich', 'habe', 'keinen.'], 'جواب سلبي بلا تكرار.'),
  od(['Haben', 'Sie', 'welche?'], '{{welche}} للجمع.'),
  od(['Ja.', 'Ich', 'habe', 'welche.'], 'الجمع ← {{welche}}.'),
  od(['Nein.', 'Ich', 'habe', 'keins.'], 'المحايد ← {{keins}}.'),
  // Possessivartikel
  mc('Ich brauche meinen Kugelschreiber. Haben Sie ___?', 'meinen', ['einen', 'welche', 'keinen'], 'مع الـ Possessivartikel كنعاودو نفسو: {{Haben Sie meinen?}}'),
  fl('Ich brauche meinen Kugelschreiber. Haben Sie meinen? — Ja. Ich habe ___.', ['deinen'], 'الجواب: {{Ja. Ich habe deinen.}} (ديالك).', 'd...'),
  fl('Nein. Ich habe deinen ___. (مع Possessivartikel)', ['nicht'], 'مع Possessivartikel كنقولو {{nicht}}: {{Nein. Ich habe deinen nicht.}}', 'n...'),
  mc('شنو هو الجواب بالنفي الأكثر استعمالا مع الـ Possessivartikel؟', 'Nein. Ich habe deinen nicht.', ['Nein. Ich habe keinen.', 'Nein. Ich habe deinen kein.', 'Nein. Ich habe welche.'], '{{Nein. Ich habe deinen nicht.}} (و {{Nein. Ich habe keinen.}} أقل استعمالا).'),
  tf('{{Nein. Ich habe deinen nicht.}} جملة صحيحة.', true, 'مع Possessivartikel ← {{nicht}}.'),
  tf('{{Nein. Ich habe deinen keinen.}} جملة صحيحة.', false, 'مع Possessivartikel ← {{nicht}}.'),
  tf('{{Nein. Ich habe keinen.}} (بعد Possessivartikel) هي الأكثر استعمالا.', false, 'الأكثر استعمالا ← {{Nein. Ich habe deinen nicht.}}'),
  od(['Ja.', 'Ich', 'habe', 'deinen.'], '{{Ja. Ich habe deinen.}}'),
  od(['Nein.', 'Ich', 'habe', 'deinen', 'nicht.'], '{{nicht}} فالآخر.')
]);

// ---------------- Vokabular: Redewendungen & Nomen V ----------------
var es = parse(['Alles in Butter|كلشي على ما يرام (Everything is okay)', 'Es ist mir Wurst|ماشي شغلي (Das ist mir egal)', 'Das ist Käse|هذا هراء (Das ist Quatsch)', 'Das ist ein hartes Brot|هاد المسألة / الحاجة صعيبة', 'Ich verstehe nur Bahnhof|ما فهمت والو']);
var qr = gen(es, { match: 1 }).concat([
  fl('Alles in ___. (كلشي على ما يرام)', ['Butter'], '{{Alles in Butter}} = كلشي على ما يرام.', 'B...'),
  fl('Es ist mir ___. (ماشي شغلي)', ['Wurst'], '{{Es ist mir Wurst}} = {{Das ist mir egal}}.', 'W...'),
  fl('Das ist ___. (هذا هراء)', ['Käse'], '{{Das ist Käse}} = {{Das ist Quatsch}}.', 'K...'),
  fl('Das ist ein hartes ___. (هاد الحاجة صعيبة)', ['Brot'], '{{Das ist ein hartes Brot}} = حاجة صعيبة.', 'B...'),
  fl('Ich verstehe nur ___. (ما فهمت والو)', ['Bahnhof'], '{{Ich verstehe nur Bahnhof}} = ما فهمت والو.', 'B...'),
  mc('Wie geht’s? — {{Alles in Butter!}} شنو كيعني؟', 'كلشي مزيان', ['كلشي خايب', 'ما فهمت', 'ماشي شغلي'], '{{Alles in Butter}} = كلشي على ما يرام.'),
  mc('Möchten Sie Tee oder Kaffee? — {{Es ist mir Wurst.}} شنو كيعني؟', 'ما كيفرقش معايا', ['بغيت الاتنين', 'ما بغيتش', 'هاد الشي صعيب'], '{{Es ist mir Wurst}} = {{Das ist mir egal}}.'),
  mc('شنو كيعني {{Das ist Quatsch}}؟', 'هذا هراء', ['هذا صعيب', 'ما فهمت', 'كلشي مزيان'], '{{Das ist Käse}} = {{Das ist Quatsch}} = هراء.'),
  mc('شنو كيعني {{Ich verstehe nur Bahnhof}}؟', 'ما فهمت والو', ['غادي للمحطة', 'فهمت كلشي', 'كلشي مزيان'], 'ماشي معناها الحرفي (محطة القطار)، معناها المجازي: ما فهمت والو.'),
  tf('{{Das ist Käse}} معناها الحرفي: هذا جبن، لكن المعنى المجازي: هذا هراء.', true, 'Redewendung = تعبير مجازي ما كيترجمش حرفيا.'),
  tf('{{Ich verstehe nur Bahnhof}} = أنا غادي لمحطة القطار.', false, 'المعنى المجازي: ما فهمت والو.'),
  tf('{{Redewendungen}} كنترجموهم كلمة بكلمة.', false, 'خاصنا نحفظو المعنى المجازي، ماشي الترجمة الحرفية.'),
  od(['Das', 'ist', 'ein', 'hartes', 'Brot.'], '{{Das ist ein hartes Brot}} = حاجة صعيبة.'),
  od(['Ich', 'verstehe', 'nur', 'Bahnhof.'], 'ما فهمت والو.'),
  od(['Es', 'ist', 'mir', 'Wurst.'], 'ماشي شغلي.')
]);

module.exports = [
  { id: 'g-indef', sec: 'Grammatik', title: 'Indefinitpronomen: einen, eine, eins, welche', ar: 'ضمائر غير محددة (تفادي تكرار الاسم)', n: NOTE, q: q },
  { id: 'v5-redewendungen', sec: V, title: 'Redewendungen', ar: 'تعابير مجازية', n: fm('<p>{{Redewendungen}} = تعابير مجازية (المعنى ماشي حرفي).</p>') + table(es), q: qr }
];
