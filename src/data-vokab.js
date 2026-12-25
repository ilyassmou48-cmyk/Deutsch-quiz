// Vokabular – built from the notebook photos (batch 1: 10 pages). Entries are 'de|ar'.
var seed = 777001;
function R() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
function mc(q, c, w, y) { return { t: 'mcq', q: q, o: [c].concat(w), y: y }; }
function fl(q, a, y, h) { var o = { t: 'fill', q: q, a: Array.isArray(a) ? a : [a], y: y }; if (h) o.h = h; return o; }
function tf(q, a, y) { return { t: 'tf', q: q, a: a, y: y }; }
function od(w, y) { return { t: 'ord', w: w, y: y }; }
function mt(p, y) { return { t: 'match', p: p, y: y || 'ربط الكلمات بمعانيها.' }; }
var V = 'Vokabular';
function parse(list) { return list.map(function (s) { var p = s.split('|'); return { d: p[0], a: p[1] }; }); }
function table(es) { return '<table class="mini">' + es.map(function (e) { return '<tr><td><b class="de">' + e.d + '</b></td><td dir="rtl">' + e.a + '</td></tr>'; }).join('') + '</table>'; }
function near(len, arr, k) { return shuf(arr).sort(function (x, y) { return Math.abs(x.length - len) - Math.abs(y.length - len); }).slice(0, 8).slice(0, k > 8 ? 8 : 8); }
function distract(pool, correct, k) {
  var c = shuf(pool.filter(function (x) { return x !== correct && x.indexOf(correct) < 0 && correct.indexOf(x) < 0; }));
  var u = []; c.forEach(function (x) { if (u.indexOf(x) < 0 && u.length < 12) u.push(x); });
  u = u.sort(function (x, y) { return Math.abs(x.length - correct.length) - Math.abs(y.length - correct.length); }).slice(0, 7);
  return shuf(u).slice(0, k);
}
function distractDe(pool, correct, k) {
  var cls = function (x) { var m = x.match(/^(der|die|das) /); return m ? 'N' : /\?|!/.test(x) ? 'S' : /^[a-zäöüß]/.test(x) ? 'L' : 'O'; };
  var same = pool.filter(function (x) { return x !== correct && cls(x) === cls(correct); });
  if (same.length >= 3) return shuf(same).slice(0, k);
  return distract(pool, correct, k);
}
// generic questions from a word list
function gen(es, o) {
  o = o || {}; var out = [], ars = es.map(function (e) { return e.a; }), des = es.map(function (e) { return e.d; });
  es.forEach(function (e, i) {
    out.push(mc('شنو معنى {{' + e.d + '}}؟', e.a, distract(ars, e.a, 3), '{{' + e.d + '}} = ' + e.a));
    var clash = ars.some(function (x, j) { return j !== i && (x.indexOf(e.a) >= 0 || e.a.indexOf(x) >= 0); });
    if (!clash) out.push(mc('كيفاش كنقولو «' + e.a + '» بالألمانية؟', e.d, distractDe(des, e.d, 3), '«' + e.a + '» = {{' + e.d + '}}'));
    if (i % 3 === 0) { var other = distract(ars, e.a, 1)[0], good = (i % 2 === 0); out.push(tf('{{' + e.d + '}} = ' + (good ? e.a : other) + '.', good, '{{' + e.d + '}} = ' + e.a + '.')); }
  });
  var short = es.filter(function (e) { return e.a.length <= 22 && e.d.length <= 24; }), sh = shuf(short), used = {};
  for (var k = 0; k + 5 <= sh.length && out.filter(function (q) { return q.t === 'match'; }).length < (o.match || 3); k += 5) {
    var grp = [], seenA = {};
    for (var j = k; j < sh.length && grp.length < 5; j++) { if (!seenA[sh[j].a]) { seenA[sh[j].a] = 1; grp.push(sh[j]); } }
    if (grp.length === 5) out.push(mt(grp.map(function (e) { return [e.d, e.a]; })));
  }
  return out;
}

// ============ topics ============
var ausdr = parse(['Wie bitte?|كيفاش؟ (شنو قلتي؟)', 'Hut ab!|برافو! (تُرفع لك القبعة)', 'Aufgeben ist keine Option|الاستسلام ليس خيارا', 'Wie geht es Ihnen?|كيف حالك؟ (باحترام)', 'Sehr gut, danke, und Ihnen?|جيد جدا شكرا، وحضرتك؟', 'Zum Glück|لحسن الحظ', 'Ach so!|هاكاك!', 'Von wegen!|زعما راه!', 'Na und?|إيوا؟ (ومن بعد؟)', 'Moment bitte!|لحظة من فضلك!', 'Gute Besserung!|بالشفاء العاجل!', 'Gerne|بكل سرور', 'Danke schön|شكرا جزيلا', 'Bitte schön|تفضل / عفوا', 'Nichts zu danken|لا شكر على واجب', 'Gleichfalls|وأنت بالمثل', 'Entschuldigung|عذرا', 'Entschuldigung für die Verspätung|أعتذر عن التأخير', 'Keine Ausreden!|لا أعذار!', 'Das ist nur ein Scherz|هذه فقط مزحة', 'Wie war Ihr Wochenende?|كيف داز الويكاند ديالكم؟', 'Wie immer halt|كيف دايما', 'Echt? / Wirklich?|بصح؟ (فعلا؟)', 'Nichts Neues|لا جديد', 'Danke, das reicht|شكرا هذا يكفي', 'Ich habe nichts|ماعندي والو', 'Halt!|Stop (قف)', 'Super|ممتاز', 'Sehr gut|جيد جدا', 'Gut|جيد', 'Na ja|مقبول', 'Es geht|مقبول (عادي)', 'Nicht so gut|ليس جيدا', 'Schlecht|سيء']);
var ausdrX = [
  mc('ما سمعتيش مزيان شنو قال ليك الأستاذ. شنو كتقول ليه؟', 'Wie bitte?', ['Gerne', 'Gleichfalls', 'Halt!'], '{{Wie bitte?}} = كيفاش؟ / شنو قلتي؟ — كتقولها ملي بغيتي يعاود ليك.'),
  mc('شي واحد قال ليك {{Danke schön}}. شنو كتجاوبو؟', 'Bitte schön', ['Wie bitte?', 'Gute Besserung', 'Na und?'], '{{Danke schön}} ← {{Bitte schön}} (تفضل / عفوا).'),
  mc('شي واحد قال ليك {{Wie geht es Ihnen?}}. شنو كتجاوبو (بأدب)؟', 'Sehr gut, danke, und Ihnen?', ['Wie bitte?', 'Halt!', 'Zum Glück'], '{{Wie geht es Ihnen?}} = كيف حالك؟ (باحترام) ← {{Sehr gut, danke, und Ihnen?}}'),
  mc('صاحبك مريض. شنو كتقول ليه؟', 'Gute Besserung!', ['Gleichfalls', 'Hut ab!', 'Keine Ausreden!'], '{{Gute Besserung!}} = بالشفاء العاجل.'),
  mc('شي واحد قال ليك {{Schönes Wochenende!}} (ويكاند مزيان). شنو كتجاوبو بجملة قصيرة؟', 'Gleichfalls', ['Nichts Neues', 'Na und?', 'Schlecht'], '{{Gleichfalls}} = وأنت بالمثل.'),
  mc('وصلتي بتأخر للقسم. شنو كتقول؟', 'Entschuldigung für die Verspätung', ['Danke, das reicht', 'Das ist nur ein Scherz', 'Nichts zu danken'], '{{Entschuldigung für die Verspätung}} = أعتذر عن التأخير.'),
  mc('شي واحد كيضحك وقال ليك بلي كان كيمزح. شنو قال؟', 'Das ist nur ein Scherz', ['Aufgeben ist keine Option', 'Keine Ausreden!', 'Moment bitte!'], '{{Das ist nur ein Scherz}} = هذه فقط مزحة.'),
  mc('شنو الجملة لي كتقول "ما بغيتش نسمع أعذار"؟', 'Keine Ausreden!', ['Nichts zu danken', 'Wie immer halt', 'Es geht'], '{{Ausrede}} = عذر، {{Keine Ausreden!}} = لا أعذار!'),
  mc('شنو الكلمة المختلفة (ماشي إيجابية)؟', 'Schlecht', ['Super', 'Sehr gut', 'Gut'], '{{Schlecht}} = سيء، والباقي مزيان.'),
  mc('رتب من الأحسن للأسوأ: شنو هي الأحسن؟', 'Super', ['Gut', 'Es geht', 'Nicht so gut'], 'الترتيب: {{Super}} > {{Sehr gut}} > {{Gut}} > {{Na ja / Es geht}} > {{Nicht so gut}} > {{Schlecht}}'),
  mc('شنو الأضعف: {{Es geht}} ولا {{Sehr gut}}؟', 'Es geht', ['Sehr gut', 'Super', 'Gut'], '{{Es geht}} = مقبول (عادي)، أضعف من {{Sehr gut}}.'),
  mc('شنو كتقول ملي كتبغي شي واحد يستنى شوية؟', 'Moment bitte!', ['Hut ab!', 'Zum Glück', 'Wie bitte?'], '{{Moment bitte!}} = لحظة من فضلك.'),
  mc('شنو كتقول ملي كتبغي تعبر على الإعجاب بشي واحد (برافو عليك)؟', 'Hut ab!', ['Na und?', 'Von wegen!', 'Halt!'], '{{Hut ab!}} = حرفيا: ارفع القبعة، يعني برافو!'),
  mc('شي واحد قال "هو غني". وانت ما كتصدقش وكتقول "زعما راه!". شنو كتقول؟', 'Von wegen!', ['Gerne', 'Gleichfalls', 'Ach so!'], '{{Von wegen!}} = زعما راه! (ما كنصدقش).'),
  tf('{{Wie immer halt}} معناها: كيف دايما.', true, '{{Wie immer halt}} = كيف دايما.'),
  tf('{{Nichts zu danken}} معناها: شكرا جزيلا.', false, '{{Nichts zu danken}} = لا شكر على واجب. أما {{Danke schön}} هي شكرا جزيلا.'),
  fl('A: Danke schön! — B: Bitte ___!', 'schön', '{{Bitte schön}} = تفضل / عفوا.', 'كلمة وحدة'),
  fl('A: Wie geht es Ihnen? — B: ___ gut, danke.', 'Sehr', '{{Sehr gut, danke}}', 'Sehr / Super'),
  fl('Ich habe keine Zeit. ___ Ausreden!', 'Keine', '{{Keine Ausreden!}}', 'Keine / Kein'),
  od(['Wie', 'geht', 'es', 'Ihnen?'], '{{Wie geht es Ihnen?}} = كيف حالك؟ (باحترام)'),
  od(['Entschuldigung', 'für', 'die', 'Verspätung.'], '{{Entschuldigung für die Verspätung}} = أعتذر عن التأخير.')
];
var verben = parse(['denken / meinen|يظن', 'glauben|يعتقد ويؤمن', 'rauchen|يدخن', 'beschreiben|يصف', 'brauchen|يحتاج', 'reisen|يسافر', 'verstehen|يفهم', 'durchhalten|يصمد', 'erklären|يوضح (يشرح)', 'aufgeben|يستسلم', 'vorlesen|يقرأ جهرا', 'zuhören|يستمع', 'buchstabieren|يتهجى', 'versprechen|يعد (وعد)', 'ändern|يغير (changer)', 'nehmen|ياخذ', 'geben|يعطي', 'dauern|يمتد (تدوم)', 'liefern|يوصل (livrer)', 'benutzen / verwenden|يستعمل (utiliser)', 'aufmachen / öffnen|يفتح', 'zumachen / schließen|يغلق', 'anmachen|يشعل', 'ausmachen|يطفي', 'unterbrechen|يقطع الحديث', 'quatschen|يثرثر', 'beherrschen|يتقن', 'reiten|يركب الخيل', 'bezahlen|يدفع']);
var verbenX = [
  fl('Ich ___ meine Arbeit. (أنا كنتقن خدمتي)', 'beherrsche', '{{Ich beherrsche meine Arbeit}} = كنتقن الخدمة ديالي.', 'beherrschen'),
  fl('Ich ___ Hilfe. (كنحتاج)', 'brauche', '{{Ich brauche Hilfe}} = كنحتاج المساعدة.', 'brauchen'),
  fl('Er ___ jeden Tag. (كيدخن)', 'raucht', '{{rauchen}} ← {{er raucht}}', 'rauchen'),
  fl('Wir ___ nach Marokko. (كنسافرو)', 'reisen', '{{wir reisen}} = كنسافرو.', 'reisen'),
  fl('Kannst du das bitte ___? (يوضح)', 'erklären', '{{erklären}} = يوضح. {{Kannst du das erklären?}} = واش تقدر توضح هادشي؟', 'erklären'),
  fl('Der Kurs ___ zwei Stunden. (كيمتد)', 'dauert', '{{dauern}} ← {{es dauert}}', 'dauern'),
  fl('Ich ___ dir: Ich komme pünktlich. (كنوعد)', 'verspreche', '{{versprechen}} ← {{ich verspreche}}', 'versprechen'),
  fl('Das Licht ist an. Bitte ___ aus! (طفي)', ['mach', 'machen Sie', 'mach es'], '{{ausmachen}} = يطفي. الأمر: {{Mach aus!}}', 'اختار الصيغة: mach / machen'),
  mc('شنو الفرق بين {{anmachen}} و {{ausmachen}}؟', 'anmachen = يشعل، ausmachen = يطفي', ['anmachen = يطفي، ausmachen = يشعل', 'جوج = يفتح', 'جوج = يغلق'], '{{Das Licht ist an}} = الضو مشعل، {{Das Licht ist aus}} = الضو مطفي.'),
  mc('شنو الفعل لي كيعني "يقطع الحديث على شي واحد"؟', 'unterbrechen', ['zuhören', 'vorlesen', 'quatschen'], '{{unterbrechen}} = يقطع (الحديث).'),
  mc('شنو الفعل لي كيعني "يثرثر / يهضر بزاف"؟', 'quatschen', ['reisen', 'rauchen', 'dauern'], '{{quatschen}} = يثرثر.'),
  mc('{{aufmachen}} و {{öffnen}} بحال بحال. شنو معناهم؟', 'يفتح', ['يغلق', 'يشعل', 'يدفع'], '{{aufmachen = öffnen}} = يفتح. والعكس {{zumachen = schließen}} = يغلق.'),
  mc('شنو العكس ديال {{nehmen}}؟', 'geben', ['denken', 'liefern', 'dauern'], '{{nehmen}} = ياخذ ≠ {{geben}} = يعطي.'),
  mc('شنو الفعل لي كتستعملو ملي شي حد كيتجوج لك باش تقرا بصوت عالي؟', 'vorlesen', ['zuhören', 'beschreiben', 'durchhalten'], '{{vorlesen}} = يقرأ جهرا.'),
  mc('شنو كتقول ملي كتبغي تقول "ما نستسلمش"؟', 'Aufgeben ist keine Option', ['Hut ab', 'Es geht', 'Gleichfalls'], '{{aufgeben}} = يستسلم. {{Aufgeben ist keine Option}} = الاستسلام ليس خيارا.'),
  tf('{{durchhalten}} معناها يصمد (ما يستسلمش).', true, '{{durchhalten}} = يصمد.'),
  tf('{{liefern}} معناها يدفع.', false, '{{liefern}} = يوصل (livrer). {{bezahlen}} = يدفع.'),
  od(['Ich', 'brauche', 'Hilfe.'], '{{Ich brauche Hilfe}} = كنحتاج المساعدة.'),
  od(['Er', 'raucht', 'nicht', 'mehr.'], '{{Er raucht nicht mehr}} = ما بقاش كيدخن.'),
  mt([['öffnen', 'schließen'], ['anmachen', 'ausmachen'], ['nehmen', 'geben'], ['zuhören', 'vorlesen']].map(function (p) { return p; }), 'ربط كل فعل بضده: يفتح ↔ يغلق، يشعل ↔ يطفي، ياخذ ↔ يعطي. (زوج أخير: يستمع / يقرأ جهرا، أنشطة مرتبطة)')
].filter(function (q) { return q.t !== 'match'; });
var zeit = parse(['gestern|البارح', 'vorgestern|قبل البارح', 'heute|اليوم', 'morgen|غدا', 'übermorgen|بعد غد', 'später|لاحقا', 'spätestens|على أبعد تقدير (maximum)', 'zuerst / zunächst|أولا (d\'abord)', 'dann|بعد (après)', 'danach|من بعد (after that)', 'zum Schluss|فالأخير (enfin)', 'gleich|قريبا (دابا)', 'noch nicht|مازال (ما بعد)', 'jeden Tag|كل يوم', 'pünktlich|فالوقت (فالموعد)', 'die Zeit|الوقت', 'nächste|التالية (التالي: nächster)', 'auf Wiedersehen|إلى اللقاء', 'die Dauer|المدة', 'die Reise|السفر']);
var zeitX = [
  mc('شنو كاين بين {{gestern}} و {{morgen}}؟', 'heute', ['übermorgen', 'vorgestern', 'später'], '{{vorgestern}} → {{gestern}} → {{heute}} → {{morgen}} → {{übermorgen}}'),
  mc('شنو هو اليوم لي كيجي مباشرة بعد {{morgen}}؟', 'übermorgen', ['vorgestern', 'gestern', 'heute'], '{{übermorgen}} = بعد غد.'),
  mc('شنو هو اليوم قبل {{gestern}}؟', 'vorgestern', ['übermorgen', 'heute', 'morgen'], '{{vorgestern}} = قبل البارح.'),
  mc('شنو كتقول ملي كتبغي تبدا تحكي خطوات؟ (الأول)', 'Zuerst', ['Zum Schluss', 'Danach', 'Später'], '{{Zuerst / Zunächst}} = أولا. ثم {{dann / danach}}، وفالأخير {{zum Schluss}}.'),
  mc('شنو كتقول ملي كتسالي الحكاية؟ (فالأخير)', 'Zum Schluss', ['Zuerst', 'Zunächst', 'Dann'], '{{Zum Schluss}} = فالأخير (enfin).'),
  mc('شنو الكلمة المختلفة؟', 'Zuerst', ['Dann', 'Danach', 'Später'], '{{Dann / Danach / Später}} كيجيو من بعد، أما {{Zuerst}} هي الأولى.'),
  mc('{{Ich komme spätestens um 8.}} شنو معناها؟', 'غنجي على 8 على أبعد تقدير', ['غنجي على 8 بالضبط', 'جيت على 8', 'ما غنجيش على 8'], '{{spätestens}} = على أبعد تقدير (maximum).'),
  mc('شنو الجواب ديال {{Sind Sie fertig?}} ملي مازال ما سالاش؟', 'Noch nicht', ['Gleich', 'Ja, schon', 'Gerne'], '{{Noch nicht}} = مازال. و{{Gleich}} = قريبا.'),
  mc('{{Der Zug kommt pünktlich}}. شنو معنى {{pünktlich}}؟', 'فالوقت', ['متأخر', 'بزربة', 'قبل الوقت بزاف'], '{{pünktlich}} = فالوقت المحدد.'),
  tf('{{jeden Tag}} معناها كل يوم.', true, '{{jeden Tag}} = كل يوم.'),
  tf('{{heute}} = غدا.', false, '{{heute}} = اليوم، و{{morgen}} = غدا.'),
  fl('Er kommt nicht jetzt. Er kommt ___. (لاحقا)', 'später', '{{später}} = لاحقا.', 'später'),
  fl('Ich komme ___ . (قريبا، دابا)', 'gleich', '{{Ich komme gleich}} = غنجي دابا (قريبا).', 'gleich'),
  od(['Zuerst', 'esse', 'ich', 'Frühstück.'], '{{Zuerst esse ich Frühstück}} = أولا كناكل الفطور. (الفعل كيجي ثاني فالجملة)'),
  od(['Morgen', 'gehe', 'ich', 'einkaufen.'], '{{Morgen gehe ich einkaufen}} = غدا غادي نتسوق.')
];
var gegen = [ // de1, ar1, de2, ar2
  ['schwer', 'صعب / ثقيل', 'leicht', 'خفيف / سهل'], ['groß', 'كبير / طويل', 'klein', 'صغير / قصير'], ['richtig', 'صحيح', 'falsch', 'خطأ'],
  ['langsam', 'بطيء (ببطء)', 'schnell', 'سريع (بسرعة)'], ['schön', 'جميل', 'hässlich', 'قبيح'], ['neu', 'جديد', 'alt', 'قديم'],
  ['modern', 'عصري', 'altmodisch', 'démodé (قديم الطراز)'], ['hell', 'فاتح / مضيء', 'dunkel', 'غامق / مظلم'], ['bequem', 'مريح', 'unbequem', 'غير مريح'],
  ['teuer', 'غالي', 'billig', 'رخيص'], ['breit', 'عريض / واسع', 'schmal', 'ضيق'], ['hoch', 'مرتفع / عالي', 'niedrig', 'منخفض'],
  ['lang', 'طويل', 'kurz', 'قصير'], ['geizig', 'بخيل', 'großzügig', 'كريم'], ['zusammen', 'معا', 'getrennt', 'منفصل'],
  ['anwesend', 'حاضر', 'abwesend', 'غائب'], ['geöffnet', 'مفتوح', 'geschlossen', 'مغلق'], ['an', 'مشعل (شاعل)', 'aus', 'مطفي'],
  ['innerhalb', 'داخل', 'außerhalb', 'خارج'], ['bar', 'نقدا (كاش)', 'mit Karte', 'بالبطاقة']
];
function gegenQs() {
  var out = [], all = []; gegen.forEach(function (p) { all.push(p[0], p[2]); });
  var es = []; gegen.forEach(function (p) { es.push({ d: p[0], a: p[1] }, { d: p[2], a: p[3] }); });
  gegen.forEach(function (p, i) {
    out.push(mc('شنو هو عكس {{' + p[0] + '}}؟', p[2], distract(all, p[2], 3).filter(function (x) { return x !== p[0]; }).concat(all.filter(function (x) { return x !== p[0] && x !== p[2]; }).slice(0, 3)).slice(0, 3), '{{' + p[0] + '}} (' + p[1] + ') ≠ {{' + p[2] + '}} (' + p[3] + ')'));
    out.push(mc('شنو هو عكس {{' + p[2] + '}}؟', p[0], distract(all, p[0], 3).filter(function (x) { return x !== p[2]; }).slice(0, 3), '{{' + p[2] + '}} (' + p[3] + ') ≠ {{' + p[0] + '}} (' + p[1] + ')'));
    out.push(mc('شنو معنى {{' + p[0] + '}}؟', p[1], distract(es.map(function (e) { return e.a; }), p[1], 3), '{{' + p[0] + '}} = ' + p[1]));
    out.push(mc('شنو معنى {{' + p[2] + '}}؟', p[3], distract(es.map(function (e) { return e.a; }), p[3], 3), '{{' + p[2] + '}} = ' + p[3]));
    var wrong = gegen[(i + 5) % gegen.length][2], good = i % 2 === 0;
    out.push(tf('{{' + p[0] + '}} و {{' + (good ? p[2] : wrong) + '}} أضداد.', good, good ? '{{' + p[0] + '}} ≠ {{' + p[2] + '}}' : 'لا، عكس {{' + p[0] + '}} هو {{' + p[2] + '}}.'));
  });
  for (var k = 0; k + 5 <= gegen.length; k += 5) out.push(mt(gegen.slice(k, k + 5).map(function (p) { return [p[0], p[2]]; }), 'ربط كل كلمة بضدها.'));
  out.push(mt([['teuer', 'billig'], ['neu', 'alt'], ['hell', 'dunkel'], ['breit', 'schmal'], ['bequem', 'unbequem']], 'ربط كل كلمة بضدها.'));
  out.push(
    fl('Der Tisch ist nicht teuer. Er ist ___.', 'billig', '{{teuer}} ≠ {{billig}}', 'ضد teuer'),
    fl('Der Stuhl ist nicht bequem. Er ist ___.', 'unbequem', '{{bequem}} ≠ {{unbequem}}', 'un...'),
    fl('Das Zimmer ist nicht hell. Es ist ___.', 'dunkel', '{{hell}} ≠ {{dunkel}}', 'ضد hell'),
    fl('Das Sofa ist nicht alt. Es ist ___.', 'neu', '{{alt}} ≠ {{neu}}', 'ضد alt'),
    fl('Die Straße ist nicht schmal. Sie ist ___.', 'breit', '{{schmal}} ≠ {{breit}}', 'ضد schmal'),
    fl('Das Licht ist nicht an. Es ist ___.', 'aus', '{{an}} ≠ {{aus}}', 'ضد an'),
    fl('Die Aufgabe ist nicht leicht. Sie ist ___.', 'schwer', '{{leicht}} ≠ {{schwer}}', 'ضد leicht'),
    fl('Das Geschäft ist nicht geöffnet. Es ist ___.', 'geschlossen', '{{geöffnet}} ≠ {{geschlossen}}', 'ضد geöffnet'),
    mc('شنو الكلمة لي ماشي ضد {{teuer}}؟', 'preiswert', ['billig', 'günstig'].slice(0, 1).concat(['—']).slice(0, 1), ''),
    mc('الشخص لي ما كيحبش يصرف الفلوس هو...؟', 'geizig', ['großzügig', 'pünktlich', 'höflich'], '{{geizig}} = بخيل ≠ {{großzügig}} = كريم.'),
    mc('شنو هي الصفة لي كتوصف دار فيها بزاف د الضو؟', 'hell', ['dunkel', 'schmal', 'altmodisch'], '{{hell}} = مضيء/فاتح.'),
    mc('{{Anwesend}} ولا {{abwesend}}: شنو معناها "غايب"؟', 'abwesend', ['anwesend', 'zusammen', 'bar'], '{{abwesend}} = غائب، {{anwesend}} = حاضر.')
  );
  return out.filter(function (q) { return !(q.t === 'mcq' && q.y === ''); });
}
var wohnen = parse(['das Wohnzimmer|غرفة المعيشة', 'das Sofa|الأريكة (fauteuil)', 'der Sessel|fauteuil monoplace', 'der Fernseher|التلفاز', 'der Stuhl|الكرسي', 'der Tisch|الطاولة', 'der Tischler|النجار', 'der Teppich|الزربية (tapis)', 'das Bücherregal|رف الكتب', 'das Regal|الرف', 'das Bett|السرير', 'die Lampe|المصباح', 'das Waschbecken|lavabo (ديال الدوش)', 'die Badewanne|البانيو', 'die Dusche|الدوش', 'die Waschmaschine|غسالة الملابس', 'die Heizung|التدفئة (chauffage)', 'die Wohnung|الشقة', 'das Haus|المنزل', 'der Wohnort|مكان السكن', 'die Hausnummer|رقم المنزل', 'die Adresse|العنوان']);
function art(a, n, w) { return mc('شنو هو الـ Artikel ديال {{' + n + '}}؟', a, ['der', 'die', 'das'].filter(function (x) { return x !== a; }), '{{' + a + ' ' + n + '}} = ' + w); }
var wohnenX = [
  art('das', 'Sofa', 'الأريكة'), art('der', 'Sessel', 'fauteuil'), art('der', 'Stuhl', 'الكرسي'), art('der', 'Tisch', 'الطاولة'), art('der', 'Teppich', 'الزربية'), art('das', 'Bett', 'السرير'),
  art('die', 'Lampe', 'المصباح'), art('die', 'Dusche', 'الدوش'), art('die', 'Heizung', 'التدفئة (-ung = die)'), art('die', 'Waschmaschine', 'غسالة الملابس'), art('die', 'Badewanne', 'البانيو'),
  art('das', 'Waschbecken', 'lavabo'), art('das', 'Regal', 'الرف'), art('das', 'Haus', 'المنزل'), art('die', 'Wohnung', 'الشقة (-ung = die)'), art('der', 'Fernseher', 'التلفاز'),
  fl('___ Teppich ist neu.', 'Der', '{{der Teppich}}', 'der / die / das'),
  fl('___ Lampe ist hell.', 'Die', '{{die Lampe}}', 'der / die / das'),
  fl('Im Wohnzimmer steht ein ___. (فين كتشوف التلفاز)', 'Fernseher', '{{der Fernseher}} = التلفاز.', 'der F...'),
  mc('فين كنتوضو ونغسلو؟', 'im Bad', ['im Wohnzimmer', 'im Bett', 'in der Lampe'], '{{die Dusche}} / {{die Badewanne}} / {{das Waschbecken}} كاينين فالحمام ({{das Bad}}).'),
  mc('شنو الكلمة المختلفة؟', 'die Dusche', ['das Sofa', 'der Sessel', 'der Stuhl'], '{{Sofa, Sessel, Stuhl}} = كراسي كنجلسو عليهم. {{die Dusche}} = الدوش.'),
  mc('شنو الكلمة المختلفة؟', 'der Tischler', ['die Lampe', 'der Tisch', 'das Regal'], '{{der Tischler}} = النجار (شخص). الباقي كلها أثاث.'),
  mc('شنو كتستعمل باش تغسل لباسك؟', 'die Waschmaschine', ['die Heizung', 'das Regal', 'der Teppich'], '{{die Waschmaschine}} = غسالة الملابس.'),
  mc('شنو كيدفيك فالشتا؟', 'die Heizung', ['die Lampe', 'die Dusche', 'das Sofa'], '{{die Heizung}} = التدفئة (chauffage).'),
  mc('{{der Sessel}} و {{das Sofa}}: شنو الفرق؟', 'Sessel = fauteuil لشخص واحد', ['Sessel = الطاولة', 'Sofa = المصباح', 'ما كاين فرق، جوج = الشقة'], '{{das Sofa}} = الأريكة (كبيرة)، {{der Sessel}} = fauteuil monoplace.'),
  tf('{{das Bücherregal}} هو رف الكتب.', true, '{{das Buch}} (الكتاب) + {{das Regal}} (الرف) = {{das Bücherregal}}.'),
  tf('{{die Heizung}} معناها التلفاز.', false, '{{die Heizung}} = التدفئة. التلفاز = {{der Fernseher}}.'),
  od(['Das', 'Sofa', 'ist', 'neu.'], '{{Das Sofa ist neu}} = الأريكة جديدة.'),
  od(['Die', 'Wohnung', 'ist', 'schön.'], '{{Die Wohnung ist schön}} = الشقة زوينة.')
];
var einkauf = parse(['das Angebot|العرض (offre)', 'das Sonderangebot|عرض خاص', 'der Sonderpreis|ثمن خاص', 'preiswert|ثمن مناسب', 'der Rabatt|خصم بنسبة', 'die Ermäßigung|تخفيض', 'die Pauschale|forfait (ثمن جزافي)', 'der Sommerschlussverkauf|تخفيضات نهاية الصيف', 'der Winterschlussverkauf|تخفيضات نهاية الشتاء', 'die Lieferung|التوصيل', 'innerhalb der Stadt|داخل المدينة', 'außerhalb der Stadt|خارج المدينة', 'der Verkäufer|البائع', 'die Verkäuferin|البائعة', 'der Kunde|الزبون', 'die Kundin|الزبونة', 'das Geschenk|الهدية', 'als Geschenk|كهدية (as a gift)', 'die Karte ist gesperrt|البطاقة محظورة', 'die Firma / das Unternehmen|الشركة', 'das Geschäft|magasin (المحل)', 'die Kreditkarte|بطاقة البنك', 'die Reklame / die Werbung|الإشهار', 'die Rechnung|الفاتورة / الحساب', 'das Ticket|التذكرة', 'der Personalausweis|بطاقة الهوية', 'die Währung|العملة', 'Wie kann ich Ihnen helfen?|كيف يمكنني مساعدتك؟', 'Haben Sie Angebote?|عندكم عروض؟', 'Haben Sie die Lieferung?|عندكم التوصيل؟', 'Sie können hier bezahlen|تستطيع تدفع هنا', 'Nur 10 €|10 € فقط', 'Wir haben viel|عندنا الكثير']);
var einkaufX = [
  mc('وصلتي لمحل وبغيتي تعرف واش كاينين تخفيضات. شنو كتسول؟', 'Haben Sie Angebote?', ['Haben Sie die Lieferung?', 'Nur 10 €', 'Wie kann ich Ihnen helfen?'], '{{Angebote}} = عروض.'),
  mc('بغيتي تعرف واش كيوصلو لدارك. شنو كتسول؟', 'Haben Sie die Lieferung?', ['Haben Sie Angebote?', 'Ist das alles?', 'Sind Sie fertig?'], '{{die Lieferung}} = التوصيل.'),
  mc('البائع دخل عليك فالمحل. شنو كيقول ليك؟', 'Wie kann ich Ihnen helfen?', ['Nur 10 €', 'Danke, das reicht', 'Das ist nur ein Scherz'], '{{Wie kann ich Ihnen helfen?}} = كيف يمكنني مساعدتك؟'),
  mc('الثمن هو 10 أورو فقط. شنو كتقول؟', 'Nur 10 €', ['Wir haben viel', 'Als Geschenk', 'Außerhalb der Stadt'], '{{Nur 10 €}} = 10 أورو فقط.'),
  mc('شنو الفرق: {{der Verkäufer}} ولا {{der Kunde}}؟ شكون كيشري؟', 'der Kunde', ['der Verkäufer', 'die Verkäuferin', 'die Firma'], '{{der Kunde}} = الزبون (كيشري). {{der Verkäufer}} = البائع.'),
  mc('شنو هي مؤنث ديال {{der Verkäufer}}؟', 'die Verkäuferin', ['die Kundin', 'der Kunde', 'die Firma'], '{{der Verkäufer}} → {{die Verkäuferin}} (زيد -in).'),
  mc('شنو هي مؤنث ديال {{der Kunde}}؟', 'die Kundin', ['die Verkäuferin', 'die Kunde', 'der Kundin'], '{{der Kunde}} → {{die Kundin}}.'),
  mc('الشراء فالتخفيضات د الصيف: شنو الكلمة؟', 'der Sommerschlussverkauf', ['der Winterschlussverkauf', 'der Sonderpreis', 'die Pauschale'], '{{der Sommerschlussverkauf}} = تخفيضات نهاية الصيف.'),
  mc('شنو كتقول ملي كتبغي تخلص كاش؟', 'bar', ['die Karte', 'die Kreditkarte', 'gesperrt'], '{{bar}} = نقدا (كاش) ≠ {{mit Karte}} = بالبطاقة.'),
  mc('الكارط ديالك ما خدماتش. شنو كيقول ليك البائع؟', 'Ihre Karte ist gesperrt', ['Sie können hier bezahlen', 'Wir haben viel', 'Haben Sie Angebote?'], '{{gesperrt}} = محظور/مسدود.'),
  mc('شنو هو الدرهم؟', 'die Währung von Marokko', ['die Firma von Marokko', 'der Personalausweis', 'die Rechnung'], '{{Dirham ist die Währung von Marokko}} = الدرهم هو العملة ديال المغرب.'),
  mc('شنو الكلمة المختلفة؟', 'die Lampe', ['der Rabatt', 'die Ermäßigung', 'der Sonderpreis'], '{{Rabatt / Ermäßigung / Sonderpreis}} كلها على الثمن. {{die Lampe}} = المصباح.'),
  mc('{{die Reklame}} و {{die Werbung}}: شنو معناهم؟', 'الإشهار', ['الفاتورة', 'الهدية', 'التوصيل'], '{{die Reklame = die Werbung}} = الإشهار.'),
  mc('{{die Firma}} و {{das Unternehmen}}: شنو معناهم؟', 'الشركة', ['المحل', 'الزبون', 'العملة'], '{{die Firma = das Unternehmen}} = الشركة. أما {{das Geschäft}} = المحل (magasin).'),
  tf('{{innerhalb der Stadt}} معناها خارج المدينة.', false, '{{innerhalb}} = داخل، {{außerhalb}} = خارج.'),
  tf('{{als Geschenk}} معناها كهدية.', true, '{{als Geschenk}} = كهدية (as a gift).'),
  fl('Dirham ist die ___ von Marokko.', 'Währung', '{{die Währung}} = العملة.', 'W...'),
  fl('Ich möchte ___ bezahlen. (كاش)', 'bar', '{{bar bezahlen}} = كنخلص كاش.', 'bar'),
  fl('Das ist ein ___ für dich! (هدية)', 'Geschenk', '{{das Geschenk}} = الهدية.', 'G...'),
  fl('Ich kaufe das T-Shirt im ___. (التخفيضات د الشتاء)', 'Winterschlussverkauf', '{{der Winterschlussverkauf}} = تخفيضات نهاية الشتاء.', 'W...'),
  od(['Haben', 'Sie', 'Angebote?'], '{{Haben Sie Angebote?}} = عندكم عروض؟'),
  od(['Wie', 'kann', 'ich', 'Ihnen', 'helfen?'], '{{Wie kann ich Ihnen helfen?}} = كيف يمكنني مساعدتك؟')
];
var nomen = parse(['die Aktivität|النشاط', 'die Realität|الواقع', 'die Spezialität|التخصص', 'die Nationalität|الجنسية', 'die Bedeutung|المعنى', 'die Einladung|الدعوة', 'die Mannschaft|الفريق', 'die Freundschaft|الصداقة', 'die Gesellschaft|المجتمع', 'die Freiheit|الحرية', 'die Gesundheit|الصحة', 'die Krankheit|المرض', 'die Schwierigkeit|الصعوبة', 'der Schwierigkeitsgrad|درجة الصعوبة', 'die Sauberkeit|النظافة', 'die Höflichkeit|الأدب', 'die Zugehörigkeit|الانتماء', 'die Qualität|الجودة', 'die Quelle|source (المصدر)', 'die Herkunft|الأصل', 'die Richtung|الاتجاه', 'der Grund|السبب', 'die Zahl|العدد', 'die Art / die Weise|الطريقة (la manière)', 'der Ort (die Orte)|المكان (الأماكن)', 'die Sache|الشيء (object)', 'die Hilfe|المساعدة', 'die Anwesenheit|الحضور', 'die Abwesenheit|الغياب', 'die Ausrede|العذر', 'der Sieg|النصر', 'die Idee|الفكرة', 'die Ahnung|الفكرة (التخمين)']);
var nomenX = [
  art('die', 'Realität', 'الواقع · النهاية -ität'), art('die', 'Nationalität', 'الجنسية · -ität'), art('die', 'Einladung', 'الدعوة · -ung'), art('die', 'Freundschaft', 'الصداقة · -schaft'),
  art('die', 'Gesundheit', 'الصحة · -heit'), art('die', 'Höflichkeit', 'الأدب · -keit'), art('die', 'Krankheit', 'المرض · -heit'), art('die', 'Bedeutung', 'المعنى · -ung'),
  art('der', 'Sieg', 'النصر'), art('der', 'Grund', 'السبب'), art('die', 'Zahl', 'العدد'), art('die', 'Hilfe', 'المساعدة'), art('die', 'Idee', 'الفكرة'),
  mc('شنو كتجاوب على {{Wie ist die Qualität?}} (كيفاش الجودة)؟', 'Die Qualität ist gut.', ['Die Mannschaft ist gut.', 'Die Einladung ist gut.', 'Der Sieg ist mein.'], '{{die Qualität}} = الجودة.'),
  mc('شنو معنى {{Der Sieg ist mein}}؟', 'النصر لي', ['الفريق ديالي', 'السبب ديالي', 'الأصل ديالي'], '{{der Sieg}} = النصر، {{mein}} = ديالي.'),
  mc('شنو معنى {{Der Schwierigkeitsgrad ist hoch}}؟', 'درجة الصعوبة عالية', ['النظافة عالية', 'الجودة عالية', 'الثمن عالي'], '{{der Grad}} = الدرجة، {{hoch}} = عالي.'),
  mc('شنو الكلمة المختلفة؟', 'der Sieg', ['die Freiheit', 'die Gesundheit', 'die Sauberkeit'], '{{Freiheit, Gesundheit, Sauberkeit}} كلها فيها -heit/-keit ← {{die}}. {{der Sieg}} = der.'),
  mc('شنو كتقول بلا ما عندك {{Ahnung}}؟', 'Keine Ahnung', ['Kein Problem', 'Gerne', 'Gleichfalls'], '{{Keine Ahnung}} = ما عندي فكرة.'),
  tf('{{die Anwesenheit}} = الغياب.', false, '{{die Anwesenheit}} = الحضور، {{die Abwesenheit}} = الغياب.'),
  fl('Er hat keine ___. (فكرة)', 'Ahnung', '{{keine Ahnung}} = ما عندو فكرة.', 'A...'),
  fl('Das ist keine gute ___. (عذر)', 'Ausrede', '{{die Ausrede}} = العذر.', 'A...'),
  fl('Die ___ ist wichtig. (الصحة)', 'Gesundheit', '{{die Gesundheit}} = الصحة.', 'G...'),
  fl('Das ist eine gute ___! (فكرة)', 'Idee', '{{eine gute Idee}} = فكرة زوينة.', 'I...'),
  od(['Das', 'ist', 'eine', 'gute', 'Idee.'], '{{Das ist eine gute Idee}} = هادي فكرة زوينة.')
];
var orte = parse(['der Bahnhof|محطة القطار', 'der Schulhof|ساحة المدرسة', 'die Wäscherei|المصبنة', 'die Druckerei|المطبعة', 'die Bäckerei|المخبزة', 'die Apotheke|الصيدلية', 'die Spielothek|قاعة ألعاب إلكترونية', 'die Polizei|الشرطة', 'das Auto|السيارة', 'das Fahrrad|vélo (الدراجة)', 'das Handy|الهاتف', 'das Foto|الصورة', 'das Heft|الدفتر', 'die Zeitung|الجريدة', 'der Honig|العسل', 'der Essig|الخل', 'das Omelett|عجة البيض', 'das Frühstück|الفطور', 'das Mittagessen|الغداء', 'die Kaffeezeit|café 4 PM (وقت القهوة)', 'das Abendbrot|lgouté (العشية)', 'das Abendessen|العشاء', 'lecker|لذيذ']);
var orteX = [
  art('der', 'Bahnhof', 'محطة القطار'), art('die', 'Bäckerei', 'المخبزة · -ei'), art('die', 'Apotheke', 'الصيدلية'), art('die', 'Polizei', 'الشرطة · -ei'), art('das', 'Auto', 'السيارة'), art('das', 'Fahrrad', 'vélo'), art('das', 'Handy', 'الهاتف'), art('das', 'Foto', 'الصورة'), art('das', 'Heft', 'الدفتر'), art('die', 'Zeitung', 'الجريدة · -ung'),
  mc('فين كتمشي باش تشري الخبز؟', 'zur Bäckerei', ['zur Apotheke', 'zur Polizei', 'zum Bahnhof'], '{{die Bäckerei}} = المخبزة.'),
  mc('فين كتمشي باش تشري الدوا؟', 'zur Apotheke', ['zur Bäckerei', 'zur Druckerei', 'zur Wäscherei'], '{{die Apotheke}} = الصيدلية.'),
  mc('فين كتمشي باش تطبع الأوراق؟', 'zur Druckerei', ['zur Bäckerei', 'zur Apotheke', 'zur Polizei'], '{{die Druckerei}} = المطبعة.'),
  mc('فين كتغسل الملابس (فالمصبنة)؟', 'in der Wäscherei', ['in der Bäckerei', 'in der Apotheke', 'in der Druckerei'], '{{die Wäscherei}} = المصبنة.'),
  mc('شنو هي الوجبة لي كنكلو فالعشية على الساعة 4؟', 'die Kaffeezeit', ['das Frühstück', 'das Abendessen', 'das Mittagessen'], '{{die Kaffeezeit}} = وقت القهوة (café 4 PM).'),
  mc('رتب الوجبات: شنو الأولى فالنهار؟', 'das Frühstück', ['das Mittagessen', 'das Abendbrot', 'das Abendessen'], '{{Frühstück}} (الفطور) → {{Mittagessen}} (الغداء) → {{Kaffeezeit}} → {{Abendbrot / Abendessen}} (العشاء).'),
  mc('شنو الكلمة المختلفة؟', 'die Polizei', ['der Honig', 'der Essig', 'das Omelett'], '{{Honig, Essig, Omelett}} = ماكلة. {{die Polizei}} = الشرطة.'),
  mc('شنو الكلمة المختلفة؟', 'das Heft', ['das Auto', 'das Fahrrad', 'der Bahnhof'], '{{Auto, Fahrrad, Bahnhof}} = نقل. {{das Heft}} = الدفتر.'),
  mc('شنو معنى {{Das Essen ist lecker!}}؟', 'الماكلة لذيذة!', ['الماكلة غالية!', 'الماكلة باردة!', 'الماكلة سالات!'], '{{lecker}} = لذيذ.'),
  tf('{{das Handy}} هو الهاتف.', true, '{{das Handy}} = الهاتف.'),
  tf('{{der Essig}} هو العسل.', false, '{{der Essig}} = الخل. العسل = {{der Honig}}.'),
  fl('Ich lese die ___. (الجريدة)', 'Zeitung', '{{die Zeitung}} = الجريدة.', 'Z...'),
  fl('Das Essen ist sehr ___! (لذيذ)', 'lecker', '{{lecker}} = لذيذ.', 'l...'),
  fl('Ich esse ___ um 8 Uhr. (الفطور)', 'Frühstück', '{{das Frühstück}} = الفطور.', 'F...'),
  od(['Das', 'Omelett', 'ist', 'lecker.'], '{{Das Omelett ist lecker}} = عجة البيض لذيذة.')
];
var unterr = parse(['Bitte lauter|ارفع صوتك من فضلك', 'Bitte langsam|ببطء من فضلك', 'Bitte schnell!|بسرعة من فضلك!', 'noch einmal|مرة أخرى', 'Ist das klar?|واضح؟', 'klar|واضح', 'verstanden|مفهوم', 'die Übung|التمرين', 'das Gespräch|المحادثة', 'der Dialog|الحوار', 'die Vorlesung|المحاضرة', 'Buchstabieren Sie Ihren Namen|تهجى اسمك من فضلك', 'der Buchstabe (die Buchstaben)|الحرف (الحروف)', 'das Wort (die Wörter)|الكلمة (الكلمات)', 'Was bedeutet ...?|أش كيعني ...؟', 'Was sehen Sie auf dem Bild?|ماذا ترى على الصورة؟', 'der Vorname|الاسم الشخصي', 'der Nachname|اسم العائلة', 'der Herr|Mr (السيد)', 'die Frau|المرأة (Mme)', 'der Mann|الرجل', 'das Kind|الطفل', 'der Leiter / der Chef|المسؤول', 'Sind Sie fertig?|سالين؟ (هل انتهيتم؟)', 'Das ist alles|هذا كل شيء', 'Ist das alles?|هل هذا كل شيء؟', 'Danke, das war\'s|شكرا هذا كل شيء', 'die Anwesenden|الحاضرون', 'die Abwesenden|الغائبون', 'welche|شمن (أي)']);
var unterrX = [
  mc('الأستاذ كيهضر بزربة. شنو كتقول ليه؟', 'Bitte langsam', ['Bitte schnell!', 'Noch nicht', 'Gleich'], '{{Bitte langsam}} = ببطء من فضلك.'),
  mc('ما سمعتيش مزيان. شنو كتقول؟', 'Bitte lauter', ['Bitte langsam', 'Nichts zu danken', 'Keine Ausreden'], '{{Bitte lauter}} = ارفع صوتك من فضلك.'),
  mc('بغيتي الأستاذ يعاود الجملة. شنو كتقول؟', 'Noch einmal, bitte', ['Zum Glück', 'Danke schön', 'Halt'], '{{noch einmal}} = مرة أخرى.'),
  mc('الأستاذ سول: {{Ist das klar?}}. وانت فهمتي. شنو كتجاوب؟', 'Ja, verstanden', ['Nichts Neues', 'Wie bitte?', 'Gleichfalls'], '{{verstanden}} = مفهوم. {{klar}} = واضح.'),
  mc('شنو كتجاوب على {{Was bedeutet "bitte"?}}', 'Es bedeutet: s\'il vous plaît', ['Ich komme aus Marokko', 'Ich bin 21', 'Es geht'], '{{Was bedeutet ...?}} = أش كيعني ...؟'),
  mc('الأستاذ بغى يعرف كيفاش كتكتب سميتك حرف حرف. شنو قال؟', 'Buchstabieren Sie Ihren Namen', ['Beschreiben Sie Ihr Bild', 'Wie bitte?', 'Ist das klar?'], '{{buchstabieren}} = يتهجى. {{der Buchstabe}} = الحرف.'),
  mc('شنو هو {{Vorname}} فـ {{Ilyass Moumen}}؟', 'Ilyass', ['Moumen', 'Oujda', 'Marokko'], '{{der Vorname}} = الاسم الشخصي (Ilyass)، {{der Nachname}} = اسم العائلة (Moumen).'),
  mc('شنو كتقول ملي سالين الأسئلة؟', 'Danke, das war\'s', ['Wie bitte?', 'Noch einmal', 'Na und?'], '{{Danke, das war\'s}} = شكرا هذا كل شيء. {{Das ist alles}} = هذا كل شيء.'),
  mc('شنو الفرق بين {{das Gespräch}} و {{der Dialog}}؟', 'جوج كيعنيو المحادثة / الحوار', ['الأول = الحروف، الثاني = المعنى', 'الأول = الكلمة، الثاني = التمرين', 'الأول = المسؤول، الثاني = الغائب'], '{{das Gespräch}} = المحادثة، {{der Dialog}} = الحوار.'),
  mc('شنو الكلمة المختلفة؟', 'der Chef', ['der Mann', 'die Frau', 'das Kind'], '{{Mann, Frau, Kind}} = رجل، مرأة، طفل. {{der Chef}} = المسؤول.'),
  tf('{{die Anwesenden}} هما الغائبون.', false, '{{die Anwesenden}} = الحاضرون. {{die Abwesenden}} = الغائبون.'),
  tf('{{die Vorlesung}} معناها المحاضرة.', true, '{{die Vorlesung}} = المحاضرة. {{vorlesen}} = يقرأ جهرا.'),
  fl('Der ___ von Ilyass ist Moumen. (اسم العائلة)', 'Nachname', '{{der Nachname}} = اسم العائلة.', 'N...'),
  fl('___ Sie fertig? (سالين؟)', 'Sind', '{{Sind Sie fertig?}} = سالين؟', 'sein'),
  fl('Ich habe eine ___. (تمرين)', 'Übung', '{{die Übung}} = التمرين.', 'Ü...'),
  od(['Was', 'bedeutet', 'das?'], '{{Was bedeutet das?}} = أش كيعني هادشي؟'),
  od(['Ist', 'das', 'klar?'], '{{Ist das klar?}} = واضح؟')
];
var woerter = parse(['denn|لأن', 'nun|الآن', 'vielleicht|يمكن (maybe)', 'entweder ... oder|إما ... أو', 'weder ... noch|لا ... ولا (ni ... ni)', 'natürlich|بالطبع', 'natürlich nicht|بالطبع لا', 'eigentlich|في الواقع', 'und zwar|اللي هو', 'einverstanden|موافق', 'zum Beispiel|على سبيل المثال', 'für|pour (ل)', 'für mich|بالنسبة لي', 'nichts / nix|لا شيء', 'Ich weiß nicht, warum|أنا لا أعلم لماذا', 'Keine Ahnung|ما عندي فكرة', 'Kein Problem|لا مشكلة', 'Wo seid ihr jetzt?|أين أنتم الآن؟']);
var woerterX = [
  fl('Ich möchte ___ Tee ___ Kaffee. (إما ... أو)', ['entweder oder', 'entweder … oder', 'entweder ... oder'], '{{entweder ... oder}} = إما ... أو.', 'ملي الجوج، بالمسافة'),
  fl('Ich habe ___ Zeit ___ Geld. (لا ... ولا)', ['weder noch', 'weder … noch', 'weder ... noch'], '{{weder ... noch}} = لا ... ولا.', 'ملي الجوج'),
  fl('Ich bleibe zu Hause, ___ ich bin krank. (لأن)', 'denn', '{{denn}} = لأن.', 'd...'),
  fl('Kommst du mit? — ___! (بالطبع)', ['Natürlich', 'natürlich'], '{{natürlich}} = بالطبع.', 'N...'),
  mc('شنو كتجاوب على {{Bist du einverstanden?}} ملي كتوافق؟', 'Ja, einverstanden', ['Natürlich nicht', 'Keine Ahnung', 'Weder noch'], '{{einverstanden}} = موافق.'),
  mc('شنو كتجاوب على {{Kommst du mit?}} ملي ما بغيتيش؟', 'Natürlich nicht', ['Natürlich', 'Einverstanden', 'Vielleicht'], '{{natürlich nicht}} = بالطبع لا.'),
  mc('شنو كتقول ملي ما عندك حتى فكرة؟', 'Keine Ahnung', ['Kein Problem', 'Gerne', 'Gleichfalls'], '{{Keine Ahnung}} = ما عندي فكرة.'),
  mc('شنو كتقول ملي ما كاين حتى مشكل؟', 'Kein Problem', ['Keine Ahnung', 'Keine Ausreden', 'Nichts Neues'], '{{Kein Problem}} = لا مشكلة.'),
  mc('شنو معنى {{vielleicht}}؟', 'يمكن (maybe)', ['بالطبع', 'دابا', 'لأن'], '{{vielleicht}} = يمكن / maybe.'),
  mc('{{für mich}} معناها؟', 'بالنسبة لي', ['عندي', 'من عندي', 'ليا بوحدي'], '{{für mich}} = بالنسبة لي.'),
  mc('{{zum Beispiel}} كنستعملوها باش...؟', 'نعطيو مثال', ['نسولو', 'نشكرو', 'نعتذرو'], '{{zum Beispiel}} = على سبيل المثال.'),
  mc('شنو الكلمة المختلفة؟', 'denn', ['weder', 'entweder', 'oder'], '{{entweder ... oder}} و {{weder ... noch}} = ثنائيات. {{denn}} = لأن.'),
  tf('{{nichts}} و {{nix}} جوج كيعنيو "لا شيء".', true, '{{nichts = nix = nothing}} = لا شيء.'),
  od(['Ich', 'weiß', 'nicht,', 'warum.'], '{{Ich weiß nicht, warum}} = أنا لا أعلم لماذا.'),
  od(['Wo', 'seid', 'ihr', 'jetzt?'], '{{Wo seid ihr jetzt?}} = أين أنتم الآن؟')
];
function tp(id, title, ar, es, extra, o) {
  return { id: id, sec: V, title: title, ar: ar, n: table(es), q: (o && o.skipGen ? [] : gen(es, o)).concat(extra || []) };
}
var __A = tp('v-ausdruecke', 'Alltag & Höflichkeit', 'عبارات يومية ومجاملات', ausdr, ausdrX, { match: 4 });
// 21 Dec: Versprochen added without touching the generated questions (ids stay stable)
__A.n = table(ausdr.concat(parse(['Versprochen|وعد', 'Hab einen schönen Tag|نهارك مبروك'])));
__A.q = __A.q.concat([
  mc('شنو معنى {{Versprochen!}}؟', 'وعد', ['شكرا', 'مع السلامة', 'ما عندي فكرة'], '{{Versprochen}} = وعد (من {{versprechen}}).'),
  mc('شنو كنقول بالألمانية ملي نوعد شي واحد؟', 'Versprochen!', ['Keine Ahnung!', 'Gleichfalls!', 'Kein Problem!'], '{{Versprochen!}} = وعد!'),
  fl('وعد = ___', ['Versprochen'], '{{Versprochen}} = وعد.', 'V...'),
  mc('شنو معنى {{Hab einen schönen Tag!}}؟', 'نهارك مبروك', ['صباح الخير', 'تصبح على خير', 'بالتوفيق'], '{{Hab einen schönen Tag!}} = نهارك مبروك.'),
  mc('شنو كنقول بالألمانية لشي واحد باش نتمنى ليه نهار مبروك؟', 'Hab einen schönen Tag!', ['Gute Nacht!', 'Guten Morgen!', 'Bis später!'], '{{Hab einen schönen Tag!}} = نهارك مبروك (have a good day).'),
  fl('نهارك مبروك = Hab einen ___ Tag!', ['schönen'], '{{Hab einen schönen Tag!}}.', 's...'),
  od(['Hab', 'einen', 'schönen', 'Tag!'], '{{Hab einen schönen Tag!}} = نهارك مبروك.')
]);
seed = 134406283; // keep the PRNG state of the following topics unchanged (stable question ids)
module.exports = [
  __A,
  tp('v-verben', 'Verben', 'أفعال', verben, verbenX, { match: 5 }),
  tp('v-zeit', 'Zeit & Reihenfolge', 'الوقت والترتيب', zeit, zeitX, { match: 3 }),
  { id: 'v-gegensaetze', sec: V, title: 'Gegensätze', ar: 'الأضداد', n: '<table class="mini">' + gegen.map(function (p) { return '<tr><td><b class="de">' + p[0] + '</b> ' + p[1] + '</td><td><b class="de">' + p[2] + '</b> ' + p[3] + '</td></tr>'; }).join('') + '</table>', q: gegenQs() },
  tp('v-wohnen', 'Wohnung & Möbel', 'الدار والأثاث', wohnen, wohnenX, { match: 4 }),
  tp('v-einkaufen', 'Einkaufen & Bezahlen', 'التسوق والأداء', einkauf, einkaufX, { match: 5 }),
  tp('v-nomen', 'Wichtige Nomen', 'أسماء مهمة', nomen, nomenX, { match: 4 }),
  tp('v-orte', 'Orte, Dinge & Essen', 'أماكن وأشياء وماكلة', orte, orteX, { match: 4 }),
  tp('v-unterricht', 'Im Unterricht', 'فالقسم', unterr, unterrX, { match: 5 }),
  tp('v-woerter', 'Kleine Wörter', 'كلمات صغيرة', woerter, woerterX, { match: 3 })
];
