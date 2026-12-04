/**
 * Builds the lesson data for the open classroom from the student guides of
 * jsnk07/cubo-2027 and jsnk07/cubo_ai-2027 (guide_es/ and guide_en/, modules g1–g5).
 *
 *   node scripts/build-aula.ts <folder with both repos> [output]
 *   node scripts/build-quiz.ts      # then add the multiple-choice questions
 *
 * Output (default public/data/aula.json): { cubo|ai: { es|en: Module[] } }
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse, HTMLElement, TextNode, type Node } from 'node-html-parser';

type Style = 'p' | 'b' | 'i' | 'c';
interface Run { t: string; s: Style }
type Block =
  | { type: 'p' | 'note' | 'think' | 'h'; runs: Run[] }
  | { type: 'ul' | 'ol' | 'keys'; items: Run[][] }
  | { type: 'pre'; text: string }
  | { type: 'table'; rows: string[][] };
interface Lesson { id: string; title: string; blocks: Block[] }

const REPOS = { cubo: 'cubo-2027', ai: 'cubo_ai-2027' } as const;
const SKIP = new Set(['svg', 'canvas', 'script', 'style', 'figure']);
const decode = (s: string) => s
  .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16))).replace(/&amp;/g, '&');
const clean = (s: string) => decode(s).replace(/\{\{[^}]*\}\}/g, '').replace(/\s+/g, ' ');
const isEl = (n: Node | null | undefined): n is HTMLElement => n instanceof HTMLElement;
const tag = (el: HTMLElement) => (el.rawTagName ?? '').toLowerCase();
const has = (el: HTMLElement, cls: string) => el.classList?.contains(cls) ?? false;
const text = (el: HTMLElement | null | undefined) => (el ? clean(rawText(el)).trim() : '');

function rawText(n: Node): string {
  if (n instanceof TextNode) return ' ' + n.rawText + ' ';
  if (isEl(n) && SKIP.has(tag(n))) return '';
  return n.childNodes.map(rawText).join('');
}

function runs(el: HTMLElement): Run[] {
  const out: Run[] = [];
  const add = (t: string, s: Style) => {
    t = clean(t);
    if (!t) return;
    if (out.length && out[out.length - 1].s === s) out[out.length - 1].t += t;
    else out.push({ t, s });
  };
  const walk = (n: Node, style: Style) => {
    if (n instanceof TextNode) return add(n.rawText, style);
    if (!isEl(n) || SKIP.has(tag(n))) return;
    let s = style;
    const name = tag(n);
    if (name === 'b' || name === 'strong') s = 'b';
    else if (name === 'i' || name === 'em') s = style === 'p' ? 'i' : style;
    else if (name === 'code') s = 'c';
    n.childNodes.forEach((c) => walk(c, s));
  };
  walk(el, 'p');
  if (out.length) {
    out[0].t = out[0].t.trimStart();
    out[out.length - 1].t = out[out.length - 1].t.trimEnd();
  }
  return out.filter((r) => r.t);
}

const items = (list: HTMLElement | null) => (list ? list.childNodes.filter(isEl).filter((c) => tag(c) === 'li').map(runs) : []);
const rows = (table: HTMLElement | null) => (table ? table.querySelectorAll('tr').map((tr) => tr.childNodes.filter(isEl).filter((c) => ['th', 'td'].includes(tag(c))).map(text)) : []);

function block(el: HTMLElement): Block | null {
  const name = tag(el);
  if (name === 'p') { const r = runs(el); return r.length ? { type: has(el, 'note') ? 'note' : 'p', runs: r } : null; }
  if (name === 'ul' || name === 'ol') return { type: name, items: items(el) };
  if (name === 'pre') return { type: 'pre', text: decode(el.rawText).replace(/^\n+|\n+$/g, '') };
  if (name === 'div' && has(el, 'keys')) return { type: 'keys', items: items(el.querySelector('ul')) };
  if (name === 'div' && has(el, 'think')) { el.querySelector('b')?.remove(); return { type: 'think', runs: runs(el) }; }
  if (name === 'div' && has(el, 'tbl')) return { type: 'table', rows: rows(el.querySelector('table')) };
  if (name === 'table') return { type: 'table', rows: rows(el) };
  if (name === 'h5') return { type: 'h', runs: runs(el) };
  return null;
}

const INSIDE = ['keys', 'think', 'diy', 'objectives', 'topicmap', 'part', 'tbl', 'readings'];
function nested(el: HTMLElement): boolean {
  for (let a = el.parentNode; a && isEl(a); a = a.parentNode) {
    if (['li', 'details', 'pre', 'ul', 'ol', 'table'].includes(tag(a)) || INSIDE.some((c) => has(a, c))) return true;
  }
  return false;
}

function module(path: string) {
  const doc = parse(readFileSync(path, 'utf8'), { blockTextElements: { script: true, noscript: true, style: true } });
  const part = doc.querySelector('section.part')!;
  const num = text(part.querySelector('.num'));
  const m = {
    id: num.split(' ').pop()!, title: text(part.querySelector('h2')), desc: text(part.querySelector('p')),
    objectives: [] as string[], meta: [] as string[], lessons: [] as Lesson[],
    quiz: [] as { q: string; a: string }[], diy: null as unknown, readings: [] as { text: string; href: string; kind: string }[],
  };
  const obj = doc.querySelector('.objectives');
  if (obj) {
    m.objectives = obj.querySelector('ul')!.childNodes.filter(isEl).map(text);
    m.meta = obj.querySelectorAll('.meta-row span').map(text);
  }
  let cur: Lesson | 'quiz' | null = null;
  for (const el of doc.querySelectorAll('*')) {
    if (tag(el) === 'div' && has(el, 'diy')) { cur = null; continue; }
    if (tag(el) === 'h3' && has(el, 'sec-h')) {
      const n = el.querySelector('span.n');
      const label = text(n);
      const title = clean(el.childNodes.filter((c) => c !== n).map(rawText).join('')).trim();
      if (label.includes('Panorama') || label.includes('Overview')) cur = null;
      else if (label.includes('Autoeval') || label.includes('Self-') || label.toLowerCase().includes('assessment')) cur = 'quiz';
      else { cur = { id: label, title, blocks: [] }; m.lessons.push(cur); }
      continue;
    }
    if (!cur || nested(el)) continue;
    if (cur === 'quiz') {
      if (tag(el) === 'details' && has(el, 'qa')) m.quiz.push({ q: text(el.querySelector('summary')), a: text(el.querySelector('p')) });
      continue;
    }
    if (tag(el) === 'h4') continue;
    const b = block(el);
    if (b) cur.blocks.push(b);
  }
  const d = doc.querySelector('div.diy');
  if (d) {
    const head = d.querySelector('.diy-h')!;
    const routes = d.querySelectorAll('div.route').map((r) => ({
      name: text(r.querySelector('h5')), who: text(r.querySelector('.who')),
      steps: (r.querySelector('ol')?.childNodes.filter(isEl).filter((c) => tag(c) === 'li') ?? []).map((li) => {
        const pre = li.querySelector('pre');
        const code = pre ? decode(pre.rawText).replace(/^\n+|\n+$/g, '') : '';
        pre?.remove();
        return { runs: runs(li), code };
      }),
    }));
    let deliverable = '';
    let checklist: string[] = [];
    for (const col of d.querySelector('.diy-f')?.childNodes.filter(isEl) ?? []) {
      if (col.querySelector('ul')) checklist = col.querySelectorAll('li').map(text);
      else if (col.querySelector('p')) deliverable = text(col.querySelector('p'));
    }
    m.diy = { tag: text(head.querySelector('.tag-diy')), title: text(head.querySelector('h4')), desc: text(head.querySelector('p')), meta: head.querySelectorAll('span').map(text), routes, deliverable, checklist };
  }
  for (const li of doc.querySelector('ul.readings')?.childNodes.filter(isEl) ?? []) {
    const a = li.querySelector('a');
    const k = li.querySelector('.kind');
    const kind = text(k);
    k?.remove();
    m.readings.push({ text: text(li).replace(/[. ]+$/, ''), href: a?.getAttribute('href') ?? '', kind });
  }
  return m;
}

const [src, out = new URL('../public/data/aula.json', import.meta.url).pathname] = process.argv.slice(2);
if (!src) { console.error('usage: node scripts/build-aula.ts <folder with cubo-2027 and cubo_ai-2027> [output]'); process.exit(1); }
const data: Record<string, Record<string, ReturnType<typeof module>[]>> = {};
for (const [key, repo] of Object.entries(REPOS)) {
  data[key] = {};
  for (const lang of ['es', 'en']) data[key][lang] = [1, 2, 3, 4, 5].map((i) => module(join(src, repo, `guide_${lang}`, `g${i}.html`)));
}
writeFileSync(out, JSON.stringify(data));
for (const key of Object.keys(data)) console.log(key, data[key].es.map((m) => `${m.id}:${m.lessons.length}`).join(' '));
