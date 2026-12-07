// "Camera transition" into a program: the element you tap (a keycap in the bento, a program
// in the hero list) grows from where it sits into a large card in the program's colors while
// the page blurs behind it. Then the card opens to fill the screen and lands you on the
// program's section (same page) or its page (Open classroom, credentials).
//
// Any element with data-morph="<program id>" and an href / data-href takes part.

type Brand = { bg: string; ink: string; accent: string };
const BRAND: Record<string, Brand> = {
  cuboplus: { bg: '#0A1830', ink: '#F7EFE5', accent: '#F7931A' },
  cuboai: { bg: '#1F3FD8', ink: '#FFFFFF', accent: '#C8F560' },
  cubodc: { bg: '#0C2716', ink: '#E9F8D8', accent: '#B6F54A' },
  cuborobotics: { bg: '#FFD60A', ink: '#0D0C06', accent: '#0D0C06' },
  aula: { bg: '#F4F3EF', ink: '#0B0D12', accent: '#0B0D12' },
  verificar: { bg: '#0B0D12', ink: '#F4F3EF', accent: '#C8F560' },
};

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let busy = false;

function land(href: string) {
  const u = new URL(href, location.href);
  if (u.pathname === location.pathname && u.hash) {
    const target = document.getElementById(u.hash.slice(1));
    if (target) {
      const top = target.getBoundingClientRect().top + scrollY;
      scrollTo({ top, behavior: 'instant' as ScrollBehavior });
      history.pushState(null, '', u.hash);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      return true;
    }
  }
  return false;
}

export function openProgram(source: HTMLElement, id: string, href: string, title: string, tag: string) {
  if (busy) return;
  if (reduced) { if (!land(href)) location.href = href; return; }
  busy = true;
  const brand = BRAND[id] || BRAND.aula;
  const r = source.getBoundingClientRect();
  const radius = getComputedStyle(source).borderRadius || '20px';
  const vw = innerWidth, vh = innerHeight;
  const w = Math.min(460, vw * 0.84), h = Math.min(w * 0.82, vh * 0.7);
  const to = { left: (vw - w) / 2, top: (vh - h) / 2, width: w, height: h };

  const veil = document.createElement('div');
  veil.className = 'mo-veil';
  const card = document.createElement('div');
  card.className = 'mo-card';
  card.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${radius};--mo-ink:${brand.ink};--mo-accent:${brand.accent}`;
  const iconSrc = document.querySelector<HTMLElement>(`.bn-key[data-tile="${id}"] [data-morph-icon]`) || source.querySelector<HTMLElement>('[data-morph-icon]');
  const icon = iconSrc?.cloneNode(true) as HTMLElement | undefined;
  card.innerHTML = `<div class="mo-key"></div><div class="mo-text"><p></p><h2></h2></div>`;
  if (icon) card.querySelector('.mo-key')!.append(icon);
  card.querySelector('p')!.textContent = tag;
  card.querySelector('h2')!.textContent = title;
  document.body.append(veil, card);
  source.style.visibility = 'hidden';

  const sourceBg = getComputedStyle(source).backgroundColor;
  const grow = card.animate([
    { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: radius, background: sourceBg, transform: 'rotate(0deg)' },
    { offset: 0.65, left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px`, borderRadius: '36px', background: brand.bg, transform: 'rotate(-3deg) scale(1.03)' },
    { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px`, borderRadius: '36px', background: brand.bg, transform: 'rotate(0deg) scale(1)' },
  ], { duration: 720, easing: 'cubic-bezier(.2,.85,.25,1)', fill: 'forwards' });
  veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, fill: 'forwards' });
  card.querySelector('.mo-key')!.animate([{ transform: 'scale(.6)' }, { transform: 'scale(1)' }], { duration: 720, easing: 'cubic-bezier(.2,.9,.25,1.2)', fill: 'forwards' });
  card.querySelector('.mo-text')!.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: 460, fill: 'both' });

  grow.finished.then(() => new Promise((res) => setTimeout(res, 380))).then(() => {
    const samePage = land(href);
    source.style.visibility = '';
    const open = card.animate([
      { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px`, borderRadius: '36px', opacity: 1 },
      { left: '0px', top: '0px', width: `${vw}px`, height: `${vh}px`, borderRadius: '0px', opacity: samePage ? 0 : 1 },
    ], { duration: 520, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' });
    card.querySelector('.mo-key')!.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(1.4)' }], { duration: 300, fill: 'forwards' });
    card.querySelector('.mo-text')!.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: 'forwards' });
    if (samePage) veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, fill: 'forwards' });
    open.finished.then(() => {
      if (samePage) { card.remove(); veil.remove(); busy = false; }
      else location.href = href;
    });
  });
}

function bind() {
  document.querySelectorAll<HTMLElement>('[data-morph]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if ((e as MouseEvent).metaKey || (e as MouseEvent).ctrlKey || (e as MouseEvent).shiftKey) return;
      e.preventDefault();
      const href = el.getAttribute('href') || el.dataset.href || '#';
      openProgram(el, el.dataset.morph!, href, el.dataset.title || '', el.dataset.tag || '');
    });
  });
}
bind();
addEventListener('pageshow', () => { busy = false; });
