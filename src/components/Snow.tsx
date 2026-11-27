'use client';
import { useEffect, useRef } from 'react';

/**
 * A slow snowfall over the whole site. Canvas + a soft pre-rendered sprite
 * keeps it cheap (no per-frame blurs), it pauses in hidden tabs, and
 * `prefers-reduced-motion` gets still flakes instead of falling ones.
 */
export function Snow() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    type Flake = { x: number; y: number; r: number; vy: number; vx: number; sway: number; phase: number; alpha: number };
    let flakes: Flake[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let sprite: HTMLCanvasElement | null = null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const makeSprite = () => {
      const size = 64;
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const g = c.getContext('2d');
      if (!g) return c;
      const dark = document.documentElement.dataset.theme === 'dark';
      const rgb = dark ? '255,255,255' : '96,124,190';
      const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, `rgba(${rgb},1)`);
      grad.addColorStop(0.35, `rgba(${rgb},.75)`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
      return c;
    };

    const seed = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(130, Math.max(40, w / 12)));
      flakes = Array.from({ length: count }, () => {
        const depth = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.8 + depth * 2.1,
          vy: 7 + depth * 20,
          vx: -3 + depth * 7,
          sway: 4 + depth * 14,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.12 + depth * 0.34,
        };
      });
    };

    const paint = () => {
      if (!sprite) sprite = makeSprite();
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        const r = f.r * 2.6;
        ctx.globalAlpha = f.alpha;
        ctx.drawImage(sprite, f.x - r, f.y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const dt = Math.min(48, now - last) / 1000;
      last = now;
      for (const f of flakes) {
        f.phase += dt * 0.55;
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(f.phase) * f.sway) * dt;
        if (f.y > h + 8) {
          f.y = -8;
          f.x = Math.random() * w;
        }
        if (f.x < -12) f.x = w + 12;
        else if (f.x > w + 12) f.x = -12;
      }
      paint();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf || reduced.matches || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    seed();
    paint();
    start();

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        seed();
        paint();
      }, 160);
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const observer = new MutationObserver(() => {
      sprite = makeSprite();
      paint();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const onMotion = () => {
      if (reduced.matches) {
        stop();
        paint();
      } else start();
    };

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener('change', onMotion);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener('change', onMotion);
      window.clearTimeout(resizeTimer);
    };
  }, []);

  return <canvas className="snow" ref={ref} aria-hidden="true" />;
}
