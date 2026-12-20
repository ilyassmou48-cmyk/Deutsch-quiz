// Grammatik (notebook Dec 15): Präposition "mit" 100% Dativ + Was macht man mit ...?
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt;
function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }

var VERBS = [
  ['mit den Augen', [['sehen', 'يرى'], ['gucken', 'يشوف / ينظر'], ['schauen', 'يشاهد / ينظر'], ['fernsehen', 'يشاهد التلفاز'], ['beobachten', 'يراقب'], ['blinzeln', 'يرمش / يغمز']]],
  ['mit den Ohren', [['hören', 'يسمع'], ['zuhören', 'ينصت']]],
  ['mit den Händen', [['klatschen', 'يصفق'], ['nehmen', 'ياخذ'], ['schlagen', 'يضرب'], ['tragen', 'يحمل / يلبس'], ['geben', 'يعطي'], ['malen', 'يرسم'], ['fahren', 'يسوق']]],
  ['mit dem Mund', [['sagen', 'يقول'], ['reden', 'يتكلم / يهضر'], ['sprechen', 'يتكلم'], ['lesen', 'يقرأ'], ['vorlesen', 'يقرأ جهرا (بصوت مرتفع)'], ['gähnen', 'يتثاءب'], ['essen', 'ياكل'], ['trinken', 'يشرب'], ['ausatmen', 'يخرج النفس (expirer)'], ['pfeifen', 'يصفر']]],
  ['mit den Zähnen', [['kauen', 'يمضغ'], ['beißen', 'يعض']]],
  ['mit der Nase', [['atmen', 'يتنفس'], ['einatmen', 'يدخل الهواء (inspirer)'], ['riechen', 'يشم'], ['niesen', 'يعطس'], ['schnarchen', 'يشخر']]],
  ['mit den Füßen', [['spazieren gehen', 'يتسارا'], ['wandern', 'يتنزه (في الطبيعة)'], ['gehen', 'يذهب'], ['laufen', 'يجري'], ['rennen', 'يركض بسرعة'], ['Fußball spielen', 'يلعب كرة القدم'], ['springen', 'يقفز']]]
];
var BD = 'border:1px solid rgba(255,255,255,.28);padding:8px 10px;';
var vt = '<table class="mini wrap" dir="ltr" style="width:100%;direction:ltr;padding:0;border-collapse:collapse;border:1px solid rgba(255,255,255,.28)"><tr><td style="' + BD + 'background:rgba(255,255,255,.07)"><b>Was macht man mit …؟</b></td><td class="de" style="' + BD + 'background:rgba(255,255,255,.07)"><b>Verb</b></td><td dir="rtl" style="' + BD + 'background:rgba(255,255,255,.07)"><b>المعنى</b></td></tr>';
VERBS.forEach(function (o) {
  o[1].forEach(function (v, i) {
    vt += '<tr>' + (i === 0 ? '<td rowspan="' + o[1].length + '" class="de" style="' + BD + 'vertical-align:top"><b>' + o[0] + '</b></td>' : '') + '<td class="de" style="' + BD + '">' + v[0] + '</td><td dir="rtl" style="' + BD + '">' + v[1] + '</td></tr>';
  });
});
vt += '</table>';

var at = '<table class="mini wrap" dir="ltr" style="direction:ltr"><tr><td class="de">Nominativ</td><td class="de">mit + Dativ</td></tr>' +
  '<tr><td class="de">der Mund</td><td class="de">mit <b>dem</b> Mund</td></tr>' +
  '<tr><td class="de">das Auge</td><td class="de">mit <b>dem</b> Auge</td></tr>' +
  '<tr><td class="de">die Nase</td><td class="de">mit <b>der</b> Nase</td></tr>' +
  '<tr><td class="de">die Hände (جمع)</td><td class="de">mit <b>den</b> Händen</td></tr>' +
  '<tr><td class="de">die Zähne (جمع)</td><td class="de">mit <b>den</b> Zähnen</td></tr>' +
  '<tr><td class="de">die Augen (جمع)</td><td class="de">mit <b>den</b> Augen</td></tr></table>';

var NOTE = fm(
  '<p>حرف الجر <mark>mit</mark> كيجي <b>دايما (100%)</b> مع الـ <b>Dativ</b>.</p>' + at +
  '<p><b>ملاحظة:</b> فـ {{den Zähnen}}، حيتاش فـ الجمع فـ الـ Dativ كنديرو {{den}} + <b>n</b> فـ الاسم ({{Den + n am Nomen}})، بشرط ما تكونش الكلمة كتسالي بـ <b>n</b>.</p>' +
  '<p><b>Was macht man mit …؟</b> (شنو كيدير الإنسان بـ …؟)</p>' + vt);

var S = [
  ['Ich esse mit ___ Mund.', 'dem', '{{der Mund}} مذكر ← {{mit dem Mund}}.'],
  ['Ich spreche mit ___ Mund.', 'dem', '{{der Mund}} مذكر ← {{mit dem Mund}}.'],
  ['Ich rieche mit ___ Nase.', 'der', '{{die Nase}} مؤنث ← {{mit der Nase}}.'],
  ['Ich nehme das Buch mit ___ Hand.', 'der', '{{die Hand}} مؤنث ← {{mit der Hand}}.'],
  ['Ich blinzle mit ___ Auge.', 'dem', '{{das Auge}} محايد ← {{mit dem Auge}}.'],
  ['Ich höre mit ___ Ohren.', 'den', 'الجمع ← {{mit den Ohren}}.'],
  ['Ich sehe mit ___ Augen.', 'den', 'الجمع ← {{mit den Augen}}.'],
  ['Ich klatsche mit ___ Händen.', 'den', 'الجمع ← {{mit den Händen}}.'],
  ['Ich kaue mit ___ Zähnen.', 'den', 'الجمع ← {{mit den Zähnen}}.'],
  ['Ich spiele Fußball mit ___ Füßen.', 'den', 'الجمع ← {{mit den Füßen}}.']
];
var ART = ['dem', 'der', 'den', 'die', 'das'];
var q = [];
S.forEach(function (s) {
  q.push(mc(s[0], s[1], ART.filter(function (x) { return x !== s[1]; }).slice(0, 3), s[2]));
  q.push(fl(s[0], [s[1]], s[2], s[1].charAt(0) + '...'));
});
q = q.concat([
  fl('Ich klatsche mit den Hände___.', ['n'], 'فـ الجمع فـ الـ Dativ كنزيدو {{n}}: {{mit den Händen}}.', 'n'),
  fl('Ich kaue mit den Zähne___.', ['n'], 'فـ الجمع فـ الـ Dativ كنزيدو {{n}}: {{mit den Zähnen}}.', 'n'),
  fl('Ich spiele Fußball mit den Füße___.', ['n'], 'فـ الجمع فـ الـ Dativ كنزيدو {{n}}: {{mit den Füßen}}.', 'n'),
  mc('شنو هي الصيغة الصحيحة؟ (الجمع ديال {{das Auge}})', 'mit den Augen', ['mit den Augenn', 'mit den Auge', 'mit dem Augen'], '{{die Augen}} كيسالي أصلا بـ {{n}} ← ما كنزيدوش {{n}} أخرى.'),
  mc('شنو هي الصيغة الصحيحة؟ (الجمع ديال {{das Ohr}})', 'mit den Ohren', ['mit den Ohrenn', 'mit den Ohr', 'mit dem Ohren'], '{{die Ohren}} كيسالي أصلا بـ {{n}} ← ما كنزيدوش {{n}} أخرى.'),
  mc('شنو هي الصيغة الصحيحة؟ (الجمع ديال {{die Hand}})', 'mit den Händen', ['mit den Hände', 'mit der Händen', 'mit dem Händen'], '{{die Hände}} ← فـ Dativ كنزيدو {{n}}: {{den Händen}}.'),
  mc('شنو هي الصيغة الصحيحة؟ (الجمع ديال {{der Zahn}})', 'mit den Zähnen', ['mit den Zähne', 'mit dem Zähnen', 'mit der Zähnen'], '{{die Zähne}} ← فـ Dativ كنزيدو {{n}}: {{den Zähnen}}.'),
  mc('مع شنو كيجي الحرف {{mit}} (100%)؟', 'Dativ', ['Akkusativ', 'Nominativ', 'كيتبدل'], '{{mit}} ← دايما {{Dativ}}.'),
  mc('شنو كنزيدو فـ الجمع فـ الـ Dativ (إلا ما كانتش الكلمة كتسالي بـ n)؟', 'n', ['s', 'er', 'e'], 'فـ الجمع فـ الـ Dativ ← {{den}} + {{n}} فـ الاسم.'),
  mt([['der Mund', 'mit dem Mund'], ['die Nase', 'mit der Nase'], ['das Auge', 'mit dem Auge'], ['die Ohren', 'mit den Ohren']], 'مذكر ومحايد ← {{dem}} · مؤنث ← {{der}} · جمع ← {{den}}.'),
  mt([['die Hände', 'mit den Händen'], ['die Zähne', 'mit den Zähnen'], ['die Füße', 'mit den Füßen'], ['die Augen', 'mit den Augen']], 'الجمع ← {{den}}، وكنزيدو {{n}} إلا ما كانتش كتسالي بـ {{n}}.'),
  tf('{{Ich esse mit dem Mund.}} جملة صحيحة.', true, '{{der Mund}} ← {{mit dem Mund}}.'),
  tf('{{Ich esse mit den Mund.}} جملة صحيحة.', false, '{{der Mund}} مذكر ← {{mit dem Mund}}.'),
  tf('{{Ich rieche mit der Nase.}} جملة صحيحة.', true, '{{die Nase}} مؤنث ← {{mit der Nase}}.'),
  tf('{{Ich rieche mit die Nase.}} جملة صحيحة.', false, '{{mit}} ← {{Dativ}}: {{mit der Nase}}.'),
  tf('{{Ich höre mit den Ohren.}} جملة صحيحة.', true, 'الجمع ← {{mit den Ohren}}.'),
  tf('{{Ich klatsche mit den Hände.}} جملة صحيحة.', false, 'الجمع فـ Dativ ← {{mit den Händen}} (+ {{n}}).'),
  tf('{{Ich kaue mit den Zähnen.}} جملة صحيحة.', true, '{{die Zähne}} + {{n}} ← {{den Zähnen}}.'),
  tf('{{mit}} كيجي مرة مع Dativ ومرة مع Akkusativ.', false, '{{mit}} ← {{100% Dativ}}.'),
  od(['Ich', 'höre', 'mit', 'den', 'Ohren.'], '{{mit den Ohren}} (جمع ← {{den}}).'),
  od(['Ich', 'sehe', 'mit', 'den', 'Augen.'], '{{mit den Augen}} (جمع ← {{den}}).'),
  od(['Ich', 'esse', 'mit', 'dem', 'Mund.'], '{{mit dem Mund}} (مذكر ← {{dem}}).'),
  od(['Ich', 'rieche', 'mit', 'der', 'Nase.'], '{{mit der Nase}} (مؤنث ← {{der}}).'),
  od(['Ich', 'kaue', 'mit', 'den', 'Zähnen.'], '{{mit den Zähnen}} (جمع + {{n}}).')
]);

module.exports = [
  { id: 'g-mit', sec: 'Grammatik', title: 'Präposition „mit“ (100% Dativ)', ar: 'mit دايما مع الـ Dativ + Was macht man mit …؟', n: NOTE, q: q }
];

module.exports.VERBS = VERBS; module.exports.vt = vt;
