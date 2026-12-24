import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/site';

export function ProjectCard({ project, priority = false, index }: { project: Project; priority?: boolean; index?: number }) {
  return (
    <article className="p-card">
      <Link href={`/projects/${project.slug}`} className="p-media" aria-label={`${project.name} project`}>
        <Image
          src={project.shot}
          alt={`${project.name} homepage`}
          fill
          sizes="(max-width: 680px) 100vw, (max-width: 1100px) 90vw, 620px"
          priority={priority}
        />
        <span className="p-veil" aria-hidden="true" />
        {typeof index === 'number' && <span className="p-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>}
        <span className="p-kind">{project.kind}</span>
        <span className="p-open" aria-hidden="true">Open project <i>↗</i></span>
      </Link>
      <div className="p-body">
        <div className="p-head">
          <h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3>
          <a className="ext mono" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} live site`}>Live ↗</a>
        </div>
        <p>{project.tagline}</p>
        <div className="p-tags">
          {project.tech.slice(0, 4).map((t) => <span className="chip" key={t}>{t}</span>)}
        </div>
      </div>
    </article>
  );
}
