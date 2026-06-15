export type ExperimentStatus = "running" | "paused" | "completed" | "draft";
export type Metric = { name: string; control: number; variant: number; uplift: number; significant: boolean };

export interface Experiment {
  id: string;
  name: string;
  description: string;
  status: ExperimentStatus;
  hypothesis: string;
  audience: {
    segment: string;
    allocation: number; // % of traffic
    countries: string[];
  };
  variants: Array<{ name: string; allocation: number }>;
  metrics: Metric[];
  startDate: string;
  endDate?: string;
  owner: string;
  tags: string[];
  dailyData: Array<{ date: string; control: number; variant: number }>;
}

export const experiments: Experiment[] = [
  {
    id: "exp-001",
    name: "Checkout CTA Copy",
    description: "Testing 'Buy Now' vs 'Complete Purchase' on the checkout button to optimise conversion rate.",
    status: "running",
    hypothesis: "A more transactional CTA reduces friction and increases checkout completion by 5%.",
    audience: {
      segment: "All logged-in users",
      allocation: 80,
      countries: ["GB", "DE", "ES", "NL"],
    },
    variants: [
      { name: "Control — Buy Now", allocation: 50 },
      { name: "Variant — Complete Purchase", allocation: 50 },
    ],
    metrics: [
      { name: "Checkout Conversion Rate", control: 3.42, variant: 3.89, uplift: 13.7, significant: true },
      { name: "Revenue per Session", control: 12.40, variant: 13.10, uplift: 5.6, significant: false },
      { name: "Cart Abandonment Rate", control: 68.2, variant: 64.8, uplift: -5.0, significant: true },
    ],
    startDate: "2026-05-15",
    owner: "Paula Ristau",
    tags: ["checkout", "copy", "conversion"],
    dailyData: [
      { date: "May 15", control: 3.20, variant: 3.25 },
      { date: "May 16", control: 3.35, variant: 3.42 },
      { date: "May 17", control: 3.28, variant: 3.58 },
      { date: "May 18", control: 3.44, variant: 3.71 },
      { date: "May 19", control: 3.50, variant: 3.82 },
      { date: "May 20", control: 3.42, variant: 3.86 },
      { date: "May 21", control: 3.38, variant: 3.91 },
      { date: "May 22", control: 3.45, variant: 3.89 },
    ],
  },
  {
    id: "exp-002",
    name: "Onboarding Flow Simplification",
    description: "5-step onboarding vs 3-step condensed flow for new user activation.",
    status: "completed",
    hypothesis: "Reducing onboarding steps lowers drop-off and improves 7-day activation.",
    audience: {
      segment: "New signups",
      allocation: 100,
      countries: ["GB", "US"],
    },
    variants: [
      { name: "Control — 5 Steps", allocation: 50 },
      { name: "Variant — 3 Steps", allocation: 50 },
    ],
    metrics: [
      { name: "Onboarding Completion", control: 61.3, variant: 78.9, uplift: 28.7, significant: true },
      { name: "7-Day Activation", control: 44.2, variant: 52.1, uplift: 17.9, significant: true },
      { name: "Support Tickets (7d)", control: 8.4, variant: 3.4, uplift: -59.5, significant: true },
    ],
    startDate: "2026-02-01",
    endDate: "2026-03-15",
    owner: "Paula Ristau",
    tags: ["onboarding", "activation", "UX"],
    dailyData: [
      { date: "Feb 01", control: 60.0, variant: 72.0 },
      { date: "Feb 08", control: 61.5, variant: 75.5 },
      { date: "Feb 15", control: 60.8, variant: 77.0 },
      { date: "Feb 22", control: 62.0, variant: 78.2 },
      { date: "Mar 01", control: 61.3, variant: 79.1 },
      { date: "Mar 08", control: 61.3, variant: 78.9 },
    ],
  },
  {
    id: "exp-003",
    name: "Pricing Page Layout",
    description: "Card layout vs table layout for the pricing tiers page.",
    status: "paused",
    hypothesis: "Card layout is more scannable on mobile, improving plan selection rate.",
    audience: {
      segment: "Mobile users, free tier",
      allocation: 50,
      countries: ["GB", "DE", "ES"],
    },
    variants: [
      { name: "Control — Table", allocation: 50 },
      { name: "Variant — Cards", allocation: 50 },
    ],
    metrics: [
      { name: "Plan Selection Rate", control: 7.2, variant: 8.1, uplift: 12.5, significant: false },
      { name: "Time on Page (s)", control: 42, variant: 38, uplift: -9.5, significant: false },
    ],
    startDate: "2026-04-10",
    owner: "Paula Ristau",
    tags: ["pricing", "mobile", "layout"],
    dailyData: [
      { date: "Apr 10", control: 7.0, variant: 7.5 },
      { date: "Apr 15", control: 7.3, variant: 7.9 },
      { date: "Apr 20", control: 7.2, variant: 8.2 },
      { date: "Apr 25", control: 7.1, variant: 8.0 },
    ],
  },
  {
    id: "exp-004",
    name: "UK i18n Launch — Feature Flags",
    description: "Phased UK market rollout using feature flags: 10% → 50% → 100% traffic.",
    status: "completed",
    hypothesis: "Gradual rollout minimises risk and allows real-time monitoring of localisation issues.",
    audience: {
      segment: "GB users",
      allocation: 100,
      countries: ["GB"],
    },
    variants: [
      { name: "Control — Existing (US)", allocation: 90 },
      { name: "Variant — UK Localised", allocation: 10 },
    ],
    metrics: [
      { name: "Support Tickets / 1k users", control: 14.2, variant: 5.7, uplift: -59.9, significant: true },
      { name: "Subscriber Growth (monthly)", control: 0, variant: 7000, uplift: 100, significant: true },
      { name: "USD Savings/month", control: 0, variant: 37000, uplift: 100, significant: true },
    ],
    startDate: "2025-10-01",
    endDate: "2026-01-15",
    owner: "Paula Ristau",
    tags: ["i18n", "UK", "feature-flags", "launch"],
    dailyData: [
      { date: "Oct", control: 14.2, variant: 6.5 },
      { date: "Nov", control: 14.0, variant: 6.0 },
      { date: "Dec", control: 14.1, variant: 5.8 },
      { date: "Jan", control: 14.2, variant: 5.7 },
    ],
  },
  {
    id: "exp-005",
    name: "Dashboard Widget Density",
    description: "Compact vs spacious widget layout on the analytics dashboard for power users.",
    status: "draft",
    hypothesis: "Power users prefer compact density to see more data without scrolling.",
    audience: {
      segment: "Power users (>10 logins/month)",
      allocation: 30,
      countries: ["GB", "DE", "NL", "ES", "US"],
    },
    variants: [
      { name: "Control — Spacious", allocation: 50 },
      { name: "Variant — Compact", allocation: 50 },
    ],
    metrics: [],
    startDate: "2026-06-20",
    owner: "Paula Ristau",
    tags: ["dashboard", "UX", "density"],
    dailyData: [],
  },
];
