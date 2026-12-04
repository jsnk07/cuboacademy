// Redraws program photos on a <canvas> in each school's visual language:
//   cuboplus · orange halftone dots on navy
//   cuboai   · white pixel matrix on blue, lime highlights and a scan line
//   robotics · yellow line screen on black with a light sweep
// The photo builds itself in when it scrolls into view, and a lens under the pointer
// shows the original picture.

type Style = 'cuboplus' | 'cuboai' | 'robotics';

interface Palette { bg: string; ink: string; hi: string; cell: number }

const PALETTE: Record<Style, Palette> = {
  cuboplus: { bg: '#0A1830', ink: '#F7931A', hi: '#F7EFE5', cell: 7 },
  cuboai: { bg: '#1F3FD8', ink: '#FFFFFF', hi: '#C8F560', cell: 6 },
  robotics: { bg: '#0D0C06', ink: '#FFD60A', hi: '#FFFBEA', cell: 6 },
};

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    const cell = this.pal.cell * (this.w < 480 ? 0.85 : 1);
    this.cols = Math.ceil(this.w / cell);
    this.rows = Math.ceil(this.h / cell);

    // Sample the photo at one pixel per cell.
    const off = document.createElement('canvas');
    off.width = this.cols;
    off.height = this.rows;
    const o = off.getContext('2d', { willReadFrequently: true })!;
    const c = this.cover(this.cols, this.rows);
    o.drawImage(this.img, c.sx, c.sy, c.sw, c.sh, 0, 0, this.cols, this.rows);
    const px = o.getImageData(0, 0, this.cols, this.rows).data;
    this.lum = new Float32Array(this.cols * this.rows);
    for (let i = 0; i < this.lum.length; i++) {
      this.lum[i] = (0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]) / 255;
    }
    // Stretch contrast so every photo uses the full range of marks.
    let lo = 1, hi = 0;
    for (const l of this.lum) { lo = Math.min(lo, l); hi = Math.max(hi, l); }
    const span = Math.max(hi - lo, 0.001);
    for (let i = 0; i < this.lum.length; i++) this.lum[i] = Math.pow((this.lum[i] - lo) / span, 1.15);
    this.draw(performance.now());
  }

  private loop() {
    if (this.frame) return;
    this.frame = requestAnimationFrame((t) => {
      this.frame = 0;
      this.draw(t);
      const building = this.born >= 0 && t - this.born < 1800;
      const ambient = this.visible && this.style !== 'cuboplus';
      if (!reduced && (building || ambient)) this.loop();
    });
  }

  /** 0 → 1 build-in progress for a point, as a sweep across the photo. */
  private grow(t: number, along: number): number {
    if (reduced) return 1;
    if (this.born < 0) return 0;
    const p = (t - this.born) / 1400 - along * 0.55;
    return p <= 0 ? 0 : p >= 0.45 ? 1 : 1 - Math.pow(1 - p / 0.45, 3);
  }

  private draw(t: number) {
    const { ctx, w, h, cols, rows, lum, pal } = this;
    if (!cols) return;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);
    const cw = w / cols, ch = h / rows;

    if (this.style === 'cuboplus') {
      for (let y = 0; y < rows; y++) {
        const shift = (y % 2) * cw * 0.5;
        for (let x = 0; x < cols; x++) {
          const l = lum[y * cols + x];
          const g = this.grow(t, (x / cols) * 0.7 + (y / rows) * 0.3);
          const r = l * cw * 0.6 * g;
          if (r < 0.35) continue;
          ctx.fillStyle = l > 0.95 ? pal.hi : pal.ink;
          ctx.beginPath();
          ctx.arc(x * cw + cw / 2 + shift, y * ch + ch / 2, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (this.style === 'cuboai') {
      const scan = reduced ? -1 : ((t / 3200) % 1) * (rows + 12) - 6;
      for (let y = 0; y < rows; y++) {
        const near = scan < 0 ? 0 : Math.max(0, 1 - Math.abs(y - scan) / 5);
        for (let x = 0; x < cols; x++) {
          const l = lum[y * cols + x];
          const g = this.grow(t, y / rows);
          const s = Math.min(cw * 0.92, (l * 0.85 + near * 0.3) * cw) * g;
          if (s < 0.6) continue;
          ctx.fillStyle = l > 0.97 || near > 0.6 ? pal.hi : pal.ink;
          ctx.globalAlpha = 0.6 + l * 0.4;
          ctx.fillRect(x * cw + (cw - s) / 2, y * ch + (ch - s) / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
      if (scan >= 0) {
        ctx.fillStyle = pal.hi;
        ctx.fillRect(0, scan * ch, w, 2);
      }
    } else {
      const sweep = reduced ? -1 : ((t / 4200) % 1) * 1.4 - 0.2;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const l = lum[y * cols + x];
          const g = this.grow(t, x / cols);
          const glow = sweep < 0 ? 0 : Math.max(0, 1 - Math.abs(x / cols - sweep) / 0.06);
          const th = Math.min(ch * 0.9, (l * 0.85 + glow * 0.3) * ch) * g;
          if (th < 0.4) continue;
          ctx.fillStyle = glow > 0.5 && l > 0.5 ? pal.hi : pal.ink;
          ctx.fillRect(x * cw, y * ch + (ch - th) / 2, cw + 0.5, th);
        }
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
