
var G = require('./gen.js');
function mc(q, c, w, y) { return { t: 'mcq', q: q, o: [c].concat(w), y: y }; }
var cats = {
  Obst: ['apfel|der Apfel|التفاحة', 'banane|die Banane|الموزة', 'orange|die Orange|البرتقالة', 'birne|die Birne|الإجاص', 'erdbeere|die Erdbeere|الفريز', 'trauben|die Trauben|العنب', 'melone|die Melone|البتيخ', 'wassermelone|die Wassermelone|الدلاع',
    'zitrone|die Zitrone|الليمونة', 'pfirsich|der Pfirsich|الخوخ', 'aprikose|die Aprikose|المشمش', 'ananas|die Ananas|الأناناس', 'mango|die Mango|المانجا', 'kiwi|die Kiwi|الكيوي', 'dattel|die Dattel|التمرة', 'granatapfel|der Granatapfel|الرمان', 'avocado|die Avocado|الأفوكا', 'pflaume|die Pflaume|البرقوق'],
  'Gemüse': ['kartoffeln|die Kartoffeln|البطاطس', 'zwiebel|die Zwiebel|البصلة', 'tomate|die Tomate|الطماطم', 'karotte|die Karotte|الخيزو', 'paprika|die Paprika|الفلفل', 'kohl|der Kohl|الكرومب', 'blumenkohl|der Blumenkohl|القرنبيط (شفلور)', 'kuerbis|der Kürbis|القرعة (اليقطين)', 'gurke|die Gurke|الخيار', 'erbse|die Erbse|الجلبانة', 'bohne|die Bohne|اللوبيا'],
  Fleisch: ['lamm|das Lammfleisch|لحم الخروف', 'rind|das Rindfleisch|لحم البقر', 'hack|das Hackfleisch|الكفتة', 'huehnerfleisch|das Hühnerfleisch|لحم الدجاج', 'haehnchen|das Hähnchen|الدجاجة', 'wurst|die Wurst|الصوصيس / الكاشير', 'hase|der Hase|الأرنب'],
  Lebensmittel: ['milch|die Milch|الحليب', 'kaese|der Käse|الجبن', 'butter|die Butter|الزبدة', 'brot|das Brot|الخبز', 'broetchen|das Brötchen|الخبزة الصغيرة', 'kuchen|der Kuchen|الكيك', 'reis|der Reis|الروز', 'oel|das Öl|الزيت', 'ei|das Ei|البيضة', 'marmelade|die Marmelade|الكونفيتور', 'honig|der Honig|العسل', 'linsen|die Linsen|العدس'],
  'Getränke': ['wasser|das Wasser|الماء', 'limonade|die Limonade|ماء بنكهة الليمون', 'sprudelwasser|das Sprudelwasser|الماء الغازي', 'orangensaft|der Orangensaft|عصير البرتقال', 'cola|die Cola|الكولا', 'kaffee|der Kaffee|القهوة', 'tee|der Tee|الشاي', 'wein|der Wein|النبيذ', 'bier|das Bier|البيرة']
};
function build(name, o) {
  return G.pics(cats[name].map(function (l) { var p = l.split('|'); return '@' + p[0] + '|' + p[1] + '|' + p[2] + '|' + name; }), o);
}
// every category gets exactly 18 picture questions so none dominates
var out = {
  obst: build('Obst', { mcq: 8, fill: 5, art: 5 }), gem: build('Gemüse', { mcq: 8, fill: 5, art: 5 }),
  fleisch: build('Fleisch', { mcq: 7, fill: 6, art: 5 }), leb: build('Lebensmittel', { mcq: 8, fill: 5, art: 5 }), get: build('Getränke', { mcq: 8, fill: 5, art: 5 })
};
function catQ(name, other) {
  return G.shuffle(cats[name]).slice(0, 4).map(function (l) {
    var p = l.split('|'), q = mc('هاد الحاجة Obst ولا Gemüse؟', name, [other], '{{' + p[1] + '}} = {{' + name + '}}'); q.o = [name, other]; q.im = p[0]; return q;
  });
}
out.catQ = catQ('Obst', 'Gemüse').concat(catQ('Gemüse', 'Obst'));
module.exports = out;
