import React from 'react';
import { Container, PageHeader } from '@/components/ui';
import { SoftwareSection } from '@/components/SoftwareSection';

interface ArsenalTool {
  name: string;
  focus: string;
  description: string;
  badge: string;
}

const COMPUTATIONAL_TOOLS: ArsenalTool[] = [
  {
    name: 'ORCA 5.0 / 6.0',
    focus: 'DLPNO-CCSD(T), NEB, Reaction Kinetics',
    description: 'Quantum chemical calculations investigating UV-initiated radical polymerization, transesterification activation barriers, and transition-state geometries.',
    badge: 'DFT & Ab-Initio',
  },
  {
    name: 'LAMMPS',
    focus: 'AIMD, ReaxFF, Coarse-Grained MD',
    description: 'Mesoscale polymer physics simulations evaluating shape-memory entropic recovery, stress relaxation, and bond topological exchanges.',
    badge: 'Molecular Dynamics',
  },
  {
    name: 'VASP & Gaussian',
    focus: 'Periodic Band Structures & Gas-Phase Thermochemistry',
    description: 'Investigating crystal surface adsorption of vitrimer monomers on lunar regolith mineral facets (anorthite, basalt).',
    badge: 'Solid State DFT',
  },
  {
    name: 'VESTA & Avogadro',
    focus: 'Structural Crystallography & Molecular Visualization',
    description: 'Visualizing unit cells, bond length distortions, and high-dimensional reaction pathways for publications and conferences.',
    badge: 'Visualization',
  },
];

const EXPERIMENTAL_HARDWARE: ArsenalTool[] = [
  {
    name: 'Custom High-Shear 3D Extrusion Printer',
    focus: 'Arduino Mega Integrated // Dual-Zone Heated Barrel',
    description: 'Custom-built direct ink writing (DIW) system designed specifically for highly viscous regolith thermoset composites and dynamic vitrimer filaments.',
    badge: 'Additive Hardware',
  },
  {
    name: 'Dynamic Mechanical Analyzer (DMA / TA Instruments)',
    focus: 'Temperature Sweeps (-100C to 300C) // Frequency Response',
    description: 'Characterization of storage modulus (E-prime), loss modulus (E-double-prime), glass transition temperatures (Tg), and rubbery plateau behavior.',
    badge: 'Thermomechanics',
  },
  {
    name: 'Rotational Rheometer (DHR-2)',
    focus: 'Stress Relaxation & Oscillatory Shear',
    description: 'Determining topological network reorganization rates, Arrhenius activation energies, and vitrimer topology freezing temperatures (Tv).',
    badge: 'Rheology',
  },
  {
    name: 'FE-SEM / EDS & EBSD',
    focus: 'High-Resolution Micrographs & Elemental Mapping',
    description: 'Surface topology analysis, fracture surface inspection, and filler-matrix interface validation for lunar regolith composites.',
    badge: 'Microscopy',
  },
  {
    name: 'TGA & DSC Testing Suite',
    focus: 'Thermogravimetric & Heat Flow Analysis',
    description: 'Evaluating decomposition profiles under nitrogen/air atmospheres and polymer crystallization enthalpies.',
    badge: 'Thermal Characterization',
  },
  {
    name: 'MTS Mechanical Universal Test System',
    focus: 'Tensile, 3-Point Bending & Cyclic Fatigue',
    description: 'Measurement of ultimate tensile strength, fracture toughness, and shape-memory cyclic repeatability.',
    badge: 'Mechanical Testing',
  },
];

function ToolList({ id, title, intro, tools }: { id: string; title: string; intro: string; tools: ArsenalTool[] }) {
  return (
    <section aria-labelledby={id} className="space-y-5">
      <div className="max-w-prose space-y-2">
        <h2 id={id} className="text-title-2 text-label">
          {title}
        </h2>
        <p className="text-callout text-label-2">{intro}</p>
      </div>
      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-card bg-label/10 md:grid-cols-2">
        {tools.map((tool) => (
          <li key={tool.name} className="space-y-2 bg-surface p-6">
            <p className="text-footnote text-label-2">{tool.badge}</p>
            <h3 className="text-title-3 text-label">{tool.name}</h3>
            <p className="font-mono text-footnote text-accent">{tool.focus}</p>
            <p className="text-subhead text-label-2">{tool.description}</p>
          </li>
        ))}
        {tools.length % 2 === 1 && <li className="hidden bg-surface md:block" aria-hidden="true" />}
      </ul>
    </section>
  );
}

export default function ArsenalPage() {
  return (
    <Container className="space-y-20 pt-14 sm:pt-20">
      <PageHeader eyebrow="Arsenal" title="Simulation codes and lab instruments.">
        A coupled experimental and computational practice: supercomputing simulation (LAMMPS, ORCA) alongside
        precision materials characterization.
      </PageHeader>

      <ToolList
        id="computational"
        title="Computational"
        intro="Codes for quantum chemistry, molecular dynamics and visualization."
        tools={COMPUTATIONAL_TOOLS}
      />

      <SoftwareSection />

      <ToolList
        id="experimental"
        title="Experimental"
        intro="Custom additive hardware and the characterization suite behind it."
        tools={EXPERIMENTAL_HARDWARE}
      />
    </Container>
  );
}
