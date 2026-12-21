import type { Project, Publication, NewsItem } from './types';

export const SEED_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    slug: 'lunar-regolith-vitrimer-3d-printing',
    title: 'Extrusion Additive Manufacturing of Regolith-Filled Shape Memory Vitrimer Composites',
    category: 'Additive Manufacturing & Hardware',
    summary: 'Direct ink writing of 50–60 wt% lunar regolith simulant bound by dynamic covalent polymer networks (vitrimers). Custom Arduino-integrated high-solids extruder developed for NASA Moon-to-Mars (LI-7) in-situ construction.',
    content: `### Executive Overview
In-situ resource utilization (ISRU) for permanent lunar habitats demands materials that survive extreme thermal cycling (-130°C to +120°C) while utilizing indigenous materials. This research pioneers an extrusion-based additive manufacturing pipeline processing 50–60 wt% lunar regolith simulant bound by dynamic covalent epoxy vitrimers.

### Hardware & Additive Processing Architecture
- **Hardware Integration:** Custom Arduino Mega/PLC-controlled high-torque stepper extrusion printhead with closed-loop dual-zone barrel heating.
- **Feedstock Formulation:** JSC-1A lunar regolith simulant homogeneously dispersed into associative transesterification vitrimer precursors without volatile phase separation.
- **Thermal Sintering Protocol:** Stepwise crosslinking schedule relieving internal thermal stresses and promoting covalent bond exchange across the regolith-resin interface.

### Computational & Multiscale Modeling
Molecular dynamics (LAMMPS) and kinetic modeling reveal that associative exchange reactions dissipate residual stresses formed during layer deposition, preventing delamination under vacuum.`,
    hero_image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    gallery_urls: [],
    tags: ['Additive Manufacturing', 'Lunar Regolith', 'Arduino Hardware', 'Vitrimers', 'NASA LI-7'],
    is_featured: true,
    methodologies: ['High-Shear Direct Ink Writing', 'Dynamic Mechanical Analysis (DMA)', 'TGA Thermal Stability', 'Scanning Electron Microscopy (SEM)'],
    computational_specs: {
      engine: 'LAMMPS',
      md_ensemble: 'NPT (300K, 1bar)',
      simulation_duration: '250 ns',
      hardware: 'HPC Supercomputing Cluster (LAMDA Allocation)'
    },
    linked_publications: ['10.1002/app.71108']
  },
  {
    id: 'proj-2',
    slug: 'artificial-muscles-electrospinning-dft',
    title: 'Artificial Muscles & Multi-Stimuli Actuators via Electrospinning & Computational Modeling',
    category: 'Molecular Dynamics & DFT',
    summary: 'Ph.D. Dissertation research at LSU. Developing electrospun multi-stimuli actuators mimicking biological myofibrils, coupling ORCA density functional theory for photo-crosslinking with mesoscale mechanical testing.',
    content: `### Research Scope & Dissertation Overview
Next-generation soft robotics and biomedical prosthetics demand artificial muscles with rapid actuation strain (>20%), high power density, and resilient self-healing. This investigation couples specialized electrospinning with ab-initio quantum chemical kinetics.

### Quantum Modeling & Computational Framework
- **Computational Suite:** ORCA 5.0 utilizing DLPNO-CCSD(T) and B3LYP/def2-TZVP levels of theory.
- **Reaction Coordinate:** Nudged Elastic Band (NEB) mapping of transition states during free-radical UV crosslinking and bond recombination.
- **Electrospinning Apparatus:** Custom sealed environmental chamber with real-time relative humidity (<15%) and high-voltage precision control (up to 25 kV).`,
    hero_image_url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80',
    gallery_urls: [],
    tags: ['DFT (ORCA)', 'Electrospinning', 'Actuators', 'Artificial Muscles', 'Biomimetics'],
    is_featured: true,
    methodologies: ['DFT Reaction Path Modeling', 'Electrospinning Fiber Alignment', 'Tensile Strain Cycling', 'Rheology'],
    computational_specs: {
      engine: 'ORCA 5.0',
      dft_functional: 'B3LYP / def2-TZVP',
      basis_set: 'def2-TZVP',
      simulation_duration: 'NEB 16-replica convergence'
    }
  },
  {
    id: 'proj-3',
    slug: 'a2md-venture-lab-to-fab',
    title: 'A2MD: Advanced Autonomous Materials, Manufacturing and Design',
    category: 'Additive Manufacturing & Hardware',
    summary: 'Deep-tech entrepreneurial venture dedicated to "Bridging the Lab-to-Fab Gap". Coupling predictive computational design (MGI, ORCA, LAMMPS) with purpose-built process hardware to eliminate manufacturing bottlenecks.',
    content: `### The Lab-to-Fab Bottleneck
Novel laboratory chemistries—including self-healing vitrimers, shape-memory polymers, and extreme-environment composites—consistently fail during scale-up because standard industrial equipment cannot accommodate high solid loadings, non-Newtonian rheology, and dynamic crosslinking kinetics.

### The A2MD Solution
A2MD unites predictive materials design with tailor-made manufacturing hardware:
1. **Predictive Computational Screening:** Leveraging high-throughput DFT and coarse-grained molecular dynamics to identify optimal resin formulations before experimental batch synthesis.
2. **Adaptive Process Hardware:** Engineering custom PLC- and microcontroller-integrated extrusion heads capable of processing non-standard rheological slurries (up to 75 wt% solid fillers).
3. **Beachhead Market:** In-situ resource utilization (ISRU) for lunar construction primes (SpaceX, Blue Origin, Intuitive Machines) and NASA Moon-to-Mars Artemis programs.

### Strategic Roadmap
- **2025–2026:** IP protection, SBIR Phase I proposals (NASA & DoD), and validation of 60 wt% regolith-vitrimer slurries.
- **2027–2029:** SBIR Phase II execution, pilot-scale automated additive deposition, and commercial B2B predictive engineering consulting.
- **2030:** Full commercial deployment of autonomous materials manufacturing suites for orbital and terrestrial applications.`,
    hero_image_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    gallery_urls: [],
    tags: ['A2MD', 'Deep-Tech Startup', 'Lab-to-Fab', 'ISRU', 'SBIR/STTR'],
    is_featured: true,
    methodologies: ['Predictive Materials Genome', 'Process Hardware Engineering', 'Techno-Economic Modeling']
  },
  {
    id: 'proj-4',
    slug: 'biodegradable-tapioca-starch-composites',
    title: 'Biodegradable Tapioca Starch-Based Polymeric Composites for Non-Structural Applications',
    category: 'Biopolymers & Composites',
    summary: 'Published in SPE Polymers (2025). Investigating bio-derived starch polymers reinforced with mineral clay dopants for sustainable insulation and dielectric packaging.',
    content: `### Overview & Published Research
Investigating bio-derived starch polymers as renewable alternatives to petroleum-based polymers. Developing modified tapioca starch composites with improved water barrier, thermal stability, and mechanical strength for non-structural packaging and dielectric insulation.

### Experimental Characterization
- **Thermogravimetric Analysis (TGA):** Verifying thermal decomposition shifts under nitrogen and atmospheric conditions.
- **Tensile & Impact Testing:** Characterizing mechanical modulus enhancement achieved through mineral clay cross-interactions.
- **Citation:** SPE Polymers, 6(4), e70018 (2025). DOI: 10.1002/pls2.70018.`,
    hero_image_url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
    gallery_urls: [],
    tags: ['SPE Polymers', 'Biopolymers', 'Tapioca Starch', 'Clay Composites'],
    is_featured: false,
    methodologies: ['Dielectric Spectroscopy', 'TGA & DSC Characterization', 'Tensile Testing'],
    linked_publications: ['10.1002/pls2.70018']
  }
];

export const SEED_PUBLICATIONS: Publication[] = [
  {
    id: 'pub-mace-rxn',
    title: 'MACE-RxN: A Finetuned Transferable Machine-Learning Force Field for Reactive Crosslinked Polymer Networks Without Forgetting',
    authors: ['O. Nyavor', 'P. Mensah', 'G. Palardy', 'G. Li'],
    venue: 'Manuscript submitted for publication',
    year: 2026,
    pub_type: 'journal',
    status: 'Submitted',
    bibtex: `@unpublished{nyavor2026macerxn,
  title = {MACE-RxN: A Finetuned Transferable Machine-Learning Force Field for Reactive Crosslinked Polymer Networks Without Forgetting},
  author = {Nyavor, Obed and Mensah, Patrick and Palardy, Genevieve and Li, Guoqiang},
  note = {Manuscript submitted for publication},
  year = {2026}
}`,
    is_highlighted: true
  },
  {
    id: 'pub-japs-2026',
    title: 'Extrusion-Based Additive Manufacturing of Regolith-Filled Shape Memory Vitrimer Composite for Lunar Construction',
    authors: ['K. Y. Gyabaah', 'O. Nyavor', 'B. Mahoney', 'M. Jahan', 'B. Smith', 'E. Jackson', 'P. Mensah', 'G. Li'],
    venue: 'Journal of Applied Polymer Science, 143(36), e71108',
    year: 2026,
    pub_type: 'journal',
    doi: '10.1002/app.71108',
    abstract: 'An economical extrusion method for printing lunar regolith-based composites using shape memory vitrimer as a binder, supporting NASA In Situ Resource Utilization (ISRU). Rheology established extrudability across regolith loadings. As-printed composites reached compressive and flexural strengths of 73.32 and 156.59 MPa with good impact tolerance, retained 57.92% of their mechanical properties after a second crack-healing cycle, and showed a shape fixity ratio of 90.02% and shape recovery ratio of 83.46%.',
    bibtex: `@article{gyabaah2026japs,
  title = {Extrusion-Based Additive Manufacturing of Regolith-Filled Shape Memory Vitrimer Composite for Lunar Construction},
  author = {Gyabaah, Kingsley Yeboah and Nyavor, Obed and Mahoney, Bernard and Jahan, Maryam and Smith, Brett and Jackson, Enrique and Mensah, Patrick and Li, Guoqiang},
  journal = {Journal of Applied Polymer Science},
  volume = {143},
  number = {36},
  pages = {e71108},
  year = {2026},
  doi = {10.1002/app.71108}
}`,
    is_highlighted: true
  },
  {
    id: 'pub-bauxite',
    title: 'Mineralogical and Thermal Characterization of Ghana Bauxite Company Ores and Tailings for Bayer Alumina Process Optimization',
    authors: ['D. Boadi', 'C. Akornor', 'D. Chvedov', 'S. Broni', 'O. Nyavor', 'C. A. Boakye', 'J. Aduku', 'W. Ampomah', 'P. Mensah'],
    venue: 'Minerals Engineering (manuscript MINE-D-26-02544)',
    year: 2026,
    pub_type: 'journal',
    status: 'Under review',
    bibtex: `@unpublished{boadi2026bauxite,
  title = {Mineralogical and Thermal Characterization of Ghana Bauxite Company Ores and Tailings for Bayer Alumina Process Optimization},
  author = {Boadi, David and Akornor, Clement and Chvedov, Dmitri and Broni, Selorm and Nyavor, Obed and Boakye, Clement Atta and Aduku, Josephine and Ampomah, William and Mensah, Patrick},
  note = {Under review at Minerals Engineering, manuscript MINE-D-26-02544},
  year = {2026}
}`,
    is_highlighted: false
  },
  {
    id: 'pub-spe-2025',
    title: 'Development of A Biodegradable Tapioca Starch-Based Polymeric Composite for Non-Structural Applications',
    authors: ['O. Nyavor', 'J. Konlan', 'K. Y. Gyabaah', 'P. Mensah', 'G. Li'],
    venue: 'SPE Polymers, 6(4), e70018',
    year: 2025,
    pub_type: 'journal',
    doi: '10.1002/pls2.70018',
    abstract: 'A bio-based polymer composite derived from tapioca starch and reinforced with jute fibers for non-load-bearing applications. TGA showed a single decomposition above 300 °C; DSC gave a glass transition of 69.55 °C with notable thermal energy storage. Mechanical tests confirmed effective fiber wetting and a tensile strength of 9 MPa, and the composite showed mild electrical conductivity of 3.62 × 10⁻⁷ S/m. SEM, XRD, FTIR and density functional theory simulations characterized its structure, pointing to sustainable packaging and other engineering uses.',
    bibtex: `@article{nyavor2025spepolymers,
  title = {Development of A Biodegradable Tapioca Starch-Based Polymeric Composite for Non-Structural Applications},
  author = {Nyavor, Obed and Konlan, John and Gyabaah, Kingsley and Mensah, Patrick and Li, Guoqiang},
  journal = {SPE Polymers},
  volume = {6},
  number = {4},
  pages = {e70018},
  year = {2025},
  doi = {10.1002/pls2.70018}
}`,
    is_highlighted: true
  },
  {
    id: 'pat-lsu-2025-033',
    title: 'Composition and Method of Making Multifunctional Vitrimer-Wood Composite with Integrated Phase Change Material for Commercial and Residential Home Buildings',
    authors: ['G. Li', 'O. Nyavor', 'C. Yu', 'E. Ibekwe'],
    venue: 'LSU invention disclosure LSU-2025-033',
    year: 2025,
    pub_type: 'patent',
    status: 'Disclosure filed',
    bibtex: `@misc{li2025vitrimerwood,
  title = {Composition and Method of Making Multifunctional Vitrimer-Wood Composite with Integrated Phase Change Material for Commercial and Residential Home Buildings},
  author = {Li, Guoqiang and Nyavor, Obed and Yu, C. and Ibekwe, E.},
  howpublished = {Louisiana State University invention disclosure LSU-2025-033},
  year = {2025}
}`,
    is_highlighted: false
  },
  {
    id: 'talk-ern-2025',
    title: 'Development and Investigation of Conductive Starch Based Composite',
    authors: ['O. Nyavor'],
    venue: 'Emerging Researchers National Conference in STEM · Atlanta, GA · May 2025',
    year: 2025,
    pub_type: 'conference',
    status: 'Presenter',
    is_highlighted: false
  },
  {
    id: 'talk-imece-2024',
    title: 'Development of a Biodegradable Starch-Based Polymeric Composite for Non-Structural Application',
    authors: ['O. Nyavor'],
    venue: 'ASME IMECE 2024 · Portland, OR · November 2024',
    year: 2024,
    pub_type: 'conference',
    status: 'Presenter',
    is_highlighted: false
  },
  {
    id: 'talk-kccr-2022',
    title: 'Biophotonics: A Reliable and Faster Bio-imaging and Disease Diagnosis',
    authors: ['O. Nyavor'],
    venue: 'Kumasi Centre for Collaborative Research Annual Conference, KNUST · Kumasi, Ghana · June 2022',
    year: 2022,
    pub_type: 'conference',
    status: 'Presenter',
    is_highlighted: false
  },
  {
    id: 'talk-knust-green-2021',
    title: 'Piezoelectricity for Sustainable Green Energy in KNUST',
    authors: ['O. Nyavor'],
    venue: 'KNUST Green Energy Challenge · Kumasi, Ghana · July 2021',
    year: 2021,
    pub_type: 'conference',
    status: 'Presenter',
    is_highlighted: false
  }
];

export const SEED_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Paper Published in Journal of Applied Polymer Science on Lunar Vitrimer Composites',
    date: '2026-02-15',
    category: 'Publication Breakthrough',
    description: 'Our collaborative paper "Extrusion-Based Additive Manufacturing of Regolith-Filled Shape Memory Vitrimer Composite for Lunar Construction" is published in J. Appl. Polym. Sci. (DOI: 10.1002/app.71108).',
    external_url: 'https://doi.org/10.1002/app.71108'
  },
  {
    id: 'news-2',
    title: 'Research Supported under NSF OIA-2418415 for Climate-Neutral Polymer Systems',
    date: '2025-10-01',
    category: 'Grant Award',
    description: 'Active doctoral research supported by NSF Grant OIA-2418415, investigating climate-neutral dynamic vitrimers and extreme-environment composite manufacturing at LSU.',
    external_url: 'https://nsf.gov'
  },
  {
    id: 'news-3',
    title: 'A2MD Venture Selected for Deep-Tech Accelerator Pipeline',
    date: '2025-08-20',
    category: 'Entrepreneurship & A2MD',
    description: 'A2MD (Advanced Autonomous Materials, Manufacturing and Design) initiates commercial roadmap for bridging the lab-to-fab gap in lunar and orbital additive manufacturing.',
    external_url: '/about#a2md'
  },
  {
    id: 'news-4',
    title: 'Paper on Biodegradable Tapioca Composites Published in SPE Polymers',
    date: '2025-04-12',
    category: 'Publication Breakthrough',
    description: 'Published "Development of A Biodegradable Tapioca Starch-Based Polymeric Composite for Non-Structural Applications" in SPE Polymers (DOI: 10.1002/pls2.70018).',
    external_url: 'https://doi.org/10.1002/pls2.70018'
  }
];