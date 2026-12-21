import type { ProjectCategory } from './types';

/**
 * Each research category sits at the physical length scale it works at.
 * `from` / `to` are base-10 exponents in metres (−10 = 1 Å, 0 = 1 m).
 * This drives the length-scale ruler on the home page, the research filter
 * order, and the scale eyebrow on every project.
 */
export interface Scale {
  slug: string;
  category: ProjectCategory;
  label: string;
  range: string;
  tools: string;
  from: number;
  to: number;
}

export const SCALES: Scale[] = [
  {
    slug: 'molecular',
    category: 'Molecular Dynamics & DFT',
    label: 'Quantum & molecular',
    range: '1 Å – 100 nm',
    tools: 'DFT · molecular dynamics',
    from: -10,
    to: -7,
  },
  {
    slug: 'networks',
    category: 'Vitrimers & Smart Polymers',
    label: 'Dynamic networks',
    range: '10 nm – 10 µm',
    tools: 'Vitrimers · rheology',
    from: -8,
    to: -5,
  },
  {
    slug: 'composites',
    category: 'Biopolymers & Composites',
    label: 'Fibers & composites',
    range: '1 µm – 1 mm',
    tools: 'Electrospinning · fillers',
    from: -6,
    to: -3,
  },
  {
    slug: 'structures',
    category: 'Additive Manufacturing & Hardware',
    label: 'Printed structures',
    range: '1 mm – 1 m',
    tools: 'Extrusion · custom hardware',
    from: -3,
    to: 0,
  },
];

export const SCALE_MIN = -10;
export const SCALE_MAX = 0;

export const AXIS_TICKS: { exp: number; label: string }[] = [
  { exp: -10, label: '1 Å' },
  { exp: -9, label: '1 nm' },
  { exp: -8, label: '10 nm' },
  { exp: -7, label: '100 nm' },
  { exp: -6, label: '1 µm' },
  { exp: -5, label: '10 µm' },
  { exp: -4, label: '100 µm' },
  { exp: -3, label: '1 mm' },
  { exp: -2, label: '1 cm' },
  { exp: -1, label: '10 cm' },
  { exp: 0, label: '1 m' },
];

export function scaleForCategory(category: string): Scale | undefined {
  return SCALES.find((s) => s.category === category);
}

export function scaleBySlug(slug: string | null | undefined): Scale | undefined {
  return SCALES.find((s) => s.slug === slug);
}

export function pctOnAxis(exp: number): number {
  return ((exp - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
}
