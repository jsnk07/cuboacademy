// Logic for the "academy, connected" bento section (src/components/Bento.astro):
// dot-matrix LED text, the dithered pixel wave, the cables between the hub and the keycaps,
// the hub's live line and the program cycle.

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SVGNS = 'http://www.w3.org/2000/svg';

/* ── Dot-matrix LED text ─────────────────────────────────────────────── */

const ICONS: Record<string, string[]> = {
  check: [
    '...........',
    '..........#',
    '.........##',
    '........##.',
    '.......##..',
    '#.....##...',
    '##...##....',
    '.##.##.....',
    '..###......',
    '...#.......',
    '...........',
  ],
};

// 5×7 pixel font: reliable LED lettering on every device.
const FONT: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  D: ['11100', '10010', '10001', '10001', '10001', '10010', '11100'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '10001', '11001', '10101', '10011', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

function bitmapFor(text: string, icon?: string): boolean[][] {
  if (icon && ICONS[icon]) return ICONS[icon].map((r) => [...r].map((c) => c === '#'));
  const chars = [...text.toUpperCase()].map((ch) => FONT[ch] || FONT[' ']);
  const rows: boolean[][] = [];
  for (let y = -1; y <= 7; y++) {
    const row: boolean[] = [false];
    chars.forEach((g, i) => {
      for (let x = 0; x < 5; x++) row.push(y >= 0 && y < 7 && g[y][x] === '1');
      if (i < chars.length - 1) row.push(false);
    });
    row.push(false);
    rows.push(row);
  }
  return rows;
}

function drawDots(canvas: HTMLCanvasElement, text: string, color: string, icon?: string) {
  const grid = bitmapFor(text, icon);
  const rows = grid.length, cols = grid[0]?.length || 1;
  const h = canvas.clientHeight || parseFloat(getComputedStyle(canvas).height) || 40;
  const cell = h / rows;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.style.width = `${cols * cell}px`;
  canvas.width = Math.round(cols * cell * dpr);
  canvas.height = Math.round(h * dpr);
  const g = canvas.getContext('2d')!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, cols * cell, h);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      g.globalAlpha = grid[y][x] ? 1 : 0.09;
      g.fillStyle = grid[y][x] ? color : '#FFFFFF';
      g.beginPath();
      g.arc(x * cell + cell / 2, y * cell + cell / 2, cell * 0.36, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.globalAlpha = 1;
}

/* ── Dithered pixel wave ─────────────────────────────────────────────── */

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const WAVE = ['#F7931A', '#FF4F8B', '#8E5BFF', '#3D86FF', '#28B24C', '#C8F560', '#FFD60A'].map((h) =>
  [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
);
const waveColor = (u: number) => {
  const t = ((u % 1) + 1) % 1 * (WAVE.length - 1);
  const i = Math.floor(t), f = t - i;
  const a = WAVE[i], b = WAVE[Math.min(i + 1, WAVE.length - 1)];
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(',')})`;
};

function playWave(canvas: HTMLCanvasElement, onMid?: () => void, rgbTarget?: HTMLElement) {
  if (reduced) { onMid?.(); return; }
  const r = canvas.getBoundingClientRect();
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(r.width * dpr);
  canvas.height = Math.round(r.height * dpr);
  const g = canvas.getContext('2d')!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cell = r.width < 260 ? 4 : 6;
  const cols = Math.ceil(r.width / cell), rows = Math.ceil(r.height / cell);
  const start = performance.now(), dur = 1050;
  let mid = false;
  if (rgbTarget) {
    rgbTarget.classList.remove('bn-rgb');
    void rgbTarget.offsetWidth;
    rgbTarget.classList.add('bn-rgb');
  }
  const frame = (t: number) => {
    const k = Math.min(1, (t - start) / dur);
    const p = -0.3 + k * 1.6;
    g.clearRect(0, 0, r.width, r.height);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const u = (1 - y / rows) * 0.82 + (x / cols) * 0.18;
        const d = (u - p) / 0.17;
        const I = Math.exp(-d * d) * (d < 0 ? 1 : 0.8);
        if (I * 16 <= BAYER[(y % 4) * 4 + (x % 4)] + 0.5) continue;
        g.fillStyle = waveColor(x / cols * 0.9 + y / rows * 0.35 + k * 0.4);
        g.globalAlpha = 0.55 + I * 0.45;
        g.fillRect(x * cell, y * cell, cell - 1, cell - 1);
      }
    }
    g.globalAlpha = 1;
    if (!mid && k >= 0.45) { mid = true; onMid?.(); }
    if (k < 1) requestAnimationFrame(frame);
    else g.clearRect(0, 0, r.width, r.height);
  };
  requestAnimationFrame(frame);
}

/* ── Hub, keycaps and cables ─────────────────────────────────────────── */

function setupHub(section: HTMLElement) {
  const card = section.querySelector<HTMLElement>('.bn-hub-card')!;
  const stage = section.querySelector<HTMLElement>('.bn-stage')!;
  const hub = section.querySelector<HTMLElement>('[data-hub]')!;
  const screen = hub.querySelector<HTMLCanvasElement>('[data-screen]')!;
  const dither = hub.querySelector<HTMLCanvasElement>('.bn-dither')!;
  const svg = section.querySelector<SVGSVGElement>('.bn-cables')!;
  const keys = [...section.querySelectorAll<HTMLButtonElement>('.bn-key')];
  const cap = section.querySelector<HTMLElement>('.bn-caption')!;
  const capTag = cap.querySelector<HTMLElement>('[data-cap-tag]')!;
  const capTitle = cap.querySelector<HTMLElement>('[data-cap-title]')!;
  const capSub = cap.querySelector<HTMLElement>('[data-cap-sub]')!;
  const capHref = cap.querySelector<HTMLAnchorElement>('[data-cap-href]')!;
  const live: Record<string, SVGPathElement> = {};
  let current = keys[0];

  const drawCables = () => {
    const s = stage.getBoundingClientRect();
    const hr = hub.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${s.width} ${s.height}`);
    svg.innerHTML = `<defs><linearGradient id="bnTube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#E6E1D8"/><stop offset="1" stop-color="#BDB6A8"/></linearGradient></defs>`;
    const hx = hr.left - s.left, hy = hr.top - s.top, hw = hr.width, hh = hr.height;
    keys.forEach((k, i) => {
      const kr = k.getBoundingClientRect();
      const kx = kr.left - s.left + kr.width / 2, ky = kr.top - s.top + kr.height / 2;
      const left = kx < hx + hw / 2;
      const below = ky > hy + hh;
      // Plug points: side of the hub, spread vertically; bottom for keys below it.
      const sameSide = keys.filter((o) => {
        const r = o.getBoundingClientRect();
        const ox = r.left - s.left + r.width / 2, oy = r.top - s.top + r.height / 2;
        return (ox < hx + hw / 2) === left && !(oy > hy + hh);
      });
      let ex: number, ey: number, sx: number, sy: number, c1: string, c2: string;
      if (below) {
        ex = hx + hw / 2 + (left ? -hw * 0.18 : hw * 0.18);
        ey = hy + hh;
        sx = kx; sy = ky - kr.height / 2 + 4;
        c1 = `${sx} ${sy - 50}`; c2 = `${ex} ${ey + 60}`;
      } else {
        const idx = sameSide.indexOf(k);
        ex = left ? hx : hx + hw;
        ey = hy + hh * (0.35 + idx * 0.3);
        sx = left ? kx + kr.width / 2 - 4 : kx - kr.width / 2 + 4;
        sy = ky;
        const dx = (ex - sx) * 0.55;
        c1 = `${sx + dx} ${sy}`; c2 = `${ex - dx} ${ey}`;
      }
      const d = `M${sx} ${sy} C${c1} ${c2} ${ex} ${ey}`;
      for (const cls of ['sh', 'body', 'hl', 'on']) {
        const p = document.createElementNS(SVGNS, 'path');
        p.setAttribute('d', d);
        p.setAttribute('class', cls);
        if (cls === 'on') {
          p.style.stroke = k.dataset.color!;
          p.style.color = k.dataset.color!;
          if (k === current) p.classList.add('active');
          live[k.dataset.tile!] = p;
        }
        svg.append(p);
      }
      // Metal plug at the hub end.
      const plug = document.createElementNS(SVGNS, 'rect');
      const vertical = below;
      plug.setAttribute('x', String(ex - (vertical ? 7 : (left ? 10 : 0))));
      plug.setAttribute('y', String(ey - (vertical ? 0 : 7)));
      plug.setAttribute('width', vertical ? '14' : '10');
      plug.setAttribute('height', vertical ? '10' : '14');
      plug.setAttribute('rx', '3');
      plug.setAttribute('fill', '#9EA2AC');
      svg.append(plug);
      void i;
    });
  };

  const show = (k: HTMLButtonElement, animate = true) => {
    current = k;
    keys.forEach((o) => o.setAttribute('aria-pressed', String(o === k)));
    Object.entries(live).forEach(([id, p]) => p.classList.toggle('active', id === k.dataset.tile));
    const color = k.dataset.color!;
    const swap = () => {
      card.style.setProperty('--hub', color === '#F4F3EF' ? '#F4F3EF' : color);
      drawDots(screen, k.dataset.screen!, color);
      capTag.textContent = k.dataset.tag!;
      capTitle.textContent = k.dataset.title!;
      capSub.textContent = k.dataset.sub!;
      capHref.href = k.dataset.href!;
      capHref.dataset.morph = k.dataset.morph!;
      capHref.dataset.title = k.dataset.title!;
      capHref.dataset.tag = k.dataset.tag!;
    };
    if (animate) playWave(dither, swap, cap);
    else swap();
  };

  // Live line on the hub display.
  const poly = hub.querySelector<SVGPolylineElement>('.bn-wave polyline')!;
  const dot = hub.querySelector<SVGCircleElement>('.bn-wave circle')!;
  let visible = false;
  const line = (t: number) => {
    const pts: string[] = [];
    let yAt = 15;
    for (let x = 0; x <= 120; x += 3) {
      const y = 15 + Math.sin(x / 9 + t / 600) * 6 + Math.sin(x / 4.3 - t / 380) * 2.5;
      pts.push(`${x},${y.toFixed(2)}`);
      if (x === 84) yAt = y;
    }
    poly.setAttribute('points', pts.join(' '));
    dot.setAttribute('cx', '84');
    dot.setAttribute('cy', yAt.toFixed(2));
    if (visible && !reduced) requestAnimationFrame(line);
  };

  // Cycle through the programs until the visitor picks one.
  let auto = !reduced;
  let timer = 0;
  const next = () => {
    if (!auto || !visible) return;
    const i = keys.indexOf(current);
    show(keys[(i + 1) % keys.length]);
    timer = window.setTimeout(next, 4200);
  };
  const stopAuto = () => { auto = false; clearTimeout(timer); };

  // Hovering or focusing a key previews it on the hub; clicking opens it (src/islands/morph.ts).
  keys.forEach((k) => {
    k.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse') return; stopAuto(); if (k !== current) show(k); });
    k.addEventListener('focus', () => { stopAuto(); if (k !== current) show(k); });
    k.addEventListener('click', stopAuto);
  });

  new IntersectionObserver((entries) => {
    const was = visible;
    visible = entries[0].isIntersecting;
    if (visible && !was) {
      requestAnimationFrame(line);
      if (auto) { clearTimeout(timer); timer = window.setTimeout(next, 3200); }
    }
    if (!visible) clearTimeout(timer);
  }, { threshold: 0.25 }).observe(stage);

  new ResizeObserver(() => { drawCables(); drawDots(screen, current.dataset.screen!, current.dataset.color!); }).observe(stage);
  show(keys[0], false);
  line(0);
}

/* ── Dark cards ──────────────────────────────────────────────────────── */

function setupCards(section: HTMLElement) {
  const cards = [...section.querySelectorAll<HTMLElement>('[data-wave-card]')];
  cards.forEach((card) => {
    const dots = card.querySelector<HTMLCanvasElement>('.bn-dots');
    const dither = card.querySelector<HTMLCanvasElement>('.bn-dither')!;
    if (dots?.dataset.countdown) {
      const target = new Date(dots.dataset.countdown + 'T00:00:00');
      const days = Math.max(0, Math.ceil((target.getTime() - Date.now()) / 86400000));
      dots.dataset.dots = String(days).padStart(2, '0');
    }
    if (dots) {
      const render = () => drawDots(dots, dots.dataset.dots || '', dots.dataset.dotsColor || '#F4F3EF', dots.dataset.icon);
      render();
      new ResizeObserver(render).observe(card);
    }
    let last = 0;
    const wave = () => {
      const now = performance.now();
      if (now - last < 2500) return;
      last = now;
      playWave(dither, undefined, card);
    };
    new IntersectionObserver((entries, io) => {
      if (entries[0].isIntersecting) { setTimeout(wave, 150 + cards.indexOf(card) * 220); io.disconnect(); }
    }, { threshold: 0.4 }).observe(card);
    card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') wave(); });
  });
}

const start = () => {
  document.querySelectorAll<HTMLElement>('.bn').forEach((s) => { if (s.querySelector('.bn-hub-card')) setupHub(s); setupCards(s); });
};
(document.fonts?.ready ?? Promise.resolve()).then(start);
