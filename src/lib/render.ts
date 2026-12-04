/**
 * Small template renderer for the interactive pages (catalog, classroom, verification).
 *
 * A page ships its markup in a <template> with:
 *   {{ path }}                      text or attribute value from the view's data
 *   onClick="{{ handler }}"         event handlers (onChange on text inputs listens to `input`)
 *   <x-for list="{{ items }}" as="item">   repeat
 *   <x-if value="{{ flag }}">       conditional
 * A view class returns that data from render(); calling setState() redraws.
 */

type Data = Record<string, unknown>;

export abstract class View<P extends Data = Data, S extends Data = Data> {
  props: P;
  state: S = {} as S;
  redraw: () => void = () => {};

  constructor(props: P) {
    this.props = props;
  }

  setState(patch: Partial<S>): void {
    this.state = { ...this.state, ...patch };
    this.redraw();
  }

  /** Runs once after the first draw. */
  mounted(): void {}

  abstract render(): Data;
}

const WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
const ANY = /\{\{\s*([^}]+?)\s*\}\}/g;
const BOOLEAN = new Set(['checked', 'disabled', 'selected', 'open', 'readonly']);

function lookup(scope: Data[], path: string): unknown {
  if (path === 'true') return true;
  if (path === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
  const [head, ...rest] = path.split('.');
  let value: unknown;
  for (let i = scope.length - 1; i >= 0; i--) {
    if (Object.prototype.hasOwnProperty.call(scope[i], head)) { value = scope[i][head]; break; }
  }
  for (const key of rest) {
    if (value == null) return undefined;
    value = (value as Data)[key];
  }
  return value;
}

function interpolate(text: string, scope: Data[]): string {
  return text.replace(ANY, (_, path: string) => {
    const v = lookup(scope, path);
    return v == null ? '' : String(v);
  });
}

function bound(attr: string | null, scope: Data[]): unknown {
  const m = attr?.match(WHOLE);
  return m ? lookup(scope, m[1]) : attr;
}

function draw(node: Node, scope: Data[], out: Node): void {
  node.childNodes.forEach((child) => {
    if (child.nodeType === Node.TEXT_NODE) {
      const text = child.nodeValue ?? '';
      out.appendChild(document.createTextNode(text.includes('{{') ? interpolate(text, scope) : text));
      return;
    }
    if (!(child instanceof Element)) return;
    const tag = child.localName;
    if (tag === 'x-for') {
      const list = (bound(child.getAttribute('list'), scope) as unknown[]) ?? [];
      const as = child.getAttribute('as') ?? 'item';
      list.forEach((item, index) => draw(child, [...scope, { [as]: item, $index: index }], out));
      return;
    }
    if (tag === 'x-if') {
      if (bound(child.getAttribute('value'), scope)) draw(child, scope, out);
      return;
    }
    const el = document.createElementNS(child.namespaceURI, tag);
    for (const attr of Array.from(child.attributes)) {
      const { name, value } = attr;
      if (!value.includes('{{')) { el.setAttribute(name, value); continue; }
      const m = value.match(WHOLE);
      if (!m) { el.setAttribute(name, interpolate(value, scope)); continue; }
      const v = lookup(scope, m[1]);
      if (name.startsWith('on') && typeof v === 'function') {
        let event = name.slice(2);
        if (event === 'change' && tag === 'input' && !/^(checkbox|radio)$/i.test(child.getAttribute('type') ?? '')) event = 'input';
        el.addEventListener(event, v as EventListener);
      } else if (BOOLEAN.has(name)) {
        if (v) el.setAttribute(name, '');
        (el as unknown as Data)[name] = !!v;
      } else if (name === 'value') {
        const s = v == null ? '' : String(v);
        el.setAttribute('value', s);
        (el as HTMLInputElement).value = s;
      } else if (v != null && v !== false) {
        el.setAttribute(name, String(v));
      }
    }
    draw(child, scope, el);
    out.appendChild(el);
  });
}

/** Renders `view` into `root` from the markup in `template`, and redraws on every setState(). */
export function mount(view: View, template: HTMLTemplateElement, root: HTMLElement): void {
  let pending = false;
  const paint = () => {
    const active = document.activeElement as HTMLInputElement | null;
    const id = active?.id;
    let selection: [number, number] | null = null;
    try {
      if (active && typeof active.selectionStart === 'number') selection = [active.selectionStart, active.selectionEnd ?? active.selectionStart];
    } catch { selection = null; }
    const fragment = document.createDocumentFragment();
    draw(template.content, [view.render()], fragment);
    root.replaceChildren(fragment);
    if (id) {
      const again = document.getElementById(id) as HTMLInputElement | null;
      again?.focus({ preventScroll: true });
      if (again && selection) { try { again.setSelectionRange(selection[0], selection[1]); } catch { /* not a text field */ } }
    }
  };
  view.redraw = () => {
    if (pending) return;
    pending = true;
    queueMicrotask(() => { pending = false; paint(); });
  };
  paint();
  view.mounted();
}
