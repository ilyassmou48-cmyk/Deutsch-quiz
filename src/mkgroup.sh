#!/bin/bash
# build group copy + version.json + update banner. usage: bash mkgroup.sh
cd /tmp/claude-0/-home-claude/3045ae98-8b3b-5b3e-b965-369621817e25/scratchpad
sed -e 's#<title>[^<]*</title>#<title>Deutsch A1 Quiz Val</title>#' -e 's#<span class="kicker">Deutsch A1[^<]*</span>#<span class="kicker">Deutsch A1 · Val</span>#' quiz/index.html > group/index.html
VER=$(sha1sum group/index.html | cut -c1-12)
python3 - "$VER" <<'P'
import sys
v=sys.argv[1]
s=open('group/index.html',encoding='utf8').read()
js=open('updater.js',encoding='utf8').read().replace('__VER__',v)
open('group/index.html','w',encoding='utf8').write(s+'\n<script>'+js+'</script>\n')
open('/home/claude/deutsch-quiz/version.json','w').write('{"v":"%s"}\n'%v)
P
python3 wrap.py group/index.html /home/claude/deutsch-quiz/index.html
echo "version $VER"
