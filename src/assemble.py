# Rebuilds index.html from parts. Run:  node build.js  (writes questions.json)  then  python3 assemble.py
q = open('questions.json', encoding='utf8').read().replace('<', '\\u003c')
a = open('p2-app-a.js', encoding='utf8').read()
i = a.find('<script>\n(function () {')
s = a[:i] + '<script type="application/json" id="qdata">' + q + '</script>\n' + a[i:]
out = open('p1-head.html', encoding='utf8').read() + s + open('p3-app-b.js', encoding='utf8').read()
open('index.html', 'w', encoding='utf8').write(out)
open('test.html', 'w', encoding='utf8').write('<meta charset="utf-8">' + out)   # local test copy (adds charset)
print('index.html', len(out), 'bytes')
