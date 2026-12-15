export const INITIAL_BUILDS = [
  // {
  //   id: 'b-01',
  //   category: 'embedded',
  //   code: 'B-01',
  //   title: 'PulseGrid — ESP32 Timing & Telemetry Logger',
  //   status: 'SHIPPED',
  //   featured: true,
  //   summary:
  //     'Low-overhead serial telemetry capture and deterministic timing analyzer for microcontroller bring-up. Built to catch microsecond drift without hauling a bench oscilloscope.',
  //   tags: ['EMBEDDED', 'ESP32 / C++', 'WEB SERIAL', 'REACT'],
  //   technologies: ['Embedded', 'ESP32 / C++', 'Web Serial', 'React'],
  //   linkType: 'case-study',
  //   repoUrl: 'https://github.com/zeez-labs/pulsegrid',
  //   liveUrl: '',
  //   previewImage: '',
  //   outboundUrl: 'https://github.com/zeez-labs/pulsegrid',
  //   outboundLabel: 'Code Repo',
  //   caseStudy: {
  //     role: 'Hardware Firmware & Web Interface',
  //     timeframe: 'Oct — Nov 2026',
  //     overview:
  //       'During embedded bring-up, intermittent timing faults are difficult to isolate when serial logs themselves perturb execution timing. PulseGrid splits the problem: a lightweight ring-buffer firmware daemon on ESP32 streams binary-packed timestamps over UART, while a browser-based Web Serial interface plots jitter histograms and logic edges in real time.',
  //     architecture: [
  //       'ESP32-S3 firmware written in C++ using hardware timer interrupts (1µs resolution) and a lock-free 16KB DMA ring buffer.',
  //       'Custom 12-byte binary frame format with CRC-8 checksums to keep baud overhead under 4% at 921600 bps.',
  //       'Browser client built with React and Canvas 2D for 60fps waveform panning across 250k+ samples without DOM lag.',
  //     ],
  //     fieldNotes:
  //       'Spent three hours chasing a phantom 140µs periodic spike that looked like an RTOS scheduler preemption. Turned out to be a loose ground reference between the USB-UART bridge and the breadboard rail. Added a signal-integrity sanity check to the UI header as a permanent reminder.',
  //     outcomes: [
  //       'Reduced average sensor-bus debugging time from ~2 hours to under 15 minutes.',
  //       'Zero external desktop drivers required—runs directly in Chromium browsers via Web Serial API.',
  //       'Open-sourced firmware header and schematic notes for fellow embedded learners.',
  //     ],
  //   },
  // },
  // {
  //   id: 'b-02',
  //   category: 'web',
  //   code: 'B-02',
  //   title: 'SpecSheet — Design Token & Contrast Compiler',
  //   status: 'IN PROGRESS',
  //   featured: false,
  //   summary:
  //     'A CLI and browser workbench that validates WCAG 2.x contrast matrices, enforces typographic scale rules, and compiles brand guidelines into CSS custom properties and JSON tokens.',
  //   tags: ['WEB SYSTEMS', 'TYPESCRIPT', 'DESIGN OPS'],
  //   technologies: ['Web Systems', 'TypeScript', 'Design Ops'],
  //   linkType: 'case-study',
  //   repoUrl: 'https://github.com/zeez-labs/specsheet-compiler',
  //   liveUrl: '',
  //   previewImage: '',
  //   outboundUrl: 'https://github.com/zeez-labs/specsheet-compiler',
  //   outboundLabel: 'Code Repo',
  //   caseStudy: {
  //     role: 'Creator & Systems Engineer',
  //     timeframe: 'Nov 2026 — Present',
  //     overview:
  //       'Brand guidelines often sit in static PDFs while production CSS drifts away from the spec. SpecSheet treats a visual identity as a verifiable build artifact: define your palette, contrast pairings, and type scale once in YAML, and automatically fail CI if a foreground/background pair drops below AA or AAA thresholds.',
  //     architecture: [
  //       'Pure TypeScript luminance and APCA/WCAG 2.1 contrast calculation engine with zero runtime dependencies.',
  //       'Generates CSS variables, Tailwind config fragments, and printable HTML specimen sheets from a single source.',
  //       'Interactive matrix inspector for testing dark-mode surface elevation steps before writing component styles.',
  //     ],
  //     fieldNotes:
  //       'Enforcing "no amber text on light surfaces" and "no gradient fills on single-action flags" directly as lint rules saved hours of manual review while building this portfolio.',
  //     outcomes: [
  //       'Powers the exact token sheet used across Zeez v2 dark-mode surfaces.',
  //       'Currently adding Figma variable export and automated regression snapshots.',
  //     ],
  //   },
  // },
  // {
  //   id: 'b-03',
  //   category: 'web',
  //   code: 'B-03',
  //   title: 'Harmonic Bench — Real-Time Audio DSP Visualizer',
  //   status: 'ONGOING',
  //   featured: false,
  //   summary:
  //     'Interactive WebAudio + FFT spectrum notebook for exploring filter cutoffs, windowing functions, and phase response directly in the browser.',
  //   tags: ['DSP', 'WEBAUDIO', 'CANVAS'],
  //   technologies: ['DSP', 'WebAudio', 'Canvas'],
  //   linkType: 'repo',
  //   repoUrl: 'https://github.com/zeez-labs/harmonic-bench',
  //   liveUrl: '',
  //   previewImage: '',
  //   outboundUrl: 'https://github.com/zeez-labs/harmonic-bench',
  //   outboundLabel: 'Code Repo',
  // },
  // {
  //   id: 'b-04',
  //   category: 'web',
  //   code: 'B-04',
  //   title: 'FieldLog — Minimal Static Notebook Engine',
  //   status: 'ARCHIVED',
  //   featured: false,
  //   summary:
  //     'A zero-bloat Markdown-to-HTML static site generator built to publish chronological engineering notes with automatic RSS sync and monospace metadata indexing.',
  //   tags: ['NODE.JS', 'MARKDOWN', 'PUBLISHING'],
  //   technologies: ['Node.js', 'Markdown', 'Publishing'],
  //   linkType: 'substack',
  //   repoUrl: '',
  //   liveUrl: '',
  //   previewImage: '',
  //   outboundUrl: 'https://zeez.substack.com',
  //   outboundLabel: 'Substack Write-up',
  // },
];

export const EXPERIENCE_ENTRIES = [
  {
    id: 'experience-freelance',
    role: 'Freelance Designer & Frontend Developer',
    organization: 'Independent',
    timeframe: '2024 — PRESENT',
    impact: [
      'Build personal and client-facing web projects with HTML, CSS, JavaScript, and responsive interface patterns.',
      'Design branding materials and digital assets for clients and local organisations.',
      'Use Git and GitHub to track changes and manage project work.',
    ],
  },
  {
    id: 'experience-mssn',
    role: 'Volunteer Designer',
    organization: 'MSSN',
    timeframe: 'JAN 2025 — PRESENT',
    impact: [
      'Create event flyers, visual memos, and digital promotional materials for clear information delivery.',
    ],
  },
  {
    id: 'experience-sabiexchange',
    role: 'Designer',
    organization: 'SabiExchange · Remote',
    timeframe: 'JUN — SEP 2025',
    impact: [
      'Supported the brand’s social media presence through visual design.',
      'Collaborated with the marketing team on campaign assets and consistent brand presentation.',
    ],
  },
];

export const INITIAL_GRAPHICS = [
  // {
  //   id: 'g-01',
  //   code: 'G-01',
  //   title: 'Zeez Identity System & Specimen Book',
  //   status: 'SHIPPED',
  //   lead: true,
  //   summary:
  //     'Visual identity manual, baseline index mark geometry, dark/light contrast tables, and typographic hierarchy for a personal technology brand.',
  //   deliverable: 'Brand Manual · 17-Page Editorial PDF & Web Spec',
  //   tools: 'Figma · Illustrator · Space Grotesk · IBM Plex Mono',
  //   intent:
  //     'Establish a calm, scientific minimalist visual language that bridges software engineering, embedded hardware, and graphic design without falling into tech clichés.',
  //   slides: [
  //     {
  //       id: 'g01-s1',
  //       type: 'identity-cover',
  //       caption:
  //         'Slide 01 — Primary wordmark construction showing the 0.14em baseline index mark and 1-unit clear-space grid.',
  //     },
  //     {
  //       id: 'g01-s2',
  //       type: 'identity-color',
  //       caption:
  //         'Slide 02 — Five-color restraint matrix: Charcoal and Warm Off-White carry 80% of layouts, with measured WCAG 2.x ratios.',
  //     },
  //     {
  //       id: 'g01-s3',
  //       type: 'identity-type',
  //       caption:
  //         'Slide 03 — Three-typeface hierarchy pairing Space Grotesk display, Inter body copy, and IBM Plex Mono technical annotations.',
  //     },
  //     {
  //       id: 'g01-s4',
  //       type: 'identity-subbrands',
  //       caption:
  //         'Slide 04 — Sub-brand lockup system (Labs, Systems, Studio) built with hairline dividers rather than separate logos.',
  //     },
  //   ],
  // },
  // {
  //   id: 'g-02',
  //   code: 'G-02',
  //   title: 'Acoustic Resonance — Swiss Lecture Series',
  //   status: 'SHIPPED',
  //   lead: false,
  //   summary:
  //     'Modular A2 poster series translating harmonic wave interference into strict mathematical grid compositions.',
  //   deliverable: 'A2 Print Posters · 3-Part Series',
  //   tools: 'Illustrator · InDesign · Grid Systems',
  //   intent:
  //     'Explore how minimal geometric repetition and disciplined typographic alignment can communicate complex physical phenomena at a glance.',
  //   slides: [
  //     {
  //       id: 'g02-s1',
  //       type: 'poster-wave',
  //       caption:
  //         'Slide 01 — Poster 01: Standing wave nodal intervals mapped onto a 12-column Swiss typographic grid.',
  //     },
  //     {
  //       id: 'g02-s2',
  //       type: 'poster-phase',
  //       caption:
  //         'Slide 02 — Poster 02: Phase-shift study using hairline concentric arcs and strict left-aligned mono metadata.',
  //     },
  //     {
  //       id: 'g02-s3',
  //       type: 'poster-grid',
  //       caption:
  //         'Slide 03 — Underlying construction grid and margin proportions used across the three-poster print run.',
  //     },
  //   ],
  // },
  // {
  //   id: 'g-03',
  //   code: 'G-03',
  //   title: 'Field Notes — Technical Monograph Spreads',
  //   status: 'IN PROGRESS',
  //   lead: false,
  //   summary:
  //     'Editorial layout system for long-form hardware bring-up logs, schematic annotations, and margin callouts.',
  //   deliverable: 'Editorial Template · Print & Digital Spreads',
  //   tools: 'InDesign · Figma · Inter · IBM Plex Mono',
  //   intent:
  //     'Design a reading environment where code snippets, circuit timing diagrams, and reflective prose coexist without visual clutter.',
  //   slides: [
  //     {
  //       id: 'g03-s1',
  //       type: 'editorial-spread',
  //       caption:
  //         'Slide 01 — Opening chapter spread balancing a 68ch reading column with a dedicated right-hand margin for mono annotations.',
  //     },
  //     {
  //       id: 'g03-s2',
  //       type: 'editorial-diagram',
  //       caption:
  //         'Slide 02 — Technical diagram plate styling using 1px vector strokes and restrained emerald reference ticks.',
  //     },
  //   ],
  // },
  // {
  //   id: 'g-04',
  //   code: 'G-04',
  //   title: 'Meridian — Schematic UI Icon & Diagram Kit',
  //   status: 'ONGOING',
  //   lead: false,
  //   summary:
  //     'A crisp 1.25px stroke engineering diagramming language for documentation, architecture charts, and hardware pinouts.',
  //   deliverable: 'Vector System · 48 Modular Components',
  //   tools: 'Figma · SVG Optimization',
  //   intent:
  //     'Replace generic stock clipart in technical documentation with cohesive, datasheet-grade vector primitives.',
  //   slides: [
  //     {
  //       id: 'g04-s1',
  //       type: 'diagram-nodes',
  //       caption:
  //         'Slide 01 — Core signal-flow nodes, bus connectors, and state blocks snapped to an 8px baseline grid.',
  //     },
  //     {
  //       id: 'g04-s2',
  //       type: 'diagram-pinout',
  //       caption:
  //         'Slide 02 — Applied microcontroller pinout sheet combining mono labels with high-contrast status indicators.',
  //     },
  //   ],
  // },
];

export const INITIAL_WRITING = [
//   {
//     id: 'w-01',
//     code: 'FN-018',
//     date: 'NOV 2026',
//     topic: 'EMBEDDED',
//     title: 'Firmware bugs are just physics with extra steps',
//     excerpt:
//       'Spent the weekend chasing a 140µs timing fault that looked like an RTOS scheduler bug. Three hours doubting the firmware. One loose ground wire. Lesson filed.',
//     url: 'https://zeez.substack.com',
//   },
//   {
//     id: 'w-02',
//     code: 'FN-017',
//     date: 'OCT 2026',
//     topic: 'DESIGN SYSTEMS',
//     title: 'Designing dark-mode contrast tables without neon',
//     excerpt:
//       'Why warm off-white on deep charcoal outperforms pure white on black for long-form technical reading—and how I keep accent colors strictly below 20% of the viewport.',
//     url: 'https://zeez.substack.com',
//   },
//   {
//     id: 'w-03',
//     code: 'FN-016',
//     date: 'OCT 2026',
//     topic: 'WEB ARCHITECTURE',
//     title: 'Why my v1 portfolio uses linear browsing instead of filter bloat',
//     excerpt:
//       'Recruiters and collaborators rarely want to operate a complex faceted search engine just to see four projects. Notes on curating a deliberate, sequential reading path.',
//     url: 'https://zeez.substack.com',
//   },
//   {
//     id: 'w-04',
//     code: 'FN-015',
//     date: 'SEP 2026',
//     topic: 'LAB LOG',
//     title: 'Embedded systems — Week 4 bring-up notes',
//     excerpt:
//       'New board came in today. Still figuring out where half these pins go—again. Documenting UART framing, pull-up resistor surprises, and my minimal bench checklist.',
//     url: 'https://zeez.substack.com',
//   },
];

export const NAV_ITEMS = [
  { id: 'overview', num: '00', label: 'OVERVIEW' },
  { id: 'builds', num: '01', label: 'BUILDS' },
  { id: 'graphics', num: '02', label: 'GRAPHICS' },
  { id: 'writing', num: '03', label: 'WRITING' },
  { id: 'contact', num: '04', label: 'CONTACT' },
];

export const INITIAL_DOCUMENTS = [
  {
    id: 'cv',
    kind: 'cv',
    title: 'Hamed Adelola Abdul-Azeez — CV',
    fileName: 'Hamed_Adelola_Abdul-Azeez_CV.pdf',
    url: '/documents/Hamed_Adelola_Abdul-Azeez_CV.pdf',
  },
  {
    id: 'graphics',
    kind: 'graphics',
    title: 'Hamed Abdul-Azeez — Graphics Design Portfolio',
    fileName: 'Hamed Abdulazeez graphics desogn portfolio.pdf',
    url: '/documents/Hamed%20Abdulazeez%20graphics%20desogn%20portfolio.pdf',
  },
];

export const WRITING_LAUNCH_AT = '2026-12-28T00:00:00+01:00';
export const WRITING_NEW_UNTIL = '2027-01-28T00:00:00+01:00';
