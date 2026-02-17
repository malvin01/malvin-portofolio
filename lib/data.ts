export const profile = {
  name: 'Malvin Saputra',
  title: 'Engineering Lead',
  tagline: 'Backend Architect · AI Innovator · Platform Builder',
  bio: 'Strategic and hands-on Engineering Lead with extensive experience designing and scaling enterprise systems. Currently leading the QLeap platform at Erajaya Group, serving 17,000+ employees. Strong expertise in Golang microservices, backend architecture, and cloud-native systems.',
  email: 'malvinsaputra14@gmail.com',
  phone: '081952723859',
  linkedin: 'https://www.linkedin.com/in/malvin18/',
  location: 'Jakarta, Indonesia',
  available: true,
}

export const stats = [
  { value: '17K+', label: 'Employees Served' },
  { value: '60%', label: 'Workload Reduced' },
  { value: '~30%', label: 'API Latency Cut' },
  { value: '~40%', label: 'Faster Release Cycles' },
]

export const skills = [
  {
    category: 'Backend & Architecture',
    items: ['Golang', 'Microservices', 'RESTful APIs', 'Design Patterns', 'Laravel', 'PHP'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'TypeScript', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  },
  {
    category: 'AI & Data',
    items: ['Python', 'LangChain', 'RAG', 'Vector Databases', 'LLMs'],
  },
  {
    category: 'Infrastructure & DevOps',
    items: ['Docker', 'CI/CD Pipelines', 'AliCloud', 'Linux'],
  },
  {
    category: 'Observability',
    items: ['ELK Stack', 'Prometheus', 'Grafana', 'Dynatrace'],
  },
  {
    category: 'Databases',
    items: ['SQL Server', 'Database Design', 'Query Optimization'],
  },
]

export const experiences = [
  {
    company: 'PT Erajaya Swasembada, Tbk',
    role: 'HCIS Solution Specialist Supervisor',
    subtitle: 'Engineering Lead — QLeap Platform',
    period: 'Dec 2022 — Present',
    location: 'Jakarta, Indonesia',
    highlights: [
      'Led cross-functional team (UI/UX & Mobile Devs) in developing QLeap Mobile for 17,000+ employees across Erafone, iBox, JD Sports, and Samsung.',
      'Won AI Innovation Award — built RAG-based AI Knowledge Assistant (Python, LangChain, Vector DB) from 100+ internal proposals, reducing HR workload by 60%.',
      'Designed Golang microservices architecture foundation with standardized design patterns and shared libraries.',
      'Led PHP → Golang migration reducing API latency by ~30% and improving efficiency by 50–60%.',
      'Built CI/CD pipelines with Docker on AliCloud, accelerating release cycles by ~40%.',
      'Implemented ELK Stack, Prometheus & Grafana for system observability and high availability.',
    ],
    tech: ['Golang', 'React.js', 'Python', 'LangChain', 'Docker', 'SQL Server', 'AliCloud', 'ELK Stack'],
    badge: '🏆 AI Innovation Award',
  },
  {
    company: 'PT XL Axiata, Tbk',
    role: 'DevOps Engineer Intern',
    subtitle: '',
    period: 'Feb 2022 — Jul 2022',
    location: 'Jakarta, Indonesia',
    highlights: [
      'Audited and optimized CI/CD pipeline for myXL app serving millions of active users.',
      'Led Daily Stand-ups and Weekly Meetings to maintain sprint velocity and alignment.',
      'Maintained high availability with ELK Stack, Prometheus, Grafana, and Dynatrace monitoring.',
      'Analyzed infrastructure metrics to proactively resolve performance bottlenecks.',
    ],
    tech: ['CI/CD', 'ELK Stack', 'Prometheus', 'Grafana', 'Dynatrace'],
    badge: '',
  },
  {
    company: 'PT Telekomunikasi Selular (Telkomsel)',
    role: 'Full-stack Developer Intern',
    subtitle: 'Project Lead',
    period: 'Aug 2021 — Jan 2022',
    location: 'Jakarta, Indonesia',
    highlights: [
      'Led a team of 3 interns as Project Lead, designed MVC architecture with Laravel.',
      'Gathered business requirements directly from internal stakeholders and translated into technical specs.',
      'Developed full-stack solutions with Laravel backend and Bootstrap/JS frontend.',
      'Designed and implemented RESTful APIs for data exchange between frontend and backend.',
      'Managed team workflow using Scrum methodology for on-time delivery.',
    ],
    tech: ['Laravel', 'PHP', 'Bootstrap', 'JavaScript', 'RESTful API', 'Scrum'],
    badge: '',
  },
]

export const projects = [
  {
    title: 'QLeap Platform',
    subtitle: 'Enterprise HCIS Platform',
    description:
      'End-to-end HR and operational platform serving 17,000+ employees across multiple business units of Erajaya Group. Includes Performance Management, Onboarding, Offboarding, and LMS modules — built on a Golang microservices backend with React.js frontend.',
    impact: [
      '17,000+ employees served',
      '~30% API latency reduction',
      '50–60% operational efficiency gain',
    ],
    tech: ['Golang', 'React.js', 'SQL Server', 'Docker', 'AliCloud', 'CI/CD'],
    type: 'Enterprise Platform',
    highlight: true,
  },
  {
    title: 'AI Knowledge Assistant',
    subtitle: 'RAG-Based HR AI System',
    description:
      'Designed and built an AI-powered knowledge assistant for internal HR policy inquiries using Retrieval-Augmented Generation (RAG). Selected as one of the top projects from 100+ internal proposals and won the AI Innovation Award.',
    impact: [
      '60% reduction in HR admin workload',
      'AI Innovation Award winner',
      'Top project out of 100+ proposals',
    ],
    tech: ['Python', 'LangChain', 'Vector Database', 'RAG', 'LLMs'],
    type: 'AI / ML',
    highlight: true,
  },
  {
    title: 'PHP → Golang Migration',
    subtitle: 'Legacy System Re-architecture',
    description:
      'Led full-scale migration from monolithic PHP legacy systems to a modern Golang Microservices architecture. Established design patterns, shared libraries, and infrastructure automation to ensure a modular and scalable system.',
    impact: [
      '~30% API latency improvement',
      '50–60% efficiency gain',
      'Modular, scalable microservices',
    ],
    tech: ['Golang', 'PHP', 'Docker', 'Microservices', 'CI/CD', 'AliCloud'],
    type: 'Architecture',
    highlight: false,
  },
  {
    title: 'myXL CI/CD Optimization',
    subtitle: 'DevOps Pipeline Audit — XL Axiata',
    description:
      'Conducted deep audit of CI/CD pipeline for the myXL mobile application serving millions of active users. Identified bottlenecks and infrastructure improvements to enhance deployment efficiency and system stability.',
    impact: [
      'Improved deployment efficiency',
      'Enhanced stability for millions of users',
      'Reduced infrastructure bottlenecks',
    ],
    tech: ['CI/CD', 'Prometheus', 'Grafana', 'ELK Stack', 'Dynatrace'],
    type: 'DevOps',
    highlight: false,
  },
]

export const education = [
  {
    school: 'Universitas Gunadarma',
    degree: 'Bachelor of Computer Science',
    period: 'Oct 2018 — Sep 2022',
    location: 'Bekasi, Indonesia',
    gpa: '3.72 / 4.00',
  },
  {
    school: 'SMKN 1 Bekasi',
    degree: 'Senior High School, Software Engineer',
    period: 'Jul 2015 — May 2018',
    location: 'Bekasi, Indonesia',
    gpa: '80.00 / 100.00',
  },
]
