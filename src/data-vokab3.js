// Vokabular – batch 3 (last 15 notebook photos). Entries 'de|ar'. Words already in earlier topics are dropped automatically.
var fs = require('fs');
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt, V = L.V, parse = L.parse, table = L.table, gen = L.gen;
function art(a, n, w) { return mc('شنو هو الـ Artikel ديال {{' + n + '}}؟', a, ['der', 'die', 'das'].filter(function (x) { return x !== a; }), '{{' + a + ' ' + n + '}} = ' + w); }
function norm(s) { return s.toLowerCase().replace(/\(.*?\)/g, '').replace(/^(der|die|das|den|sich)\s+/, '').replace(/[?.!,"]/g, '').trim(); }
var seen = {};
['data-vokab.js', 'data-vokab2.js', 'data-l1.js', 'data-l2.js', 'data-l3.js', 'data-l4.js', 'data-essen.js'].forEach(function (f) {
  var t = fs.readFileSync(__dirname + '/' + f, 'utf8'), re = /'((?:[^'\\|]|\\.)+)\|/g, m;
  while ((m = re.exec(t))) m[1].split(' / ').forEach(function (p) { seen[norm(p)] = f; });
});
var dropped = [];
function F(arr) {
  var out = [];
  arr.forEach(function (e) {
    var h = e.split('|')[0], parts = h.split(' / ').map(norm);
    if (parts.some(function (p) { return seen[p]; })) { dropped.push(h + ' ← ' + seen[parts.filter(function (p) { return seen[p]; })[0]]); return; }
    parts.forEach(function (p) { seen[p] = 'v3'; }); out.push(e);
  });
  return parse(out);
}
function tp(id, title, ar, es, extra, o) { return { id: id, sec: V, title: title, ar: ar, n: table(es), q: gen(es, o).concat(extra || []) }; }

var verbenA = F(['schwindeln|يكذب', 'vergleichen|يقارن', 'fehlen|ينقص / يغيب (manquer)', 'bedienen|يسربي (الكليان)', 'erklären|يوضح', 'verkaufen|يبيع', 'zerstören|يدمر', 'übernachten|يبيت', 'unterschreiben|يوقع', 'entdecken|يكتشف', 'anfangen|يبدأ (فعل مفصول)', 'anrufen|يتصل (فعل مفصول)', 'laufen|يجري', 'tragen|يحمل / ينقل / يلبس', 'überzeugen|يقنع', 'suchen|يبحث', 'finden|يجد', 'gewinnen|يربح', 'verlieren|يخسر', 'unterstützen|يدعم', 'spazieren gehen|يتمشى', 'jagen|يصطاد (الحيوانات)', 'fischen / angeln|يصطاد السمك', 'tauchen|يغوص', 'wetten|يراهن', 'teilen|يشارك (publier)', 'bezahlen|payer (يخلص)', 'benutzen / verwenden|يستعمل (utiliser)']);
var verbenB = F(['liefern|livrer (يوصل)', 'dauern|يدوم', 'den Preis handeln|négocier le prix', 'belegen|يحجز', 'verschieben|يأجل', 'abnehmen|réduire (ينقص)', 'zunehmen|augmenter (يزيد)', 'verdauen|يهضم', 'enthalten|يحتوي على', 'erleichtern|يخفف', 'verbessern|améliorer', 'verschlimmern|يزداد سوءا', 'braten|يقلي', 'grillen|يشوي', 'verlangen|demander (يطلب)', 'sich setzen|s\'asseoir (يجلس)', 'senden / schicken|envoyer', 'empfangen / bekommen / kriegen / erhalten|يتلقى (recevoir)', 'loben|يمدح', 'kritisieren|ينتقد', 'bringen|يجيب (جيب لي)', 'holen|يمشي يجيب', 'beobachten|يراقب', 'verführen / locken|يغوي', 'auffallen|يثير الانتباه', 'schlucken|يبلع', 'schwimmen|يعوم', 'übertreiben|يبالغ', 'ertragen|يتحمل', 'genießen|يستمتع', 'sich benehmen / sich verhalten|يتصرف', 'aussterben|ينقرض', 'sterben|mourir (يموت)', 'leben|يعيش', 'verstecken|يخبئ', 'einkaufen|يتسوق', 'fernsehen|يشاهد التلفاز', 'einladen|inviter (يعزم)', 'wiederholen|يكرر', 'anprobieren|يجرب الملابس', 'probieren|يجرب الماكلة', 'ausprobieren|يجرب (expérimenter)', 'gießen|يصب', 'zusammenhängen|مرتبط ب']);
var nomen3 = F(['der Schwindler|الكذاب', 'die Batterie|البطارية', 'die Brille|النظارة', 'der Abfall|النفايات', 'der Fehler|خطأ (عن جهل)', 'das Versehen|خطأ (عن سهو)', 'der Zeuge|الشاهد (die Zeugen = الشهود)', 'der Krieg|الحرب', 'die Wahrheit|الحقيقة', 'die Welt|العالم', 'der Tod|الموت', 'der Junge|الولد', 'das Mädchen|البنت', 'der Abschluss|diplôme (الشهادة)', 'die Zeitung / die Zeitungen|الجريدة / الجرائد', 'die Hausfrau|ربة البيت', 'der Mangel an Magnesium|نقص المغنيزيوم', 'die Nachrichten|الأخبار', 'der Jäger|الصياد', 'der Wettbewerb|المسابقة', 'der Verkäufer / die Verkäuferin|البائع / البائعة', 'der Kunde / die Kundin|الزبون / الزبونة', 'das Geschenk|الهدية', 'die Kreditkarte|بطاقة البنك', 'die Dauer|المدة', 'der Personalausweis|بطاقة التعريف (carte nationale)', 'der Preis|الثمن', 'der Zusammenhang|العلاقة (بين الأشياء)', 'die Beziehung|العلاقة (بين الناس)', 'die Diät|الحمية', 'das Gewicht|الوزن', 'das Übergewicht|surpoids', 'der Teppich|الزربية', 'der Hunger|الجوع', 'das Tribunal / das Gericht|المحكمة', 'die Verdauung|الهضم', 'der Magen|المعدة', 'die Zutaten|المكونات', 'die Umstände|الظروف', 'die Wirtschaft|الاقتصاد (ولكن كتعني حتى مطعم)', 'die Ballaststoffe|les fibres alimentaires', 'die Verstopfung|la constipation', 'der Durchfall|الإسهال', 'das Rezept|الوصفة (طبية / ماكلة)', 'die Sahne|crème fraîche', 'die Kleidung|الملابس', 'die Pommes frites|frites', 'der Absender|المرسل', 'der Empfänger|المستقبل', 'die Verantwortung|المسؤولية', 'die Einladung|الدعوة', 'das Trinkgeld|pourboire', 'die Aufgaben|les tâches (الواجبات)', 'der Senf|la moutarde', 'die Spannung|التوتر / التشويق', 'die Gefahr|الخطر', 'die Anzeige / die Annonce|الإعلان', 'das Vollkornbrot|pain complet', 'die Kirschen|حب الملوك', 'die Gewürze|التوابل', 'das Mehl|الدقيق', 'der Stammkunde|زبون مخلص', 'der Ausweis|البطاقة', 'die Durchsage|إعلان صوتي', 'die Wohngemeinschaft (WG)|colocation', 'der Schluck|الجرعة', 'der Gegensatz|التضاد', 'der Unterschied|الفرق', 'der Widerspruch|التناقض', 'der Teig|العجين', 'die Lücke|الفراغ', 'das Blatt|الورقة', 'die Stufe|الدرجة / المرحلة / المستوى', 'die Schichtarbeit|العمل بالمناوبة', 'die Frühschicht|المناوبة الصباحية', 'die Spätschicht|المناوبة المسائية', 'die Nachtschicht|المناوبة الليلية', 'der Zufall|الصدفة', 'der Schaum|الرغوة', 'die Kanne|الإبريق', 'der Wind|الريح']);
var feste = F(['der Anlass / die Anlässe|المناسبة / المناسبات', 'anlässlich|بمناسبة', 'die Beerdigung|الجنازة', 'die Verlobung|الخطوبة', 'die Hochzeit|العرس', 'die Geburt|الزيادة (الولادة)', 'die Taufe|السبوع', 'der Geburtstag|عيد الميلاد', 'der Frauentag|عيد المرأة', 'der Muttertag|عيد الأم', 'der Stern|النجم', 'der Himmel|السماء', 'der Mond|القمر', 'der Halbmond|الهلال', 'die Sonne|الشمس', 'Ich bin eingeladen|أنا معروض (مدعو)', 'Ich war eingeladen|كنت معروض (مدعو)', 'Ich lade dich zu meiner Hochzeit ein|كنعزمك لعرسي', 'Das ist eine Einladung zu ...|هذه دعوة إلى ...']);
var adj3 = F(['kaputt|معطل (خاسر)', 'leer|خاوي', 'voll|عامر', 'lustig|مضحك', 'langweilig|ممل', 'respektlos|وقح', 'humorlos|عبوس (بلا مزاح)', 'gegenseitig|متبادل', 'arbeitslos|عاطل', 'überladen|charger (مثقل)', 'überzeugt|مقتنع', 'tot|ميت', 'verboten|ممنوع', 'gefährlich|خطير', 'anspruchsvoll|متطلب (= schwer)', 'geizig|بخيل', 'großzügig|كريم', 'günstig|رخيص', 'schlimm|grave (سيء)', 'reich|غني', 'arm|فقير', 'erträglich|supportable (محتمل)', 'unerträglich|insupportable (ما كيتحملش)', 'üblich|normal (عادي)', 'umweltfreundlich|صديق البيئة', 'umweltschädlich|مضر بالبيئة', 'möglich|ممكن', 'unmöglich|مستحيل', 'berühmt|مشهور', 'bekannt|معروف', 'unbekannt|مجهول', 'pleite|مفلس', 'stolz|فخور', 'windig|عاصف', 'wild|بري', 'sauber|نظيف', 'verschiedene|مختلف / متنوع', 'manche / einige|بعض', 'sofort|حالا', 'gern|بكل سرور (كيفضل)', 'außerhalb|خارج', 'innerhalb|داخل', 'trotzdem|malgré ça', 'überhaupt nicht|pas du tout', 'weltweit|فالعالم كامل', 'überall auf der Welt|فكل بلاصة فالعالم', 'je nach|على حسب', 'entweder ... oder|إما ... أو', 'weder ... noch|لا ... ولا', 'nicht ... sondern|ماشي ... بل', 'dann|من بعد (زمنيا) / إذن (شرط)', 'wenn|إذا / ملي', 'zum Glück|heureusement', 'ehrlich gesagt|بصراحة', 'der Wind|الريح']);
var saetze = F(['Was ist los?|آش واقع؟', 'Wenn Sie wollen ...|إذا بغيتي ...', 'Die Batterie ist leer|البطارية خاوية', 'Mein Magen knurrt|كرشي كتقرقر', 'Ich glaube nicht|ما كنظنش', 'Können wir an der Aktivität teilnehmen?|واش نقدرو نشاركو فالنشاط؟', 'Der Krieg zerstört die Welt|الحرب كتدمر العالم', 'Ich bin überzeugt|أنا مقتنع', 'Darf ich bitte durch?|واش نقدر نعدي من فضلك؟', 'Schade|dommage', 'Wie kann ich Ihnen helfen?|كيفاش نقدر نعاونك؟', 'Ich suche ...|كنقلب على ...', 'Ich brauche ...|كنحتاج ...', 'Haben Sie das Angebot?|واش عندكم هاد العرض؟', 'Haben Sie die Lieferung?|واش كاين التوصيل؟', 'Als Geschenk|comme cadeau', 'Mit Kreditkarte|بالبطاقة البنكية', 'Ihre Karte ist gesperrt|البطاقة ديالك محظورة', 'Ich kann es Ihnen leider nicht versprechen|للأسف ما نقدرش نوعدك', 'Der Teppich ist sauber|الزربية نقية', 'Ich habe einen großen Hunger|عندي جوع كبير', 'Ich möchte abnehmen|بغيت ننقص الوزن', 'Machen Sie sich keine Umstände|لا تكلف نفسك', 'Ich wiederhole|غنعاود', 'Der Kellner schreibt die Bestellung auf|النادل كيكتب الطلبية', 'Nein, heute auf meine Rechnung|لا، اليوم على حسابي', 'Sie übertreiben|كتبالغ', 'Was fällt Ihnen auf?|آش لفت انتباهك؟', 'Ich habe mich verschluckt|شرقت', 'Es gibt ...?|واش كاين ...؟', 'Was für ein Zufall!|يا للصدفة!', 'Ich bin ein Jahr älter als Ahmed|أنا كبر من أحمد بعام', 'Ich bin stolz auf dich|أنا فخور بك', 'Was bekommen Sie?|شنو بغيتي؟', 'Morgen früh|غدا الصباح بكري']);

function mk(id, title, ar, es, o, X) { return tp(id, title, ar, es, X || [], o); }
var nomX = [
  art('der', 'Krieg', 'الحرب'), art('der', 'Senf', 'la moutarde'), art('die', 'Gefahr', 'الخطر'), art('der', 'Preis', 'الثمن'), art('die', 'Brille', 'النظارة'), art('die', 'Batterie', 'البطارية'), art('der', 'Abfall', 'النفايات'), art('der', 'Teig', 'العجين'), art('der', 'Zufall', 'الصدفة'), art('der', 'Unterschied', 'الفرق'),
  mc('شنو هو الجمع ديال {{der Zeuge}} (الشاهد)؟', 'die Zeugen', ['die Zeuge', 'die Zeugs', 'die Zeugin'], '{{die Zeugen}} = الشهود.'),
  mc('{{die Beziehung}} و {{der Zusammenhang}}: شنو الفرق؟', 'Beziehung بين الناس، Zusammenhang بين الأشياء', ['الاثنين بين الناس', 'الاثنين بين الأشياء', 'Beziehung بين الأشياء، Zusammenhang بين الناس'], '{{die Beziehung}} = العلاقة بين الأشخاص. {{der Zusammenhang}} = العلاقة بين الأشياء.'),
  mc('الراجل خدام ف الليل. شنو كيدير؟', 'die Nachtschicht', ['die Frühschicht', 'die Spätschicht', 'der Zufall'], '{{die Nachtschicht}} = المناوبة الليلية، {{die Frühschicht}} = الصباحية، {{die Spätschicht}} = المسائية.'),
  tf('{{die Frühschicht}} = المناوبة المسائية.', false, '{{Frühschicht}} = الصباحية. {{Spätschicht}} = المسائية.'),
  tf('{{Der Schwindler}} هو الكذاب.', true, '{{der Schwindler}} = الكذاب، {{schwindeln}} = يكذب.'),
  tf('{{Das Blatt}} = الورقة.', true, '{{das Blatt}} = الورقة.')
];
var verbX = [
  mc('شنو هو عكس {{gewinnen}}؟', 'verlieren', ['finden', 'bringen', 'holen'], '{{gewinnen}} = يربح ≠ {{verlieren}} = يخسر.'),
  mc('{{bringen}} و {{holen}}: شنو كيعني {{holen}}؟', 'يمشي يجيب', ['يعطي', 'يبيع', 'يخلص'], '{{holen}} = تمشي وتجيب شي حاجة. {{bringen}} = تجيبها ليه.'),
  mc('شنو لي كتستعمل ملي كتجرب الملابس؟', 'anprobieren', ['probieren', 'anrufen', 'einkaufen'], '{{probieren}} = جرب الماكلة. {{anprobieren}} = جرب الملابس.'),
  tf('{{schwimmen}} = يغوص.', false, '{{schwimmen}} = يعوم. {{tauchen}} = يغوص.'),
  fl('Der Krieg ___ die Welt. (كيدمر)', 'zerstört', '{{zerstören}} ← {{er zerstört}}.', 'z...'),
  fl('Ich ___ dich an. (كنتصل بيك)', 'rufe', '{{anrufen}} ← {{ich rufe ... an}}، الفعل مفصول.', 'r...')
];
var adjX = [
  mc('شنو هو عكس {{leer}}؟', 'voll', ['lustig', 'kaputt', 'sauber'], '{{leer}} = خاوي ≠ {{voll}} = عامر.'),
  mc('شنو هو عكس {{großzügig}}؟', 'geizig', ['günstig', 'lustig', 'leer'], '{{großzügig}} = كريم ≠ {{geizig}} = بخيل.'),
  mc('شنو هو عكس {{möglich}}؟', 'unmöglich', ['überzeugt', 'verboten', 'üblich'], '{{möglich}} ≠ {{unmöglich}}.'),
  mc('شنو هو عكس {{umweltfreundlich}}؟', 'umweltschädlich', ['unmöglich', 'respektlos', 'humorlos'], '{{umweltfreundlich}} = صديق البيئة ≠ {{umweltschädlich}} = مضر بالبيئة.'),
  mc('شنو هو عكس {{innerhalb}}؟', 'außerhalb', ['überall', 'sofort', 'leer'], '{{innerhalb}} = داخل ≠ {{außerhalb}} = خارج.'),
  tf('{{voll}} = خاوي.', false, '{{voll}} = عامر. {{leer}} = خاوي.')
];
var satzX = [
  fl('Mein Magen ___. (كيقرقر)', 'knurrt', '{{Mein Magen knurrt}}.', 'k...'),
  od(['Was', 'ist', 'los?'], '{{Was ist los?}} = آش واقع؟'),
  od(['Der', 'Krieg', 'zerstört', 'die', 'Welt.'], '{{Der Krieg zerstört die Welt}} = الحرب كتدمر العالم.'),
  od(['Ich', 'bin', 'ein', 'Jahr', 'älter', 'als', 'Ahmed.'], '{{Ich bin ein Jahr älter als Ahmed}} = أنا كبر من أحمد بعام.')
];
if (process.env.V3DEBUG) { console.log('DROPPED', dropped.length); ['verbenA','verbenB','nomen3','adj3','saetze'].forEach(function (k) { console.log(k, JSON.stringify(({verbenA:verbenA,verbenB:verbenB,nomen3:nomen3,adj3:adj3,saetze:saetze})[k].map(function (e) { return e.de + '|' + e.ar; }))); }); }
module.exports = [
  tp('v3-verben', 'Verben III', 'أفعال 3', verbenA.concat(verbenB), verbX, { match: 7 }),
  tp('v3-nomen', 'Nomen III', 'أسماء 3', nomen3, nomX, { match: 8 }),
  tp('v3-adjektive', 'Adjektive & Gegensätze III', 'صفات وأضداد 3', adj3, adjX, { match: 6 }),
  (function (r) { L.setSeed(1698099104); return r; })(tp('v3-saetze', 'Sätze & Ausdrücke III', 'جمل وتعابير 3', saetze, satzX, { match: 5 }))
];
