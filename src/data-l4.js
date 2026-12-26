var G = require('./gen.js');
var ESS = require('./data-essen.js');
function mc(q, c, w, y) { return { t: 'mcq', q: q, o: [c].concat(w), y: y }; }
function fl(q, a, y, h) { var o = { t: 'fill', q: q, a: Array.isArray(a) ? a : [a], y: y }; if (h) o.h = h; return o; }
function tf(q, a, y) { return { t: 'tf', q: q, a: a, y: y }; }
function od(w, y) { return { t: 'ord', w: w, y: y }; }
function mt(p, y) { return { t: 'match', p: p, y: y || 'ربط الكلمات بمعانيها.' }; }
var L = 'Lektionen';
function cat(word, c, all) {
  var bad = all.filter(function (x) { return x !== c; });
  return mc('تحت أي قسم كيدخل {{' + word + '}}؟', c, bad, '{{' + word + '}} ← {{' + c + '}}');
}

// ---- Essen und Trinken 1: Obst & Gemüse ----
var obstGemuese = G.vocab([
  'der Apfel|التفاحة', 'die Banane|الموزة', 'die Orange|البرتقالة', 'die Birne|الإجاص', 'die Erdbeere|الفريز', 'die Trauben|العنب', 'die Melone|البتيخ', 'die Wassermelone|الدلاع',
  'die Zitrone|الليمونة', 'der Pfirsich|الخوخ', 'die Aprikose|المشمش', 'die Ananas|الأناناس', 'die Mango|المانجا', 'die Kiwi|الكيوي', 'die Dattel|التمرة', 'der Granatapfel|الرمان', 'die Avocado|الأفوكا', 'die Pflaume|البرقوق',
  'die Kartoffeln|البطاطس', 'die Zwiebel|البصلة', 'die Tomate|الطماطم', 'die Karotte|الخيزو', 'die Paprika|الفلفل', 'der Kohl|الكرومب', 'der Blumenkohl|القرنبيط (شفلور)', 'der Kürbis|القرعة (اليقطين)', 'die Gurke|الخيار', 'die Erbse|الجلبانة', 'die Bohne|اللوبيا'
], { dar: 6, rev: 6, art: 8, match: 5 }).concat([
  cat('der Apfel', 'Obst', ['Obst', 'Gemüse', 'Fleisch', 'Getränke']),
  cat('die Zitrone', 'Obst', ['Obst', 'Gemüse', 'Fleisch', 'Getränke']),
  cat('die Karotte', 'Gemüse', ['Obst', 'Gemüse', 'Fleisch', 'Getränke']),
  cat('die Gurke', 'Gemüse', ['Obst', 'Gemüse', 'Fleisch', 'Getränke']),
  cat('die Kartoffeln', 'Gemüse', ['Obst', 'Gemüse', 'Fleisch', 'Getränke'])
]);


var obstPics = G.pics([
  '🍎|der Apfel|التفاحة', '🍌|die Banane|الموزة', '🍊|die Orange|البرتقالة', '🍐|die Birne|الإجاص', '🍓|die Erdbeere|الفريز', '🍇|die Trauben|العنب', '🍈|die Melone|البتيخ', '🍉|die Wassermelone|الدلاع',
  '🍋|die Zitrone|الليمونة', '🍑|der Pfirsich|الخوخ', '🍍|die Ananas|الأناناس', '🥭|die Mango|المانجا', '🥝|die Kiwi|الكيوي', '🥑|die Avocado|الأفوكا'
], { mcq: 12, fill: 6, art: 6 });
var gemPics = G.pics([
  '🥔|die Kartoffeln|البطاطس', '🧅|die Zwiebel|البصلة', '🍅|die Tomate|الطماطم', '🥕|die Karotte|الخيزو', '🫑|die Paprika|الفلفل', '🥒|die Gurke|الخيار'
], { mcq: 6, fill: 4, art: 4 });
var pcat = ['Obst', 'Gemüse'];
var catPics = [['🍎', 'der Apfel', 'Obst'], ['🍌', 'die Banane', 'Obst'], ['🍓', 'die Erdbeere', 'Obst'], ['🍇', 'die Trauben', 'Obst'], ['🥕', 'die Karotte', 'Gemüse'], ['🥒', 'die Gurke', 'Gemüse'], ['🍅', 'die Tomate', 'Gemüse'], ['🧅', 'die Zwiebel', 'Gemüse']].map(function (x) {
  var q = mc('هاد الحاجة Obst ولا Gemüse؟', x[2], pcat.filter(function (c) { return c !== x[2]; }), x[0] + ' {{' + x[1] + '}} ← {{' + x[2] + '}}'); q.img = x[0]; return q;
});

// ---- Essen und Trinken 2: Fleisch, Lebensmittel, Getränke ----
var fleischEtc = G.vocab([
  'das Lammfleisch|لحم الخروف', 'das Rindfleisch|لحم البقر', 'das Hackfleisch|الكفتة', 'das Hühnerfleisch|لحم الدجاج', 'das Hähnchen|الدجاجة', 'das Schweinefleisch|لحم الخنزير', 'das Kaninchenfleisch|لحم الأرنب', 'die Wurst|الصوصيس / الكاشير', 'der Hase|الأرنب', 'die Pute|الديك الرومي',
  'die Milch|الحليب', 'der Käse|الجبن', 'die Butter|الزبدة', 'das Brot|الخبز', 'das Brötchen|الخبزة الصغيرة', 'der Kuchen|الكيك', 'der Reis|الروز', 'das Öl|الزيت', 'das Ei|البيضة', 'die Marmelade|الكونفيتور', 'der Honig|العسل', 'die Linsen|العدس',
  'das Wasser|الماء', 'die Limonade|ماء بنكهة الليمون', 'das Sprudelwasser|الماء الغازي', 'der Saft|العصير', 'der Orangensaft|عصير البرتقال', 'der Apfelsaft|عصير التفاح', 'die Cola|الكولا', 'der Kaffee|القهوة', 'der Tee|الشاي', 'der Wein|النبيذ', 'das Bier|البيرة'
], { dar: 6, rev: 6, art: 8, match: 6 }).concat([
  cat('das Rindfleisch', 'Fleisch', ['Fleisch', 'Lebensmittel', 'Getränke', 'Obst']),
  cat('die Wurst', 'Fleisch', ['Fleisch', 'Lebensmittel', 'Getränke', 'Obst']),
  cat('der Käse', 'Lebensmittel', ['Fleisch', 'Lebensmittel', 'Getränke', 'Obst']),
  cat('das Brot', 'Lebensmittel', ['Fleisch', 'Lebensmittel', 'Getränke', 'Obst']),
  cat('der Tee', 'Getränke', ['Fleisch', 'Lebensmittel', 'Getränke', 'Obst']),
  cat('das Bier', 'Getränke', ['Fleisch', 'Lebensmittel', 'Getränke', 'Obst'])
]);

// ---- Die Mahlzeiten ----
var mahl = G.vocab(['das Frühstück|الفطور', 'das Mittagessen|الغداء', 'die Kaffeezeit|وقت القهوة (4 مساء)', 'das Abendessen|العشاء', 'das Abendbrot|العشاء الخفيف'], { dar: 3, rev: 3, art: 4, match: 1 }).concat([
  mc('كمّل: ___ Frühstück', 'zum', ['zur', 'am', 'im'], '{{zum Frühstück}}: **zum** مع der/das'),
  mc('كمّل: ___ Mittagessen', 'zum', ['zur', 'am', 'im'], '{{zum Mittagessen}}'),
  mc('كمّل: ___ Kaffeezeit', 'zur', ['zum', 'am', 'im'], '{{zur Kaffeezeit}}: **zur** مع die'),
  mc('كمّل: ___ Abendessen', 'zum', ['zur', 'am', 'im'], '{{zum Abendessen}}'),
  mc('شنو معنى {{Was nehmen Sie zum Frühstück?}}', 'شنو كتاخد فالفطور؟', ['فين كتفطر؟', 'شحال كتفطر؟', 'منين كتفطر؟'], '{{Was nehmen Sie?}} = شنو كتاخد؟'),
  fl('Zum Frühstück ___ ich Brot und Tee.', 'nehme', '{{ich nehme}}', 'nehmen'),
  fl('Wir trinken ___ Kaffeezeit Kaffee.', 'zur', '{{die Kaffeezeit}} ← {{zur}}', 'zum / zur'),
  od(['Zum', 'Frühstück', 'nehme', 'ich', 'Brot', 'und', 'Tee.'], 'الفعل {{nehme}} ثاني حتى مللي كنبداو بـ {{Zum Frühstück}}.'),
  tf('{{die Kaffeezeit}} = الوقت ديال القهوة (حوالي 4 مساء).', true, '{{Pause Café, 4 Uhr}}')
]);

// ---- Der Geschmack ----
var geschmack = G.vocab(['süß|حلو', 'salzig|مالح', 'bitter|مر', 'sauer|حامض', 'scharf|حار', 'trocken|ناشف', 'warm|سخون', 'kalt|بارد', 'hart|قاسح'], { dar: 5, rev: 4, match: 2 }).concat([
  mc('شنو معنى {{Wie schmeckt ...?}}', 'كيفاش مذاقو ...؟', ['فين ...؟', 'شحال ...؟', 'شكون ...؟'], '{{der Geschmack}} = الذوق'),
  mc('شنو معنى {{zu}} فـ {{zu süß}}؟', 'بزاف (أكثر من اللازم)', ['شوية', 'ماشي', 'عند'], '{{zu + صفة}} = بزاف: {{zu süß, zu salzig, zu kalt}}'),
  fl('Die Suppe ist zu ___. (فيها بزاف د الملح)', 'salzig', '{{salzig}} = مالح', 'مالح'),
  fl('Der Tee ist zu ___. (بارد بزاف)', 'kalt', '{{kalt}} = بارد', 'بارد'),
  fl('Der Kaffee ist zu ___. (حلو بزاف)', 'süß', '{{süß}} = حلو', 'حلو'),
  tf('{{Das Essen ist zu kalt}} = الماكلة بردانة بزاف.', true, '{{zu kalt}} = بارد بزاف.'),
  tf('{{sauer}} = حلو.', false, '{{sauer}} = حامض، و {{süß}} = حلو.')
]);

// ---- Gewichte und Maßeinheiten ----
var cont = [['die Flasche', 'قرعة', 'Wasser'], ['die Kiste', 'صندوق', 'Wasser'], ['die Packung', 'باكية', 'Kaffee'], ['die Dose', 'علبة', 'Cola'], ['das Stück', 'قطعة', 'Kuchen'], ['der Becher', 'كوب', 'Tee'], ['das Glas', 'قرعة ديال الزاج', 'Honig']];
var gewichte = G.vocab(['die Flasche|القرعة', 'die Kiste|الصندوق', 'die Packung|الباكية', 'die Dose|العلبة (canette)', 'das Stück|القطعة', 'der Becher|الكوب', 'das Glas|قرعة زاج'], { dar: 4, rev: 3, art: 3, match: 1 });
cont.forEach(function (c) {
  var art1 = c[0].split(' ')[0], noun = c[0].split(' ')[1];
  var ein = art1 == 'die' ? 'eine' : 'ein', wrongEin = art1 == 'die' ? 'ein' : 'eine';
  var good = ein + ' ' + noun + ' ' + c[2];
  var others = cont.filter(function (x) { return x[0] !== c[0]; });
  var w2 = G.shuffle(others).slice(0, 2).map(function (x) { var a = x[0].split(' ')[0], n = x[0].split(' ')[1]; return (a == 'die' ? 'eine' : 'ein') + ' ' + n + ' ' + c[2]; });
  gewichte.push(mc('كيفاش كنقولو "' + c[1] + ' ' + (c[2] == 'Wasser' ? 'ديال الما' : c[2] == 'Kaffee' ? 'ديال القهوة' : c[2] == 'Cola' ? 'ديال الكولا' : c[2] == 'Kuchen' ? 'ديال الكيك' : c[2] == 'Tee' ? 'ديال الشاي' : 'ديال العسل') + '"؟', good, [wrongEin + ' ' + noun + ' ' + c[2]].concat(w2), '{{' + good + '}}'));
});
gewichte = gewichte.concat([
  mc('شحال هو {{ein Pfund}}؟', '500 g', ['1 kg', '250 g', '100 g'], '{{500 g = ein Pfund}} (نص كيلو)'),
  mc('شحال هو {{ein Kilo}}؟', '1000 g', ['500 g', '100 g', '10 g'], '{{1 kg = 1000 g}}'),
  fl('Ich kaufe 500 g Karotten, also ein ___ Karotten.', 'Pfund', '{{500 g = ein Pfund}}', 'نص كيلو'),
  fl('Ich kaufe 1 l Öl, also ein ___ Öl.', 'Liter', '{{1 l = ein Liter}}', 'ليتر'),
  tf('{{1 kg Tomaten}} = كيلو د الطماطم.', true, '{{ein Kilo Tomaten}}'),
  tf('{{eine Dose Cola}} = قرعة كولا.', false, '{{die Dose}} = العلبة (canette).')
]);

// ---- Die Zeit (generated) ----
var zeit = [];
function clockQ(h, m) {
  var f = G.timeForms(h, m), cands = [], bad = [];
  [G.timeForms(h % 12 + 1, m), G.timeForms((h + 10) % 12 + 1, m), G.timeForms(h, (60 - m) % 60), G.timeForms(h % 12 + 1, (60 - m) % 60), G.timeForms(h, (m + 5) % 60), G.timeForms(h, (m + 55) % 60)].forEach(function (x) { cands.push(x.col); });
  G.uniq(cands).forEach(function (c) { if (f.valid.indexOf(c) < 0 && bad.length < 3) bad.push(c); });
  var q = mc('Wie spät ist es?', 'es ist ' + f.col, bad.map(function (x) { return 'es ist ' + x; }), '{{' + G.two(h) + ':' + G.two(m) + ' = es ist ' + f.col + '}}');
  q.clock = G.two(h) + ':' + G.two(m);
  return q;
}
[[3, 0], [7, 5], [9, 10], [2, 15], [11, 30], [5, 45], [8, 50], [6, 55], [1, 25], [4, 35], [10, 20], [12, 40]].forEach(function (t) { zeit.push(clockQ(t[0], t[1])); });
function digitsQ(h, m) {
  var f = G.timeForms(h, m), good = G.two(h) + ':' + G.two(m), bad = [];
  [[h % 12 + 1, m], [(h + 10) % 12 + 1, m], [h, (60 - m) % 60], [h % 12 + 1, (60 - m) % 60], [h, (m + 30) % 60]].forEach(function (x) {
    var s = G.two(x[0]) + ':' + G.two(x[1]);
    if (s !== good && bad.indexOf(s) < 0 && bad.length < 3) bad.push(s);
  });
  return mc('Es ist {{' + f.col + '}}. شحال هي الساعة؟', good, bad, '{{es ist ' + f.col + ' = ' + good + '}}');
}
[[10, 30], [1, 45], [4, 15], [7, 40], [12, 35], [9, 25]].forEach(function (t) { zeit.push(digitsQ(t[0], t[1])); });
[[22, 48], [17, 5], [20, 30], [14, 55]].forEach(function (t) {
  var f = G.timeForms(t[0], t[1]), good = 'es ist ' + f.off;
  var bad = [G.timeForms(t[0] - 12, t[1]).off, f.off.replace(/^(\S+) Uhr (\S+)$/, '$2 Uhr $1'), G.timeForms(t[0], (t[1] + 10) % 60).off].map(function (x) { return 'es ist ' + x; });
  zeit.push(mc('كيفاش كنقولو {{' + G.two(t[0]) + ':' + G.two(t[1]) + '}} فالطريقة الرسمية (Offiziell)؟', good, bad, '{{' + G.two(t[0]) + ':' + G.two(t[1]) + ' = ' + good + '}} · الساعة كاملة ثم الدقايق'));
});
[[10, 30], [1, 15], [8, 45], [5, 5]].forEach(function (t) {
  var f = G.timeForms(t[0], t[1]);
  zeit.push(fl('Schreib die Zeit ' + G.two(t[0]) + ':' + G.two(t[1]) + ' (umgangssprachlich): es ist ___', f.valid, '{{es ist ' + f.col + '}}', 'بالحروف'));
});
zeit = zeit.concat([
  mc('شنو هي الساعة فـ {{halb elf}}؟', '10:30', ['11:30', '10:15', '11:00'], '{{halb elf}} = نص ساعة **قبل** 11 = 10:30'),
  mc('شنو هي الساعة فـ {{viertel vor zwei}}؟', '1:45', ['2:15', '1:15', '2:45'], '{{viertel vor zwei}} = ربع قبل 2 = 1:45'),
  mc('شنو هي الساعة فـ {{zehn nach halb zwei}}؟', '1:40', ['1:10', '2:40', '1:20'], 'نص ساعة قبل 2 هي 1:30 ← {{zehn nach}} = 1:40'),
  mc('شنو هي الساعة فـ {{zehn vor halb zwei}}؟', '1:20', ['1:10', '1:40', '12:20'], '1:30 ناقص 10 دقايق = 1:20'),
  mc('شنو معنى {{Es ist Punkt eins}}؟', 'الساعة 1:00 فالضبط', ['الساعة 1:15', 'الساعة 12:00', 'الساعة 1:30'], '{{Punkt}} = فالضبط'),
  tf('{{Wie viel Uhr ist es?}} و {{Wie spät ist es?}} نفس المعنى.', true, 'الجوج = شحال فالساعة؟'),
  tf('{{halb zwei}} = 2:30.', false, '{{halb zwei}} = 1:30 (نص ساعة **قبل** 2).'),
  mt([['vor', 'قبل'], ['nach', 'بعد'], ['Viertel', 'ربع'], ['Punkt', 'فالضبط'], ['halb', 'نص ساعة قبل الساعة الجاية']], 'مصطلحات الساعة.')
]);

// ---- Tage und Tageszeiten ----
var tage = G.vocab(['der Montag|الاثنين', 'der Dienstag|الثلاثاء', 'der Mittwoch|الأربعاء', 'der Donnerstag|الخميس', 'der Freitag|الجمعة', 'der Samstag|السبت', 'der Sonntag|الأحد', 'das Wochenende|نهاية الأسبوع'], { dar: 4, rev: 3, match: 2 })
  .concat(G.vocab(['der Morgen|الصباح', 'der Vormittag|قبل الزوال', 'der Mittag|الزوال (12-13)', 'der Nachmittag|العشية (13-18)', 'der Abend|المساء (من 18)', 'die Nacht|الليل'], { dar: 3, rev: 2, art: 3 }))
  .concat([
    mc('كمّل: Ich lerne Deutsch ___ Montag.', 'am', ['im', 'um', 'in'], '{{am Montag}} · الأيام مع **am**'),
    mc('كمّل: Wir sehen uns ___ Wochenende.', 'am', ['im', 'um', 'in'], '{{am Wochenende}}'),
    mc('كمّل: Er arbeitet ___ Abend.', 'am', ['im', 'um', 'in'], '{{am Morgen / am Mittag / am Abend}} · أوقات النهار مع **am**'),
    mc('كمّل: Ich schlafe ___ der Nacht.', 'in', ['am', 'im', 'um'], 'استثناء: {{in der Nacht}}'),
    mc('شنو هو {{montags}}؟', 'كل نهار الاثنين', ['نهار الاثنين فقط', 'كل شهر', 'غدا'], '{{montags}} = {{jeden Montag}}'),
    mc('شنو هو {{abends}}؟', 'كل مساء', ['هاد المساء فقط', 'كل صباح', 'كل ليلة'], '{{morgens, mittags, abends, nachts}} = كل صباح، كل زوال...'),
    mc('شنو هو الجمع (الصيغة المتكررة) ديال {{am Freitag}}؟', 'freitags', ['am Freitags', 'freitag', 'im Freitag'], '{{freitags}} = كل جمعة'),
    tf('{{Morgens}} = كل صباح.', true, '{{morgens}} = chaque matin.'),
    fl('Ich lerne ___ Deutsch. (كل نهار سبت)', 'samstags', '{{samstags}}', 'كل سبت')
  ]);

// ---- Monate und Jahreszeiten ----
var monate = G.vocab(['der Januar|يناير', 'der Februar|فبراير', 'der März|مارس', 'der April|أبريل', 'der Mai|ماي', 'der Juni|يونيو', 'der Juli|يوليوز', 'der August|غشت', 'der September|شتنبر', 'der Oktober|أكتوبر', 'der November|نونبر', 'der Dezember|دجنبر'], { dar: 3, rev: 3, art: 3, match: 2 })
  .concat(G.vocab(['der Frühling|الربيع', 'der Sommer|الصيف', 'der Herbst|الخريف', 'der Winter|الشتاء'], { dar: 2, rev: 2, art: 1 }));
var seasons = ['im Frühling', 'im Sommer', 'im Herbst', 'im Winter'];
[['März', 0], ['Mai', 0], ['Juli', 1], ['August', 1], ['Oktober', 2], ['November', 2], ['Januar', 3], ['Dezember', 3]].forEach(function (m) {
  monate.push(mc('فأي فصل كاين {{' + m[0] + '}}؟', seasons[m[1]], seasons.filter(function (x, i) { return i !== m[1]; }), '{{' + m[0] + '}} ← {{' + seasons[m[1]] + '}}'));
});
monate = monate.concat([
  mc('كمّل: Ich lerne Deutsch ___ Winter.', 'im', ['am', 'um', 'in der'], 'الفصول والشهور مع **im**: {{im Winter, im Mai}}'),
  mc('كمّل: Ich fahre ___ Juli nach Spanien.', 'im', ['am', 'um', 'zum'], '{{im Juli}}'),
  fl('Der Sommer: Juni, Juli, ___.', 'August', 'فصل الصيف: {{Juni, Juli, August}}', 'غشت'),
  fl('Der Winter: Dezember, Januar, ___.', 'Februar', 'فصل الشتاء: {{Dezember, Januar, Februar}}', 'فبراير'),
  tf('{{Der Herbst}}: September, Oktober, November.', true, 'فصل الخريف.')
]);

module.exports = [
  { id: 'l-obst', sec: L, title: 'Essen und Trinken: Obst und Gemüse', ar: 'الفواكه والخضر',
    n: '<p class="de">Obst: der Apfel, die Banane, die Orange, die Birne, die Erdbeere, die Trauben, die Melone, die Wassermelone, die Zitrone ...<br>Gemüse: die Kartoffeln, die Zwiebel, die Tomate, die Karotte, die Paprika, der Kohl, die Gurke ...</p>', q: ESS.obst.concat(ESS.gem, ESS.catQ) },
  { id: 'l-fleisch', sec: L, title: 'Essen und Trinken: Fleisch, Lebensmittel, Getränke', ar: 'اللحوم والمواد الغذائية والمشروبات',
    n: '<p class="de">Fleisch: das Rindfleisch, das Hähnchen, die Wurst ...<br>Lebensmittel: die Milch, der Käse, die Butter, das Brot, der Reis, das Öl, das Ei, der Honig ...<br>Getränke: das Wasser, der Saft, der Kaffee, der Tee, das Bier, der Wein ...</p>', q: fleischEtc.concat(ESS.fleisch, ESS.leb, ESS.get) },
  { id: 'l-mahlzeiten', sec: L, title: 'Die Mahlzeiten', ar: 'الوجبات',
    n: '<p class="de">das Frühstück · das Mittagessen · die Kaffeezeit · das Abendessen<br>Was nehmen Sie <mark>zum</mark> Frühstück? · <mark>zur</mark> Kaffeezeit (zum + der/das · zur + die)</p>', q: mahl },
  { id: 'l-geschmack', sec: L, title: 'Der Geschmack', ar: 'الذوق',
    n: '<p class="de">Wie schmeckt ...? — süß · salzig · bitter · sauer · scharf · trocken<br>zu + صفة = بزاف: zu warm · zu kalt · zu hart</p>', q: geschmack },
  { id: 'l-gewichte', sec: L, title: 'Gewichte und Maßeinheiten', ar: 'الأوزان والمقاييس',
    n: '<p class="de">1 kg Tomaten · 500 g = ein Pfund · 1 l Öl<br>eine Flasche Wasser · eine Kiste Wasser · eine Packung Kaffee · eine Dose Cola · ein Stück Kuchen · ein Becher Tee · ein Glas Honig</p>', q: gewichte },
  { id: 'l-zeit', sec: L, title: 'Die Zeit (Uhrzeit)', ar: 'الساعة',
    n: '<p class="de">Wie viel Uhr ist es? = Wie spät ist es?<br>01:00 ein Uhr / Punkt eins · 01:05 fünf nach eins · 01:15 Viertel nach eins<br>01:30 halb zwei · 01:45 Viertel vor zwei · 01:55 fünf vor zwei<br>01:25 fünf vor halb zwei · 01:35 fünf nach halb zwei</p>', q: zeit },
  { id: 'l-tage', sec: L, title: 'Die Wochentage und Tageszeiten', ar: 'أيام الأسبوع وأوقات النهار',
    n: '<p class="de">am Montag ... am Sonntag · am Wochenende · am Morgen / Vormittag / Mittag / Nachmittag / Abend · in der Nacht<br>montags · dienstags ... · morgens · abends · nachts (= كل ...)</p>', q: tage },
  { id: 'l-monate', sec: L, title: 'Die Monate und Jahreszeiten', ar: 'الشهور والفصول',
    n: '<p class="de">der Frühling: März, April, Mai · der Sommer: Juni, Juli, August<br>der Herbst: September, Oktober, November · der Winter: Dezember, Januar, Februar<br>im Frühling · im Mai (im + الفصل / الشهر)</p>', q: monate }
];
