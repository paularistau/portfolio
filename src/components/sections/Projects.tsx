import Link from "next/link";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SkillTag } from "@/components/ui/SkillTag";

const projects = [
  {
    title: "A/B Testing Dashboard",
    subtitle: "Signature Showcase",
    description:
      "A fully interactive experiment management platform with feature flags, audience segmentation, results visualization, and statistical significance indicators — built to demonstrate my core specialisation.",
    tags: ["React", "TypeScript", "Recharts", "Next.js", "GrowthBook patterns"],
    badge: { label: "Live Demo", variant: "success" as const },
    href: "/dashboard",
    featured: true,
  },
  {
    title: "Design System Foundation",
    subtitle: "Component Library",
    description:
      "The design system powering this portfolio: token-based colors, accessible components (Badge, Button, Card), and consistent spacing — built with Tailwind CSS and TypeScript.",
    tags: ["Tailwind CSS", "TypeScript", "A11y", "Design Tokens"],
    badge: { label: "This Site", variant: "brand" as const },
    href: "/design-system",
    cta: "View Docs",
    featured: false,
  },
  {
    title: "Movie Recommendation Agent",
    subtitle: "Multi-Agent AI System",
    description:
      "A LangGraph 5-agent pipeline that turns a free-text request into personalised film picks: Intake → Curator → Critic → Personalizer → Presenter. Each agent does real work — scoring, ranking, and tailoring recommendations to your exact mood.",
    tags: ["LangGraph", "LangChain", "Claude Haiku", "FastAPI", "Python", "React", "TypeScript"],
    badge: { label: "AI Demo", variant: "warning" as const },
    href: "/agent",
    cta: "Try Demo",
    featured: false,
  },
  // TODO: uncomment once Steam page is live
  // {
  //   title: "Dragon's Pottery Atelier",
  //   subtitle: "Indie Game · In Development",
  //   description:
  //     "A cozy crafting game where you run a pottery atelier alongside a dragon companion. Shape clay, fire unique pieces, and build your workshop into a renowned studio. Currently in development — wishlist on Steam to follow the journey.",
  //   tags: ["Game Dev", "Unity", "C#", "Indie"],
  //   badge: { label: "In Development", variant: "warning" as const },
  //   href: "https://store.steampowered.com/search/?term=Dragon%27s+Pottery+Atelier",
  //   cta: "Wishlist on Steam",
  //   external: true,
  //   featured: false,
  // },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-12">
          <p className="text-brand-400 text-sm font-mono font-medium mb-2 tracking-wider uppercase">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-ink">Projects</h2>
        </div>

        <div className="space-y-6">
          {projects.map((p) => (
            <Card key={p.title} hover className={p.featured ? "border-brand-800/60 glow" : ""}>
              <CardContent className="py-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
                      <Badge variant={p.badge.variant}>{p.badge.label}</Badge>
                      {p.featured && (
                        <Badge variant="warning">Featured</Badge>
                      )}
                    </div>
                    <p className="text-xs text-ink-faint font-mono mb-3">{p.subtitle}</p>
                    <p className="text-sm text-ink-muted leading-relaxed mb-4">{p.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <SkillTag key={t}>{t}</SkillTag>
                      ))}
                    </div>
                  </div>

                  {p.href && (
                    <div className="shrink-0">
                      {"external" in p && p.external ? (
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 border border-brand-800/60 hover:border-brand-600 hover:bg-brand-950 text-brand-300"
                        >
                          {"cta" in p ? p.cta : "Open"}
                          <span aria-hidden>↗</span>
                        </a>
                      ) : (
                        <Link
                          href={p.href}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                            p.featured
                              ? "bg-brand-600 hover:bg-brand-500 text-white"
                              : "border border-brand-800/60 hover:border-brand-600 hover:bg-brand-950 text-brand-300"
                          }`}
                        >
                          {"cta" in p ? p.cta : "Open Demo"}
                          <span aria-hidden>↗</span>
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
