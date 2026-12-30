import type { ProjectCaseStudy } from '@/types/portfolio';

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'protocol-daily-challenge',
    title: 'Protocol Daily Challenge – Real-Time Quiz & Leaderboard',
    shortTitle: 'Protocol Daily Challenge',
    period: '2025',
    category: 'Real-Time Systems',
    metricBadge: '800ms → 100ms (-87.5%) · 500 CONCURRENT USERS',
    summary:
      'Production real-time quiz and live leaderboard platform supporting 500 concurrent users across 35 competitions, with WebSockets streaming instant rankings and atomic MongoDB transactions.',
    featured: true,
    imageUrl: '/images/project-protocol-daily.jpg',
    terminalPosition: [-8.2, 1.12, -8.6],
    relatedExperienceId: 'protocol-club',
    problem:
      'Campus-wide coding and quiz competitions suffered from 800 ms API latency spikes and score race conditions when hundreds of students submitted answers simultaneously.',
    solution:
      'Built a low-latency real-time competition arena combining bidirectional WebSocket leaderboard broadcasts with optimised MongoDB queries and atomic score transactions.',
    architecture:
      'React frontend clients connect over persistent WebSocket channels paired with Node.js and Express.js REST endpoints, writing atomically into indexed MongoDB collections.',
    technologies: [
      'Node.js',
      'Express.js',
      'React',
      'MongoDB',
      'WebSockets',
      'REST APIs',
      'Query Optimisation',
    ],
    contribution:
      'I architected the real-time WebSocket communication flow, engineered MongoDB compound index optimisations, and enforced atomic transaction safeguards for concurrent scoring.',
    implementation: [
      'I designed bidirectional WebSocket event channels synchronized with Express.js REST workflows for live leaderboard broadcasts.',
      'I restructured MongoDB compound indexes and aggregation pipelines to eliminate slow collection scans under peak load.',
      'I enforced atomic database transactions on submission and ranking updates to keep concurrent scores strictly consistent.',
    ],
    outcomes: [
      'I cut API response latency from 800 ms down to 100 ms (87.5% reduction).',
      'I sustained 500 concurrent users smoothly across 35 live competitions.',
    ],
    links: [
      {
        label: 'Live Demo',
        url: 'https://protocolbmsce.in',
        kind: 'live',
      },
      {
        label: 'GitHub Repo',
        url: 'https://github.com/must-not-be-namedd/Protocol_LeaderBoard',
        kind: 'github',
      },
    ],
  },
  {
    id: 'flipkart-grid',
    title: 'Flipkart GRID 7.0 – Traffic Demand Forecasting',
    shortTitle: 'Flipkart GRID 7.0',
    period: '2025',
    category: 'AI / Deep Learning',
    metricBadge: '93.8% R² · 90.70 SCORE · RANK 98 / 1,000',
    summary:
      'Hybrid Transformer + CatBoost + XGBoost spatio-temporal, meteorological, and demand forecasting system validated with strict leakage-free temporal evaluation.',
    featured: true,
    imageUrl: '/images/project-flipkart-grid.jpg',
    terminalPosition: [-5.6, 1.18, -8.6],
    relatedExperienceId: 'samsung-rnd',
    problem:
      'Multi-zone traffic and e-commerce demand forecasting exhibits non-linear temporal shifts, weather sensitivity, and high risk of target leakage during cross-validation.',
    solution:
      'Developed an ensemble blending Transformer sequence modeling with CatBoost and XGBoost gradient-boosted trees on leakage-free spatio-temporal and weather features.',
    architecture:
      'Python & TensorFlow preprocessing pipeline generates lag, spatial, and meteorological embeddings fed into Transformer layers alongside CatBoost and XGBoost estimators.',
    technologies: [
      'Python',
      'TensorFlow',
      'Transformers',
      'CatBoost',
      'XGBoost',
      'Feature Engineering',
      'Pandas',
      'NumPy',
    ],
    contribution:
      'I built the leakage-free temporal validation framework, engineered spatio-temporal and weather features, and tuned the Transformer + CatBoost + XGBoost ensemble.',
    implementation: [
      'I fused temporal Transformer attention representations with CatBoost and XGBoost gradient-boosted ensembles.',
      'I engineered spatial zone, meteorological, and historical demand lag features without future-window leakage.',
      'I validated generalization strictly on chronological time splits in Python and TensorFlow.',
    ],
    outcomes: [
      'I achieved 93.8% R² accuracy on evaluation benchmarks.',
      'I earned a 90.70 official leaderboard score, ranking 98 out of 1,000 competing teams nationwide.',
    ],
    links: [
      {
        label: 'GitHub Repo',
        url: 'https://github.com/must-not-be-namedd/MiniProj',
        kind: 'github',
      },
    ],
  },
  {
    id: 'cloud-air-quality',
    title: 'Cloud-Based Air Quality Intelligence Dashboard',
    shortTitle: 'Cloud AQI Dashboard',
    period: '2025',
    category: 'Cloud & DevOps',
    metricBadge: 'DOCKER + AWS EC2 · MULTI-CITY AQI',
    summary:
      'Environmental intelligence dashboard for pollutant-trend monitoring and multi-city comparison, backed by MongoDB, containerized with Docker, and deployed on AWS EC2.',
    featured: true,
    imageUrl: '/images/project-cloud-aqi.png',
    terminalPosition: [-3.0, 1.12, -8.6],
    relatedExperienceId: 'fidelity',
    problem:
      'Comparing multi-city air quality pollutants across seasonal windows requires unified storage, interactive visual analytics, and reproducible cloud hosting.',
    solution:
      'Built a Python & Streamlit environmental analytics workbench persisted in MongoDB, packaged inside Docker containers, and deployed on AWS EC2.',
    architecture:
      'Streamlit Python frontend queries MongoDB pollutant collections inside a Dockerized Linux runtime hosted on an AWS EC2 cloud instance.',
    technologies: ['Python', 'Streamlit', 'MongoDB', 'Docker', 'AWS EC2'],
    contribution:
      'I developed the multi-city pollutant analytics views, configured MongoDB storage schemas, wrote the Docker container runtime, and deployed to AWS EC2.',
    implementation: [
      'I structured multi-pollutant environmental time-series datasets inside MongoDB for multi-city filtering.',
      'I created interactive pollutant-trend comparisons and threshold visualizations in Python and Streamlit.',
      'I containerized the application with Docker for repeatable deployment onto AWS EC2.',
    ],
    outcomes: [
      'I delivered interactive multi-city pollutant monitoring and side-by-side comparison.',
      'I achieved reproducible containerized cloud deployment on AWS EC2.',
    ],
    links: [
      {
        label: 'GitHub Repo',
        url: 'https://github.com/must-not-be-namedd/ML_AQI',
        kind: 'github',
      },
    ],
  },
  {
    id: 'campusplacify',
    title: 'CampusPlacify – Placement Analytics Platform',
    shortTitle: 'CampusPlacify',
    period: '2025',
    category: 'Full-Stack Engineering',
    metricBadge: 'REACT + NODE + POSTGRESQL',
    summary:
      'Full-stack campus placement tracking and student analytics system separating responsive React views, Express REST business logic, and a PostgreSQL relational layer.',
    featured: true,
    imageUrl:
      'https://must-not-be-namedd.github.io/My_Portfolio/attached_assets/image_1753691853482.png',
    terminalPosition: [-7.2, 1.02, -5.8],
    relatedExperienceId: 'opensource',
    problem:
      'Students lacked a centralized, structured analytics platform to inspect historical campus placement drives, recruiter trends, and cohort insights.',
    solution:
      'Engineered a decoupled three-tier placement intelligence web platform with interactive cohort analytics backed by a normalized PostgreSQL schema.',
    architecture:
      'Vite + React client communicates over REST APIs with a Node.js & Express.js service layer connected to a relational PostgreSQL database.',
    technologies: [
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'REST APIs',
    ],
    contribution:
      'I designed the three-tier architecture, modeled PostgreSQL relational placement schemas, built Express REST routes, and crafted React analytics views.',
    implementation: [
      'I separated Vite/React analytical dashboards from Express.js REST controllers and PostgreSQL data models.',
      'I structured institutional placement records, recruiter drive metadata, and student insight queries.',
      'I published a live frontend tracking preview via GitHub Pages alongside full repository source.',
    ],
    outcomes: [
      'I delivered a live, navigable placement analytics portal with clean relational separation.',
      'I enabled interactive exploration of campus recruiter history and placement insights.',
    ],
    links: [
      {
        label: 'Live Demo',
        url: 'https://must-not-be-namedd.github.io/MyBMSPlacementTracker/',
        kind: 'live',
      },
      {
        label: 'GitHub Repo',
        url: 'https://github.com/must-not-be-namedd/MyBMSPlacementTracker',
        kind: 'github',
      },
    ],
  },
  {
    id: 'schrodingers-chat',
    title: "Schrödinger's Chat",
    shortTitle: "Schrödinger's Chat",
    period: '2025',
    category: 'Real-Time Systems',
    metricBadge: 'NEXT.JS + WEBSOCKETS + 8 AI MODULES',
    summary:
      'Real-time messaging platform featuring Time-Travel Search, AI Image Generator, Smart Translator, Quantum Mode, Anti-Ghost Mode, OptiMeet Scheduler, AI Assistant, and Media Manager.',
    featured: true,
    imageUrl:
      'https://must-not-be-namedd.github.io/My_Portfolio/attached_assets/image_1753629419605.png',
    terminalPosition: [-4.4, 1.02, -5.8],
    relatedExperienceId: 'opensource',
    problem:
      'Conventional chat interfaces isolate messaging from translation, media organization, scheduling, and contextual AI assistance.',
    solution:
      'Built an interactive WebSocket messaging suite combining Next.js real-time rooms with eight integrated AI and productivity modules.',
    architecture:
      'Next.js & React frontend synchronizes over WebSockets with a Node.js backend and MongoDB message/media persistence layer.',
    technologies: [
      'React',
      'Next.js',
      'Node.js',
      'WebSockets',
      'MongoDB',
      'AI Integration',
    ],
    contribution:
      'I built the real-time WebSocket messaging UI in Next.js/React and integrated all eight AI and communication modules end-to-end.',
    implementation: [
      'I implemented persistent WebSocket chat channels with MongoDB storage for messages and media.',
      'I integrated Time-Travel Search, AI Image Generator, Smart Translator, and Quantum Mode messaging.',
      'I added Anti-Ghost Mode, OptiMeet Scheduler, a contextual AI Assistant, and a unified Media Manager.',
    ],
    outcomes: [
      'I shipped 8 integrated AI and collaboration modules inside one real-time web client.',
      'I deployed it live on Netlify for interactive exploration.',
    ],
    links: [
      {
        label: 'Live App',
        url: 'https://schrodingerschat.netlify.app/',
        kind: 'live',
      },
      {
        label: 'GitHub Repo',
        url: 'https://github.com/must-not-be-namedd/message-mingle-magic',
        kind: 'github',
      },
    ],
  },
  {
    id: 'payscale-ai',
    title: 'PayScale AI',
    shortTitle: 'PayScale AI',
    period: '2025',
    category: 'AI / Deep Learning',
    metricBadge: 'TENSORFLOW · PREDICTIVE ML',
    summary:
      'AI-powered compensation prediction engine using TensorFlow and Python to analyze experience, technical skills, geography, and market trends.',
    featured: false,
    imageUrl:
      'https://must-not-be-namedd.github.io/My_Portfolio/attached_assets/image_1753629299293.png',
    terminalPosition: [-9.5, 1.08, -7.0],
    relatedExperienceId: 'samsung-rnd',
    problem:
      'Evaluating how combinations of technical skills, years of experience, and location influence compensation is difficult without interactive regression tooling.',
    solution:
      'Trained a TensorFlow compensation prediction model in Python and surfaced interactive scenario testing through Streamlit.',
    architecture:
      'Python feature-encoding pipeline feeds a TensorFlow regression network wrapped inside an interactive Streamlit application.',
    technologies: [
      'Python',
      'TensorFlow',
      'Machine Learning',
      'Streamlit',
      'Predictive Analytics',
    ],
    contribution:
      'I prepared the multi-factor compensation features, trained the TensorFlow model, and built the Streamlit inference interface.',
    implementation: [
      'I modeled multi-factor career attributes across experience, technical skills, location, and market trends.',
      'I trained TensorFlow regression layers in Python for interactive compensation estimates.',
      'I built an accessible Streamlit UI for live parameter experimentation.',
    ],
    outcomes: [
      'I delivered an interactive ML salary prediction workbench and live walkthrough demonstration.',
    ],
    links: [
      {
        label: 'Demo Post',
        url: 'https://www.linkedin.com/posts/khushi-nataraj-28npk12_streamlit-pythonfordatascience-interactiveapps-activity-7304370947954749440-wyjW?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEarnC8BRSG7CqHFtPGH7Bs59d5AU_lnJ-M',
        kind: 'demo-post',
      },
      {
        label: 'GitHub Repo',
        url: 'https://github.com/must-not-be-namedd/ml_SalaryPrediction',
        kind: 'github',
      },
    ],
  },
  {
    id: 'protocol-website',
    title: 'Protocol "Unofficial" Website',
    shortTitle: 'Protocol Web',
    period: '2024',
    category: 'Full-Stack Engineering',
    metricBadge: 'INTERACTIVE CLUB PORTAL',
    summary:
      'Initial responsive prototype portal for Protocol Club BMSCE crafted with semantic HTML5, responsive CSS3, and interactive JavaScript.',
    featured: false,
    imageUrl:
      'https://must-not-be-namedd.github.io/My_Portfolio/attached_assets/image_1753691926034.png',
    terminalPosition: [-9.5, 1.08, -4.7],
    relatedExperienceId: 'protocol-club',
    problem:
      'Protocol Club BMSCE needed an accessible, responsive web presence to showcase student events, club initiatives, and onboarding links.',
    solution:
      'Designed and built a lightweight zero-dependency interactive club portal using HTML5, CSS3, and vanilla JavaScript.',
    architecture:
      'Static multi-section semantic HTML5/CSS3 architecture enhanced with vanilla JavaScript DOM interactions, hosted on GitHub Pages.',
    technologies: [
      'HTML5',
      'CSS3',
      'Interactive JavaScript',
      'Responsive Design',
    ],
    contribution:
      'I designed the visual layout, authored responsive CSS stylesheets, and implemented interactive client-side flows.',
    implementation: [
      'I structured semantic HTML5 sections for club events, teams, and student engagement.',
      'I crafted responsive CSS3 breakpoints and interactive JavaScript transitions without heavy external dependencies.',
    ],
    outcomes: [
      'I shipped a live responsive club prototype portal hosted on GitHub Pages.',
    ],
    links: [
      {
        label: 'Live Site',
        url: 'https://must-not-be-namedd.github.io/proto_website/',
        kind: 'live',
      },
      {
        label: 'GitHub Repo',
        url: 'https://github.com/must-not-be-namedd/proto_website',
        kind: 'github',
      },
    ],
  },
  {
    id: 'portable-electronics',
    title: 'Portable Electronics Management System',
    shortTitle: 'Portable Electronics',
    period: '2024',
    category: 'Full-Stack Engineering',
    metricBadge: 'SQL + MONGODB INVENTORY',
    summary:
      'Full-stack electronics rental ecosystem with inventory tracking, mobile WiFi hotspot integration, real-time availability checks, and automated booking.',
    featured: false,
    imageUrl:
      'https://must-not-be-namedd.github.io/My_Portfolio/attached_assets/image_1753629510941.png',
    terminalPosition: [-1.6, 1.08, -5.8],
    problem:
      'Managing short-term rentals of portable hardware and mobile WiFi hotspots requires synchronized availability checks and flexible device catalog records.',
    solution:
      'Combined relational SQL booking records with MongoDB catalog persistence for automated availability tracking and rental workflows.',
    architecture:
      'HTML5/CSS3/JavaScript web interface backed by hybrid SQL transactional tables and MongoDB device documents.',
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'SQL Database',
      'MongoDB',
    ],
    contribution:
      'I engineered the frontend rental booking flows and integrated SQL booking schemas alongside MongoDB device inventory records.',
    implementation: [
      'I modeled relational SQL tables for reservations alongside MongoDB documents for flexible hardware metadata.',
      'I implemented real-time availability checks, automated booking flows, and mobile WiFi hotspot pairing.',
    ],
    outcomes: [
      'I delivered an end-to-end hybrid SQL + MongoDB hardware rental prototype deployed on GitHub Pages.',
    ],
    links: [
      {
        label: 'Live System',
        url: 'https://must-not-be-namedd.github.io/FULL_STACK/',
        kind: 'live',
      },
      {
        label: 'GitHub Repo',
        url: 'https://github.com/must-not-be-namedd/FULL_STACK',
        kind: 'github',
      },
    ],
  },
];
