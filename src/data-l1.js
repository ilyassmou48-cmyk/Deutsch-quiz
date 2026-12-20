var G = require('./gen.js');
function mc(q, c, w, y) { return { t: 'mcq', q: q, o: [c].concat(w), y: y }; }
function fl(q, a, y, h) { var o = { t: 'fill', q: q, a: Array.isArray(a) ? a : [a], y: y }; if (h) o.h = h; return o; }
function tf(q, a, y) { return { t: 'tf', q: q, a: a, y: y }; }
function od(w, y) { return { t: 'ord', w: w, y: y }; }
function mt(p, y) { return { t: 'match', p: p, y: y || 'ربط الكلمات بمعانيها.' }; }
var L = 'Lektionen';

// ---- Sich vorstellen ----
var vorstellung = [
  mc('شنو كتجاوب على {{Wie heißen Sie?}}', 'Ich heiße Ilyass.', ['Ich komme aus Oujda.', 'Ich wohne in Fès.', 'Ich bin 21 Jahre alt.'], '{{Wie heißen Sie?}} = شنو سميتك؟ ← {{Ich heiße ...}}'),
  mc('شنو كتجاوب على {{Woher kommen Sie?}}', 'Ich komme aus Marokko.', ['Ich bin 21 Jahre alt.', 'Ich heiße Ilyass.', 'Ich arbeite nicht.'], '{{Woher}} = منين ← {{Ich komme aus ...}}'),
  mc('شنو كتجاوب على {{Wo wohnen Sie?}}', 'Ich wohne in Oujda.', ['Ich komme aus Marokko.', 'Ich heiße Ilyass.', 'Ich bin ledig.'], '{{Wo}} = فين ← {{Ich wohne in ...}}'),
  mc('شنو كتجاوب على {{Warum lernen Sie Deutsch?}}', 'Ich möchte in Deutschland arbeiten.', ['Ich komme aus Oujda.', 'Ich heiße Ilyass.', 'Ich bin 21 Jahre alt.'], '{{Warum}} = علاش ← الجواب كيعطي السبب.'),
  mc('شنو كتجاوب على {{Was machen Sie?}}', 'Ich unterrichte Deutsch.', ['Ich wohne in Oujda.', 'Ich heiße Ilyass.', 'Ich komme aus Marokko.'], '{{Was machen Sie?}} = شنو كتدير (فالخدمة)؟'),
  mc('شنو كتجاوب على {{Freut mich.}}', 'Freut mich auch.', ['Guten Tag.', 'Ich heiße auch.', 'Danke, gut.'], '{{Freut mich}} = تشرفنا ← {{Freut mich auch}}.'),
  mc('شنو معنى {{zurzeit}}؟', 'حاليا', ['دايما', 'غدا', 'نادرا'], '{{Ich wohne zurzeit in Oujda.}} = كنسكن حاليا فوجدة.'),
  mc('شنو معنى {{Freut mich}}؟', 'تشرفنا', ['عفاك', 'شكرا', 'الله يهديك'], 'كنقولوها ملي كنتعرفو على شي واحد.'),
  mt([['Wie', 'كيفاش'], ['Woher', 'منين'], ['Wo', 'فين'], ['Was', 'شنو'], ['Warum', 'علاش']], 'كلمات الأسئلة (W-Fragen).'),
  mt([['Wie heißen Sie?', 'شنو سميتك؟'], ['Woher kommen Sie?', 'منين جايين؟'], ['Wo wohnen Sie?', 'فين كتسكن؟'], ['Was machen Sie?', 'شنو كتدير؟'], ['Warum lernen Sie Deutsch?', 'علاش كتقرا الألمانية؟']], 'ربط السؤال بمعناه.'),
  fl('Ich komme ___ Marokko.', 'aus', '{{aus}} = من (للأصل): {{Ich komme aus Marokko}}'),
  fl('Ich wohne ___ Oujda.', 'in', '{{in}} = ف (للمكان): {{Ich wohne in Oujda}}'),
  fl('___ wohnen Sie? — In Oujda.', 'Wo', '{{Wo}} = فين'),
  fl('___ kommen Sie? — Aus Marokko.', 'Woher', '{{Woher}} = منين'),
  fl('___ heißen Sie? — Ilyass Moumen.', 'Wie', '{{Wie}} = كيفاش'),
  fl('___ lernen Sie Deutsch? — Denn ich möchte arbeiten.', 'Warum', '{{Warum}} = علاش'),
  od(['Wie', 'heißen', 'Sie?'], 'كلمة السؤال، ثم الفعل، ثم الفاعل.'),
  od(['Woher', 'kommen', 'Sie?'], 'كلمة السؤال، ثم الفعل، ثم الفاعل.'),
  od(['Ich', 'möchte', 'in', 'Deutschland', 'eine', 'Ausbildung', 'absolvieren.'], 'الفعل {{möchte}} ثاني، و {{absolvieren}} فالآخر.'),
  tf('{{Ich komme in Marokko}} جملة صحيحة.', false, 'الأصل كنقولو {{aus}}: {{Ich komme aus Marokko}}.'),
  tf('{{Woher}} كتعني فين.', false, '{{Woher}} = منين، و {{Wo}} = فين.')
];

// ---- Alphabet ----
var alpha = [
  mc('كيفاش كنقراو الحرف {{J}}؟', 'yot', ['dji', 'je', 'ji'], '{{J}} = **yot**'),
  mc('كيفاش كنقراو الحرف {{V}}؟', 'fau', ['vé', 'vi', 'ouï'], '{{V}} = **fau** (كيتقرا بحال F)'),
  mc('كيفاش كنقراو الحرف {{W}}؟', 'vé', ['wé', 'dubl', 'fau'], '{{W}} = **vé** (كيتقرا بحال V فالفرنسية)'),
  mc('كيفاش كنقراو الحرف {{Z}}؟', 'tsett', ['zed', 'zé', 'ess'], '{{Z}} = **tsett**'),
  mc('كيفاش كنقراو الحرف {{Y}}؟', 'ypsilon', ['ygrec', 'wai', 'yé'], '{{Y}} = **ypsilon**'),
  mc('كيفاش كنقراو الحرف {{G}}؟', 'gué', ['jé', 'ghi', 'gé-ha'], '{{G}} = **gué**'),
  mc('كيفاش كنقراو الحرف {{H}}؟', 'ha', ['hé', 'ach', 'ache'], '{{H}} = **ha**'),
  mc('كيفاش كنقراو الحرف {{Q}}؟', 'kou', ['ki', 'kéw', 'ké'], '{{Q}} = **kou**'),
  mc('كيفاش كنقراو الحرف {{U}}؟', 'ou', ['you', 'ü', 'euh'], '{{U}} = **ou**'),
  mc('كيفاش كنقراو الحرف {{C}}؟', 'tsé', ['sé', 'ké', 'tché'], '{{C}} = **tsé**'),
  mc('شنو كيتقرا الحرف {{ä}}؟', 'ai (قريب من è)', ['ou', 'eu', 'ü'], '{{ä}} كيتقرا بحال **ai/è**: {{Männer}}'),
  mc('شنو كيتقرا الحرف {{ö}}؟', 'eu (بحال الفرنسية œ)', ['ou', 'ai', 'ü'], '{{ö}} كيتقرا بحال **eu** الفرنسية: {{schön}}'),
  mc('شنو كيتقرا الحرف {{ü}}؟', 'u الفرنسية (ü)', ['ou', 'ai', 'eu'], '{{ü}} كيتقرا بحال **u** الفرنسية: {{fünf}}'),
  mc('شنو كيتقرا الحرف {{ß}} (Eszett)؟', 'ss', ['b', 'sch', 'z'], '{{ß}} = **ss**: {{heißen, dreißig}}'),
  mc('كيفاش كيتقرا {{ei}} فكلمة {{nein}}؟', 'ay', ['i', 'ey', 'é'], '{{ei}} = **ay**'),
  mc('كيفاش كيتقرا {{eu}} فكلمة {{neun}}؟', 'oy', ['ou', 'eu', 'ay'], '{{eu}} = **oy** (و {{äu}} نفس الشي)'),
  mc('كيفاش كيتقرا {{au}} فكلمة {{Auto}}؟', 'aw', ['o', 'ou', 'ay'], '{{au}} = **aw**'),
  mc('كيفاش كيتقرا {{ie}} فكلمة {{Bier}}؟', 'i طويلة (ii)', ['ay', 'ié', 'aw'], '{{ie}} = **i** طويلة'),
  mc('كيفاش كيتقرا {{sp}} فأول كلمة {{sprechen}}؟', 'schp', ['sp', 'sb', 'zp'], 'فأول الكلمة {{sp}} = **schp** و {{st}} = **scht**'),
  mc('كيفاش كيتقرا {{sch}} فكلمة {{Schule}}؟', 'ش', ['س', 'خ', 'ك'], '{{sch}} = **ش**'),
  mt([['J', 'yot'], ['V', 'fau'], ['W', 'vé'], ['Z', 'tsett'], ['Y', 'ypsilon']], 'أسماء الحروف.'),
  mt([['G', 'gué'], ['H', 'ha'], ['Q', 'kou'], ['U', 'ou'], ['C', 'tsé']], 'أسماء الحروف.'),
  mt([['ei', 'ay'], ['au', 'aw'], ['eu', 'oy'], ['ie', 'ii (i طويلة)'], ['sch', 'ش']], 'قراءة التركيبات الحرفية.')
];

// ---- Zahlen (generated) ----
function swap(n) { return (n % 10) * 10 + Math.floor(n / 10); }
function noUnd(n) { var u = n % 10, t = Math.floor(n / 10); return (u == 1 ? 'ein' : G.num(u)) + G.num(t * 10); }
function revUnd(n) { var u = n % 10, t = Math.floor(n / 10); return G.num(t * 10) + 'und' + (u == 1 ? 'ein' : G.num(u)); }
var zahlen = [];
[21, 32, 47, 53, 68, 74, 85, 99].forEach(function (n) {
  var good = G.num(n), bad = G.uniq([G.num(swap(n)), noUnd(n), revUnd(n), G.num(n + 10 > 99 ? n - 10 : n + 10)]).filter(function (x) { return x !== good; }).slice(0, 3);
  zahlen.push(mc('كيفاش كنكتبو {{' + n + '}} بالحروف؟', good, bad, '{{' + n + ' = ' + good + '}} · الوحدة + {{und}} + العشرات'));
});
[23, 36, 45, 52, 67, 78, 84, 91].forEach(function (n) {
  var good = String(n), bad = G.uniq([swap(n), n + 10, n - 10, n + 1].map(String)).filter(function (x) { return x !== good; }).slice(0, 3);
  zahlen.push(mc('شنو هو الرقم {{' + G.num(n) + '}}؟', good, bad, '{{' + G.num(n) + ' = ' + n + '}} · الوحدة كتجي قبل العشرات'));
});
zahlen = zahlen.concat([
  mc('كيفاش كنكتبو {{16}}؟', 'sechzehn', ['sechszehn', 'sechzen', 'sechzig'], '{{sechs}} كيفقد الـ **s**: {{sechzehn}}'),
  mc('كيفاش كنكتبو {{17}}؟', 'siebzehn', ['siebenzehn', 'siebezehn', 'siebzig'], '{{sieben}} كيفقد **en**: {{siebzehn}}'),
  mc('كيفاش كنكتبو {{30}}؟', 'dreißig', ['dreizig', 'dreizehn', 'dreißzig'], '{{30 = dreißig}} (فيها **ß**)، و {{dreizehn}} هي 13'),
  mc('كيفاش كنكتبو {{1 000 000}}؟', 'eine Million', ['ein Million', 'hunderttausend', 'eine Milliarde'], '{{eine Million}} (مؤنث)'),
  mc('كيفاش كنكتبو {{10 000}}؟', 'zehntausend', ['hundert', 'zehnhundert', 'tausendzehn'], '{{zehntausend}}'),
  tf('{{zwo}} هي بديل ديال {{zwei}} فالهضرة.', true, 'كنقولو {{zwo}} باش ما تتخلطش مع {{drei}}.'),
  tf('{{einundzwanzig}} = 21.', true, 'الوحدة + {{und}} + العشرات: {{ein-und-zwanzig}}'),
  tf('{{21 = zwanzigundein}}', false, 'كنبداو بالوحدة: {{einundzwanzig}}'),
  mt([['elf', '11'], ['zwölf', '12'], ['dreizehn', '13'], ['sechzehn', '16'], ['siebzehn', '17']], 'ربط الرقم بالحروف.'),
  mt([['dreißig', '30'], ['vierzig', '40'], ['fünfzig', '50'], ['sechzig', '60'], ['siebzig', '70']], 'ربط الرقم بالحروف.'),
  mt([['achtzig', '80'], ['neunzig', '90'], ['hundert', '100'], ['tausend', '1000'], ['eine Million', '1 000 000']], 'ربط الرقم بالحروف.'),
  fl('25 = ___', 'fünfundzwanzig', '{{fünf + und + zwanzig}}', 'كتب بحروف ملصوقة'),
  fl('14 = ___', 'vierzehn', '{{vier + zehn}}', 'كتب بحروف'),
  fl('66 = ___', 'sechsundsechzig', '{{sechs + und + sechzig}}', 'كتب بحروف ملصوقة'),
  fl('38 = ___', 'achtunddreißig', '{{acht + und + dreißig}}', 'كتب بحروف ملصوقة'),
  fl('71 = ___', 'einundsiebzig', '{{ein + und + siebzig}}', 'كتب بحروف ملصوقة')
]);

// ---- Rechnen ----
function calc(a, op, b) {
  var r = op == 'plus' ? a + b : op == 'minus' ? a - b : op == 'mal' ? a * b : a / b;
  var bad = G.uniq([r + 1, r - 1, r + 10, r - 10, a + b, a * b, a - b].filter(function (x) { return x !== r && x > 0 && x < 100; })).slice(0, 3);
  return mc('{{' + G.num(a) + ' ' + op + ' ' + G.num(b) + ' ist gleich ...}} شحال؟', G.num(r), bad.map(G.num), '{{' + a + ' ' + ({ plus: '+', minus: '−', mal: '×', durch: '÷' })[op] + ' ' + b + ' = ' + r + '}}');
}
var rechnen = [
  calc(35, 'plus', 20), calc(20, 'minus', 17), calc(5, 'mal', 6), calc(88, 'durch', 2),
  calc(12, 'plus', 9), calc(50, 'minus', 8), calc(7, 'mal', 8), calc(96, 'durch', 4),
  mt([['+', 'plus'], ['−', 'minus'], ['×', 'mal'], ['÷', 'durch'], ['=', 'ist gleich']], 'علامات الحساب.'),
  fl('55 ist das ___ von 35 + 20.', ['Ergebnis', 'Resultat'], '{{das Ergebnis / das Resultat}} = النتيجة', 'Ergebnis ولا Resultat'),
  mc('شنو معنى {{das Ergebnis}}؟', 'النتيجة', ['الحساب', 'الرقم', 'السؤال'], '{{das Ergebnis}} = {{das Resultat}} = النتيجة'),
  mc('شنو معنى {{Rechnen}}؟', 'الحساب', ['القراءة', 'الكتابة', 'السوم'], '{{Rechnen}} = الحساب (calculer)')
];

// ---- Adresse ----
var adresse = G.vocab([
  'der Umschlag|الظرف', 'die Briefmarke|طابع البوسطة (timbre)', 'der Vorname|السمية', 'der Nachname|النسب (الاسم العائلي)',
  'die Straße|الشارع', 'die Hausnummer|رقم الدار', 'die Stadt|المدينة', 'die Postleitzahl|الكود بوسطال (code postal)', 'das Land|البلد', 'der Staat|الدولة'
], { dar: 3, rev: 2, art: 3, match: 1 }).concat([
  mc('فالعنوان {{Bahnhofstraße 15}} شنو هو الرقم {{15}}؟', 'die Hausnummer', ['die Postleitzahl', 'die Stadt', 'das Land'], '{{15}} = {{die Hausnummer}}'),
  mc('فالعنوان شنو هو {{60000}}؟', 'die Postleitzahl', ['die Hausnummer', 'die Stadt', 'der Vorname'], '{{60000}} = {{die Postleitzahl}}'),
  mc('فالعنوان شنو هو {{Oujda}}؟', 'die Stadt', ['das Land', 'die Straße', 'der Nachname'], '{{Oujda}} = {{die Stadt}}'),
  mc('فالعنوان شنو هو {{Marokko}}؟', 'das Land', ['die Stadt', 'die Straße', 'der Vorname'], '{{Marokko}} = {{das Land}}'),
  mc('فالعنوان شنو هو {{Ilyass}}؟', 'der Vorname', ['der Nachname', 'die Straße', 'die Stadt'], '{{Ilyass}} = {{der Vorname}}، و {{Moumen}} = {{der Nachname}}'),
  mc('شنو هو الجمع ديال {{die Stadt}}؟', 'die Städte', ['die Stadten', 'die Stads', 'die Städter'], '{{die Stadt → die Städte}}'),
  mc('شنو هو الجمع ديال {{das Land}}؟', 'die Länder', ['die Lande', 'die Landen', 'die Lands'], '{{das Land → die Länder}}'),
  mc('شنو هو الجمع ديال {{der Staat}}؟', 'die Staaten', ['die Staate', 'die Städte', 'die Staater'], '{{der Staat → die Staaten}}'),
  tf('{{Nachname}} و {{Familienname}} نفس الشي.', true, 'الجوج كيعنيو النسب (الاسم العائلي).')
]);


var envParts = [['umschlag', 'der Umschlag', 'الظرف (الغلاف)'], ['briefmarke', 'die Briefmarke', 'طابع البوسطة (timbre)'], ['vorname', 'der Vorname', 'السمية'], ['nachname', 'der Nachname', 'النسب (الاسم العائلي)'],
  ['strasse', 'die Straße', 'الشارع'], ['hausnummer', 'die Hausnummer', 'رقم الدار'], ['stadt', 'die Stadt', 'المدينة'], ['plz', 'die Postleitzahl', 'الكود بوسطال (code postal)'], ['land', 'das Land', 'البلد']];
var envQ = [];
envParts.forEach(function (p) {
  var bad = G.shuffle(envParts.filter(function (x) { return x !== p; })).slice(0, 3).map(function (x) { return x[1]; });
  var q = mc('شنو سميّة الجزء المعلّم (بالأصفر) فالظرف؟', p[1], bad, '{{' + p[1] + '}} = ' + p[2]); q.env = p[0]; envQ.push(q);
});
['strasse', 'plz', 'stadt', 'land', 'briefmarke', 'hausnummer'].forEach(function (k) {
  var p = envParts.filter(function (x) { return x[0] === k; })[0];
  var q = fl('الجزء المعلّم فالظرف هو: ___', [p[1], p[1].replace(/^(der|die|das) /, '')], '{{' + p[1] + '}} = ' + p[2], 'مع الـ Artikel (' + p[2] + ')'); q.env = k; envQ.push(q);
});
var where = [['plz', 'die Postleitzahl', 'تحت اليسار (60000)'], ['land', 'das Land', 'تحت اليمين (Marokko)'], ['briefmarke', 'die Briefmarke', 'فوق اليمين'], ['umschlag', 'der Umschlag', 'الظرف كامل، من الطابع حتى الاسم']];
var posQ = [
  mc('فين كيتكتب {{die Postleitzahl}} فالظرف؟', 'تحت على اليسار', ['فوق على اليمين', 'تحت على اليمين', 'فوق الظرف'], 'ورقة الظرف: {{60000}} تحت على اليسار.'),
  mc('فين كيتلصق {{die Briefmarke}} فالظرف؟', 'فوق على اليمين', ['تحت على اليسار', 'تحت على اليمين', 'وسط الظرف'], '{{die Briefmarke}} (timbre) فوق على اليمين.'),
  mc('فين كيتكتب {{das Land}} فالظرف؟', 'تحت على اليمين', ['فوق على اليمين', 'تحت على اليسار', 'فوق الظرف'], '{{Marokko}} = {{das Land}} تحت على اليمين.')
];
posQ.forEach(function (q, i) { q.env = 'none'; });

module.exports = [
  { id: 'l-vorstellung', sec: L, title: 'Sich vorstellen', ar: 'التعريف بالنفس',
    n: '<p class="de">Guten Tag! Ich heiße ... Wie heißen Sie? / Wie heißt du?<br>Freut mich. — Freut mich auch.<br>Ich komme <mark>aus</mark> Marokko. Woher kommen Sie?<br>Ich wohne <mark>in</mark> Oujda. Wo wohnen Sie?<br>Warum lernen Sie Deutsch? — Ich möchte in Deutschland eine Ausbildung absolvieren.</p>', q: vorstellung },
  { id: 'l-alphabet', sec: L, title: 'Die Buchstaben', ar: 'الحروف والنطق',
    n: '<p class="de">J = yot · V = fau · W = vé · Z = tsett · Y = ypsilon · Q = kou · U = ou<br>ä = ai · ö = eu · ü = ü · ß = ss<br>ei = ay · au = aw · eu / äu = oy · ie = ii · sch = ش · sp = schp · st = scht</p>', q: alpha },
  { id: 'l-zahlen', sec: L, title: 'Die Zahlen', ar: 'الأرقام',
    n: '<p class="de">0 null · 1 eins · 2 zwei · 3 drei · 4 vier · 5 fünf · 6 sechs · 7 sieben · 8 acht · 9 neun · 10 zehn · 11 elf · 12 zwölf<br>13 dreizehn ... 16 <mark>sech</mark>zehn · 17 <mark>sieb</mark>zehn ... 20 zwanzig<br>21 <mark>ein</mark>und<mark>zwanzig</mark> (الوحدة + und + العشرات)<br>30 dreißig · 40 vierzig · 50 fünfzig ... 100 hundert · 1000 tausend · 1 000 000 eine Million</p>', q: zahlen },
  { id: 'l-rechnen', sec: L, title: 'Rechnen', ar: 'الحساب',
    n: '<p class="de">+ plus · − minus · × mal · ÷ durch · = ist gleich<br>35 + 20 = 55<br>55 ist das Ergebnis / Resultat von 35 + 20.</p>', q: rechnen },
  { id: 'l-adresse', sec: L, title: 'Die Adresse', ar: 'العنوان',
    n: '[[ENV]]<p class="de">der Vorname · der Nachname (= der Familienname) · die Straße · die Hausnummer · die Postleitzahl · die Stadt (die Städte) · das Land (die Länder) · der Staat (die Staaten) · der Umschlag · die Briefmarke</p>', q: adresse.concat(envQ, posQ) }
];
