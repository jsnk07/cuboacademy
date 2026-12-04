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
    if src == 'Main.dc.html':
        page = home_pages(page)
    (ROOT / dst).write_text(page, encoding='utf-8')
    return dynamic


TOGGLE = ('<button type="button" aria-pressed="true" style="background: #F4F3EF; color: #0B0D12; border: 0; padding: 0 12px; min-height: 36px; font: inherit; cursor: pointer">ES</button>\n'
          '<button type="button" aria-pressed="false" style="background: transparent; color: #A9ADB8; border: 0; padding: 0 12px; min-height: 36px; font: inherit; cursor: pointer">EN</button>')
ON = 'display: flex; align-items: center; background: #F4F3EF; color: #0B0D12; padding: 0 12px; min-height: 36px'
OFF = 'display: flex; align-items: center; background: transparent; color: #A9ADB8; padding: 0 12px; min-height: 36px'


def toggle(lang):
    remember = "try{localStorage.setItem('cuboLang','%s')}catch(e){}"
    es = f'<a href="index.html" hreflang="es" lang="es" onclick="{remember % "es"}"' + (' aria-current="page"' if lang == 'es' else '') + f' style="{ON if lang == "es" else OFF}">ES</a>'
    en = f'<a href="index-en.html" hreflang="en" lang="en" onclick="{remember % "en"}"' + (' aria-current="page"' if lang == 'en' else '') + f' style="{ON if lang == "en" else OFF}">EN</a>'
    return es + '\n' + en


def home_pages(page):
    """Wire the ES/EN switch on the home page and write the English copy to index-en.html."""
    from i18n_home import EN, TITLE
    if TOGGLE not in page:
        raise SystemExit('home page language switch not found')
    es_page = page.replace(TOGGLE, toggle('es'))

    def text(m):
        raw = m.group(1)
        core = raw.strip()
        if core in EN:
            return '>' + raw.replace(core, EN[core]) + '<'
        return m.group(0)

    def attr(m):
        return f'{m.group(1)}="{EN.get(m.group(2), m.group(2))}"'

    en = page.replace(TOGGLE, toggle('en'))
    en = re.sub(r'>([^<>]+)<', text, en)
    en = re.sub(r'\b(alt|aria-label|placeholder)="([^"]+)"', attr, en)
    en = en.replace('<html lang="es">', '<html lang="en">', 1)
    en = re.sub(r'<title>.*?</title>', f'<title>{TITLE}</title>', en, count=1, flags=re.S)
    (ROOT / 'index-en.html').write_text(en, encoding='utf-8')
    return es_page


if __name__ == '__main__':
    for src, dst in PAGES.items():
        kind = 'interactive' if build(src, dst) else 'static'
        print(f'{src:22} -> {dst:16} {kind}')
