// Vokabular – batch 2 (notebook pages 11-20). Entries 'de|ar'.
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt, V = L.V, parse = L.parse, table = L.table, gen = L.gen, distract = L.distract, shuf = L.shuf;
function art(a, n, w) { return mc('شنو هو الـ Artikel ديال {{' + n + '}}؟', a, ['der', 'die', 'das'].filter(function (x) { return x !== a; }), '{{' + a + ' ' + n + '}} = ' + w); }
function tp(id, title, ar, es, extra, o) { return { id: id, sec: V, title: title, ar: ar, n: table(es), q: gen(es, o).concat(extra || []) }; }

var resto = parse(['die Vorspeise|المقبلات', 'die Hauptspeise|الطبق الرئيسي', 'der Nachtisch|dessert (الحلوى)', 'die Speise / das Gericht|الطبق (Gericht = ماشي غير الماكلة، كتعني حتى المحكمة)', 'die Speisekarte / das Speisemenü|menu', 'das Restaurant / der Gasthof|المطعم', 'das Gasthaus|دار الضيافة', 'der Kellner / Herr Ober|النادل (سي السرباي)', 'der Gast (die Gäste)|الضيف (الضيوف)', 'bestellen|يطلب', 'die Bestellung|الطلبية', 'aufschreiben|يقيد (يكتب)', 'Ich möchte bestellen|بغيت نكومندي', 'Was möchten Sie trinken?|شنو بغيتي تشرب؟', 'Mach bitte schnell|دير بالزربة', 'Sonst noch etwas?|هل هناك شيء آخر؟', 'Zum Hieressen oder zum Mitnehmen?|تاكل هنا ولا تديه معاك؟', 'Geht das?|ça marche؟', 'Ich möchte bitte bezahlen|بغيت نخلص', 'Stimmt so|خلي الباقي', 'das Trinkgeld|pourboire', 'Was bekommen Sie?|آش بغيتي؟ (شنو غتاخد؟)', 'Nein, heute auf meine Rechnung|لا، اليوم على حسابي', 'Machen Sie sich keine Umstände|لا تكلف نفسك', 'der Stammkunde|زبون مخلص']);
var restoX = [
  mc('الأكلة لي كتجي قبل الطبق الرئيسي هي...؟', 'die Vorspeise', ['der Nachtisch', 'das Trinkgeld', 'die Rechnung'], '{{die Vorspeise}} = المقبلات (قبل)، {{der Nachtisch}} = dessert (من بعد).'),
  mc('شنو كتطلب فالأخير باش تحلي؟', 'der Nachtisch', ['die Vorspeise', 'die Hauptspeise', 'der Kellner'], '{{der Nachtisch}} = الحلوى.'),
  mc('شكون لي كيجيب ليك الماكلة فالمطعم؟', 'der Kellner', ['der Gast', 'der Stammkunde', 'der Jäger'], '{{der Kellner}} = النادل. كيتنادى عليه {{Herr Ober}}.'),
  mc('شكون لي كيجي للمطعم باش ياكل؟', 'der Gast', ['der Kellner', 'der Bettler', 'der Absender'], '{{der Gast}} = الضيف (الزبون)، الجمع {{die Gäste}}.'),
  mc('بغيتي تنادي النادل. شنو كتقول؟', 'Herr Ober!', ['Herr Müller!', 'Frau Kellner!', 'Guten Tag, Chef!'], '{{Herr Ober}} = سي السرباي.'),
  mc('النادل سولك: {{Zum Hieressen oder zum Mitnehmen?}}. شنو معناها؟', 'تاكل هنا ولا تديه معاك؟', ['شحال غادي تخلص؟', 'شنو بغيتي تشرب؟', 'واش بغيتي شي حاجة أخرى؟'], '{{hier essen}} = ياكل هنا، {{zum Mitnehmen}} = باش تديه معاك.'),
  mc('بغيتي تخلص الحساب. شنو كتقول؟', 'Ich möchte bitte bezahlen', ['Ich möchte bestellen', 'Sonst noch etwas?', 'Mach bitte schnell'], '{{bezahlen}} = يخلص.'),
  mc('خلصتي وبغيتي النادل ياخد الباقي. شنو كتقول؟', 'Stimmt so', ['Geht das?', 'Mach bitte schnell', 'Was bekommen Sie?'], '{{Stimmt so}} = خلي الباقي (das Trinkgeld = pourboire).'),
  mc('النادل سولك: {{Sonst noch etwas?}}. شنو معناها؟', 'واش بغيتي شي حاجة أخرى؟', ['واش كتخلص؟', 'واش مستعجل؟', 'واش بغيتي تمشي؟'], '{{Sonst noch etwas?}} = هل هناك شيء آخر؟'),
  mc('صاحبك بغا يخلص عليك: "لا، اليوم على حسابي". شنو قال؟', 'Nein, heute auf meine Rechnung', ['Stimmt so', 'Geht das?', 'Ich wiederhole'], '{{auf meine Rechnung}} = على حسابي.'),
  mc('شنو الكلمة المختلفة؟', 'der Nachtisch', ['der Kellner', 'der Gast', 'der Stammkunde'], 'الأشخاص: Kellner, Gast, Stammkunde. {{der Nachtisch}} = ماكلة.'),
  mc('{{Machen Sie sich keine Umstände}} كتقولها ملي...؟', 'بغيتي شي حد ما يتعبش راسو', ['بغيتي تطلب الماكلة', 'بغيتي تخلص', 'بغيتي تمشي'], '{{keine Umstände}} = لا تكلف نفسك.'),
  tf('{{der Stammkunde}} هو الزبون المخلص (اللي كيجي دايما).', true, '{{der Stammkunde}} = زبون مخلص.'),
  tf('{{die Hauptspeise}} كتجي قبل {{die Vorspeise}}.', false, '{{Vorspeise}} (المقبلات) أولا، ثم {{Hauptspeise}} (الطبق الرئيسي)، ثم {{Nachtisch}}.'),
  fl('Der Kellner ___ die Bestellung auf. (يقيد)', 'schreibt', '{{aufschreiben}} ← {{er schreibt ... auf}}. هنا الفعل مفصول: الكلمة {{auf}} كتمشي للآخر.', 'schreiben'),
  fl('Ich möchte ___. (نكومندي)', 'bestellen', '{{Ich möchte bestellen}}', 'b...'),
  fl('Was ___ Sie? (آش بغيتي - غتاخد)', 'bekommen', '{{Was bekommen Sie?}}', 'b...'),
  od(['Ich', 'möchte', 'bitte', 'bezahlen.'], '{{Ich möchte bitte bezahlen}} = بغيت نخلص.'),
  od(['Was', 'möchten', 'Sie', 'trinken?'], '{{Was möchten Sie trinken?}} = شنو بغيتي تشرب؟')
];
var essen = parse(['die Zutaten|المقادير', 'das Rezept|الوصفة', 'die Sahne|crème fraîche', 'der Schinken|اللحم الخنزير المدخن (jambon)', 'das Vollkornbrot|pain complet', 'die Kirschen|حب الملوك', 'die Gewürze|التوابل', 'das Mehl|الدقيق', 'die Pommes frites|frites (البطاطا المقلية)', 'das Obst / die Früchte|الفواكه', 'der Geschmack|le goût (الذوق)', 'süß|حلو', 'salzig|مالح', 'bitter|مر', 'sauer|حامض', 'hart|صلب (قاسح)', 'braten|يقلي', 'grillen|يشوي', 'wild|بري', 'warm machen|يسخن', 'probieren|يجرب (الماكلة)', 'ausprobieren|يجرب (essayer)', 'der Schaum|الكشكوشة (الرغوة)', 'die Kanne|الإبريق', 'gießen|يصب / يسكب', 'genießen|يستمتع', 'das Pfund (500 g)|نص كيلو', 'die Flasche Wasser|قرعة د الما', 'die Kiste Wasser|صندوق د الما', 'die Packung Kaffee|علبة (كارطون) د القهوة', 'die Dose Cola|canette د الكولا', 'das Stück Kuchen|morceau د الحلوى', 'der Becher Tee|كوب د الأتاي', 'das Glas Honig|قرعة (زجاج) د العسل']);
var essenX = [
  art('der', 'Geschmack', 'الذوق (le goût)'), art('das', 'Rezept', 'الوصفة'), art('die', 'Sahne', 'crème fraîche'), art('der', 'Schinken', 'jambon'), art('das', 'Mehl', 'الدقيق'), art('der', 'Schaum', 'الرغوة'), art('die', 'Kanne', 'الإبريق'), art('die', 'Flasche', 'القرعة'), art('die', 'Dose', 'canette'), art('der', 'Becher', 'الكوب'), art('das', 'Glas', 'الكأس / القرعة د الزجاج'), art('das', 'Pfund', 'نص كيلو'),
  mc('الشاي كيجي ب الكوب. شنو كتقول؟', 'ein Becher Tee', ['eine Dose Tee', 'eine Kiste Tee', 'ein Stück Tee'], '{{der Becher}} = الكوب. {{ein Becher Tee}}'),
  mc('شنو كتشري باش تجيب الكولا فعلبة معدنية؟', 'eine Dose Cola', ['eine Flasche Cola', 'ein Becher Cola', 'ein Stück Cola'], '{{die Dose}} = canette.'),
  mc('الحلوى بقطعة. شنو كتقول؟', 'ein Stück Kuchen', ['ein Becher Kuchen', 'eine Dose Kuchen', 'eine Kanne Kuchen'], '{{ein Stück Kuchen}} = morceau د الحلوى.'),
  mc('شنو هو {{500 g}} بالألمانية؟', 'ein Pfund', ['ein Kilo', 'eine Dose', 'ein Stück'], '{{500 g = ein Pfund}} = نص كيلو.'),
  mc('العسل ف قرعة د الزجاج. شنو كتقول؟', 'ein Glas Honig', ['eine Dose Honig', 'ein Becher Honig', 'eine Kiste Honig'], '{{ein Glas Honig}}.'),
  mc('شنو الذوق ديال العسل؟', 'süß', ['salzig', 'bitter', 'sauer'], '{{süß}} = حلو.'),
  mc('شنو الذوق ديال الليمون؟', 'sauer', ['süß', 'salzig', 'hart'], '{{sauer}} = حامض.'),
  mc('شنو الذوق ديال الملح؟', 'salzig', ['süß', 'bitter', 'sauer'], '{{salzig}} = مالح.'),
  mc('شنو الذوق ديال القهوة بلا سكر؟', 'bitter', ['süß', 'salzig', 'warm'], '{{bitter}} = مر.'),
  mc('شنو الكلمة المختلفة؟', 'die Flasche', ['süß', 'salzig', 'bitter'], '{{süß, salzig, bitter}} = أذواق. {{die Flasche}} = القرعة.'),
  mc('شنو الفرق بين {{braten}} و {{grillen}}؟', 'braten = يقلي، grillen = يشوي', ['braten = يشوي، grillen = يقلي', 'جوج = يجرب', 'جوج = يصب'], '{{braten}} = يقلي (فالمقلاة)، {{grillen}} = يشوي.'),
  mc('شنو الفرق بين {{probieren}} و {{ausprobieren}}؟', 'جوج كيعنيو يجرب', ['الأول = يطيب، الثاني = يشوي', 'الأول = يشري، الثاني = يبيع', 'الأول = يقلي، الثاني = يسخن'], '{{probieren}} = يجرب (الماكلة)، {{ausprobieren}} = يجرب (essayer).'),
  tf('{{die Kirschen}} = حب الملوك.', true, '{{die Kirschen}} = حب الملوك (cerises).'),
  tf('{{das Mehl}} معناها التوابل.', false, '{{das Mehl}} = الدقيق. التوابل = {{die Gewürze}}.'),
  fl('Ich esse gern ___ frites. (البطاطا)', 'Pommes', '{{Pommes frites}}', 'P...'),
  fl('Ich möchte ein ___ Kuchen. (قطعة)', 'Stück', '{{ein Stück Kuchen}}', 'S...'),
  fl('Ich trinke eine ___ Wasser. (قرعة)', 'Flasche', '{{eine Flasche Wasser}}', 'F...'),
  od(['Ich', 'trinke', 'einen', 'Becher', 'Tee.'], '{{Ich trinke einen Becher Tee}} = كنشرب كوب أتاي.')
];
var gesund = parse(['die Verdauung|الهضم', 'verdauen|يهضم', 'der Magen|المعدة', 'die Ballaststoffe|les fibres alimentaires', 'die Verstopfung|الإمساك', 'der Durchfall|diarrhée', 'enthalten|يحتوي على', 'erleichtern|يسهل (erleichtert)', 'verbessern|يحسن', 'verschlimmern|يسوء (يزيد سوء)', 'schlimm|صعب (سيء)', 'die Diät|الحمية', 'abnehmen|réduire (ينقص الوزن)', 'zunehmen|augmenter (يزيد الوزن)', 'das Gewicht|الوزن', 'das Übergewicht|surpoids', 'Ich möchte zunehmen|بغيت نزيد فالوزن', 'der Mangel an Magnesium|نقص المغنيزيوم', 'Ich habe einen großen Hunger|راني جعان بزاف', 'sich erholen|يتعافى', 'der Tod|الموت', 'sterben|يموت', 'aussterben|ينقرض', 'Das Gesicht? Nein: Gute Besserung|الشفاء العاجل'].slice(0, 23));
var gesundX = [
  art('die', 'Verdauung', 'الهضم · -ung'), art('der', 'Magen', 'المعدة'), art('die', 'Diät', 'الحمية'), art('das', 'Gewicht', 'الوزن'), art('die', 'Verstopfung', 'الإمساك · -ung'), art('der', 'Durchfall', 'diarrhée · -fall = der'), art('der', 'Tod', 'الموت'),
  mc('بغيتي تنقص من الوزن. شنو الفعل؟', 'abnehmen', ['zunehmen', 'verdauen', 'erholen'], '{{abnehmen}} = ينقص الوزن، {{zunehmen}} = يزيد الوزن.'),
  mc('الطبيب قال ليك خصك تزيد فالوزن. شنو الفعل؟', 'zunehmen', ['abnehmen', 'aussterben', 'sterben'], '{{zunehmen}} = يزيد (الوزن).'),
  mc('شنو كتقول ملي بغيتي تزيد فالوزن؟', 'Ich möchte zunehmen', ['Ich habe einen großen Hunger', 'Ich möchte bestellen', 'Ich bin überzeugt'], '{{Ich möchte ... zunehmen}} = بغيت نزيد.'),
  mc('كتقول ملي كتحس براسك جعان بزاف؟', 'Ich habe einen großen Hunger', ['Ich habe einen Mangel an Magnesium', 'Ich bin pleite', 'Ich bin stolz'], '{{der Hunger}} = الجوع. {{Ich habe einen großen Hunger}} = راني جعان بزاف.'),
  mc('الطبيب قال ليك عندك نقص فالمغنيزيوم. شنو الجملة؟', 'Ich habe einen Mangel an Magnesium', ['Ich habe einen großen Hunger', 'Ich möchte abnehmen', 'Ich bin überzeugt'], '{{der Mangel an ...}} = نقص ف ...'),
  mc('شنو الكلمة المختلفة؟', 'die Diät', ['der Magen', 'die Verdauung', 'der Durchfall'], '{{Magen, Verdauung, Durchfall}} = الجهاز الهضمي. {{die Diät}} = الحمية.'),
  mc('{{Ballaststoffe}} كيعاونو فـ...؟', 'الهضم', ['الصوت', 'النوم', 'الجري'], '{{die Ballaststoffe}} = les fibres alimentaires، مزيانين للهضم.'),
  mc('شنو العكس ديال {{sterben}}؟', 'leben', ['aussterben', 'enthalten', 'verbessern'], '{{sterben}} = يموت ≠ {{leben}} = يعيش.'),
  mc('الحيوانات لي ما بقاوش كاينين كنقولو عليها...؟', 'sie sind ausgestorben', ['sie sind verdaut', 'sie sind erleichtert', 'sie sind enthalten'], '{{aussterben}} = ينقرض.'),
  mc('الحالة ديالو كتزيد سوء. شنو الفعل؟', 'verschlimmern', ['verbessern', 'erholen', 'enthalten'], '{{verschlimmern}} = يسوء ≠ {{verbessern}} = يحسن.'),
  tf('{{verbessern}} معناها يحسن.', true, '{{verbessern}} = يحسن.'),
  tf('{{der Durchfall}} معناها الإمساك.', false, '{{der Durchfall}} = diarrhée. الإمساك = {{die Verstopfung}}.'),
  fl('Ich möchte ___. (ننقص الوزن)', 'abnehmen', '{{abnehmen}} = ينقص الوزن.', 'ab...'),
  fl('Das Brot ___ viele Ballaststoffe. (كيحتوي على)', 'enthält', '{{enthalten}} ← {{es enthält}}', 'enthalten'),
  od(['Ich', 'habe', 'einen', 'großen', 'Hunger.'], '{{Ich habe einen großen Hunger}} = راني جعان بزاف.')
];
var fam = parse(['ledig|أعزب', 'verlobt|مخطوب', 'verheiratet|متزوج', 'geschieden|مطلق', 'verwitwet|أرمل', 'der Erwachsene / die Erwachsene|البالغ / البالغة', 'der Junge|الابن (الولد)', 'das Mädchen|الابنة (البنت)', 'die Eltern|les parents (الوالدين)', 'arbeitslos|عاطل', 'die Hausfrau|ربة بيت', 'die Verlobung|الخطوبة', 'die Hochzeit|العرس', 'die Geburt|الزيادة (الولادة)', 'die Taufe|السبوع', 'die Beerdigung|الجنازة', 'der Geburtstag|عيد الميلاد', 'der Frauentag|عيد المرأة', 'der Muttertag|عيد الأم', 'der Anlass (die Anlässe)|المناسبة (المناسبات)', 'anlässlich|بمناسبة', 'einladen|يدعو', 'Ich bin eingeladen|أنا معروض', 'Ich war eingeladen|كنت معروض', 'Ich lade dich zu meiner Hochzeit ein|أنا أدعوك إلى عرسي', 'Das ist eine Einladung zu ...|هذه دعوة ل ...', 'das Leben|الحياة', 'die Liebe|الحب', 'leben|يعيش', 'lieben|يحب']);
var famX = [
  art('die', 'Hochzeit', 'العرس · -zeit'), art('die', 'Verlobung', 'الخطوبة · -ung'), art('die', 'Geburt', 'الولادة'), art('die', 'Taufe', 'السبوع'), art('die', 'Beerdigung', 'الجنازة · -ung'), art('der', 'Geburtstag', 'عيد الميلاد · الأيام der'), art('der', 'Muttertag', 'عيد الأم'), art('der', 'Anlass', 'المناسبة'), art('der', 'Junge', 'الابن'), art('das', 'Mädchen', 'الابنة · -chen = das'), art('das', 'Leben', 'الحياة'), art('die', 'Liebe', 'الحب'),
  mc('شنو هي الوضعية العائلية ديال شي واحد ما تزوجش؟', 'ledig', ['verheiratet', 'geschieden', 'verwitwet'], '{{ledig}} = أعزب.'),
  mc('الراجل ماتت زوجتو. شنو هي الوضعية؟', 'verwitwet', ['ledig', 'verlobt', 'geschieden'], '{{verwitwet}} = أرمل.'),
  mc('جوج تفرقو بالطلاق. شنو هي الوضعية؟', 'geschieden', ['verheiratet', 'verlobt', 'ledig'], '{{geschieden}} = مطلق.'),
  mc('شنو كتجاوب على {{Sind Sie verheiratet?}} ملي ما تزوجتيش؟', 'Nein, ich bin ledig', ['Ja, ich bin geschieden', 'Nein, ich bin arbeitslos', 'Ja, ich bin Hausfrau'], '{{ledig}} = أعزب.'),
  mc('شنو الكلمة المختلفة؟', 'der Muttertag', ['ledig', 'verlobt', 'geschieden'], '{{ledig, verlobt, geschieden}} = الحالة العائلية. {{der Muttertag}} = مناسبة.'),
  mc('شنو هي المناسبة لي كنجتمعو فيها باش نسميو الطفل (السبوع)؟', 'die Taufe', ['die Beerdigung', 'die Hochzeit', 'der Frauentag'], '{{die Taufe}} = السبوع.'),
  mc('شنو المناسبة الحزينة؟', 'die Beerdigung', ['die Hochzeit', 'die Geburt', 'die Verlobung'], '{{die Beerdigung}} = الجنازة.'),
  mc('شنو كتقول ملي كتدعو صاحبك لعرسك؟', 'Ich lade dich zu meiner Hochzeit ein', ['Ich bin eingeladen', 'Ich war eingeladen', 'Ich wiederhole'], '{{einladen}} = يدعو. الفعل مفصول: {{ein}} كتمشي للآخر.'),
  mc('شنو الفرق بين {{Ich bin eingeladen}} و {{Ich war eingeladen}}؟', 'الأول دابا، الثاني فالماضي', ['الأول فالماضي، الثاني دابا', 'الأول سؤال، الثاني جواب', 'ما كاين فرق'], '{{bin}} = دابا (Präsens)، {{war}} = الماضي.'),
  mc('شنو العكس ديال {{leben}}؟', 'sterben', ['lieben', 'einladen', 'taufen'], '{{leben}} = يعيش ≠ {{sterben}} = يموت. انتبه: {{leben}} ≠ {{lieben}} (يحب)!'),
  tf('{{leben}} و {{lieben}} كيعنيو نفس الشي.', false, '{{leben}} = يعيش، {{lieben}} = يحب. حرف واحد كيبدل المعنى!'),
  tf('{{der Frauentag}} = عيد المرأة.', true, '{{der Frauentag}} = عيد المرأة.'),
  fl('Ich bin nicht verheiratet, ich bin ___. (أعزب)', 'ledig', '{{ledig}}', 'l...'),
  fl('Das ist eine ___ zu meiner Hochzeit. (دعوة)', 'Einladung', '{{die Einladung}}', 'E...'),
  fl('Ich ___ in Oujda. (كنعيش)', 'lebe', '{{leben}} ← {{ich lebe}}', 'leben'),
  od(['Ich', 'bin', 'zur', 'Hochzeit', 'eingeladen.'], '{{Ich bin zur Hochzeit eingeladen}} = أنا معروض للعرس.')
];
var verben2 = parse(['berichtigen / korrigieren|يصحح', 'mahlen|يطحن', 'malen|يرسم (بالألوان)', 'zeichnen|يرسم (بالقلم)', 'bemerken / merken|يلاحظ', 'übersetzen|يترجم', 'bauen|يبني', 'überzeugen|يقنع', 'suchen|يبحث', 'finden|يجد', 'unterstützen|يدعم (support)', 'spazieren gehen|يتمشى', 'jagen|يصطاد (يقنص)', 'fischen|يصيد (السمك)', 'angeln|يصيد بالقصبة', 'tauchen|يغوص', 'wetten|يقامر', 'teilen|يقسم (يتقاسم)', 'belegen|يحتل (المركز)', 'verschieben|يأجل', 'verlangen|demander (يطلب)', 'loben|يمدح', 'kritisieren|ينتقد', 'ertragen|يتحمل', 'übertreiben|يبالغ', 'sich setzen|s\'asseoir (يجلس)', 'senden / schicken|envoyer (يبعث)', 'empfangen / bekommen / kriegen / erhalten|يحصل على', 'schwimmen|يعوم', 'schlucken|avaler (يبلع)', 'verführen / locken|يغري', 'betteln|يتسول', 'lügen|يكذب', 'sich benehmen|يتصرف', 'sich verhalten|يتعامل', 'verstecken|يخبي (يختفي)', 'wiederholen|يعاود (يكرر)', 'gucken|يشوف / يتفرج', 'auffallen|يثير الانتباه', 'sich verschlucken|يشرق (شرقت)']);
var verben2X = [
  mc('شنو العكس ديال {{loben}}؟', 'kritisieren', ['bauen', 'suchen', 'teilen'], '{{loben}} = يمدح ≠ {{kritisieren}} = ينتقد.'),
  mc('شنو الفرق بين {{malen}} و {{zeichnen}}؟', 'malen = يرسم بالألوان، zeichnen = يرسم بالقلم', ['malen = يقرا، zeichnen = يكتب', 'malen = يطحن، zeichnen = يبني', 'ما كاين فرق'], '{{malen}} = بالألوان، {{zeichnen}} = بالقلم (dessin).'),
  mc('شنو الفرق بين {{suchen}} و {{finden}}؟', 'suchen = يبحث، finden = يجد', ['suchen = يجد، finden = يبحث', 'جوج = يصيد', 'جوج = يعوم'], '{{suchen}} = يبحث، {{finden}} = يجد.'),
  mc('شنو الفعل لي كيعني "يصيد بالقصبة (الصنارة)"؟', 'angeln', ['jagen', 'tauchen', 'bauen'], '{{angeln}} = يصيد بالقصبة، {{fischen}} = يصيد السمك، {{jagen}} = يقنص.'),
  mc('شكون هو {{der Jäger}}؟', 'القناص', ['المترجم', 'النادل', 'الفائز'], '{{jagen}} = يقنص، {{der Jäger}} = القناص.'),
  mc('شنو الفعل لي كيعني "يبالغ"؟', 'übertreiben', ['überzeugen', 'ertragen', 'bemerken'], '{{übertreiben}} = يبالغ. {{Sie übertreiben}} = أنت تبالغ.'),
  mc('{{Ich bin überzeugt}} معناها؟', 'أنا مقتنع', ['أنا مبالغ', 'أنا مدعو', 'أنا فخور'], '{{überzeugen}} = يقنع، {{überzeugt}} = مقتنع.'),
  mc('شنو كتقول ملي الماء دخل ليك فالطرح (شرقتي)؟', 'Ich habe mich verschluckt', ['Ich habe mich gesetzt', 'Ich habe mich benommen', 'Ich habe mich versteckt'], '{{sich verschlucken}} = يشرق.'),
  mc('الولد خبّا راسو. شنو الفعل؟', 'verstecken', ['verschieben', 'verführen', 'verlangen'], '{{verstecken}} = يخبي / يختفي.'),
  mc('شنو الفعل لي كيعني "يأجل (الموعد)"؟', 'verschieben', ['verstecken', 'übersetzen', 'bauen'], '{{verschieben}} = يأجل.'),
  mc('شنو كتقول ملي كتبغي تعاود الجملة؟', 'Ich wiederhole', ['Ich lobe', 'Ich baue', 'Ich suche'], '{{wiederholen}} = يعاود. {{Ich wiederhole}} = غنعاود.'),
  mc('شكون هو {{der Übersetzer}}؟', 'المترجم', ['المرسل', 'المستقبل', 'الخاسر'], '{{übersetzen}} = يترجم، {{der Übersetzer}} = المترجم، {{die Übersetzung}} = الترجمة.'),
  mc('شنو الفرق بين {{leben}} و {{lieben}}؟ (انتبه)', 'leben = يعيش، lieben = يحب', ['leben = يحب، lieben = يعيش', 'جوج = يموت', 'جوج = يقنص'], '{{leben}} = يعيش، {{lieben}} = يحب.'),
  tf('{{bauen}} معناها يبني.', true, '{{bauen}} = يبني، {{der Bau}} = البناء.'),
  tf('{{betteln}} معناها يكذب.', false, '{{betteln}} = يتسول. يكذب = {{lügen}}.'),
  tf('{{sich benehmen}} و {{sich verhalten}} جوج كيعنيو يتصرف / يتعامل.', true, '{{sich benehmen / sich verhalten}} = يتصرف.'),
  fl('Ich ___ meinen Schlüssel. (كنقلب)', 'suche', '{{suchen}} ← {{ich suche}}', 'suchen'),
  fl('Sie ___ gern im Meer. (كتعوم)', 'schwimmt', '{{schwimmen}} ← {{sie schwimmt}}', 'schwimmen'),
  fl('Ich ___ dir das Paket. (كنبعث)', 'schicke', '{{schicken}} ← {{ich schicke}}', 'schicken'),
  fl('Er ___ immer. (كيكذب)', 'lügt', '{{lügen}} ← {{er lügt}}', 'lügen'),
  fl('Du ___ zu viel. (كتبالغ)', 'übertreibst', '{{übertreiben}} ← {{du übertreibst}}', 'übertreiben'),
  od(['Der', 'Übersetzer', 'übersetzt', 'den', 'Text.'], '{{Der Übersetzer übersetzt den Text}} = المترجم كيترجم النص.'),
  od(['Wir', 'bauen', 'ein', 'Haus.'], '{{Wir bauen ein Haus}} = كنبنيو دار.')
];
var nomen2 = parse(['der Müller|الطحان', 'die Stadt (die Städte)|المدينة (المدن)', 'das Land (die Länder)|البلد (البلدان)', 'der Staat (die Staaten)|الدولة (الدول)', 'die Übersetzung|الترجمة', 'der Übersetzer|المترجم', 'das Versehen|السهو (الخطأ بالغلط)', 'die Pünktlichkeit|الالتزام بالمواعيد', 'der Bau|البناء', 'der Abschluss|diplôme (الشهادة)', 'der Gewinner|الفائز', 'der Verlierer|الخاسر', 'die Nachrichten|الأخبار', 'der Wettbewerb|المسابقة', 'der Fehler|الخطأ', 'der Schluck|الجرعة', 'die Welt|العالم', 'die Verantwortung|المسؤولية', 'der Absender|المرسل', 'der Empfänger|المستقبل', 'die Anzeige / die Annonce|الإعلان', 'die Durchsage|إعلان صوتي', 'der Gegensatz|التضاد', 'der Ausweis|بطاقة (دليل)', 'die WG / die Wohngemeinschaft|السكن المشترك', 'der Bettler|المتسول', 'die Überraschung|المفاجأة', 'die Wahrheit|الحقيقة', 'die Lüge|الكذبة', 'der Text|النص', 'die Umstände|الظروف']);
var nomen2X = [
  art('die', 'Stadt', 'المدينة'), art('das', 'Land', 'البلد'), art('der', 'Staat', 'الدولة'), art('die', 'Übersetzung', 'الترجمة · -ung'), art('der', 'Übersetzer', 'المترجم'), art('der', 'Bau', 'البناء'), art('der', 'Gewinner', 'الفائز'), art('der', 'Verlierer', 'الخاسر'), art('der', 'Fehler', 'الخطأ'), art('die', 'Welt', 'العالم'), art('die', 'Verantwortung', 'المسؤولية · -ung'), art('der', 'Empfänger', 'المستقبل'), art('die', 'Überraschung', 'المفاجأة · -ung'), art('die', 'Wahrheit', 'الحقيقة · -heit'), art('die', 'Lüge', 'الكذبة'), art('der', 'Text', 'النص'), art('die', 'Pünktlichkeit', 'الالتزام بالمواعيد · -keit'), art('der', 'Wettbewerb', 'المسابقة'),
  mc('شنو هو الجمع ديال {{die Stadt}}؟', 'die Städte', ['die Stadten', 'die Stadts', 'die Städter'], '{{die Stadt}} → {{die Städte}} (المدن).'),
  mc('شنو هو الجمع ديال {{das Land}}؟', 'die Länder', ['die Lande', 'die Lands', 'die Länden'], '{{das Land}} → {{die Länder}} (البلدان).'),
  mc('شنو هو الجمع ديال {{der Staat}}؟', 'die Staaten', ['die Städte', 'die Länder', 'die Staats'], '{{der Staat}} → {{die Staaten}}.'),
  mc('الرسالة: شكون كيبعثها وشكون كيتوصل بيها؟', 'der Absender = المرسل، der Empfänger = المستقبل', ['der Absender = المستقبل', 'جوج = المرسل', 'جوج = المستقبل'], '{{der Absender}} = المرسل، {{der Empfänger}} = المستقبل.'),
  mc('شنو العكس ديال {{die Wahrheit}}؟', 'die Lüge', ['die Welt', 'der Text', 'der Fehler'], '{{die Wahrheit}} = الحقيقة ≠ {{die Lüge}} = الكذبة.'),
  mc('شنو العكس ديال {{der Gewinner}}؟', 'der Verlierer', ['der Wettbewerb', 'der Empfänger', 'der Bettler'], '{{der Gewinner}} = الفائز ≠ {{der Verlierer}} = الخاسر.'),
  mc('شنو الكلمة المختلفة؟', 'der Text', ['der Gewinner', 'der Verlierer', 'der Bettler'], '{{Gewinner, Verlierer, Bettler}} = أشخاص. {{der Text}} = النص.'),
  mc('فين كنقراو {{die Nachrichten}}؟', 'فالأخبار (الجريدة / التلفاز)', ['فالمطعم', 'فالصيدلية', 'فالحمام'], '{{die Nachrichten}} = الأخبار.'),
  tf('{{der Abschluss}} معناها الشهادة (diplôme).', true, '{{der Abschluss}} = diplôme.'),
  tf('{{die Überraschung}} معناها المسؤولية.', false, '{{die Überraschung}} = المفاجأة. المسؤولية = {{die Verantwortung}}.'),
  fl('Das ist eine große ___! (مفاجأة)', 'Überraschung', '{{die Überraschung}}', 'Ü...'),
  fl('Ich sage die ___. (الحقيقة)', 'Wahrheit', '{{die Wahrheit}}', 'W...'),
  fl('Das war ein ___. (خطأ بالسهو)', 'Versehen', '{{das Versehen}} = خطأ بالسهو. {{aus Versehen}} = بالغلط.', 'V...'),
  fl('Der ___ des Pakets ist Ilyass. (المرسل)', 'Absender', '{{der Absender}} = المرسل.', 'A...'),
  od(['Ich', 'sage', 'die', 'Wahrheit.'], '{{Ich sage die Wahrheit}} = كنقول الحقيقة.'),
  od(['Das', 'ist', 'eine', 'Überraschung!'], '{{Das ist eine Überraschung}} = هادي مفاجأة!')
];
var adj2 = parse(['wichtig|مهم', 'besonders / besonderes|spécial (خاص)', 'früh|بكري', 'langweilig|ممل', 'gefährlich|خطير', 'verboten|ممنوع (حرام)', 'ehrlich|صادق', 'berühmt|مشهور', 'bekannt|معروف', 'unbekannt|غير معروف', 'weltweit|عالميا', 'überall auf der Welt|في جميع أنحاء العالم', 'aus aller Welt|من العالم كله', 'pleite|مفلس', 'stolz|فخور', 'Ich bin stolz auf dich|أنا فخور بك', 'anspruchsvoll|متطلب', 'sauber|نظيف', 'erträglich|محتمل', 'unerträglich|لا يطاق (unsupportable)', 'übertrieben|مبالغ فيه', 'üblich|normal (المعتاد)', 'reich|غني', 'arm|فقير', 'warm|ساخن', 'kalt|بارد', 'wenig|قليل (un peu)', 'viel|الكثير', 'windig|فيه الريح']);
var adj2X = [
  mc('شنو العكس ديال {{reich}}؟', 'arm', ['früh', 'wichtig', 'stolz'], '{{reich}} = غني ≠ {{arm}} = فقير.'),
  mc('شنو العكس ديال {{warm}}؟', 'kalt', ['arm', 'viel', 'sauber'], '{{warm}} = ساخن ≠ {{kalt}} = بارد.'),
  mc('شنو العكس ديال {{viel}}؟', 'wenig', ['reich', 'früh', 'stolz'], '{{viel}} = الكثير ≠ {{wenig}} = قليل.'),
  mc('شنو العكس ديال {{bekannt}}؟', 'unbekannt', ['berühmt', 'ehrlich', 'stolz'], '{{bekannt}} = معروف ≠ {{unbekannt}} = غير معروف.'),
  mc('شنو العكس ديال {{erträglich}}؟', 'unerträglich', ['üblich', 'wichtig', 'früh'], '{{erträglich}} = محتمل ≠ {{unerträglich}} = لا يطاق.'),
  mc('الجو فيه الريح. شنو كتقول؟', 'Das Wetter ist windig', ['Das Wetter ist pleite', 'Das Wetter ist ehrlich', 'Das Wetter ist stolz'], '{{windig}} = فيه الريح، {{der Wind}} = الريح.'),
  mc('الفيلم دار ما فيه والو. شنو كتقول؟', 'Der Film ist langweilig', ['Der Film ist wichtig', 'Der Film ist pleite', 'Der Film ist ehrlich'], '{{langweilig}} = ممل.'),
  mc('شنو كتقول ملي كتبغي تقول فخور بشي واحد؟', 'Ich bin stolz auf dich', ['Ich bin pleite', 'Ich bin überzeugt', 'Ich bin ledig'], '{{stolz auf ...}} = فخور ب ...'),
  mc('ما بقاش عندك الفلوس. شنو كتقول؟', 'Ich bin pleite', ['Ich bin stolz', 'Ich bin bekannt', 'Ich bin ehrlich'], '{{pleite}} = مفلس.'),
  mc('شنو الفرق بين {{berühmt}} و {{bekannt}}؟', 'berühmt = مشهور، bekannt = معروف', ['berühmt = معروف، bekannt = مشهور', 'جوج = مفلس', 'جوج = ممل'], '{{berühmt}} = مشهور، {{bekannt}} = معروف.'),
  mc('شنو معنى {{überall auf der Welt}}؟', 'في جميع أنحاء العالم', ['فالدار', 'فالمدينة', 'فالبلاد'], '{{überall auf der Welt}} = في جميع أنحاء العالم. {{weltweit}} = عالميا.'),
  mc('شنو الكلمة المختلفة؟', 'der Wind', ['wichtig', 'langweilig', 'gefährlich'], '{{wichtig, langweilig, gefährlich}} = صفات. {{der Wind}} = اسم.'),
  mc('التدخين فالمدرسة {{verboten}}. شنو معناها؟', 'ممنوع', ['محتمل', 'مفلس', 'فخور'], '{{verboten}} = ممنوع.'),
  tf('{{ehrlich}} معناها صادق.', true, '{{ehrlich}} = صادق.'),
  tf('{{früh}} معناها متأخر.', false, '{{früh}} = بكري. متأخر = {{spät}}.'),
  fl('Das Essen ist ___. (حار / ساخن)', 'warm', '{{warm}} = ساخن.', 'w...'),
  fl('Der Tee ist nicht warm, er ist ___. (بارد)', 'kalt', '{{warm}} ≠ {{kalt}}', 'k...'),
  fl('Ich bin ___ auf dich. (فخور)', 'stolz', '{{stolz auf}} = فخور ب', 's...'),
  fl('Er ist nicht reich, er ist ___. (فقير)', 'arm', '{{reich}} ≠ {{arm}}', 'a...'),
  mt([['warm', 'kalt'], ['reich', 'arm'], ['viel', 'wenig'], ['bekannt', 'unbekannt'], ['erträglich', 'unerträglich']], 'ربط كل كلمة بضدها.'),
  od(['Ich', 'bin', 'stolz', 'auf', 'dich.'], '{{Ich bin stolz auf dich}} = أنا فخور بك.')
];
var natur = parse(['der Stern|النجم', 'der Himmel|السماء', 'der Mond|القمر', 'der Halbmond|الهلال', 'die Sonne|الشمس', 'der Wind|الريح', 'das Wetter|الجو (الطقس)', 'die Wirtschaft|الاقتصاد (كتعني حتى المطعم)', 'das Gericht|الطبق / المحكمة (le tribunal)']);
var naturX = [
  art('der', 'Stern', 'النجم'), art('der', 'Himmel', 'السماء'), art('der', 'Mond', 'القمر'), art('die', 'Sonne', 'الشمس'), art('der', 'Wind', 'الريح'), art('das', 'Wetter', 'الجو'),
  mc('شنو كتشوف فالليل فالسماء (الضو لي كيبان كبير)؟', 'der Mond', ['die Sonne', 'der Wind', 'das Gericht'], '{{der Mond}} = القمر.'),
  mc('شنو كتشوف فالنهار فالسماء؟', 'die Sonne', ['der Mond', 'der Stern', 'der Halbmond'], '{{die Sonne}} = الشمس.'),
  mc('الهلال بالألمانية؟', 'der Halbmond', ['der Mond', 'der Stern', 'der Himmel'], '{{der Halbmond}} = الهلال (نص القمر).'),
  mc('{{das Gericht}} عندها جوج معاني. شنو هما؟', 'الطبق / المحكمة', ['الجو / الريح', 'النجم / القمر', 'المسؤولية / المسابقة'], '{{das Gericht}} = الطبق (ماكلة) أو المحكمة.'),
  mc('{{die Wirtschaft}} عندها جوج معاني. شنو هما؟', 'الاقتصاد / المطعم', ['السماء / الريح', 'الطبق / المحكمة', 'الحياة / الحب'], '{{die Wirtschaft}} = الاقتصاد، وكتعني حتى المطعم (بحال {{der Gasthof}}).'),
  mc('شنو الكلمة المختلفة؟', 'die Wirtschaft', ['der Mond', 'der Stern', 'die Sonne'], '{{Mond, Stern, Sonne}} = فالسماء. {{die Wirtschaft}} = الاقتصاد.'),
  tf('{{der Himmel}} معناها السماء.', true, '{{der Himmel}} = السماء.'),
  fl('Am ___ sehe ich viele Sterne. (السماء)', 'Himmel', '{{am Himmel}} = فالسماء.', 'H...'),
  fl('Das Wetter ist ___. (فيه الريح)', 'windig', '{{windig}}', 'w...'),
  od(['Der', 'Mond', 'ist', 'schön.'], '{{Der Mond ist schön}} = القمر زوين.')
];
var woerter2 = parse(['noch|encore (مازال / كذلك)', 'besser|better (أحسن)', 'vielen Dank|شكرا جزيلا', 'circa / etwa / ungefähr|تقريبا', 'raus|خرج (برا)', 'sondern|بل', 'gegen|ضد', 'schade|dommage (للأسف)', 'je nach|كل حسب', 'trotzdem|malgré (مع ذلك)', 'überhaupt nicht|أبدا (point)', 'sofort|حالا', 'gern|بكل سرور (كيعجبني)', 'lieber|أفضل (كنفضل)', 'gemeinsam|ensemble (together)', 'gegenseitig|متبادل', 'wegen|بسبب', 'es gibt|يوجد', 'aus Versehen|بالغلط', '-los|بدون ...', 'Los!|let\'s go (يالله)', 'Darf ich bitte durch?|نقدر ندوز؟', 'Ich möchte eine Pause machen|بغيت ندير استراحة', 'Vergiss das nicht|لا تنسى ذلك', 'Ich wiederhole|سأكرر', 'Stimmt so|خلي الباقي']);
woerter2.pop();
var woerter2X = [
  mc('شنو كتقول ملي بغيتي تدوز من بين الناس؟', 'Darf ich bitte durch?', ['Ich möchte bestellen', 'Vergiss das nicht', 'Stimmt so'], '{{Darf ich bitte durch?}} = نقدر ندوز؟'),
  mc('شنو كتقول ملي كتبغي ترتاح شوية؟', 'Ich möchte eine Pause machen', ['Ich bin pleite', 'Ich wiederhole', 'Los!'], '{{eine Pause machen}} = يدير استراحة.'),
  mc('صاحبك كيبغي ينسى الموعد. شنو كتقول ليه؟', 'Vergiss das nicht', ['Darf ich bitte durch?', 'Ich bin überzeugt', 'Das ist schade'], '{{Vergiss das nicht}} = لا تنسى ذلك.'),
  mc('ما قدرتيش تمشي للحفلة. شنو كتقول؟', 'Schade!', ['Sofort!', 'Los!', 'Überall!'], '{{schade}} = dommage / للأسف.'),
  mc('شنو كتقول ملي بغيتي تمشي دابا مع صحابك؟', 'Los!', ['Schade!', 'Wegen', 'Je nach'], '{{Los!}} = يالله / let\'s go.'),
  mc('شنو الفرق بين {{gern}} و {{lieber}}؟', 'gern = كيعجبني، lieber = كنفضل', ['gern = كنفضل، lieber = كيعجبني', 'جوج = ضد', 'جوج = بسبب'], '{{gern}} = كيعجبني، {{lieber}} = كنفضل (أكثر).'),
  mc('شنو معنى {{wegen}} فـ {{Wegen Arbeit komme ich nicht}}؟', 'بسبب', ['ضد', 'تقريبا', 'بدون'], '{{wegen}} = بسبب. {{wegen Arbeit}} = بسبب العمل.'),
  mc('شنو معنى {{es gibt}}؟', 'يوجد', ['كيعطي', 'كيمشي', 'كيعاود'], '{{es gibt}} = يوجد (كاين).'),
  mc('شنو معنى {{sofort}}؟', 'حالا', ['من بعد', 'مازال', 'بكري'], '{{sofort}} = حالا / دابا.'),
  mc('{{circa}}, {{etwa}}, {{ungefähr}} = ؟', 'تقريبا', ['بالضبط', 'أبدا', 'بسبب'], 'جوج كيعنيو تقريبا.'),
  tf('{{gegen}} معناها ضد.', true, '{{gegen}} = ضد.'),
  tf('{{sondern}} معناها بسبب.', false, '{{sondern}} = بل. بسبب = {{wegen}}.'),
  fl('Das Wetter ist schön, ___ ich bleibe zu Hause. (مع ذلك)', 'trotzdem', '{{trotzdem}} = مع ذلك.', 't...'),
  fl('Ich komme nicht, ___ der Arbeit. (بسبب)', 'wegen', '{{wegen}} = بسبب.', 'w...'),
  fl('In Berlin leben ___ 100000 Ausländer. (تقريبا)', ['etwa', 'circa', 'ungefähr'], '{{etwa / circa / ungefähr}} = تقريبا.', 'e... / c... / u...'),
  od(['In', 'Berlin', 'leben', 'etwa', '100000', 'Ausländer.'], '{{In Berlin leben etwa 100000 Ausländer}} = في برلين يعيش تقريبا مائة ألف أجنبي.')
];
var unterr2 = parse(['Was bedeutet das Wort ...?|ما معنى كلمة ...؟', 'Haben wir noch Übungen?|باقي عندكم تمارين أخرى؟', 'Haben Sie noch Fragen?|باقي عندك أسئلة أخرى؟', 'Welche Übung?|أي تمرين؟', 'Alle machen das Buch zu|الكل يغلق الكتاب', 'Machen Sie das Licht an|شعل الضو من فضلك', 'Machen Sie das Licht aus|طفي الضو من فضلك', 'Das Buch ist schon zu|الكتاب دابا مسدود', 'Wovon handelt der Text?|على أي شيء يتحدث النص؟', 'Der Text spricht über ...|النص يتحدث عن ...', 'Der Text beschreibt|النص يصف', '"Er" bezieht sich auf ...|er كيعود على ...', 'Familiennamen in Deutschland haben eine Bedeutung|الأسماء العائلية في ألمانيا عندها معاني', 'Danke für die Bemerkung|شكرا على الملاحظة', 'Was sprechen Sie?|شنو كتهضر؟ (بأي لغة)', 'die Übersetzung|الترجمة', 'der Müller|الطحان']);
unterr2.pop(); unterr2.pop();
var unterr2X = [
  mc('الأستاذ بغى الكتب تتسد. شنو قال؟', 'Alle machen das Buch zu', ['Alle machen das Licht an', 'Alle machen eine Pause', 'Alle bestellen'], '{{zumachen}} = يغلق. {{Machen Sie das Buch zu}} = سدو الكتاب.'),
  mc('الأستاذ بغى الضو يتشعل. شنو قال؟', 'Machen Sie das Licht an', ['Machen Sie das Licht aus', 'Machen Sie das Buch zu', 'Machen Sie eine Pause'], '{{anmachen}} = يشعل.'),
  mc('الأستاذ بغى الضو يتطفى. شنو قال؟', 'Machen Sie das Licht aus', ['Machen Sie das Licht an', 'Machen Sie das Buch auf', 'Machen Sie Hausaufgaben'], '{{ausmachen}} = يطفي.'),
  mc('الأستاذ سول على الأسئلة. شنو قال؟', 'Haben Sie noch Fragen?', ['Haben Sie noch Hunger?', 'Haben Sie noch Zeit?', 'Haben Sie noch Mehl?'], '{{Haben Sie noch Fragen?}} = باقي عندك أسئلة أخرى؟'),
  mc('بغيتي تعرف معنى كلمة. شنو كتسول؟', 'Was bedeutet das Wort ...?', ['Wovon handelt der Text?', 'Welche Übung?', 'Was sprechen Sie?'], '{{Was bedeutet das Wort ...?}} = ما معنى كلمة ...؟'),
  mc('بغيتي تعرف على أش كيهضر النص. شنو كتسول؟', 'Wovon handelt der Text?', ['Welche Übung?', 'Was bedeutet das Wort?', 'Haben Sie noch Fragen?'], '{{Wovon handelt der Text?}} = على أي شيء يتحدث النص؟'),
  mc('شنو كتجاوب على {{Wovon handelt der Text?}}', 'Der Text spricht über das Wetter', ['Ich möchte bestellen', 'Stimmt so', 'Ich bin stolz'], '{{Der Text spricht über ...}} = النص يتحدث عن ...'),
  mc('شنو كتقول ملي كتبغي تشرح لمن كيعود الضمير؟', '"Er" bezieht sich auf ...', ['Der Text beschreibt', 'Danke für die Bemerkung', 'Haben wir noch Übungen?'], '{{bezieht sich auf}} = كيعود على.'),
  mc('الأستاذ علق على جوابك. شنو كتقول ليه؟', 'Danke für die Bemerkung', ['Vielen Dank, Herr Ober', 'Ich möchte bezahlen', 'Stimmt so'], '{{die Bemerkung}} = الملاحظة.'),
  tf('{{Welche Übung?}} معناها أي تمرين؟', true, '{{welche}} = أي / شمن.'),
  tf('{{Der Text beschreibt}} معناها النص يكتب.', false, '{{beschreiben}} = يصف. {{Der Text beschreibt}} = النص يصف.'),
  fl('___ Sie noch Fragen? (باقي)', 'Haben', '{{Haben Sie noch Fragen?}}', 'haben'),
  fl('Der Text ___ über das Wetter. (يتحدث)', 'spricht', '{{sprechen}} ← {{er spricht}}', 'sprechen'),
  od(['Haben', 'Sie', 'noch', 'Fragen?'], '{{Haben Sie noch Fragen?}} = باقي عندك أسئلة أخرى؟'),
  od(['Alle', 'machen', 'das', 'Buch', 'zu.'], '{{Alle machen das Buch zu}} = الكل يغلق الكتاب.')
];
module.exports = [
  tp('v2-restaurant', 'Restaurant & Bestellen', 'المطعم والطلب', resto, restoX, { match: 5 }),
  tp('v2-essen', 'Essen, Geschmack & Mengen', 'الماكلة والذوق والكميات', essen, essenX, { match: 6 }),
  (function (r) { L.setSeed(-1258865862); return r; })(tp('v2-gesundheit', 'Gesundheit & Gewicht', 'الصحة والوزن', gesund, gesundX, { match: 4 })),
  tp('v2-familie', 'Familienstand & Feste', 'الحالة العائلية والمناسبات', fam, famX, { match: 5 }),
  tp('v2-verben', 'Verben II', 'أفعال 2', verben2, verben2X, { match: 7 }),
  tp('v2-nomen', 'Nomen II', 'أسماء 2', nomen2, nomen2X, { match: 5 }),
  tp('v2-adjektive', 'Adjektive II', 'صفات 2', adj2, adj2X, { match: 4 }),
  tp('v2-natur', 'Himmel & Welt', 'السماء والعالم', natur, naturX, { match: 2 }),
  tp('v2-woerter', 'Kleine Wörter II', 'كلمات صغيرة 2', woerter2, woerter2X, { match: 4 }),
  tp('v2-unterricht', 'Im Unterricht II', 'فالقسم 2', unterr2, unterr2X, { match: 3 })
];
