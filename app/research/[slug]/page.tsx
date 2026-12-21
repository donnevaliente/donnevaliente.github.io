import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { SEED_PROJECTS } from '@/lib/seedData';
import type { Project } from '@/lib/types';
import { scaleForCategory } from '@/lib/scales';
import { Markdown } from '@/lib/markdown';
import { Container, GroupedList } from '@/components/ui';

interface ProjectSlugProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const { data } = await (supabase.from('projects') as any).select('slug');
    if (data && data.length > 0) {
      return data.map((p: any) => ({ slug: String(p.slug) }));
    }
  } catch {
    // fall back to seed data
  }
  return SEED_PROJECTS.map((p) => ({ slug: p.slug }));
}

async function getProject(slug: string): Promise<Project | null> {
  try {
    const { data, error } = await supabase.from('projects').select('*').eq('slug', slug).single();
    if (!error && data) return data as Project;
  } catch {
    // fall back to seed data
  }
  return SEED_PROJECTS.find((p) => p.slug === slug) || null;
}

const SPEC_LABELS: [keyof NonNullable<Project['computational_specs']>, string][] = [
  ['engine', 'Engine'],
  ['dft_functional', 'Functional'],
  ['basis_set', 'Basis set'],
  ['md_ensemble', 'Ensemble'],
  ['simulation_duration', 'Duration'],
  ['hardware', 'Hardware'],
];

export default async function ProjectDetailPage({ params }: ProjectSlugProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const scale = scaleForCategory(project.category);
  const specs = SPEC_LABELS.filter(([key]) => project.computational_specs?.[key]);
  const hasAside = specs.length > 0 || (project.methodologies?.length ?? 0) > 0;

  return (
    <Container className="pt-8 sm:pt-12">
      <Link
        href={scale ? `/research?scale=${scale.slug}` : '/research'}
        className="-ml-1.5 inline-flex min-h-[44px] items-center text-callout text-accent hover:underline underline-offset-4"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        Research
      </Link>

      <article className="mt-6">
        <header className="max-w-4xl space-y-5">
          <p className="flex flex-wrap items-baseline gap-x-2 text-subhead text-label-2">
            {scale && <span className="font-mono text-accent">{scale.range}</span>}
            <span>{scale?.label ?? project.category}</span>
          </p>
          <h1 className="text-title-1 text-label">{project.title}</h1>
          <p className="max-w-prose text-lead text-label-2">{project.summary}</p>
        </header>

        <div className={`mt-14 grid grid-cols-1 gap-12 ${hasAside ? 'lg:grid-cols-[minmax(0,1fr)_20rem]' : ''}`}>
          <div className="max-w-prose text-body text-label/85">
            <Markdown source={project.content} />
          </div>

          {hasAside && (
            <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
              {specs.length > 0 && (
                <section aria-labelledby="specs-heading">
                  <h2 id="specs-heading" className="mb-2 px-4 text-footnote font-medium text-label-2">
                    Simulation parameters
                  </h2>
                  <GroupedList>
                    {specs.map(([key, label]) => (
                      <li key={key} className="flex items-baseline justify-between gap-4 px-4 py-3">
                        <span className="text-subhead text-label-2">{label}</span>
                        <span className="text-right font-mono text-footnote text-label">
                          {project.computational_specs?.[key]}
                        </span>
                      </li>
                    ))}
                  </GroupedList>
                </section>
              )}

              {project.methodologies && project.methodologies.length > 0 && (
                <section aria-labelledby="methods-heading">
                  <h2 id="methods-heading" className="mb-2 px-4 text-footnote font-medium text-label-2">
                    Methods
                  </h2>
                  <GroupedList>
                    {project.methodologies.map((m) => (
                      <li key={m} className="px-4 py-3 text-subhead text-label">
                        {m}
                      </li>
                    ))}
                  </GroupedList>
                </section>
              )}
            </aside>
          )}
        </div>

        {project.tags && project.tags.length > 0 && (
          <footer className="mt-16 border-t border-label/10 pt-6">
            <h2 className="sr-only">Topics</h2>
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full bg-label/[0.06] px-3 py-1 text-footnote text-label-2">
                  {tag}
                </li>
              ))}
            </ul>
          </footer>
        )}
      </article>
    </Container>
  );
}
