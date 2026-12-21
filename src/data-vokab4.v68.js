// Vokabular – batch 4 (8 notebook photos, Dec 7). Entries 'de|ar'. Words already in earlier topics are dropped automatically.
var fs = require('fs');
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt, V = L.V, parse = L.parse, table = L.table, gen = L.gen;
function art(a, n, w) { return mc('شنو هو الـ Artikel ديال {{' + n + '}}؟', a, ['der', 'die', 'das'].filter(function (x) { return x !== a; }), '{{' + a + ' ' + n + '}} = ' + w); }
function norm(s) { return s.toLowerCase().replace(/\(.*?\)/g, '').replace(/^(der|die|das|den|sich)\s+/, '').replace(/[?.!,"]/g, '').trim(); }
var seen = {};
['data-vokab.js', 'data-vokab2.js', 'data-vokab3.js', 'data-l1.js', 'data-l2.js', 'data-l3.js', 'data-l4.js', 'data-essen.js'].forEach(function (f) {
  var t = fs.readFileSync(__dirname + '/' + f, 'utf8'), re = /'((?:[^'\\|]|\\.)+)\|/g, m;
  while ((m = re.exec(t))) m[1].split(' / ').forEach(function (p) { seen[norm(p)] = f; });
});
var dropped = [];
function F(arr) {
  var out = [];
  arr.forEach(function (e) {
    var h = e.split('|')[0], parts = h.split(' / ').map(norm);
    if (parts.some(function (p) { return seen[p]; })) { dropped.push(h + ' <- ' + seen[parts.filter(function (p) { return seen[p]; })[0]]); return; }
    parts.forEach(function (p) { seen[p] = 'v4'; }); out.push(e);
  });
  return parse(out);
}
function tp(id, title, ar, es, extra, o) { return { id: id, sec: V, title: title, ar: ar, n: table(es), q: gen(es, o).concat(extra || []) }; }

var verben = F(['aufhören|يوقف (وقف كلشي)', 'wechseln|يبدل', 'schmecken|يتذوق', 'ausgeben|ينفق', 'ablehnen|يرفض', 'absagen|يلغي (غالبا يلغي موعدا)', 'zusagen|يوافق', 'annehmen|يقبل', 'akzeptieren|يتقبل', 'wecken|يوقظ', 'klingeln|يرن', 'pauschalisieren|يعمم (سلبي)', 'verallgemeinern|يعمم (إيجابي)', 'anfangen / beginnen / starten|يبدأ', 'klauen|يسرق', 'verfassen|rédiger (يكتب)', 'erreichen|يصل (لهدف)', 'durchhalten|يصمد', 'aufgeben|يستسلم', 'durchfallen|يسقط فالامتحان', 'bestehen aus|يتكون من', 'bestehen|ينجح فالامتحان', 'einsetzen|exploiter / utiliser (يستغل شي حاجة)', 'wünschen|يتمنى', 'zählen|يحسب', 'vorhaben|ينوي', 'verbringen|يقضي', 'tanzen|يرقص', 'unternehmen|Aktivität machen (يقوم بنشاط)', 'aufgehen|يشرق', 'untergehen|يغرب', 'abfahren|ينطلق (يغادر)', 'behandeln|يعالج', 'beleidigen|يسب / يهين', 'bekommen|recevoir (يحصل على)', 'schnarchen|يشخر', 'schlagen|يضرب', 'feiern|يحتفل', 'gähnen|يتثاءب', 'meistern|يتقن', 'beherrschen|يتقن (اللغة) / يسيطر', 'los werden|يتخلص من شي واحد (كتفاداه) أو من شي حاجة (se débarrasser)', 'vereinbaren|يوفق بين (يجمع)', 'bleiben|يبقى', 'aufstehen|ينوض', 'rufen|ينادي باسم / ينادي للصلاة (الأذان) / يطالب ب', 'losfahren|ينطلق (غالبا مع ضمير: ich fahre los)', 'telefonieren mit|يتكلم مع (فالهاتف)']);
var nomen = F(['der Sinn|المعنى', 'die Sinne|الحواس', 'die Pauschale|forfait', 'die Ausgaben|النفقات', 'das Tier / die Tiere|الحيوان / الحيوانات', 'das Haustier|الحيوان الأليف', 'das Wildtier|الحيوان البري', 'der Schalter|le guichet', 'die Schlange|الطابور / الصف / الأفعى', 'der Wecker|المنبه', 'Ton und Bild|صوت وصورة', 'der Urlaub|congé (عطلة)', 'die Ferien|العطل المدرسية', 'die Fähigkeit|القدرة', 'das Tor|هدف كرة القدم', 'die Mahnung|الإنذار', 'die Störung|الإزعاج', 'die Bar / die Kneipe|البار (la boîte)', 'die Zuschauer|المشاهدون', 'die Zuhörer|المستمعون', 'die Leser|القراء', 'das Kino|السينما', 'der Moderator|المذيع (المقدم)', 'die Feier|الحفلة', 'der Angsthase|الخواف', 'das Schnarchen|الشخير', 'die Durchsage|إعلان صوتي', 'die Übung|التمرين', 'die Postkarte|بطاقة بريدية', 'die Ansichtskarte|بطاقة بريدية مع صورة', 'das Kennzeichen|الرمز (العلامة)', 'die Meinung|الرأي', 'der Ausflug|نزهة / رحلة', 'der Flug|le vol (رحلة بالطائرة)', 'der Aufzug|المصعد', 'die Neugier|الفضول', 'der Wunsch|الأمنية', 'das Unternehmen|الشركة / المقاولة', 'die Firma|الشركة', 'der Freund|الصديق / الحبيب', 'das Datum|التاريخ', 'die Mehrheit|الأغلبية', 'die Minderheit|الأقلية', 'die Beleidigung|الإهانة (السب)', 'die Entscheidung|القرار', 'der Vorschlag|الاقتراح', 'das Angebot|العرض']);
nomen = nomen.concat(parse(['das Schnarchen|الشخير', 'das Ziel|الهدف']));
var adj = F(['verwirrt|مشوش (حاير)', 'unsicher|متردد', 'leise|بهدوء', 'davon|بخصوص ذلك', 'darunter|من بينهم (ضمنهم)', 'neugierig|فضولي', 'nett|لطيف', 'unfreundlich / gemein|غير ودود / لئيم', 'herrlich|رائع', 'bescheiden|متواضع', 'hochmütig|متكبر', 'eingebildet|مغرور', 'gebildet|مثقف', 'teilweise|جزئيا', 'außer|à part', 'halt|nur (فقط)', 'wegen|بسبب', 'gegen|ضد / حوالي (مع الوقت)', 'unterwegs|خارج (فالطريق)', 'vorbei|يتجاوز / يدوز', 'und zwar|تحديدا (اللي هو)', 'über Nacht|بين ليلة وضحاها', 'im Voraus|مسبقا']);
var saetze = F(['Wie viel Zeit haben Sie?|كم من الوقت لديك؟', 'Denn ich sehe ein Schild|لأنني أرى لافتة (إشارة)', 'Ich nehme deine Idee an|أنا أقبل فكرتك', 'Ich nehme deine Einladung an|أنا أقبل دعوتك', 'Ich nehme deinen Vorschlag an|أنا أقبل اقتراحك', 'Ich akzeptiere deine Meinung|أنا أقبل رأيك', 'Ich akzeptiere deine Entscheidung|أنا أقبل قرارك', 'Ich sage zu|أنا موافق', 'Ich sage die Einladung ab|أعتذر عن قبول الدعوة', 'Ich muss leider absagen|للأسف خاصني نعتذر', 'Ich lehne deine Idee ab|أنا أرفض فكرتك', 'Ich lehne dein Angebot ab|أنا أرفض عرضك', 'Sie müssen nicht pauschalisieren|ما خاصكش تعمم', 'Seit dem Anfang|منذ البداية', 'Bezüglich Ihrer Frage|concernant votre question', 'Die Welt geht nicht unter|ماشي نهاية العالم', 'Das bedeutet mir viel|هذا يعني لي الكثير', 'Das ist nur Bla-Bla|هادي غير ثرثرة', 'Gott sei Dank|الحمد لله', 'Sie sind eingeladen auf eine Feier|أنتم مدعوون لحفلة', 'Ich bin verwirrt|أنا مشوش (حاير)', 'Ich bin unsicher|أنا متردد', 'Samira am Apparat|سميرة على الهاتف', 'Machen Sie sich keine Sorgen|لا تقلق (ما تدير فراسك والو)', 'Ich setze das Wort ein|أنا أستعمل الكلمة', 'Ich zähle bis zehn|أنا أعد حتى 10', 'Was ist deine Meinung?|ما هو رأيك؟', 'D ist das Kennzeichen von Deutschland|D هو رمز ألمانيا', 'Ich verbringe den Tag zu Hause|أقضي اليوم في المنزل', 'Ich tanze nicht gern|ما كيعجبنيش الرقص', 'Ich erzähle über Deutschland|كنحكي حول ألمانيا', 'Im Text erzählt Ahmad über seinen Urlaub in Spanien|في النص يحكي أحمد حول عطلته في إسبانيا', 'Ich stehe gegen 9 Uhr auf|كنوض حوالي 9', 'Das Wetter ist herrlich|الطقس رائع', 'Wir sagen das schon|راه حنا ديجا كنقولو هاد الهضرة', 'Er wird Ahmad los|بغى يتخلص من أحمد (يفك منو)', 'Ich komme gleich an|راني قريب نوصل', 'Sie telefonieren miteinander|كيهضرو مع بعضياتهم فالهاتف', 'Ich rufe Ahmad an|كنتصل بأحمد (anrufen)', 'Ich telefoniere mit Ahmad|كنهضر مع أحمد فالهاتف (telefonieren mit)', 'Ich weiß nichts davon|أنا ما عرفت والو بخصوص ذلك', 'Viele Leute, darunter Kinder|بزاف د الناس، من بينهم أطفال', 'Übung macht den Meister|التمرين كيصنع المايستر', 'Das Schnarchen ist laut|الشخير مرتفع', 'Ich fahre jetzt los|غننطلق دابا', 'Ich verbringe Urlaub in Spanien|كنقضي العطلة فإسبانيا', 'Das ist aber gemein|حرام عليك (غير بيناتنا الأصحاب، بالضحك)', 'Wie gemein|شحال قاسحة', 'Ich schreibe einen Brief an Ahmed|أنا أكتب رسالة لأحمد', 'Frauen sind in der Lage, Familie und Karriere zu vereinbaren|النساء قادرين على الجمع بين العائلة والعمل', 'Ich kann Studium und Arbeit vereinbaren|أنا أستطيع التوفيق بين الدراسة والعمل', 'Ich stimme dir teilweise zu|كنتفق معك جزئيا', 'Ich kann leider morgen nicht kommen, ich habe einen Termin beim Arzt|للأسف غدا ما نقدرش نجي، عندي موعد عند الطبيب', 'Danke im Voraus|شكرا مسبقا', 'Heute auf meinen Nacken|اليوم على حسابي', 'Darf ich bitte vorbei?|واش ممكن ندوز من فضلك؟', 'Ich habe nicht genug Geld|ما عنديش المال الكافي', 'Am Donnerstag geht Ahmad mit Mohammad um 9 Uhr schwimmen|يوم الخميس أحمد ومحمد يذهبان للسباحة الساعة 9', 'Er hat am Freitag frei|عنده عطلة نهار الجمعة', 'Wie schreibt man das Wort ...?|كيفاش كنكتبو كلمة ...؟', 'Was unternehmen Sie am Wochenende?|شنو كدير فالويكاند؟', 'Ich bin unterwegs|راني خارج', 'Ich bin auf dem Weg nach Hause|راني فالطريق للدار', 'Die Sonne geht auf|الشمس كتشرق', 'Die Sonne geht unter|الشمس كتغرب', 'Die Übung ist auf der Seite ...|التمرين في الصفحة ...', 'Wir haben noch eine Übung auf der Seite Nummer 100|عندنا تمرين آخر في الصفحة 100', 'Lektion Nummer vier behandelt die Zeit|الدرس الرابع يعالج الوقت', 'Der Bus fährt um 7:00 Uhr ab|الحافلة تنطلق على الساعة 7:00', 'Er ist bescheiden|هو متواضع']);

var verbX = [
  mc('شنو هو عكس {{ablehnen}}؟', 'annehmen', ['durchfallen', 'aufgeben', 'wecken'], '{{ablehnen}} = يرفض ≠ {{annehmen}} = يقبل.'),
  mc('شنو هو عكس {{aufgeben}}؟', 'durchhalten', ['ablehnen', 'klauen', 'zählen'], '{{aufgeben}} = يستسلم ≠ {{durchhalten}} = يصمد.'),
  mc('شنو هو عكس {{aufgehen}} (الشمس)؟', 'untergehen', ['bleiben', 'abfahren', 'feiern'], '{{aufgehen}} = يشرق ≠ {{untergehen}} = يغرب.'),
  mc('شنو هو عكس {{zusagen}}؟', 'absagen', ['annehmen', 'bestehen', 'wünschen'], '{{zusagen}} = يوافق ≠ {{absagen}} = يعتذر.'),
  mc('شنو هو عكس {{durchfallen}}؟', 'bestehen', ['schlagen', 'vorhaben', 'erreichen'], '{{durchfallen}} = يسقط ≠ {{bestehen}} = ينجح فالامتحان.'),
  tf('{{durchfallen}} = ينجح فالامتحان.', false, '{{durchfallen}} = يسقط. {{bestehen}} = ينجح.'),
  tf('{{klauen}} = يسرق.', true, '{{klauen}} = يسرق.'),
  fl('Die Sonne geht ___. (كتغرب)', 'unter', '{{untergehen}} ← {{die Sonne geht unter}}.', 'u...'),
  fl('Ich ___ deine Einladung an. (كنقبل)', 'nehme', '{{annehmen}} ← {{ich nehme ... an}}، الفعل مفصول.', 'n...'),
  fl('Ich ___ dein Angebot ab. (كنرفض)', 'lehne', '{{ablehnen}} ← {{ich lehne ... ab}}.', 'l...'),
  od(['Die', 'Sonne', 'geht', 'auf.'], '{{Die Sonne geht auf}} = الشمس كتشرق.'),
  od(['Ich', 'lehne', 'dein', 'Angebot', 'ab.'], '{{Ich lehne dein Angebot ab}} = أنا أرفض عرضك.')
];
var nomX = [
  art('der', 'Sinn', 'المعنى'), art('die', 'Pauschale', 'forfait'), art('der', 'Schalter', 'le guichet'), art('der', 'Wecker', 'المنبه'), art('der', 'Urlaub', 'عطلة'), art('die', 'Fähigkeit', 'القدرة'), art('das', 'Tor', 'الهدف'), art('die', 'Mahnung', 'الإنذار'), art('die', 'Störung', 'الإزعاج'), art('das', 'Kino', 'السينما'), art('die', 'Feier', 'الحفلة'), art('die', 'Übung', 'التمرين'), art('die', 'Meinung', 'الرأي'), art('der', 'Ausflug', 'النزهة'), art('der', 'Aufzug', 'المصعد'), art('die', 'Neugier', 'الفضول'), art('der', 'Wunsch', 'الأمنية'), art('das', 'Unternehmen', 'الشركة'), art('die', 'Mehrheit', 'الأغلبية'), art('die', 'Beleidigung', 'الإهانة'), art('das', 'Datum', 'التاريخ'),
  mc('شنو هو عكس {{die Mehrheit}}؟', 'die Minderheit', ['die Meinung', 'die Feier', 'die Firma'], '{{die Mehrheit}} = الأغلبية ≠ {{die Minderheit}} = الأقلية.'),
  mc('{{der Ausflug}} و {{der Flug}}: شنو الفرق؟', 'Ausflug نزهة، Flug رحلة بالطائرة', ['الاثنين نزهة', 'الاثنين رحلة بالطائرة', 'Ausflug رحلة بالطائرة، Flug نزهة'], '{{der Ausflug}} = نزهة. {{der Flug}} = رحلة بالطائرة.'),
  mc('شنو كيفرق {{das Haustier}} من {{das Wildtier}}؟', 'Haustier أليف، Wildtier بري', ['الاثنين أليف', 'الاثنين بري', 'Haustier بري، Wildtier أليف'], '{{das Haustier}} = الحيوان الأليف، {{das Wildtier}} = الحيوان البري.'),
  mc('واحد كيتسنى فالصف عند الشباك. شنو كيتسنى فيه؟', 'die Schlange', ['der Aufzug', 'das Tor', 'die Bar'], '{{die Schlange}} = الصف (وفيها معنى آخر: أفعى).'),
  tf('{{die Bar}} و {{die Kneipe}} بمعنى واحد (البار).', true, '{{die Bar}} = {{die Kneipe}}.'),
  tf('{{der Wecker}} هو المنبه.', true, '{{der Wecker}} = المنبه، {{wecken}} = يوقظ.')
];
var adjX = [
  mc('شنو هو عكس {{bescheiden}}؟', 'hochmütig', ['nett', 'verwirrt', 'herrlich'], '{{bescheiden}} = متواضع ≠ {{hochmütig}} = متكبر.'),
  mc('شنو هو عكس {{nett}}؟', 'unfreundlich', ['gebildet', 'neugierig', 'herrlich'], '{{nett}} = لطيف ≠ {{unfreundlich}} = غير ودود.'),
  mc('{{unsicher}} = ؟', 'متردد', ['مثقف', 'فضولي', 'متواضع'], '{{unsicher}} = متردد (ماشي متأكد).'),
  tf('{{gebildet}} = مغرور.', false, '{{gebildet}} = مثقف. {{eingebildet}} = مغرور.'),
  tf('{{herrlich}} = رائع.', true, '{{herrlich}} = رائع.'),
  fl('Das Wetter ist ___. (رائع)', 'herrlich', '{{Das Wetter ist herrlich}}.', 'h...')
];
var satzX = [
  od(['Danke', 'im', 'Voraus.'], '{{Danke im Voraus}} = شكرا مسبقا.'),
  od(['Ich', 'nehme', 'deine', 'Einladung', 'an.'], '{{Ich nehme deine Einladung an}} = أنا أقبل دعوتك.'),
  od(['Das', 'Wetter', 'ist', 'herrlich.'], '{{Das Wetter ist herrlich}} = الطقس رائع.'),
  od(['Wie', 'viel', 'Zeit', 'haben', 'Sie?'], '{{Wie viel Zeit haben Sie?}} = كم من الوقت لديك؟'),
  fl('Ich stehe ___ 9 Uhr auf. (حوالي)', 'gegen', '{{gegen}} + وقت = حوالي.', 'g...'),
  fl('Ich bin auf dem ___ nach Hause. (فالطريق)', 'Weg', '{{der Weg}} = الطريق.', 'W...'),
  mc('شنو كنقولو ملي كنتشكرو مسبقا؟', 'Danke im Voraus', ['Gott sei Dank', 'Ich sage zu', 'Wie gemein'], '{{Danke im Voraus}} = شكرا مسبقا. {{Gott sei Dank}} = الحمد لله.')
];
if (process.env.V4DEBUG) { console.log('DROPPED', dropped.length, dropped.join(' ; ')); console.log('kept', verben.length, nomen.length, adj.length, saetze.length); }
module.exports = [
  tp('v4-verben', 'Verben IV', 'أفعال 4', verben, verbX, { match: 5 }),
  tp('v4-nomen', 'Nomen IV', 'أسماء 4', nomen, nomX, { match: 6 }),
  tp('v4-adjektive', 'Adjektive & Kleine Wörter IV', 'صفات وكلمات صغيرة 4', adj, adjX, { match: 3 }),
  tp('v4-saetze', 'Sätze & Ausdrücke IV', 'جمل وتعابير 4', saetze, satzX, { match: 5 })
];
