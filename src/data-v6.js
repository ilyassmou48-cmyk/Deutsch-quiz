// Vokabular (notebook Dec 11): Wohnung mieten, Kosten, Anzeigen, Abkürzungen
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt, V = L.V, parse = L.parse, table = L.table, gen = L.gen;
function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }

// ---------- 1) Sorgen, Gedanken & Miete (notebook page 1) ----------
var e1 = parse([
  'sich verlassen auf|يثق في', 'Ich verlasse mich auf Sie|أنا كانثق فيك', 'Machen Sie sich keine Sorgen|لا تقلق',
  'die Sorge|القلق', 'die Sorgen|المخاوف',
  'der Gedanke|الفكرة', 'die Gedanken|الأفكار', 'Machen Sie sich keine Gedanken|لا تشغل بالك',
  'einrichten|يجهز (أو يؤثث دار)', 'Ich richte meine Wohnung ein|أنا أجهز الشقة ديالي',
  'der Bungalow|دار من طابق واحد (غالبا مخصص للعطلة الصيفية)', 'die Landkarte von Deutschland|خريطة ألمانيا',
  'die Miete|الكراء', 'mieten|يكري (لنفسه)', 'vermieten|يكري للناس',
  'der Mieter|الكاري (client)', 'der Vermieter|الكرّاي (مول الدار)',
  'Ich möchte diese Wohnung mieten|بغيت نكري فهاد الشقة', 'Ich vermiete Ihnen das Haus|غانكري ليك الدار',
  'verfügen über|يتوفر على', 'Die Wohnung verfügt über einen Teppich|الشقة تتوفر على زربية',
  'die Kaution|الضمانة د الكراء', 'der Raum|الغرفة', 'die Räume|الغرف', 'Die Wohnung hat drei Räume|الشقة فيها 3 غرف'
]);
var q1 = gen(e1, { match: 2 }).concat([
  mc('شنو الفرق بين {{mieten}} و {{vermieten}}؟', '{{mieten}} = نكري لراسي · {{vermieten}} = نكري للناس', ['{{mieten}} = نكري للناس · {{vermieten}} = نكري لراسي', 'نفس المعنى', '{{mieten}} = نبيع · {{vermieten}} = نشري'], '{{mieten}} = كنكري (أنا المستأجر) · {{vermieten}} = كنكري للناس (أنا المالك).'),
  mc('شنو معنى {{der Mieter}}؟', 'الكاري (اللي كيكري الدار)', ['مول الدار (اللي كيكري)', 'السمسار', 'الضمانة'], '{{der Mieter}} = الكاري (client) · {{der Vermieter}} = مول الدار.'),
  mc('شنو معنى {{der Vermieter}}؟', 'مول الدار (اللي كيكري)', ['الكاري', 'السمسار', 'المصعد'], '{{der Vermieter}} = مول الدار.'),
  mc('بغيت نكري هاد الشقة. شنو كنقول؟', 'Ich möchte diese Wohnung mieten.', ['Ich vermiete diese Wohnung.', 'Ich möchte diese Wohnung vermieten.', 'Ich verlasse diese Wohnung.'], '{{mieten}} = كنكري لراسي.'),
  mc('أنا مول الدار وغانكري ليك. شنو كنقول؟', 'Ich vermiete Ihnen das Haus.', ['Ich miete Ihnen das Haus.', 'Ich möchte das Haus mieten.', 'Ich richte das Haus ein.'], '{{vermieten}} = كنكري للناس.'),
  fl('Ich ___ mich auf Sie. (أنا كانثق فيك: verlassen)', ['verlasse'], '{{Ich verlasse mich auf Sie.}}', 'v...'),
  fl('Machen Sie sich keine ___. (لا تشغل بالك)', ['Gedanken'], '{{Machen Sie sich keine Gedanken.}} = لا تشغل بالك.', 'G...'),
  fl('Die Wohnung verfügt ___ einen Teppich.', ['über'], '{{verfügen über}} = يتوفر على.', 'ü...'),
  fl('Ich ___ meine Wohnung ein. (يجهز)', ['richte'], '{{einrichten}} ← {{Ich richte meine Wohnung ein.}}', 'r...'),
  tf('{{die Sorge}} = القلق · {{die Sorgen}} = المخاوف.', true, 'مفرد: القلق · جمع: المخاوف.'),
  tf('{{der Gedanke}} = الفكرة · {{die Gedanken}} = الأفكار.', true, 'مفرد ← جمع.'),
  tf('{{der Bungalow}} = دار من عدة طوابق.', false, '{{der Bungalow}} = دار من طابق واحد.'),
  tf('{{Ich vermiete Ihnen das Haus.}} معناها: بغيت نكري هاد الدار.', false, '{{vermieten}} = غانكري (أنا مول الدار).'),
  od(['Ich', 'verlasse', 'mich', 'auf', 'Sie.'], 'أنا كانثق فيك.'),
  od(['Ich', 'möchte', 'diese', 'Wohnung', 'mieten.'], 'بغيت نكري هاد الشقة.'),
  od(['Ich', 'vermiete', 'Ihnen', 'das', 'Haus.'], 'غانكري ليك الدار.'),
  od(['Die', 'Wohnung', 'hat', 'drei', 'Räume.'], 'الشقة فيها 3 غرف.'),
  od(['Ich', 'richte', 'meine', 'Wohnung', 'ein.'], 'أنا أجهز الشقة ديالي.')
]);

// ---------- 2) Wohnung: Größe & Kosten (page 2) ----------
var e2 = parse([
  'der Quadratmeter (m²)|المتر المربع', 'die Größe|المساحة', 'der Fußboden|الأرضية',
  'Das Zimmer ist 20 Quadratmeter groß|الغرفة مساحتها 20 م²',
  'ab|ابتداء من', 'Die Wohnung ist ab Januar frei|الشقة ابتداء من يناير فارغة',
  'die Nebenkosten|المصاريف الإضافية للسكن', 'der Strom|الكهرباء', 'das Gas|الغاز',
  'die Warmmiete|الكراء مع المصاريف الإضافية', 'die Kaltmiete|الكراء بدون المصاريف الإضافية',
  'Die Wohnung kostet 1000 € warm|الشقة كتكلف ألف أورو شاملة مع المصاريف الإضافية',
  'die Vorwahl|رمز رقم الهاتف (المغرب: 00212)',
  'der Neubau|بناية جديدة', 'Das ist ein Neubau|هادي بناية جديدة',
  'Der Mietvertrag ist für 5 Jahre fest|عقد الكراء ثابت ل 5 سنوات',
  'Kinder willkommen|الأطفال مرحب بهم', 'Kinder nicht willkommen|الأطفال غير مرحب بهم',
  'die Etage / der Stock|الطابق', 'die Tiefgarage|Parking تحت الأرض',
  'der Makler|السمسار / الوسيط', 'Du verdienst das|أنت تستحق ذلك', 'verdienen|يكسب', 'Geld verdienen|يكسب المال',
  'der Hausmeister|concierge (المسؤول عن العمارة)',
  'das Obergeschoss|الطابق العلوي', 'das Erdgeschoss|الطابق الأرضي', 'das Untergeschoss|الطابق السفلي', 'das Dach|السطح'
]);
var NOTE2 = fm('<p><b>الـ Nebenkosten</b> كتشمل: {{der Strom}} (الكهرباء) · {{das Wasser}} (الماء) · {{der Garten}} (مصاريف الاعتناء بالحديقة) · {{der Aufzug}} (المصعد) · {{das Gas}} (الغاز) ...</p>' +
  '<p><b>الطوابق:</b> {{das Obergeschoss}} ↑ الطابق العلوي · {{das Erdgeschoss}} → الطابق الأرضي · {{das Untergeschoss}} ↓ الطابق السفلي.</p>');
var q2 = gen(e2, { match: 2 }).concat([
  mc('شنو الفرق بين {{die Warmmiete}} و {{die Kaltmiete}}؟', '{{Warmmiete}} = مع المصاريف الإضافية · {{Kaltmiete}} = بدون', ['{{Warmmiete}} = بدون المصاريف · {{Kaltmiete}} = مع المصاريف', 'نفس المعنى', '{{Warmmiete}} = الضمانة · {{Kaltmiete}} = الكراء'], '{{warm}} = شامل المصاريف الإضافية · {{kalt}} = بدونها.'),
  mc('الشقة كتكلف 1000 € شاملة المصاريف الإضافية. شنو كنقولو؟', 'Die Wohnung kostet 1000 € warm.', ['Die Wohnung kostet 1000 € kalt.', 'Die Wohnung ist 1000 € frei.', 'Die Wohnung hat 1000 € Räume.'], '{{warm}} = مع المصاريف الإضافية.'),
  mc('الطابق الأرضي بالألمانية:', 'das Erdgeschoss', ['das Obergeschoss', 'das Untergeschoss', 'das Dach'], '{{das Erdgeschoss}} → الطابق الأرضي.'),
  mc('الطابق العلوي بالألمانية:', 'das Obergeschoss', ['das Erdgeschoss', 'das Untergeschoss', 'das Dach'], '{{das Obergeschoss}} ↑ الطابق العلوي.'),
  mc('الطابق السفلي بالألمانية:', 'das Untergeschoss', ['das Erdgeschoss', 'das Obergeschoss', 'das Dach'], '{{das Untergeschoss}} ↓ الطابق السفلي.'),
  mc('فوق العمارة، فين كنلقاو السطح؟', 'das Dach', ['der Fußboden', 'die Tiefgarage', 'der Keller'], '{{das Dach}} = السطح.'),
  mc('شنو كيعني {{Kinder nicht willkommen}} فإعلان الشقة؟', 'الأطفال غير مرحب بهم', ['الأطفال مرحب بهم', 'الشقة فيها غرف للأطفال', 'الشقة فارغة'], '{{nicht willkommen}} = غير مرحب بهم.'),
  mc('شنو كيعني {{ab Januar frei}}؟', 'فارغة ابتداء من يناير', ['مجانية فيناير', 'ثابتة حتى يناير', 'فيها ضمانة فيناير'], '{{ab}} = ابتداء من · {{frei}} = فارغة.'),
  mc('شنو هو {{der Makler}}؟', 'السمسار / الوسيط', ['مول الدار', 'الكاري', 'المسؤول عن العمارة'], '{{der Makler}} = السمسار. {{der Hausmeister}} = المسؤول عن العمارة.'),
  mc('شنو هو {{der Hausmeister}}؟', 'المسؤول عن العمارة (concierge)', ['السمسار', 'مول الدار', 'الكاري'], '{{der Hausmeister}} = concierge.'),
  fl('Die Wohnung ist ___ Januar frei. (ابتداء من)', ['ab'], '{{ab}} = ابتداء من.', 'a...'),
  fl('Das Zimmer ist 20 Quadratmeter ___. (groß)', ['groß'], '{{groß}} = كبير. {{Das Zimmer ist 20 Quadratmeter groß.}}', 'g...'),
  fl('Der Mietvertrag ist für 5 Jahre ___. (ثابت)', ['fest'], '{{fest}} = ثابت.', 'f...'),
  fl('Ich ___ Geld. (يكسب)', ['verdiene'], '{{verdienen}} ← {{Ich verdiene Geld.}}', 'v...'),
  tf('{{die Kaltmiete}} = الكراء بدون المصاريف الإضافية.', true, '{{kalt}} = بدون.'),
  tf('{{die Warmmiete}} = الكراء بدون المصاريف الإضافية.', false, '{{Warmmiete}} = مع المصاريف الإضافية.'),
  tf('{{die Etage}} و {{der Stock}} نفس المعنى (الطابق).', true, '{{die Etage}} = {{der Stock}} = الطابق.'),
  tf('{{die Tiefgarage}} = parking تحت الأرض.', true, '{{Tief}} = عميق، {{die Garage}} = الگاراج.'),
  tf('{{Kinder willkommen}} = الأطفال غير مرحب بهم.', false, '{{Kinder willkommen}} = الأطفال مرحب بهم.'),
  od(['Das', 'Zimmer', 'ist', '20', 'Quadratmeter', 'groß.'], 'الغرفة مساحتها 20 م².'),
  od(['Die', 'Wohnung', 'ist', 'ab', 'Januar', 'frei.'], 'الشقة ابتداء من يناير فارغة.'),
  od(['Die', 'Wohnung', 'kostet', '1000', '€', 'warm.'], 'الشقة كتكلف 1000 أورو شاملة المصاريف.'),
  od(['Der', 'Mietvertrag', 'ist', 'für', '5', 'Jahre', 'fest.'], 'عقد الكراء ثابت ل 5 سنوات.'),
  od(['Das', 'ist', 'ein', 'Neubau.'], 'هادي بناية جديدة.')
]);

// ---------- 3) Wohnungsanzeigen & Abkürzungen (page 3) ----------
var e3 = parse([
  'Montag – Freitag|من الإثنين إلى الجمعة', 'Montag · Freitag|فقط الإثنين والجمعة', 'ruhig|هادئ'
]);
var ABK = [['FFM', 'Frankfurt am Main'], ['4 Zi', '4 Zimmer'], ['m²', 'Quadratmeter'], ['NK', 'Nebenkosten'], ['Kt', 'Kaution'], ['u', 'und'], ['Fam', 'Familie'], ['ca', 'circa (تقريبا)'], ['Mo', 'Montag'], ['Kü', 'Küche'], ['Fam.-Haus', 'Familienhaus'], ['3½ Zi', 'Dreieinhalb Zimmer (ثلاث غرف ونصف)']];
var NOTE3 = fm('<p><b>Abkürzungen in Wohnungsanzeigen</b> = اختصارات إعلانات السكن:</p><table class="mini wrap">' +
  ABK.map(function (a) { return '<tr><td><b class="de" dir="ltr">' + a[0] + '</b></td><td class="de" dir="ltr">' + a[1] + '</td></tr>'; }).join('') + '</table>' +
  '<p><b class="de" dir="ltr">Montag – Freitag</b> = من الإثنين إلى الجمعة · <b class="de" dir="ltr">Montag · Freitag</b> = فقط الإثنين والجمعة.</p>') + table(e3);
var q3 = gen(e3, { match: 0 }).concat([]);
ABK.forEach(function (a, i) {
  var others = ABK.filter(function (x, j) { return j !== i; }).map(function (x) { return x[1]; });
  q3.push(mc('شنو كيعني {{' + a[0] + '}} فإعلان الشقة؟', a[1], others.slice((i * 3) % 8, (i * 3) % 8 + 3).length === 3 ? others.slice((i * 3) % 8, (i * 3) % 8 + 3) : others.slice(0, 3), '{{' + a[0] + '}} = {{' + a[1] + '}}'));
  var othersA = ABK.filter(function (x, j) { return j !== i; }).map(function (x) { return x[0]; });
  q3.push(mc('شنو هو الاختصار ديال {{' + a[1].replace(/ \(.*\)$/, '') + '}}؟', a[0], othersA.slice((i * 2) % 8, (i * 2) % 8 + 3).length === 3 ? othersA.slice((i * 2) % 8, (i * 2) % 8 + 3) : othersA.slice(0, 3), '{{' + a[0] + '}} = {{' + a[1] + '}}'));
});
q3 = q3.concat([
  mt([['FFM', 'Frankfurt am Main'], ['NK', 'Nebenkosten'], ['Kt', 'Kaution'], ['Kü', 'Küche']], 'اختصارات إعلانات السكن.'),
  mt([['Fam', 'Familie'], ['Mo', 'Montag'], ['u', 'und'], ['4 Zi', '4 Zimmer']], 'اختصارات إعلانات السكن.'),
  mt([['m²', 'Quadratmeter'], ['Fam.-Haus', 'Familienhaus'], ['ca', 'circa'], ['3½ Zi', 'Dreieinhalb Zimmer']], 'اختصارات إعلانات السكن.'),
  mc('شنو كيعني {{3½ Zi}}؟', 'ثلاث غرف ونصف', ['غرفة ونصف', 'ثلاث غرف', 'طابق ثالث ونصف'], '{{3½ Zi}} = {{Dreieinhalb Zimmer}} = ثلاث غرف ونصف.'),
  mc('{{4 Zi}} فإعلان الشقة كيعني:', '4 غرف', ['4 طوابق', '4 سنوات', '4 حمامات'], '{{Zi}} = {{Zimmer}} = غرفة.'),
  mc('شنو كيعني {{ca}} فإعلان الشقة؟', 'تقريبا (circa)', ['ضمانة', 'فارغة', 'عائلة'], '{{ca}} = {{circa}} = تقريبا.'),
  tf('{{NK}} = {{Nebenkosten}} (المصاريف الإضافية).', true, '{{NK}} = {{Nebenkosten}}.'),
  tf('{{Kt}} = {{Küche}}.', false, '{{Kt}} = {{Kaution}} · {{Kü}} = {{Küche}}.'),
  tf('{{FFM}} = {{Frankfurt am Main}}.', true, '{{FFM}} = {{Frankfurt am Main}}.'),
  fl('Montag ___ Freitag. (من الإثنين إلى الجمعة: –)', ['bis'], 'من الإثنين إلى الجمعة: {{Montag bis Freitag}} (فالكتابة: {{Mo–Fr}}).', 'b...')
]);
q3 = q3.filter(function (x) { return !(x.t === 'fill' && x.q.indexOf('bis') >= 0 || x.t === 'fill' && x.q.indexOf('Montag ___ Freitag') >= 0); });

module.exports = [
  { id: 'v6-miete', sec: V, title: 'Miete', ar: 'الكراء', n: table(e1), q: q1 },
  { id: 'v6-kosten', sec: V, title: 'Wohnung: Größe & Kosten', ar: 'الشقة: المساحة والمصاريف', n: NOTE2 + table(e2), q: q2 },
  { id: 'v6-anzeigen', sec: V, title: 'Wohnungsanzeigen & Abkürzungen', ar: 'إعلانات السكن واختصاراتها', n: NOTE3, q: q3 }
];
