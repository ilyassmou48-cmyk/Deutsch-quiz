# Quellcode / مصدر الكويز

Rebuild:
1. `node build.js`  (writes questions.json from data-*.js, validates)
2. `python3 assemble.py`  (builds index.html from p1-head.html + p2-app-a.js + p3-app-b.js + questions.json)
3. `wrap.py` wraps the group copy (title/kicker changes are done with sed, see chk.sh / notes).

New topic modules must be added LAST in `build.js` (require + concat + `order`) so old question ids stay stable.
perfekt2-klassen.txt = classification notes for Das Perfekt Teil 2.
