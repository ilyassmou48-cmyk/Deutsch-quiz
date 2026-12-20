cd /tmp/claude-0/-home-claude/3045ae98-8b3b-5b3e-b965-369621817e25/scratchpad/quiz
node build.js|tail -1 && python3 ../handoff/quiz/assemble.py >/dev/null && python3 - <<'P'
import json,collections
a=json.load(open('/tmp/q_old.json'))['questions'];b=json.load(open('questions.json'))['questions']
ib={q['id'] for q in b}
lost=[q for q in a if q['id'] not in ib]
print(len(a),len(b),len(lost),dict(collections.Counter(q['tp'] for q in lost)))
P
