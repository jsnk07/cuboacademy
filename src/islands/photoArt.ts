// Redraws program photos on a <canvas> in each school's visual language.
// The photo stays fully readable: it is toned in the school's colors (shadows → mids → highlights)
// and carries a light print texture on top.
//   cuboplus · navy → orange → cream, round halftone screen
//   cuboai   · ink → blue → white, pixel grid and a lime scan line
//   robotics · black → yellow → cream, line screen and a light sweep
// When the photo scrolls into view it builds in as a coarse halftone that resolves into the
// toned photo. A lens under the pointer shows the original colors.

type Style = 'cuboplus' | 'cuboai' | 'robotics';

interface Palette {
  /** Shadow, mid and highlight colors of the tone. */
  tone: [string, string, string];
  bg: string;
  ink: string;
  hi: string;
  cell: number;
}

const PALETTE: Record<Style, Palette> = {
  cuboplus: { tone: ['#0A1830', '#C9741B', '#FFF3E2'], bg: '#0A1830', ink: '#F7931A', hi: '#F7EFE5', cell: 9 },
  cuboai: { tone: ['#070D1C', '#2C4FE6', '#F4F8FF'], bg: '#1F3FD8', ink: '#FFFFFF', hi: '#C8F560', cell: 8 },
  robotics: { tone: ['#0D0C06', '#B89400', '#FFFBEA'], bg: '#0D0C06', ink: '#FFD60A', hi: '#FFFBEA', cell: 7 },
};

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const BUILD = 2300;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

class PhotoArt {
  private ctx: CanvasRenderingContext2D;
  private img = new Image();
  private style: Style;
  private pal: Palette;
  private dpr = 1;
  private w = 0;
  private h = 0;
  private cols = 0;
  private rows = 0;
  private lum: Float32Array = new Float32Array(0);
  private toned: HTMLCanvasElement | null = null;
  private screen: CanvasPattern | null = null;
  private born = -1;
  private visible = false;
  private lens: { x: number; y: number } | null = null;
  private frame = 0;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!;
    this.style = (canvas.dataset.art as Style) || 'cuboplus';
    this.pal = PALETTE[this.style];
    this.img.decoding = 'async';
    this.img.src = canvas.dataset.src!;
    this.img.decode().then(() => this.start()).catch(() => this.fallback());
  }

  private fallback() {
    const img = this.canvas.querySelector('img');
    if (img) this.canvas.replaceWith(img);
  }

  private start() {
    new ResizeObserver(() => this.layout()).observe(this.canvas);
    new IntersectionObserver((entries) => {
      this.visible = entries[0].isIntersecting;
      if (this.visible && this.born < 0) this.born = performance.now();
      if (this.visible) this.loop();
    }, { threshold: 0.15 }).observe(this.canvas);

    this.canvas.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = this.canvas.getBoundingClientRect();
      this.lens = { x: e.clientX - r.left, y: e.clientY - r.top };
      this.loop();
    });
    this.canvas.addEventListener('pointerleave', () => { this.lens = null; this.loop(); });
    this.layout();
  }

  /** Source rectangle that covers the canvas like object-fit: cover. */
  private cover(w: number, h: number) {
    const iw = this.img.naturalWidth, ih = this.img.naturalHeight;
    const s = Math.max(w / iw, h / ih);
    const sw = w / s, sh = h / s;
    const pos = (this.canvas.dataset.focus || '50% 40%').split(' ').map((v) => parseFloat(v) / 100);
    return { sx: (iw - sw) * pos[0], sy: (ih - sh) * pos[1], sw, sh };
  }

  private layout() {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = rect.width;
    this.h = rect.height;
    const W = Math.round(this.w * this.dpr), H = Math.round(this.h * this.dpr);
    this.canvas.width = W;
    this.canvas.height = H;

    // Toned photo at full resolution.
    const tc = document.createElement('canvas');
    tc.width = W;
    tc.height = H;
    const tx = tc.getContext('2d', { willReadFrequently: true })!;
    const c = this.cover(W, H);
    tx.drawImage(this.img, c.sx, c.sy, c.sw, c.sh, 0, 0, W, H);
    const data = tx.getImageData(0, 0, W, H);
    const px = data.data;
    let lo = 255, hi = 0;
    for (let i = 0; i < px.length; i += 16) {
      const l = 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2];
      if (l < lo) lo = l;
      if (l > hi) hi = l;
    }
    const span = Math.max(hi - lo, 1);
    const [a, m, b] = this.pal.tone.map(rgb);
    const lut = new Uint8ClampedArray(256 * 3);
    for (let v = 0; v < 256; v++) {
      const l = Math.min(1, Math.max(0, (v - lo) / span));
      const [p, q, f] = l < 0.5 ? [a, m, l * 2] : [m, b, (l - 0.5) * 2];
      for (let k = 0; k < 3; k++) lut[v * 3 + k] = p[k] + (q[k] - p[k]) * f;
    }
    for (let i = 0; i < px.length; i += 4) {
      const v = Math.round(0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]);
      px[i] = lut[v * 3];
      px[i + 1] = lut[v * 3 + 1];
      px[i + 2] = lut[v * 3 + 2];
    }
    tx.putImageData(data, 0, 0);
    this.toned = tc;

    // Coarse samples for the build-in halftone.
    const cell = this.pal.cell * (this.w < 480 ? 0.85 : 1);
    this.cols = Math.ceil(this.w / cell);
    this.rows = Math.ceil(this.h / cell);
    const off = document.createElement('canvas');
    off.width = this.cols;
    off.height = this.rows;
    const o = off.getContext('2d', { willReadFrequently: true })!;
    const cs = this.cover(this.cols, this.rows);
    o.drawImage(this.img, cs.sx, cs.sy, cs.sw, cs.sh, 0, 0, this.cols, this.rows);
    const sp = o.getImageData(0, 0, this.cols, this.rows).data;
    this.lum = new Float32Array(this.cols * this.rows);
    for (let i = 0; i < this.lum.length; i++) {
      const l = 0.2126 * sp[i * 4] + 0.7152 * sp[i * 4 + 1] + 0.0722 * sp[i * 4 + 2];
      this.lum[i] = Math.pow(Math.min(1, Math.max(0, (l - lo) / span)), 1.15);
    }

    this.screen = this.makeScreen();
    this.draw(performance.now());
  }

  /** Small repeating tile that gives the toned photo its print texture. */
  private makeScreen(): CanvasPattern | null {
    const s = 5 * this.dpr;
    const t = document.createElement('canvas');
    t.width = t.height = Math.round(s);
    const g = t.getContext('2d')!;
    g.fillStyle = this.pal.tone[0];
    if (this.style === 'cuboplus') {
      g.beginPath();
      g.arc(s / 2, s / 2, s * 0.22, 0, Math.PI * 2);
      g.fill();
    } else if (this.style === 'cuboai') {
      g.fillRect(0, 0, s, Math.max(1, s * 0.14));
      g.fillRect(0, 0, Math.max(1, s * 0.14), s);
    } else {
      g.fillRect(0, s * 0.6, s, Math.max(1, s * 0.28));
    }
    return this.ctx.createPattern(t, 'repeat');
  }

  private loop() {
    if (this.frame) return;
    this.frame = requestAnimationFrame((t) => {
      this.frame = 0;
      this.draw(t);
      const building = this.born >= 0 && t - this.born < BUILD + 100;
      const ambient = this.visible && this.style !== 'cuboplus';
      if (!reduced && (building || ambient)) this.loop();
    });
  }

  /** 0 → 1 build-in progress for a point, as a sweep across the photo. */
  private grow(t: number, along: number): number {
    if (reduced) return 1;
    if (this.born < 0) return 0;
    const p = (t - this.born) / 1100 - along * 0.55;
    return p <= 0 ? 0 : p >= 0.45 ? 1 : 1 - Math.pow(1 - p / 0.45, 3);
  }

  /** 0 → 1 as the halftone resolves into the toned photo. */
  private reveal(t: number): number {
    if (reduced) return 1;
    if (this.born < 0) return 0;
    const p = (t - this.born - 1000) / (BUILD - 1000);
    return p <= 0 ? 0 : p >= 1 ? 1 : p * p * (3 - 2 * p);
  }

  private halftone(t: number) {
    const { ctx, cols, rows, lum, pal, w, h } = this;
    const cw = w / cols, ch = h / rows;
    for (let y = 0; y < rows; y++) {
      const shift = this.style === 'cuboplus' ? (y % 2) * cw * 0.5 : 0;
      for (let x = 0; x < cols; x++) {
        const l = lum[y * cols + x];
        const along = this.style === 'cuboai' ? y / rows : this.style === 'robotics' ? x / cols : (x / cols) * 0.7 + (y / rows) * 0.3;
        const g = this.grow(t, along);
        if (g <= 0) continue;
        ctx.fillStyle = l > 0.95 ? pal.hi : pal.ink;
        if (this.style === 'cuboplus') {
          const r = l * cw * 0.6 * g;
          if (r < 0.35) continue;
          ctx.beginPath();
          ctx.arc(x * cw + cw / 2 + shift, y * ch + ch / 2, r, 0, Math.PI * 2);
          ctx.fill();
        } else if (this.style === 'cuboai') {
          const s = Math.min(cw * 0.92, l * 0.85 * cw) * g;
          if (s >= 0.6) ctx.fillRect(x * cw + (cw - s) / 2, y * ch + (ch - s) / 2, s, s);
        } else {
          const th = Math.min(ch * 0.9, l * 0.85 * ch) * g;
          if (th >= 0.4) ctx.fillRect(x * cw, y * ch + (ch - th) / 2, cw + 0.5, th);
        }
      }
    }
  }

  private draw(t: number) {
    const { ctx, w, h, pal } = this;
    if (!this.toned) return;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const r = this.reveal(t);
    if (r < 1) {
      ctx.globalAlpha = 1 - r;
      this.halftone(t);
    }
    if (r > 0) {
      ctx.globalAlpha = r;
      ctx.drawImage(this.toned, 0, 0, w, h);
      if (this.screen) {
        ctx.globalAlpha = r * 0.28;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = this.screen;
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;

    // Ambient motion once the photo is in place.
    if (!reduced && r >= 1) {
      if (this.style === 'cuboai') {
        const y = ((t / 3600) % 1) * (h + 80) - 40;
        const grad = ctx.createLinearGradient(0, y - 36, 0, y + 2);
        grad.addColorStop(0, 'rgba(200,245,96,0)');
        grad.addColorStop(1, 'rgba(200,245,96,.28)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, y - 36, w, 38);
        ctx.fillStyle = pal.hi;
        ctx.fillRect(0, y, w, 2);
      } else if (this.style === 'robotics') {
        const x = ((t / 4600) % 1) * (w + 160) - 80;
        const grad = ctx.createLinearGradient(x - 60, 0, x + 60, 0);
        grad.addColorStop(0, 'rgba(255,214,10,0)');
        grad.addColorStop(0.5, 'rgba(255,214,10,.22)');
        grad.addColorStop(1, 'rgba(255,214,10,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(x - 60, 0, 120, h);
      }
    }

    if (this.lens) {
      const R = Math.min(110, w * 0.22);
      const c = this.cover(w, h);
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.lens.x, this.lens.y, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(this.img, c.sx, c.sy, c.sw, c.sh, 0, 0, w, h);
      ctx.restore();
      ctx.strokeStyle = pal.hi;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(this.lens.x, this.lens.y, R, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

document.querySelectorAll<HTMLCanvasElement>('canvas[data-art]').forEach((c) => new PhotoArt(c));
