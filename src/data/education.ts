import type {
  AchievementEntry,
  CertificationEntry,
  EducationEntry,
} from '@/types/portfolio';

export const EDUCATION: EducationEntry[] = [
  {
    id: 'bmsce',
    institution: 'B.M.S. College of Engineering',
    location: 'Bengaluru, India',
    degree: 'B.E. in Computer Science & Engineering',
    field: 'Computer Science & Engineering',
    period: '2023 – August 2027 (Expected)',
    cgpa: '9.65 / 10',
    expectedGraduation: 'August 2027',
    metrics: [
      { label: 'CGPA', value: '9.65 / 10' },
      { label: 'GRADUATION', value: 'AUG 2027' },
    ],
    coursework: [
      'Data Structures & Algorithms (DSA)',
      'Object-Oriented Programming (OOP)',
      'Database Management Systems (DBMS)',
      'Operating Systems',
      'Computer Networks',
      'Network Programming',
      'Computer Architecture',
      'System Design',
    ],
    highlights: [
      'Maintaining a 9.65 / 10 CGPA across core Computer Science & Engineering coursework.',
      'Technical Head of Protocol Club BMSCE (2024–2026) and former Junior Core Tech Team member (2024), directing 117 events and mentoring 375 students.',
      'Contributed to CODEIO Team (Content & Photography, 2024) and volunteered with the NSS & Rotaract Club (2023).',
    ],
    lecternPosition: [-7.2, 0.35, 0.4],
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'cert-nvidia-ai',
    title: 'Nvidia Certified AI Practitioner',
    issuer: 'NVIDIA',
    validityLabel: 'Credential link pending configuration',
    credentialUrl: null,
    isCredentialPlaceholder: true,
    placeholderNote:
      'Verified certification metadata; public credential verification URL is pending configuration in src/data/education.ts.',
    domain: 'ai-ml',
    accent: 'lavender',
    wallPosition: [-9.3, 2.05, -2.88],
  },
  {
    id: 'cert-meshery-contributor',
    title: 'Certified Meshery Contributor',
    issuer: 'Layer5',
    issuedDate: 'Sep 2026',
    expiryDate: 'Sep 2028',
    validityLabel: 'Issued Sep 2026 · Expires Sep 2028',
    credentialUrl: null,
    isCredentialPlaceholder: true,
    placeholderNote:
      'Verified certification metadata; public credential verification URL is pending configuration in src/data/education.ts.',
    domain: 'cloud-native',
    accent: 'cyan',
    wallPosition: [-7.7, 2.05, -2.88],
  },
  {
    id: 'cert-kodekloud-aws',
    title: 'AWS Course Completion Certificate',
    issuer: 'KodeKloud',
    validityLabel: 'Credential link pending configuration',
    credentialUrl: null,
    isCredentialPlaceholder: true,
    placeholderNote:
      'Verified certification metadata; public credential verification URL is pending configuration in src/data/education.ts.',
    domain: 'cloud-devops',
    accent: 'champagne',
    wallPosition: [-6.1, 2.05, -2.88],
  },
  {
    id: 'cert-gcp-kubernetes',
    title: 'Kubernetes in Google Cloud',
    issuer: 'Google',
    issuedDate: 'Aug 2026',
    expiryDate: 'Sep 2027',
    validityLabel: 'Issued Aug 2026 · Expires Sep 2027',
    credentialUrl: null,
    isCredentialPlaceholder: true,
    placeholderNote:
      'Verified certification metadata; public credential verification URL is pending configuration in src/data/education.ts.',
    domain: 'kubernetes',
    accent: 'cyan',
    wallPosition: [-4.5, 2.05, -2.88],
  },
];

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'ach-displace-2026',
    title: '4th Place Globally — DISPLACE Challenge 2026',
    category: 'Global AI Research',
    organization: 'Samsung R&D Institute India',
    period: '2025 – 2026',
    metricBadge: 'RANK #4 GLOBAL · TRACK 1',
    summary:
      'Co-built LADDER, a six-stage speaker diarization pipeline for far-field Hindi, Kannada, and Hindi–English healthcare recordings, placing 4th globally.',
    details: [
      'Competed in Track 1 of the DISPLACE Challenge 2026 while benchmarking deep-learning diarization architectures and speaker-overlap conditions against the DiariZen baseline (DER 10.54%).',
    ],
    relatedRoomId: 'experience',
    relatedEntityId: 'samsung-rnd',
  },
  {
    id: 'ach-protocol-leadership',
    title: 'Technical Head — Protocol Club BMSCE',
    category: 'Technical Leadership',
    organization: 'B.M.S. College of Engineering',
    period: '2024 – 2026',
    metricBadge: '117 EVENTS · 500+ USERS · 375 MENTEES',
    summary:
      'Directed technical strategy across 117 club events and student software platforms while mentoring 375 mentees in full-stack engineering, DSA, and CP.',
    details: [
      'Led as Technical Head (2024–2026) after serving on the Junior Core Tech Team (2024), hosting PHASESHIFT 2024 events and UTSAV 2025 gamified competitions.',
      'Built Protocol Daily Challenge, supporting 500 concurrent users across 35 competitions and cutting API latency from 800 ms to 100 ms.',
    ],
    relatedRoomId: 'experience',
    relatedEntityId: 'protocol-club',
  },
  {
    id: 'ach-flipkart-grid',
    title: 'Flipkart GRID 7.0 — Top 10% Nationwide',
    category: 'National Hackathons',
    organization: 'Flipkart GRID 7.0',
    period: '2025',
    metricBadge: 'RANK 98 / 1,000 · 93.8% R²',
    summary:
      'Ranked 98 out of 1,000 teams nationwide with a leakage-free Transformer + CatBoost + XGBoost spatio-temporal demand forecasting system (90.70 score).',
    details: [
      'Engineered temporal, meteorological, and demand-lag features under strict chronological validation, achieving 93.8% R² accuracy.',
    ],
    relatedRoomId: 'studio',
    relatedEntityId: 'flipkart-grid',
  },
  {
    id: 'ach-sih-2024',
    title: 'National Semi-Finalist — Smart India Hackathon 2024',
    category: 'National Hackathons',
    organization: 'Smart India Hackathon (SIH)',
    period: '2024',
    metricBadge: 'NATIONAL SEMI-FINALIST',
    summary:
      'Selected as a National Semi-Finalist in Smart India Hackathon 2024 for applied software systems engineering.',
    details: [
      'Advanced through institutional and national screening rounds in India’s flagship engineering hackathon.',
    ],
    relatedRoomId: 'study',
    relatedEntityId: 'bmsce',
  },
  {
    id: 'ach-visa-bits',
    title: 'Semi-Finalist — Visa AI Hackathon & TechXcelerate (BITS Pilani)',
    category: 'National Hackathons',
    organization: 'Visa · BITS Pilani',
    period: '2024 – 2025',
    metricBadge: '2× NATIONAL SEMI-FINALIST',
    summary:
      'Reached the semi-final stages at both the Visa AI Hackathon and BITS Pilani TechXcelerate.',
    details: [
      'Applied generative AI, agentic automation, and full-stack rapid prototyping under competitive hackathon deadlines.',
    ],
    relatedRoomId: 'study',
    relatedEntityId: 'bmsce',
  },
  {
    id: 'ach-academic-community',
    title: 'Academic Excellence, Open Source & Community Service',
    category: 'Academic & Community',
    organization: 'Fidelity · BMSCE · Meshery · AOSSIE · CODEIO · NSS',
    period: '2023 – 2026',
    metricBadge: '9.65 CGPA · TOP 1,200+ SELECTION',
    summary:
      'Selected from 1,200+ applicants for the Fidelity Investments SWE Internship while maintaining a 9.65/10 CGPA alongside open-source, creative, and civic roles.',
    details: [
      'Open Source Contributor at Meshery and AOSSIE (PictoPy).',
      'CODEIO Team Content & Photography contributor (2024) and NSS & Rotaract Club Student Volunteer (2023).',
    ],
    relatedRoomId: 'experience',
    relatedEntityId: 'fidelity',
  },
];
