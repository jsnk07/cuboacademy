"""Build the static site from the design sources in design/*.dc.html.

Static artboards become plain HTML. Interactive ones keep their template and Component class
and run on assets/dc-lite.js. Run from the repository root: python3 tools/build_site.py
"""
import re
from pathlib import Path
import sys
sys.path.insert(0, str(Path(__file__).resolve().parent))

ROOT = Path(__file__).resolve().parent.parent
DESIGN = ROOT / 'design'

PAGES = {
    'Main.dc.html': 'index.html',
    'Catalogo.dc.html': 'cursos.html',
    'Curso.dc.html': 'curso.html',
    'Leccion.dc.html': 'aula.html',
    'Perfil.dc.html': 'panel.html',
    'Verificar.dc.html': 'verificar.html',
    'Certificado.dc.html': 'certificado.html',
}

# Design-canvas asset ids -> files in assets/
ASSETS = {
    'e279331d60361f89b0907f50959d5a2d': 'aula.json',
    '36587c7c733672ae954b9d2cea0feef0': 'cuboplus-blanco.png',
    '463b660073325a23866088cccd44a7b6': 'ania.png',
    '4b139583123329ff88916c70db00d1e0': 'qr-cai.svg',
    '5bbd9f159ddf6a49e14056d0f834003a': 'cuboplus-academy-blanco.png',
    '85220652521ad25302f03a359ab6ace1': 'qr-cp.svg',
    'a052e83033b936a1018e5760cb8fc867': 'onbtc.png',
    'a30d5ac865cef07f8e2f50ba21f13bb6': 'cuboplus-cubo-blanco.png',
    'd48d8b9ef7ea1b2e59961e066cee0815': 'cuboplus-azul.png',
    'd4c9c02897a9c23f9bf2a9586fc3717d': 'cuboplus-academy.png',
}


def rewrite(text):
    text = re.sub(r'/_blob/([0-9a-f]+)', lambda m: 'assets/' + ASSETS[m.group(1)], text)
    for src, dst in PAGES.items():
        text = text.replace(src + '#en', dst.replace('.html', '-en.html'))
    for src, dst in PAGES.items():
        text = text.replace(src, dst)
    return text


def between(text, start, end):
    i = text.index(start) + len(start)
    return text[i:text.index(end, i)]


def build(src, dst):
    t = (DESIGN / src).read_text(encoding='utf-8')
    lang = re.search(r'<html lang="([^"]+)"', t).group(1)
    title = re.search(r'<title>(.*?)</title>', t, re.S).group(1).strip()
    helmet = between(t, '<helmet>', '</helmet>').strip()
    body = between(t, '</helmet>', '</x-dc>').strip()
    script_tag = re.search(r'<script type="text/x-dc" data-dc-script[^>]*>(.*?)</script>', t, re.S)
    code = script_tag.group(1).strip() if script_tag else ''
    helmet, body, code = rewrite(helmet), rewrite(body), rewrite(code)
    dynamic = '{{' in body or '<sc-' in body
    head = (f'<!doctype html>\n<html lang="{lang}">\n<head>\n<meta charset="utf-8">\n'
            f'<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>{title}</title>\n'
            f'<link rel="icon" href="assets/cuboplus-cubo-blanco.png">\n{helmet}\n</head>\n<body>\n')
    if dynamic:
        page = (head + f'<template id="tpl">\n{body}\n</template>\n<div id="app"></div>\n'
                '<script src="assets/dc-lite.js"></script>\n'
                f'<script>\n{code}\nDCLite.mount(Component, "tpl", "app");\n</script>\n</body>\n</html>\n')
    else:
        page = head + body + '\n</body>\n</html>\n'
    if dst != 'aula.html':
        es_page, en_page = bilingual(page, dst)
        (ROOT / dst).write_text(es_page, encoding='utf-8')
        (ROOT / dst.replace('.html', '-en.html')).write_text(en_page, encoding='utf-8')
    else:
        (ROOT / dst).write_text(page, encoding='utf-8')
    return dynamic


HOME_TOGGLE = ('<button type="button" aria-pressed="true" style="background: #F4F3EF; color: #0B0D12; border: 0; padding: 0 12px; min-height: 36px; font: inherit; cursor: pointer">ES</button>\n'
               '<button type="button" aria-pressed="false" style="background: transparent; color: #A9ADB8; border: 0; padding: 0 12px; min-height: 36px; font: inherit; cursor: pointer">EN</button>')
ON = 'display: flex; align-items: center; background: #F4F3EF; color: #0B0D12; padding: 0 12px; min-height: 36px'
OFF = 'display: flex; align-items: center; background: transparent; color: #A9ADB8; padding: 0 12px; min-height: 36px'
LOCAL = ['index.html', 'cursos.html', 'curso.html', 'panel.html', 'verificar.html', 'certificado.html']


def links(dst, lang):
    en = dst.replace('.html', '-en.html')
    remember = "try{localStorage.setItem('cuboLang','%s')}catch(e){}"
    a = f'<a href="{dst}" hreflang="es" lang="es" onclick="{remember % "es"}"' + (' aria-current="page"' if lang == 'es' else '') + f' style="{ON if lang == "es" else OFF}">ES</a>'
    b = f'<a href="{en}" hreflang="en" lang="en" onclick="{remember % "en"}"' + (' aria-current="page"' if lang == 'en' else '') + f' style="{ON if lang == "en" else OFF}">EN</a>'
    return a + '\n' + b


def switch(dst, lang):
    """Language switch for pages whose header has none in the design."""
    return ('<div role="group" aria-label="' + ('Language' if lang == 'en' else 'Idioma') + '" style="display: flex; border: 1px solid #3A3F4B; border-radius: 999px; overflow: hidden; '
            'font-family: ui-monospace, Menlo, monospace; font-size: 12px">' + links(dst, lang) + '</div>\n')


def follow_language(dst):
    """Keep the visitor in the language they chose last (stored by the switches and the classroom)."""
    es, en = dst, dst.replace('.html', '-en.html')
    return ("<script>try{var l=localStorage.getItem('cuboLang'),e=/-en\\.html$/.test(location.pathname);"
            f"if(l==='en'&&!e)location.replace('{en}'+location.hash);else if(l==='es'&&e)location.replace('{es}'+location.hash)}}catch(x){{}}</script>\n")


def bilingual(page, dst):
    from i18n import EN, TITLES
    page = page.replace('</title>\n', '</title>\n' + follow_language(dst), 1)

    def with_switch(p, lang):
        if HOME_TOGGLE in p:
            return p.replace(HOME_TOGGLE, links(dst, lang))
        m = re.search(r'<header[^>]*>.*?</nav>\n', p, re.S)
        return p[:m.end()] + switch(dst, lang) + p[m.end():] if m else p

    def text(m):
        raw = m.group(1)
        core = raw.strip()
        return '>' + raw.replace(core, EN[core]) + '<' if core in EN else m.group(0)

    es_page = with_switch(page, 'es')
    en = with_switch(page, 'en')
    head, sep, rest = en.partition('<body>')
    code_at = rest.rfind('<script>\n')
    markup, code = (rest[:code_at], rest[code_at:]) if code_at >= 0 and 'DCLite.mount' in rest[code_at:] else (rest, '')
    markup = re.sub(r'>([^<>]+)<', text, markup)
    markup = re.sub(r'\b(alt|aria-label|placeholder)="([^"]+)"', lambda m: f'{m.group(1)}="{EN.get(m.group(2), m.group(2))}"', markup)
    for es_text in sorted(EN, key=len, reverse=True):
        code = code.replace("'" + es_text + "'", "'" + EN[es_text].replace("'", "\\'") + "'")
    en = head + sep + markup + code
    for name in LOCAL:
        en = re.sub(r'href="' + re.escape(name) + r'(#[^"]*)?"', lambda m: 'href="' + name.replace('.html', '-en.html') + (m.group(1) or '') + '"', en)
    en = en.replace('<html lang="es">', '<html lang="en">', 1)
    en = re.sub(r'<title>.*?</title>', f'<title>{TITLES.get(dst, "CUBO+ Academy")}</title>', en, count=1, flags=re.S)
    return es_page, en


if __name__ == '__main__':
    for src, dst in PAGES.items():
        kind = 'interactive' if build(src, dst) else 'static'
        print(f'{src:22} -> {dst:16} {kind}')
