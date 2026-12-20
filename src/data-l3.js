var G = require('./gen.js');
function mc(q, c, w, y) { return { t: 'mcq', q: q, o: [c].concat(w), y: y }; }
function fl(q, a, y, h) { var o = { t: 'fill', q: q, a: Array.isArray(a) ? a : [a], y: y }; if (h) o.h = h; return o; }
function tf(q, a, y) { return { t: 'tf', q: q, a: a, y: y }; }
function od(w, y) { return { t: 'ord', w: w, y: y }; }
function mt(p, y) { return { t: 'match', p: p, y: y || 'ربط الكلمات بمعانيها.' }; }
var L = 'Lektionen';

// ---- Adjektive ----
var adjPairs = [['schön', 'hässlich', 'جميل', 'قبيح'], ['neu', 'alt', 'جديد', 'قديم'], ['modern', 'altmodisch', 'عصري', 'demode (قديم الموضة)'], ['groß', 'klein', 'كبير', 'صغير'],
  ['hell', 'dunkel', 'فاتح (مضيء)', 'مظلم (غامق)'], ['bequem', 'unbequem', 'مريح', 'غير مريح'], ['teuer', 'billig', 'غالي', 'رخيص'], ['breit', 'schmal', 'عريض', 'ضيق'],
  ['hoch', 'niedrig', 'عالي', 'منخفض'], ['lang', 'kurz', 'طويل', 'قصير']];
var adjLines = [], adjAll = [];
adjPairs.forEach(function (p) { adjLines.push(p[0] + '|' + p[2], p[1] + '|' + p[3]); adjAll.push(p[0], p[1]); });
var adj = G.vocab(adjLines, { dar: 6, rev: 4, match: 3 });
adjPairs.forEach(function (p, i) {
  var a = i % 2 ? p[1] : p[0], b = i % 2 ? p[0] : p[1];
  var groups = [['neu', 'alt', 'modern', 'altmodisch'], ['groß', 'klein', 'hoch', 'niedrig', 'lang', 'kurz', 'breit', 'schmal'], ['schön', 'hässlich'], ['hell', 'dunkel'], ['bequem', 'unbequem'], ['teuer', 'billig']];
  var same = groups.filter(function (g) { return g.indexOf(a) >= 0; })[0];
  var bad = G.shuffle(adjAll.filter(function (x) { return same.indexOf(x) < 0; })).slice(0, 3);
  adj.push(mc('شنو هو عكس {{' + a + '}}؟', b, bad, '{{' + a + ' ≠ ' + b + '}}'));
});
adj = adj.concat([
  tf('{{teuer}} = غالي، و {{billig}} = رخيص.', true, '{{teuer ≠ billig}}'),
  tf('{{hoch}} و {{lang}} نفس الشي.', false, '{{hoch}} = عالي، و {{lang}} = طويل.'),
  fl('Das Sofa ist nicht billig, es ist ___.', 'teuer', '{{teuer}} هو عكس {{billig}}', 'غالي'),
  fl('Die Wohnung ist nicht klein, sie ist ___.', 'groß', '{{groß}} هو عكس {{klein}}', 'كبير')
]);

// ---- Möbel und Geräte ----
var moebel = G.vocab([
  'der Herd|الفران', 'der Kühlschrank|الطلاجة', 'der Küchenschrank|خزانة د الكوزينة', 'der Geschirrspüler|ماشينة د غسل الماعن', 'das Küchenregal|رف د الكوزينة', 'die Spüle|l\'évier (المغسلة د الكوزينة)', 'die Mikrowelle|الميكرو أوند',
  'das Bett|السرير', 'die Matratze|المطلة', 'die Kommode|الكومود', 'der Spiegel|المراية', 'der Kleiderschrank|خزانة الملابس',
  'das Sofa|السداري (الصالون)', 'der Sessel|الفوتوي', 'der Fernseher|التلفازة', 'der Teppich|الزربية', 'der Stuhl|الكرسي', 'der Tisch|الطبلة', 'das Bücherregal|رف د الكتب',
  'das Waschbecken|اللافابو (lavabo)', 'die Dusche|الدوش', 'die Badewanne|البانيو', 'die Heizung|الشوفاج (chauffage)', 'die Waschmaschine|ماشينة د الغسيل',
  'die Taschenlampe|لامبة اليد', 'die Batterien|الباتري', 'die Kamera|الكاميرا', 'der Taschenrechner|الكالكولاتريس', 'die Glühbirne|لامبة معلقة (ampoule بحال الإجاصة، كتشعل الضو)', 'die Lampe|المصباح',
  'der Stecker|البريز', 'die Steckdose|البلاصة فين كيدخل البريز (المفتاح)', 'der Elektroherd|الفران الكهربائي', 'der Kugelschreiber|الستيلو'
], { dar: 8, rev: 6, art: 10, match: 3 }).concat([
  mc('فين كنلقاو {{die Badewanne}}؟', 'Im Bad', ['In der Küche', 'Im Schlafzimmer', 'Im Wohnzimmer'], '{{Bad}} = الحمام: {{Dusche, Badewanne, Waschbecken}}'),
  mc('فين كنلقاو {{der Herd}}؟', 'In der Küche', ['Im Bad', 'Im Schlafzimmer', 'Im Wohnzimmer'], '{{Küche}} = المطبخ'),
  mc('فين كنلقاو {{das Bett}}؟', 'Im Schlafzimmer', ['In der Küche', 'Im Bad', 'Im Wohnzimmer'], '{{Schlafzimmer}} = بيت النعاس'),
  mc('فين كنلقاو {{das Sofa}}؟', 'Im Wohnzimmer', ['In der Küche', 'Im Bad', 'Im Schlafzimmer'], '{{Wohnzimmer}} = الصالون'),
  fl('Der ___ ist kalt. (الطلاجة)', 'Kühlschrank', '{{der Kühlschrank}}', 'الطلاجة'),
  fl('Ich schlafe im ___. (السرير)', 'Bett', '{{das Bett}}', 'السرير')
]);


var moebelPics = G.pics([
  '@herd|der Herd|الفران|Küche',
  '@kuehlschrank|der Kühlschrank|الطلاجة|Küche',
  '@kuechenschrank|der Küchenschrank|خزانة د الكوزينة|Küche',
  '@geschirrspueler|der Geschirrspüler|ماشينة د غسل الماعن|Küche',
  '@kuechenregal|das Küchenregal|رف د الكوزينة|Küche',
  '@spuele|die Spüle|l\'évier (المغسلة د الكوزينة)|Küche',
  '@mikrowelle|die Mikrowelle|الميكرو أوند|Küche',
  '@bett|das Bett|السرير|Schlaf',
  '@matratze|die Matratze|المطلة|Schlaf',
  '@kommode|die Kommode|الكومود|Schlaf',
  '@spiegel|der Spiegel|المراية|Schlaf',
  '@kleiderschrank|der Kleiderschrank|خزانة الملابس|Schlaf',
  '@sofa|das Sofa|السداري (الصالون)|Wohn',
  '@sessel|der Sessel|الفوتوي|Wohn',
  '@fernseher|der Fernseher|التلفازة|Wohn',
  '@teppich|der Teppich|الزربية|Wohn',
  '@stuhl|der Stuhl|الكرسي|Wohn',
  '@tisch|der Tisch|الطبلة|Wohn',
  '@buecherregal|das Bücherregal|رف د الكتب|Wohn',
  '@waschbecken|das Waschbecken|اللافابو (lavabo)|Bad',
  '@dusche|die Dusche|الدوش|Bad',
  '@badewanne|die Badewanne|البانيو|Bad',
  '@heizung|die Heizung|الشوفاج (chauffage)|Bad',
  '@waschmaschine|die Waschmaschine|ماشينة د الغسيل|Bad',
  '@taschenlampe|die Taschenlampe|لامبة اليد|Autre',
  '@batterien|die Batterien|الباتري|Autre',
  '@kamera|die Kamera|الكاميرا|Autre',
  '@taschenrechner|der Taschenrechner|الكالكولاتريس|Autre',
  '@gluehbirne|die Glühbirne|لامبة معلقة (ampoule بحال الإجاصة، كتشعل الضو)|Autre',
  '@lampe|die Lampe|المصباح|Autre',
  '@stecker|der Stecker|البريز|Autre',
  '@steckdose|die Steckdose|البلاصة فين كيدخل البريز (المفتاح)|Autre',
  '@kugelschreiber|der Kugelschreiber|الستيلو|Autre'
], { mcq: 32, fill: 14, art: 16 });

// ---- Farben ----
var farben = G.vocab(['rot|أحمر', 'grün|أخضر', 'gelb|أصفر', 'weiß|أبيض', 'schwarz|أسود', 'grau|رمادي', 'braun|بني', 'rosa|وردي فاتح', 'lila|بنفسجي',
  'pink|فوشي (وردي غامق)', 'türkis|تركواز', 'blau|أزرق', 'hellblau|أزرق فاتح', 'dunkelblau|أزرق غامق', 'orange|برتقالي'], { dar: 5, rev: 4, match: 3 }).concat([
  mc('شنو معنى {{Was ist Ihre Lieblingsfarbe?}}', 'شنو هو اللون المفضل ديالك؟', ['شنو سميتك؟', 'شحال فعمرك؟', 'فين كتسكن؟'], '{{die Lieblingsfarbe}} = اللون المفضل'),
  fl('Meine ___ sind Rot und Blau.', 'Lieblingsfarben', 'جمع {{die Lieblingsfarbe}}', 'الألوان المفضلة'),
  mc('شنو لون {{hellblau}}؟', 'أزرق فاتح', ['أزرق غامق', 'أخضر', 'رمادي'], '{{hell}} = فاتح ← {{hellblau}}'),
  mc('شنو لون {{dunkelblau}}؟', 'أزرق غامق', ['أزرق فاتح', 'أسود', 'بنفسجي'], '{{dunkel}} = غامق ← {{dunkelblau}}'),
  tf('{{Gelb}} = أصفر.', true, '{{gelb}} = jaune'),
  tf('{{Grün}} = أحمر.', false, '{{grün}} = أخضر، و {{rot}} = أحمر.')
]);

// ---- Der Preis ----
var preis = [
  mc('شنو كنجاوبو على {{Was kostet ein Stuhl?}}', 'Ein Stuhl kostet 20,50 €.', ['Ein Stuhl kosten 20,50 €.', 'Ein Stuhl kostest 20,50 €.', 'Ein Stuhl koste 20,50 €.'], 'مع المفرد: {{kostet}}'),
  mc('شنو معنى {{Was kostet das?}}', 'شحال كيسوا هادا؟', ['فين هادا؟', 'شنو هادا؟', 'شكون هادا؟'], '{{der Preis}} = الثمن'),
  fl('Zwei Stühle ___ 41 €.', 'kosten', 'مع الجمع: {{kosten}}', 'kosten / kostet'),
  fl('Ein Kugelschreiber ___ 0,75 €.', 'kostet', 'مع المفرد: {{kostet}}', 'kosten / kostet'),
  mc('كيفاش كنقراو {{20,50 €}}؟', 'zwanzig Euro fünfzig', ['zwanzig Cent fünf', 'fünfzig Euro zwanzig', 'zwei Euro fünfzig'], '{{20,50 €}} = {{zwanzig Euro fünfzig}} (الفاصلة = {{Komma}})'),
  mc('كيفاش كنقراو {{0,75 €}}؟', 'fünfundsiebzig Cent', ['siebenundfünfzig Cent', 'null Euro siebzig', 'fünfundsiebzig Euro'], '{{0,75 €}} = {{fünfundsiebzig Cent}}'),
  mc('كيفاش كنقراو {{41 €}}؟', 'einundvierzig Euro', ['vierzigeins Euro', 'vierundzwanzig Euro', 'einundvierzig Cent'], '{{ein + und + vierzig}}'),
  od(['Was', 'kostet', 'ein', 'Stuhl?'], 'كلمة السؤال + الفعل + الفاعل.'),
  od(['Zwei', 'Stühle', 'kosten', '41', '€.'], 'الفعل {{kosten}} ثاني.'),
  tf('مع الجمع كنقولو {{kostet}}: {{Zwei Stühle kostet 41 €}}.', false, 'الجمع ← {{kosten}}.'),
  mt([['Was kostet das?', 'شحال كيسوا؟'], ['der Preis', 'الثمن'], ['der Euro', 'الأورو'], ['der Cent', 'السنتيم']], 'ربط الكلمات.')
];

// ---- Angebot ----
var angebot = G.vocab(['das Sonderangebot|عرض خاص', 'das Angebot|عرض', 'der Sonderpreis|ثمن خاص', 'preiswert|بثمن مناسب', 'billig|رخيص', 'nur|فقط', 'der Rabatt|التخفيض (%)',
  'die Ermäßigung|التخفيض', 'der Sommerschlussverkauf|تخفيضات نهاية الصيف', 'der Winterschlussverkauf|تخفيضات نهاية الشتاء'], { dar: 4, rev: 3, art: 4, match: 2 }).concat([
  mc('شنو معنى {{Pauschal}} (الثمن الجزافي)؟', 'ثمن واحد لعدة منتوجات (forfait)', ['تخفيض', 'عرض خاص', 'فقط'], '{{Pauschal}}: {{Produkt + Produkt + Produkt = ein Preis}}'),
  mc('شنو هي علامة {{der Rabatt}}؟', '%', ['€', '+', '='], '{{der Rabatt}} = التخفيض (%)'),
  tf('{{preiswert}} كتعني بثمن مناسب.', true, '{{preiswert}} = بثمن مناسب.'),
  tf('{{Sommerschlussverkauf}} كيكون فالشتاء.', false, '{{Sommer...}} = الصيف.'),
  fl('Nur 5 €! Das ist ein ___. (عرض خاص)', 'Sonderangebot', '{{das Sonderangebot}}', 'عرض خاص')
]);

module.exports = [
  { id: 'l-adjektive', sec: L, title: 'Adjektive (Eigenschaften)', ar: 'الصفات',
    n: '<p class="de">schön ≠ hässlich · neu ≠ alt · modern ≠ altmodisch · groß ≠ klein · hell ≠ dunkel · bequem ≠ unbequem · teuer ≠ billig · breit ≠ schmal · hoch ≠ niedrig · lang ≠ kurz</p>', q: adj },
  { id: 'l-moebel', sec: L, title: 'Möbel und Geräte', ar: 'الأثاث والأجهزة',
    n: '<p class="de">Küche: der Herd, der Kühlschrank, die Spüle, die Mikrowelle<br>Schlafzimmer: das Bett, die Matratze, der Kleiderschrank<br>Wohnzimmer: das Sofa, der Sessel, der Fernseher, der Teppich, der Stuhl, der Tisch<br>Bad: die Dusche, die Badewanne, das Waschbecken, die Waschmaschine</p>', q: moebel.concat(moebelPics) },
  { id: 'l-farben', sec: L, title: 'Die Farben', ar: 'الألوان',
    n: '<p class="de">rot · grün · gelb · weiß · schwarz · grau · braun · rosa · lila · pink · türkis · blau · hellblau · dunkelblau · orange<br>Was ist Ihre Lieblingsfarbe? — Meine Lieblingsfarben sind ...</p>', q: farben },
  { id: 'l-preis', sec: L, title: 'Der Preis', ar: 'الثمن',
    n: '<p class="de">Was kostet ein Stuhl? — Ein Stuhl kostet 20,50 €.<br>Zwei Stühle kosten 41 €.<br>Ein Kugelschreiber kostet 0,75 €.</p>', q: preis },
  { id: 'l-angebot', sec: L, title: 'Das Angebot', ar: 'العروض',
    n: '<p class="de">das Sonderangebot · der Sonderpreis · preiswert · billig · nur · der Rabatt (%) · die Ermäßigung · pauschal · der Sommerschlussverkauf · der Winterschlussverkauf</p>', q: angebot }
];
