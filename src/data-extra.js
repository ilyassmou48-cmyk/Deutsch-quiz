// Extra words added to existing topics WITHOUT touching their generated questions (keeps all old question ids stable)
var L = require('./vokab-lib.js'), mc = L.mc, tf = L.tf;
module.exports = {
  'v-orte': {
    rows: [['der Schnellkochtopf', 'الكوكوط']],
    q: [
      mc('شنو معنى {{der Schnellkochtopf}}؟', 'الكوكوط', ['المقلاة', 'الصحن', 'الطاجين'], '{{der Schnellkochtopf}} = الكوكوط.'),
      mc('كيفاش كنقولو «الكوكوط» بالألمانية؟', 'der Schnellkochtopf', ['die Pfanne', 'der Teller', 'der Löffel'], '«الكوكوط» = {{der Schnellkochtopf}}'),
      mc('شنو هو الـ Artikel ديال {{Schnellkochtopf}}؟', 'der', ['die', 'das'], '{{der Schnellkochtopf}} (مذكر، حيت {{der Topf}}).'),
      tf('{{der Schnellkochtopf}} = الكوكوط.', true, '{{der Schnellkochtopf}} = الكوكوط.')
    ]
  }
};
