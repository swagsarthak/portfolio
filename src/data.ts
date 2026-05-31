import type { ExperienceItem, EducationItem, StackGroup } from './types'

// Change this to point the whole site at a different GitHub account.
export const USER = 'swagsarthak'

export const PROFILE = {
  name: 'Sarthak Swain',
  handle: '@swagsarthak',
  avatar: 'https://avatars.githubusercontent.com/u/75614066?v=4',
  location: 'Massachusetts, US',
  github: 'https://github.com/swagsarthak',
  linkedin: 'https://www.linkedin.com/in/sarthak-hswain/',
  tagline:
    'Software developer based in Massachusetts. I turn ideas that pop into my head into functional, scalable systems — full-stack web apps, data-intensive dashboards, and ML-powered tools, from concept to production.',
  summary:
    "Software engineer focused on full-stack development, API integration, and cloud infrastructure — mainly TypeScript and React on the front end, with Python, Java, and .NET services behind them. Across startup and enterprise teams I've cut API response times by up to 10×, built reusable React component systems, and stood up CI/CD-backed deployments on AWS and Azure. Currently completing an M.S. in Computer Science at WPI and open to software engineering roles.",
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'OpenQQuantify',
    role: 'Software Engineer Intern',
    location: 'Virginia',
    dates: 'Aug 2025 – Dec 2025',
    points: [
      'Built and maintained modular full-stack features in React and C#/.NET Core with structured API error handling, improving reliability and cutting support escalations.',
      'Optimized SQL Server queries to reduce dashboard data latency for large-dataset operational health checks.',
      'Implemented role-based access control (RBAC) with multiple permission tiers, aligned with Active Directory and data-governance standards.',
    ],
    tags: ['React', 'C# / .NET Core', 'SQL Server', 'RBAC'],
  },
  {
    company: 'Sonata Software',
    role: 'Software Engineer Intern',
    location: 'Washington',
    dates: 'Jun 2025 – Aug 2025',
    points: [
      'Designed and optimized SQL queries exposed through Flask APIs, enabling reliable data exports, scheduled reporting, and analytics workflows.',
      'Built reusable React + Redux components, reducing maintenance overhead and keeping the UI consistent across platforms.',
      'Shipped full-stack features each sprint — requirements through Jest unit/integration tests to CI/CD deploys — in an Agile Scrum team.',
    ],
    tags: ['React', 'Redux', 'Flask', 'Jest', 'CI/CD'],
  },
  {
    company: 'Mind Frame India',
    role: 'Software Engineer',
    location: 'Mumbai',
    dates: 'Sep 2022 – Aug 2023',
    points: [
      'Cut API response times on high-traffic PHP/Laravel apps from ~200 ms to 20–40 ms (5–10× faster) through query tuning and database optimization, across AWS and Azure.',
      'Built data ingestion pipelines processing thousands of customer records daily via validated file transfers and API integrations.',
      'Kept cloud systems stable with consistent uptime across multiple client apps through proactive monitoring and incident response.',
    ],
    tags: ['PHP / Laravel', 'AWS', 'Azure', 'MySQL'],
  },
  {
    company: 'Syntrosis Labs',
    role: 'Software Engineer Intern',
    location: 'Navi Mumbai',
    dates: 'Jan 2021 – May 2022',
    points: [
      'Created and maintained RESTful APIs with Flask and Spring Boot, delivering reliable client-facing endpoints plus integration tests and technical documentation.',
      'Migrated legacy systems to AWS with zero downtime and full data integrity, reducing maintenance overhead.',
    ],
    tags: ['Flask', 'Spring Boot', 'AWS', 'REST APIs'],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    degree: 'M.S., Computer Science',
    school: 'Worcester Polytechnic Institute',
    location: 'Worcester, MA',
    dates: 'Aug 2024 – May 2026',
    gpa: 'GPA 3.6',
    courses: [
      'Machine Learning',
      'Artificial Intelligence',
      'Algorithms: Design',
      'Computer Networks',
      'Database Management Systems',
      'Design of Software Systems',
      'Digital Image Processing',
      'Information Retrieval',
      'Programming Language Design',
      'Theory & Foundations of CS',
    ],
  },
  {
    degree: 'B.E., Computer Engineering',
    school: 'University of Mumbai',
    location: 'Navi Mumbai, India',
    dates: 'Sep 2018 – Jun 2022',
  },
]

export const STACK: StackGroup[] = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Redux', 'Tailwind CSS', 'HTML5/CSS'] },
  { category: 'Backend', items: ['Python · Flask', 'FastAPI', 'Java · Spring Boot', '.NET Core', 'Laravel', 'REST APIs'] },
  { category: 'Data', items: ['SQL Server', 'MySQL', 'MongoDB'] },
  { category: 'Cloud/DevOps', items: ['AWS', 'Azure', 'Docker', 'CI/CD', 'Git'] },
  { category: 'AI/ML', items: ['XGBoost', 'RAG Systems', 'LLM Integration', 'Ollama'] },
]
