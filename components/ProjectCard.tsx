import React from 'react';
import Link from 'next/link';
import type { Project } from '@/lib/types';
import { scaleForCategory } from '@/lib/scales';

export function ProjectCard({ project }: { project: Project }) {
  const scale = scaleForCategory(project.category);

  return (
    <article className="group relative flex flex-col rounded-card bg-surface p-6 transition-shadow focus-within:ring-2 focus-within:ring-accent hover:shadow-[0_8px_30px_rgb(0_0_0/0.08)]">
      <p className="flex flex-wrap items-baseline gap-x-2 text-footnote text-label-2">
        {scale && <span className="font-mono text-accent">{scale.range}</span>}
        <span>{scale?.label ?? project.category}</span>
      </p>

      <h3 className="mt-3 text-title-3 text-label">
        <Link href={`/research/${project.slug}`} className="focus:outline-none">
          <span className="absolute inset-0 rounded-card" aria-hidden="true" />
          {project.title}
        </Link>
      </h3>

      <p className="mt-3 line-clamp-4 flex-1 text-subhead text-label-2">{project.summary}</p>

      <p className="mt-5 text-subhead font-medium text-accent" aria-hidden="true">
        Read more <span className="inline-block transition-transform group-hover:translate-x-0.5">›</span>
      </p>
    </article>
  );
}
