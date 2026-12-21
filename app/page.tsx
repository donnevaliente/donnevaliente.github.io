import React from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { SEED_PROJECTS, SEED_NEWS } from '@/lib/seedData';
import type { Project, NewsItem } from '@/lib/types';
import { ProjectCard } from '@/components/ProjectCard';
import { ScaleRuler } from '@/components/ScaleRuler';
import { SoftwareSection } from '@/components/SoftwareSection';
import { Container, SectionHeader, buttonClass } from '@/components/ui';

export const revalidate = 60;

async function getFeaturedProjects(): Promise<Project[]> {
  try {
    const { data, error } = await supabase.from('projects').select('*').eq('is_featured', true).limit(3);
    if (error || !data || data.length === 0) {
      return SEED_PROJECTS.filter((p) => p.is_featured).slice(0, 3);
    }
    return data as Project[];
  } catch {
    return SEED_PROJECTS.filter((p) => p.is_featured).slice(0, 3);
  }
}

async function getLatestNews(): Promise<NewsItem[]> {
  try {
    const { data, error } = await supabase.from('news').select('*').order('date', { ascending: false }).limit(4);
    if (error || !data || data.length === 0) {
      return SEED_NEWS.slice(0, 4);
    }
    return data as NewsItem[];
  } catch {
    return SEED_NEWS.slice(0, 4);
  }
}

function formatDate(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

const FACTS = [
  { term: 'Program', detail: 'Ph.D., Mechanical Engineering, LSU' },
  { term: 'Funding', detail: 'NSF OIA-2418415 · OIA-1946231 (LAMDA)' },
  { term: 'Venture', detail: 'Founder, A2MD' },
  { term: 'Standing', detail: '4.0 GPA, Ph.D. and M.E.' },
];

const PROFILES = [
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=GuBTPAYAAAAJ' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/obed-t-nyavor/' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0009-6711-3281' },
];

const A2MD_POINTS = [
  { term: 'Process', detail: '50–60 wt% lunar regolith slurry extrusion' },
  { term: 'Programs', detail: 'NASA Moon-to-Mars (LI-7) and commercial ISRU' },
  { term: 'Model', detail: 'SBIR/STTR plus B2B consulting' },
  { term: 'Launch', detail: 'Commercial target, 2030' },
];

export default async function HomePage() {
  const [featuredProjects, latestNews] = await Promise.all([getFeaturedProjects(), getLatestNews()]);

  return (
    <div className="space-y-24 sm:space-y-32">
      {/* Introduction */}
      <Container className="pt-14 sm:pt-24">
        <div className="max-w-4xl">
          <p className="text-callout font-semibold text-label">Obed Tawiah Nyavor</p>
          <h1 className="mt-3 text-display text-label">
            Bridging quantum kinetics and extreme additive manufacturing.
          </h1>
          <p className="mt-6 max-w-prose text-lead text-label-2">
            Doctoral researcher in Mechanical Engineering at Louisiana State University and founder of A2MD. I design
            associative vitrimer composites, print 50–60 wt% lunar regolith for NASA Moon-to-Mars, and build
            electrospun artificial muscles.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/research" className={buttonClass('filled')}>
              Explore research
            </Link>
            <a href="/cv.pdf" download className={buttonClass('tinted')}>
              Download CV
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-subhead" aria-label="Profiles">
            {PROFILES.map((p) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline underline-offset-4"
                >
                  {p.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* Signature: length-scale ruler, then the facts it rests on */}
      <Container className="space-y-6">
        <ScaleRuler />
        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-card bg-label/10 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((f) => (
            <div key={f.term} className="bg-surface px-6 py-5">
              <dt className="text-footnote text-label-2">{f.term}</dt>
              <dd className="mt-1 text-subhead font-medium text-label">{f.detail}</dd>
            </div>
          ))}
        </dl>
      </Container>

      {/* Featured research */}
      <Container className="space-y-8">
        <SectionHeader title="Featured research" action={{ href: '/research', label: 'All research' }} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>

      {/* Software */}
      <Container>
        <SoftwareSection />
      </Container>

      {/* A2MD */}
      <Container>
        <section
          aria-labelledby="a2md-heading"
          className="grid grid-cols-1 gap-10 rounded-card bg-surface p-6 sm:p-10 lg:grid-cols-12"
        >
          <div className="space-y-4 lg:col-span-7">
            <p className="text-subhead font-medium text-label-2">Venture</p>
            <h2 id="a2md-heading" className="text-title-2 text-label">
              A2MD closes the lab-to-fab gap.
            </h2>
            <p className="text-body text-label-2">
              New chemistries often fail at manufacturing scale-up. Advanced Autonomous Materials, Manufacturing and
              Design pairs predictive computational design (MGI, ORCA DFT, LAMMPS MD) with purpose-built process
              hardware, so a formulation and the machine that prints it are designed together.
            </p>
            <Link href="/about#a2md" className={buttonClass('plain', 'small') + ' -ml-3.5'}>
              Read the venture strategy <span aria-hidden="true">›</span>
            </Link>
          </div>
          <dl className="divide-y divide-label/10 lg:col-span-5">
            {A2MD_POINTS.map((p) => (
              <div key={p.term} className="flex items-baseline justify-between gap-6 py-3.5 first:pt-0 last:pb-0">
                <dt className="text-subhead text-label-2">{p.term}</dt>
                <dd className="text-right text-subhead font-medium text-label">{p.detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>

      {/* News */}
      <Container className="space-y-8">
        <SectionHeader title="Latest news" />
        <ol className="divide-y divide-label/10 border-y border-label/10">
          {latestNews.map((item) => (
            <li key={item.id} className="grid grid-cols-1 gap-x-8 gap-y-1 py-6 sm:grid-cols-[9rem_1fr]">
              <div className="text-footnote text-label-2">
                <time dateTime={item.date} className="font-mono">
                  {formatDate(item.date)}
                </time>
                <span className="block">{item.category}</span>
              </div>
              <div className="max-w-prose">
                <h3 className="text-callout font-semibold text-label">{item.title}</h3>
                <p className="mt-1 text-subhead text-label-2">{item.description}</p>
                {item.external_url && (
                  <a
                    href={item.external_url}
                    target={item.external_url.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-subhead text-accent hover:underline underline-offset-4"
                  >
                    Read more <span aria-hidden="true">{item.external_url.startsWith('http') ? '↗' : '›'}</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </div>
  );
}
