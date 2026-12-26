var fs=require('fs'),L=require('./vokab-lib.js');
function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36);}
L.setSeed(424242);
var mc=L.mc,fl=L.fl,od=L.od,tf=L.tf;
var G=[
 mc('شنو معنى {{eine Tasse Kaffee}}؟','كاس د القهوة',['باكية د القهوة','قرعة د الما','صندوق د الما'],'{{die Tasse}} = الكاس (غالبا بيد).'),
 mc('كيفاش كنقولو "كاس د القهوة"؟','eine Tasse Kaffee',['eine Packung Kaffee','eine Dose Kaffee','ein Glas Kaffee'],'{{eine Tasse Kaffee}}.'),
 fl('كاس د القهوة = eine ___ Kaffee',['Tasse'],'{{eine Tasse Kaffee}}.','T...'),
 od(['Ich','trinke','eine','Tasse','Kaffee.'],'{{Ich trinke eine Tasse Kaffee.}}'),
 tf('{{eine Tasse Kaffee}} = باكية د القهوة.',false,'{{eine Tasse Kaffee}} = كاس د القهوة. باكية د القهوة هي {{eine Packung Kaffee}}.'),
 mc('شنو كيكون غالبا فـ {{die Tasse}} وماكيكونش فـ {{der Becher}}؟','اليد',['الغطاء','الثلج','المصاص'],'{{die Tasse}} غالبا بيد، و{{der Becher}} غالبا بلا يد.')
];
var A=[mc('شنو هو الـ Artikel ديال {{Tasse}}؟','die',['der','das'],'{{die Tasse}} = الكاس. عاود قولها مع الـ Artikel: {{die Tasse}}.')];
function add(f){
 var d=JSON.parse(fs.readFileSync(f,'utf8'));
 function app(tpid,qs){
  var out=qs.map(function(q){var hq=Object.assign({},q);delete hq.tr2;var o={id:tpid.charAt(0)+hash(tpid+JSON.stringify(hq)),tp:tpid};Object.keys(q).forEach(function(k){o[k]=q[k]});return o});
  var last=-1;d.questions.forEach(function(q,i){if(q.tp===tpid)last=i});
  d.questions.splice.apply(d.questions,[last+1,0].concat(out));
  var t=d.topics.find(function(t){return t.id===tpid});t.c+=out.length;return t;};
 var t=d.topics.find(function(t){return t.id==='l-gewichte'});
 if(d.questions.some(function(q){return q.tp==='l-gewichte'&&JSON.stringify(q).indexOf('Tasse')>=0}))return console.log(f,'already');
 app('l-gewichte',G);
 t.n=t.n.replace(/(<tr[^>]*>(?:(?!<tr).)*?ein Becher Tee)/,function(m){return m.replace(/^(<tr[^>]*>)/,'$1')});
 var ta=app('v-artikel',A);
 var i=ta.n.indexOf('<tr><td><b class="de">das ');
 ta.n=ta.n.slice(0,i)+'<tr><td><b class="de">die Tasse</b></td><td>الكاس</td></tr>'+ta.n.slice(i);
 fs.writeFileSync(f,JSON.stringify(d));console.log(f,d.questions.length);
}
add('old_questions.json');add('questions.json');
