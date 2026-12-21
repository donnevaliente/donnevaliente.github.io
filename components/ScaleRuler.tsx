import React from 'react';
import Link from 'next/link';
import { AXIS_TICKS, SCALES, pctOnAxis } from '@/lib/scales';

/**
 * Signature element: the research program laid on a logarithmic length axis,
 * from one ångström to one metre. Each band links to the research filtered to
 * that scale. The axis is decorative; the band links carry the meaning.
 */
export function ScaleRuler() {
  return (
    <section aria-labelledby="scale-heading" className="rounded-card bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="scale-heading" className="text-title-3 text-label">
          Ten orders of magnitude, one material system
        </h2>
        <p className="text-footnote text-label-2">Choose a scale to see the work there.</p>
      </div>

      {/* Axis */}
      <div className="relative mt-8 h-8" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-px bg-label/25" />
        {AXIS_TICKS.map((t, i) => {
          const left = pctOnAxis(t.exp);
          const edge = i === 0 ? 'translate-x-0' : i === AXIS_TICKS.length - 1 ? '-translate-x-full' : '-translate-x-1/2';
          return (
            <div key={t.exp} className="absolute top-0" style={{ left: `${left}%` }}>
              <div className={`h-2 w-px bg-label/40 ${i === AXIS_TICKS.length - 1 ? '-translate-x-full' : ''}`} />
              <span
                className={`absolute top-3 whitespace-nowrap font-mono text-caption text-label-2 ${edge} ${
                  [0, 4, 7, AXIS_TICKS.length - 1].includes(i) ? '' : 'hidden sm:block'
                }`}
              >
                {t.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bands */}
      <ul className="mt-4 space-y-2">
        {SCALES.map((s) => {
          const left = pctOnAxis(s.from);
          const width = pctOnAxis(s.to) - left;
          const alignRight = left + width / 2 > 55;
          return (
            <li key={s.slug}>
              <Link
                href={`/research?scale=${s.slug}`}
                className="group relative block rounded-xl py-2 hover:bg-label/[0.04]"
              >
                <span className="relative block h-2">
                  <span
                    className="absolute inset-y-0 rounded-full bg-accent/40 transition-colors group-hover:bg-accent"
                    style={{ left: `${left}%`, width: `${width}%` }}
                  />
                </span>
                <span
                  className={`mt-2 block ${alignRight ? 'text-right' : ''}`}
                  style={
                    alignRight
                      ? { paddingRight: `${Math.max(0, 100 - left - width)}%` }
                      : { paddingLeft: `${left}%` }
                  }
                >
                  <span className="text-subhead font-semibold text-label group-hover:text-accent">{s.label}</span>
                  <span className="ml-2 whitespace-nowrap font-mono text-caption text-label-2">{s.range}</span>
                  <span className="block text-footnote text-label-2">{s.tools}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
