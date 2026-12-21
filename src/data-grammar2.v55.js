// Grammatik (notebook pages, batch 2, part A): Großschreibung, Konjugation, d/t-Verben, Hilfsverben, Wiederholung vermeiden, Starke Verben
function mc(q, c, w, y) { return { t: 'mcq', q: q, o: [c].concat(w), y: y }; }
function fl(q, a, y, h) { var o = { t: 'fill', q: q, a: Array.isArray(a) ? a : [a], y: y }; if (h) o.h = h; return o; }
function tf(q, a, y) { return { t: 'tf', q: q, a: a, y: y }; }
function mt(p, y) { return { t: 'match', p: p, y: y }; }
function od(w, y) { return { t: 'ord', w: w, y: y }; }
function T(rows) { return '<table class="mini">' + rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i ? ' class="de"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; }

// ============ 1. Großschreibung ============
var gross = [
  mc('شنو كنكتبو دايما بحرف كبير فالألمانية؟', 'كل الـ Nomen (الأسماء)', ['كل الأفعال', 'كل الصفات', 'غير الأرقام'], 'الأسماء (Nomen) كلها بحرف كبير: {{der Tisch}}, {{das Buch}}, {{die Lampe}}.'),
  mc('شمن حرف كنكتبو فأول كلمة ديال الجملة؟', 'حرف كبير', ['حرف صغير', 'كيفما بغينا', 'حرف كبير غير إلا كان Nomen'], 'أول كلمة فالجملة بحرف كبير: {{Ich lerne Deutsch.}}'),
  mc('أي جملة مكتوبة مزيان؟', 'Ich komme aus Marokko.', ['ich komme aus Marokko.', 'Ich Komme aus Marokko.', 'Ich komme aus marokko.'], 'أول كلمة {{Ich}} + الاسم {{Marokko}} بحرف كبير، والفعل {{komme}} صغير.'),
  mc('أي جملة مكتوبة مزيان؟', 'Der Tisch ist groß.', ['der tisch ist groß.', 'Der tisch ist Groß.', 'Der Tisch Ist groß.'], '{{Der}} أول كلمة، {{Tisch}} اسم، و{{ist}} و{{groß}} صغار.'),
  mc('أي جملة مكتوبة مزيان؟', 'Achraf wohnt in Oujda.', ['achraf wohnt in oujda.', 'Achraf Wohnt in Oujda.', 'Achraf wohnt in oujda.'], 'أسماء الأشخاص والمدن بحرف كبير: {{Achraf}}, {{Oujda}}.'),
  mc('فاش كنكتبو {{Sie}} بحرف كبير فوسط الجملة؟', 'ملي كتعني "أنت" بالاحترام (Respekt)', ['ملي كتعني "هي"', 'ملي كتعني "هوما"', 'ديما'], '{{Sie}} الرسمية (احترام) ← حرف كبير: {{Wie heißen Sie?}} / {{Ihr Name}}.'),
  mc('أي جملة مكتوبة مزيان (احترام)؟', 'Haben Sie ein Buch?', ['haben sie ein Buch?', 'Haben sie ein Buch?', 'haben Sie ein buch?'], '{{Haben}} أول كلمة، {{Sie}} احترام، {{Buch}} اسم.'),
  mc('أي جملة مكتوبة مزيان؟', 'Ich lerne Deutsch.', ['Ich lerne deutsch.', 'Ich Lerne Deutsch.', 'ich lerne Deutsch.'], '{{Deutsch}} كاتكتب بحرف كبير هنا. و{{lerne}} فعل ← صغير.'),
  tf('الأسماء (Nomen) كنكتبوها بحرف كبير: {{der Tisch}}.', true, 'كل Nomen ← حرف كبير.'),
  tf('نكتبو {{der tisch}} بحرف صغير.', false, 'الصحيح: {{der Tisch}} (T كبيرة).'),
  tf('أسماء الأشخاص كتبدا بحرف كبير: {{Achraf}}, {{Ferdaous}}.', true, 'الأسماء (Namen) ← حرف كبير.'),
  tf('نكتبو {{ich komme aus marokko}} كلها صغيرة.', false, 'الصحيح: {{Ich komme aus Marokko.}}'),
  tf('الأفعال كتكتب بحرف كبير: {{Ich Lerne Deutsch}}.', false, 'الأفعال (Verben) بحرف صغير: {{lerne}}.'),
  tf('الصفات كتكتب بحرف صغير: {{Das Auto ist schön.}}', true, 'الصفة {{schön}} صغيرة، والاسم {{Auto}} كبير.'),
  tf('{{Ihr}} (ديال {{Sie}} الاحترام) كتكتب بحرف كبير: {{Ihr Name}}.', true, 'الاحترام (Respekt): {{Sie / Ihr / Ihnen}} ← حرف كبير.'),
  tf('{{ihr}} بمعنى "أنتوما" فوسط الجملة بحرف صغير: {{Kommt ihr aus Marokko?}}', true, '{{ihr}} (أنتم) ماشي احترام ← صغير.'),
  mt([['1. Wort', 'Heute'], ['Namen', 'Achraf'], ['Nomen', 'Tisch'], ['Respekt', 'Ihr']], 'أول كلمة، الأسماء، الأشياء (Nomen)، والاحترام: كلشي بحرف كبير.'),
  od(['Wie', 'heißen', 'Sie?'], 'أول كلمة وSie (احترام) بحرف كبير.'),
  od(['Das', 'ist', 'ein', 'Tisch.'], '{{Das}} أول كلمة و{{Tisch}} اسم.')
];

// ============ 2. Konjugation: kommen, wohnen, lernen, heißen ============
var konj = [
  fl('Er ___ aus Rabat. (kommen)', 'kommt', '{{er / sie / es / man}} ← **-t**: {{kommt}}.', 'kommen'),
  fl('Du ___ aus Fès. (kommen)', 'kommst', '{{du}} ← **-st**: {{kommst}}.', 'kommen'),
  fl('Wir ___ aus Oujda. (kommen)', 'kommen', '{{wir}} ← **-en**: {{kommen}}.', 'kommen'),
  fl('Ihr ___ aus Spanien. (kommen)', 'kommt', '{{ihr}} ← **-t**: {{kommt}}.', 'kommen'),
  fl('Sie ___ aus Casablanca. (sie = هوما)', 'kommen', '{{sie}} (هوما) ← **-en**: {{kommen}}.', 'kommen'),
  fl('Ihr ___ in Berlin. (wohnen)', 'wohnt', '{{ihr}} ← **-t**: {{wohnt}}.', 'wohnen'),
  fl('Meine Eltern ___ in Tanger. (wohnen)', 'wohnen', 'الجمع ← **-en**: {{wohnen}}.', 'wohnen'),
  fl('Du ___ in Agadir. (wohnen)', 'wohnst', '{{du}} ← **-st**: {{wohnst}}.', 'wohnen'),
  fl('Man ___ hier gut. (wohnen)', 'wohnt', '{{man}} بحال {{er}} ← **-t**: {{wohnt}}.', 'wohnen'),
  fl('Wir ___ in Marrakesch. (wohnen)', 'wohnen', '{{wir}} ← **-en**.', 'wohnen'),
  fl('Ich ___ jeden Tag Deutsch. (lernen)', 'lerne', '{{ich}} ← **-e**: {{lerne}}.', 'lernen'),
  fl('Du ___ Französisch. (lernen)', 'lernst', '{{du}} ← **-st**: {{lernst}}.', 'lernen'),
  fl('Sie ___ Englisch. (sie = هي)', 'lernt', '{{sie}} (هي) ← **-t**: {{lernt}}.', 'lernen'),
  fl('Wir ___ zusammen. (lernen)', 'lernen', '{{wir}} ← **-en**.', 'lernen'),
  fl('Ihr ___ viel. (lernen)', 'lernt', '{{ihr}} ← **-t**: {{lernt}}.', 'lernen'),
  fl('Ich ___ Ferdaous. (heißen)', 'heiße', '{{ich}} ← **-e**: {{heiße}}.', 'heißen'),
  fl('Er ___ Achraf. (heißen)', 'heißt', '{{er}} ← **-t**: {{heißt}}.', 'heißen'),
  fl('Du ___ Farah. (heißen)', 'heißt', 'مع **du** كتطيح الـ **s**: {{du heißt}} (ماشي {{heißst}}).', 'heißen'),
  fl('Wir ___ Ilyass und Achraf. (heißen)', 'heißen', '{{wir}} ← **-en**.', 'heißen'),
  fl('Ihr ___ Müller. (heißen)', 'heißt', '{{ihr}} ← **-t**: {{heißt}}.', 'heißen'),
  mc('شنو هو {{du}} ديال {{heißen}}؟', 'heißt', ['heißst', 'heiße', 'heißet'], 'الفعل فيه **ß** ← {{du heißt}} (كتطيح الـ s ديال -st). الـ **st** المشطبة فالكراس.'),
  mc('شنو هو {{er / sie / es / man}} ديال {{kommen}}؟', 'kommt', ['kommen', 'kommst', 'komme'], '{{er / sie / es / man}} ← **-t**.'),
  mc('شنو هي النهاية ديال {{wir}} فالـ Präsens؟', '-en', ['-e', '-st', '-t'], '{{wir kommen · wohnen · lernen · heißen}} ← **-en**.'),
  mc('أي ضمائر كياخدو نفس الشكل ديال {{kommen}} (**-en**)؟', 'wir, sie (هوما), Sie', ['ich, du, er', 'du, ihr, wir', 'ich, wir, ihr'], '{{wir kommen · sie kommen · Sie kommen}}.'),
  tf('{{ihr kommt}} و {{er kommt}} عندهم نفس الشكل.', true, 'الاثنين ← **-t**.'),
  tf('نقولو: {{du heißst}}.', false, 'الصحيح: {{du heißt}}.'),
  tf('نقولو: {{ich kommst}}.', false, '{{ich}} ← **-e**: {{ich komme}}.'),
  mt([['ich', 'komme'], ['du', 'kommst'], ['wir', 'kommen'], ['ihr', 'kommt']], 'ich ← -e · du ← -st · wir ← -en · ihr ← -t.'),
  mt([['kommen', 'يجي'], ['wohnen', 'يسكن'], ['lernen', 'يتعلم'], ['heißen', 'كيسمى']], 'الأفعال الأربعة ديال الجدول.'),
  od(['Du', 'kommst', 'aus', 'Marokko.'], 'الفعل ثاني فالجملة.'),
  od(['Wir', 'wohnen', 'in', 'Oujda.'], 'الفعل ثاني فالجملة.'),
  od(['Ihr', 'lernt', 'Deutsch.'], 'الفعل ثاني فالجملة.'),
  od(['Er', 'heißt', 'Achraf.'], 'الفعل ثاني فالجملة.')
];

// ============ 3. Verben mit -d / -t ============
var dt = [
  fl('Ich ___ heute. (arbeiten)', 'arbeite', '{{ich}} ← **-e**: {{arbeite}}.', 'arbeiten'),
  fl('Du ___ viel. (arbeiten)', 'arbeitest', 'الجذر كيسالي بـ **t** ← كنزيدو **e**: {{du arbeitest}}.', 'arbeiten'),
  fl('Er ___ im Hotel. (arbeiten)', 'arbeitet', 'الجذر بـ **t** ← {{er arbeitet}} (كنزيدو e).', 'arbeiten'),
  fl('Wir ___ zusammen. (arbeiten)', 'arbeiten', '{{wir}} ← **-en**: {{arbeiten}}.', 'arbeiten'),
  fl('Ihr ___ am Samstag. (arbeiten)', 'arbeitet', '{{ihr arbeitet}} (كنزيدو e).', 'arbeiten'),
  fl('Sie ___ in Rabat. (sie = هوما, arbeiten)', 'arbeiten', '{{sie}} (هوما) ← **-en**.', 'arbeiten'),
  fl('Ich ___ dich ein. (einladen)', 'lade', '{{ich lade ... ein}}: الـ **ein** كتمشي للآخر.', 'einladen'),
  fl('Du ___ mich ein. (einladen)', 'lädst', '{{du lädst ... ein}} (a ← ä).', 'einladen'),
  fl('Er ___ Achraf ein. (einladen)', 'lädt', '{{er lädt ... ein}} (a ← ä).', 'einladen'),
  fl('Wir ___ unsere Freunde ein. (einladen)', 'laden', '{{wir laden ... ein}}.', 'einladen'),
  fl('Ihr ___ uns ein. (einladen)', 'ladet', 'الجذر بـ **d** ← {{ihr ladet}} (كنزيدو e).', 'einladen'),
  fl('Sie ___ ihn ein. (sie = هوما, einladen)', 'laden', '{{sie laden ... ein}}.', 'einladen'),
  fl('Ich lade dich ___. (einladen)', 'ein', 'الفعل مفصول (trennbar): **ein** كتمشي للآخر.', 'البريفيكس'),
  mc('شنو هو {{du}} ديال {{arbeiten}}؟', 'arbeitest', ['arbeitst', 'arbeite', 'arbeitet'], 'جذر بـ **t** + **st** ← كنزيدو **e** باش نقدرو ننطقو: {{arbeitest}}.'),
  mc('شنو هو {{ihr}} ديال {{arbeiten}}؟', 'arbeitet', ['arbeitst', 'arbeiten', 'arbeite'], '{{ihr arbeitet}} (**-et**).'),
  mc('شنو هو {{ihr}} ديال {{einladen}}؟', 'ladet ... ein', ['ladt ... ein', 'laden ... ein', 'ladest ... ein'], 'الجذر بـ **d** ← **-et**: {{ihr ladet ... ein}}.'),
  mc('إمتا كنزيدو **e** قبل **-st / -t**؟', 'ملي الجذر كيسالي بـ d أو t', ['ملي الجذر كيسالي بـ n', 'ديما', 'ملي الفعل مفصول'], 'مثال: {{arbeiten → arbeitest}}, {{einladen → ladet}}.'),
  tf('نقولو: {{er arbeitet}}.', true, 'الجذر بـ t ← كنزيدو e.'),
  tf('نقولو: {{du arbeitst}}.', false, 'الصحيح: {{du arbeitest}}.'),
  tf('{{einladen}} فعل مفصول (trennbar): {{Ich lade dich ein.}}', true, '{{ein}} كتمشي للآخر ديال الجملة.'),
  mt([['ich', 'arbeite'], ['du', 'arbeitest'], ['wir', 'arbeiten'], ['ihr', 'arbeitet']], 'du ← -est · ihr ← -et.'),
  od(['Ich', 'lade', 'dich', 'ein.'], '{{ein}} فالآخر.'),
  od(['Du', 'arbeitest', 'heute.'], 'الفعل ثاني.'),
  od(['Ihr', 'ladet', 'uns', 'ein.'], '{{ein}} فالآخر.')
];

// ============ 4. Hilfsverben: haben, sein ============
var hilfs = [
  fl('Ich ___ einen Hund. (haben)', 'habe', '{{ich habe}}.', 'haben'),
  fl('Du ___ Hunger. (haben)', 'hast', '{{du hast}}.', 'haben'),
  fl('Er ___ ein Auto. (haben)', 'hat', '{{er / sie / es / man hat}}.', 'haben'),
  fl('Wir ___ Zeit. (haben)', 'haben', '{{wir haben}}.', 'haben'),
  fl('Ihr ___ Glück. (haben)', 'habt', '{{ihr habt}}.', 'haben'),
  fl('Sie ___ zwei Kinder. (sie = هوما, haben)', 'haben', '{{sie haben}}.', 'haben'),
  fl('Ich ___ Marokkaner. (sein)', 'bin', '{{ich bin}}.', 'sein'),
  fl('Du ___ müde. (sein)', 'bist', '{{du bist}}.', 'sein'),
  fl('Sie ___ Lehrerin. (sie = هي, sein)', 'ist', '{{er / sie / es / man ist}}.', 'sein'),
  fl('Wir ___ in Oujda. (sein)', 'sind', '{{wir sind}}.', 'sein'),
  fl('Ihr ___ zu spät. (sein)', 'seid', '{{ihr seid}}.', 'sein'),
  fl('Sie ___ Studenten. (sie = هوما, sein)', 'sind', '{{sie sind}}.', 'sein'),
  mc('شنو هو {{ihr}} ديال {{sein}}؟', 'seid', ['seit', 'sind', 'ist'], '{{ihr seid}}.'),
  mc('شنو هو {{er / sie / es}} ديال {{haben}}؟', 'hat', ['habt', 'hast', 'haben'], '{{er hat}}.'),
  mc('شنو كنقولو ملي ما سمعناش مزيان وبغينا الشخص يعاود؟', 'Wie bitte?', ['Wie geht es Ihnen?', 'Wie heißen Sie?', 'Wie alt sind Sie?'], '{{Wie bitte?}} = كيفاش؟ (عاود).'),
  mc('شنو معنى {{helfen}}؟', 'يعاون (aider)', ['يعيش', 'يحب', 'يمشي'], '{{helfen}} = aider.'),
  tf('{{ihr seid}} هو الشكل الصحيح.', true, '{{ihr seid}}.'),
  tf('نقولو: {{ihr sind}}.', false, 'الصحيح: {{ihr seid}}.'),
  tf('{{wir haben}} و {{sie haben}} نفس الشكل.', true, 'الاثنين ← {{haben}}.'),
  tf('{{haben}} = avoir و {{sein}} = être.', true, 'الأفعال المساعدة (Hilfsverben).'),
  mt([['haben', 'avoir'], ['sein', 'être'], ['helfen', 'aider'], ['Wie bitte?', 'كيفاش؟ (عاود)']], 'الأفعال المساعدة + العبارة.'),
  mt([['ich', 'bin'], ['du', 'bist'], ['wir', 'sind'], ['ihr', 'seid']], 'تصريف {{sein}}.'),
  mt([['ich', 'habe'], ['du', 'hast'], ['er', 'hat'], ['ihr', 'habt']], 'تصريف {{haben}}.'),
  od(['Ich', 'habe', 'einen', 'Hund.'], 'الفعل ثاني.'),
  od(['Du', 'bist', 'müde.'], 'الفعل ثاني.')
];

// ============ 5. Die Wiederholung vermeiden ============
var wieder = [
  mc('شنو كيدير الضمير {{er}} فالجملة؟', 'كيعوض (ersetzt) الاسم باش ما نعاودوش', ['كيبدل الفعل', 'كيدير السؤال', 'كيزيد الاحترام'], '{{er}} Personalpronomen كيعوض {{Achraf}}.'),
  mc('شنو الجملة الصحيحة (بلا تكرار)؟', 'Das ist Achraf, er kommt aus Marokko, er lernt Deutsch.', ['Das ist Achraf, Achraf kommt aus Marokko, Achraf lernt Deutsch.', 'Das ist Achraf, sie kommt aus Marokko, sie lernt Deutsch.', 'Das ist Achraf, wir kommen aus Marokko.'], 'بلاصة تكرار {{Achraf}} كنستعملو {{er}}.'),
  mc('شنو الجملة الصحيحة (بلا تكرار)؟', 'Das ist Ferdaous, sie kommt aus Marokko, sie lernt Deutsch.', ['Das ist Ferdaous, er kommt aus Marokko, er lernt Deutsch.', 'Das ist Ferdaous, Ferdaous kommt aus Marokko, Ferdaous lernt Deutsch.', 'Das ist Ferdaous, ihr kommt aus Marokko.'], '{{Ferdaous}} امرأة ← {{sie}}.'),
  fl('Das ist Achraf, ___ kommt aus Marokko.', 'er', 'للرجل ← {{er}}.', 'er / sie'),
  fl('Das ist Ferdaous, ___ lernt Deutsch.', 'sie', 'للمرأة ← {{sie}}.', 'er / sie'),
  fl('Das sind Achraf und Ferdaous, ___ kommen aus Marokko.', 'sie', 'للجمع ← {{sie}} (+ الفعل **-en**).', 'er / sie'),
  fl('Das ist Ilyass. ___ wohnt in Oujda.', 'Er', 'رجل ← {{Er}}.', 'er / sie'),
  fl('Das ist Farah. ___ ist Lehrerin.', 'Sie', 'امرأة ← {{Sie}}.', 'er / sie'),
  tf('{{Wer ist das? — Das ist Achraf, Achraf kommt aus Marokko.}} هادي جملة مزيانة بلا تكرار.', false, 'فيها تكرار ديال {{Achraf}}. الأحسن: {{er kommt}}.'),
  tf('ملي كنعوضو {{Ferdaous}} كنقولو {{er}}.', false, 'مؤنث ← {{sie}}.'),
  tf('ملي كنعوضو {{Achraf und Ferdaous}} كنقولو {{sie}}.', true, 'الجمع ← {{sie}} + {{kommen}}.'),
  tf('{{er}} هو Personalpronomen.', true, '{{er}} = ضمير شخصي.'),
  mt([['Achraf', 'er'], ['Ferdaous', 'sie'], ['Ilyass und Achraf', 'sie (هوما)'], ['das Kind', 'es']], 'الضمير حسب الاسم.'),
  od(['Das', 'ist', 'Achraf,', 'er', 'lernt', 'Deutsch.'], 'الفعل ثاني فكل جملة.'),
  od(['Das', 'ist', 'Ferdaous,', 'sie', 'kommt', 'aus', 'Marokko.'], 'الفعل ثاني فكل جملة.')
];

// ============ 6. Starke und schwache Verben ============
var starke = [
  fl('Du ___ Arabisch und Französisch. (sprechen)', 'sprichst', 'e ← i: {{du sprichst}}.', 'sprechen'),
  fl('Er ___ Englisch. (sprechen)', 'spricht', 'e ← i: {{er spricht}}.', 'sprechen'),
  fl('Du ___ ein Buch. (lesen)', 'liest', 'e ← ie: {{du liest}}.', 'lesen'),
  fl('Sie ___ die Zeitung. (sie = هي, lesen)', 'liest', 'e ← ie: {{sie liest}}.', 'lesen'),
  fl('Du ___ den Bus. (sehen)', 'siehst', 'e ← ie: {{du siehst}}.', 'sehen'),
  fl('Er ___ einen Film. (sehen)', 'sieht', 'e ← ie: {{er sieht}}.', 'sehen'),
  fl('Du ___ nach Rabat. (fahren)', 'fährst', 'a ← ä: {{du fährst}}.', 'fahren'),
  fl('Er ___ mit dem Zug. (fahren)', 'fährt', 'a ← ä: {{er fährt}}.', 'fahren'),
  fl('Du ___ einen Apfel. (essen)', 'isst', 'e ← i: {{du isst}}.', 'essen'),
  fl('Sie ___ Pizza. (sie = هي, essen)', 'isst', 'e ← i: {{sie isst}}.', 'essen'),
  fl('Du ___ einen Tee. (nehmen)', 'nimmst', 'e ← i: {{du nimmst}}.', 'nehmen'),
  fl('Er ___ den Bus. (nehmen)', 'nimmt', 'e ← i: {{er nimmt}}.', 'nehmen'),
  fl('Du ___ mir. (helfen)', 'hilfst', 'e ← i: {{du hilfst}}.', 'helfen'),
  fl('Er ___ seiner Mutter. (helfen)', 'hilft', 'e ← i: {{er hilft}}.', 'helfen'),
  fl('Du ___ mir das Buch. (geben)', 'gibst', 'e ← i: {{du gibst}}.', 'geben'),
  fl('Sie ___ ihm ein Geschenk. (sie = هي, geben)', 'gibt', 'e ← i: {{sie gibt}}.', 'geben'),
  fl('Du ___ lange. (schlafen)', 'schläfst', 'a ← ä: {{du schläfst}}.', 'schlafen'),
  fl('Er ___ noch. (schlafen)', 'schläft', 'a ← ä: {{er schläft}}.', 'schlafen'),
  fl('Du ___ schnell. (laufen)', 'läufst', 'au ← äu: {{du läufst}}.', 'laufen'),
  fl('Sie ___ jeden Tag. (sie = هي, laufen)', 'läuft', 'au ← äu: {{sie läuft}}.', 'laufen'),
  fl('Du ___ das Auto. (waschen)', 'wäschst', 'a ← ä: {{du wäschst}}.', 'waschen'),
  fl('Er ___ die Hände. (waschen)', 'wäscht', 'a ← ä: {{er wäscht}}.', 'waschen'),
  fl('Er ___ vom Stuhl. (fallen)', 'fällt', 'a ← ä: {{er fällt}}.', 'fallen'),
  fl('Du ___ deine Freunde. (treffen)', 'triffst', 'e ← i: {{du triffst}}.', 'treffen'),
  fl('Er ___ seine Freundin. (treffen)', 'trifft', 'e ← i: {{er trifft}}.', 'treffen'),
  fl('Du ___ alles. (vergessen)', 'vergisst', 'e ← i: {{du vergisst}}.', 'vergessen'),
  fl('Er ___ seine Tasche. (vergessen)', 'vergisst', 'e ← i: {{er vergisst}}.', 'vergessen'),
  fl('Du ___ gern Tee. (trinken)', 'trinkst', '{{trinken}} ضعيف (schwach) ← كيتصرف عادي.', 'trinken'),
  fl('Er ___ Wasser. (trinken)', 'trinkt', '{{trinken}} عادي: {{er trinkt}}.', 'trinken'),
  mc('شنو الفرق بين Starke و Schwache Verben؟', 'Starke = غير منتظمة، Schwache = منتظمة', ['Starke = منتظمة، Schwache = غير منتظمة', 'Starke = كتبدا بحرف كبير', 'ما كاين حتى فرق'], '{{Starke Verben}} = Unregelmäßige · {{Schwache Verben}} = Regelmäßige.'),
  mc('فين كيتبدل الفعل القوي (Starke Verb)؟', 'غير مع du و er / sie / es / man', ['مع ich و wir', 'مع كل الضمائر', 'غير مع wir و sie'], 'كيتبدل غير فـ {{du}} و {{er / sie / es / man}}.'),
  mc('شمن فعل كيتبدل e ← i؟', 'sprechen', ['lernen', 'wohnen', 'kommen'], '{{sprechen}}: du sprichst. الباقي عاديين.'),
  mc('شمن فعل كيتبدل e ← ie؟', 'lesen', ['essen', 'geben', 'nehmen'], '{{lesen}}: du liest · {{sehen}}: du siehst.'),
  mc('شمن فعل كيتبدل a ← ä؟', 'fahren', ['helfen', 'sehen', 'geben'], '{{fahren}}: du fährst.'),
  mc('شنو هو {{du}} ديال {{lesen}}؟', 'liest', ['lest', 'lisst', 'läst'], '{{du liest}} (e ← ie).'),
  mc('الفعل {{lernen}} قوي ولا ضعيف؟', 'Schwach (منتظم)', ['Stark (غير منتظم)'], '{{lernen}} عادي: lerne · lernst · lernt.'),
  mc('الفعل {{sprechen}} قوي ولا ضعيف؟', 'Stark (غير منتظم)', ['Schwach (منتظم)'], '{{sprechen}}: du sprichst · er spricht.'),
  tf('نقولو: {{ich spreche}} (بلا تبديل).', true, 'مع {{ich}} ما كيتبدلش حتى فعل قوي.'),
  tf('نقولو: {{wir fahren}} (بلا تبديل).', true, 'مع {{wir}} ما كيتبدلش.'),
  tf('نقولو: {{ihr sprecht}} (بلا تبديل).', true, 'مع {{ihr}} ما كيتبدلش.'),
  tf('نقولو: {{du fahrst}}.', false, 'الصحيح: {{du fährst}} (a ← ä).'),
  tf('نقولو: {{er lesst}}.', false, 'الصحيح: {{er liest}}.'),
  tf('نقولو: {{er geben}}.', false, 'الصحيح: {{er gibt}}.'),
  mt([['sprechen', 'du sprichst'], ['lesen', 'du liest'], ['fahren', 'du fährst'], ['sehen', 'du siehst'], ['tragen', 'du trägst']], 'التبديل مع {{du}}.'),
  mt([['essen', 'er isst'], ['nehmen', 'er nimmt'], ['schlafen', 'er schläft'], ['laufen', 'er läuft'], ['fallen', 'er fällt']], 'التبديل مع {{er}}.'),
  od(['Du', 'sprichst', 'gut', 'Deutsch.'], 'الفعل ثاني.'),
  od(['Er', 'liest', 'ein', 'Buch.'], 'الفعل ثاني.'),
  od(['Sie', 'fährt', 'nach', 'Rabat.'], 'الفعل ثاني.'),
  od(['Du', 'isst', 'einen', 'Apfel.'], 'الفعل ثاني.')
];

module.exports = [
  { id: 'g-gross', sec: 'Grammatik', title: 'Großschreibung', ar: 'الكتابة بالحرف الكبير',
    n: '<p><b>شمن كلمات كنكتبوها بحرف كبير؟</b></p><p>1. <b>أول كلمة</b> فالجملة: <span class="de">Heute lerne ich Deutsch.</span><br>2. <b>Namen</b> (أسماء الأشخاص): <span class="de">Achraf, Ferdaous</span><br>3. <b>Nomen</b> (أسماء الأشياء): <span class="de">der Tisch, das Buch</span><br>4. <b>Respekt</b> (الاحترام): <span class="de">Sie, Ihr, Ihnen</span></p>', q: gross },
  { id: 'g-konj', sec: 'Grammatik', title: 'Konjugation: kommen, wohnen, lernen, heißen', ar: 'تصريف الأفعال في المضارع',
    n: T([['', 'kommen', 'wohnen', 'lernen', 'heißen'], ['ich', 'komme', 'wohne', 'lerne', 'heiße'], ['du', 'kommst', 'wohnst', 'lernst', 'heißt'], ['er, sie, es, man', 'kommt', 'wohnt', 'lernt', 'heißt'], ['wir', 'kommen', 'wohnen', 'lernen', 'heißen'], ['ihr', 'kommt', 'wohnt', 'lernt', 'heißt'], ['sie, Sie', 'kommen', 'wohnen', 'lernen', 'heißen']]) + '<p>مع <span class="de">heißen</span>: <span class="de">du heißt</span> (كتطيح الـ s).</p>', q: konj },
  { id: 'g-dt', sec: 'Grammatik', title: 'Verben mit d / t: arbeiten, einladen', ar: 'الأفعال اللي جذرها كيسالي بـ d أو t',
    n: '<p>ملي الجذر كيسالي بـ <b>d</b> أو <b>t</b> كنزيدو <b>e</b>: <span class="de">du arbeitest · er arbeitet · ihr arbeitet</span></p>' + T([['', 'einladen (stark / trennbar)', 'arbeiten'], ['ich', 'lade ... ein', 'arbeite'], ['du', 'lädst ... ein', 'arbeitest'], ['er, sie, es, man', 'lädt ... ein', 'arbeitet'], ['wir', 'laden ... ein', 'arbeiten'], ['ihr', 'ladet ... ein', 'arbeitet'], ['sie, Sie', 'laden ... ein', 'arbeiten']]), q: dt },
  { id: 'g-hilfs', sec: 'Grammatik', title: 'Hilfsverben: haben, sein', ar: 'الأفعال المساعدة',
    n: '<p><span class="de">helfen</span> = aider</p>' + T([['', 'haben (avoir)', 'sein (être)'], ['ich', 'habe', 'bin'], ['du', 'hast', 'bist'], ['er, sie, es, man', 'hat', 'ist'], ['wir', 'haben', 'sind'], ['ihr', 'habt', 'seid'], ['sie, Sie', 'haben', 'sind']]) + '<p><span class="de">Wie bitte?</span> = كيفاش؟ (عاود)</p>', q: hilfs },
  { id: 'g-wieder', sec: 'Grammatik', title: 'Die Wiederholung vermeiden', ar: 'تجنب التكرار',
    n: '<p><span class="de">Wer ist das?</span><br>✗ <span class="de">Das ist Achraf, <s>Achraf</s> kommt aus Marokko, <s>Achraf</s> lernt Deutsch.</span><br>✓ <span class="de">Das ist Achraf, <mark>er</mark> kommt aus Marokko, <mark>er</mark> lernt Deutsch.</span><br>✓ <span class="de">Das ist Ferdaous, <mark>sie</mark> kommt aus Marokko, <mark>sie</mark> lernt Deutsch.</span><br>✓ <span class="de">Das sind Achraf und Ferdaous, <mark>sie</mark> kommen aus Marokko, <mark>sie</mark> lernen Deutsch.</span></p><p><span class="de">„er“ ist ein Personalpronomen, es ersetzt Achraf.</span> (كيعوض)</p>', q: wieder },
  { id: 'g-starke', sec: 'Grammatik', title: 'Starke und schwache Verben', ar: 'الأفعال القوية (غير المنتظمة) والضعيفة (المنتظمة)',
    n: '<p><b>Schwache Verben</b> = Regelmäßige: <span class="de">lernen</span><br><b>Starke Verben</b> = Unregelmäßige: كيتبدلو غير مع <b>du</b> و <b>er / sie / es / man</b>.</p>' + T([['', 'lernen', 'sprechen', 'lesen', 'sehen', 'fahren'], ['ich', 'lerne', 'spreche', 'lese', 'sehe', 'fahre'], ['du', 'lernst', 'sprichst', 'liest', 'siehst', 'fährst'], ['er, sie, es, man', 'lernt', 'spricht', 'liest', 'sieht', 'fährt'], ['wir', 'lernen', 'sprechen', 'lesen', 'sehen', 'fahren'], ['ihr', 'lernt', 'sprecht', 'lest', 'seht', 'fahrt'], ['sie, Sie', 'lernen', 'sprechen', 'lesen', 'sehen', 'fahren']]) +
      '<p><span class="de">e → i:</span> helfen, sprechen, essen, geben, nehmen, treffen, vergessen<br><span class="de">e → ie:</span> lesen, sehen<br><span class="de">a → ä:</span> fahren, schlafen, laufen, tragen, waschen, fallen</p>' +
      T([['', 'essen', 'trinken', 'nehmen'], ['ich', 'esse', 'trinke', 'nehme'], ['du', 'isst', 'trinkst', 'nimmst'], ['er, sie, es, man', 'isst', 'trinkt', 'nimmt'], ['wir', 'essen', 'trinken', 'nehmen'], ['ihr', 'esst', 'trinkt', 'nehmt'], ['sie, Sie', 'essen', 'trinken', 'nehmen']]), q: starke }
];
