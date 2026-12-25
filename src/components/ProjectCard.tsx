import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/site';

/** One row in the project index on /projects. */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="p-row">
      <Link href={`/projects/${project.slug}`} className="p-thumb" aria-label={`${project.name} project`}>
        <Image
          src={project.shot}
          alt={`${project.name} screenshot`}
          fill
          sizes="(max-width: 680px) 92px, 188px"
        />
      </Link>
      <div className="p-info">
        <span className="p-idx" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <div>
          <h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3>
          <p>{project.tagline}</p>
        </div>
      </div>
      <span className="p-kind-txt">{project.kind}</span>
      <span className="p-tech-txt">{project.tech.slice(0, 3).join(', ')}</span>
      <a className="p-go" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} live site`}>Live ↗</a>
    </article>
  );
}
