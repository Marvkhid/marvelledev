import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { Marquee } from '@/components/Marquee';
import { ArchDiagram } from '@/components/ArchDiagram';
import { ProjectCard } from '@/components/ProjectCard';
import { CtaBand } from '@/components/CtaBand';
import { WorldCanvas } from '@/components/WorldCanvas';
import { ReelStrip } from '@/components/ReelStrip';
import { ProcessFilm } from '@/components/ProcessFilm';
import { Testimonials } from '@/components/Testimonials';
import { Proof } from '@/components/Proof';
import { SettleSpot } from '@/components/SettleSpot';
import { Tilt } from '@/components/Tilt';
import { capabilities, featured, highlights, photos, services, site, stack } from '@/lib/site';
import { meta } from '@/lib/seo';

export const metadata = meta(
  'Marvel Adeniyi — Full-Stack Software Developer',
  'I build digital products that solve real problems: websites, web applications and the systems behind them. React, Next.js, Node, NestJS and PostgreSQL.',
  '/',
);

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.person,
    jobTitle: site.role,
    url: site.url,
    email: `mailto:${site.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Ekiti State University' },
    knowsAbout: stack.map((s) => s.name),
    sameAs: site.socials.map((s) => s.href),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero — the world */}
      <section className="world" id="hero" data-chapter="Opening">
        <WorldCanvas />
        <div className="wrap hero">
        <div>
          <span className="hero-status"><i /> Available for work · {site.location}</span>
          <h1>I build digital products that solve real problems.</h1>
          <p className="lead">
            Full-stack developer in Lagos. I design and build the interface, the API and the
            database behind it.
          </p>
          <div className="row">
            <Link className="btn" href="/projects">View my work</Link>
            <Link className="btn-ghost" href="/contact">Let’s work together</Link>
          </div>
          <div className="fact-row">
            <div className="fact">Experience<b>{site.yearsExperience} years</b></div>
            <div className="fact">Stack<b>React · Node · PostgreSQL</b></div>
            <div className="fact">Based in<b>{site.location}</b></div>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-frame">
            <Image
              src="/images/portrait.jpg"
              alt="Marvel Adeniyi, full-stack software developer"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 480px"
            />
            <div className="hero-chip">
              <span><b>Building now</b><br />SettleNG · money tracking</span>
              <span aria-hidden="true">↗</span>
            </div>
          </div>
        </div>
        </div>
        <div className="scroll-cue" aria-hidden="true">
          <span>Scroll to begin</span>
          <i />
        </div>
      </section>

      <Marquee items={stack.map((s) => s.name)} />

      {/* Selected work */}
      <section className="section" id="work" data-chapter="Selected work">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Selected work</p>
            <h2>Work you can open right now.</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Every screenshot is from the deployed site.
            </p>
          </Reveal>

          <div className="p-grid featured-grid" style={{ marginTop: 36 }}>
            {featured.map((p, i) => (
              <Reveal key={p.slug} style={{ transitionDelay: `${i * 70}ms` }}>
                <Tilt>
                  <ProjectCard project={p} priority={i === 0} index={i} />
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Figures */}
      <section className="section proof-section" id="impact" data-chapter="Proof">
        <div className="wrap">
          <Proof items={highlights} />
        </div>
      </section>

      {/* Capabilities */}
      <section className="section" id="craft" data-chapter="What I do">
        <div className="wrap">
          <div className="split">
            <Reveal>
              <p className="eyebrow">What I do</p>
              <h2>Frontend, backend and the database between them.</h2>
              <p className="lead" style={{ marginTop: 14 }}>
                A screen, an endpoint and a table designed together — not handed between three people.
              </p>
              <div className="caps" style={{ marginTop: 26 }}>
                {capabilities.map((c) => (
                  <div className="cap" key={c.title}>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                    <span className="mono">{c.tech}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal className="media" style={{ transitionDelay: '120ms' }}>
              <Image src={photos.team.src} alt={photos.team.alt} fill sizes="(max-width: 900px) 100vw, 40vw" />
            </Reveal>
          </div>
          <ArchDiagram />
        </div>
      </section>

      {/* Services strip */}
      <section className="section" id="services" data-chapter="Services">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Services</p>
            <h2>What I can build.</h2>
          </Reveal>
          <div className="g-chips">
            {services.map((s) => (
              <Link className="chip chip-lg" key={s.title} href="/services">{s.title} →</Link>
            ))}
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="section" id="about-me" data-chapter="About">
        <div className="wrap">
          <div className="split rev">
            <Reveal>
              <p className="eyebrow">About</p>
              <h2>An engineer who ships, not a designer who stops at mockups.</h2>
              <p className="lead" style={{ marginTop: 14 }}>
                I studied Computer Engineering at Ekiti State University and chose software
                engineering as my specialisation. Since then I’ve built for law publishing, retail,
                fitness, photography, automotive and ministry.
              </p>
              <p className="muted">
                I care about the whole product: the problem, the person using it, the data behind it
                and whether it still works six months after launch.
              </p>
              <div className="row" style={{ marginTop: 22 }}>
                <Link className="btn" href="/about">More about me</Link>
                <Link className="link-arrow" href="/projects">See the work <span>→</span></Link>
              </div>
            </Reveal>
            <Reveal className="media tall" style={{ transitionDelay: '100ms' }}>
              <Image src="/images/jersey.jpg" alt="Marvel Adeniyi at a display in a MARVEL 21 jersey" fill sizes="(max-width: 900px) 100vw, 42vw" />
            </Reveal>
          </div>

          <Reveal style={{ marginTop: 40 }}>
            <SettleSpot compact />
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="section" id="process" data-chapter="Process">
        <div className="wrap">
          <ProcessFilm />
        </div>
      </section>

      <ReelStrip />

      <CtaBand />
    </>
  );
}
