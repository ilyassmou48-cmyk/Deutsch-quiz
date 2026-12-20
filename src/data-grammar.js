var fs = require('fs'), path = require('path');
var G = require('./gen.js');

// ---------- 1. Trennbare / untrennbare Verben (ported from the first quiz) ----------
function portTrennbar() {
  var src = fs.readFileSync(path.join(__dirname, '..', 'trennbare-verben-quiz.html'), 'utf8');
  var a = src.indexOf('/* ---------- questions ---------- */'), b = src.indexOf('function interleave');
  var code = src.slice(a, b) + '; return {cls:cls,fillP:fillP,fillV:fillV,mcq:mcq,ord:ord,tf:tf};';
  var d = (new Function(code))(), out = [];
  d.cls.forEach(function (x) {
    out.push({ t: 'mcq', q: 'الفعل {{' + x.v + '}} قابل للفصل ولا لا؟',
      o: x.sep ? ['Trennbar (كتتفصل)', 'Untrennbar (ما كتتفصلش)'] : ['Untrennbar (ما كتتفصلش)', 'Trennbar (كتتفصل)'], y: x.why });
  });
  d.fillP.forEach(function (x) { out.push({ t: 'fill', q: x.s, a: x.a, y: x.why, h: 'كمّل البريفيكس' }); });
  d.fillV.forEach(function (x) { out.push({ t: 'fill', q: x.s, a: x.a, y: x.why, h: '(' + x.inf + ')' }); });
  d.mcq.forEach(function (x) { out.push({ t: 'mcq', q: x.q, o: x.o, y: x.why }); });
  d.ord.forEach(function (x) { out.push({ t: 'ord', w: x.w, y: x.why }); });
  d.tf.forEach(function (x) { out.push({ t: 'tf', q: x.s, a: x.a, y: x.why }); });
  return out;
}

// ---------- 2. Artikel ----------
function art(a, noun, why) {
  var others = ['der', 'die', 'das'].filter(function (x) { return x !== a; });
  return { t: 'mcq', q: 'شنو هو الـ Artikel ديال {{' + noun + '}}؟', o: [a].concat(others), y: '{{' + a + ' ' + noun + '}}' + (why ? ' · ' + why : '') };
}
function ein(a, noun, why) {
  var o = a === 'ein' ? ['ein', 'eine', 'X (بلا Artikel)'] : ['eine', 'ein', 'X (بلا Artikel)'];
  return { t: 'mcq', q: 'كمّل: ___ {{' + noun + '}}', o: o, y: '{{' + a + ' ' + noun + '}} · ' + why };
}
function plural(sg, correct, wrong, why) {
  return { t: 'mcq', q: 'شنو هو الجمع (Plural) ديال {{' + sg + '}}؟', o: [correct].concat(wrong), y: why };
}
var artikel = [
  art('der', 'Montag', 'الأيام كلها **der**'),
  art('der', 'Abend', 'أوقات النهار **der**'),
  art('der', 'Januar', 'الشهور كلها **der**'),
  art('der', 'Winter', 'الفصول كلها **der**'),
  art('der', 'Beruf', 'المهنة مذكر'),
  art('der', 'Herr', 'الرجل (männlich) = **der**'),
  art('die', 'Frau', 'المرأة (weiblich) = **die**'),
  art('die', 'Wohnung', 'النهاية **-ung** ← **die**'),
  art('die', 'Freiheit', 'النهاية **-heit** ← **die**'),
  art('die', 'Möglichkeit', 'النهاية **-keit** ← **die**'),
  art('die', 'Mannschaft', 'النهاية **-schaft** ← **die**'),
  art('die', 'Universität', 'النهاية **-ität** ← **die**'),
  art('die', 'Bibliothek', 'النهاية **-thek** ← **die**'),
  art('die', 'Bücherei', 'النهاية **-ei** ← **die**'),
  art('die', 'Erlaubnis', 'النهاية **-nis** غالبا **das**، و**die Erlaubnis** هي الاستثناء'),
  art('das', 'Ergebnis', 'النهاية **-nis** غالبا **das**'),
  art('der', 'Rassismus', 'النهاية **-ismus** ← **der**'),
  art('der', 'Bahnhof', 'النهاية **-hof** ← **der**'),
  art('der', 'Unfall', 'النهاية **-fall** ← **der**'),
  art('der', 'Honig', 'النهاية **-ig** ← **der**'),
  art('das', 'Mädchen', '{{Mädchen}} و {{Fräulein}} كيجيو **das**'),
  art('das', 'Baby', 'الصغار والأزواج كيجيو **das**: {{Baby, Kind, Paar}}'),
  art('das', 'Bett', '**das** Bett'),
  art('das', 'Auto', '**das** Auto'),
  art('das', 'Praktikum', '**das** Praktikum'),
  art('das', 'Resultat', '**das** Resultat'),
  art('das', 'Gerät', '**das** Gerät (جمعو {{die Geräte}})'),
  art('das', 'Rauchen', 'الفعل ملي يولي اسم كياخد **das**: {{rauchen → das Rauchen}}'),
  art('die', 'Mikrowelle', '{{die Mikrowelle}} مؤنث'),
  ein('eine', 'Lampe', '{{Lampe}} مؤنث ← **eine**'),
  ein('ein', 'Auto', '{{Auto}} محايد ← **ein**'),
  ein('eine', 'Wohnung', '{{-ung}} مؤنث ← **eine**'),
  ein('ein', 'Bahnhof', '{{-hof}} مذكر ← **ein**'),
  ein('eine', 'Universität', '{{-ität}} مؤنث ← **eine**'),
  plural('Kind', 'Kinder', ['Kinds', 'Kinden', 'Kinde'], '{{das Kind → die Kinder}}'),
  plural('Auto', 'Autos', ['Auten', 'Autoer', 'Autoen'], '{{das Auto → die Autos}}'),
  plural('Lampe', 'Lampen', ['Lampes', 'Lampeer', 'Lampe'], '{{die Lampe → die Lampen}}'),
  plural('Vater', 'Väter', ['Vaters', 'Vatern', 'Vatter'], '{{der Vater → die Väter}} (a ← ä)'),
  plural('Tochter', 'Töchter', ['Tochters', 'Tochtern', 'Tochteren'], '{{die Tochter → die Töchter}} (o ← ö)'),
  plural('Schwester', 'Schwestern', ['Schwesters', 'Schwestere', 'Schwesteren'], '{{die Schwester → die Schwestern}}'),
  plural('Kugelschreiber', 'Kugelschreiber', ['Kugelschreibers', 'Kugelschreibern', 'Kugelschreiberen'], '{{der Kugelschreiber → die Kugelschreiber}} ما كيتبدلش'),
  { t: 'match', p: [['der Vater', 'die Väter'], ['die Mutter', 'die Mütter'], ['der Bruder', 'die Brüder'], ['die Tochter', 'die Töchter'], ['die Schwester', 'die Schwestern']], y: 'ربط المفرد بالجمع (أفراد العائلة).' },
  { t: 'tf', q: 'كل أيام الأسبوع (Montag, Dienstag...) كياخدو **der**.', a: true, y: 'الأيام والشهور والفصول وأوقات النهار: كلها **der**.' },
  { t: 'tf', q: 'الشهور (Januar, Februar...) كياخدو **die**.', a: false, y: 'الشهور كياخدو **der**: {{der Januar}}.' },
  { t: 'tf', q: 'الكلمات اللي كتسالي بـ **-ung** كتجي غالبا **die**.', a: true, y: '{{die Wohnung}}، {{die Zeitung}}.' },
  { t: 'tf', q: 'فالجمع (Plural) الـ Artikel دايما **die**.', a: true, y: '{{die Kinder, die Autos, die Lampen}}.' },
  { t: 'tf', q: 'مع الجمع غير المحدد كنقولو {{eine}}: {{eine Autos}}.', a: false, y: 'الجمع غير المحدد بلا Artikel (X): {{Autos}}.' },
  { t: 'fill', q: 'Ich habe drei ___.', a: ['Kinder'], y: 'جمع {{das Kind}} = {{die Kinder}}.', h: '(das Kind)' },
  { t: 'fill', q: 'Wir haben zwei ___.', a: ['Autos'], y: 'جمع {{das Auto}} = {{die Autos}}.', h: '(das Auto)' }
];

// ---------- 3. Verben im Präsens ----------
function cj(q, a, y, h) { return { t: 'fill', q: q, a: [a], y: y, h: '(' + h + ')' }; }
var praesens = [
  cj('Ich ___ Moumen Ilyass.', 'heiße', '{{ich heiße}}: مع **ich** النهاية **-e**', 'heißen'),
  cj('Wie ___ Sie?', 'heißen', 'مع **Sie** الفعل كيبقى بحال الـ infinitiv: {{Sie heißen}}', 'heißen'),
  cj('Wie ___ du?', 'heißt', 'مع **du** كنزيدو **-t** (هنا الفعل فيه ß): {{du heißt}}', 'heißen'),
  cj('Ich ___ aus Marokko.', 'komme', '{{ich komme}}', 'kommen'),
  cj('Woher ___ du?', 'kommst', '{{du kommst}}: النهاية **-st**', 'kommen'),
  cj('Woher ___ Sie?', 'kommen', '{{Sie kommen}}', 'kommen'),
  cj('Ich ___ in Oujda.', 'wohne', '{{ich wohne}}', 'wohnen'),
  cj('Wo ___ du?', 'wohnst', '{{du wohnst}}', 'wohnen'),
  cj('Wo ___ Sie?', 'wohnen', '{{Sie wohnen}}', 'wohnen'),
  cj('Ich ___ Deutsch.', 'lerne', '{{ich lerne}}', 'lernen'),
  cj('Warum ___ Sie Deutsch?', 'lernen', '{{Sie lernen}}', 'lernen'),
  cj('Er ___ Deutsch.', 'lernt', 'مع **er/sie/es** النهاية **-t**: {{er lernt}}', 'lernen'),
  cj('Ich ___ 21 Jahre alt.', 'bin', '{{sein}} كيتبدل بزاف: {{ich bin}}', 'sein'),
  cj('Wie alt ___ du?', 'bist', '{{du bist}}', 'sein'),
  cj('Wie alt ___ Sie?', 'sind', '{{Sie sind}}', 'sein'),
  cj('Ich ___ Arabisch und Englisch.', 'spreche', '{{ich spreche}}', 'sprechen'),
  cj('Du ___ gut Deutsch.', 'sprichst', '{{sprechen}} كيبدل e ← i مع **du**: {{du sprichst}}', 'sprechen'),
  cj('Ich ___ nicht.', 'arbeite', '{{ich arbeite}}', 'arbeiten'),
  cj('Du ___ viel.', 'arbeitest', 'الفعل لي كيسالي بـ **t** كيزيد **e** قبل **-st**: {{du arbeitest}}', 'arbeiten'),
  cj('Er ___ im Hotel.', 'arbeitet', 'نفس الشي مع **er**: {{er arbeitet}}', 'arbeiten'),
  cj('Ich ___ Deutsch.', 'unterrichte', '{{ich unterrichte}}: {{unterrichten}} ما كيتفصلش', 'unterrichten'),
  cj('Was ___ Sie?', 'machen', '{{Was machen Sie?}} = شنو كتدير؟', 'machen'),
  { t: 'mcq', q: 'شنو هي النهاية ديال **ich** فالـ Präsens؟', o: ['-e', '-st', '-t', '-en'], y: '{{ich komme, ich wohne, ich lerne}}: النهاية **-e**' },
  { t: 'mcq', q: 'شنو هي النهاية ديال **du** فالـ Präsens؟', o: ['-st', '-e', '-t', '-en'], y: '{{du kommst, du wohnst}}: النهاية **-st**' },
  { t: 'mcq', q: 'شنو هي النهاية ديال **Sie** (الاحترام) فالـ Präsens؟', o: ['-en', '-e', '-st', '-t'], y: '{{Sie wohnen, Sie kommen}}: النهاية **-en**' },
  { t: 'mcq', q: 'شنو هو الشكل الصحيح ديال {{sein}} مع **du**؟', o: ['bist', 'bin', 'sind', 'ist'], y: '{{ich bin · du bist · Sie sind}}' },
  { t: 'mcq', q: 'شنو هي الجملة الصحيحة؟', o: ['Woher kommst du?', 'Woher kommt du?', 'Woher komme du?', 'Woher kommen du?'], y: 'مع **du**: {{kommst}}' },
  { t: 'mcq', q: 'شنو هي الجملة الصحيحة؟', o: ['Wie heißen Sie?', 'Wie heißt Sie?', 'Wie heiße Sie?', 'Wie heißt du Sie?'], y: 'مع **Sie**: {{heißen}}' },
  { t: 'tf', q: 'مع **Sie** (الاحترام) الفعل كيتصرف بحال **wir**: {{Sie wohnen}}.', a: true, y: '{{wir wohnen · Sie wohnen · sie wohnen}}' },
  { t: 'ord', w: ['Ich', 'komme', 'aus', 'Marokko.'], y: 'الفعل ثاني فالجملة.' },
  { t: 'ord', w: ['Wo', 'wohnen', 'Sie?'], y: 'كلمة السؤال أولا ثم الفعل.' },
  { t: 'ord', w: ['Woher', 'kommst', 'du?'], y: '{{Woher}} + الفعل + الفاعل.' },
  { t: 'ord', w: ['Ich', 'wohne', 'in', 'Oujda.'], y: 'الفعل ثاني فالجملة.' },
  { t: 'ord', w: ['Ich', 'lerne', 'Deutsch.'], y: 'الفعل ثاني فالجملة.' }
];

module.exports = [
  { id: 'g-trennbar', sec: 'Grammatik', title: 'Trennbare und untrennbare Verben', ar: 'الأفعال القابلة وغير القابلة للفصل',
    n: '<p><b>Trennbar:</b> البريفيكس كيمشي للآخر ديال الجملة: <span class="de">auf-, an-, ein-, aus-, um-, vor-, fern-, mit-, ab-</span><br><span class="de">Ich stehe früh <mark>auf</mark>.</span></p><p><b>Untrennbar:</b> البريفيكس كيبقى ملصوق: <span class="de">be-, ge-, er-, ver-, zer-, ent-, emp-</span><br><span class="de">Er <mark>bedient</mark> die Gäste.</span></p><p>انتبه: <span class="de">unterschreiben</span> و <span class="de">übernachten</span> ما كيتفصلوش.</p>',
    q: portTrennbar() },
  { id: 'g-artikel', sec: 'Grammatik', title: 'Artikel: der, die, das', ar: 'أدوات التعريف والتنكير',
    n: '<p><b>der</b> (مذكر): الرجال، الأيام، أوقات النهار، الشهور، الفصول، المهن. <span class="de">-ismus, -hof, -fall, -ig</span></p><p><b>die</b> (مؤنث): النساء. <span class="de">-schaft, -ität, -ung, -thek, -heit, -keit, -ei, -nis</span></p><p><b>das</b> (محايد): <span class="de">Baby, Kind, Paar, Mädchen, Fräulein, Bett, Auto, Regal, Resultat, Gerät</span>، والفعل لي ولا اسم: <span class="de">das Rauchen</span>.</p><p><b>Plural:</b> دايما <span class="de">die</span>، وغير المحدد بلا Artikel (X).</p><p>غير المحدد: <span class="de">ein</span> (مذكر/محايد) · <span class="de">eine</span> (مؤنث).</p>',
    q: artikel },
  { id: 'g-praesens', sec: 'Grammatik', title: 'Verben im Präsens', ar: 'تصريف الأفعال في المضارع',
    n: '<table class="mini"><tr><td>ich</td><td>-e</td><td class="de">wohne</td></tr><tr><td>du</td><td>-st</td><td class="de">wohnst</td></tr><tr><td>er/sie/es</td><td>-t</td><td class="de">wohnt</td></tr><tr><td>wir / sie / Sie</td><td>-en</td><td class="de">wohnen</td></tr></table><p><span class="de">sein: ich bin · du bist · Sie sind</span></p><p><span class="de">sprechen → du sprichst</span> (e ← i). <span class="de">arbeiten → du arbeitest</span> (كنزيدو e).</p>',
    q: praesens }
];
