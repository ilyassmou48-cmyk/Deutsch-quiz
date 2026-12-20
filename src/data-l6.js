// Lektionen batch 6 (notebook 9/12): Lektion 5 – Wohnen (drawings are inline SVG, drawn by hand-like lines)
var lib = require('./vokab-lib.js'), mc = lib.mc, fl = lib.fl, tf = lib.tf, od = lib.od, mt = lib.mt, parse = lib.parse, gen = lib.gen;
function R(rows) { return '<table class="mini">' + rows.map(function (r) { return r.length === 1 ? '<tr><td class="hd" colspan="2">' + r[0] + '</td></tr>' : '<tr><td class="de" dir="ltr">' + r[0] + '</td><td>' + r[1] + '</td></tr>'; }).join('') + '</table>'; }
var L = 'Lektionen';
var ST = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
function draw(svg, cap) { return '<div class="draw" style="display:flex;flex-direction:column;align-items:center;margin:8px 0;color:var(--ink)">' + svg + (cap ? '<div style="font-size:.8rem;opacity:.75;margin-top:2px">' + cap + '</div>' : '') + '</div>'; }
function win(x, y, s) { return '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" ' + ST + '/><path d="M' + x + ' ' + y + 'L' + (x + s) + ' ' + (y + s) + 'M' + (x + s) + ' ' + y + 'L' + x + ' ' + (y + s) + '" ' + ST + ' stroke-width="1.5"/>'; }
function lab(x, y, de, ar, sz) { sz = sz || 12; return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + sz + '" font-weight="700" fill="#e8604f" direction="ltr">' + de + '</text><text x="' + x + '" y="' + (y + sz + 3) + '" text-anchor="middle" font-size="' + sz + '" fill="#34c59a">' + ar + '</text>'; }

// 1) house: roof, two windows with X, door with knob
var HOUSE = '<svg viewBox="0 0 120 112" width="170" role="img" aria-label="das Haus">' +
  '<rect x="16" y="42" width="88" height="62" ' + ST + '/><path d="M6 44L60 8L114 44" ' + ST + '/>' +
  win(26, 50, 18) + win(26, 78, 18) +
  '<rect x="68" y="62" width="26" height="42" ' + ST + '/><circle cx="73" cy="84" r="1.8" fill="currentColor"/></svg>';
// 2) apartment building: floors, windows, doors; one apartment highlighted
var BUILD = '<svg viewBox="0 0 250 130" width="270" role="img" aria-label="die Wohnung">' +
  '<rect x="10" y="10" width="140" height="110" ' + ST + '/><path d="M10 47H150M10 84H150" ' + ST + '/>' +
  win(22, 20, 16) + win(62, 20, 16) + win(102, 20, 16) + win(22, 57, 16) + win(62, 57, 16) + win(102, 57, 16) +
  '<rect x="26" y="92" width="22" height="28" ' + ST + '/><rect x="64" y="92" width="22" height="28" ' + ST + '/><rect x="102" y="92" width="22" height="28" ' + ST + '/>' +
  '<rect x="53" y="50" width="42" height="30" rx="3" fill="none" stroke="#e8604f" stroke-width="2.5" stroke-dasharray="4 3"/>' +
  '<path d="M96 66C112 66 118 70 126 74" stroke="#e8604f" stroke-width="2" fill="none"/>' +
  '<text x="200" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#e8604f" direction="ltr">die Wohnung</text><text x="200" y="86" text-anchor="middle" font-size="12" fill="#34c59a">الشقة</text></svg>';
// 3) floor plan "Das Haus besteht aus ..."
function T(x, y, txt, ar, sz) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (sz || 11) + '" font-weight="' + (ar ? 400 : 700) + '" fill="' + (ar ? '#34c59a' : '#e8604f') + '"' + (ar ? '' : ' direction="ltr"') + '>' + txt + '</text>'; }
function room(x, y, l1, l2, ar) { return l2 ? T(x, y, l1) + T(x, y + 14, l2) + T(x, y + 29, ar, true) : T(x, y, l1) + T(x, y + 14, ar, true); }
var PLAN = '<svg viewBox="0 -26 400 372" width="100%" style="max-width:420px" role="img" aria-label="Das Haus besteht aus">' +
  '<rect x="10" y="10" width="320" height="270" ' + ST + '/>' +
  '<path d="M120 10V280M230 10V280M10 100H330M10 190H230M230 190H330M230 100V190" ' + ST + '/>' +
  // Fenster: square with X on the wall of the Bad
  win(268, -10, 20) + T(338, -14, 'das Fenster') + T(338, -1, 'النافذة', true) +
  // Treppe: side-view staircase, each step above the previous one
  '<path d="M242 184H256V172H270V160H284V148H298V136H312V124H322" ' + ST + '/><path d="M242 184V190M256 184V190M270 172V190M284 160V190M298 148V190M312 136V190" ' + ST + ' stroke-width="1.2"/>' +
  // Tür: ordinary front-view door (rectangle, panel, knob) inside the Flur at the bottom
  '<rect x="152" y="226" width="46" height="54" rx="2" ' + ST + '/><rect x="159" y="233" width="32" height="18" ' + ST + ' stroke-width="1.2"/><rect x="159" y="256" width="32" height="18" ' + ST + ' stroke-width="1.2"/><circle cx="190" cy="254" r="2" fill="currentColor"/>' +
  room(65, 42, 'das', 'Schlafzimmer', 'غرفة النوم') +
  room(175, 42, 'das', 'Kinderzimmer', 'غرفة الأطفال') +
  room(280, 52, 'das Bad', null, 'الحمام') +
  room(65, 132, 'das', 'Wohnzimmer', 'الصالون') +
  room(175, 130, 'der Flur', null, 'الكولوار') +
  T(175, 205, 'die Tür') + T(175, 219, 'الباب', true) +
  T(268, 116, 'die Treppe') + T(268, 130, 'الدرج', true) +
  room(65, 232, 'die Küche', null, 'المطبخ') +
  room(280, 232, 'die Garage', null, 'الگاراج') +
  '<rect x="240" y="288" width="90" height="38" ' + ST + ' stroke-dasharray="5 4" stroke-width="1.5"/>' + room(285, 303, 'der Keller', null, 'القبو') +
  '<rect x="10" y="288" width="110" height="38" fill="none" stroke="#34c59a" stroke-width="1.5" stroke-dasharray="5 4"/>' + room(65, 303, 'der Garten', null, 'الحديقة') +
  '</svg>';

var words = parse(['das Haus|المنزل', 'die Wohnung|الشقة', 'das Schlafzimmer|غرفة النوم', 'das Kinderzimmer|غرفة الأطفال', 'das Bad|الحمام', 'das Wohnzimmer|الصالون', 'die Küche|المطبخ', 'der Flur|الكولوار', 'die Tür|الباب', 'die Treppe|الدرج', 'der Keller|القبو', 'die Garage|الگاراج', 'das Fenster|النافذة', 'der Garten|الحديقة']);
var wohnen = gen(words, { match: 3 }).concat([
  mc('شنو هو الجمع ديال {{das Haus}}؟', 'die Häuser', ['die Hause', 'die Hausen', 'die Haus'], '{{das Haus}} ← {{die Häuser}} (ä + er).'),
  mc('شنو هو الجمع ديال {{die Wohnung}}؟', 'die Wohnungen', ['die Wohnunge', 'die Wöhnung', 'die Wohnungs'], '{{die Wohnung}} ← {{die Wohnungen}} (+ en).'),
  mc('شنو معنى {{die Häuser}}؟', 'المنازل', ['الشقق', 'الحدائق', 'الغرف'], '{{die Häuser}} = المنازل (جمع {{das Haus}}).'),
  mc('شنو معنى {{die Wohnungen}}؟', 'الشقق', ['المنازل', 'الأبواب', 'المطابخ'], '{{die Wohnungen}} = الشقق (جمع {{die Wohnung}}).'),
  mc('شنو معنى {{Das Haus besteht aus ...}}؟', 'المنزل يتكون من ...', ['المنزل كبير', 'المنزل جديد', 'نسكن فالمنزل'], '{{bestehen aus}} = يتكون من.'),
  mc('فين كنطبخو فالدار؟', 'die Küche', ['das Bad', 'die Garage', 'der Keller'], '{{die Küche}} = المطبخ.'),
  mc('فين كننعسو فالدار؟', 'das Schlafzimmer', ['das Bad', 'die Küche', 'der Flur'], '{{das Schlafzimmer}} = غرفة النوم.'),
  mc('فين كنوقفو الطوموبيل؟', 'die Garage', ['der Keller', 'die Treppe', 'das Fenster'], '{{die Garage}} = الگاراج.'),
  mc('شنو كنطلعو بيه للطابق الفوقاني؟', 'die Treppe', ['die Tür', 'das Fenster', 'der Flur'], '{{die Treppe}} = الدرج.'),
  mc('شنو كنفتحو باش ندخلو للدار؟', 'die Tür', ['das Fenster', 'die Treppe', 'der Keller'], '{{die Tür}} = الباب.'),
  tf('{{die Wohnung}} = الشقة، وجمعها {{die Wohnungen}}.', true, 'الجمع ديال {{Wohnung}} ← {{Wohnungen}}.'),
  tf('جمع {{das Haus}} هو {{die Hausen}}.', false, 'الجمع الصحيح ← {{die Häuser}}.'),
  tf('{{der Keller}} = الگاراج.', false, '{{der Keller}} = القبو. {{die Garage}} = الگاراج.'),
  tf('{{der Garten}} = الحديقة.', true, '{{der Garten}} = الحديقة.'),
  tf('{{der Flur}} = الكولوار.', true, '{{der Flur}} = الكولوار.'),
  fl('Das Haus – die ___ (الجمع)', ['Häuser', 'Haeuser'], '{{das Haus}} ← {{die Häuser}}.', 'H...'),
  fl('Die Wohnung – die ___ (الجمع)', 'Wohnungen', '{{die Wohnung}} ← {{die Wohnungen}}.', 'Wohn...'),
  fl('Das Haus ___ aus vielen Räumen. (يتكون)', 'besteht', '{{bestehen}} ← {{es besteht aus}}.', 'best...'),
  fl('Die ___ (المطبخ)', 'Küche', '{{die Küche}} = المطبخ.', 'K...'),
  fl('Das ___ (النافذة)', 'Fenster', '{{das Fenster}} = النافذة.', 'F...'),
  fl('Der ___ (الحديقة)', 'Garten', '{{der Garten}} = الحديقة.', 'G...'),
  od(['Das', 'Haus', 'hat', 'eine', 'Garage.'], '{{Das Haus hat eine Garage}} = المنزل فيه گاراج.'),
  od(['Das', 'ist', 'die', 'Küche.'], '{{Das ist die Küche}} = هادا هو المطبخ.'),
  od(['Die', 'Wohnung', 'hat', 'ein', 'Bad.'], '{{Die Wohnung hat ein Bad}} = الشقة فيها حمام.')
]);

module.exports = [
  { id: 'l-wohnen', sec: L, title: 'Wohnen', ar: 'السكن',
    n: R([['Das Haus / die Wohnung (المنزل / الشقة)']]).replace('</table>', '</table>') +
      draw(HOUSE) + R([['das Haus', 'المنزل'], ['Plural: die H<mark>ä</mark>us<mark>er</mark>', 'المنازل']]) +
      draw(BUILD, 'عمارة فيها شقق') + R([['die Wohnung', 'الشقة'], ['Plural: die Wohnung<mark>en</mark>', 'الشقق']]) +
      R([['Das Haus besteht aus ... (المنزل يتكون من)']]) + draw(PLAN) +
      R([['das Schlafzimmer', 'غرفة النوم'], ['das Kinderzimmer', 'غرفة الأطفال'], ['das Bad', 'الحمام'], ['das Wohnzimmer', 'الصالون'], ['die Küche', 'المطبخ'], ['der Flur', 'الكولوار'], ['die Tür', 'الباب'], ['die Treppe', 'الدرج'], ['der Keller', 'القبو'], ['die Garage', 'الگاراج'], ['das Fenster', 'النافذة'], ['der Garten', 'الحديقة']]),
    q: wohnen }
];
