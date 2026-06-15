# Paula Ristau — Portfolio

Personal portfolio and A/B Testing Dashboard showcase. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Quick Start

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

```
src/
├── app/
│   ├── page.tsx              # Portfolio homepage
│   └── dashboard/
│       └── page.tsx          # A/B Testing Dashboard (live demo)
├── components/
│   ├── ui/                   # Design system: Badge, Button, Card, SkillTag
│   ├── layout/               # Navbar
│   ├── sections/             # Hero, Experience, Skills, Projects, Contact
│   └── dashboard/            # ExperimentList, ExperimentDetail, StatsBar
├── data/
│   ├── profile.ts            # CV data
│   └── experiments.ts        # Mock experiment data
└── lib/
    └── utils.ts              # cn() helper
```

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com) → set **Root Directory** to `portfolio`
3. Vercel auto-detects Next.js — click Deploy

### GitHub Actions (optional CI)

Add these secrets to your repo → Settings → Secrets:
- `VERCEL_TOKEN` — from vercel.com/account/tokens
- `VERCEL_ORG_ID` — from `.vercel/project.json` after first `vercel` CLI link
- `VERCEL_PROJECT_ID` — same file

## Tech Stack

- **Framework**: Next.js 14 (App Router, static export)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS with custom design tokens
- **Charts**: Recharts
- **Deploy**: Vercel + GitHub Actions
