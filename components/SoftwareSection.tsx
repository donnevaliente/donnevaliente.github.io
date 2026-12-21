import React from 'react';
import { SectionHeader } from '@/components/ui';

const SOFTWARE = [
  {
    name: 'MACE-RxN',
    scale: '1 Å – 100 nm',
    status: 'Open source · MIT',
    description:
      'A MACE-OFF machine-learning interatomic potential fine-tuned on DFT reaction data, so molecular dynamics can follow bond-forming crosslinking chemistry in dynamic polymer networks at near-DFT accuracy.',
    href: 'https://github.com/donnevaliente/MACE-RxN',
    cta: 'View the final model on GitHub',
  },
  {
    name: 'Molforge',
    scale: '1 nm – 100 nm',
    status: 'Coming soon',
    description:
      'A toolkit for building, running and analyzing polymer simulations, from structure and force field setup through protocol and results, in one reproducible project.',
    href: null,
    cta: null,
  },
];

export function SoftwareSection() {
  return (
    <section aria-labelledby="software-heading" className="space-y-8">
      <SectionHeader id="software-heading" title="Software" />
      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {SOFTWARE.map((s) => (
          <li key={s.name} className="flex flex-col rounded-card bg-surface p-6">
            <p className="flex flex-wrap items-baseline gap-x-2 text-footnote text-label-2">
              <span className="font-mono text-accent">{s.scale}</span>
              <span>{s.status}</span>
            </p>
            <h3 className="mt-3 text-title-3 text-label">{s.name}</h3>
            <p className="mt-3 flex-1 text-subhead text-label-2">{s.description}</p>
            {s.href ? (
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 text-subhead font-medium text-accent hover:underline underline-offset-4"
              >
                {s.cta} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <p className="mt-5 text-subhead text-label-2">In development. Check back soon.</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
