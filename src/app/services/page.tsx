import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { CtaBand } from '@/components/CtaBand';
import { services, site, stack, workProcess } from '@/lib/site';
import { meta } from '@/lib/seo';

export const metadata = meta(
  'Services',
  'Software engineering services: full-stack applications, APIs, databases, e-commerce, custom tools and maintenance — built with TypeScript, React, Next.js, Node, NestJS and PostgreSQL.',
  '/services',
);

const groups = ['Frontend', 'Backend', 'Data'] as const;

export default function Services() {
  return (
    <>
      <section className="wrap" style={{ paddingTop: 'clamp(36px,5vw,60px)' }}>
        <p className="eyebrow">Services</p>
        <h1 style={{ maxWidth: 980 }}>Software engineering, from the screen to the <em>database.</em></h1>
        <p className="lead" style={{ marginTop: 18 }}>
          I build and ship web software on both sides of the stack — the interface people use, and
          the API, database and logic that make it work. Scope and price are agreed before anything
          is written.
        </p>
        <div className="svc-actions-row">
          {services.map((s, i) => (
            <a className="chip chip-lg" key={s.title} href={`#svc-${i + 1}`}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span> {s.title}
            </a>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 34 }}>
        <div className="svc-grid">
          {services.map((s, i) => (
            <Reveal key={s.title} style={{ transitionDelay: `${(i % 2) * 70}ms` }}>
              <article className="svc" id={`svc-${i + 1}`}>
                <div className="svc-img">
                  <Image src={s.image} alt={s.alt} fill sizes="(max-width: 900px) 100vw, 40vw" />
                </div>
                <div className="svc-body">
                  <span className="svc-num mono">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.title}</h3>
                  <p>{s.for}</p>
                  <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" id="stack">
        <div className="wrap">
          <p className="eyebrow">Tools of the trade</p>
          <h2>The stack I work in every day.</h2>
          <div className="stack-grid">
            {groups.map((g) => (
              <Reveal key={g} className="stack-group">
                <span className="mono stack-label">{g}</span>
                <div className="p-tags">
                  {stack.filter((s) => s.group === g).map((s) => (
                    <span className="chip" key={s.name}>{s.name}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Process</p>
          <h2>Agreed up front, reviewed as it goes.</h2>
          <div className="steps">
            {workProcess.map((s) => (
              <div className="step" key={s.step}>
                <span>{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 22, maxWidth: 680 }}>
            Pricing depends on scope, integrations and how much content exists already. Send the
            details through the contact form and you will get a number, not a range that means
            nothing. Questions about email, hosting or a deadline go to {site.email}.
          </p>
        </div>
      </section>

      <CtaBand
        title="Tell me what needs to be built."
        body="A short brief is enough to start. I’ll reply with the approach, what it takes and what it costs."
        primary={{ label: 'Start a project', href: '/contact' }}
        secondary={{ label: 'See the work', href: '/projects' }}
      />
    </>
  );
}
