"""Build aula.json (lessons, self-checks, DIYs) from the CUBO+ and CUBO_ai student guides."""
import json, re, sys
from bs4 import BeautifulSoup, NavigableString, Tag

SRC = sys.argv[1]   # folder with cubo-2027 and cubo_ai-2027
OUT = sys.argv[2]
REPOS = {'cubo': 'cubo-2027', 'ai': 'cubo_ai-2027'}
TOKEN = re.compile(r'\{\{[^}]*\}\}')


def clean(s):
    s = TOKEN.sub('', s)
    return re.sub(r'\s+', ' ', s)


def runs(el):
    out = []
    def add(t, s):
        t = clean(t)
        if not t:
            return
        if out and out[-1]['s'] == s:
            out[-1]['t'] += t
        else:
            out.append({'t': t, 's': s})
    def walk(n, style):
        if isinstance(n, NavigableString):
            add(str(n), style)
            return
        if not isinstance(n, Tag) or n.name in ('svg', 'canvas', 'script', 'style', 'figure'):
            return
        st = style
        if n.name in ('b', 'strong'):
            st = 'b'
        elif n.name in ('i', 'em'):
            st = 'i' if style == 'p' else style
        elif n.name == 'code':
            st = 'c'
        for ch in n.children:
            walk(ch, st)
    walk(el, 'p')
    if out:
        out[0]['t'] = out[0]['t'].lstrip()
        out[-1]['t'] = out[-1]['t'].rstrip()
    return [r for r in out if r['t']]


def text(el):
    return clean(el.get_text(' ')).strip()


def block(el):
    if not isinstance(el, Tag):
        return None
    cls = el.get('class') or []
    if el.name == 'p':
        r = runs(el)
        return {'type': 'note' if 'note' in cls else 'p', 'runs': r} if r else None
    if el.name in ('ul', 'ol'):
        return {'type': el.name, 'items': [runs(li) for li in el.find_all('li', recursive=False)]}
    if el.name == 'pre':
        return {'type': 'pre', 'text': el.get_text().strip('\n')}
    if el.name == 'div' and 'keys' in cls:
        ul = el.find('ul')
        return {'type': 'keys', 'items': [runs(li) for li in ul.find_all('li', recursive=False)] if ul else []}
    if el.name == 'div' and 'think' in cls:
        b = el.find('b')
        if b:
            b.extract()
        return {'type': 'think', 'runs': runs(el)}
    if el.name == 'div' and 'tbl' in cls:
        t = el.find('table')
        rows = [[text(c) for c in tr.find_all(['th', 'td'])] for tr in t.find_all('tr')] if t else []
        return {'type': 'table', 'rows': rows}
    if el.name == 'table':
        return {'type': 'table', 'rows': [[text(c) for c in tr.find_all(['th', 'td'])] for tr in el.find_all('tr')]}
    if el.name in ('h4', 'h5'):
        return {'type': 'h', 'runs': runs(el)}
    return None


def module(path):
    s = BeautifulSoup(open(path, encoding='utf-8').read(), 'lxml')
    part = s.find('section', class_='part')
    num = text(part.find(class_='num'))
    mid = num.split()[-1]
    m = {'id': mid, 'title': text(part.find('h2')), 'desc': text(part.find('p')),
         'objectives': [], 'meta': [], 'lessons': [], 'quiz': [], 'diy': None, 'readings': []}
    obj = s.find(class_='objectives')
    if obj:
        m['objectives'] = [text(li) for li in obj.find('ul').find_all('li', recursive=False)]
        mr = obj.find(class_='meta-row')
        if mr:
            m['meta'] = [text(x) for x in mr.find_all('span')]
    def inside(el):
        for a in el.parents:
            c = a.get('class') or []
            if a.name in ('li', 'details', 'pre', 'ul', 'ol', 'table') or any(k in c for k in ('keys', 'think', 'diy', 'objectives', 'topicmap', 'part', 'tbl', 'readings')):
                return True
        return False
    cur = None
    for el in s.find_all(True):
        c = el.get('class') or []
        if el.name == 'div' and 'diy' in c:
            cur = None
            continue
        if el.name == 'h3' and 'sec-h' in c:
            n = el.find('span', class_='n')
            label = text(n) if n else ''
            title = clean(''.join(str(x) if isinstance(x, NavigableString) else (x.get_text() if x is not n else '') for x in el.children)).strip()
            if 'Panorama' in label or 'Overview' in label:
                cur = None
            elif 'Autoeval' in label or 'Self-' in label or 'assessment' in label.lower():
                cur = 'quiz'
            else:
                cur = {'id': label, 'title': title, 'blocks': []}
                m['lessons'].append(cur)
            continue
        if cur is None or inside(el):
            continue
        if cur == 'quiz':
            if el.name == 'details' and 'qa' in c:
                m['quiz'].append({'q': text(el.find('summary')), 'a': text(el.find('p'))})
            continue
        if el.name == 'h4':
            continue
        b = block(el)
        if b:
            cur['blocks'].append(b)
    d = s.find('div', class_='diy')
    if d:
        hd = d.find(class_='diy-h')
        routes = []
        for r in d.find_all('div', class_='route'):
            steps = []
            ol = r.find('ol')
            for li in (ol.find_all('li', recursive=False) if ol else []):
                pre = li.find('pre')
                code = pre.get_text().strip('\n') if pre else ''
                if pre:
                    pre.extract()
                steps.append({'runs': runs(li), 'code': code})
            routes.append({'name': text(r.find('h5')), 'who': text(r.find(class_='who')) if r.find(class_='who') else '', 'steps': steps})
        ft = d.find(class_='diy-f')
        deliver, check = '', []
        if ft:
            for col in ft.find_all('div', recursive=False):
                lbl = text(col.find(class_='lbl')) if col.find(class_='lbl') else ''
                if col.find('ul'):
                    check = [text(li) for li in col.find('ul').find_all('li')]
                elif col.find('p'):
                    deliver = text(col.find('p'))
        m['diy'] = {'tag': text(hd.find(class_='tag-diy')), 'title': text(hd.find('h4')), 'desc': text(hd.find('p')),
                    'meta': [text(x) for x in hd.find_all('span')], 'routes': routes, 'deliverable': deliver, 'checklist': check}
    rd = s.find('ul', class_='readings')
    if rd:
        for li in rd.find_all('li', recursive=False):
            a = li.find('a')
            k = li.find(class_='kind')
            kind = text(k) if k else ''
            if k:
                k.extract()
            m['readings'].append({'text': text(li).rstrip('. '), 'href': a['href'] if a else '', 'kind': kind})
    return m


data = {}
for key, repo in REPOS.items():
    data[key] = {}
    for lang in ('es', 'en'):
        data[key][lang] = [module(f'{SRC}/{repo}/guide_{lang}/g{i}.html') for i in range(1, 6)]
json.dump(data, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
for key in data:
    for lang in data[key]:
        print(key, lang, [(m['id'], len(m['lessons']), len(m['quiz']), bool(m['diy'])) for m in data[key][lang]])
