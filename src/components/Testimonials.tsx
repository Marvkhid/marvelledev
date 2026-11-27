'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { projectBySlug, testimonials } from '@/lib/site';

/**
 * Client words, one per project. It advances on its own, stops while the
 * section is off screen or the pointer is inside it, and leaves the control
 * to the visitor: prev/next and chapter dots.
 */
const HOLD_MS = 7000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [active, setActive] = useState(false);
  const host = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) setPlaying(false);
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !active) return;
    const timer = window.setTimeout(() => {
      setIndex((n) => (n + 1) % testimonials.length);
      setRun((n) => n + 1);
    }, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [index, playing, active, run]);

  const go = (next: number) => {
    setIndex((next + testimonials.length) % testimonials.length);
    setRun((n) => n + 1);
  };

  const item = testimonials[index];
  const project = projectBySlug(item.project);

  return (
    <section className="section tst-section" id="words" data-chapter="Client words">
      <div
        className="wrap tst"
        ref={host}
        onPointerEnter={() => setPlaying(false)}
        onPointerLeave={() => setPlaying(true)}
        onFocusCapture={() => setPlaying(false)}
        onBlurCapture={() => setPlaying(true)}
        aria-roledescription="carousel"
        aria-label="What clients say"
      >
        <div className="tst-top">
          <span className="tst-kicker"><i aria-hidden="true" />Client words</span>
          <span className="tst-idx" aria-live="polite">
            {String(index + 1).padStart(2, '0')} <span>/ {String(testimonials.length).padStart(2, '0')}</span>
          </span>
        </div>

        <div className="tst-stage">
          <figure className="tst-figure" key={`shot-${item.project}`}>
            {project && (
              <Image
                src={project.shot}
                alt={`${project.name} — live screenshot`}
                fill
                sizes="(max-width: 900px) 90vw, 420px"
              />
            )}
            <figcaption>
              <span>{project?.name}</span>
              <span className="mono">{project?.kind}</span>
            </figcaption>
          </figure>

          <blockquote className="tst-quote" key={`quote-${item.project}`}>
            <p>“{item.quote}”</p>
            <footer>
              <b>{item.name}</b>
              <span>{item.role}</span>
            </footer>
          </blockquote>
        </div>

        <div className="tst-controls">
          <button type="button" className="tst-arrow" onClick={() => go(index - 1)} aria-label="Previous client word">←</button>
          <div className="tst-dots">
            {testimonials.map((t, i) => (
              <button
                key={t.project}
                type="button"
                className={`tst-dot${i === index ? ' is-on' : ''}`}
                onClick={() => go(i)}
                aria-label={`${t.name}: ${t.role}`}
                aria-current={i === index ? 'true' : undefined}
              >
                <span className="tst-dot-bar" aria-hidden="true">
                  {i === index && <i key={run} className={playing && active ? '' : 'is-still'} />}
                </span>
                <span className="tst-dot-name">{t.name}</span>
              </button>
            ))}
          </div>
          <button type="button" className="tst-arrow" onClick={() => go(index + 1)} aria-label="Next client word">→</button>
        </div>
      </div>
    </section>
  );
}
