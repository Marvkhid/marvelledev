import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { featured, projects } from '@/lib/site';

/**
 * Selected work as an editorial index: one large case per row, text and image
 * alternate sides. No cards, no badges — just the name, the short line and
 * the real screenshot.
 */
export function WorkShowcase() {
  return (
    <section className="section" id="work" data-chapter="Selected work">
      <div className="wrap">
        <Reveal className="work-head">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Built, shipped, <em>live.</em></h2>
          </div>
          <div className="work-head-side">
            <p>Every screenshot is taken from the deployed site.</p>
            <Link className="link-arrow" href="/projects">All {projects.length} projects <span>→</span></Link>
          </div>
        </Reveal>

        <div className="work-list">
          {featured.map((p, i) => (
            <article className={`work-row tone-${(i % 5) + 1}${i % 2 ? ' is-flip' : ''}`} key={p.slug}>
              <Reveal className="work-text">
                <p className="work-meta">
                  <span className="work-idx">{String(i + 1).padStart(2, '0')}</span>
                  <span>{p.kind}</span>
                </p>
                <h3><Link href={`/projects/${p.slug}`}>{p.name}</Link></h3>
                <p className="work-tag">{p.tagline}</p>
                <p className="work-tech">{p.tech.slice(0, 4).join(' · ')}</p>
                <div className="work-links">
                  <Link className="link-arrow" href={`/projects/${p.slug}`}>View project <span>→</span></Link>
                  <a className="work-live" href={p.url} target="_blank" rel="noopener noreferrer">Visit live site ↗</a>
                </div>
              </Reveal>
              <Reveal className="work-media" style={{ transitionDelay: '90ms' }}>
                <Link href={`/projects/${p.slug}`} className="work-frame" aria-label={`${p.name} project`}>
                  <Image
                    src={p.shot}
                    alt={`${p.name} screenshot`}
                    fill
                    sizes="(max-width: 860px) 100vw, 58vw"
                    priority={i === 0}
                  />
                </Link>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
