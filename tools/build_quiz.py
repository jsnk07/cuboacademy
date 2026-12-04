"""Add the multiple-choice questions from questions.py to assets/aula.json.

Each lesson gets `check` {q, o, a, e}; each module quiz item becomes {q, o, a, e}, keeping the guide's
question and using the guide's answer as the explanation. Options are shuffled deterministically.
Run from the repository root after build_aula.py: python3 tools/build_quiz.py assets/aula.json
"""
import hashlib, json, random, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from questions import Q  # noqa: E402


def shuffled(options, seed):
    order = list(range(len(options)))
    random.Random(int(hashlib.sha256(seed.encode()).hexdigest(), 16)).shuffle(order)
    return [options[i] for i in order], order.index(0)


path = sys.argv[1]
data = json.load(open(path, encoding='utf-8'))
for school, mods in Q.items():
    for lang in ('es', 'en'):
        for m in data[school][lang]:
            spec = mods[m['id']]
            if len(spec['lessons']) != len(m['lessons']):
                raise SystemExit(f"{school} {m['id']}: {len(spec['lessons'])} questions for {len(m['lessons'])} lessons")
            for i, (lesson, qs) in enumerate(zip(m['lessons'], spec['lessons'])):
                q, opts, e = qs[lang]
                o, a = shuffled(opts, f'{school}|{m["id"]}|L{i}')
                lesson['check'] = {'q': q, 'o': o, 'a': a, 'e': e}
            if len(spec['module']) != len(m['quiz']):
                raise SystemExit(f"{school} {m['id']}: module options do not match the guide's quiz")
            for i, (item, opts) in enumerate(zip(m['quiz'], spec['module'])):
                o, a = shuffled(opts[lang], f'{school}|{m["id"]}|Q{i}')
                explanation = item['a'] if isinstance(item.get('a'), str) else item['e']
                m['quiz'][i] = {'q': item['q'], 'o': o, 'a': a, 'e': explanation}
json.dump(data, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
n = sum(len(m['lessons']) + len(m['quiz']) for s in data.values() for m in s['es'])
print('questions per language:', n)
