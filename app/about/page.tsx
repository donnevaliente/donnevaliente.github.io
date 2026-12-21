import React from 'react';
import { Container, GroupedList, PageHeader, buttonClass } from '@/components/ui';

const PROFILES = [
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=GuBTPAYAAAAJ' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/obed-t-nyavor/' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0009-6711-3281' },
];

const EDUCATION = [
  {
    years: '2025 – present',
    note: 'GPA 4.0 / 4.0',
    degree: 'Ph.D., Mechanical Engineering (Materials Science track)',
    school: 'Louisiana State University, Baton Rouge, LA',
    detail: (
      <>
        Dissertation: <em>Artificial muscles and multi-stimuli actuators via electrospinning and computational
        modeling</em>. Couples ORCA density functional theory with LAMMPS molecular dynamics and experimental
        rheology.
      </>
    ),
  },
  {
    years: '2024 – 2025',
    note: 'GPA 4.0 / 4.0',
    degree: 'M.E., Materials Science & Mechanical Engineering',
    school: 'Southern University and A&M College / LSU joint framework',
    detail: (
      <>
        High-solids extrusion additive manufacturing of regolith-filled shape memory vitrimer composites. Supported
        under NSF OIA-2418415 and OIA-1946231 (LAMDA).
      </>
    ),
  },
  {
    years: '2018 – 2022',
    note: null,
    degree: 'B.Sc., Materials Engineering',
    school: 'Kwame Nkrumah University of Science and Technology (KNUST)',
    detail: <>Bio-derived starches, natural mineral clays and capacitive dielectric charge dissipation.</>,
  },
];

const ROADMAP = [
  {
    phase: 'Phase 1',
    years: '2025–2026',
    text: 'IP protection, 60 wt% regolith-vitrimer validation, NASA/DoD SBIR Phase I proposals.',
  },
  {
    phase: 'Phase 2',
    years: '2027–2029',
    text: 'SBIR Phase II pilot demonstrations and B2B predictive engineering consulting.',
  },
  {
    phase: 'Phase 3',
    years: '2030',
    text: 'Operational deployment of autonomous manufacturing suites for lunar and terrestrial infrastructure.',
  },
];

const HARDWARE = [
  {
    kind: 'Custom additive system',
    name: 'Arduino-integrated high-solids 3D printer',
    text: 'A direct ink writing printhead with closed-loop Arduino Mega/PLC control, a high-torque dual-drive stepper system and heated barrel zones that extrude 50–60 wt% lunar regolith vitrimer slurries.',
  },
  {
    kind: 'Custom environmental chamber',
    name: 'Nanofiber electrospinning apparatus',
    text: 'A sealed electrospinning chamber with real-time relative humidity control (<15%) and precision high-voltage regulation (up to 25 kV) for aligned, responsive artificial muscle myofibrils.',
  },
];

const LEADERSHIP = [
  {
    name: 'LAMDA Graduate Student Liaison',
    text: 'For the Louisiana Alliance for Simulation-Guided Materials Applications (NSF OIA-1946231): coordinating supercomputing allocations, multidisciplinary workshops and student mentorship across Louisiana research universities.',
  },
  {
    name: 'Gallup Certified Strategic Leader',
    text: 'Applying structured ideation, execution and analytical rigor to cross-functional research teams, grant administration and commercialization partnerships.',
  },
];

export default function AboutPage() {
  return (
    <Container className="space-y-24 pt-14 sm:pt-20">
      <div className="space-y-8">
        <PageHeader eyebrow="Doctoral researcher · Founder, A2MD" title="Obed Tawiah Nyavor">
          I am a doctoral researcher in the Department of Mechanical & Industrial Engineering at Louisiana State
          University and founder of A2MD (Advanced Autonomous Materials, Manufacturing and Design). My work covers the
          predictive kinetics of dynamic covalent networks (vitrimers), multiscale DFT/MD modeling, and robotic additive
          manufacturing of extreme-environment composites for terrestrial sustainability and lunar habitation.
        </PageHeader>

        <div className="flex flex-wrap items-center gap-3">
          <a href="/cv.pdf" download className={buttonClass('filled')}>
            Download CV (PDF)
          </a>
          {PROFILES.map((p) => (
            <a
              key={p.href}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass('plain')}
            >
              {p.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <p className="text-footnote text-label-2">
          ORCID <span className="font-mono">0009-0009-6711-3281</span> · ASME member{' '}
          <span className="font-mono">22099754409</span>
        </p>
      </div>

      {/* A2MD */}
      <section id="a2md" aria-labelledby="a2md-heading" className="scroll-mt-24 space-y-8">
        <div className="max-w-prose space-y-2">
          <p className="text-subhead font-medium text-label-2">Venture</p>
          <h2 id="a2md-heading" className="text-title-2 text-label">
            A2MD: Advanced Autonomous Materials, Manufacturing and Design
          </h2>
          <p className="text-callout text-label-2">
            Bridging the lab-to-fab gap in advanced composites and extreme manufacturing.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="space-y-3 rounded-card bg-surface p-6 text-subhead text-label-2">
            <h3 className="text-callout font-semibold text-label">The problem</h3>
            <p>
              Breakthrough polymers, self-healing vitrimers and multi-stimuli responsive materials often fail at
              commercial scale-up. Conventional equipment can&apos;t handle extreme solid loadings (50–75 wt%),
              non-Newtonian shear thinning or non-equilibrium crosslinking kinetics.
            </p>
            <p>
              Lab chemists lack custom industrial hardware, and equipment makers design for legacy thermoplastics and
              thermosets.
            </p>
          </div>
          <div className="space-y-3 rounded-card bg-surface p-6 text-subhead text-label-2">
            <h3 className="text-callout font-semibold text-label">The approach</h3>
            <p>
              A2MD integrates predictive computational modeling (Materials Genome Initiative, ORCA DFT, LAMMPS MD) with
              purpose-built automated process hardware, formulating dynamic polymer slurries alongside the
              micro-extrusion systems that print them, in atmosphere or vacuum.
            </p>
            <p>
              <span className="font-semibold text-label">Beachhead:</span> lunar and orbital in-situ resource
              utilization, printing 50–60 wt% regolith vitrimer composites for NASA Moon-to-Mars (LI-7) and commercial
              spaceflight primes.
            </p>
          </div>
        </div>

        <div>
          <h3 className="mb-2 px-4 text-footnote font-medium text-label-2">Commercialization roadmap</h3>
          <GroupedList>
            {ROADMAP.map((r) => (
              <li key={r.phase} className="grid grid-cols-1 gap-x-6 gap-y-1 px-4 py-4 sm:grid-cols-[10rem_1fr]">
                <p className="text-subhead font-semibold text-label">
                  {r.phase} <span className="ml-1 font-mono font-normal text-label-2">{r.years}</span>
                </p>
                <p className="text-subhead text-label-2">{r.text}</p>
              </li>
            ))}
          </GroupedList>
        </div>
      </section>

      {/* Education */}
      <section aria-labelledby="education-heading" className="space-y-6">
        <h2 id="education-heading" className="text-title-2 text-label">
          Education
        </h2>
        <ol className="divide-y divide-label/10 border-y border-label/10">
          {EDUCATION.map((e) => (
            <li key={e.degree} className="grid grid-cols-1 gap-x-8 gap-y-1 py-6 sm:grid-cols-[10rem_1fr]">
              <div className="text-footnote text-label-2">
                <p className="font-mono">{e.years}</p>
                {e.note && <p>{e.note}</p>}
              </div>
              <div className="max-w-prose space-y-1">
                <h3 className="text-callout font-semibold text-label">{e.degree}</h3>
                <p className="text-subhead text-label-2">{e.school}</p>
                <p className="pt-1 text-subhead text-label-2">{e.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Hardware */}
      <section aria-labelledby="hardware-heading" className="space-y-6">
        <h2 id="hardware-heading" className="text-title-2 text-label">
          Hardware built in the lab
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {HARDWARE.map((h) => (
            <div key={h.name} className="space-y-2 rounded-card bg-surface p-6">
              <p className="text-footnote text-label-2">{h.kind}</p>
              <h3 className="text-title-3 text-label">{h.name}</h3>
              <p className="text-subhead text-label-2">{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section aria-labelledby="leadership-heading" className="space-y-6">
        <h2 id="leadership-heading" className="text-title-2 text-label">
          Leadership
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {LEADERSHIP.map((l) => (
            <div key={l.name} className="space-y-2 rounded-card bg-surface p-6">
              <h3 className="text-callout font-semibold text-label">{l.name}</h3>
              <p className="text-subhead text-label-2">{l.text}</p>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
