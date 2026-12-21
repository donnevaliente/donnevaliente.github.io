'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { SEED_PUBLICATIONS } from '@/lib/seedData';
import type { Publication } from '@/lib/types';
import { BibtexModal } from '@/components/BibtexModal';
import { Container, PageHeader, SegmentedControl, buttonClass } from '@/components/ui';

type Filter = 'all' | 'articles' | 'patents' | 'presentations';

const OPTIONS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'articles', label: 'Articles' },
  { value: 'patents', label: 'Patents' },
  { value: 'presentations', label: 'Presentations' },
];

function kindOf(pub: Publication): Exclude<Filter, 'all'> | 'other' {
  const t = String(pub.pub_type).toLowerCase();
  if (t === 'journal' || t === 'preprint' || t.includes('article') || t.includes('peer')) return 'articles';
  if (t.includes('patent') || t.includes('invention')) return 'patents';
  if (t.includes('conference') || t.includes('proceeding')) return 'presentations';
  return 'other';
}

const KIND_LABEL: Record<string, string> = {
  articles: 'Journal article',
  patents: 'Patent disclosure',
  presentations: 'Conference presentation',
  other: 'Preprint',
};

function Authors({ authors }: { authors: string[] }) {
  return (
    <>
      {authors.map((a, i) => (
        <React.Fragment key={`${a}-${i}`}>
          {i > 0 && ', '}
          {/nyavor/i.test(a) ? <span className="font-semibold text-label">{a}</span> : a}
        </React.Fragment>
      ))}
    </>
  );
}

export default function PublicationsPage() {
  const [publications, setPublications] = useState<Publication[]>(SEED_PUBLICATIONS);
  const [filter, setFilter] = useState<Filter>('all');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [citing, setCiting] = useState<Publication | null>(null);
  const citeTrigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase.from('publications').select('*').order('year', { ascending: false });
        if (!error && data && data.length > 0) setPublications(data as Publication[]);
      } catch {
        // keep seed data
      }
    })();
  }, []);

  const visible = publications
    .filter((p) => filter === 'all' || kindOf(p) === filter)
    .sort((a, b) => b.year - a.year);

  return (
    <Container className="space-y-10 pt-14 sm:pt-20">
      <PageHeader eyebrow="Publications" title="Papers, patents and talks.">
        Machine-learning force fields for reactive polymer networks, regolith vitrimer composites for lunar
        construction, and biodegradable starch composites, with collaborators at LSU, Southern University and KNUST.
        <span className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-subhead">
          <a
            href="https://scholar.google.com/citations?user=GuBTPAYAAAAJ"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline underline-offset-4"
          >
            Google Scholar <span aria-hidden="true">↗</span>
          </a>
          <span>
            ORCID <span className="font-mono">0009-0009-6711-3281</span>
          </span>
        </span>
      </PageHeader>

      <SegmentedControl label="Filter by type" options={OPTIONS} value={filter} onChange={setFilter} />

      {visible.length === 0 ? (
        <p className="rounded-card bg-surface px-6 py-12 text-center text-subhead text-label-2">
          No publications of this type yet.
        </p>
      ) : (
        <ol className="overflow-hidden rounded-card bg-surface divide-y divide-label/10">
          {visible.map((pub) => {
            const isOpen = !!expanded[pub.id];
            const abstractId = `abstract-${pub.id}`;
            const doiHref = pub.doi?.startsWith('10.') ? `https://doi.org/${pub.doi}` : undefined;

            return (
              <li key={pub.id} className="grid grid-cols-1 gap-x-8 gap-y-2 p-6 sm:grid-cols-[4rem_1fr]">
                <p className="font-mono text-subhead text-label-2">{pub.year}</p>

                <article className="min-w-0 space-y-2">
                  <p className="flex flex-wrap items-center gap-x-3 text-footnote text-label-2">
                    <span>{KIND_LABEL[kindOf(pub)]}</span>
                    {pub.status && (
                      <span className="rounded-full bg-label/[0.06] px-2 py-0.5 font-medium text-label">
                        {pub.status}
                      </span>
                    )}
                    {pub.is_highlighted && (
                      <span className="inline-flex items-center gap-1 text-accent">
                        <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        Featured
                      </span>
                    )}
                  </p>
                  <h2 className="text-title-3 text-label">{pub.title}</h2>
                  <p className="text-subhead text-label-2">
                    <Authors authors={pub.authors} />
                  </p>
                  <p className="text-subhead italic text-label-2">{pub.venue}</p>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    {pub.abstract && (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={abstractId}
                        onClick={() => setExpanded((s) => ({ ...s, [pub.id]: !s[pub.id] }))}
                        className={buttonClass('tinted', 'small')}
                      >
                        Abstract
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                    {kindOf(pub) !== 'presentations' && (
                    <button
                      type="button"
                      onClick={(e) => {
                        citeTrigger.current = e.currentTarget;
                        setCiting(pub);
                      }}
                      className={buttonClass('tinted', 'small')}
                    >
                      Cite
                    </button>
                    )}
                    {pub.doi &&
                      (doiHref ? (
                        <a
                          href={doiHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={buttonClass('plain', 'small')}
                        >
                          <span className="font-mono">{pub.doi}</span> <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <span className="px-3.5 font-mono text-footnote text-label-2">{pub.doi}</span>
                      ))}
                  </div>

                  {isOpen && pub.abstract && (
                    <p id={abstractId} className="max-w-prose pt-3 text-subhead text-label/85">
                      {pub.abstract}
                    </p>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      )}

      <BibtexModal
        isOpen={!!citing}
        publication={citing}
        onClose={() => {
          setCiting(null);
          citeTrigger.current?.focus();
        }}
      />
    </Container>
  );
}
