// Grammatik (notebook Dec 11): Lokale Präpositionen (in / auf / an) – Wechselpräpositionen
var fs = require('fs'), path = require('path');
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt, shuf = L.shuf;
function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }

// [nominativ, معنى, Wohin? Akkusativ, Wo? Dativ]
var IN = [
  ['das Haus', 'الدار', 'ins Haus', 'im Haus'], ['die Wohnung', 'الشقة', 'in die Wohnung', 'in der Wohnung'],
  ['das Zimmer', 'الغرفة', 'ins Zimmer', 'im Zimmer'], ['die Küche', 'الكوزينة', 'in die Küche', 'in der Küche'],
  ['das Badezimmer', 'الحمّام', 'ins Badezimmer', 'im Badezimmer'], ['das Schlafzimmer', 'بيت النعاس', 'ins Schlafzimmer', 'im Schlafzimmer'],
  ['das Wohnzimmer', 'بيت الجلوس', 'ins Wohnzimmer', 'im Wohnzimmer'], ['das Büro', 'المكتب', 'ins Büro', 'im Büro'],
  ['die Schule', 'المدرسة', 'in die Schule', 'in der Schule'], ['der Supermarkt', 'السوبرمارشي', 'in den Supermarkt', 'im Supermarkt'],
  ['das Geschäft', 'المحل التجاري', 'ins Geschäft', 'im Geschäft'], ['das Einkaufszentrum', 'المركز التجاري', 'ins Einkaufszentrum', 'im Einkaufszentrum'],
  ['das Restaurant', 'المطعم', 'ins Restaurant', 'im Restaurant'], ['das Café', 'المقهى', 'ins Café', 'im Café'],
  ['das Kino', 'السينما', 'ins Kino', 'im Kino'], ['das Krankenhaus', 'السبيطار', 'ins Krankenhaus', 'im Krankenhaus'],
  ['die Apotheke', 'الصيدلية', 'in die Apotheke', 'in der Apotheke'], ['die Stadt', 'المدينة', 'in die Stadt', 'in der Stadt'],
  ['das Dorf', 'القرية', 'ins Dorf', 'im Dorf'], ['der Park', 'المنتزه', 'in den Park', 'im Park'],
  ['der Garten', 'الجنينة', 'in den Garten', 'im Garten'], ['der Wald', 'الغابة', 'in den Wald', 'im Wald'],
  ['das Schwimmbad', 'المسبح', 'ins Schwimmbad', 'im Schwimmbad']
];
var AUF = [
  ['der Balkon', 'البالكون', 'auf den Balkon', 'auf dem Balkon'], ['die Terrasse', 'التيراس', 'auf die Terrasse', 'auf der Terrasse'],
  ['der Markt', 'السوق', 'auf den Markt', 'auf dem Markt'], ['der Sportplatz', 'الملعب الرياضي', 'auf den Sportplatz', 'auf dem Sportplatz'],
  ['der Spielplatz', 'ملعب الأطفال', 'auf den Spielplatz', 'auf dem Spielplatz'], ['die Straße', 'الزنقة / الشارع', 'auf die Straße', 'auf der Straße'],
  ['der Parkplatz', 'موقف السيارات', 'auf den Parkplatz', 'auf dem Parkplatz'], ['die Toilette', 'المرحاض', 'auf die Toilette', 'auf der Toilette'],
  ['die Bank', 'البنك (الفلوس)', 'auf die Bank', 'auf der Bank'],
  ['das Dach', 'السطح', 'auf das Dach', 'auf dem Dach'], ['das Feld', 'الحقل', 'auf das Feld', 'auf dem Feld'],
  ['das Land', 'البادية', 'auf das Land', 'auf dem Land'], ['das Amt', 'الإدارة العمومية', 'auf das Amt', 'auf dem Amt']
];
var AN = [
  ['das Fenster', 'الشرجم', 'ans Fenster', 'am Fenster'], ['die Tür', 'الباب', 'an die Tür', 'an der Tür'],
  ['die Wand', 'الحائط', 'an die Wand', 'an der Wand'], ['das Meer', 'البحر', 'ans Meer', 'am Meer'],
  ['der Strand', 'الشاطئ', 'an den Strand', 'am Strand'], ['der See', 'البحيرة', 'an den See', 'am See'],
  ['die Universität', 'الجامعة', 'an die Universität', 'an der Universität']
];
var ROWS = [];
[['in', IN], ['auf', AUF.slice(0, 8)], ['an', AN]].forEach(function (g) { g[1].forEach(function (r) { ROWS.push({ p: g[0], n: r[0], a: r[1], akk: r[2], dat: r[3] }); }); });

function splitForm(f) { // -> {prep, noun}
  var t = f.split(' '), one = ['ins', 'ans', 'aufs', 'im', 'am'].indexOf(t[0]) >= 0;
  return one ? { prep: t[0], noun: t.slice(1).join(' ') } : { prep: t[0] + ' ' + t[1], noun: t.slice(2).join(' ') };
}
var EXP = { aufs: 'auf das', ins: 'in das', ans: 'an das', im: 'in dem', am: 'an dem' };
function expand(f) { var t = f.split(' '); return EXP[t[0]] ? EXP[t[0]] + ' ' + t.slice(1).join(' ') : f; }
function bare(n) { return n.replace(/^(der|die|das) /, ''); }

function wrongForms(r, k) { // invalid article forms for this noun
  var nn = bare(r.n), ok = [r.akk, r.dat, expand(r.akk), expand(r.dat)], out = [];
  shuf(['der', 'die', 'das', 'den', 'dem']).forEach(function (a) {
    var f = r.p + ' ' + a + ' ' + nn;
    if (ok.indexOf(f) < 0 && out.length < k) out.push(f);
  });
  return out;
}
var AR = ROWS.map(function (r) { return r.a; }), DE = ROWS.map(function (r) { return r.n; });
function pick(pool, not, k) { return shuf(pool.filter(function (x) { return x !== not; })).slice(0, k); }

var q = [];
function genRow(r, i) {
  var A = splitForm(r.akk), D = splitForm(r.dat), nn = bare(r.n);
  q.push(mc('شنو معنى {{' + r.n + '}}؟', r.a, pick(AR, r.a, 3), '{{' + r.n + '}} = ' + r.a + '.'));
  if (i % 2 === 0) q.push(mc('كيفاش كنقولو «' + r.a + '» بالألمانية؟', r.n, pick(DE, r.n, 3), '«' + r.a + '» = {{' + r.n + '}}.'));
  q.push(mc('شنو هي الـ Präposition اللي كتمشي مع {{' + r.n + '}}؟', r.p, ['in', 'auf', 'an'].filter(function (x) { return x !== r.p; }),
    'حفظ الكلمة مع الـ Präposition ديالها: {{' + r.dat + '}} · {{' + r.akk + '}}.'));
  q.push(mc('Wohin? (لفين؟) Ich gehe ___ . (' + r.a + ')', r.akk, [r.dat].concat(wrongForms(r, 2)),
    '{{Wohin?}} = حركة ← Akkusativ: {{' + r.akk + '}}.'));
  q.push(mc('Wo? (فين؟) Ich bin ___ . (' + r.a + ')', r.dat, [r.akk].concat(wrongForms(r, 2)),
    '{{Wo?}} = موقع ← Dativ: {{' + r.dat + '}}.'));
  if (i % 2 === 0) q.push(tf('Wo? {{Ich bin ' + r.dat + '.}}', true, '{{Wo?}} ← Dativ: {{' + r.dat + '}}.'));
  else q.push(tf('Wo? {{Ich bin ' + r.akk + '.}}', false, '{{Wo?}} ← Dativ: {{' + r.dat + '}} (ماشي {{' + r.akk + '}}).'));
  if (i % 2 === 0) q.push(fl('Wohin? Ich gehe ___ ' + nn + '. (' + r.a + ')', [A.prep].concat(EXP[A.prep] ? [EXP[A.prep]] : []), '{{Wohin?}} ← Akkusativ: {{' + r.akk + '}}.', A.prep.split(' ')[0].charAt(0) + '...'));
  else q.push(fl('Wo? Ich bin ___ ' + nn + '. (' + r.a + ')', [D.prep].concat(EXP[D.prep] ? [EXP[D.prep]] : []), '{{Wo?}} ← Dativ: {{' + r.dat + '}}.', D.prep.split(' ')[0].charAt(0) + '...'));
  if (i % 2 === 0) q.push(od(['Ich', 'gehe'].concat(r.akk.split(' ')).slice(0, -1).concat([r.akk.split(' ').slice(-1)[0] + '.']), 'Wohin? ← Akkusativ.'));
  else q.push(od(['Ich', 'bin'].concat(r.dat.split(' ')).slice(0, -1).concat([r.dat.split(' ').slice(-1)[0] + '.']), 'Wo? ← Dativ.'));
}
ROWS.forEach(genRow);

// match groups per preposition
[IN.slice(0, 5), IN.slice(5, 10), IN.slice(10, 15), IN.slice(15, 20), AUF.slice(0, 5), AUF.slice(3, 8), AN.slice(0, 5), AN.slice(2, 7)].forEach(function (g) {
  q.push(mt(g.map(function (r) { return [r[0], r[1]]; }), 'ربط الكلمة بمعناها.'));
});
// rules
q = q.concat([
  mc('{{Wohin?}} (لفين؟، حركة): أي Kasus كنستعملو مع in / auf / an؟', 'Akkusativ', ['Dativ', 'Nominativ', 'Genitiv'], '{{Wohin?}} = Bewegung ← {{Akkusativ}}.'),
  mc('{{Wo?}} (فين؟، موقع): أي Kasus كنستعملو مع in / auf / an؟', 'Dativ', ['Akkusativ', 'Nominativ', 'Genitiv'], '{{Wo?}} = Situation ← {{Dativ}}.'),
  mc('شنو كيعني {{Wohin?}}', 'لفين؟ (حركة)', ['فين؟ (موقع)', 'علاش؟', 'شكون؟'], '{{Wohin?}} = لفين؟ (Bewegung).'),
  mc('شنو كيعني {{Wo?}}', 'فين؟ (موقع)', ['لفين؟ (حركة)', 'علاش؟', 'شكون؟'], '{{Wo?}} = فين؟ (Situation).'),
  mc('{{Ich gehe in die Schule.}} واش هادي Akkusativ ولا Dativ؟', 'Akkusativ', ['Dativ'], 'غادي للمدرسة = حركة = {{Wohin?}} ← {{Akkusativ}}.'),
  mc('{{Ich bin in der Schule.}} واش هادي Akkusativ ولا Dativ؟', 'Dativ', ['Akkusativ'], 'أنا فالمدرسة = موقع = {{Wo?}} ← {{Dativ}}.'),
  mc('إيلا بغينا نجاوبو على السؤال {{Wohin?}} بـ in / auf / an، أي Kasus؟', 'Akkusativ', ['Dativ', 'Nominativ'], '{{Wohin?}} ← {{Akkusativ}}.'),
  mc('إيلا بغينا نجاوبو على السؤال {{Wo?}} بـ in / auf / an، أي Kasus؟', 'Dativ', ['Akkusativ', 'Nominativ'], '{{Wo?}} ← {{Dativ}}.'),
  mt([['Wohin?', 'Akkusativ'], ['Wo?', 'Dativ'], ['Bewegung', 'Akkusativ (حركة)'], ['Situation', 'Dativ (موقع)']].slice(0, 2).concat([['Ich gehe in die Küche.', 'Wohin?'], ['Ich bin in der Küche.', 'Wo?']]).map(function (p, i) { return i < 2 ? [p[0] + ' →', p[1]] : p; }).slice(0, 4), 'ربط السؤال بالـ Kasus.'),
  mt([['in + dem', 'im'], ['in + das', 'ins'], ['an + dem', 'am'], ['an + das', 'ans']], 'الاختصارات.'),
  mc('{{in + dem}} = ?', 'im', ['ins', 'am', 'ans'], '{{in + dem = im}} (Dativ).'),
  mc('{{in + das}} = ?', 'ins', ['im', 'am', 'ans'], '{{in + das = ins}} (Akkusativ).'),
  mc('{{an + dem}} = ?', 'am', ['ans', 'im', 'ins'], '{{an + dem = am}} (Dativ).'),
  mc('{{an + das}} = ?', 'ans', ['am', 'im', 'ins'], '{{an + das = ans}} (Akkusativ).'),
  mc('أي اختصارات كنستعملو مع Akkusativ (Wohin?)؟', 'ins · ans', ['im · am', 'im · ins', 'am · ans'], 'Akkusativ: {{ins}} · {{ans}} · Dativ: {{im}} · {{am}}.'),
  mc('أي اختصارات كنستعملو مع Dativ (Wo?)؟', 'im · am', ['ins · ans', 'im · ins', 'am · ans'], 'Dativ: {{im}} · {{am}} · Akkusativ: {{ins}} · {{ans}}.'),
  mc('Akkusativ · Maskulin: شنو هو الـ Artikel؟', 'den', ['dem', 'der', 'die'], 'Akkusativ: {{den}} · {{die}} · {{das}} · {{die}}.'),
  mc('Dativ · Maskulin: شنو هو الـ Artikel؟', 'dem', ['den', 'der', 'das'], 'Dativ: {{dem}} · {{der}} · {{dem}} · {{den + n}}.'),
  mc('Dativ · Feminin: شنو هو الـ Artikel؟', 'der', ['die', 'dem', 'den'], 'Dativ Feminin = {{der}}.'),
  mc('Dativ · Neutrum: شنو هو الـ Artikel؟', 'dem', ['das', 'der', 'den'], 'Dativ Neutrum = {{dem}}.'),
  mc('Dativ · Plural: شنو هو الـ Artikel؟', 'den + n', ['die', 'dem', 'der'], 'Dativ Plural = {{den}} + {{n}} فآخر الاسم.'),
  mc('Akkusativ · Feminin: شنو هو الـ Artikel؟', 'die', ['der', 'den', 'dem'], 'Akkusativ Feminin = {{die}}.'),
  mc('Nominativ · Maskulin: شنو هو الـ Artikel؟', 'der', ['den', 'dem', 'die'], 'Nominativ: {{der}} · {{die}} · {{das}} · {{die}}.'),
  mc('شنو كيعني {{Ausnahmen}}؟', 'استثناءات', ['قواعد', 'أخطاء', 'اختصارات'], '{{die Ausnahme}} = الاستثناء · {{die Ausnahmen}} = الاستثناءات.'),
  tf('{{Wohin?}} ← Akkusativ و {{Wo?}} ← Dativ.', true, 'حركة ← Akkusativ · موقع ← Dativ.'),
  tf('{{Wohin?}} ← Dativ و {{Wo?}} ← Akkusativ.', false, 'العكس: {{Wohin?}} ← Akkusativ · {{Wo?}} ← Dativ.'),
  tf('{{am}} = {{an + dem}}.', true, '{{am = an + dem}}.'),
  tf('{{ins}} = {{in + dem}}.', false, '{{ins = in + das}} · {{im = in + dem}}.'),
  fl('{{in}} + {{dem}} = ___', ['im'], '{{in + dem = im}}', 'i...'),
  fl('{{in}} + {{das}} = ___', ['ins'], '{{in + das = ins}}', 'i...'),
  fl('{{an}} + {{dem}} = ___', ['am'], '{{an + dem = am}}', 'a...'),
  fl('{{an}} + {{das}} = ___', ['ans'], '{{an + das = ans}}', 'a...')
]);

var NOTE0 =
  '<p><b>Lokale Präpositionen = Wechselpräpositionen</b>: {{in}} · {{auf}} · {{an}}. كيتبدلو الـ Kasus حسب السؤال:</p>' +
  '<table class="mini lk"><tr><td></td><td class="de">Frage</td><td class="de">Kasus</td><td class="de">Beispiel</td></tr>' +
  '<tr><td>حركة · Bewegung</td><td class="de"><b>Wohin?</b></td><td class="de"><mark>Akkusativ</mark></td><td class="de">Ich gehe in die Schule.</td></tr>' +
  '<tr><td>موقع · Situation</td><td class="de"><b>Wo?</b></td><td class="de"><mark>Dativ</mark></td><td class="de">Ich bin in der Schule.</td></tr></table>' +
  '<p><b>الاستعمالات</b> <span style="opacity:.8">(قاعدة تقريبية باش تقرب الصورة):</span></p>' +
  '<table class="mini lk"><tr><td class="de">Präposition</td><td class="de">Gebrauch</td><td dir="rtl">المعنى</td></tr>' +
  '<tr><td class="de"><b>in</b></td><td class="de">geschlossene Räume<br><span style="opacity:.85">(privat + Bedingung: Karte, Anmeldung)</span><br>Natur</td><td dir="rtl">– الأماكن المغلقة (خاصة، وكتحتاج شرط للدخول: تذكرة ولا تسجيل)<br>– الطبيعة</td></tr>' +
  '<tr><td class="de"><b>auf</b></td><td class="de">öffentliche Räume<br>offene Räume</td><td dir="rtl">– الأماكن العمومية<br>– الأماكن المفتوحة</td></tr>' +
  '<tr><td class="de"><b>an</b></td><td class="de">parallel</td><td dir="rtl">مواز / مقابل (<bdi dir="ltr">en face</bdi>)</td></tr></table>' +
  '<p><b>الاختصارات:</b></p>' +
  '<table class="mini lk"><tr><td class="de">an + das = <mark>ans</mark></td><td class="de">in + das = <mark>ins</mark></td><td class="de"><b>Akk.</b></td></tr>' +
  '<tr><td class="de">an + dem = <mark>am</mark></td><td class="de">in + dem = <mark>im</mark></td><td class="de"><b>Dat.</b></td></tr></table>' +
  '<p><b>Artikel:</b></p>' +
  '<table class="mini lk art" style="font-size:.6rem"><tr><td>Kasus</td><td class="de">Maskulin</td><td class="de">Feminin</td><td class="de">Neutrum</td><td class="de">Plural</td></tr>' +
  '<tr><td class="de">Nominativ</td><td class="de">der</td><td class="de">die</td><td class="de">das</td><td class="de">die</td></tr>' +
  '<tr><td class="de">Akkusativ</td><td class="de">den</td><td class="de">die</td><td class="de">das</td><td class="de">die</td></tr>' +
  '<tr><td class="de">Dativ</td><td class="de">dem</td><td class="de">der</td><td class="de">dem</td><td class="de">den + n<br>am Nomen</td></tr></table>' +
  '<p dir="rtl"><mark>الأفضل تحفظ الكلمة مع الـ\u200f{{Präposition}}\u200f ديالها</mark></p>' +
  '<p dir="ltr" style="text-align:center;font-weight:700">{{in}} / {{auf}} / {{an}}</p>' +
  '<p>حيت كاينين <b>Ausnahmen (استثناءات)</b> كيخرقو أي قاعدة. باش ما تخربقش يا عزيزي الطالب، حاول تحفظ الكلمة ديريكت مع الـ\u200f{{Präposition}}\u200f ديالها.</p>';

function tbl(prep, rows) {
  return '<p><b class="de" dir="ltr">' + prep.toUpperCase() + '</b></p><div dir="ltr" style="overflow-x:auto;max-width:100%"><table class="mini lk"><tr><td class="de">Nominativ · <span style="font-weight:400">المعنى</span></td><td class="de">Wohin? · Akk.</td><td class="de">Wo? · Dat.</td></tr>' +
    rows.map(function (r) { return '<tr><td class="de"><b>' + r[0] + '</b><br><span dir="rtl" style="font-family:inherit;opacity:.85">' + r[1] + '</span></td><td class="de">' + r[2] + '</td><td class="de">' + r[3] + '</td></tr>'; }).join('') + '</table></div>';
}
var NOTE = fm(NOTE0) + tbl('in', IN) + tbl('auf', AUF) + tbl('an', AN);

// ---- Weitere Lokale Präpositionen (photos from the user) ----
var PICS = [['uber', 'über', 'فوق'], ['unter', 'unter', 'تحت'], ['vor', 'vor', 'أمام'], ['hinter', 'hinter', 'وراء'], ['neben', 'neben', 'قُرب'], ['zwischen', 'zwischen', 'بين']];
function picCards() {
  return '<div class="lk2" dir="ltr">' + PICS.map(function (p) {
    var b = fs.readFileSync(path.join(__dirname, 'img-lok', p[0] + '.webp')).toString('base64');
    return '<div class="lkc"><div class="lkd">' + p[1] + '</div><div class="lka" dir="rtl">' + p[2] + '</div><img alt="' + p[1] + '" src="data:image/webp;base64,' + b + '"></div>';
  }).join('') + '</div>';
}
var __endSeed = L.getSeed();
AUF.slice(8).forEach(function (BK, k) {
  ROWS.push({ p: 'auf', n: BK[0], a: BK[1], akk: BK[2], dat: BK[3] });
  genRow(ROWS[ROWS.length - 1], k === 0 ? 1 : (k + 1) % 2);
});
L.setSeed(__endSeed);
NOTE += '<p dir="rtl"><bdi dir="ltr"><b>Weitere Lokale Präpositionen</b></bdi><br><span style="opacity:.8">(حروف جر مكانية أخرى)</span></p>' + picCards();

module.exports = [{ id: 'g-lokal', sec: 'Grammatik', title: 'Lokale Präpositionen: in, auf, an', ar: 'حروف الجر المكانية', n: NOTE, q: q }];
