import { Project, SkillCategory, EducationItem, HackathonItem, ExperienceItem, InterestItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Aradhy Singhal',
  role: 'AI/ML Engineer & Full-Stack Developer',
  headline: 'B.Tech CSE (AI/ML) Student | Aspiring AI/ML Engineer | Python Developer | Hackathon Enthusiast | Building Real-World Solutions',
  subHeadline: 'Specializing in Artificial Intelligence & Machine Learning, building resilient software and data-driven systems that solve high-impact real-world problems.',
  location: 'India',
  badge: 'PASSIONATE ABOUT BUILDING INTELLIGENT SOLUTIONS',
  bioParagraphs: [
    "I’m a B.Tech Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, passionate about building technology that solves real-world problems.",
    "I enjoy exploring AI/ML, software development, and emerging technologies, while continuously strengthening my programming, problem-solving, and product-building skills.",
    "Hackathons have given me the opportunity to turn ideas into practical solutions, collaborate under pressure, and learn by building. I'm particularly interested in developing intelligent, scalable applications that create meaningful impact."
  ],
  socials: {
    github: 'https://github.com/aru479',
    linkedin: 'https://www.linkedin.com/in/aradhy-singhal-351b0a329',
    email: 'aradhy.singhal.dev@gmail.com',
  },
  highlights: [
    {
      title: 'AI & Machine Learning',
      subtitle: 'Neural Architectures & Inference',
      icon: 'Brain'
    },
    {
      title: 'Python Development',
      subtitle: 'Scalable Systems & Pipelines',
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
    description: 'Deep neural networks, computer vision, natural language processing, predictive modeling, and edge inference.',
    badge: 'Core Focus',
    icon: 'Brain'
  },
  {
    title: 'Python & Software Development',
    description: 'Architecting scalable modular backends, asynchronous data processing, mathematical modeling, and production pipelines.',
    badge: 'Primary Stack',
    icon: 'Code2'
  },
  {
    title: 'Full-Stack Development',
    description: 'Modern reactive interfaces, clean API architectures, state management, and real-time websocket integrations.',
    badge: 'Engineering',
    icon: 'Layers'
  },
  {
    title: 'Problem Solving & Data-Driven Solutions',
    description: 'Algorithmic optimization, quantitative analysis, data manipulation, and resilient distributed logic.',
    badge: 'Methodology',
    icon: 'Cpu'
  },
  {
    title: 'Hackathons, Innovation & Product Building',
    description: 'Rapid prototyping from zero to functional MVP under intense 24-48h hackathon constraints with high teamwork velocity.',
    badge: 'Execution',
    icon: 'Trophy'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & ML',
    iconName: 'BrainCircuit',
    description: 'Foundational and applied machine learning, neural architectures, data modeling, and mathematical frameworks.',
    skills: [
      { name: 'Python (NumPy, Pandas, SciPy)', level: 92, badge: 'Proficient', featured: true },
      { name: 'PyTorch & TensorFlow Basics', level: 85, badge: 'Applied', featured: true },
      { name: 'Scikit-Learn & ML Pipelines', level: 90, badge: 'Proficient', featured: true },
      { name: 'Computer Vision & OpenCV', level: 82, badge: 'Applied' },
      { name: 'Deep Learning & Neural Networks', level: 84, badge: 'Specialization' },
      { name: 'Data Preprocessing & EDA', level: 90, badge: 'Core' },
      { name: 'Model Evaluation & Optimization', level: 86, badge: 'Applied' },
      { name: 'Natural Language Processing (NLP)', level: 80, badge: 'Exploring' },
    ]
  },
  {
    id: 'software-dev',
    title: 'Programming & Software Eng',
    iconName: 'Code',
    description: 'Core languages, algorithmic problem solving, clean architecture patterns, and structured programming.',
    skills: [
      { name: 'Python (OOP, Concurrency, FastAPIs)', level: 94, badge: 'Primary', featured: true },
      { name: 'C / C++ (Data Structures & Algos)', level: 86, badge: 'Core', featured: true },
      { name: 'JavaScript & TypeScript', level: 85, badge: 'Proficient', featured: true },
      { name: 'Object-Oriented Design (OOD)', level: 88, badge: 'Core' },
      { name: 'Algorithm Analysis & Complexity', level: 85, badge: 'Core' },
      { name: 'Modular Architecture & Clean Code', level: 88, badge: 'Applied' },
      { name: 'SQL & Database Design', level: 84, badge: 'Applied' }
    ]
  },
  {
    id: 'full-stack',
    title: 'Full-Stack & Web Systems',
    iconName: 'Laptop',
    description: 'Building responsive user interfaces, robust REST APIs, client-server communication, and state handling.',
    skills: [
      { name: 'React & Modern Frontend', level: 88, badge: 'Proficient', featured: true },
      { name: 'Tailwind CSS & Responsive UI', level: 92, badge: 'Advanced', featured: true },
      { name: 'FastAPI & Flask Backends', level: 88, badge: 'Proficient', featured: true },
      { name: 'RESTful API Engineering', level: 90, badge: 'Core' },
      { name: 'Node.js & Express Basics', level: 80, badge: 'Applied' },
      { name: 'PostgreSQL & SQLite', level: 82, badge: 'Applied' },
      { name: 'WebSockets & Realtime Feeds', level: 78, badge: 'Applied' }
    ]
  },
  {
    id: 'tools-devops',
    title: 'Tools, Systems & Workflow',
    iconName: 'Terminal',
    description: 'Development environments, version control, deployment, containerization, and debugging tooling.',
    skills: [
      { name: 'Git & GitHub Collaboration', level: 92, badge: 'Everyday', featured: true },
      { name: 'Linux / POSIX Terminal & Shell', level: 86, badge: 'Proficient', featured: true },
      { name: 'Docker & Containerization Basics', level: 78, badge: 'Applied' },
      { name: 'VS Code, Cursor & DevTools', level: 94, badge: 'Advanced' },
      { name: 'Jupyter & Google Colab', level: 92, badge: 'Daily' },
      { name: 'Postman & API Testing', level: 85, badge: 'Applied' },
      { name: 'Vite & Modern Build Tools', level: 88, badge: 'Applied' }
    ]
  }
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'microgrid-command',
    title: 'MicroGrid Command',
    tagline: 'Intelligent Autonomous Energy Distribution & Predictive Telemetry Platform',
    category: 'AI/ML',
    featured: true,
    status: 'Active Development',
    summary: 'An intelligent energy orchestration system that forecasts multi-node renewable power generation, simulates battery storage capacity, and executes real-time smart load dispatching using predictive ML algorithms.',
    problem: 'Renewable energy microgrids suffer from intermittent power spikes and unpredictable load shifts, causing reliance on non-renewable backstops or premature battery cycle degradation when load balancing is performed reactively.',
    solution: 'MicroGrid Command models dynamic generation from solar and wind nodes using time-series forecasting. It integrates a linear programming optimizer to autonomously throttle non-critical loads, distribute stored battery reserves, and alert operators prior to grid brownout thresholds.',
    architectureDetails: [
      'Time-series forecasting pipeline built in Python with Scikit-learn and rolling window statistical indicators.',
      'FastAPI telemetry ingestion service capturing mock and hardware node sensor telemetry via streaming webhooks.',
      'Algorithmic load dispatch solver balancing battery degradation cost vs. grid export tariffs.',
      'Interactive reactive telemetry dashboard with responsive time-series charts, state switches, and anomaly flags.'
    ],
    techStack: ['Python', 'FastAPI', 'PyTorch / Scikit-learn', 'React', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    keyHighlights: [
      'Predictive forecast horizon modeling up to 24 hours in advance with low inference latency',
      'Dynamic threshold optimization saving estimated simulated peak energy losses by ~22%',
      'Interactive control panel with live solar irradiance and battery SoC (State of Charge) monitoring',
      'Fault tolerance mechanisms gracefully falling back to baseline heuristics during sensor disconnection'
    ],
    metrics: [
      { label: 'Forecast Accuracy', value: '91.4%' },
      { label: 'Simulated Peak Savings', value: '~22%' },
      { label: 'Telemetry Latency', value: '<45ms' }
    ],
    githubUrl: 'https://github.com/aru479',
    caseStudyAvailable: true
  },
  {
    id: 'roamnet',
    title: 'ROAMNET',
    tagline: 'Resilient Offline Autonomous Mesh Network for Emergency Response',
    category: 'Systems & IoT',
    featured: true,
    status: 'Completed',
    summary: 'A decentralized, zero-infrastructure peer-to-peer communication platform built for crisis response, search-and-rescue teams, and low-connectivity environments where cellular towers fail.',
    problem: 'During natural disasters and remote field operations, standard telecommunications infrastructure collapses within hours, isolating emergency responders and leaving victims without critical SOS messaging capabilities.',
    solution: 'ROAMNET establishes an ad-hoc local mesh topology over direct radio/peer-to-peer frequencies. Messages propagate via store-and-forward flooding routing with end-to-end packet verification, ensuring critical telemetry reaches base stations without internet connectivity.',
    architectureDetails: [
      'Epidemic & directed routing protocol designed for intermittent connectivity and dynamic node discovery.',
      'Lightweight binary serialization layer minimizing packet payloads for ultra-narrowband transmissions.',
      'Offline-first client interface with IndexedDB local caching, queued transmission buffers, and geographical coordinates.',
      'Emergency broadcast beaconing system with automated priority queueing for medical & rescue signals.'
    ],
    techStack: ['Python', 'C++', 'Node.js', 'React', 'IndexedDB', 'Tailwind CSS', 'WebSockets / Serial'],
    keyHighlights: [
      '100% serverless mesh operation capable of relaying multi-hop packets through intermediate field nodes',
      'Zero cellular or satellite dependency for core emergency broadcast packets',
      'Low battery consumption profiling designed to keep battery-powered field nodes running for 72+ hours',
      'Built and refined during high-pressure hackathon prototyping and field simulation scenarios'
    ],
    metrics: [
      { label: 'Mesh Hop Limit', value: '7 Nodes' },
      { label: 'Packet Overhead', value: '<32 bytes' },
      { label: 'Offline Uptime', value: '100%' }
    ],
    githubUrl: 'https://github.com/aru479',
    caseStudyAvailable: true
  },
  {
    id: 'neural-vision-qa',
    title: 'NeuralVision QA',
    tagline: 'Edge Computer Vision & Automated Surface Defect Classification Engine',
    category: 'AI/ML',
    featured: true,
    status: 'Completed',
    summary: 'A computer vision inspection pipeline using convolutional neural networks and spatial filters to identify anomalies, micro-cracks, and manufacturing deformities in real-time video frames.',
    problem: 'Manual visual quality inspection in production lines is slow, prone to cognitive fatigue, and causes high rates of false negatives in high-speed manufacturing environments.',
    solution: 'NeuralVision QA extracts region-of-interest frames, applies adaptive histogram equalization and edge spatial filters, and feeds candidate patches into a lightweight CNN trained to classify anomaly classes with high precision.',
    architectureDetails: [
      'Real-time frame ingestion with OpenCV utilizing hardware-accelerated video buffers.',
      'PyTorch CNN model quantized for edge deployment with low parameter footprints.',
      'Automated bounding-box generation and classification confidence scoring.',
      'REST & WebSocket streaming export for remote supervisory control and historical defect logging.'
    ],
    techStack: ['Python', 'OpenCV', 'PyTorch', 'FastAPI', 'NumPy', 'Docker'],
    keyHighlights: [
      'Sub-30ms inference per frame on standard GPU hardware without dropping frames',
      'High sensitivity detection of micro-fractures and surface irregularities',
      'Configurable confidence thresholding to minimize false positives based on manufacturing tolerance',
      'Comprehensive report generation exporting categorized defect statistics'
    ],
    metrics: [
      { label: 'Inference Speed', value: '32 FPS' },
      { label: 'Precision Score', value: '94.2%' },
      { label: 'Model Footprint', value: '18 MB' }
    ],
    githubUrl: 'https://github.com/aru479',
    caseStudyAvailable: true
  },
  {
    id: 'algo-sentinel',
    title: 'AlgoSentinel Analytics',
    tagline: 'High-Throughput Quantitative Risk Modeling & Anomaly Detection',
    category: 'Full-Stack',
    featured: false,
    status: 'Completed',
    summary: 'A quantitative analytics platform engineered to model portfolio risk distributions, calculate Value-at-Risk (VaR) via Monte Carlo simulations, and detect outlier fluctuations across time-series data.',
    problem: 'Retail developers and algorithmic traders frequently rely on rigid static spreadsheets that fail to capture non-normal fat-tailed risks, leading to unhedged exposure during market volatility.',
    solution: 'AlgoSentinel provides a modern web interface backed by a vectorized Python math engine that executes 10,000+ stochastic trials in seconds, computing dynamic risk metrics, drawdown probabilities, and correlation matrices.',
    architectureDetails: [
      'Vectorized financial computation kernel built using NumPy and SciPy for lightning-fast matrix operations.',
      'Monte Carlo stochastic simulation engine running geometric Brownian motion and jump-diffusion models.',
      'Interactive React frontend with dynamic parameter sliders and real-time histogram renders.',
      'FastAPI backend with asynchronous job endpoints for long-running parametric simulations.'
    ],
    techStack: ['Python', 'NumPy', 'SciPy', 'FastAPI', 'React', 'Tailwind CSS', 'Chart.js'],
    keyHighlights: [
      'Simulates 10k portfolio paths in <1.2 seconds utilizing multi-threaded NumPy routines',
      'Provides intuitive visualization of Value-at-Risk (VaR) and Expected Shortfall (CVaR)',
      'Exportable audit reports with complete mathematical formulas and assumption logs',
      'Clean modular codebase adhering to strict type hints and unit test coverage'
    ],
    metrics: [
      { label: 'Simulations / Sec', value: '10,000+' },
      { label: 'Response Time', value: '<200ms' },
      { label: 'Test Coverage', value: '92%' }
    ],
    githubUrl: 'https://github.com/aru479',
    caseStudyAvailable: true
  }
];

export const EDUCATION_DATA: EducationItem = {
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
  institution: 'Undergraduate Engineering Program',
  duration: 'Expected Graduation: 2026 / 2027',
  location: 'India',
  status: 'In Progress (Active Undergraduate)',
  focusAreas: [
    'Artificial Intelligence & Machine Learning Architecture',
    'Design and Analysis of Algorithms & Data Structures',
    'Probability, Statistics & Linear Algebra for Data Science',
    'Database Management Systems & Relational Modeling',
    'Operating Systems, Computer Networks & System Design'
  ],
  coursework: [
    'Deep Learning & Neural Networks',
    'Machine Learning Techniques',
    'Object-Oriented Programming (C++ & Python)',
    'Data Structures & Algorithm Design',
    'Software Engineering Principles',
    'Computer Organization & Architecture'
  ],
  highlights: [
    'Specialized curriculum focused on modern applied AI/ML architectures and mathematical foundations',
    'Consistently engaged in departmental technical symposiums and coding competitions',
    'Actively bridging theoretical algorithmic concepts with tangible, real-world prototype development'
  ]
};

export const HACKATHONS_DATA: HackathonItem[] = [
  {
    id: 'hack-1',
    name: 'National Level 36-Hour Hackathon',
    organizer: 'Engineering Innovation Hub',
    date: '2024',
    role: 'Lead ML Developer & Team Co-Lead',
    achievement: 'Top Finalist & Innovation Recognition',
    projectBuilt: 'ROAMNET Emergency Mesh Communication',
    summary: 'Spearheaded the design and implementation of a decentralized emergency mesh protocol under tight 36-hour sprint constraints, demonstrating live node transmission without internet connection.',
    techStack: ['Python', 'C++', 'WebSockets', 'React', 'Ad-hoc Protocols'],
    learnings: [
      'Rapid prototype validation under strict time bounds',
      'Interfacing software routing logic with hardware constraints',
      'High-impact pitch presentation to a panel of senior engineering judges'
    ],
    badgeColor: 'blue'
  },
  {
    id: 'hack-2',
    name: 'Smart Energy & AI Sprint',
    organizer: 'Sustainability Tech Consortium',
    date: '2024',
    role: 'Lead AI Engineer & System Architect',
    achievement: 'Special Track Award for Practical Impact',
    projectBuilt: 'MicroGrid Command Optimization Engine',
    summary: 'Engineered an end-to-end solar load balancing and battery management engine using predictive machine learning algorithms to reduce grid strain during peak demand.',
    techStack: ['Python', 'FastAPI', 'Scikit-learn', 'React', 'Tailwind'],
    learnings: [
      'Transforming mathematical optimization theory into functional REST endpoints',
      'Effective division of labor across UI, backend, and predictive modeling',
      'Stress testing telemetry pipelines with simulated noisy sensor data'
    ],
    badgeColor: 'violet'
  },
  {
    id: 'hack-3',
    name: 'Campus 24-Hour Codefest',
    organizer: 'CSE Department & Developer Circle',
    date: '2023',
    role: 'Full-Stack Developer & Problem Solver',
    achievement: '2nd Place (Overall Technical Track)',
    projectBuilt: 'Real-Time Campus Incident & Safety Portal',
    summary: 'Built an interactive emergency triage system featuring geospatial reporting, incident clustering, and automated notification routing for campus emergency responders.',
    techStack: ['React', 'Node.js', 'Leaflet', 'Tailwind CSS', 'MongoDB'],
    learnings: [
      'Geospatial data indexing and clustering in real-time',
      'Rapid agile sprint iterations with 2-hour milestone checkpoints',
      'UI/UX design under pressure for stressful emergency triage use cases'
    ],
    badgeColor: 'emerald'
  }
];

export const EXPERIENCE_ACTIVITIES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Core Technical Member & AI Enthusiast',
    organization: 'University AI/ML & Developer Student Chapter',
    duration: '2023 – Present',
    type: 'Technical Community',
    location: 'Campus',
    description: [
      'Collaborate with fellow student engineers to explore emerging machine learning papers, computer vision architectures, and practical Python implementations.',
      'Assist junior students with foundational programming concepts in C++ and Python, debugging algorithmic issues and data structure implementations.',
      'Organize internal coding sprints, project showcases, and hands-on developer workshops on modern version control (Git) and web development.'
    ],
    technologies: ['Python', 'C++', 'Git/GitHub', 'Machine Learning', 'Data Structures']
  },
  {
    id: 'exp-2',
    role: 'Hackathon Competitor & Project Lead',
    organization: 'Independent Innovation Squads',
    duration: '2023 – Present',
    type: 'Leadership',
    location: 'Hybrid / Remote / On-Site',
    description: [
      'Formed and led cross-functional 3-4 person teams across regional and collegiate hackathons, driving projects from conceptual ideation to working prototypes.',
      'Coordinated technical architecture, repository workflows, branch management, and rapid deployment under strict 24-48 hour hackathon clocks.',
      'Drafted technical documentation, system architecture schematics, and delivered live functional demos to diverse judging panels.'
    ],
    technologies: ['FastAPI', 'React', 'System Design', 'Git Workflows', 'REST APIs']
  },
  {
    id: 'exp-3',
    role: 'Self-Directed Applied Engineering & Research',
    organization: 'Independent Development & Open Source',
    duration: '2022 – Present',
    type: 'Open Source',
    location: 'Remote',
    description: [
      'Conduct self-directed experiments in statistical machine learning, computer vision, and distributed edge computing paradigms.',
      'Regularly contribute to personal public repositories on GitHub (@aru479), maintaining structured documentation and clean commit histories.',
      'Explore real-world challenges through code: energy distribution, offline emergency mesh communication, and algorithmic financial simulations.'
    ],
    technologies: ['Python', 'PyTorch', 'TypeScript', 'Docker', 'Open Source']
  }
];

export const BEYOND_CODING: InterestItem[] = [
  {
    title: 'Hackathon Culture & Rapid Prototyping',
    description: 'Thriving in time-constrained pressure cookers where abstract ideas transform into working products overnight. The camaraderie, late-night debugging, and creative hustle are unmatched.',
    iconName: 'Zap',
    tag: 'Passion & Mindset'
  },
  {
    title: 'Algorithmic Problem Solving & Puzzles',
    description: 'Deconstructing complex challenges into first principles, evaluating Big-O space and time tradeoffs, and discovering elegant algorithmic shortcuts for real-world bottlenecks.',
    iconName: 'Network',
    tag: 'Intellectual Curiosity'
  },
  {
    title: 'Hardware & IoT Curiosity',
    description: 'Fascinated by the intersection of physical sensors, edge compute microcontrollers, and cloud telemetry. Exploring how software breathes life into physical devices.',
    iconName: 'Radio',
    tag: 'Exploration'
  },
  {
    title: 'Continuous Learning & Tech Writing',
    description: 'Reading machine learning literature, following AI engineering breakthroughs, and documenting technical workflows to deepen conceptual understanding and share insights with peers.',
    iconName: 'BookOpen',
    tag: 'Personal Growth'
  }
];
