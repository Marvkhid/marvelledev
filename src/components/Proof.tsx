'use client';
import { useEffect, useRef, useState } from 'react';

type Item = { value: string; unit: string; title: string };

/**
 * The three figures, counted up once when they come into view. No heading and
 * no paragraphs: the work section above already says what they mean.
 */
export function Proof({ items }: { items: readonly Item[] }) {
  const host = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);
  const [shown, setShown] = useState<number[]>(() => items.map(() => 0));

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(items.map((i) => Number(i.value) || 0));
      setStarted(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [items]);

  useEffect(() => {
    if (!started) return;
    const targets = items.map((i) => Number(i.value) || 0);
    const duration = 1100;
    const from = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - from) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(targets.map((target) => Math.round(target * eased)));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [started, items]);

  return (
    <div className="proof" ref={host}>
      {items.map((item, i) => (
        <div className="proof-item" key={item.title} style={{ transitionDelay: `${i * 90}ms` }}>
          <b>
            {String(shown[i]).padStart(2, '0')}
            <small>{item.unit}</small>
          </b>
          <span>{item.title}</span>
        </div>
      ))}
    </div>
  );
}
