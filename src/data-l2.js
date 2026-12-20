var G = require('./gen.js');
function mc(q, c, w, y) { return { t: 'mcq', q: q, o: [c].concat(w), y: y }; }
function fl(q, a, y, h) { var o = { t: 'fill', q: q, a: Array.isArray(a) ? a : [a], y: y }; if (h) o.h = h; return o; }
function tf(q, a, y) { return { t: 'tf', q: q, a: a, y: y }; }
function od(w, y) { return { t: 'ord', w: w, y: y }; }
function mt(p, y) { return { t: 'match', p: p, y: y || 'ربط الكلمات بمعانيها.' }; }
var L = 'Lektionen';

// ---- Länder und Sprachen ----
var pairs = [['Deutschland', 'Deutsch'], ['Österreich', 'Deutsch'], ['Frankreich', 'Französisch'], ['England', 'Englisch'], ['Spanien', 'Spanisch'],
  ['Portugal', 'Portugiesisch'], ['Japan', 'Japanisch'], ['China', 'Chinesisch'], ['der Iran', 'Persisch'], ['Russland', 'Russisch'], ['die Türkei', 'Türkisch']];
var sprachen = G.uniq(pairs.map(function (p) { return p[1]; }));
var laender = pairs.map(function (p) {
  var bad = G.shuffle(sprachen.filter(function (s) { return s !== p[1]; })).slice(0, 3);
  return mc('شنو هي اللغة لي كيهضرو فـ {{' + p[0] + '}}؟', p[1], bad, '{{' + p[0] + '}} ← {{' + p[1] + '}}');
});
laender = laender.concat([
  mc('شنو كيهضرو فـ {{Marokko}}؟', 'Arabisch und Amazighisch', ['nur Deutsch', 'Persisch und Türkisch', 'Japanisch'], '{{Marokko}}: {{Arabisch / Amazighisch}}'),
  mc('شنو كيهضرو فـ {{die Schweiz}}؟', 'Deutsch, Französisch und Italienisch', ['nur Deutsch', 'Deutsch und Englisch', 'Französisch und Spanisch'], 'سويسرا فيها ثلاث لغات: {{Deutsch, Französisch, Italienisch}}'),
  mc('كمّل: ___ Türkei', 'die', ['der', 'das'], '{{die Türkei}} · {{die Schweiz}}'),
  mc('كمّل: ___ Iran', 'der', ['die', 'das'], '{{der Iran}}'),
  mc('كمّل: ___ Schweiz', 'die', ['der', 'das'], '{{die Schweiz}}'),
  mt([['Frankreich', 'Französisch'], ['England', 'Englisch'], ['Spanien', 'Spanisch'], ['Japan', 'Japanisch'], ['China', 'Chinesisch']], 'ربط البلد باللغة.'),
  mt([['Portugal', 'Portugiesisch'], ['der Iran', 'Persisch'], ['Russland', 'Russisch'], ['die Türkei', 'Türkisch'], ['Deutschland', 'Deutsch']], 'ربط البلد باللغة.'),
  mc('شنو معنى {{Was sprechen Sie?}}', 'شنو كتهضر (أشنو من لغة)؟', ['فين كتسكن؟', 'منين جاي؟', 'شنو سميتك؟'], '{{Was sprechen Sie?}} = شنو من لغات كتهضر؟'),
  fl('Ich spreche Arabisch, Englisch, ein ___ Französisch und etwas Deutsch.', 'bisschen', '{{ein bisschen}} = شوية', 'شوية'),
  od(['Ich', 'spreche', 'Arabisch,', 'Englisch', 'und', 'etwas', 'Deutsch.'], 'الفعل {{spreche}} ثاني فالجملة.')
]);

// ---- Alter & Familienstand ----
var alter = G.vocab(['ledig|عازب', 'verlobt|مخطوب', 'verheiratet|مزوج', 'geschieden|مطلق', 'verwitwet|أرمل'], { dar: 3, rev: 3, match: 1 }).concat([
  mc('شنو كتجاوب على {{Wie alt sind Sie?}}', 'Ich bin 21 Jahre alt.', ['Ich heiße 21.', 'Ich wohne 21 Jahre.', 'Ich komme aus 21.'], '{{Wie alt sind Sie?}} = شحال فعمرك؟ ← {{Ich bin ... Jahre alt.}}'),
  mc('شنو كتجاوب على {{Was ist Ihr Familienstand?}}', 'Ich bin ledig.', ['Ich bin Arzt.', 'Ich komme aus Oujda.', 'Ich wohne in Fès.'], '{{der Familienstand}} = الحالة العائلية'),
  fl('Ich bin 21 ___ alt.', 'Jahre', '{{21 Jahre alt}}', 'Jahre'),
  fl('Mein Familienstand ___ ledig.', 'ist', '{{Mein Familienstand ist ...}}', 'ist / sind'),
  fl('Wie ___ sind Sie?', 'alt', '{{Wie alt sind Sie?}}', 'alt'),
  tf('{{verlobt}} = مزوج.', false, '{{verlobt}} = مخطوب، و {{verheiratet}} = مزوج.'),
  tf('{{Mein Familienstand ist verheiratet}} جملة صحيحة.', true, 'بعد {{ist}} كنقولو الحالة: {{ledig / verheiratet ...}}')
]);

// ---- Beruf & Hobby ----
var beruf = G.vocab(['der Arzt|الطبيب', 'die Ärztin|الطبيبة', 'der Mechaniker|الميكانيكي', 'die Mechanikerin|الميكانيكية',
  'der Student|الطالب (فالجامعة)', 'die Studentin|الطالبة (فالجامعة)', 'der Schüler|التلميذ', 'die Schülerin|التلميذة', 'der Praktikant|المتدرب'], { dar: 3, rev: 2, art: 3 }).concat([
  mc('شنو هو المؤنث ديال {{der Student}}؟', 'die Studentin', ['die Student', 'die Studente', 'die Studenten'], 'للمؤنث كنزيدو **-in**: {{Student → Studentin}}'),
  mc('شنو هو المؤنث ديال {{der Arzt}}؟', 'die Ärztin', ['die Arztin', 'die Arzte', 'die Ärzten'], '{{Arzt → Ärztin}} (a ← ä)'),
  mc('شنو هو المؤنث ديال {{der Mechaniker}}؟', 'die Mechanikerin', ['die Mechanike', 'die Mechanikern', 'die Mechanikerinn'], '{{Mechaniker → Mechanikerin}}'),
  mc('شنو معنى {{Was sind Sie von Beruf?}}', 'شنو هي مهنتك؟', ['منين جاي؟', 'شحال فعمرك؟', 'فين كتسكن؟'], '{{Was sind Sie von Beruf?}} = {{Was machen Sie beruflich?}}'),
  mc('شنو معنى {{Was machen Sie in der Freizeit?}}', 'شنو كتدير فوقت الفراغ؟', ['شنو كتدير فالخدمة؟', 'فين كتسكن؟', 'شنو سميتك؟'], '{{die Freizeit}} = وقت الفراغ'),
  mc('كيفاش كنقولو "أنا ما كنخدمش دابا"؟', 'Ich arbeite im Moment nicht.', ['Ich nicht arbeite im Moment.', 'Ich im Moment arbeite nicht.', 'Nicht ich arbeite im Moment.'], 'الفعل ثاني، و {{nicht}} فالآخر.'),
  fl('Meine Hobbys ___ Lesen und Schwimmen.', 'sind', 'الجمع ← {{sind}}', 'ist / sind'),
  fl('Was ist Ihr ___?', 'Hobby', '{{Was ist Ihr Hobby?}}', 'Hobby'),
  fl('In der ___ lese ich.', 'Freizeit', '{{in der Freizeit}} = فوقت الفراغ', 'وقت الفراغ'),
  od(['In', 'der', 'Freizeit', 'lese', 'und', 'schwimme', 'ich.'], 'الفعل ثاني حتى مللي كنبداو بـ {{In der Freizeit}}.'),
  od(['Ich', 'arbeite', 'im', 'Moment', 'nicht.'], '{{nicht}} فالآخر.'),
  tf('{{Ich bin Ärztin}} كتقولها امرأة.', true, '{{Ärztin}} = طبيبة.')
]);

// ---- Adverbien der Häufigkeit ----
var freq = [
  mc('شنو كيعني {{nie}}؟', '0% (عمرو ما)', ['100%', '50%', '75%'], '{{nie}} = jamais'),
  mc('شنو كيعني {{immer}}؟', '100% (دايما)', ['0%', '50%', '3%'], '{{immer}} = toujours'),
  mc('شنو كيعني {{oft}}؟', '75% (غالبا)', ['3%', '50%', '95%'], '{{oft}} = {{häufig}} = souvent'),
  mc('شنو كيعني {{manchmal}}؟', '50% (أحيانا)', ['0%', '75%', '100%'], '{{manchmal}} = {{ab und zu}}'),
  mc('شنو كيعني {{meistens}}؟', '95% (تقريبا دايما)', ['3%', '50%', '0%'], '{{meistens}} = {{fast immer}}'),
  mc('شنو كيعني {{selten}}؟', '3% (نادرا)', ['75%', '50%', '100%'], '{{selten}} = {{kaum}} = {{fast nie}}'),
  mt([['nie', '0%'], ['selten', '3%'], ['manchmal', '50%'], ['oft', '75%'], ['immer', '100%']], 'ربط الكلمة بنسبة التكرار.'),
  mt([['fast nie', 'تقريبا عمرو ما'], ['ab und zu', 'أحيانا'], ['häufig', 'غالبا'], ['fast immer', 'تقريبا دايما'], ['kaum', 'نادرا']], 'مرادفات.'),
  mc('كمّل: Ich lerne ___ Deutsch. (عمري ما)', 'nie', ['immer', 'oft', 'meistens'], '{{nie}} = 0%'),
  tf('{{ab und zu}} = {{manchmal}}', true, 'الجوج كيعنيو **أحيانا**.')
];

// ---- Richtungen ----
var richt = [
  mc('شنو هو {{der Norden}}؟', 'الشمال', ['الجنوب', 'الشرق', 'الغرب'], '{{Nord}} = الشمال · مثال: {{Tanger}}'),
  mc('شنو هو {{der Süden}}؟', 'الجنوب', ['الشمال', 'الشرق', 'الغرب'], '{{Süd}} = الجنوب · مثال: {{Dakhla}}'),
  mc('شنو هو {{der Osten}}؟', 'الشرق', ['الغرب', 'الشمال', 'الجنوب'], '{{Ost}} = الشرق · مثال: {{Oujda}}'),
  mc('شنو هو {{der Westen}}؟', 'الغرب', ['الشرق', 'الشمال', 'الجنوب'], '{{West}} = الغرب · مثال: {{Rabat}}'),
  mc('شنو هو {{der Nordosten}}؟', 'الشمال الشرقي', ['الشمال الغربي', 'الجنوب الشرقي', 'الجنوب الغربي'], '{{Nord + Ost}}'),
  mc('شنو هو {{der Südwesten}}؟', 'الجنوب الغربي', ['الجنوب الشرقي', 'الشمال الغربي', 'الشمال الشرقي'], '{{Süd + West}}'),
  mc('شنو هو {{der Nordwesten}}؟', 'الشمال الغربي', ['الشمال الشرقي', 'الجنوب الغربي', 'الجنوب الشرقي'], '{{Nord + West}}'),
  mc('شنو هو {{der Südosten}}؟', 'الجنوب الشرقي', ['الجنوب الغربي', 'الشمال الغربي', 'الشمال الشرقي'], '{{Süd + Ost}}'),
  mc('شنو معنى {{die Küste}}؟', 'الساحل', ['الحدود', 'الصحراء', 'البحر'], '{{die Küste}} = الساحل'),
  mc('شنو معنى {{die Grenze}}؟', 'الحدود', ['الساحل', 'الصحراء', 'المدينة'], '{{die Grenze}} = الحدود'),
  mc('شنو معنى {{die Wüste}}؟', 'الصحراء', ['الساحل', 'الحدود', 'الجبل'], '{{die Wüste}} = الصحراء'),
  mc('شنو هو {{das Mittelmeer}}؟', 'البحر الأبيض المتوسط', ['المحيط الأطلسي', 'البحر الأحمر', 'الصحراء'], '{{das Mittelmeer}} ≠ {{der Atlantik}}'),
  mc('كمّل: Tanger liegt ___ Norden.', 'im', ['am', 'in', 'an'], '{{im Norden / im Süden / im Osten / im Westen}}'),
  mc('شنو كنقولو للسؤال {{Wo liegt Oujda?}}', 'Oujda liegt im Osten.', ['Oujda liegt im Westen.', 'Oujda liegt im Süden.', 'Oujda liegt im Norden.'], 'وجدة فالشرق.'),
  fl('Rabat liegt im ___.', 'Westen', '{{im Westen}}', 'الغرب'),
  fl('Dakhla liegt im ___.', 'Süden', '{{im Süden}}', 'الجنوب'),
  fl('Oujda liegt im Osten an der ___ zu Algerien.', 'Grenze', '{{an der Grenze zu Algerien}}', 'الحدود'),
  fl('Tanger liegt im Norden an der ___.', 'Küste', '{{an der Küste}}', 'الساحل'),
  od(['Oujda', 'liegt', 'im', 'Osten', 'an', 'der', 'Grenze', 'zu', 'Algerien.'], 'الفعل {{liegt}} ثاني.'),
  od(['Nador', 'liegt', 'in', 'Nordost-Marokko', 'am', 'Mittelmeer.'], 'الفعل {{liegt}} ثاني.'),
  mt([['Tanger', 'Nord'], ['Dakhla', 'Süd'], ['Oujda', 'Ost'], ['Rabat', 'West']], 'ربط المدينة بالجهة.'),
  tf('{{Wo liegt Oujda?}} و {{Wo ist Oujda?}} عندهم نفس المعنى.', true, '{{liegen}} و {{sein}} كيجيو بنفس المعنى هنا.')
];

module.exports = [
  { id: 'l-laender', sec: L, title: 'Länder und Sprachen', ar: 'البلدان واللغات',
    n: '<p class="de">Marokko: Arabisch / Amazighisch · Deutschland, Österreich: Deutsch · die Schweiz: Deutsch, Französisch, Italienisch · Frankreich: Französisch · England: Englisch · Spanien: Spanisch · Portugal: Portugiesisch · Japan: Japanisch · China: Chinesisch · der Iran: Persisch · Russland: Russisch · die Türkei: Türkisch</p><p class="de">Was sprechen Sie? — Ich spreche Arabisch, Englisch, ein bisschen Französisch und etwas Deutsch.</p>', q: laender },
  { id: 'l-alter', sec: L, title: 'Das Alter und der Familienstand', ar: 'السن والحالة العائلية',
    n: '<p class="de">Wie alt sind Sie? — Ich bin 21 Jahre alt.<br>Was ist Ihr Familienstand? — Mein Familienstand ist: ledig · verlobt · verheiratet · geschieden · verwitwet</p>', q: alter },
  { id: 'l-beruf', sec: L, title: 'Beruf und Hobby', ar: 'المهنة والهواية',
    n: '<p class="de">Was sind Sie von Beruf? = Was machen Sie beruflich?<br>Ich bin Arzt / Ärztin · Mechaniker / Mechanikerin · Student(in) · Schüler(in) · Praktikant.<br>Ich arbeite im Moment nicht. Ich lerne Deutsch.<br>Was ist Ihr Hobby? — Meine Hobbys sind Lesen und Schwimmen.</p>', q: beruf },
  { id: 'l-adverbien', sec: L, title: 'Adverbien der Häufigkeit', ar: 'كلمات التكرار',
    n: '<p class="de">nie 0% · selten / kaum / fast nie 3% · manchmal = ab und zu 50% · oft = häufig 75% · meistens = fast immer 95% · immer 100%</p>', q: freq },
  { id: 'l-richtungen', sec: L, title: 'Die Richtungen (Orientierung)', ar: 'الاتجاهات',
    n: '<p class="de">Nord (Tanger) · Süd (Dakhla) · Ost (Oujda) · West (Rabat)<br>Nordosten · Nordwesten · Südosten · Südwesten<br>die Küste · die Grenze · die Wüste · der Atlantik · das Mittelmeer<br>Wo liegt Oujda? — Oujda liegt im Osten an der Grenze zu Algerien.</p>', q: richt }
];
