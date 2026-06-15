export const profile = {
  name: "Paula Ristau",
  title: "Senior Software Engineer",
  tagline: "Frontend Architecture · A/B Testing · Accessibility",
  summary:
    "7 years building complex, data-rich web applications in React and TypeScript. I specialise in experiment platforms, A/B testing systems, and analytics dashboards — with a strong eye for accessibility and scalable frontend architecture across fintech, wellness, and enterprise products.",
  location: "Barcelona, Spain",
  citizenship: "EU Citizen (Germany)",
  email: "paularistauf@gmail.com",
  linkedin: "https://linkedin.com/in/paularistausouza",
  github: "https://github.com/paularistau",
  highlights: [
    "Reduced support tickets 60%, saving USD 37K/month",
    "Led UK market launch reaching 7,000+ subscribers in 3 months",
    "Built A/B testing platforms serving millions of users",
    "Delivered design systems adopted across 3+ enterprise projects",
  ],
} as const;

export const experience = [
  {
    company: "Zallpy Digital",
    role: "Senior Software Engineer (Consultant)",
    period: "Jun 2025 – Present",
    location: "Remote",
    clients: ["BMW Group USA", "Cyncly"],
    bullets: [
      "Owned frontend architecture and component design for enterprise client projects in React and TypeScript with Vite, Webpack, and CI/CD pipelines.",
      "Built platform admin tooling and operational dashboards, giving business teams direct access to actionable data.",
      "Shaped API contracts with backend engineers to define clean data interfaces.",
      "Delivered i18n and accessibility (WCAG) initiatives for multi-market platforms.",
    ],
    stack: ["React", "Next.js", "Angular", "Node.js", "TypeScript", "GraphQL", "PostgreSQL", "AWS Lambda", "i18n", "WCAG"],
  },
  {
    company: "Wellhub",
    role: "Senior Software Engineer",
    period: "Apr 2024 – Jun 2025",
    location: "Remote",
    clients: [],
    bullets: [
      "Built and maintained experiment configuration interfaces using GrowthBook for A/B testing, audience segmentation, and feature flag management across a global platform serving millions of users.",
      "Developed analytics dashboards with Recharts, turning raw engagement and monetization data into actionable insights.",
      "Led UK international launch (240+ locations, 7,000+ subscribers in 3 months) through i18n and feature-flagged rollouts; reduced support tickets 60%, saving USD 37K/month.",
      "Owned state management with React Query and Zustand for complex, data-rich screens.",
    ],
    stack: ["React", "TypeScript", "GrowthBook", "Recharts", "React Query", "Zustand", "GraphQL", "Microfrontends"],
  },
  {
    company: "Kanastra",
    role: "Software Engineer",
    period: "May 2023 – Apr 2024",
    location: "São Paulo (Hybrid)",
    clients: [],
    bullets: [
      "Built data-rich financial dashboards and admin tooling for a fintech platform with D3 and Chart.js.",
      "Implemented feature flag systems and experiment-driven releases on a high-stakes financial application.",
      "Collaborated with backend to shape GraphQL API contracts ensuring type-safe data flow.",
    ],
    stack: ["React", "TypeScript", "D3", "Chart.js", "GraphQL", "Laravel", "PostgreSQL"],
  },
  {
    company: "EVT IT",
    role: "Full Stack Engineer",
    period: "Jul 2022 – Jun 2023",
    location: "Remote",
    clients: [],
    bullets: [
      "Migrated legacy Java monolith to a React/React Native frontend architecture for a multinational enterprise client.",
      "Delivered a reusable design system adopted across 3+ projects.",
      "Established Jest and Cypress testing infrastructure alongside CI/CD pipelines.",
    ],
    stack: ["React", "React Native", "TypeScript", "Redux", "Jest", "Cypress", "CI/CD"],
  },
  {
    company: "Earlier Roles",
    role: "Hero99 · Enext · Ummense",
    period: "Jan 2020 – Jun 2022",
    location: "Brazil",
    clients: [],
    bullets: [
      "Web, mobile, and e-commerce frontend development across Next.js, React, Vue.js, and VTEX.",
    ],
    stack: ["Next.js", "React", "Vue.js", "Redux", "Nest.js", "MySQL", "VTEX"],
  },
] as const;

export const skills = {
  "Core Frontend": ["React", "TypeScript", "JavaScript (ES2024+)", "Next.js", "React Native"],
  "State & Data": ["React Query", "Zustand", "Redux", "GraphQL", "REST APIs"],
  "Experimentation": ["GrowthBook", "A/B Testing", "Feature Flags", "Firebase", "Audience Segmentation"],
  "Data Visualization": ["Recharts", "D3", "Chart.js"],
  "Architecture": ["Microfrontends", "Design Systems", "Component Libraries", "i18n/l10n"],
  "Quality & DevOps": ["Jest", "Cypress", "CI/CD", "AWS Lambda", "CloudWatch", "Datadog", "Sentry"],
  "Accessibility": ["WCAG 2.1", "Screen Readers", "Focus Management", "Semantic HTML"],
  "Backend & DB": ["Node.js", "PostgreSQL", "MySQL", "Laravel", "Nest.js"],
} as const;

export const education = [
  {
    degree: "MBA in Software Engineering",
    school: "USP Esalq",
    period: "2024 – 2026",
    note: "Focus: UX Strategy and Design Systems Architecture",
    status: "In Progress",
  },
  {
    degree: "Technologist in Systems Analysis and Development",
    school: "PUCPR",
    period: "2020 – 2023",
    note: "",
    status: "Completed",
  },
  {
    degree: "Bachelor of Architecture",
    school: "UTFPR",
    period: "2016 – 2019",
    note: "",
    status: "Completed",
  },
] as const;
