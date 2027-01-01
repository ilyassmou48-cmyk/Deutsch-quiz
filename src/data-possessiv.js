// Grammatik: Possessivartikel (notebook page 29/10)
function mc(q, c, w, y) { return { t: 'mcq', q: q, o: [c].concat(w), y: y }; }
function fl(q, a, y, h) { var o = { t: 'fill', q: q, a: Array.isArray(a) ? a : [a], y: y }; if (h) o.h = h; return o; }
function tf(q, a, y) { return { t: 'tf', q: q, a: a, y: y }; }
function mt(p, y) { return { t: 'match', p: p, y: y }; }
function od(w, y) { return { t: 'ord', w: w, y: y }; }
var NOE = '**mein, dein, sein, ihr, unser, euer, Ihr** (بلا e) كيمشيو مع {{Maskulin}} و {{Neutrum}}.';
var YE = 'الـ **-e** كتزاد مع {{Feminin}} و {{Plural}}.';
var q = [];

// ---- rules
q.push(mc('الـ -e فآخر {{mein / dein / sein}} كتزاد مع شنو؟', 'Feminin + Plural (مؤنث وجمع)', ['Maskulin + Neutrum (مذكر ومحايد)', 'Maskulin + Plural', 'Neutrum + Feminin'], YE + ' مثال: {{meine Mutter}}, {{meine Eltern}}.'));
q.push(mc('إمتا كنكتبو الكلمة بلا -e (مثلا {{mein}}, {{dein}})؟', 'مع Maskulin + Neutrum', ['مع Feminin + Plural', 'مع Plural فقط', 'مع الأسماء اللي كتبدا بحرف علة'], NOE + ' مثال: {{mein Vater}}, {{mein Kind}}.'));
q.push(tf('{{Das Kind}} محايد (Neutrum)، يعني نقولو: {{mein Kind}} (بلا e).', true, 'Neutrum ← بلا e: {{mein Kind}}.'));
q.push(tf('نقولو: {{meine Vater}}.', false, '{{der Vater}} مذكر ← بلا e: **mein** Vater.'));
q.push(tf('نقولو: {{meine Eltern}}.', true, '{{die Eltern}} جمع ← مع e: **meine** Eltern.'));
q.push(tf('{{ihre}} كتستعمل مع {{sie}} (هي) ومع {{sie}} (هوما).', true, 'sie (هي) = {{ihr-}} و sie (هوما) = {{ihr-}}. نفس الكلمة.'));
q.push(tf('ديال {{man}} كنقولو {{sein-}}.', true, '{{Man}} ← {{sein-}}: {{Man liebt seine Familie.}}'));
q.push(tf('ديال {{es}} كنقولو {{ihr-}}.', false, '{{Es}} ← {{sein-}} (بحال {{er}}).'));
q.push(tf('{{Ihr}} (ديال {{Sie}} الرسمية) كيتكتب بحرف كبير.', true, 'الرسمية: {{Sie}} ← {{Ihr / Ihre}} (حرف كبير).'));
q.push(tf('جمع {{euer}} هو {{euere}}.', false, 'الصح: {{euer}} ← **{{eure}}** (الـ e الأولى كتطيح).'));

// ---- pronoun -> possessive
q.push(mt([['ich', 'mein'], ['du', 'dein'], ['wir', 'unser'], ['ihr', 'euer'], ['Sie', 'Ihr']], 'ich ← mein · du ← dein · wir ← unser · ihr ← euer · Sie ← Ihr.'));
q.push(mt([['mein', 'ديالي'], ['dein', 'ديالك'], ['sein', 'ديالو'], ['ihr', 'ديالها'], ['unser', 'ديالنا']], 'mein = ديالي · dein = ديالك · sein = ديالو · ihr = ديالها · unser = ديالنا.'));
q.push(mt([['der Vater', 'mein Vater'], ['die Mutter', 'meine Mutter'], ['das Kind', 'mein Kind'], ['die Eltern', 'meine Eltern']], 'مذكر ومحايد ← بلا e. مؤنث وجمع ← مع e.'));
q.push(mt([['ich', 'meine Schwester'], ['du', 'deine Schwester'], ['er', 'seine Schwester'], ['wir', 'unsere Schwester'], ['ihr', 'eure Schwester']], '{{die Schwester}} مؤنث ← مع e فكل الحالات.'));
q.push(mc('{{unser}} كيقابل أي ضمير؟', 'wir', ['ihr', 'sie', 'ich'], '{{wir}} ← {{unser-}} (ديالنا).'));
q.push(mc('{{euer}} كيقابل أي ضمير؟', 'ihr', ['wir', 'Sie', 'du'], '{{ihr}} (نتوما) ← {{euer-}} (ديالكم).'));
q.push(mc('{{Ihr}} بحرف كبير كيقابل شكون؟', 'Sie (الرسمية)', ['ihr (نتوما)', 'sie (هي)', 'du'], '{{Sie}} الرسمية ← {{Ihr-}} بحرف كبير.'));
q.push(mc('{{seine}} كيقابل أي ضمائر؟', 'er / es / man', ['sie / ihr / Sie', 'ich / du / wir', 'wir / ihr'], '{{er}}, {{es}}, {{man}} ← {{sein-}}.'));

// ---- choose the possessive (owner + noun)
function pick(txt, c, w, why) { q.push(mc(txt, c, w, why)); }
pick('Ich habe eine Mutter. Das ist ___ Mutter.', 'meine', ['mein', 'deine', 'seine'], '{{die Mutter}} مؤنثة ← **meine**. ' + YE);
pick('Ich habe einen Vater. Das ist ___ Vater.', 'mein', ['meine', 'dein', 'sein'], '{{der Vater}} مذكر ← **mein**. ' + NOE);
pick('Du hast eine Schwester. Das ist ___ Schwester.', 'deine', ['dein', 'meine', 'seine'], 'du ← dein-، و{{die Schwester}} مؤنثة ← **deine**.');
pick('Du hast ein Haus. Das ist ___ Haus.', 'dein', ['deine', 'mein', 'sein'], 'du ← dein-، و{{das Haus}} محايد ← **dein**.');
pick('Er hat einen Hund. Das ist ___ Hund.', 'sein', ['seine', 'ihr', 'mein'], 'er ← sein-، و{{der Hund}} مذكر ← **sein**.');
pick('Sie hat eine Katze. Das ist ___ Katze.', 'ihre', ['ihr', 'seine', 'deine'], 'sie (هي) ← ihr-، و{{die Katze}} مؤنثة ← **ihre**.');
pick('Wir haben Kinder. Das sind ___ Kinder.', 'unsere', ['unser', 'eure', 'meine'], 'wir ← unser-، و{{die Kinder}} جمع ← **unsere**.');
pick('Wir haben ein Auto. Das ist ___ Auto.', 'unser', ['unsere', 'euer', 'mein'], 'wir ← unser-، و{{das Auto}} محايد ← **unser**.');
pick('Ihr habt Eltern. Das sind ___ Eltern.', 'eure', ['euer', 'unsere', 'ihre'], 'ihr ← euer-، و{{die Eltern}} جمع ← **eure**.');
pick('Ihr habt ein Haus. Das ist ___ Haus.', 'euer', ['eure', 'unser', 'ihr'], 'ihr ← euer-، و{{das Haus}} محايد ← **euer**.');
pick('Frau Meier, ist das ___ Name?', 'Ihr', ['Ihre', 'Dein', 'Mein'], '{{Sie}} الرسمية ← **Ihr**، و{{der Name}} مذكر بلا e.');
pick('Herr Braun, wo ist ___ Adresse?', 'Ihre', ['Ihr', 'Deine', 'Seine'], '{{Sie}} الرسمية ← **Ihre**، و{{die Adresse}} مؤنثة ← مع e.');
pick('Das Baby schläft. Hier ist ___ Mutter.', 'seine', ['ihre', 'meine', 'deine'], '{{Das Baby}} = {{es}} ← {{sein-}}، و{{die Mutter}} مؤنثة ← **seine**.');
pick('Man liebt ___ Familie.', 'seine', ['ihre', 'deine', 'meine'], '{{man}} ← {{sein-}}، و{{die Familie}} مؤنثة ← **seine**.');
pick('Anna hat einen Bruder. Das ist ___ Bruder.', 'ihr', ['sein', 'ihre', 'seine'], '{{Anna}} = sie ← ihr-، و{{der Bruder}} مذكر ← **ihr**.');
pick('Tom hat eine Tasche. Das ist ___ Tasche.', 'seine', ['sein', 'ihre', 'ihr'], '{{Tom}} = er ← sein-، و{{die Tasche}} مؤنثة ← **seine**.');
pick('Anna und Tom haben ein Haus. Das ist ___ Haus.', 'ihr', ['sein', 'ihre', 'unser'], 'sie (هوما) ← ihr-، و{{das Haus}} محايد ← **ihr**.');
pick('Kinder, ist das ___ Heft?', 'euer', ['eure', 'ihr', 'dein'], 'كنهضر مع {{ihr}} (نتوما) ← {{euer-}}، و{{das Heft}} محايد ← **euer**.');

// ---- type it
q.push(fl('Das ist ___ Bruder. (ich)', 'mein', '{{ich}} ← mein-، و{{der Bruder}} مذكر ← **mein**.', 'ich + der Bruder'));
q.push(fl('Das ist ___ Schwester. (ich)', 'meine', '{{die Schwester}} مؤنثة ← **meine**.', 'ich + die Schwester'));
q.push(fl('Wo ist ___ Handy? (du)', 'dein', '{{das Handy}} محايد ← **dein**.', 'du + das Handy'));
q.push(fl('Wo ist ___ Tasche? (du)', 'deine', '{{die Tasche}} مؤنثة ← **deine**.', 'du + die Tasche'));
q.push(fl('Das ist Paul. ___ Hund heißt Rex. (er)', 'Sein', '{{er}} ← sein-، و{{der Hund}} مذكر ← **Sein**.', 'er + der Hund'));
q.push(fl('Das ist Lisa. Und das ist ___ Mutter. (sie)', 'ihre', '{{sie}} ← ihr-، و{{die Mutter}} مؤنثة ← **ihre** (بحرف صغير، حيت {{sie}} ماشي {{Sie}} الرسمية).', 'sie + die Mutter'));
q.push(fl('Wir lieben ___ Haus. (wir)', 'unser', '{{wir}} ← unser-، و{{das Haus}} محايد ← **unser**.', 'wir + das Haus'));
q.push(fl('Wir lieben ___ Familie. (wir)', 'unsere', '{{die Familie}} مؤنثة ← **unsere**.', 'wir + die Familie'));
q.push(fl('Das sind ___ Freunde. (ihr)', 'eure', '{{ihr}} ← euer-، و{{die Freunde}} جمع ← **eure**.', 'ihr + die Freunde'));
q.push(fl('Ist das ___ Auto, Frau Schmidt? (Sie)', 'Ihr', '{{Sie}} الرسمية ← **Ihr**، و{{das Auto}} محايد.', 'Sie + das Auto'));
q.push(fl('Das Kind ist klein. ___ Name ist Lea. (es)', 'Sein', '{{es}} ← sein-، و{{der Name}} مذكر ← **Sein**.', 'es + der Name'));
q.push(fl('Ich liebe ___ Eltern. (ich)', 'meine', '{{die Eltern}} جمع ← **meine**.', 'ich + die Eltern'));
q.push(fl('Das sind Anna und Tom. Hier sind ___ Kinder. (sie)', 'ihre', 'sie (هوما) ← ihr-، و{{die Kinder}} جمع ← **ihre** (بحرف صغير).', 'sie (Plural) + die Kinder'));
q.push(fl('Kinder, ___ Lehrer ist nett. (ihr)', 'euer', '{{ihr}} ← euer-، و{{der Lehrer}} مذكر ← **euer**.', 'ihr + der Lehrer'));

// ---- word order
q.push(od(['Das', 'ist', 'meine', 'Mutter.'], 'الترتيب: Das ist meine Mutter.'));
q.push(od(['Wo', 'ist', 'dein', 'Handy?'], 'الترتيب: Wo ist dein Handy?'));
q.push(od(['Unser', 'Haus', 'ist', 'groß.'], 'الترتيب: Unser Haus ist groß.'));
q.push(od(['Seine', 'Schwester', 'heißt', 'Anna.'], 'الترتيب: Seine Schwester heißt Anna.'));
q.push(od(['Ist', 'das', 'Ihr', 'Auto?'], 'الترتيب: Ist das Ihr Auto?'));
q.push(od(['Eure', 'Eltern', 'sind', 'nett.'], 'الترتيب: Eure Eltern sind nett.'));
q.push(od(['Das', 'ist', 'ihre', 'Katze.'], 'الترتيب: Das ist ihre Katze.'));

// ---- spot the correct sentence
q.push(mc('أي جملة صحيحة؟', 'Das ist mein Bruder.', ['Das ist meine Bruder.', 'Das ist deine Bruder.', 'Das ist ihre Bruder.'], '{{der Bruder}} مذكر ← **mein** بلا e.'));
q.push(mc('أي جملة صحيحة؟', 'Das sind meine Eltern.', ['Das sind mein Eltern.', 'Das sind dein Eltern.', 'Das sind sein Eltern.'], '{{die Eltern}} جمع ← **meine** مع e.'));
q.push(mc('أي جملة صحيحة؟', 'Wo ist eure Tasche?', ['Wo ist euer Tasche?', 'Wo ist euere Tasche?', 'Wo ist eurer Tasche?'], '{{die Tasche}} مؤنثة ← **eure** (بلا e زايدة).'));

// ---- meaning
q.push(mc('شنو معنى {{unser Haus}}؟', 'الدار ديالنا', ['الدار ديالكم', 'الدار ديالهم', 'الدار ديالي'], '{{unser}} = ديالنا.'));
q.push(mc('شنو معنى {{dein Handy}}؟', 'التيليفون ديالك', ['التيليفون ديالي', 'التيليفون ديالو', 'التيليفون ديالنا'], '{{dein}} = ديالك.'));
q.push(mc('شنو معنى {{meine Schwester}}؟', 'ختي', ['خوك', 'ختك', 'ختو'], '{{meine Schwester}} = ختي (ديالي).'));
q.push(mc('كيفاش كنقولو "الكتاب ديالي" بالألمانية؟', 'mein Buch', ['meine Buch', 'dein Buch', 'sein Buch'], '{{das Buch}} محايد ← **mein Buch**.'));
q.push(mc('كيفاش كنقولو "الشنطة ديالك" بالألمانية؟', 'deine Tasche', ['dein Tasche', 'meine Tasche', 'seine Tasche'], '{{die Tasche}} مؤنثة ← **deine Tasche**.'));
q.push(mc('كيفاش كنقولو "الدار ديالكم" (نتوما) بالألمانية؟', 'euer Haus', ['eure Haus', 'unser Haus', 'Ihr Haus'], '{{das Haus}} محايد ← **euer Haus**.'));

module.exports = [{ id: 'g-possessiv', sec: 'Grammatik', title: 'Possessivartikel: mein, dein, sein', ar: 'أدوات الملكية (ديالي، ديالك، ديالو...)',
  n: '<p><b class="de">Die Zugehörigkeit</b> (الملكية): ديال شكون هاد الحاجة؟</p><p>الـ <b>e</b>: <span class="de">Mit „e“ ⟹ für Feminin + Plural</span><br><span class="de">Ohne „e“ ⟹ für Maskulin + Neutrum</span></p>' +
    '<table class="mini"><tr><td></td><td>Maskulin / Neutrum</td><td>Feminin / Plural</td></tr>' +
    '<tr><td>ich</td><td class="de">mein</td><td class="de">meine</td></tr><tr><td>du</td><td class="de">dein</td><td class="de">deine</td></tr>' +
    '<tr><td>er</td><td class="de">sein</td><td class="de">seine</td></tr><tr><td>sie</td><td class="de">ihr</td><td class="de">ihre</td></tr>' +
    '<tr><td>es</td><td class="de">sein</td><td class="de">seine</td></tr><tr><td>man</td><td class="de">sein</td><td class="de">seine</td></tr>' +
    '<tr><td>wir</td><td class="de">unser</td><td class="de">unsere</td></tr><tr><td>ihr</td><td class="de">euer</td><td class="de">eure</td></tr>' +
    '<tr><td>sie (هوما)</td><td class="de">ihr</td><td class="de">ihre</td></tr><tr><td>Sie</td><td class="de">Ihr</td><td class="de">Ihre</td></tr></table>' +
    '<p><span class="de">euer → eure</span> (الـ e الأولى كتطيح، ماشي <s>euere</s>).</p><p><span class="de">mein Vater · meine Mutter · mein Kind · meine Eltern</span></p>',
  q: q }];
