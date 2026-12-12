/**
 * 汉风西游 - 国风双缓冲程序特效引擎 (PixelFX 1.0)
 * 借鉴 pixelfx 确定性双层渲染思想：
 *   1. Base Color 实体像素/符文层（整数对齐，锐利不发虚）
 *   2. Additive Light ('lighter') 缓存光晕印章层（替代每粒子高开销 shadowBlur）
 * 严格使用独立 mulberry32 确定性随机源，绝不消耗全局 Math.random()。
 */
(function (root) {
  'use strict';

  function mulberry32(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const PALETTES = {
    slash: ['#ffffff', '#e0f2fe', '#38bdf8', '#0284c7'],
    sacrifice: ['#ffffff', '#fde047', '#ff4757', '#7f1d1d'],
    thunder: ['#ffffff', '#e0e7ff', '#a855f7', '#4f46e5'],
    fire: ['#fef9c3', '#fde047', '#fb923c', '#dc2626'],
    ice: ['#ffffff', '#cffafe', '#67e8f9', '#0284c7'],
    poison: ['#ecfccb', '#a3e635', '#4ade80', '#7e22ce'],
    buddha: ['#ffffff', '#fef08a', '#f59e0b', '#b45309'],
    palm: ['#ffffff', '#fde68a', '#f59e0b', '#92400e'],
    seal: ['#ffffff', '#ffd700', '#ef4444', '#7f1d1d'],
    shield: ['#ffffff', '#fef08a', '#facc15', '#ca8a04'],
    crit_burst: ['#ffffff', '#fef08a', '#f87171', '#b91c1c'],
    sand: ['#fef3c7', '#fbbf24', '#d97706', '#78350f'],
    arcane: ['#ffffff', '#e0e7ff', '#a78bfa', '#4338ca']
  };

  const GLOW_RGB = {
    slash: '56, 189, 248',
    sacrifice: '255, 71, 87',
    thunder: '168, 85, 247',
    fire: '249, 115, 22',
    ice: '103, 232, 249',
    poison: '74, 222, 128',
    buddha: '250, 204, 21',
    palm: '245, 158, 11',
    seal: '251, 191, 36',
    shield: '250, 204, 21',
    crit_burst: '248, 113, 113',
    sand: '245, 158, 11',
    arcane: '167, 139, 250'
  };

  const _stampCache = new Map();
  const MAX_STAMPS = 96;

  function canRealCanvas() {
    return typeof document !== 'undefined' && typeof HTMLCanvasElement !== 'undefined';
  }

  function isReducedMotion() {
    try {
      return typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  }

  function normalizeRgb(color) {
    if (!color) return '255, 215, 120';
    if (color.startsWith('#')) {
      let hex = color.slice(1);
      if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
      const n = parseInt(hex, 16);
      if (Number.isFinite(n)) {
        return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
      }
    }
    return color;
  }

  function getGlowStamp(color, radius = 16) {
    const r = Math.max(4, Math.min(64, Math.round(radius)));
    const rgb = normalizeRgb(color);
    const key = `${rgb}|${r}`;
    if (_stampCache.has(key)) return _stampCache.get(key);
    if (!canRealCanvas()) return null;

    const canvas = document.createElement('canvas');
    if (!(canvas instanceof HTMLCanvasElement)) return null;
    const size = r * 2 + 2;
    canvas.width = size;
    canvas.height = size;
    const gctx = canvas.getContext('2d');
    if (!gctx) return null;

    const cx = size / 2;
    const grad = gctx.createRadialGradient(cx, cx, 0, cx, cx, r);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
    grad.addColorStop(0.32, `rgba(${rgb}, 0.68)`);
    grad.addColorStop(0.7, `rgba(${rgb}, 0.20)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);

    if (_stampCache.size >= MAX_STAMPS) {
      _stampCache.delete(_stampCache.keys().next().value);
    }
    _stampCache.set(key, canvas);
    return canvas;
  }

  function drawGlowDot(ctx, x, y, radius, color, alpha = 1.0) {
    const a = Math.max(0, Math.min(1, alpha));
    if (a <= 0.01) return;
    const r = Math.max(2, radius);
    const stamp = getGlowStamp(color, r);
    if (stamp) {
      const prevAlpha = ctx.globalAlpha;
      const prevComp = ctx.globalCompositeOperation;
      ctx.globalAlpha = a;
      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(stamp, Math.round(x - stamp.width / 2), Math.round(y - stamp.height / 2));
      ctx.globalCompositeOperation = prevComp;
      ctx.globalAlpha = prevAlpha;
      return;
    }
    const rgb = normalizeRgb(color);
    ctx.fillStyle = `rgba(${rgb}, ${a})`;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(1.5, r * 0.42), 0, Math.PI * 2);
    ctx.fill();
  }

  function drawBattleBurst(ctx, type, x, y, progress, opts = {}) {
    if (!ctx || progress < 0 || progress > 1) return;
    const reduced = isReducedMotion();
    const palette = PALETTES[type] || PALETTES.arcane;
    const rgb = GLOW_RGB[type] || GLOW_RGB.arcane;
    const seed = Math.round(x * 7 + y * 13 + (opts.startTime || 0) % 997);
    const rng = mulberry32(seed);
    const count = reduced ? 6 : 12;
    const inv = Math.max(0, 1 - progress);
    const baseY = y - 8;

    ctx.save();
    // 1. Base Color 层：确定性像素星芒/符文碎片
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (rng() - 0.5) * 0.45 + progress * 0.75;
      const maxDist = (type === 'crit_burst' || type === 'sacrifice' ? 54 : 42) * (0.65 + rng() * 0.45);
      const dist = 6 + Math.pow(progress, 0.72) * maxDist;
      const px = Math.round(x + Math.cos(angle) * dist);
      const py = Math.round(baseY + Math.sin(angle) * dist * 0.82);
      const rampIdx = Math.min(palette.length - 1, Math.floor(progress * palette.length));
      const sz = Math.max(2, Math.round((i % 2 === 0 ? 4 : 3) * (1 - progress * 0.45)));
      ctx.globalAlpha = Math.max(0, inv * 0.92);
      ctx.fillStyle = palette[rampIdx];
      ctx.fillRect(px - (sz >> 1), py - (sz >> 1), sz, sz);
    }

    // 2. Additive Light 层：核心高热光晕与十字像素星芒
    if (!reduced) {
      ctx.globalCompositeOperation = 'lighter';
      if (progress < 0.55) {
        const coreR = Math.round(28 * (0.5 + progress));
        drawGlowDot(ctx, x, baseY, coreR, rgb, (1 - progress / 0.55) * 0.78);
      }
      if (progress < 0.45 && (type === 'crit_burst' || type === 'slash' || type === 'thunder' || type === 'buddha')) {
        const span = Math.round(22 * (1 - progress / 0.45));
        ctx.globalAlpha = (1 - progress / 0.45) * 0.85;
        ctx.fillStyle = palette[0];
        ctx.fillRect(Math.round(x - span), Math.round(baseY - 1), span * 2, 2);
        ctx.fillRect(Math.round(x - 1), Math.round(baseY - span * 0.7), 2, Math.round(span * 1.4));
      }
    }
    ctx.restore();
  }

  const PixelFX = {
    mulberry32,
    PALETTES,
    GLOW_RGB,
    getGlowStamp,
    drawGlowDot,
    drawBattleBurst
  };

  if (root) {
    root.PixelFX = PixelFX;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PixelFX;
  }
})(typeof window !== 'undefined' ? window : globalThis);
