/* dc-lite: renders the CUBO+ Academy page templates ({{holes}}, <sc-for>, <sc-if>) with a small component class.
   Each page has <template id="tpl"> with its markup and a `Component` class whose renderVals() returns the data. */
(function () {
  'use strict';

  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(update) {
      const patch = typeof update === 'function' ? update(this.state, this.props) : update;
      this.state = Object.assign({}, this.state, patch);
      if (this.__redraw) this.__redraw();
    }
    forceUpdate() { if (this.__redraw) this.__redraw(); }
  }
  window.DCLogic = DCLogic;

  const WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  const ANY = /\{\{\s*([^}]+?)\s*\}\}/g;
  const BOOL_PROPS = { checked: 1, disabled: 1, selected: 1, open: 1, readonly: 1 };

  function lookup(scope, path) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    const parts = path.split('.');
    let value;
    for (let i = scope.length - 1; i >= 0; i--) {
      const frame = scope[i];
      if (frame != null && Object.prototype.hasOwnProperty.call(Object(frame), parts[0])) { value = frame[parts[0]]; break; }
    }
    for (let k = 1; k < parts.length; k++) {
      if (value == null) return undefined;
      value = value[parts[k]];
    }
    return value;
  }

  function interpolate(text, scope) {
    return text.replace(ANY, (_, p) => {
      const v = lookup(scope, p);
      return v == null ? '' : String(v);
    });
  }

  function wholeValue(attr, scope) {
    const m = attr && attr.match(WHOLE);
    return m ? lookup(scope, m[1]) : attr;
  }

  function render(node, scope, out) {
    for (const child of node.childNodes) {
      if (child.nodeType === 3) {
        out.appendChild(document.createTextNode(child.nodeValue.indexOf('{{') < 0 ? child.nodeValue : interpolate(child.nodeValue, scope)));
        continue;
      }
      if (child.nodeType !== 1) continue;
      const tag = child.localName;
      if (tag === 'sc-for') {
        const list = wholeValue(child.getAttribute('list'), scope) || [];
        const as = child.getAttribute('as') || 'item';
        Array.prototype.forEach.call(list, (item, i) => {
          const frame = { $index: i };
          frame[as] = item;
          render(child, scope.concat([frame]), out);
        });
        continue;
      }
      if (tag === 'sc-if') {
        if (wholeValue(child.getAttribute('value'), scope)) render(child, scope, out);
        continue;
      }
      const el = document.createElementNS(child.namespaceURI, tag);
      for (const attr of child.attributes) {
        const name = attr.name, raw = attr.value;
        if (name.indexOf('hint-') === 0) continue;
        if (raw.indexOf('{{') < 0) { el.setAttribute(name, raw); continue; }
        const m = raw.match(WHOLE);
        if (m) {
          const v = lookup(scope, m[1]);
          if (name.indexOf('on') === 0 && typeof v === 'function') {
            let ev = name.slice(2);
            if (ev === 'change' && tag === 'input' && !/^(checkbox|radio)$/i.test(child.getAttribute('type') || '')) ev = 'input';
            el.addEventListener(ev, v);
          } else if (BOOL_PROPS[name]) {
            if (v) el.setAttribute(name, '');
            el[name] = !!v;
          } else if (name === 'value') {
            el.setAttribute('value', v == null ? '' : String(v));
            el.value = v == null ? '' : String(v);
          } else if (v != null && v !== false) {
            el.setAttribute(name, String(v));
          }
        } else {
          el.setAttribute(name, interpolate(raw, scope));
        }
      }
      render(child.localName === 'template' ? child.content : child, scope, el);
      out.appendChild(el);
    }
  }

  function mount(Component, templateId, rootId) {
    const tpl = document.getElementById(templateId).content;
    const root = document.getElementById(rootId);
    const comp = new Component({});
    let pending = false;
    function draw() {
      const active = document.activeElement;
      const id = active && active.id;
      let sel = null;
      try { if (active && typeof active.selectionStart === 'number') sel = [active.selectionStart, active.selectionEnd]; } catch (e) { sel = null; }
      const frag = document.createDocumentFragment();
      render(tpl, [comp.renderVals()], frag);
      root.replaceChildren(frag);
      if (id) {
        const again = document.getElementById(id);
        if (again) {
          again.focus({ preventScroll: true });
          if (sel && again.setSelectionRange) { try { again.setSelectionRange(sel[0], sel[1]); } catch (e) { /* not a text field */ } }
        }
      }
    }
    comp.__redraw = function () {
      if (pending) return;
      pending = true;
      Promise.resolve().then(() => { pending = false; draw(); });
    };
    draw();
    if (comp.componentDidMount) comp.componentDidMount();
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }

  window.DCLite = { mount: mount };
})();
