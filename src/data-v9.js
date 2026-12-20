// Vokabular (notebook Dec 17, 3 pages): Entscheiden/Beschließen · Praxis & Untersuchung · Verben (treiben, leiden ...)
var L = require('./vokab-lib.js'), mc = L.mc, fl = L.fl, tf = L.tf, od = L.od, mt = L.mt, V = L.V, parse = L.parse, table = L.table, gen = L.gen;
function fm(x) { return x.replace(/\{\{(.+?)\}\}/g, '<bdi class="de" dir="ltr">$1</bdi>'); }
// ordering questions for every plain sentence (>= 3 words)
function ords(es) {
  var out = [];
  es.forEach(function (e) {
    if (/^[A-ZÄÖÜ]/.test(e.d) && e.d.split(' ').length >= 3 && !/^(der|die|das) /.test(e.d)) {
      var d = e.d.replace(/\?$/, ''), t = d.split(' ');
      if (t.length >= 3 && t.length <= 8) out.push(od(t.map(function (x, i) { return i === t.length - 1 && /\?$/.test(e.d) ? x + '?' : x; }), e.a));
    }
  });
  return out;
}
var e1 = parse([
  'Ich verschiebe den Termin auf morgen|أنا أؤجل الموعد إلى الغد',
  'sich entscheiden|يقرر / يختار', 'Ich entscheide mich für Deutschland|أنا كنختار ألمانيا', 'Das ist meine Entscheidung|هذا قراري',
  'beschließen|يقرر', 'Wir beschließen nach Hause zu gehen|نحن نقرر أن نذهب للمنزل',
  'Ich entschließe mich eine Ausbildung zu machen|أنا قررت ندير واحد التكوين مهني',
  'der Beschluss|قرار رسمي', 'Der Beschluss ist offiziell|القرار رسمي',
  'bereit|Ready! (جاهز)', 'Ich bin bereit|أنا جاهز',
  'verstopft|مسدود', 'Meine Nase ist verstopft|أنفي مسدود',
  'der Allgemeinarzt|طبيب عام', 'Ich brauche einen Termin beim Allgemeinarzt|أحتاج موعدا عند الطبيب العام',
  'der Facharzt|طبيب متخصص', 'Ich brauche einen Facharzt|أحتاج طبيبا متخصصا'
]);
var e2 = parse([
  'der Augenarzt|طبيب العيون', 'die Sprechstunde|la consultation (الاستشارة الطبية)', 'Wann ist die Sprechstunde?|متى الاستشارة الطبية؟',
  'untersuchen|يفحص', 'Der Arzt untersucht den Patienten|الطبيب يفحص المريض', 'Der Mechaniker untersucht das Auto|الميكانيكي يفحص السيارة',
  'die Untersuchung|الفحص', 'Die Untersuchung dauert zehn Minuten|الفحص كيدوم 10 دقائق',
  'die Praxis|العيادة', 'Ich bin in der Praxis|أنا في العيادة (Dativ)',
  'das Krankenhaus|المستشفى', 'Ich arbeite im Krankenhaus|كنخدم فالمستشفى',
  'der Leser|القارئ', 'der Zuschauer|المشاهد', 'der Zuhörer|المستمع', 'die Zeitschrift|المجلة (le magazine)',
  'das Recht|الحق (le droit)', 'Ich kenne meine Rechte|كنعرف الحقوق ديالي', 'Recht haben|عندو الحق', 'Du hast Recht|عندك الحق'
]);
var e3 = parse([
  'Stress kann die Situation verschlimmern|التوتر قد يدهور الوضع', 'Ich möchte mein Deutsch verbessern|بغيت نحسن الألمانية ديالي',
  'das Magengeschwür|قرحة المعدة (ulcère gastrique)',
  'beruhigen|calmer / rassurer / يهدئ', 'Die Mutter beruhigt das Kind|الأم كتهدي الطفل',
  'die Pflanzen|النباتات', 'Die Pflanzen brauchen Wasser|النباتات تحتاج إلى الماء',
  'die Tropfen|القطرات', 'die Augentropfen|قطرات العين',
  'Man soll nicht übertreiben|ما خاصش الإنسان يبالغ',
  'treiben|يمارس الرياضة', 'Ich treibe gern Sport|كنحب نمارس الرياضة',
  'abtreiben|يجهض (avorter)', 'vertreiben|يطرد / يبعد', 'betreiben|gérer / exercer (يزاول)', 'Er betreibt ein Restaurant|هو كيسير مطعم',
  'leiden|يعاني', 'Ich leide an einer Krankheit|كنعاني من مرض', 'Ich leide unter dem Stress|كنعاني من التوتر'
]);
var q1 = gen(e1, { match: 4 }).concat(ords(e1));
var q2 = gen(e2, { match: 4 }).concat(ords(e2));
var q3 = gen(e3, { match: 4 }).concat(ords(e3), [
  mc('شنو الفرق بين {{treiben}} و {{betreiben}}؟', '{{treiben}} = يمارس الرياضة · {{betreiben}} = يسير / يزاول', ['{{treiben}} = يسير · {{betreiben}} = يمارس الرياضة', 'نفس المعنى', '{{treiben}} = يعاني · {{betreiben}} = يجهض'], '{{Sport treiben}} · {{ein Restaurant betreiben}}.'),
  mc('كنعاني من التوتر. شنو كنقول؟', 'Ich leide unter dem Stress.', ['Ich treibe unter dem Stress.', 'Ich betreibe dem Stress.', 'Ich beruhige dem Stress.'], '{{leiden unter}} = يعاني من.')
]);
var N1 = fm('<p><b>{{beschließen}}</b> = يقرر · <b>{{der Beschluss}}</b> = قرار رسمي · <b>{{die Entscheidung}}</b> = القرار.</p>');
var N3 = fm('<p><b>{{treiben}}</b> = يمارس الرياضة · <b>{{abtreiben}}</b> = يجهض · <b>{{vertreiben}}</b> = يطرد / يبعد · <b>{{betreiben}}</b> = يزاول.</p>');
module.exports = [
  { id: 'v9-beschluss', sec: V, title: 'Entscheiden, Beschluss & Facharzt', ar: 'القرار والطبيب المتخصص', n: N1 + table(e1), q: q1 },
  { id: 'v9-praxis', sec: V, title: 'Praxis, Untersuchung & Recht', ar: 'العيادة والفحص والحق', n: table(e2), q: q2 },
  { id: 'v9-treiben', sec: V, title: 'treiben, leiden, beruhigen …', ar: 'أفعال وكلمات جديدة', n: N3 + table(e3), q: q3 }
];
