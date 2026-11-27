'use client';
import { useEffect, useRef, type ReactNode } from 'react';

/** A few degrees of pointer tilt, reset on leave; still for reduced motion. */
export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return;

    let raf = 0;
    let rx = 0;
    let ry = 0;

    const apply = () => {
      raf = 0;
      el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    };
    const move = (event: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ry = ((event.clientX - r.left) / r.width - 0.5) * 6;
      rx = ((event.clientY - r.top) / r.height - 0.5) * -6;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const leave = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      rx = 0;
      ry = 0;
      apply();
    };

    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  return <div ref={ref} className={`tilt ${className}`}>{children}</div>;
}
