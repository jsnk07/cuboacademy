// Scroll feedback:
//   · h1/h2 headings come in letter by letter when they reach the screen
//   · paragraphs, list items, figures and facts rise in, staggered
//   · a thin bar at the top shows how far down the page you are
// Content that is already on screen at load stays put (no flash), except while the opening
// animation plays: then the first screen animates in as the intro fades.
// Skipped entirely when the visitor prefers reduced motion.

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const SKIP = '.hd, #cubo-intro, #app, .sr-only, [role="note"], [data-rv-skip], nav, form, button';

function splitLetters(h: HTMLElement) {
  h.setAttribute('aria-label', (h.innerText || h.textContent || '').replace(/\s+/g, ' ').trim());
  let i = 0;
  const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    if (!node.textContent || !node.textContent.trim()) continue;
    const frag = document.createDocumentFragment();
    for (const part of node.textContent.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); continue; }
      const word = document.createElement('span');
      word.className = 'rv-w';
      word.setAttribute('aria-hidden', 'true');
      for (const ch of part) {
        const c = document.createElement('span');
        c.className = 'rv-c';
        c.textContent = ch;
        c.style.setProperty('--d', `${Math.min(i++ * 22, 900)}ms`);
        word.append(c);
      }
      frag.append(word);
    }
    node.replaceWith(frag);
  }
}

function init() {
  const intro = !root.classList.contains('no-intro');
  const inView = (el: Element) => {
    const r = el.getBoundingClientRect();
    return r.top < innerHeight && r.bottom > 0;
  };
  const wanted = (el: Element) => !el.closest(SKIP) && (intro || !inView(el));

  const heads = [...document.querySelectorAll<HTMLElement>('h1, h2')].filter(wanted);
  const picked = new Set<Element>();
  for (const el of document.querySelectorAll('p, li, figure, dl > div, .hm-recap, .ev-hack-meta')) {
    if (!wanted(el) || el.closest('h1, h2')) continue;
    let up = el.parentElement, nested = false;
    while (up) { if (picked.has(up)) { nested = true; break; } up = up.parentElement; }
    if (!nested) picked.add(el);
  }

  heads.forEach((h) => { splitLetters(h); h.classList.add('rv-h'); });
  picked.forEach((el) => el.classList.add('rv-b'));
  root.classList.add('rv-on');

  let batch = 0;
  let batchTimer = 0;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      if (el.classList.contains('rv-b')) {
        el.style.transitionDelay = `${Math.min(batch++ * 70, 420)}ms`;
        clearTimeout(batchTimer);
        batchTimer = window.setTimeout(() => { batch = 0; }, 120);
      }
      el.classList.add('rv-in');
      io.unobserve(el);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  const watch = () => {
    heads.forEach((h) => io.observe(h));
    picked.forEach((b) => io.observe(b));
    // Elements in the last stretch of the page may never cross the trigger line: reveal them at the bottom.
    const atBottom = () => {
      if (scrollY + innerHeight < document.documentElement.scrollHeight - 4) return;
      document.querySelectorAll('.rv-h:not(.rv-in), .rv-b:not(.rv-in)').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) { el.classList.add('rv-in'); io.unobserve(el); }
      });
    };
    addEventListener('scroll', atBottom, { passive: true });
    atBottom();
  };
  if (intro) {
    // Start once the opening animation has finished.
    new MutationObserver((_, mo) => {
      if (root.classList.contains('no-intro') || document.querySelector('#cubo-intro.ci-out')) { mo.disconnect(); watch(); }
    }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });
    new MutationObserver((_, mo) => {
      if (root.classList.contains('no-intro')) { mo.disconnect(); watch(); }
    }).observe(root, { attributes: true, attributeFilter: ['class'] });
  } else {
    watch();
  }
}

function progress() {
  const bar = document.createElement('div');
  bar.className = 'rv-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
}

if (!reduced) {
  init();
  progress();
}
