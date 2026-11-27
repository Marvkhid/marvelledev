'use client';
import { useEffect, useRef, useState } from 'react';
import { workProcess } from '@/lib/site';

/**
 * "How I work" as a short film: four scenes on a timer, typography only.
 * No stock imagery and no drawings — the numbers, the words and the cut are
 * the design. It stops off screen or in a hidden tab, never autoplays for
 * reduced-motion visitors, and every step is in the document for search.
 */
const SLIDE_MS = 5200;

export function ProcessFilm() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [runId, setRunId] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);
  const host = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setReduced(mq.matches);
      if (mq.matches) setPlaying(false);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || reduced || !inView) return;
    const timer = window.setTimeout(
      () => setActive((n) => (n + 1) % workProcess.length),
      SLIDE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [active, playing, reduced, inView, runId]);

  const scene = workProcess[active];

  return (
    <div className="proc" ref={host} data-playing={playing && !reduced}>
      <div className="proc-top">
        <span className="proc-label"><i />Process film · {workProcess.length} scenes</span>
        <span className="proc-count">0{active + 1} / 0{workProcess.length}</span>
      </div>

      <div className="proc-body">
        <div className="proc-copy">
          {workProcess.map((s, i) => (
            <div key={s.step} className={`proc-slide${i === active ? ' is-on' : ''}`} aria-hidden={i !== active}>
              <span className="proc-step">Step {s.step}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
          <span className="proc-sweep" aria-hidden="true" key={`sweep-${active}-${runId}`} />
        </div>

        <div className="proc-side" aria-hidden="true">
          <span className="proc-ghost" key={`ghost-${active}`}>{scene.step}</span>
        </div>
      </div>

      <div className="proc-controls">
        <button
          type="button"
          className="proc-play"
          onClick={() => {
            if (!playing) setRunId((n) => n + 1);
            setPlaying((p) => !p);
          }}
          aria-label={playing ? 'Pause the process film' : 'Play the process film'}
        >
          {playing ? (
            <svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx="1" /><rect x="7" y="1.5" width="3" height="9" rx="1" /></svg>
          ) : (
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.8l7 4.2-7 4.2z" /></svg>
          )}
          <span>{playing ? 'Pause' : 'Play'}</span>
        </button>

        <div className="proc-track">
          {workProcess.map((s, i) => (
            <button
              key={s.step}
              type="button"
              className={`proc-seg${i === active ? ' is-on' : ''}${i < active ? ' is-done' : ''}`}
              onClick={() => {
                setActive(i);
                setPlaying(false);
              }}
              aria-label={`Step ${s.step}, ${s.title}`}
              aria-current={i === active ? 'true' : undefined}
            >
              <span className="proc-seg-bar" aria-hidden="true">
                <i key={`${active}-${runId}`} />
              </span>
              <span className="proc-seg-num">{s.step}</span>
              <span className="proc-seg-title">{s.title}</span>
            </button>
          ))}
        </div>

        <span className="proc-time" aria-hidden="true">00:0{active + 1}</span>
      </div>

      <p className="sr-only" aria-live="polite">
        Scene {active + 1} of {workProcess.length}: {scene.title}. {scene.body}
      </p>
    </div>
  );
}
