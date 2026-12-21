import React from 'react';
import { Container, GroupedList, PageHeader, buttonClass } from '@/components/ui';

const PROFILES = [
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=GuBTPAYAAAAJ' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/obed-t-nyavor/' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0009-6711-3281' },
];

const EDUCATION = [
  {
    years: 'Fall 2025 – present',
    note: 'GPA 4.0',
    degree: 'Ph.D., Mechanical Engineering',
    school: 'Louisiana State University · Baton Rouge, LA',
    major: 'Materials Science and Engineering',
    detail: (
      <>
        Thesis: <em>Advanced Computational Modeling, Hardware Mechanical Engineering, and Polymer Synthesis to Design,
        Characterize, and Additively Manufacture Next-Generation Multifunctional Smart Polymeric Composites and
        Self-Healing Shape-Memory Polymers</em>
      </>
    ),
  },
  {
    years: 'Spring 2024 – July 2025',
    note: 'GPA 4.0',
    degree: 'Master of Engineering (M.E.)',
    school: 'Southern University and A&M College / Louisiana State University · Baton Rouge, LA',
    major: 'Materials Science and Mechanical Engineering',
    detail: (
      <>
        Thesis: <em>Development and Investigation of Starch-Based Composite for Non-Structural Applications</em>
      </>
    ),
  },
  {
    years: 'Aug 2018 – Nov 2022',
    note: 'GPA 75.95',
    degree: 'B.Sc., Materials Engineering',
    school: 'Kwame Nkrumah University of Science & Technology (KNUST) · Kumasi, Ghana',
    major: 'Materials Engineering',
    detail: (
      <>
        Capstone: <em>Investigation of Various Anthill Clays Doped with Metal Oxides for Capacitive Energy Storage</em>
      </>
    ),
  },
];

const EXPERIENCE = [
  {
    years: 'Aug 2025 – present',
    role: 'Graduate Research Assistant',
    org: 'Louisiana State University · Baton Rouge, LA',
    points: [
      'Developing a DFT model of UV-initiated crosslinking polymerization',
      'Developing molecular dynamics to explore how the extent of crosslinking shapes polymer network interactions and mechanical and thermal properties',
      'Designed an electrospinning chamber for spinning nanofiber composites as artificial muscles and actuators',
      'Investigating the effect of carbonation on the energy storage capacity of epoxies and vitrimers',
    ],
  },
  {
    years: 'Jan 2024 – Jul 2025',
    role: 'Graduate Research Assistant',
    org: 'Southern University and A&M College / Louisiana State University · Baton Rouge, LA',
    points: [
      'Designed an extrusion-based 3D printer for shape memory polymer and lunar regolith composites for lunar habitation',
      'Developed and characterized semi-conductive starch-based composites for non-structural applications, including insulation',
      'Characterized the effect of ultrasonic frequencies on the mechanical properties of shape-recoverable vitrimers',
    ],
  },
  {
    years: 'Nov 2022 – Nov 2023',
    role: 'Research Assistant',
    org: 'Kwame Nkrumah University of Science & Technology · Kumasi, Ghana',
    points: [
      'Performed failure analysis of steels, determining failure mechanisms and preventive measures',
      'Investigated charge storage mechanisms in reduced graphene oxide for electric double-layer supercapacitors',
      'Led metallurgical lab sessions for 305 juniors in the Materials and Metallurgical program',
    ],
  },
  {
    years: 'Oct 2021 – Dec 2021',
    role: 'Intern',
    org: 'Materials Engineering Laboratory, KNUST · Kumasi, Ghana',
    points: [
      'Repaired lab equipment such as muffle furnaces and wrote new operating manuals',
      'Trained students and researchers on safety and research methods',
      'Developed a five-step process that removes toxic waste from spent pot liner and converts it to about 96% pure graphite',
    ],
  },
];

const AWARDS = [
  { name: 'NSF Grant OIA-2418415', text: 'Supported research on lunar regolith composites and shape memory polymers for lunar habitation.' },
  { name: 'NSF Grant OIA-1946231', text: 'Funded development of starch-based composites and 3D printing technologies.' },
  { name: 'Louisiana Materials Design Alliance (LAMDA)', text: 'Research funding for advanced polymer composites and undergraduate mentorship.' },
  { name: 'KNUST Research Fund', text: 'Awarded GHC 40,000 (200% of the amount requested) for research on spent pot liners for supercapacitor electrodes.' },
  { name: 'CREST Fellowship, 2024 cohort', text: 'Mentored students and led outreach on global challenges through STEM.' },
  { name: 'Provost’s Honor Student (4×)', text: 'For maintaining a GPA above 3.75 at KNUST.' },
  { name: 'Most Innovative Student', text: 'Selected among 1,200 students for outstanding innovation in materials engineering.' },
  { name: 'Conference presenter', text: 'Selected to present federally funded research at IMECE 2024 and the Emerging Researchers National Conference 2025.' },
];

const AFFILIATIONS = [
  { name: 'American Society of Mechanical Engineers (ASME)', note: 'Member ID 22099754409' },
  { name: 'National Society of Black Engineers (NSBE)', note: 'Member' },
  { name: 'ASM International', note: 'Member' },
  { name: 'American Society of Welding Engineers', note: null },
  { name: 'American Composites Manufacturers Association', note: null },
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
    text: 'For the Louisiana Materials Design Alliance (NSF OIA-1946231): coordinating supercomputing allocations, multidisciplinary workshops and student mentorship across Louisiana research universities.',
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
                <p className="text-subhead text-label-2">Major: {e.major}</p>
                <p className="pt-1 text-subhead text-label-2">{e.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Experience */}
      <section aria-labelledby="experience-heading" className="space-y-6">
        <h2 id="experience-heading" className="text-title-2 text-label">
          Research experience
        </h2>
        <ol className="divide-y divide-label/10 border-y border-label/10">
          {EXPERIENCE.map((x) => (
            <li key={x.years + x.role} className="grid grid-cols-1 gap-x-8 gap-y-1 py-6 sm:grid-cols-[10rem_1fr]">
              <p className="font-mono text-footnote text-label-2">{x.years}</p>
              <div className="max-w-prose space-y-1">
                <h3 className="text-callout font-semibold text-label">{x.role}</h3>
                <p className="text-subhead text-label-2">{x.org}</p>
                <ul className="list-disc space-y-1 pl-5 pt-2 text-subhead text-label-2 marker:text-label-2/60">
                  {x.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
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
      {/* Awards and affiliations */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <section aria-labelledby="awards-heading" className="space-y-6 lg:col-span-7">
          <h2 id="awards-heading" className="text-title-2 text-label">
            Awards, funding &amp; grants
          </h2>
          <GroupedList>
            {AWARDS.map((a) => (
              <li key={a.name} className="px-4 py-3.5">
                <p className="text-subhead font-semibold text-label">{a.name}</p>
                <p className="text-subhead text-label-2">{a.text}</p>
              </li>
            ))}
          </GroupedList>
        </section>
        <section aria-labelledby="affiliations-heading" className="space-y-6 lg:col-span-5">
          <h2 id="affiliations-heading" className="text-title-2 text-label">
            Professional affiliations
          </h2>
          <GroupedList>
            {AFFILIATIONS.map((a) => (
              <li key={a.name} className="px-4 py-3.5">
                <p className="text-subhead text-label">{a.name}</p>
                {a.note && <p className="font-mono text-footnote text-label-2">{a.note}</p>}
              </li>
            ))}
          </GroupedList>
        </section>
      </div>
    </Container>
  );
}
