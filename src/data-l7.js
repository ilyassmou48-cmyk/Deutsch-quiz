// Lektionen (notebook Dec 14): Lektion 6 · Gesundheit + Krankheit — Der Körper
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt, parse = L.parse;
var G6 = require('./data-g6.js');
function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }

// [article, noun, meaning, plural, plural meaning]
var B = [
  ['der', 'Kopf', 'الرأس', null, null],
  ['das', 'Auge', 'العين', 'Augen', 'العينين'],
  ['das', 'Ohr', 'الأذن', 'Ohren', 'الأذنين'],
  ['das', 'Gesicht', 'الوجه', null, null],
  ['der', 'Arm', 'الذراع', 'Arme', 'الأذرع'],
  ['der', 'Hals', 'العنق / الحنجرة', null, null],
  ['die', 'Hand', 'اليد', 'Hände', 'الأيدي'],
  ['der', 'Finger', 'الإصبع', 'Finger', 'الأصابع'],
  ['der', 'Rücken', 'الظهر', null, null],
  ['das', 'Knie', 'الركبة', 'Knie', 'الركب'],
  ['der', 'Fuß', 'القدم', 'Füße', 'الأقدام'],
  ['der', 'Zeh', 'إصبع الرجل', 'Zehen', 'أصابع الرجل'],
  ['das', 'Bein', 'الرجل', 'Beine', 'الأرجل'],
  ['der', 'Bauch', 'البطن', 'Bäuche', 'البطون'],
  ['die', 'Nase', 'الأنف', null, null],
  ['das', 'Haar', 'الشعرة', 'Haare', 'الشعر'],
  ['der', 'Mund', 'الفم', null, null],
  ['der', 'Zahn', 'السن', 'Zähne', 'الأسنان']
];
var NP = 'ماشي ضروري';
var VMAP = { Auge: 'mit den Augen', Ohr: 'mit den Ohren', Hand: 'mit den Händen', Mund: 'mit dem Mund', Zahn: 'mit den Zähnen', Nase: 'mit der Nase', Fuß: 'mit den Füßen' };
var tb = '<table class="mini wrap" dir="ltr" style="width:100%;direction:ltr"><tr><td class="de"><b>Singular</b></td><td dir="rtl"><b>المعنى</b></td><td class="de"><b>Plural</b></td></tr>';
B.forEach(function (b) {
  tb += '<tr><td class="de"><b>' + b[0] + ' ' + b[1] + '</b></td><td dir="rtl">' + b[2] + '</td><td dir="rtl">' + (b[3] ? '<bdi class="de" dir="ltr"><b>die ' + b[3] + '</b></bdi> = ' + b[4] : '<span style="opacity:.7">' + NP + '</span>') + '</td></tr>';
  var vo = null;
  if (vo) {
    var vs = '';
    G6.VERBS.forEach(function (o) { if (o[0] === vo) vs = o[1].map(function (v) { return '<div><b>' + v[0] + '</b> = <bdi dir="rtl">' + v[1] + '</bdi></div>'; }).join(''); });
    tb += '<tr><td class="de" colspan="3" style="background:rgba(138,147,255,.10);text-align:left"><i>Was macht man</i> <b>' + vo + '</b>؟' + vs + '</td></tr>';
  }
});
tb += '</table>';

var NOTE = fm('<p dir="rtl"><bdi class="de" dir="ltr"><b>Die Körperteile</b></bdi> = <b>أعضاء / أجزاء الجسم</b></p>' + tb +
  '<p><b>Was macht man mit …؟</b> (شنو كيدير الإنسان بـ …؟)</p>' + G6.vt);

// feed Artikel-Training with every singular noun (same format as the vocab files)
var ART_SRC = [
  'der Kopf|الرأس',
  'das Auge|العين',
  'das Ohr|الأذن',
  'das Gesicht|الوجه',
  'der Arm|الذراع',
  'der Hals|العنق / الحنجرة',
  'die Hand|اليد',
  'der Finger|الإصبع',
  'der Rücken|الظهر',
  'das Knie|الركبة',
  'der Fuß|القدم',
  'der Zeh|إصبع الرجل',
  'das Bein|الرجل',
  'der Bauch|البطن',
  'die Nase|الأنف',
  'das Haar|الشعرة',
  'der Mund|الفم',
  'der Zahn|السن'
];


var q = [];
var n = B.length;
B.forEach(function (b, i) {
  var m = [B[(i + 3) % n][2], B[(i + 7) % n][2], B[(i + 11) % n][2]].filter(function (x, k, a) { return x !== b[2] && a.indexOf(x) === k; });
  if (m.length < 3) m.push(B[(i + 5) % n][2]);
  q.push(mc('شنو معنى {{' + b[0] + ' ' + b[1] + '}}؟', b[2], m.slice(0, 3), '{{' + b[0] + ' ' + b[1] + '}} = ' + b[2] + '.'));
  var w = [B[(i + 2) % n], B[(i + 6) % n], B[(i + 9) % n]].map(function (x) { return x[0] + ' ' + x[1]; });
  q.push(mc('شنو هو بالألمانية: {{' + b[2] + '}}؟', b[0] + ' ' + b[1], w, b[2] + ' = {{' + b[0] + ' ' + b[1] + '}}.'));
  q.push(fl('___ ' + b[1] + ' (' + b[2] + ')', [b[0]], '{{' + b[0] + ' ' + b[1] + '}} = ' + b[2] + '.', b[0] === 'der' ? 'd..' : 'd..'));
});
var PF = {
  Auge: ['die Auges', 'die Äuge', 'die Augens'], Ohr: ['die Öhre', 'die Ohrs', 'die Ohre'], Arm: ['die Ärme', 'die Arms', 'die Armen'],
  Hand: ['die Hands', 'die Hande', 'die Händer'], Finger: ['die Fingers', 'die Fingern', 'die Finge'], Fuß: ['die Füsse', 'die Fuße', 'die Füßer'],
  Zeh: ['die Zehs', 'die Zeher', 'die Zeh'], Bein: ['die Beins', 'die Beiner', 'die Bein'], Bauch: ['die Bauche', 'die Bauchs', 'die Bäucher'],
  Knie: ['die Knies', 'die Knien', 'die Kniee'], Haar: ['die Haaren', 'die Haars', 'die Häare'], Zahn: ['die Zahne', 'die Zahns', 'die Zähner']
};
B.forEach(function (b) {
  if (!b[3]) return;
  q.push(mc('شنو هو الجمع ديال {{' + b[0] + ' ' + b[1] + '}}؟', 'die ' + b[3], PF[b[1]], 'الجمع ← {{die ' + b[3] + '}} = ' + b[4] + '.'));
  q.push(fl(b[0] + ' ' + b[1] + ' → die ___', [b[3]], 'الجمع ← {{die ' + b[3] + '}} = ' + b[4] + '.', b[3].charAt(0) + '...'));
});
q = q.concat([
  mt([['der Kopf', 'الرأس'], ['das Auge', 'العين'], ['das Ohr', 'الأذن'], ['das Gesicht', 'الوجه'], ['der Arm', 'الذراع']], 'كل كلمة ومعناها.'),
  mt([['der Hals', 'العنق / الحنجرة'], ['die Hand', 'اليد'], ['der Finger', 'الإصبع'], ['der Rücken', 'الظهر'], ['das Knie', 'الركبة']], 'كل كلمة ومعناها.'),
  mt([['der Fuß', 'القدم'], ['der Zeh', 'إصبع الرجل'], ['das Bein', 'الرجل'], ['der Bauch', 'البطن'], ['die Nase', 'الأنف']], 'كل كلمة ومعناها.'),
  mt([['das Haar', 'الشعرة'], ['der Mund', 'الفم'], ['der Zahn', 'السن'], ['das Auge', 'العين'], ['die Hand', 'اليد']], 'كل كلمة ومعناها.'),
  mt([['die Augen', 'العينين'], ['die Ohren', 'الأذنين'], ['die Hände', 'الأيدي'], ['die Füße', 'الأقدام'], ['die Zähne', 'الأسنان']], 'الجمع ومعناه.'),
  mt([['die Finger', 'الأصابع'], ['die Zehen', 'أصابع الرجل'], ['die Beine', 'الأرجل'], ['die Bäuche', 'البطون'], ['die Haare', 'الشعر']], 'الجمع ومعناه.'),
  tf('{{der Fuß}} = الركبة.', false, '{{der Fuß}} = القدم، والركبة هي {{das Knie}}.'),
  tf('{{das Knie}} = الركبة.', true, '{{das Knie}} = الركبة.'),
  tf('{{das Bein}} = القدم.', false, '{{das Bein}} = الرجل، والقدم هي {{der Fuß}}.'),
  tf('{{der Hals}} كتعني العنق وكتعني الحنجرة.', true, 'كلمة وحدة كتغطي الجوج.'),
  tf('{{das Gesicht}} = الوجه.', true, '{{das Gesicht}} = الوجه.'),
  tf('{{die Hand}} ← {{die Hände}}.', true, 'جمع {{die Hand}} هو {{die Hände}}.'),
  tf('{{der Finger}} ← {{die Fingers}}.', false, 'الجمع بحال المفرد: {{die Finger}}.'),
  tf('{{das Haar}} ← {{die Haare}} = الشعر.', true, '{{die Haare}} = الشعر.'),
  tf('{{die Nase}} مذكر (der).', false, '{{die Nase}} مؤنث.'),
  tf('{{der Zeh}} ← {{die Zehen}}.', true, 'جمع {{der Zeh}} هو {{die Zehen}}.'),
  od(['Ich', 'habe', 'zwei', 'Augen.'], '{{zwei Augen}}.'),
  od(['Das', 'ist', 'mein', 'Arm.'], '{{der Arm}} → {{mein Arm}}.'),
  od(['Ich', 'habe', 'zwei', 'Hände.'], '{{die Hände}}.'),
  od(['Das', 'ist', 'meine', 'Nase.'], '{{die Nase}} → {{meine Nase}}.')
]);
// Was macht man mit ...? (verbs)
var VQ = [['mit den Augen', 'sehen'], ['mit den Augen', 'beobachten'], ['mit den Ohren', 'hören'], ['mit den Ohren', 'zuhören'], ['mit den Händen', 'klatschen'], ['mit den Händen', 'malen'], ['mit dem Mund', 'essen'], ['mit dem Mund', 'trinken'], ['mit dem Mund', 'pfeifen'], ['mit den Zähnen', 'kauen'], ['mit den Zähnen', 'beißen'], ['mit der Nase', 'riechen'], ['mit der Nase', 'niesen'], ['mit den Füßen', 'laufen'], ['mit den Füßen', 'springen'], ['mit den Füßen', 'rennen']];
var ORG = ['mit den Augen', 'mit den Ohren', 'mit den Händen', 'mit dem Mund', 'mit den Zähnen', 'mit der Nase', 'mit den Füßen'];
var VERB = {}; G6.VERBS.forEach(function (o) { o[1].forEach(function (v) { VERB[v[0]] = [v[1], o[0]]; }); });
var pool = ['sehen', 'hören', 'riechen', 'laufen', 'essen', 'kauen', 'malen', 'niesen', 'springen', 'klatschen', 'trinken', 'beobachten'];
VQ.forEach(function (v, i) {
  var wrong = ORG.filter(function (o) { return o !== v[0]; });
  q.push(mc('{{Was macht man ' + v[0] + '?}}', v[1], pool.filter(function (x) { return VERB[x][1] !== v[0] && x !== v[1]; }).slice(i % 3, (i % 3) + 3), '{{' + v[0] + '}} ← {{' + v[1] + '}} = ' + VERB[v[1]][0] + '.'));
  q.push(mc('{{Womit ' + v[1] + ' man?}} (' + VERB[v[1]][0] + ')', v[0], [wrong[i % 6], wrong[(i + 2) % 6], wrong[(i + 4) % 6]].filter(function (x, k, a) { return a.indexOf(x) === k; }).concat(wrong[(i + 1) % 6]).slice(0, 3), '{{' + v[1] + '}} = ' + VERB[v[1]][0] + ' ← {{' + v[0] + '}}.'));
});
q = q.concat([
  mt([['sehen', 'mit den Augen'], ['hören', 'mit den Ohren'], ['riechen', 'mit der Nase'], ['kauen', 'mit den Zähnen'], ['klatschen', 'mit den Händen']], 'كل فعل ومع شنو كيدار.'),
  mt([['essen', 'mit dem Mund'], ['laufen', 'mit den Füßen'], ['malen', 'mit den Händen'], ['beißen', 'mit den Zähnen'], ['zuhören', 'mit den Ohren']], 'كل فعل ومع شنو كيدار.'),
  mt([['sehen', 'يرى'], ['hören', 'يسمع'], ['riechen', 'يشم'], ['kauen', 'يمضغ'], ['springen', 'يقفز']], 'كل فعل ومعناه.'),
  mt([['trinken', 'يشرب'], ['niesen', 'يعطس'], ['malen', 'يرسم'], ['rennen', 'يركض بسرعة'], ['beißen', 'يعض']], 'كل فعل ومعناه.')
]);

module.exports = [
  { id: 'l-koerper', sec: 'Lektionen', title: 'Der Körper', ar: 'الجسد', n: NOTE, q: q }
];
