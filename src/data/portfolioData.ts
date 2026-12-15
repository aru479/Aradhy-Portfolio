import { Project, SkillCategory, SkillItem, EducationItem, HackathonItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Aradhy Singhal',
  role: 'B.Tech CSE (AI/ML) Student',
  headline: 'B.Tech CSE (AI/ML) Student | Aspiring AI/ML Engineer | Python Developer | Hackathon Enthusiast | Building Real-World Solutions',
  subHeadline: 'Specializing in Artificial Intelligence & Machine Learning, building resilient software and data-driven systems that solve high-impact real-world problems.',
  location: 'India',
  badge: 'PASSIONATE ABOUT BUILDING INTELLIGENT SOLUTIONS',
  bioParagraphs: [
    "I'm a B.Tech Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, passionate about building technology that solves real-world problems.",
    "I enjoy exploring AI/ML, software development, and emerging technologies, while continuously strengthening my programming, problem-solving, and product-building skills.",
    "Hackathons have given me the opportunity to turn ideas into practical solutions, collaborate under pressure, and learn by building.",
    "I believe in learning by doing, experimenting with new ideas, and improving with every project.",
    "My goal is to grow into a versatile software engineer who combines technical knowledge, creativity, and an entrepreneurial mindset to build impactful products."
  ],
  socials: {
    github: 'https://github.com/aru479',
    linkedin: 'https://www.linkedin.com/in/aradhy-singhal-351b0a329',
    email: 'aradhysinghal@gmail.com',
  },
  highlights: [
    {
      title: 'AI & Machine Learning',
      subtitle: 'Learning AI/ML foundations',
      icon: 'Brain'
    },
    {
      title: 'Python Development',
      subtitle: 'Python programming & problem solving',
      icon: 'Code2'
    },
    {
      title: 'Building Real-World Solutions',
      subtitle: 'Applied Engineering & Impact',
      icon: 'Cpu'
    }
  ]
};

export const AREAS_OF_INTEREST = [
  {
    title: 'Artificial Intelligence & Machine Learning',
    description: 'Learning core AI/ML concepts and exploring how predictive models can support practical applications.',
    badge: 'Learning focus',
    icon: 'Brain'
  },
  {
    title: 'Python & Software Development',
    description: 'Using Python for programming practice, problem solving, and project development.',
    badge: 'Current tool',
    icon: 'Code2'
  },
  {
    title: 'Web Fundamentals',
    description: 'Building and styling web interfaces with HTML and CSS while learning modern frontend workflows.',
    badge: 'Hands-on',
    icon: 'Layers'
  },
  {
    title: 'Problem Solving',
    description: 'Developing a structured approach to breaking down problems and testing practical solutions.',
    badge: 'Practice',
    icon: 'Cpu'
  },
  {
    title: 'Hackathons & Product Building',
    description: 'Learning through collaborative prototype work and experimenting with ideas under time constraints.',
    badge: 'Experience',
    icon: 'Trophy'
  }
];

export const VERIFIED_SKILLS: SkillItem[] = [
  // PROGRAMMING
  {
    id: 'python',
    name: 'Python',
    category: 'programming',
    categoryLabel: 'Programming',
    iconName: 'Python',
    description: 'Core language for algorithmic problem solving, scripting, data manipulation, and building backend services.',
    tag: 'Primary Language'
  },
  // FRONTEND DEVELOPMENT
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    iconName: 'HTML',
    description: 'Structuring clean, semantic, and accessible web document architecture across modern browser environments.',
    tag: 'Web Standards'
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    iconName: 'CSS',
    description: 'Crafting responsive layouts, modern design tokens, interactive UI styling, and fluid visual presentations.',
    tag: 'Styling & Layout'
  },
  // DATABASE
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    categoryLabel: 'Database',
    iconName: 'MySQL',
    description: 'Designing structured relational schemas, indexing tables, and executing structured data queries.',
    tag: 'Relational DB'
  },
  // DEVELOPMENT TOOLS
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    categoryLabel: 'Development Tools',
    iconName: 'Git',
    description: 'Distributed version control for change tracking, branch workflows, and commit history management.',
    tag: 'Version Control'
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    categoryLabel: 'Development Tools',
    iconName: 'GitHub',
    description: 'Remote repository collaboration, code review workflows, project management, and open-source sharing.',
    tag: 'Collaboration'
  },
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'tools',
    categoryLabel: 'Development Tools',
    iconName: 'VSCode',
    description: 'Primary extensible development environment, integrated debugging, terminal workflows, and code editing.',
    tag: 'IDE & Environment'
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    category: 'tools',
    categoryLabel: 'Development Tools',
    iconName: 'Antigravity',
    description: 'Agentic development platform and modern workspace for rapid prototyping and AI-assisted workflows.',
    tag: 'Agentic Tooling'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  { id: 'all', title: 'All Technologies', count: 8 },
  { id: 'programming', title: 'Programming', count: 1 },
  { id: 'frontend', title: 'Frontend Development', count: 2 },
  { id: 'database', title: 'Database', count: 1 },
  { id: 'tools', title: 'Development Tools', count: 4 }
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'microgrid-command',
    title: 'MicroGrid Command',
    tagline: 'Intelligent Energy Demand Forecasting & Renewable Storage Dispatch System',
    category: 'AI/ML',
    featured: true,
    status: 'Working',
    context: 'Developed for the HackSphere 3.0 challenge to explore microgrid demand forecasting and grid-versus-storage dispatch, with Zoho Catalyst AppSail and QuickML integration points.',
    summary: 'A working energy-orchestration dashboard for hourly demand forecasting, grid-versus-storage dispatch decisions, and battery state-of-charge simulation.',
    problem: 'Renewable energy microgrids encounter volatile demand fluctuations and solar intermittency, making manual transition between main grid supply and battery storage inefficient and prone to peak overloads.',
    solution: 'MicroGrid Command analyzes ambient temperature, humidity, and solar irradiance telemetry to forecast hourly demand (kW). It executes rule-based source switching (>160 kW or peak evening hours 18–22 → Renewable Storage Mode; otherwise Main Grid Mode) and triggers critical overload alerts at ≥200 kW.',
    architectureDetails: [
      'Data Ingestion & Cleaning: Evaluates hourly telemetry containing timestamp, ambient_temp_c, humidity_pct, and solar_irradiance_wm2 with automated NaN imputation and cleaning.',
      'Feature Engineering: Generates 24-hour one-hot features and cooling degree terms (raw timestamps are stripped before model ingestion).',
      'Dual-Inference Pipeline: Configured for Zoho Catalyst QuickML endpoint inference with an automated, self-contained local Ridge regression fallback.',
      'Transition Controller: Evaluates hourly forecasts against grid dispatch rules to allocate loads between the main grid and battery storage.',
      'Battery State-of-Charge Simulator: Models an 800 kWh battery pack with 150 kW max discharge, 100 kW max charge, and 10% safety reserve limit.',
      'Interactive Web Interface: Flask backend serving Chart.js interactive load curves, dispatch tables, editable telemetry, and CSV download.'
    ],
    implementedFeatures: [
      'Hourly demand forecasting contract (predict.py) passing automated self-evaluator test suites',
      'Local regularized Ridge regression fallback achieving 8.43 kW hold-out RMSE on chronological telemetry',
      'Dynamic grid mode transition logic (Renewable Storage Mode vs. Main Grid Mode)',
      'Independent Critical Overload Alert system triggering at ≥200 kW demand',
      'Battery state-of-charge tracking simulation across 24-hour operational horizons',
      'Interactive control dashboard with Chart.js visualizations, CSV upload validation, and editable telemetry inputs',
      'Automated checks cover API endpoints, controller rules, and model contracts.'
    ],
    plannedFeatures: [
      'Live Zoho OAuth2 refresh token configuration against production Zoho API servers',
      'Catalyst Data Store persistent database integration for long-term audit logging',
      'Direct hardware telemetry ingestion from physical IoT smart meter nodes',
      'Multi-day lookahead battery degradation cost optimization'
    ],
    challenges: [
      'Data distribution shift: the final 20% of training data was significantly hotter (~29.1°C vs ~15.9°C), causing tree models to degrade and demonstrating the necessity of regularized linear models that extrapolate reliably.',
      'Fault-tolerant inference: designing a transparent fallback mechanism that seamlessly switches between cloud QuickML and local Ridge regression without crashing or corrupting data contracts.',
      'Battery constraint modeling: preventing battery over-discharge while ensuring critical loads remain energized during peak evening pricing hours.'
    ],
    techStack: ['Python', 'Flask', 'Scikit-learn', 'pandas', 'NumPy', 'JavaScript', 'HTML/CSS', 'Zoho Catalyst'],
    keyHighlights: [
      'Dual-mode dispatch controller automatically balancing renewable battery storage and main grid power',
      'Ridge regression fallback on engineered features with hold-out RMSE of 8.43 kW',
      'Real-time overload alert mechanism triggering warnings at ≥200 kW threshold',
      'Designed for Zoho Catalyst AppSail, with a local fallback for development without cloud credentials.'
    ],
    metrics: [
      { label: 'Local fallback RMSE', value: '8.43 kW' },
      { label: 'Dispatch rule threshold', value: '160 kW' },
      { label: 'Battery model assumption', value: '800 kWh' }
    ],
    githubUrl: 'https://github.com/aru479/MicroGrid-Command',
    image: '/assets/projects/microgrid/microgrid_diagram.svg',
    caseStudyAvailable: true
  },
  {
    id: 'roamnet',
    title: 'ROAMNET',
    tagline: 'Resilient Offline Traveler Connectivity & Decentralized Mesh Prototype',
    category: 'Systems & IoT',
    featured: true,
    status: 'Prototype',
    context: 'Conceived and prototyped by Team Zero Day Cartel at Hackervilla (Nainital), addressing communication blackouts during remote expeditions and natural disasters.',
    summary: 'A hackathon innovation prototype developed by Team Zero Day Cartel at Hackervilla (Nainital), designed for resilient traveler connectivity in remote, zero-infrastructure environments without cellular or internet access.',
    problem: 'Travelers, trekkers, and field personnel in mountainous or remote terrains frequently lose cellular connectivity, creating safety risks during emergencies when centralized telecommunications infrastructure fails.',
    solution: 'ROAMNET proposes a decentralized ad-hoc mesh architecture operating over direct peer-to-peer radio and local frequency channels. Intermediate participant devices act as dynamic relays, propagating critical messages and emergency beacons through store-and-forward routing.',
    architectureDetails: [
      'Decentralized Mesh Topology: A zero-infrastructure, ad-hoc network structure where every participating traveler node functions as an autonomous communication relay. Devices dynamically discover neighboring nodes within radio transmission range, eliminating dependencies on fixed telecommunication towers, central servers, or external internet connectivity.',
      'Store-and-Forward Routing: Designed on delay-tolerant networking (DTN) principles to handle intermittent connectivity and network partitions. When a direct path to an edge gateway is unavailable, nodes buffer messages in local persistent storage, opportunistically forwarding packets to adjacent peers as physical encounter events occur.',
      'Offline-First Data Protocol: A lightweight data serialization schema containing unique packet IDs, origin timestamps, sender identifiers, payload type (emergency SOS vs. telemetry check-in), coordinates, and a decremental Time-To-Live (TTL) hop counter to prevent packet looping across broadcast storms.',
      'Base Station Gateway Interface: An edge gateway integration layer positioned at field base camps or connected command posts. When any roving node arrives within gateway range, accumulated messages are offloaded, deduplicated via unique packet hashes, and rendered on an operator incident response monitoring panel.'
    ],
    workflow: [
      {
        step: 1,
        title: 'Message Creation',
        description: 'The traveler composes an emergency SOS alert, text message, or location check-in on the offline client device interface without requiring cellular or internet access.'
      },
      {
        step: 2,
        title: 'Packet Preparation',
        description: 'The client serializes the payload into a compact structured packet, assigning a unique message identifier hash, origin device ID, timestamp, and setting an initial TTL hop count.'
      },
      {
        step: 3,
        title: 'Peer Discovery',
        description: 'The device scans local communication channels via ad-hoc beacon pings, maintaining a proximity peer table of nearby traveler devices within physical transmission range.'
      },
      {
        step: 4,
        title: 'Relay & Forwarding',
        description: 'Intermediate nodes receive the packet, execute deduplication checks to ignore already-processed hashes, buffer the message in a local queue, and forward it to subsequent peer nodes during encounters.'
      },
      {
        step: 5,
        title: 'Gateway Reception',
        description: 'When any carrier node comes within range of an edge base station or connected gateway, buffered packets are offloaded, verified, and mapped onto the emergency response dashboard.'
      }
    ],
    implementedFeatures: [
      'Client-side offline interface for message drafting and simulated emergency beacon triggering',
      'Local state management and buffer queuing without external network connectivity',
      'Basic packet serialization schema featuring unique message IDs, timestamps, and payload attributes',
      'Hackathon MVP prototype demonstration and pitch at Hackervilla (Nainital)'
    ],
    prototypeFeatures: [
      'Proof-of-concept ad-hoc peer-to-peer message relay simulation via local network sockets',
      'Store-and-forward multi-hop queuing logic demonstrating message migration across simulated nodes',
      'Conceptual packet deduplication and TTL hop-decrementing rules to prevent network flooding',
      'Mock base-station gateway dashboard ingesting and displaying simulated relay packets'
    ],
    plannedFeatures: [
      'Physical RF hardware integration using low-power sub-GHz / LoRa transceiver modules (e.g. Semtech SX1262)',
      'End-to-end cryptographic packet signing and payload encryption (Ed25519 / ChaCha20-Poly1305)',
      'Native mobile client applications (iOS/Android) leveraging background Wi-Fi Direct and BLE mesh layers',
      'Real-world field trials in Himalayan high-altitude mountainous trekking corridors with terrain obstructions',
      'Dynamic congestion-aware routing heuristics and automated SOS priority channel queuing'
    ],
    limitations: [
      'Software Simulation Only: The current implementation operates as a software-level hackathon prototype; physical sub-GHz / LoRa radio frequency transceiver drivers and custom antenna hardware are not yet integrated.',
      'Unencrypted Payloads: Messages in the prototype stage are transmitted in plaintext; production key exchange, cryptographic verification, and tamper resistance remain to be developed.',
      'Flooding Scalability & Congestion: Basic store-and-forward flooding introduces message replication overhead in dense clusters; advanced epidemic backoff algorithms are unresolved.',
      'Variable Opportunistic Latency: Packet delivery times depend entirely on physical carrier movement and peer encounter frequency, resulting in non-deterministic transit times in sparse terrain.',
      'Untested Mobile Battery Profiling: Continuous background peer discovery beaconing has not been benchmarked or power-optimized on physical consumer mobile hardware.'
    ],
    challenges: [
      'Working within a short hackathon sprint to shape a peer-to-peer protocol concept into a demonstrable prototype.',
      'Zero-infrastructure routing: conceptualizing reliable message delivery across highly dynamic, mobile nodes without a central directory or DNS server.',
      'Power vs. range trade-offs: architecting low-duty-cycle transmission cycles to preserve battery life on portable, field-deployed nodes.'
    ],
    techStack: ['Python', 'React', 'WebSockets', 'Ad-hoc Protocols', 'Tailwind CSS'],
    keyHighlights: [
      'Conceptualized and prototyped at Hackervilla (Nainital) by Team Zero Day Cartel',
      'Ad-hoc decentralized mesh vision ensuring communication resilience in remote zones',
      'Store-and-forward architecture designed for high-latency, disconnected environments',
      'Strictly maintained as an innovation prototype with clearly demarcated proposed capabilities'
    ],
    image: '/assets/projects/roamnet/roamnet_diagram.svg',
    caseStudyAvailable: true
  }
];

export const EDUCATION_DATA: EducationItem = {
  degree: 'B.Tech — Computer Science and Engineering',
  field: 'Specialization in Artificial Intelligence & Machine Learning',
  institution: 'Newton School of Technology, Rishihood University',
  duration: '2026–2030',
  location: 'Sonipat, Haryana, India',
  status: 'Undergraduate Engineering',
  focusAreas: [
    'Artificial Intelligence & Machine Learning',
    'Programming and Software Development',
    'Algorithms and Data Structures',
    'Mathematics for Computing',
    'Database Systems'
  ],
  coursework: [],
  highlights: []
};

export const HACKATHONS_DATA: HackathonItem[] = [
  {
    id: 'hack-1',
    name: 'Hackervilla',
    location: 'Nainital, Uttarakhand',
    team: 'Zero Day Cartel',
    projectBuilt: 'ROAMNET',
    projectId: 'roamnet',
    description: 'Resilient Offline Traveler Connectivity — prototype.',
    summary: 'Worked on ROAMNET, a hackathon prototype exploring offline-first communication and store-and-forward message relaying for travelers in low-connectivity environments.',
    techStack: ['Python', 'React', 'WebSockets', 'Ad-hoc Protocols', 'Tailwind CSS'],
    learnings: [
      'Translating a connectivity problem into a demonstrable software prototype',
      'Exploring offline message queues and peer-to-peer relay concepts',
      'Working collaboratively on a time-constrained hackathon build'
    ],
    badgeColor: 'violet'
  },
  {
    id: 'hack-2',
    name: 'HackSphere 3.0',
    projectBuilt: 'MicroGrid Command',
    projectId: 'microgrid-command',
    description: 'Energy-demand forecasting and renewable-storage dispatch.',
    summary: 'Developed MicroGrid Command to explore hourly demand forecasting, grid-versus-storage dispatch decisions, and battery state-of-charge simulation.',
    techStack: ['Python', 'Flask', 'Scikit-learn', 'JavaScript', 'HTML/CSS', 'Zoho Catalyst'],
    learnings: [
      'Turning dispatch rules into testable application logic',
      'Evaluating a local regression fallback on chronological hold-out data',
      'Building a dashboard around forecasting, dispatch and battery simulation'
    ],
    badgeColor: 'blue'
  }
];
