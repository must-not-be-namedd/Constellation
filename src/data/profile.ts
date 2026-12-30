import type { ProfileData } from '@/types/portfolio';

const configuredResumeUrl =
  typeof process !== 'undefined' && process.env.NEXT_PUBLIC_RESUME_PDF_URL
    ? process.env.NEXT_PUBLIC_RESUME_PDF_URL
    : null;

export const PROFILE: ProfileData = {
  name: 'Khushi Nataraj',
  title: 'CS Engineer · Cloud & DevOps · AI Systems · Full-Stack',
  brandTagline: 'A space built through ideas, engineering and innovation.',
  shortBio:
    'I am a CS engineering student at BMSCE who builds across cloud & DevOps, global Top-4 AI research, and low-latency full-stack systems.',
  extendedBio: [
    'I am a Computer Science and Engineering undergraduate at B.M.S. College of Engineering, Bengaluru (CGPA 9.65/10, expected August 2027), focused on turning complex distributed systems, cloud pipelines, and deep-learning architectures into resilient software.',
    'From engineering enterprise Angular & TypeScript applications and cloud CI/CD workflows at Fidelity Investments (selected from 1,200+ applicants) and co-building the six-stage LADDER speaker diarization pipeline at Samsung R&D Institute India (ranked 4th globally in the DISPLACE Challenge 2026) to shipping open-source code for Meshery & AOSSIE (PictoPy), I work where systems rigor meets product craft.',
    'On campus, I led technical planning across 117 events as Technical Head of Protocol Club BMSCE (supporting 500+ student users and 375 mentees) and cut real-time competition API latency from 800 ms to 100 ms (-87.5%) under 500 concurrent WebSocket users.',
  ],
  location: 'Bengaluru, India',
  coordinates: '12.9716° N, 77.5946° E',
  avatarPath: '/images/khushi-profile.jpg',
  primaryEmail: 'khushinataraj@gmail.com',
  academicEmail: 'khushinataraj.cs23@bmsce.ac.in',
  phone: '+91-6363492192',
  linkedinUrl: 'https://www.linkedin.com/in/khushi-nataraj-28npk12',
  linkedinHandle: '/in/khushi-nataraj-28npk12',
  githubUrl: 'https://github.com/must-not-be-namedd/Khushi-Nataraj',
  githubHandle: '/must-not-be-namedd/Khushi-Nataraj',
  legacyPortfolioUrl: 'https://must-not-be-namedd.github.io/My_Portfolio/',
  liveDeploymentUrl: 'https://n-khushi.vercel.app/',
  preferredTechnologies: [
    'Python',
    'FastAPI',
    'Angular',
    'TypeScript',
    'Java',
    'PostgreSQL',
    'MongoDB',
    'Redis',
  ],
  heroMetrics: [
    {
      id: 'displace-p4',
      label: 'DISPLACE Challenge 2026',
      value: '4th Globally',
      context: 'Samsung R&D India · LADDER 6-stage speaker diarization',
    },
    {
      id: 'latency-cut',
      label: 'Real-Time API Latency',
      value: '800ms → 100ms',
      context: '87.5% reduction across 500 concurrent WebSocket users',
    },
    {
      id: 'bmsce-cgpa',
      label: 'B.M.S.C.E. Academic Record',
      value: '9.65 / 10',
      context: 'B.E. Computer Science & Engineering · Aug 2027',
    },
    {
      id: 'community-scale',
      label: 'Protocol Club Leadership',
      value: '117 Events · 375 Mentees',
      context: '500+ active student users · Fidelity top 1,200+ selection',
    },
  ],
  interests: [
    {
      name: 'LeetCode',
      note: 'Mastering Data Structures, Algorithms & contest time-trials',
    },
    {
      name: 'Cycling & Hiking',
      note: 'Sunrise ridge climbs & outdoor endurance trails',
    },
    {
      name: 'Running Marathons',
      note: 'Long-distance pacing, discipline & road miles',
    },
    {
      name: 'Cafe Hopping',
      note: 'Scouting specialty pour-overs & indie cafes in Bengaluru',
    },
    {
      name: 'Photography & Meme-Snapping',
      note: 'CODEIO visual storytelling & candid campus humor',
    },
    {
      name: 'Pinterest',
      note: 'Curating architectural spaces, typography & UI aesthetics',
    },
  ],
  resume: {
    pdfPath: configuredResumeUrl,
    isPlaceholder: !configuredResumeUrl,
    fallbackMode: 'printable-dossier',
    label: 'Open Printable Dossier',
    configurationNote: '',
  },
};
