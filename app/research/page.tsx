'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { SEED_PROJECTS } from '@/lib/seedData';
import type { Project } from '@/lib/types';
import { SCALES, scaleBySlug, scaleForCategory } from '@/lib/scales';
import { ProjectCard } from '@/components/ProjectCard';
import { Container, PageHeader, SegmentedControl } from '@/components/ui';

type Filter = 'all' | (typeof SCALES)[number]['slug'];

const OPTIONS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  ...SCALES.map((s) => ({ value: s.slug as Filter, label: s.label })),
];

export default function ResearchPage() {
  const [projects, setProjects] = useState<Project[]>(SEED_PROJECTS);
  const [filter, setFilter] = useState<Filter>('all');

  // Read ?scale= on load (links from the home-page ruler).
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('scale');
    if (scaleBySlug(slug)) setFilter(slug as Filter);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase.from('projects').select('*');
        if (!error && data && data.length > 0) setProjects(data as Project[]);
      } catch {
        // keep seed data
      }
    })();
  }, []);

  const changeFilter = (next: Filter) => {
    setFilter(next);
    const url = next === 'all' ? '/research' : `/research?scale=${next}`;
    window.history.replaceState(null, '', url);
  };

  // Order projects from smallest scale to largest so the list reads like the ruler.
  const order = (p: Project) => SCALES.findIndex((s) => s.category === p.category);
  const visible = projects
    .filter((p) => filter === 'all' || scaleForCategory(p.category)?.slug === filter)
    .sort((a, b) => order(a) - order(b));

  const active = scaleBySlug(filter);

  return (
    <Container className="space-y-10 pt-14 sm:pt-20">
      <PageHeader eyebrow="Research" title="From the bond to the build plate.">
        Dynamic polymers, quantum mechanics and additive manufacturing, supported by NASA, NSF and the Louisiana
        Alliance for Simulation-Guided Materials Applications (LAMDA).
      </PageHeader>

      <div className="space-y-3">
        <SegmentedControl label="Filter by length scale" options={OPTIONS} value={filter} onChange={changeFilter} />
        <p className="text-footnote text-label-2" aria-live="polite">
          {active ? (
            <>
              <span className="font-mono">{active.range}</span> · {visible.length}{' '}
              {visible.length === 1 ? 'project' : 'projects'}
            </>
          ) : (
            <>
              {visible.length} projects, smallest scale first
            </>
          )}
        </p>
      </div>

      {visible.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-card bg-surface px-6 py-16 text-center">
          <p className="text-callout font-semibold text-label">Nothing at this scale yet</p>
          <p className="mt-1 text-subhead text-label-2">New work is added as it is published.</p>
          <button
            type="button"
            onClick={() => changeFilter('all')}
            className="mt-4 text-subhead text-accent hover:underline underline-offset-4"
          >
            Show all research
          </button>
        </div>
      )}
    </Container>
  );
}
