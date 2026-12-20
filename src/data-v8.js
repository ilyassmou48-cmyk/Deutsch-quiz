// Vokabular (notebook Dec 16): Vögel & Schmutz, Krankheit & Gesundheit, Verben
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt, V = L.V, parse = L.parse, table = L.table, gen = L.gen;
function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }

// ---------- 1) Vögel, Schmutz & Niveau ----------
var e1 = parse([
  'der Vogel|الطائر', 'die Vögel|الطيور', 'die Taube|حمامة', 'die Tauben|الحمام (الطائر)',
  'fliegen|يطير', 'füttern|يطعم طفلا صغيرا أو حيوانا',
  'der Dreck|الوسخ', 'der Schmutz|الوسخ', 'dreckig|مقزز', 'schmutzig|متسخ', 'sauber|نظيف',
  'Ich bin überlastet|أنا محمل أكثر من طاقتي (Je suis épuisé)',
  'das Niveau|المستوى', 'Tomaten auf den Augen?|واش ماكاتشوفش؟'
]);
var NOTE1 = fm('<p><b>{{der Dreck}} = {{der Schmutz}}</b> = الوسخ · {{dreckig}} = مقزز · {{schmutzig}} = متسخ · {{sauber}} = نظيف.</p>' +
  '<p><b>{{Tomaten auf den Augen?}}</b> = واش ماكاتشوفش؟</p>');
var q1 = gen(e1, { match: 3 }).concat([
  mc('شنو الفرق بين {{der Vogel}} و {{die Vögel}}؟', '{{der Vogel}} = الطائر (مفرد) · {{die Vögel}} = الطيور (جمع)', ['{{der Vogel}} = الطيور · {{die Vögel}} = الطائر', 'نفس المعنى', '{{der Vogel}} = حمامة'], '{{der Vogel}} ← {{die Vögel}}.'),
  mc('شنو معنى {{die Taube}}؟', 'حمامة', ['الطائر', 'الطيور', 'الوسخ'], '{{die Taube}} = حمامة · {{die Tauben}} = الحمام.'),
  mc('الطائر كيطير. شنو كنقول؟', 'Der Vogel fliegt.', ['Der Vogel füttert.', 'Der Vogel ist sauber.', 'Der Vogel wählt.'], '{{fliegen}} = يطير.'),
  mc('شنو معنى {{füttern}}؟', 'يطعم طفلا صغيرا أو حيوانا', ['يطير', 'ينظف', 'يشاهد'], '{{füttern}} = يطعم (طفل صغير / حيوان).'),
  mc('شنو العكس ديال {{sauber}}؟', 'schmutzig', ['fliegen', 'füttern', 'hoch'], '{{sauber}} = نظيف ≠ {{schmutzig}} = متسخ.'),
  mc('شنو كنقول فاش كنكون محمل أكثر من طاقتي؟', 'Ich bin überlastet.', ['Ich bin sauber.', 'Ich bin dreckig.', 'Ich fliege.'], '{{überlastet}} = محمل فوق الطاقة.'),
  fl('Der Vogel ___. (يطير: fliegen)', ['fliegt'], '{{Der Vogel fliegt.}}', 'f...'),
  fl('Ich ___ die Taube. (كنطعم: füttern)', ['füttere'], '{{Ich füttere die Taube.}}', 'f...'),
  fl('Ich bin ___. (محمل فوق الطاقة)', ['überlastet'], '{{Ich bin überlastet.}}', 'ü...'),
  fl('Das Zimmer ist ___. (نظيفة)', ['sauber'], '{{sauber}} = نظيف.', 's...'),
  tf('{{der Dreck}} = الوسخ.', true, '{{der Dreck}} = {{der Schmutz}} = الوسخ.'),
  tf('{{sauber}} = متسخ.', false, '{{sauber}} = نظيف · {{schmutzig}} = متسخ.'),
  tf('{{die Vögel}} = الطيور.', true, '{{der Vogel}} ← {{die Vögel}}.'),
  od(['Der', 'Vogel', 'fliegt.'], 'الطائر كيطير.'),
  od(['Ich', 'bin', 'sehr', 'überlastet.'], 'أنا محمل بزاف فوق طاقتي.'),
  od(['Ich', 'füttere', 'die', 'Tauben.'], 'كنطعم الحمام.')
]);

// ---------- 2) Krankheit & Gesundheit ----------
var e2 = parse([
  'die Lunge|الرئة', 'die Entzündung|الالتهاب (l\'inflammation)', 'entzündet|ملتهب (inflammé)',
  'die Grippe|الأنفلونزا', 'die Bronchitis|التهاب القصبات الرئوية', 'schaden|يضر بـ (يضر بشيء)',
  'anstecken|ينقل العدوى', 'ansteckend|معدي (contagieux)',
  'der Verband|الضمادة (le bandage)', 'die Erkältung|الزكام', 'erkältet|مصاب بالزكام', 'Ich bin erkältet|أنا مصاب بالزكام (Je suis enrhumé)',
  'gebrochen|مكسور', 'der Beinbruch|كسر الرجل (fracture du pied)', 'brechen|يكسر', 'der Gips|الجبس الطبي',
  'die Verletzung|الإصابة / الجرح', 'der Husten|السعلة', 'husten|يكح', 'das Fieber|la fièvre',
  'die Gliederschmerzen|les courbatures (آلام الجسم كله)',
  'Schmerzen lindern|يخفف الألم', 'lindern|يخفف', 'heilen|يشفي',
  'Doliprane ist gut gegen Schmerzen|الدوليبران مزيان للألم', 'der Schnupfen|سيلان الأنف (écoulement nasal)', 'die verstopfte Nase|الأنف المسدود'
]);
var NOTE2 = fm('<p><b>{{husten}} و {{der Husten}}:</b> {{husten}} = يكح (فعل) · {{der Husten}} = السعلة (اسم).</p>' +
  '<p><b>{{gebrochen}} و {{brechen}}:</b> {{brechen}} = يكسر · {{gebrochen}} = مكسور · {{der Beinbruch}} = كسر الرجل.</p>' +
  '<p><b>{{erkältet}}:</b> {{Ich bin erkältet}} = أنا مصاب بالزكام.</p>');
var q2 = gen(e2, { match: 4 }).concat([
  mc('شنو الفرق بين {{der Husten}} و {{husten}}؟', '{{der Husten}} = السعلة (اسم) · {{husten}} = يكح (فعل)', ['{{der Husten}} = يكح · {{husten}} = السعلة', 'نفس المعنى', '{{der Husten}} = الحمى'], '{{der Husten}} اسم و{{husten}} فعل.'),
  mc('أنا مصاب بالزكام. شنو كنقول؟', 'Ich bin erkältet.', ['Ich bin gebrochen.', 'Ich bin ansteckend.', 'Ich bin sauber.'], '{{erkältet}} = مصاب بالزكام.'),
  mc('شنو كنستعمل فاش كتكسر رجلك؟', 'der Beinbruch', ['die Grippe', 'der Husten', 'das Fieber'], '{{der Beinbruch}} = كسر الرجل.'),
  mc('شنو كيحطو الدكتور على الرجل المكسورة؟', 'der Gips', ['der Husten', 'die Lunge', 'der Schnupfen'], '{{der Gips}} = الجبس الطبي.'),
  mc('الدوليبران مزيان للألم. شنو كنقول؟', 'Doliprane ist gut gegen Schmerzen.', ['Doliprane ist gebrochen.', 'Doliprane ist ansteckend.', 'Doliprane ist ein Verband.'], '{{gegen Schmerzen}} = ضد الألم.'),
  mc('شنو معنى {{ansteckend}}؟', 'معدي (contagieux)', ['مكسور', 'ملتهب', 'مصاب بالزكام'], '{{anstecken}} = ينقل العدوى · {{ansteckend}} = معدي.'),
  mc('شنو معنى {{lindern}}؟', 'يخفف', ['يكسر', 'يضر', 'يكح'], '{{Schmerzen lindern}} = يخفف الألم.'),
  fl('Ich bin ___. (مصاب بالزكام)', ['erkältet'], '{{Ich bin erkältet.}}', 'e...'),
  fl('Doliprane ist gut ___ Schmerzen. (ضد)', ['gegen'], '{{gegen}} = ضد.', 'g...'),
  fl('Das Bein ist ___. (مكسور)', ['gebrochen'], '{{gebrochen}} = مكسور.', 'g...'),
  fl('Ich habe einen starken ___. (السعلة)', ['Husten'], '{{der Husten}} = السعلة.', 'H...'),
  tf('{{die Grippe}} = الأنفلونزا.', true, '{{die Grippe}} = الأنفلونزا.'),
  tf('{{gebrochen}} = مصاب بالزكام.', false, '{{gebrochen}} = مكسور · {{erkältet}} = مصاب بالزكام.'),
  tf('{{der Gips}} = الجبس الطبي.', true, '{{der Gips}} = الجبس الطبي.'),
  od(['Ich', 'bin', 'erkältet.'], 'أنا مصاب بالزكام.'),
  od(['Doliprane', 'ist', 'gut', 'gegen', 'Schmerzen.'], 'الدوليبران مزيان للألم.'),
  od(['Das', 'Bein', 'ist', 'gebrochen.'], 'الرجل مكسورة.')
]);

// ---------- 3) Verben ----------
var e3 = parse([
  'streiken|يدير إضراب', 'gehören|ينتمي', 'streiten|يتشاجر',
  'veröffentlichen|ينشر للعموم (صورة، كتاب ...)',
  'überlasten|يحمل فوق طاقته', 'überfordern|يحمل فوق طاقته'
]);
var NOTE3 = fm('<p><b>{{überlasten}} = {{überfordern}}</b> = يحمل فوق طاقته.</p>');
var q3 = gen(e3, { match: 4 }).concat([
  mc('شنو معنى {{streiken}}؟', 'يدير إضراب', ['يتشاجر', 'ينتمي', 'ينشر'], '{{streiken}} = يدير إضراب.'),
  mc('شنو معنى {{streiten}}؟', 'يتشاجر', ['يدير إضراب', 'ينتمي', 'يخفف'], '{{streiten}} = يتشاجر.'),
  mc('شنو معنى {{gehören}}؟', 'ينتمي', ['يتشاجر', 'يدير إضراب', 'يطعم'], '{{gehören}} = ينتمي.'),
  mc('شنو معنى {{veröffentlichen}}؟', 'ينشر للعموم', ['يتشاجر', 'ينتمي', 'يطير'], '{{veröffentlichen}} = ينشر للعموم (صورة، كتاب ...).'),
  tf('{{überlasten}} و {{überfordern}} عندهم نفس المعنى.', true, 'الجوج = يحمل فوق طاقته.'),
  tf('{{streiken}} = يتشاجر.', false, '{{streiken}} = يدير إضراب · {{streiten}} = يتشاجر.'),
  fl('Die Arbeiter ___. (كايديرو إضراب: streiken)', ['streiken'], '{{Die Arbeiter streiken.}}', 's...'),
  fl('Die Kinder ___. (كايتشاجرو: streiten)', ['streiten'], '{{Die Kinder streiten.}}', 's...'),
  od(['Die', 'Arbeiter', 'streiken.'], 'العمال كايديرو إضراب.'),
  od(['Die', 'Kinder', 'streiten', 'oft.'], 'الأطفال كايتشاجرو بزاف.')
]);

module.exports = [
  { id: 'v8-vogel', sec: V, title: 'Vögel, Schmutz & Niveau', ar: 'الطيور، الوسخ والمستوى', n: NOTE1 + table(e1), q: q1 },
  { id: 'v8-krank', sec: V, title: 'Krankheit & Gesundheit', ar: 'المرض والصحة', n: NOTE2 + table(e2), q: q2 },
  { id: 'v8-verben', sec: V, title: 'Verben: streiken, gehören, streiten …', ar: 'أفعال جديدة', n: NOTE3 + table(e3), q: q3 }
];
