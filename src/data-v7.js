// Vokabular (notebook Dec 12): Düfte, Erzählen, Gehalt · Beruf, Vor-/Nachteile, Pendeln · Erstens … Zehntens, Ansprüche
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt, V = L.V, parse = L.parse, table = L.table, gen = L.gen;
function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }

// ---------- 1) Düfte, Erzählen & Gehalt (page 1) ----------
var e1 = parse([
  'der Duft|الرائحة الزكية (الطيبة)', 'duften|تفوح منه رائحة زكية (فعل)', 'Die Blumen duften|الزهور تفوح منها رائحة زكية',
  'der Gestank|الرائحة الكريهة', 'der Müll|الزبل', 'stinken|تفوح منه رائحة كريهة', 'Der Müll stinkt|الزبل تفوح منه رائحة كريهة',
  'erzählen|يحكي', 'Erzähl mal|احكي لي', 'Erzähl mir deine Geschichte|احكي لي القصة ديالك',
  'Ehrlich gesagt habe ich keine Lust|بصراحة ما عنديش الرغبة',
  'anstrengend|مرهق', 'Die Arbeit ist sehr anstrengend|الخدمة مرهقة بزاف',
  'unter uns|بيناتنا', 'Das bleibt unter uns|هادشي يبقى بيناتنا',
  'das Einkommen|الدخل', 'das Gehalt|الراتب (salaire)', 'der Lohn|الأجرة',
  'wählen|ينتخب / يختار', 'die Wahl|الانتخابات / الاختيار'
]);
var NOTE1 = fm('<p><b>الدخل والراتب والأجرة:</b> {{das Einkommen}} = الدخل · {{das Gehalt}} = الراتب · {{der Lohn}} = الأجرة.</p>' +
  '<p><b>الروائح:</b> {{der Duft}} / {{duften}} = رائحة زكية · {{der Gestank}} / {{stinken}} = رائحة كريهة.</p>');
var q1 = gen(e1, { match: 3 }).concat([
  mc('شنو الفرق بين {{der Duft}} و {{der Gestank}}؟', '{{Duft}} = رائحة زكية · {{Gestank}} = رائحة كريهة', ['{{Duft}} = رائحة كريهة · {{Gestank}} = رائحة زكية', 'نفس المعنى', '{{Duft}} = الزبل · {{Gestank}} = الزهور'], '{{der Duft}} = رائحة زكية · {{der Gestank}} = رائحة كريهة.'),
  mc('الزهور ريحتها زوينة. شنو كنقول؟', 'Die Blumen duften.', ['Die Blumen stinken.', 'Der Müll duftet.', 'Der Müll stinkt.'], '{{duften}} = تفوح منه رائحة زكية.'),
  mc('الزبل ريحتو خايبة. شنو كنقول؟', 'Der Müll stinkt.', ['Der Müll duftet.', 'Die Blumen stinken.', 'Die Blumen duften.'], '{{stinken}} = تفوح منه رائحة كريهة.'),
  mc('بغيتي واحد يحكي ليك القصة. شنو كتقول؟', 'Erzähl mir deine Geschichte.', ['Ehrlich gesagt.', 'Das bleibt unter uns.', 'Die Arbeit ist anstrengend.'], '{{Erzähl mir deine Geschichte}} = احكي لي القصة ديالك.'),
  mc('بغيتي تقول لواحد: هادشي يبقى بيناتنا. شنو كتقول؟', 'Das bleibt unter uns.', ['Das ist ehrlich gesagt.', 'Erzähl mal.', 'Der Müll stinkt.'], '{{unter uns}} = بيناتنا.'),
  mc('شنو هو {{das Gehalt}}؟', 'الراتب', ['الأجرة', 'الدخل', 'الانتخابات'], '{{das Gehalt}} = الراتب · {{der Lohn}} = الأجرة · {{das Einkommen}} = الدخل.'),
  mc('شنو هو {{der Lohn}}؟', 'الأجرة', ['الراتب', 'الدخل', 'الاختيار'], '{{der Lohn}} = الأجرة.'),
  mc('شنو هو {{das Einkommen}}؟', 'الدخل', ['الراتب', 'الأجرة', 'الزبل'], '{{das Einkommen}} = الدخل.'),
  mc('شنو معنى {{wählen}}؟', 'ينتخب / يختار', ['يحكي', 'يثق', 'يكري'], '{{wählen}} = ينتخب / يختار · {{die Wahl}} = الانتخابات / الاختيار.'),
  fl('Die Blumen ___. (تفوح منها رائحة زكية: duften)', ['duften'], '{{Die Blumen duften.}}', 'd...'),
  fl('Der Müll ___. (تفوح منه رائحة كريهة: stinken)', ['stinkt'], '{{Der Müll stinkt.}}', 's...'),
  fl('Erzähl ___ deine Geschichte. (لي)', ['mir'], '{{Erzähl mir deine Geschichte.}}', 'm...'),
  fl('Das bleibt ___ uns. (بيناتنا)', ['unter'], '{{Das bleibt unter uns.}}', 'u...'),
  fl('Die Arbeit ist sehr ___. (مرهقة)', ['anstrengend'], '{{anstrengend}} = مرهق.', 'a...'),
  tf('{{der Gestank}} = الرائحة الزكية.', false, '{{der Gestank}} = الرائحة الكريهة · {{der Duft}} = الرائحة الزكية.'),
  tf('{{das Gehalt}} = الراتب.', true, '{{das Gehalt}} = الراتب (salaire).'),
  tf('{{Ehrlich gesagt}} = بصراحة.', true, '{{ehrlich gesagt}} = بصراحة.'),
  od(['Die', 'Blumen', 'duften.'], 'الزهور تفوح منها رائحة زكية.'),
  od(['Der', 'Müll', 'stinkt.'], 'الزبل تفوح منه رائحة كريهة.'),
  od(['Erzähl', 'mir', 'deine', 'Geschichte.'], 'احكي لي القصة ديالك.'),
  od(['Das', 'bleibt', 'unter', 'uns.'], 'هادشي يبقى بيناتنا.'),
  od(['Die', 'Arbeit', 'ist', 'sehr', 'anstrengend.'], 'الخدمة مرهقة بزاف.')
]);

// ---------- 2) Beruf, Vor- & Nachteile, Pendeln (page 2) ----------
var e2 = parse([
  'Ich wähle einen Beruf|كنختار مهنة',
  'faul|كسول / معگاز', 'fleißig|مجتهد', 'arbeitsam|خدوم / دمّار (كيخدم بضمير مزيان)', 'Ahmed ist sehr fleißig|أحمد مجتهد جدا',
  'die Statistik|الإحصائية', 'die Statistiken|الإحصائيات', 'Die Statistiken besagen ...|الدراسة تقول / تفيد ...',
  'der Ausgleich|l\'équilibre (التوازن)',
  'sauber machen|ينظف', 'Ich mache mein Zimmer sauber|أنا نظف غرفتي',
  'abschließen|يسد بالمفتاح / يكمل شي حاجة', 'Ich schließe meine Ausbildung ab|كانكمل التكوين ديالي', 'Ich schließe die Tür ab|كانغلق الباب بالمفتاح',
  'über 100|أكثر من 100', 'unter 100|أقل من 100',
  'der Nachteil|السلبية', 'die Nachteile|السلبيات / العيوب', 'der Vorteil|الإيجابية', 'die Vorteile|الإيجابيات',
  'Ein Vorteil ist das gute Gehalt|واحد الإيجابية هي الراتب مزيان', 'Ein Nachteil ist der lange Arbeitsweg|واحد السلبية هي الطريق الطويل للعمل',
  'pendeln|faire la navette', 'Ich pendle zwischen Oujda und Berkane|كنتنقل بين وجدة وبركان (la navette)',
  'der Verkehr|حركة المرور', 'Der Verkehr ist heute sehr stark|حركة المرور اليوم كثيفة جدا',
  'kennen|كانعرف شخص / مكان / حاجة', 'Ich kenne Oujda|كانعرف وجدة',
  'wissen|يعرف (معلومة)', 'Wie spät ist es? Ich weiß nicht|كم الساعة؟ أنا لا أدري'
]);
var NOTE2 = fm('<p><b>{{kennen}} و {{wissen}}:</b> {{kennen}} = كنعرف شخص / مكان / حاجة ({{Ich kenne Oujda}}) · {{wissen}} = كنعرف معلومة ({{Ich weiß nicht}}).</p>' +
  '<p><b>{{abschließen}}:</b> كيجي بجوج معاني: نسد بالمفتاح ({{die Tür abschließen}}) ولا نكمل شي حاجة ({{die Ausbildung abschließen}}).</p>');
var q2 = gen(e2, { match: 4 }).concat([
  mc('شنو الفرق بين {{kennen}} و {{wissen}}؟', '{{kennen}} = نعرف شخص/مكان · {{wissen}} = نعرف معلومة', ['{{kennen}} = نعرف معلومة · {{wissen}} = نعرف شخص/مكان', 'نفس المعنى', '{{kennen}} = نكتب · {{wissen}} = نقرا'], '{{Ich kenne Oujda}} (مكان) · {{Ich weiß nicht}} (معلومة).'),
  mc('كانعرف وجدة. شنو كنقول؟', 'Ich kenne Oujda.', ['Ich weiß Oujda.', 'Ich pendle Oujda.', 'Ich wähle Oujda.'], '{{kennen}} = نعرف شخص / مكان.'),
  mc('شنو الفرق بين {{der Vorteil}} و {{der Nachteil}}؟', '{{Vorteil}} = إيجابية · {{Nachteil}} = سلبية', ['{{Vorteil}} = سلبية · {{Nachteil}} = إيجابية', 'نفس المعنى', '{{Vorteil}} = الراتب · {{Nachteil}} = الكراء'], '{{der Vorteil}} = الإيجابية · {{der Nachteil}} = السلبية.'),
  mc('شنو معنى {{die Vorteile}}؟', 'الإيجابيات', ['السلبيات / العيوب', 'الإحصائيات', 'الانتخابات'], '{{der Vorteil}} ← {{die Vorteile}} = الإيجابيات.'),
  mc('شنو معنى {{die Nachteile}}؟', 'السلبيات / العيوب', ['الإيجابيات', 'الإحصائيات', 'الطلبات'], '{{der Nachteil}} ← {{die Nachteile}} = السلبيات.'),
  mc('كانغلق الباب بالمفتاح. شنو كنقول؟', 'Ich schließe die Tür ab.', ['Ich mache die Tür sauber.', 'Ich pendle die Tür.', 'Ich kenne die Tür.'], '{{abschließen}} = يسد بالمفتاح.'),
  mc('كانكمل التكوين ديالي. شنو كنقول؟', 'Ich schließe meine Ausbildung ab.', ['Ich mache meine Ausbildung sauber.', 'Ich wähle meine Ausbildung.', 'Ich kenne meine Ausbildung.'], '{{abschließen}} = يكمل شي حاجة.'),
  mc('حركة المرور اليوم كثيفة جدا. شنو كنقول؟', 'Der Verkehr ist heute sehr stark.', ['Der Verkehr ist heute sehr faul.', 'Der Verkehr ist heute unter uns.', 'Der Verkehr pendelt heute.'], '{{der Verkehr}} = حركة المرور.'),
  mc('شنو معنى {{unter 100}}؟', 'أقل من 100', ['أكثر من 100', 'بين 100', '100 بالضبط'], '{{über 100}} = أكثر من 100 · {{unter 100}} = أقل من 100.'),
  mc('شنو معنى {{pendeln}}؟', 'faire la navette (يتنقل بين بلاصتين)', ['ينظف', 'ينتخب', 'يحكي'], '{{Ich pendle zwischen Oujda und Berkane}}.'),
  fl('Ich ___ mein Zimmer sauber. (نظف: machen)', ['mache'], '{{sauber machen}} ← {{Ich mache mein Zimmer sauber.}}', 'm...'),
  fl('Ich schließe die Tür ___. (بالمفتاح)', ['ab'], '{{abschließen}}: **ab** كتمشي للآخر.', 'a...'),
  fl('Ich ___ meine Ausbildung ab. (كانكمل: schließen)', ['schließe'], '{{Ich schließe meine Ausbildung ab.}}', 's...'),
  fl('Ein ___ ist das gute Gehalt. (إيجابية)', ['Vorteil'], '{{Ein Vorteil ist das gute Gehalt.}}', 'V...'),
  fl('Ein ___ ist der lange Arbeitsweg. (سلبية)', ['Nachteil'], '{{Ein Nachteil ist der lange Arbeitsweg.}}', 'N...'),
  fl('Ich ___ zwischen Oujda und Berkane. (pendeln)', ['pendle'], '{{Ich pendle zwischen Oujda und Berkane.}}', 'p...'),
  fl('Ich ___ Oujda. (كانعرف: kennen)', ['kenne'], '{{Ich kenne Oujda.}}', 'k...'),
  tf('{{faul}} = مجتهد.', false, '{{faul}} = كسول · {{fleißig}} = مجتهد.'),
  tf('{{Ahmed ist sehr fleißig.}} = أحمد مجتهد جدا.', true, '{{fleißig}} = مجتهد.'),
  tf('{{die Statistiken}} = الإحصائيات.', true, '{{die Statistik}} (مفرد) ← {{die Statistiken}} (جمع).'),
  tf('{{über 100}} = أقل من 100.', false, '{{über 100}} = أكثر من 100 · {{unter 100}} = أقل من 100.'),
  od(['Ich', 'wähle', 'einen', 'Beruf.'], 'كنختار مهنة.'),
  od(['Ahmed', 'ist', 'sehr', 'fleißig.'], 'أحمد مجتهد جدا.'),
  od(['Ich', 'mache', 'mein', 'Zimmer', 'sauber.'], 'أنا نظف غرفتي.'),
  od(['Ich', 'schließe', 'die', 'Tür', 'ab.'], 'كانغلق الباب بالمفتاح.'),
  od(['Ein', 'Vorteil', 'ist', 'das', 'gute', 'Gehalt.'], 'واحد الإيجابية هي الراتب مزيان.'),
  od(['Ich', 'pendle', 'zwischen', 'Oujda', 'und', 'Berkane.'], 'كنتنقل بين وجدة وبركان.'),
  od(['Der', 'Verkehr', 'ist', 'heute', 'sehr', 'stark.'], 'حركة المرور اليوم كثيفة جدا.')
]);

// ---------- 3) Aufzählen: Erstens … Zehntens & Ansprüche (page 3) ----------
var e3 = parse([
  'die Verbindung|الاتصال', 'die Internetverbindung|الاتصال بالإنترنيت',
  'der Anspruch|الطلب (المطلب)', 'die Ansprüche|الطلبات (المتطلبات)', 'Die Ansprüche sind sehr hoch|المتطلبات مرتفعة بزاف',
  'Kleinkinder – kleine Sorgen|أطفال صغار – مشاكل صغيرة', 'Großkinder – große Sorgen|أطفال كبار – مشاكل كبيرة',
  'erstens|أولا', 'zweitens|ثانيا', 'drittens|ثالثا', 'viertens|رابعا', 'fünftens|خامسا', 'sechstens|سادسا', 'siebtens|سابعا', 'achtens|ثامنا', 'neuntens|تاسعا', 'zehntens|عاشرا',
  'Erstens ist die Arbeit interessant. Zweitens ist das Gehalt gut|أولا العمل ممتع. ثانيا الراتب جيد',
  'Sie arbeiten beide|جوج كايخدمو', 'Beide arbeiten|جوج كايخدمو',
  'Sie haben kein Problem mit der Miete|ماعندهم حتى مشكل مع الكراء', 'Sie können die Miete problemlos bezahlen|يقدرو يخلصو الكراء بدون مشاكل'
]);
var NOTE3 = fm('<p><b>الترتيب (Erstens ...):</b> كنزيدو <b>-ens</b> للرقم الترتيبي: {{erstens}} · {{zweitens}} · {{drittens}} · {{viertens}} · {{fünftens}} · {{sechstens}} · {{siebtens}} · {{achtens}} · {{neuntens}} · {{zehntens}}.</p>');
var q3 = gen(e3, { match: 4 }).concat([
  mc('شنو معنى {{erstens}}؟', 'أولا', ['ثانيا', 'ثالثا', 'عاشرا'], '{{erstens}} = أولا.'),
  mc('شنو معنى {{drittens}}؟', 'ثالثا', ['أولا', 'رابعا', 'خامسا'], '{{drittens}} = ثالثا.'),
  mc('شنو معنى {{zehntens}}؟', 'عاشرا', ['تاسعا', 'ثامنا', 'أولا'], '{{zehntens}} = عاشرا.'),
  mc('كيفاش كنقولو «رابعا» بالألمانية؟', 'viertens', ['vierstens', 'vierten', 'dritttens'], '«رابعا» = {{viertens}}.'),
  mc('كيفاش كنقولو «سابعا» بالألمانية؟', 'siebtens', ['sechstens', 'achtens', 'siebenstens'], '«سابعا» = {{siebtens}}.'),
  mc('شنو معنى {{die Ansprüche sind sehr hoch}}؟', 'المتطلبات مرتفعة بزاف', ['الطلبات قليلة', 'الراتب مزيان', 'جوج كايخدمو'], '{{der Anspruch}} ← {{die Ansprüche}}.'),
  mc('شنو معنى {{Kleinkinder – kleine Sorgen}}؟', 'أطفال صغار – مشاكل صغيرة', ['أطفال كبار – مشاكل كبيرة', 'أطفال صغار – مشاكل كبيرة', 'الأطفال ما عندهم مشاكل'], '{{Großkinder – große Sorgen}} = أطفال كبار – مشاكل كبيرة.'),
  mc('جوج كايخدمو. شنو كنقولو؟', 'Beide arbeiten.', ['Beide kennen.', 'Beide wählen.', 'Beide stinken.'], '{{beide}} = جوج.'),
  fl('___ ist die Arbeit interessant. (أولا)', ['Erstens'], '{{Erstens ist die Arbeit interessant.}}', 'E...'),
  fl('Zweitens ist das ___ gut. (الراتب)', ['Gehalt'], '{{Zweitens ist das Gehalt gut.}}', 'G...'),
  fl('Die Ansprüche sind sehr ___. (مرتفعة)', ['hoch'], '{{Die Ansprüche sind sehr hoch.}}', 'h...'),
  fl('Sie können die Miete ___ bezahlen. (بدون مشاكل)', ['problemlos'], '{{problemlos}} = بدون مشاكل.', 'p...'),
  fl('Sie arbeiten ___. (جوج)', ['beide'], '{{Sie arbeiten beide.}}', 'b...'),
  tf('{{Großkinder – große Sorgen}} = أطفال كبار – مشاكل كبيرة.', true, '{{Kleinkinder – kleine Sorgen}} ← {{Großkinder – große Sorgen}}.'),
  tf('{{zehntens}} = ثامنا.', false, '{{achtens}} = ثامنا · {{zehntens}} = عاشرا.'),
  tf('{{die Internetverbindung}} = الاتصال بالإنترنيت.', true, '{{die Verbindung}} = الاتصال.'),
  od(['Erstens', 'ist', 'die', 'Arbeit', 'interessant.'], 'أولا العمل ممتع.'),
  od(['Zweitens', 'ist', 'das', 'Gehalt', 'gut.'], 'ثانيا الراتب جيد.'),
  od(['Die', 'Ansprüche', 'sind', 'sehr', 'hoch.'], 'المتطلبات مرتفعة بزاف.'),
  od(['Sie', 'haben', 'kein', 'Problem', 'mit', 'der', 'Miete.'], 'ماعندهم حتى مشكل مع الكراء.'),
  od(['Sie', 'können', 'die', 'Miete', 'problemlos', 'bezahlen.'], 'يقدرو يخلصو الكراء بدون مشاكل.')
]);

module.exports = [
  { id: 'v7-duft', sec: V, title: 'Düfte, Erzählen & Gehalt', ar: 'الروائح، الحكي والراتب', n: NOTE1 + table(e1), q: q1 },
  { id: 'v7-beruf', sec: V, title: 'Beruf, Vor- & Nachteile', ar: 'المهنة، الإيجابيات والسلبيات', n: NOTE2 + table(e2), q: q2 },
  { id: 'v7-erstens', sec: V, title: 'Erstens, Zweitens … & Ansprüche', ar: 'الترتيب (أولا، ثانيا ...) والمتطلبات', n: NOTE3 + table(e3), q: q3 }
];
