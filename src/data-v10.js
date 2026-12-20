// Vokabular (notebook Dec 17, last 2 pages): Beim Arzt (Gespräch) · sich bewegen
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
  'die Überweisung|le transfert médical', 'Der Darm ist geschwollen|l\'intestin منفوخ',
  'sich fühlen|يحس', 'Ich fühle mich nicht gut|أنا لا أشعر أني بخير',
  'Was fehlt Ihnen denn?|من ماذا تشتكي؟',
  'Herzlichen Glückwunsch|مبروك', 'Ja, mache ich|نعم سأفعل ذلك',
  'Atmen Sie aus|expirer (يخرج النفس)', 'Atmen Sie ein|inspirer (يدخل النفس)',
  'Das ist aber zu viel|ولكن هاد الشي بزاف',
  'Rauchen ist nicht gut für Sie und für das Baby|التدخين ماشي مزيان ليك ولا للطفل',
  'schwanger|enceinte (حامل)', 'Ich bin schwanger|أنا حامل'
]);
var e2 = parse([
  'Ich möchte keine Kinder mehr|ما بغيتش ولاد آخرين', 'Bis jetzt nein|حتى الآن، لا',
  'Sie müssen sich viel bewegen|خاصك تتحرك بزاف', 'sich bewegen|يتحرك',
  'Vor dem Essen oder nach dem Essen|قبل أو بعد الأكلة', 'Ich trinke wenig Wasser|كانشرب القليل من الماء'
]);
var q1 = gen(e1, { match: 3 }).concat(ords(e1), [
  mc('شنو كيسول الطبيب لمن كيبغي يعرف شنو عندك؟', 'Was fehlt Ihnen denn?', ['Atmen Sie ein.', 'Herzlichen Glückwunsch.', 'Bis jetzt nein.'], '{{Was fehlt Ihnen denn?}} = من ماذا تشتكي؟'),
  mc('كتحس براسك ماشي مزيان. شنو كتقول؟', 'Ich fühle mich nicht gut.', ['Ich bin schwanger.', 'Ja, mache ich.', 'Das ist aber zu viel.'], '{{sich fühlen}} = يحس.'),
  mc('شنو كيقول الطبيب باش تخرج النفس؟', 'Atmen Sie aus.', ['Atmen Sie ein.', 'Ja, mache ich.', 'Bis jetzt nein.'], '{{ausatmen}} = expirer · {{einatmen}} = inspirer.'),
  mc('شنو الفرق بين {{Atmen Sie ein}} و {{Atmen Sie aus}}؟', '{{ein}} = inspirer · {{aus}} = expirer', ['{{ein}} = expirer · {{aus}} = inspirer', 'نفس المعنى', '{{ein}} = يحس · {{aus}} = يتحرك'], '{{einatmen}} ≠ {{ausatmen}}.')
]);
var q2 = gen(e2, { match: 1 }).concat(ords(e2), [
  mc('شنو معنى {{sich bewegen}}؟', 'يتحرك', ['يحس', 'يشرب', 'يقرر'], '{{Sie müssen sich viel bewegen}} = خاصك تتحرك بزاف.'),
  fl('Ich trinke ___ Wasser. (قليل)', ['wenig'], '{{wenig}} = قليل.', 'w...'),
  fl('Sie müssen sich viel ___. (تتحرك: bewegen)', ['bewegen'], '{{sich bewegen}} = يتحرك.', 'b...')
]);
module.exports = [
  { id: 'v10-arzt', sec: V, title: 'Beim Arzt: Gespräch & Überweisung', ar: 'الحوار عند الطبيب', n: table(e1), q: q1 },
  { id: 'v10-bewegen', sec: V, title: 'sich bewegen & wenig', ar: 'يتحرك وقليل', n: table(e2), q: q2 }
];
